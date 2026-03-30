# Kholle.fr — Guide de mise en ligne

## Lancer en local
npm install && cp .env.example .env && npm run dev

## Ce qu'il te reste à faire

### 1. Supabase (15 min)
- supabase.com → nouveau projet gratuit
- SQL Editor → colle supabase-setup.sql → Run
- Settings → API → copie URL + anon key + service_role key

### 2. Stripe (15 min)
- stripe.com → nouveau compte
- Produits → "Kholle.fr Premium" → 7,99€/mois → copie price_id
- Développeurs → Clés API → copie pk_live_ et sk_live_

### 3. Fichier .env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_STRIPE_PUBLIC_KEY=pk_live_...
VITE_STRIPE_PRICE_ID=price_...

### 4. Edge Function Stripe (10 min)
npm install -g supabase
supabase login && supabase link --project-ref TON_REF
supabase secrets set STRIPE_SECRET_KEY=sk_live_...
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=eyJ...
supabase functions deploy stripe-webhook

### 5. Webhook Stripe (5 min)
dashboard.stripe.com → Webhooks → Ajouter endpoint
URL: https://TON_PROJECT.supabase.co/functions/v1/stripe-webhook
Événements: customer.subscription.created/updated/deleted + invoice.payment_failed

### 6. Netlify (5 min)
npm run build
Glisse dist/ sur netlify.com
Ajoute les 4 variables d'env dans Netlify
Crée public/_redirects avec: /*  /index.html  200

## Tester le paiement
Carte test Stripe: 4242 4242 4242 4242 (date future, CVC quelconque)
