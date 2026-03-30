// ============================================================
// SUPABASE CLIENT
// ============================================================
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://TON_PROJECT.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "ta_clé_anon";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================
// AUTH HELPERS
// ============================================================

// Inscription
export async function signUp(email, password, nom, annee) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { nom, annee_licence: annee } },
  });
  if (error) throw error;

  // Créer le profil abonnement (gratuit par défaut)
  if (data.user) {
    await supabase.from("abonnements").insert({
      user_id: data.user.id,
      actif: false,
      plan: "gratuit",
      annee_licence: annee,
    });
  }
  return data;
}

// Connexion
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

// Déconnexion
export async function signOut() {
  await supabase.auth.signOut();
}

// Récupérer le profil complet de l'utilisateur connecté
export async function getUserProfile() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: abonnement } = await supabase
    .from("abonnements")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return {
    id: user.id,
    email: user.email,
    nom: user.user_metadata?.nom || user.email.split("@")[0],
    annee: abonnement?.annee_licence || "L1",
    abonne: abonnement?.actif === true,
    plan: abonnement?.plan || "gratuit",
    avatar: (user.user_metadata?.nom || user.email).slice(0, 2).toUpperCase(),
    stripe_customer_id: abonnement?.stripe_customer_id,
  };
}

// Écouter les changements de session (utile pour détecter le retour de Stripe)
export function onAuthChange(callback) {
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
}
