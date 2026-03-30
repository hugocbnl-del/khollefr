import { useState, useMemo } from "react";
import { ARRETS_L1 } from "../lib/dataL1";
import { ARRETS_L2 } from "../lib/dataL2";
import { ARRETS_L3 } from "../lib/dataL3";

const TOUS_ARRETS = [
  ...ARRETS_L1.filter(a => !a.fiche?.faits?.includes("[À VÉRIFIER]")),
  ...ARRETS_L2.filter(a => !a.fiche?.faits?.includes("[À VÉRIFIER]")),
  ...ARRETS_L3.filter(a => !a.fiche?.faits?.includes("[À VÉRIFIER]")),
];
import { useGamification } from "../hooks/useGamification";
import { XPBar, StreakDisplay, XPNotification, BadgePopup } from "../components/GamificationUI";

const MATIERES = [
  { id: "all", label: "Toutes" },
  { id: "cc", label: "Droit constitutionnel" },
  { id: "civil", label: "Droit civil" },
  { id: "admin", label: "Droit administratif" },
  { id: "penal", label: "Droit pénal" },
];

const TAG_CLASS = { cc: "tag-cc", civil: "tag-civil", admin: "tag-admin", penal: "tag-penal" };

export default function Dashboard({ user, onNavigate, onLogout }) {
  const [annee, setAnnee] = useState(user.annee || "L1");
  const { stats, niveau, progression, gagnerXP, nouveauBadge, dismissBadge, xpGagne } = useGamification(user);
  const [matiere, setMatiere] = useState("all");
  const [modeExamen, setModeExamen] = useState(false);
  const [recherche, setRecherche] = useState("");

  const arrêtsFiltres = useMemo(() => {
    return TOUS_ARRETS.filter(a => {
      if (a.annee_licence !== annee) return false;
      if (matiere !== "all" && a.matiere !== matiere) return false;
      if (modeExamen && !a.tombe_partiel) return false;
      if (recherche) {
        const q = recherche.toLowerCase();
        return a.titre.toLowerCase().includes(q) ||
          a.resume.toLowerCase().includes(q) ||
          a.mots_cles.some(m => m.toLowerCase().includes(q));
      }
      return true;
    });
  }, [annee, matiere, modeExamen, recherche]);

  const countByAnnee = (a) => TOUS_ARRETS.filter(x => x.annee_licence === a).length;

  return (
    <div style={{ minHeight: "100vh", background: "var(--ivory)", display: "flex", flexDirection: "column" }}>
      <XPNotification xpGagne={xpGagne} />
      <BadgePopup badge={nouveauBadge} onDismiss={dismissBadge} />
      {/* Header */}
      <header style={{
        background: "white", borderBottom: "1px solid var(--border)",
        padding: "0 24px", height: 58,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: 20 }}>
          <span style={{ color: "var(--gold)" }}>Kholle</span>.fr
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => onNavigate("bibliotheque")}>
            📚 Bibliothèque
          </button>
          <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => onNavigate("methodologie")}>
            ✍️ Méthodo
          </button>
          <button
            className="btn btn-outline"
            style={{ fontSize: 13, padding: "7px 16px" }}
            onClick={() => onNavigate("quiz")}
          >
            🧠 Quiz
          </button>
          <StreakDisplay stats={stats} />
          <XPBar niveau={niveau} progression={progression} stats={stats} compact />
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "var(--ink)", color: "var(--ivory)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 600, cursor: "pointer",
          }} title={user.nom} onClick={() => onNavigate("profil")}>
            {user.avatar}
          </div>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <aside style={{
          width: 230, background: "white", borderRight: "1px solid var(--border)",
          padding: "20px 14px", flexShrink: 0,
          display: "flex", flexDirection: "column", gap: 24,
        }}>
          {/* Années */}
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.1em", color: "var(--ink-faint)", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>
              Année
            </div>
            {["L1", "L2", "L3"].map(a => (
              <button key={a} onClick={() => setAnnee(a)} style={{
                width: "100%", textAlign: "left", padding: "9px 12px",
                borderRadius: "var(--radius-sm)", border: "none", cursor: "pointer",
                fontFamily: "var(--font-sans)", fontSize: 13,
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: 2, transition: "all 0.15s",
                background: annee === a ? "var(--gold-light)" : "transparent",
                color: annee === a ? "var(--gold-dark)" : "var(--ink-soft)",
                fontWeight: annee === a ? 600 : 400,
              }}>
                <span>{a} — {a === "L1" ? "1ère" : a === "L2" ? "2ème" : "3ème"} année</span>
                <span style={{
                  fontSize: 10, padding: "1px 7px", borderRadius: 20,
                  background: annee === a ? "var(--gold-light)" : "var(--parchment)",
                  color: annee === a ? "var(--gold-dark)" : "var(--ink-muted)",
                  border: annee === a ? "1px solid var(--gold)" : "none",
                }}>
                  {countByAnnee(a)}
                </span>
              </button>
            ))}
          </div>

          {/* Matières */}
          <div>
            <div style={{ fontSize: 10, letterSpacing: "0.1em", color: "var(--ink-faint)", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>
              Matière
            </div>
            {MATIERES.map(m => (
              <button key={m.id} onClick={() => setMatiere(m.id)} style={{
                width: "100%", textAlign: "left", padding: "8px 12px",
                borderRadius: "var(--radius-sm)", border: "none", cursor: "pointer",
                fontFamily: "var(--font-sans)", fontSize: 12,
                background: matiere === m.id ? "var(--parchment)" : "transparent",
                color: matiere === m.id ? "var(--ink)" : "var(--ink-muted)",
                fontWeight: matiere === m.id ? 500 : 400,
                marginBottom: 1, transition: "background 0.15s",
              }}>
                {m.label}
              </button>
            ))}
          </div>

          {/* Mode Examen */}
          <div style={{
            background: modeExamen ? "var(--ink)" : "var(--parchment)",
            borderRadius: "var(--radius-md)", padding: "16px",
            transition: "all 0.2s", cursor: "pointer",
          }} onClick={() => setModeExamen(!modeExamen)}>
            <div style={{ fontSize: 13, fontWeight: 600, color: modeExamen ? "var(--gold)" : "var(--ink)", marginBottom: 6 }}>
              🎯 Mode examen
            </div>
            <div style={{ fontSize: 11, color: modeExamen ? "rgba(249,247,242,0.6)" : "var(--ink-muted)", lineHeight: 1.5 }}>
              {modeExamen ? "Actif — seuls les arrêts tombés aux partiels" : "Filtre les arrêts les plus tombés"}
            </div>
            <div style={{
              marginTop: 10, padding: "5px 10px", borderRadius: 20,
              background: modeExamen ? "var(--gold)" : "white",
              color: modeExamen ? "white" : "var(--ink-muted)",
              fontSize: 11, fontWeight: 500, display: "inline-block",
              border: modeExamen ? "none" : "1px solid var(--border)",
            }}>
              {modeExamen ? "Désactiver" : "Activer"}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, padding: "24px", overflow: "auto" }}>
          {/* Header */}
          <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
            <div>
              <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 24, fontWeight: 400, marginBottom: 4 }}>
                Jurisprudences — {annee}
              </h1>
              <p style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                {arrêtsFiltres.length} arrêt{arrêtsFiltres.length > 1 ? "s" : ""} · 2025–2026
                {modeExamen && <span style={{ marginLeft: 8, color: "var(--gold-dark)", fontWeight: 500 }}>· Mode examen actif</span>}
              </p>
            </div>
            <input
              value={recherche}
              onChange={e => setRecherche(e.target.value)}
              placeholder="Rechercher un arrêt, un concept..."
              style={{
                padding: "9px 16px", border: "1px solid var(--border-strong)",
                borderRadius: 24, fontFamily: "var(--font-sans)", fontSize: 13,
                outline: "none", width: 260, background: "white",
              }}
            />
          </div>

          {/* Grille */}
          {arrêtsFiltres.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--ink-muted)" }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>⚖️</div>
              <div style={{ fontSize: 15 }}>Aucun arrêt pour ces critères.</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
              {arrêtsFiltres.map((a, i) => (
                <ArrêtCard key={a.id} arrêt={a} index={i} onClick={() => onNavigate("jurisprudence", a)} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function ArrêtCard({ arrêt, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="card"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: "pointer", transition: "all 0.18s",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? "var(--shadow-md)" : "var(--shadow-sm)",
        borderColor: arrêt.important && hovered ? "var(--gold)" : "var(--border)",
        animation: `fadeUp 0.4s ease ${index * 0.05}s both`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <span className={`tag ${TAG_CLASS[arrêt.matiere] || "tag-cc"}`}>{arrêt.matiere_label}</span>
        <div style={{ display: "flex", gap: 4 }}>
          {arrêt.important && <span style={{ fontSize: 14, color: "var(--gold)" }}>★</span>}
          {arrêt.tombe_partiel && (
            <span style={{ fontSize: 10, background: "var(--crimson-light)", color: "var(--crimson)", padding: "2px 7px", borderRadius: 20, fontWeight: 500 }}>
              Partiel
            </span>
          )}
        </div>
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-faint)", marginBottom: 6 }}>{arrêt.juridiction} · {arrêt.date}</div>
      <div style={{ fontFamily: "var(--font-serif)", fontSize: 15, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>
        {arrêt.titre}
      </div>
      <div style={{ fontSize: 12, color: "var(--ink-muted)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {arrêt.resume}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
        {arrêt.mots_cles.slice(0, 2).map(m => (
          <span key={m} style={{ fontSize: 10, padding: "2px 8px", background: "var(--parchment)", borderRadius: 20, color: "var(--ink-soft)" }}>
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
