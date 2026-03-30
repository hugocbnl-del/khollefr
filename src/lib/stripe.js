import { loadStripe } from "@stripe/stripe-js";

const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY || "pk_test_...";
export const STRIPE_PRICE_ID = import.meta.env.VITE_STRIPE_PRICE_ID || "price_...";

let stripePromise = null;
export const getStripe = () => {
  if (!stripePromise) stripePromise = loadStripe(STRIPE_PUBLIC_KEY);
  return stripePromise;
};

// Redirige vers Stripe Checkout pour s'abonner
export async function redirectToCheckout(userEmail) {
  const stripe = await getStripe();
  const { error } = await stripe.redirectToCheckout({
    lineItems: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
    mode: "subscription",
    customerEmail: userEmail,
    successUrl: `${window.location.origin}/?paiement=success`,
    cancelUrl: `${window.location.origin}/?paiement=cancel`,
  });
  if (error) throw error;
}

// Redirige vers le portail client Stripe (gérer/annuler l'abonnement)
export async function redirectToPortal(stripeCustomerId) {
  // Appelle une Edge Function Supabase qui crée la session portail
  const { data: { session } } = await import("./supabase").then(m => m.supabase.auth.getSession());
  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-portal`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.access_token}`,
      },
      body: JSON.stringify({ customer_id: stripeCustomerId }),
    }
  );
  const { url } = await response.json();
  if (url) window.location.href = url;
}
