// ============================================================
// SYSTÈME DE GAMIFICATION — KHOLLE.FR
// ============================================================

// NIVEAUX & TITRES
export const NIVEAUX = [
  { niveau: 1, titre: "Étudiant en droit",    emoji: "📖", xp_min: 0,    couleur: "#B5B0A7" },
  { niveau: 2, titre: "Initié du prétoire",   emoji: "⚖️", xp_min: 50,   couleur: "#5DCAA5" },
  { niveau: 3, titre: "Légiste",              emoji: "📜", xp_min: 150,  couleur: "#378ADD" },
  { niveau: 4, titre: "Jurisconsulte",        emoji: "🏛️", xp_min: 350,  couleur: "#7F77DD" },
  { niveau: 5, titre: "Avocat stagiaire",     emoji: "👔", xp_min: 700,  couleur: "#C9913A" },
  { niveau: 6, titre: "Maître du barreau",    emoji: "⚔️", xp_min: 1200, couleur: "#D85A30" },
  { niveau: 7, titre: "Superjuriste",         emoji: "🌟", xp_min: 2000, couleur: "#8B2635" },
];

// XP GAGNÉS PAR ACTION
export const XP_ACTIONS = {
  connexion_quotidienne: 5,
  arret_lu: 3,
  fiche_complete_lue: 8,
  quiz_question_correcte: 10,
  quiz_question_fausse: 2,
  quiz_termine: 15,
  streak_3_jours: 20,
  streak_7_jours: 50,
  streak_30_jours: 150,
  citation_copiee: 2,
  notion_lue: 3,
  methodologie_lue: 5,
};

// BADGES
export const BADGES = [
  // Connexion & streak
  {
    id: "premiere_connexion",
    nom: "Première plaidoirie",
    description: "Tu t'es connecté pour la première fois",
    emoji: "🎓",
    categorie: "connexion",
    condition: (stats) => stats.total_connexions >= 1,
    rare: false,
  },
  {
    id: "streak_3",
    nom: "3 jours d'affilée",
    description: "Connecté 3 jours consécutifs",
    emoji: "🔥",
    categorie: "streak",
    condition: (stats) => stats.streak_max >= 3,
    rare: false,
  },
  {
    id: "streak_7",
    nom: "Semaine parfaite",
    description: "7 jours consécutifs de révision",
    emoji: "⚡",
    categorie: "streak",
    condition: (stats) => stats.streak_max >= 7,
    rare: false,
  },
  {
    id: "streak_30",
    nom: "Juriste acharné",
    description: "30 jours consécutifs — tu es impressionnant",
    emoji: "💎",
    categorie: "streak",
    condition: (stats) => stats.streak_max >= 30,
    rare: true,
  },
  // Arrêts
  {
    id: "arret_10",
    nom: "Premiers arrêts",
    description: "10 arrêts consultés",
    emoji: "📚",
    categorie: "arrêts",
    condition: (stats) => stats.arrets_lus >= 10,
    rare: false,
  },
  {
    id: "arret_50",
    nom: "Connaisseur",
    description: "50 arrêts consultés",
    emoji: "🏛️",
    categorie: "arrêts",
    condition: (stats) => stats.arrets_lus >= 50,
    rare: false,
  },
  {
    id: "arret_tous",
    nom: "Encyclopédiste",
    description: "Tous les arrêts de ton année consultés",
    emoji: "🌍",
    categorie: "arrêts",
    condition: (stats) => stats.arrets_lus >= stats.total_arrets_annee,
    rare: true,
  },
  // Quiz
  {
    id: "quiz_premier",
    nom: "Premier quiz",
    description: "Tu as terminé ton premier quiz",
    emoji: "🧠",
    categorie: "quiz",
    condition: (stats) => stats.quiz_termines >= 1,
    rare: false,
  },
  {
    id: "quiz_parfait",
    nom: "Parfait !",
    description: "Un quiz terminé avec 100% de bonnes réponses",
    emoji: "🎯",
    categorie: "quiz",
    condition: (stats) => stats.quiz_parfaits >= 1,
    rare: false,
  },
  {
    id: "quiz_10",
    nom: "Rodé",
    description: "10 quiz complétés",
    emoji: "🏆",
    categorie: "quiz",
    condition: (stats) => stats.quiz_termines >= 10,
    rare: false,
  },
  // XP & niveaux
  {
    id: "niveau_3",
    nom: "Légiste",
    description: "Atteint le niveau 3",
    emoji: "📜",
    categorie: "niveau",
    condition: (stats) => stats.xp_total >= 150,
    rare: false,
  },
  {
    id: "niveau_7",
    nom: "Superjuriste",
    description: "Niveau maximum atteint — la légende",
    emoji: "🌟",
    categorie: "niveau",
    condition: (stats) => stats.xp_total >= 2000,
    rare: true,
  },
  // Spéciaux
  {
    id: "noctambule",
    nom: "Noctambule du droit",
    description: "Connecté après 23h — les partiels approchent !",
    emoji: "🌙",
    categorie: "special",
    condition: (stats) => stats.connexion_nuit === true,
    rare: false,
  },
  {
    id: "matinal",
    nom: "Lève-tôt",
    description: "Connecté avant 7h du matin",
    emoji: "🌅",
    categorie: "special",
    condition: (stats) => stats.connexion_matin === true,
    rare: false,
  },
];

