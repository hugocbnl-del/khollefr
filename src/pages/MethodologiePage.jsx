import { useState } from "react";
import { METHODOLOGIES } from "../lib/contentData";

const TYPE_COLORS = {
  dissertation: { bg: "var(--purple-light)", color: "var(--purple)", label: "Dissertation" },
  commentaire: { bg: "var(--teal-light)", color: "var(--teal)", label: "Commentaire d'arrêt" },
  cas_pratique: { bg: "var(--gold-light)", color: "var(--gold-dark)", label: "Cas pratique" },
};

export default function MethodologiePage({ user, onBack }) {
  const [selected, setSelected] = useState(null);
  const [etapeOuverte, setEtapeOuverte] = useState(null);

  const methodo = selected ? METHODOLOGIES.find(m => m.id === selected) : null;

  return (
    <div style={{ minHeight: "100vh", background: "var(--ivory)" }}>
      {/* Header */}
      <header style={{
        background: "white", borderBottom: "1px solid var(--border)",
        padding: "0 24px", height: 58,
        display: "flex", alignItems: "center", gap: 16,
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <button className="btn btn-ghost" onClick={selected ? () => setSelected(null) : onBack} style={{ padding: "6px 12px", fontSize: 13 }}>
          ← {selected ? "Toutes les méthodologies" : "Retour"}
        </button>
        <div style={{ width: 1, height: 20, background: "var(--border)" }} />
        <span style={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>
          {methodo ? methodo.titre : "Méthodologies juridiques"}
        </span>
      </header>

      {!selected ? (
        /* Liste des méthodologies */
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "36px 24px" }}>
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 28, marginBottom: 8 }}>
              Méthodologies juridiques
            </h1>
            <p style={{ fontSize: 14, color: "var(--ink-muted)" }}>
              Maîtrise les 3 exercices fondamentaux de ta licence. Chaque fiche détaille les étapes, les pièges à éviter et des exemples concrets.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {METHODOLOGIES.map((m, i) => {
              const style = TYPE_COLORS[m.type];
              return (
                <div
                  key={m.id}
                  className="card"
                  onClick={() => { setSelected(m.id); setEtapeOuverte(null); }}
                  style={{
                    cursor: "pointer", transition: "all 0.18s",
                    animation: `fadeUp 0.4s ease ${i * 0.08}s both`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                        <span style={{
                          fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 500,
                          background: style.bg, color: style.color,
                        }}>
                          {style.label}
                        </span>
                        <span style={{ fontSize: 11, color: "var(--ink-faint)" }}>
                          {m.etapes.length} étapes
                        </span>
                      </div>
                      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 20, marginBottom: 8 }}>
                        {m.titre}
                      </h2>
                      <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                        {m.intro}
                      </p>
                    </div>
                    <span style={{ fontSize: 22, color: "var(--ink-faint)", marginLeft: 20 }}>→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : methodo ? (
        /* Détail méthodologie */
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "36px 24px" }}>
          <div style={{ marginBottom: 28 }}>
            <span style={{
              fontSize: 11, padding: "4px 12px", borderRadius: 20, fontWeight: 500,
              background: TYPE_COLORS[methodo.type].bg,
              color: TYPE_COLORS[methodo.type].color,
            }}>
              {TYPE_COLORS[methodo.type].label}
            </span>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 28, margin: "12px 0 10px" }}>
              {methodo.titre}
            </h1>
            <p style={{ fontSize: 14, color: "var(--ink-muted)", lineHeight: 1.7 }}>{methodo.intro}</p>
          </div>

          {/* Étapes */}
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 20, marginBottom: 16 }}>
            Les {methodo.etapes.length} étapes
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
            {methodo.etapes.map((e, i) => (
              <div key={e.num} className="card" style={{ padding: "0", overflow: "hidden" }}>
                <div
                  onClick={() => setEtapeOuverte(etapeOuverte === e.num ? null : e.num)}
                  style={{
                    display: "flex", alignItems: "center", gap: 16,
                    padding: "16px 20px", cursor: "pointer",
                  }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                    background: etapeOuverte === e.num ? "var(--gold)" : "var(--parchment)",
                    color: etapeOuverte === e.num ? "white" : "var(--ink-muted)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 14, transition: "all 0.2s",
                  }}>
                    {e.num}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: 14, color: "var(--ink)" }}>{e.titre}</div>
                    {e.duree && <div style={{ fontSize: 11, color: "var(--ink-faint)", marginTop: 2 }}>⏱ {e.duree}</div>}
                  </div>
                  <span style={{ color: "var(--ink-faint)", fontSize: 14 }}>
                    {etapeOuverte === e.num ? "▲" : "▼"}
                  </span>
                </div>

                {etapeOuverte === e.num && (
                  <div style={{
                    padding: "0 20px 20px", animation: "fadeIn 0.2s ease",
                    borderTop: "1px solid var(--border)",
                  }}>
                    <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ink-soft)", margin: "14px 0 12px" }}>
                      {e.contenu}
                    </p>
                    {e.piege && (
                      <div style={{
                        padding: "10px 14px", background: "var(--crimson-light)",
                        borderLeft: "3px solid var(--crimson)", borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
                        fontSize: 12, color: "var(--crimson)",
                      }}>
                        ⚠️ <strong>Piège à éviter :</strong> {e.piege}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Conseils */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 17, marginBottom: 14 }}>
              💡 Conseils de rédaction
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {methodo.conseils_redaction.map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 10 }}>
                  <span style={{ color: "var(--gold)", fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.5 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Exemple accroche */}
          {methodo.exemple_accroche && (
            <div className="card" style={{ border: "2px solid var(--gold)" }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--gold-dark)", marginBottom: 10 }}>
                ✍️ Exemple d'accroche / de formulation
              </div>
              <p style={{
                fontFamily: "var(--font-serif)", fontSize: 13, lineHeight: 1.7,
                color: "var(--ink-soft)", fontStyle: "italic",
                padding: "12px 16px", background: "var(--gold-light)",
                borderRadius: "var(--radius-sm)",
              }}>
                {methodo.exemple_accroche}
              </p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
