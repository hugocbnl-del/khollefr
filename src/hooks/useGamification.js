import { useState, useEffect, useCallback } from "react";
import {
  defaultStats, calculerStreak, getBadgesDebloques,
  getNiveau, getProgressionNiveau, XP_ACTIONS,
} from "../lib/gamification";

const STORAGE_KEY = "kholle_stats_v1";

// Charge les stats depuis localStorage
function chargerStats(userId) {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${userId}`);
    return raw ? { ...defaultStats(), ...JSON.parse(raw) } : defaultStats();
  } catch { return defaultStats(); }
}

// Sauvegarde les stats dans localStorage
function sauvegarderStats(userId, stats) {
  try {
    localStorage.setItem(`${STORAGE_KEY}_${userId}`, JSON.stringify(stats));
  } catch {}
}

export function useGamification(user) {
  const [stats, setStats] = useState(null);
  const [nouveauBadge, setNouveauBadge] = useState(null);
  const [xpGagne, setXpGagne] = useState(null); // notification XP

  // Initialisation au chargement
  useEffect(() => {
    if (!user?.id && !user?.email) return;
    const userId = user.id || user.email;
    let s = chargerStats(userId);

    // Calcule le streak à la connexion
    const { xp_bonus, ...statsAvecStreak } = calculerStreak(s);
    const statsFinales = {
      ...statsAvecStreak,
      xp_total: (s.xp_total || 0) + xp_bonus,
    };

    // Vérifie les nouveaux badges
    const anciensBadges = s.badges_debloques || [];
    const tousLesBadges = getBadgesDebloques(statsFinales);
    const nouveauxBadges = tousLesBadges.filter(b => !anciensBadges.includes(b.id));

    if (nouveauxBadges.length > 0) {
      statsFinales.badges_debloques = [...anciensBadges, ...nouveauxBadges.map(b => b.id)];
      // Affiche le premier nouveau badge
      setTimeout(() => setNouveauBadge(nouveauxBadges[0]), 1000);
    }

    if (xp_bonus > 0) {
      setTimeout(() => setXpGagne({ xp: xp_bonus, raison: "Connexion du jour" }), 500);
    }

    sauvegarderStats(userId, statsFinales);
    setStats(statsFinales);
  }, [user?.id, user?.email]);

  // Ajouter des XP pour une action
  const gagnerXP = useCallback((action, extra = {}) => {
    if (!user || !stats) return;
    const userId = user.id || user.email;
    const xp = XP_ACTIONS[action] || 0;
    if (xp === 0) return;

    setStats(prev => {
      const nouvStats = {
        ...prev,
        xp_total: (prev.xp_total || 0) + xp,
        ...extra,
        historique_xp: [
          ...(prev.historique_xp || []).slice(-50),
          { date: new Date().toISOString(), action, xp },
        ],
      };

      // Vérifier nouveaux badges
      const anciens = nouvStats.badges_debloques || [];
      const tous = getBadgesDebloques(nouvStats);
      const nouveaux = tous.filter(b => !anciens.includes(b.id));
      if (nouveaux.length > 0) {
        nouvStats.badges_debloques = [...anciens, ...nouveaux.map(b => b.id)];
        setNouveauBadge(nouveaux[0]);
      }

      sauvegarderStats(userId, nouvStats);
      return nouvStats;
    });

    setXpGagne({ xp, raison: action });
    setTimeout(() => setXpGagne(null), 2500);
  }, [user, stats]);

  const dismissBadge = () => setNouveauBadge(null);

  const niveau = stats ? getNiveau(stats.xp_total || 0) : null;
  const progression = stats ? getProgressionNiveau(stats.xp_total || 0) : null;

  return {
    stats,
    niveau,
    progression,
    gagnerXP,
    nouveauBadge,
    dismissBadge,
    xpGagne,
  };
}
