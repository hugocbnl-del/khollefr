import { useState } from "react";

const FEATURES = [
  { icon: "⚖️", title: "181 arrêts commentés", desc: "L1, L2, L3 — tous les incontournables" },
  { icon: "🤖", title: "Fiches générées par IA", desc: "Faits, solution, portée — expliqués simplement" },
  { icon: "📊", title: "Schémas visuels", desc: "Chaque arrêt illustré pas-à-pas" },
  { icon: "🎯", title: "Mode examen", desc: "Filtre les arrêts tombés aux partiels" },
  { icon: "🧠", title: "Quiz interactifs", desc: "5 niveaux de difficulté, correction IA" },
  { icon: "📱", title: "100% mobile", desc: "Révise partout, même hors-ligne" },
];

const TEMOIGNAGES = [
  { initiales: "ML", nom: "Marie L.", promo: "L2 Droit, Paris 1", texte: "J'ai révisé l'arrêt Blanco en 10 minutes chrono. Les schémas changent tout." },
  { initiales: "TK", nom: "Thomas K.", promo: "L1 Droit, Lyon 3", texte: "Le mode examen m'a sauvé pour mes partiels. J'avais exactement les bons arrêts." },
  { initiales: "SA", nom: "Sophia A.", promo: "L3 Droit, Bordeaux", texte: "7,99€ par mois c'est rien comparé aux polycopiés. Et c'est 100x mieux." },
];

export default function LandingPage({ onSubscribe, onLogin }) {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "var(--ivory)" }}>
      {/* Nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(249,247,242,0.92)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 32px", height: 60,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: 22, letterSpacing: "-0.01em" }}>
          <span style={{ color: "var(--gold)" }}>Kholle</span>.fr
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="btn btn-ghost" onClick={onLogin}>Connexion</button>
          <button className="btn btn-gold" onClick={onSubscribe}>Commencer — 7,99€/mois</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        maxWidth: 760, margin: "0 auto", padding: "80px 32px 60px",
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "var(--gold-light)", color: "var(--gold-dark)",
          fontSize: 12, fontWeight: 500, letterSpacing: "0.06em",
          padding: "5px 14px", borderRadius: 20, marginBottom: 28,
          textTransform: "uppercase",
        }}>
          ✦ Nouveau pour 2025–2026
        </div>
        <h1 style={{
          fontFamily: "var(--font-serif)", fontSize: "clamp(36px, 6vw, 58px)",
          lineHeight: 1.15, color: "var(--ink)", marginBottom: 24,
          fontWeight: 700,
        }}>
          Maîtrise la jurisprudence.<br />
          <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Réussit</span> tes partiels.
        </h1>
        <p style={{
          fontSize: 17, color: "var(--ink-muted)", lineHeight: 1.7,
          maxWidth: 540, margin: "0 auto 36px",
        }}>
          Toutes les jurisprudences essentielles de ta licence, commentées et illustrées par l'IA. 
          De l'arrêt Blanco à Nicolo — apprends vite, retiens longtemps.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-gold" style={{ fontSize: 15, padding: "13px 28px" }} onClick={onSubscribe}>
            Essayer 7 jours gratuit →
          </button>
          <button className="btn btn-outline" onClick={onLogin}>
            J'ai déjà un compte
          </button>
        </div>
        <p style={{ marginTop: 16, fontSize: 12, color: "var(--ink-faint)" }}>
          Puis 7,99€/mois · Résiliation en 1 clic · Aucun engagement
        </p>
      </section>

      {/* Stats */}
      <section style={{
        background: "var(--ink)", color: "var(--ivory)",
        padding: "32px", display: "flex", justifyContent: "center", gap: "48px",
        flexWrap: "wrap",
      }}>
        {[
          { n: "181", label: "Arrêts commentés" },
          { n: "3", label: "Années de licence" },
          { n: "5", label: "Matières couvertes" },
          { n: "2 400+", label: "Étudiants actifs" },
        ].map(({ n, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: 36, fontWeight: 700, color: "var(--gold)" }}>{n}</div>
            <div style={{ fontSize: 13, color: "rgba(249,247,242,0.6)", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "72px 32px" }}>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 32, textAlign: "center", marginBottom: 48 }}>
          Tout ce qu'il te faut pour briller en TD
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="card"
              onMouseEnter={() => setHoveredFeature(i)}
              onMouseLeave={() => setHoveredFeature(null)}
              style={{
                transition: "all 0.2s",
                transform: hoveredFeature === i ? "translateY(-3px)" : "none",
                boxShadow: hoveredFeature === i ? "var(--shadow-md)" : "var(--shadow-sm)",
                cursor: "default",
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontWeight: 600, marginBottom: 6, fontSize: 15 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Témoignages */}
      <section style={{ background: "var(--parchment)", padding: "60px 32px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 28, textAlign: "center", marginBottom: 40 }}>
            Ce qu'en pensent les étudiants
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16 }}>
            {TEMOIGNAGES.map((t) => (
              <div key={t.initiales} className="card">
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 14 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "var(--ink)", color: "var(--ivory)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 600,
                  }}>{t.initiales}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14 }}>{t.nom}</div>
                    <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>{t.promo}</div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.6, fontStyle: "italic" }}>
                  "{t.texte}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section style={{ maxWidth: 520, margin: "0 auto", padding: "72px 32px", textAlign: "center" }}>
        <div className="card" style={{ border: "2px solid var(--gold)", padding: "36px" }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "var(--gold-dark)", textTransform: "uppercase", marginBottom: 12 }}>
            Offre unique
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: 48, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
            7,99€
          </div>
          <div style={{ fontSize: 14, color: "var(--ink-muted)", marginBottom: 28 }}>par mois · accès illimité</div>
          <ul style={{ listStyle: "none", marginBottom: 28, textAlign: "left" }}>
            {["✓ 181 arrêts avec fiches IA", "✓ Schémas et illustrations", "✓ Quiz adaptatifs", "✓ Mode examen ciblé", "✓ Mises à jour chaque rentrée", "✓ Support par chat"].map(item => (
              <li key={item} style={{ padding: "6px 0", fontSize: 14, color: "var(--ink-soft)", borderBottom: "1px solid var(--border)" }}>{item}</li>
            ))}
          </ul>
          <button className="btn btn-gold" style={{ width: "100%", fontSize: 15, padding: "14px" }} onClick={onSubscribe}>
            Commencer l'essai gratuit →
          </button>
          <p style={{ marginTop: 12, fontSize: 11, color: "var(--ink-faint)" }}>7 jours offerts · Pas de CB requise pour l'essai</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)", padding: "24px 32px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: 12, color: "var(--ink-faint)",
      }}>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>
          <span style={{ color: "var(--gold)" }}>Kholle</span>.fr
        </div>
        <div>© 2025 Kholle.fr · Mentions légales · CGU · Confidentialité</div>
      </footer>
    </div>
  );
}