// ============================================================
// FONCTIONS UTILITAIRES
// ============================================================

// Calcule le niveau à partir des XP
export function getNiveau(xp) {
  let niveau = NIVEAUX[0];
  for (const n of NIVEAUX) {
    if (xp >= n.xp_min) niveau = n;
    else break;
  }
  return niveau;
}

// Calcule les XP nécessaires pour le prochain niveau
export function getProgressionNiveau(xp) {
  const niveauActuel = getNiveau(xp);
  const indexActuel = NIVEAUX.findIndex(n => n.niveau === niveauActuel.niveau);
  const prochainNiveau = NIVEAUX[indexActuel + 1];
  if (!prochainNiveau) return { pct: 100, xpRestant: 0, prochainNiveau: null };
  const xpDansCeNiveau = xp - niveauActuel.xp_min;
  const xpPourPasserNiveau = prochainNiveau.xp_min - niveauActuel.xp_min;
  const pct = Math.min(100, Math.round((xpDansCeNiveau / xpPourPasserNiveau) * 100));
  return { pct, xpRestant: prochainNiveau.xp_min - xp, prochainNiveau };
}

// Vérifie quels badges sont débloqués
export function getBadgesDebloques(stats) {
  return BADGES.filter(b => {
    try { return b.condition(stats); }
    catch { return false; }
  });
}

// Stats par défaut pour un nouvel utilisateur
export function defaultStats() {
  return {
    xp_total: 0,
    streak_actuel: 0,
    streak_max: 0,
    total_connexions: 0,
    arrets_lus: 0,
    total_arrets_annee: 42,
    quiz_termines: 0,
    quiz_parfaits: 0,
    badges_debloques: [],
    derniere_connexion: null,
    connexion_nuit: false,
    connexion_matin: false,
    historique_xp: [], // [{date, action, xp}]
  };
}

// Met à jour le streak et retourne les XP bonus
export function calculerStreak(stats) {
  const aujourd_hui = new Date().toDateString();
  const derniere = stats.derniere_connexion
    ? new Date(stats.derniere_connexion).toDateString()
    : null;

  if (derniere === aujourd_hui) {
    // Déjà connecté aujourd'hui, pas de changement
    return { ...stats, xp_bonus: 0 };
  }

  const hier = new Date();
  hier.setDate(hier.getDate() - 1);
  const etaitHier = derniere === hier.toDateString();

  const nouvelleStreak = etaitHier ? stats.streak_actuel + 1 : 1;
  const streakMax = Math.max(stats.streak_max || 0, nouvelleStreak);

  // Bonus XP pour les paliers de streak
  let xp_bonus = XP_ACTIONS.connexion_quotidienne;
  if (nouvelleStreak === 3) xp_bonus += XP_ACTIONS.streak_3_jours;
  if (nouvelleStreak === 7) xp_bonus += XP_ACTIONS.streak_7_jours;
  if (nouvelleStreak === 30) xp_bonus += XP_ACTIONS.streak_30_jours;

  const heure = new Date().getHours();

  return {
    ...stats,
    streak_actuel: nouvelleStreak,
    streak_max: streakMax,
    total_connexions: (stats.total_connexions || 0) + 1,
    derniere_connexion: new Date().toISOString(),
    connexion_nuit: heure >= 23 || heure < 2,
    connexion_matin: heure >= 5 && heure < 7,
    xp_bonus,
  };
}
