// ============================================================
// SUPABASE EDGE FUNCTION : stripe-webhook
// Fichier à placer dans : supabase/functions/stripe-webhook/index.ts
//
// DÉPLOIEMENT :
//   supabase functions deploy stripe-webhook
//   supabase secrets set STRIPE_SECRET_KEY=sk_live_...
//   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
//
// WEBHOOK STRIPE :
//   dashboard.stripe.com → Webhooks → Ajouter un endpoint
//   URL : https://TON_PROJECT.supabase.co/functions/v1/stripe-webhook
//   Événements à écouter :
//     - customer.subscription.created
//     - customer.subscription.updated
//     - customer.subscription.deleted
//     - invoice.payment_succeeded
//     - invoice.payment_failed
// ============================================================

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe@14";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, {
  apiVersion: "2024-06-20",
  httpClient: Stripe.createFetchHttpClient(),
});

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  const signature = req.headers.get("stripe-signature")!;
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      Deno.env.get("STRIPE_WEBHOOK_SECRET")!
    );
  } catch (err) {
    return new Response(`Webhook error: ${err.message}`, { status: 400 });
  }

  const subscription = event.data.object as Stripe.Subscription;

  // Retrouver l'utilisateur via son stripe_customer_id
  const getUser = async (customerId: string) => {
    const { data } = await supabase
      .from("abonnements")
      .select("user_id")
      .eq("stripe_customer_id", customerId)
      .single();
    return data?.user_id;
  };

  switch (event.type) {
    // Abonnement créé ou mis à jour → activer
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const isActive = subscription.status === "active" || subscription.status === "trialing";
      const customerId = subscription.customer as string;
      const userId = await getUser(customerId);

      if (userId) {
        await supabase.from("abonnements").update({
          actif: isActive,
          plan: isActive ? "premium" : "gratuit",
          stripe_subscription_id: subscription.id,
          stripe_current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
        }).eq("user_id", userId);
      } else {
        // Premier abonnement : l'email est dans les métadonnées Stripe
        const customer = await stripe.customers.retrieve(customerId) as Stripe.Customer;
        if (customer.email) {
          const { data: authUser } = await supabase.auth.admin.getUserByEmail(customer.email);
          if (authUser?.user) {
            await supabase.from("abonnements").upsert({
              user_id: authUser.user.id,
              actif: isActive,
              plan: isActive ? "premium" : "gratuit",
              stripe_customer_id: customerId,
              stripe_subscription_id: subscription.id,
              stripe_current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            });
          }
        }
      }
      break;
    }

    // Abonnement annulé → désactiver
    case "customer.subscription.deleted": {
      const customerId = subscription.customer as string;
      const userId = await getUser(customerId);
      if (userId) {
        await supabase.from("abonnements").update({
          actif: false,
          plan: "gratuit",
        }).eq("user_id", userId);
      }
      break;
    }

    // Paiement échoué → désactiver
    case "invoice.payment_failed": {
      const invoice = event.data.object as Stripe.Invoice;
      const customerId = invoice.customer as string;
      const userId = await getUser(customerId);
      if (userId) {
        await supabase.from("abonnements").update({
          actif: false,
          plan: "gratuit",
        }).eq("user_id", userId);
      }
      break;
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    headers: { "Content-Type": "application/json" },
  });
});
