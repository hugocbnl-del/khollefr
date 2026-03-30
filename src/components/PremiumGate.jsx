import { useState } from "react";
import { redirectToCheckout } from "../lib/stripe";

// ============================================================
// CE QUI EST GRATUIT vs PAYANT
// ============================================================
export const FREEMIUM = {
  // Arrêts : les "important: true" sont gratuits, les autres nécessitent l'abonnement
  // sauf les arrêts marqués premium_only
  arretsLibres: true,           // lecture basique de tous les arrêts = gratuit
  ficheDetaillee: false,         // fiche IA complète = payant
  schemaVisuel: false,           // schéma timeline = payant
  chatIA: false,                 // chat IA sur l'arrêt = payant
  astuceExamen: false,           // astuce examen = payant
  telechargerFiche: false,       // téléchargement PDF = payant

  notions: true,                 // notions clés = gratuit
  auteurs: true,                 // auteurs = gratuit
  citations: true,               // lecture citations = gratuit
  copierCitation: false,         // bouton copier = payant

  methodologie: true,            // méthodologie = gratuit (sans exemples détaillés)
  exempleMethodo: false,         // exemples concrets = payant

  quiz: true,                    // 2 questions/jour = gratuit
  quizIllimite: false,           // quiz illimité = payant
  indiceIA: false,               // indice IA quiz = payant

  modeExamen: false,             // mode examen = payant
};

// ============================================================
// COMPOSANT : Badge "Premium" inline
// ============================================================
export function PremiumBadge({ style = {} }) {
  return (
    <span style={{
      fontSize: 9, fontWeight: 600, letterSpacing: "0.08em",
      textTransform: "uppercase", padding: "2px 7px", borderRadius: 20,
      background: "var(--gold-light)", color: "var(--gold-dark)",
      border: "1px solid var(--gold)", verticalAlign: "middle",
      marginLeft: 6, ...style,
    }}>
      ★ Premium
    </span>
  );
}

// ============================================================
// COMPOSANT : Verrou inline (remplace un bouton)
// ============================================================
export function LockButton({ label, userEmail, style = {} }) {
  const [loading, setLoading] = useState(false);
  const handleClick = async () => {
    setLoading(true);
    try { await redirectToCheckout(userEmail); }
    catch { setLoading(false); }
  };
  return (
    <button onClick={handleClick} disabled={loading} style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "8px 16px", borderRadius: "var(--radius-md)",
      border: "1px solid var(--gold)", background: "var(--gold-light)",
      color: "var(--gold-dark)", fontSize: 13, fontWeight: 500,
      cursor: "pointer", fontFamily: "var(--font-sans)",
      transition: "all 0.15s", ...style,
    }}>
      🔒 {loading ? "Redirection..." : label || "Débloquer"}
    </button>
  );
}

// ============================================================
// COMPOSANT : Mur payant complet (section entière bloquée)
// ============================================================
export function PremiumWall({ feature, userEmail, compact = false }) {
  const [loading, setLoading] = useState(false);

  const DESCRIPTIONS = {
    ficheDetaillee: { titre: "Fiche complète", desc: "Faits, procédure, solution, portée — générés par l'IA pour chaque arrêt." },
    schemaVisuel: { titre: "Schéma visuel", desc: "Chaque arrêt illustré étape par étape avec une timeline interactive." },
    chatIA: { titre: "Chat IA", desc: "Pose toutes tes questions sur l'arrêt, l'IA te répond instantanément." },
    astuceExamen: { titre: "Astuce examen", desc: "Comment citer cet arrêt parfaitement dans tes copies." },
    telechargerFiche: { titre: "Téléchargement PDF", desc: "Exporte la fiche en PDF pour réviser hors-ligne." },
    copierCitation: { titre: "Copier les citations", desc: "Copie les citations prêtes à l'emploi pour tes dissertations." },
    quizIllimite: { titre: "Quiz illimité", desc: "Entraîne-toi sans limite avec correction et indices IA." },
    indiceIA: { titre: "Indices IA", desc: "Reçois un indice personnalisé quand tu bloques sur une question." },
    modeExamen: { titre: "Mode examen", desc: "Filtre uniquement les arrêts tombés aux partiels des années précédentes." },
    exempleMethodo: { titre: "Exemples concrets", desc: "Des exemples rédigés pour chaque étape de la méthodologie." },
  };

  const info = DESCRIPTIONS[feature] || { titre: "Fonctionnalité Premium", desc: "Disponible avec l'abonnement Kholle.fr." };

  const handleClick = async () => {
    setLoading(true);
    try { await redirectToCheckout(userEmail); }
    catch { setLoading(false); }
  };

  if (compact) {
    return (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 16px", background: "var(--gold-light)",
        borderRadius: "var(--radius-md)", border: "1px solid var(--gold)",
        gap: 12,
      }}>
        <div style={{ fontSize: 13, color: "var(--gold-dark)" }}>
          🔒 <strong>{info.titre}</strong> — disponible en Premium
        </div>
        <button onClick={handleClick} disabled={loading} style={{
          padding: "6px 14px", border: "none", borderRadius: "var(--radius-sm)",
          background: "var(--gold)", color: "white", fontSize: 12,
          fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-sans)",
          flexShrink: 0,
        }}>
          {loading ? "..." : "7,99€/mois →"}
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: "28px 24px", background: "white",
      borderRadius: "var(--radius-lg)", border: "2px solid var(--gold)",
      textAlign: "center", boxShadow: "var(--shadow-sm)",
    }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>🔒</div>
      <div style={{ fontFamily: "var(--font-serif)", fontSize: 18, marginBottom: 8, color: "var(--ink)" }}>
        {info.titre}
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 20, lineHeight: 1.6 }}>
        {info.desc}
      </p>
      <button onClick={handleClick} disabled={loading} style={{
        padding: "11px 24px", border: "none", borderRadius: "var(--radius-md)",
        background: "var(--gold)", color: "white", fontSize: 14,
        fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-sans)",
        transition: "all 0.15s",
      }}>
        {loading ? "Redirection Stripe..." : "Débloquer pour 7,99€/mois →"}
      </button>
      <p style={{ marginTop: 10, fontSize: 11, color: "var(--ink-faint)" }}>
        Résiliation en 1 clic · Aucun engagement
      </p>
    </div>
  );
}

// ============================================================
// COMPOSANT : Bannière premium flottante en bas de page
// ============================================================
export function PremiumBanner({ userEmail, onDismiss }) {
  const [loading, setLoading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleClick = async () => {
    setLoading(true);
    try { await redirectToCheckout(userEmail); }
    catch { setLoading(false); }
  };

  return (
    <div style={{
      position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)",
      zIndex: 200, width: "calc(100% - 40px)", maxWidth: 600,
      background: "var(--ink)", color: "var(--ivory)",
      borderRadius: "var(--radius-lg)", padding: "16px 20px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: 16, boxShadow: "var(--shadow-lg)",
      animation: "fadeUp 0.4s ease",
    }}>
      <div>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>
          ★ Passe à Kholle.fr Premium
        </div>
        <div style={{ fontSize: 12, color: "rgba(249,247,242,0.65)" }}>
          Fiches IA, schémas, quiz illimité, mode examen — tout pour tes partiels.
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
        <button onClick={() => setDismissed(true)} style={{
          padding: "7px 12px", border: "1px solid rgba(249,247,242,0.2)",
          borderRadius: "var(--radius-sm)", background: "transparent",
          color: "rgba(249,247,242,0.6)", fontSize: 12, cursor: "pointer",
          fontFamily: "var(--font-sans)",
        }}>
          Plus tard
        </button>
        <button onClick={handleClick} disabled={loading} style={{
          padding: "7px 16px", border: "none", borderRadius: "var(--radius-sm)",
          background: "var(--gold)", color: "white", fontSize: 12,
          fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-sans)",
        }}>
          {loading ? "..." : "7,99€/mois →"}
        </button>
      </div>
    </div>
  );
}
