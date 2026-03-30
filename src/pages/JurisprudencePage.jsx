import { useState, useEffect } from "react";
import { useClaude } from "../hooks/useClaude";

const TAG_CLASS = { cc: "tag-cc", civil: "tag-civil", admin: "tag-admin", penal: "tag-penal" };

export default function JurisprudencePage({ arrêt, user, onBack, gagnerXP }) {
  const [fiche, setFiche] = useState(null);
  const [tab, setTab] = useState("fiche"); // fiche | schema | astuce
  const [question, setQuestion] = useState("");
  const [reponseIA, setReponseIA] = useState("");
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const { genererFiche, callClaude, loading } = useClaude();

  useEffect(() => {
    if (!arrêt) return;
    if (gagnerXP) gagnerXP('arret_lu', { arrets_lus: 1 });
    genererFiche(arrêt).then(f => {
      if (f) setFiche(f);
      else {
        // Fiche de fallback si API indisponible
        setFiche({
          faits: arrêt.resume,
          procedure: "Litige porté devant la juridiction compétente.",
          probleme_juridique: `Quelle est la portée juridique des principes dégagés par ${arrêt.titre} ?`,
          solution: `La juridiction a rendu une décision fondatrice en matière de ${arrêt.matiere_label}.`,
          portee: `Cet arrêt est une référence incontournable en ${arrêt.matiere_label} pour les étudiants en ${arrêt.annee_licence}.`,
          schema: [
            { etape: 1, label: "Faits", description: "Situation à l'origine du litige" },
            { etape: 2, label: "Problème", description: "Question juridique soulevée" },
            { etape: 3, label: "Solution", description: "Décision de la juridiction" },
          ],
          astuce_exam: `Citez toujours la juridiction, la date exacte et le principe dégagé.`,
        });
      }
    });
  }, [arrêt?.id]);

  const poserQuestion = async () => {
    if (!question.trim()) return;
    setLoadingQuestion(true);
    const rep = await callClaude(
      `En lien avec l'arrêt ${arrêt.titre} (${arrêt.date}), un étudiant en ${arrêt.annee_licence} de droit pose cette question : "${question}". Réponds de façon pédagogique en 3-4 phrases.`
    );
    setReponseIA(rep || "Désolé, je n'ai pas pu générer une réponse. Vérifie ta connexion.");
    setLoadingQuestion(false);
    setQuestion("");
  };

  if (!arrêt) return null;

  return (
    <div style={{ minHeight: "100vh", background: "var(--ivory)" }}>
      {/* Header */}
      <header style={{
        background: "white", borderBottom: "1px solid var(--border)",
        padding: "0 24px", height: 58,
        display: "flex", alignItems: "center", gap: 16,
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <button className="btn btn-ghost" onClick={onBack} style={{ padding: "6px 12px", fontSize: 13 }}>
          ← Retour
        </button>
        <div style={{ width: 1, height: 20, background: "var(--border)" }} />
        <span className={`tag ${TAG_CLASS[arrêt.matiere] || "tag-cc"}`}>{arrêt.matiere_label}</span>
        <span style={{ fontSize: 12, color: "var(--ink-faint)" }}>{arrêt.juridiction} · {arrêt.date}</span>
        {arrêt.tombe_partiel && (
          <span style={{ fontSize: 10, background: "var(--crimson-light)", color: "var(--crimson)", padding: "3px 9px", borderRadius: 20, fontWeight: 500 }}>
            🎯 Tombé aux partiels
          </span>
        )}
      </header>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "36px 24px" }}>
        {/* Titre */}
        <div style={{ marginBottom: 28, animation: "fadeUp 0.4s ease" }}>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(24px, 4vw, 36px)", marginBottom: 10, lineHeight: 1.2 }}>
            {arrêt.titre}
          </h1>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {arrêt.mots_cles.map(m => (
              <span key={m} style={{ fontSize: 11, padding: "3px 10px", background: "var(--parchment)", borderRadius: 20, color: "var(--ink-soft)" }}>
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--border)", marginBottom: 28 }}>
          {[
            { id: "fiche", label: "📄 Fiche" },
            { id: "schema", label: "📊 Schéma" },
            { id: "astuce", label: "💡 Astuce examen" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "10px 18px", border: "none", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: 13,
              background: "transparent",
              color: tab === t.id ? "var(--ink)" : "var(--ink-muted)",
              borderBottom: tab === t.id ? "2px solid var(--gold)" : "2px solid transparent",
              transition: "all 0.15s", marginBottom: -1, fontWeight: tab === t.id ? 500 : 400,
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Contenu tabs */}
        {loading && !fiche ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[80, 140, 100, 120, 90].map((h, i) => (
              <div key={i} className="skeleton" style={{ height: h, borderRadius: "var(--radius-md)" }} />
            ))}
          </div>
        ) : fiche ? (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            {tab === "fiche" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { label: "Faits", content: fiche.faits, icon: "📋" },
                  { label: "Procédure", content: fiche.procedure, icon: "⚖️" },
                  { label: "Problème juridique", content: fiche.probleme_juridique, icon: "❓", accent: true },
                  { label: "Solution", content: fiche.solution, icon: "✅" },
                  { label: "Portée", content: fiche.portee, icon: "🌟" },
                ].map(({ label, content, icon, accent }) => (
                  <div key={label} className="card" style={{
                    borderLeft: accent ? "3px solid var(--gold)" : "1px solid var(--border)",
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-muted)", marginBottom: 8 }}>
                      {icon} {label}
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--ink-soft)" }}>{content}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === "schema" && (
              <div>
                <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative" }}>
                  {(fiche.schema || []).map((etape, i) => (
                    <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", paddingBottom: 24 }}>
                      {/* Timeline */}
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: "50%",
                          background: i === 0 ? "var(--gold)" : i === (fiche.schema.length - 1) ? "var(--ink)" : "var(--parchment)",
                          border: `2px solid ${i === 0 ? "var(--gold)" : "var(--border-strong)"}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, fontWeight: 700,
                          color: i === 0 ? "white" : i === (fiche.schema.length - 1) ? "var(--ivory)" : "var(--ink)",
                        }}>
                          {etape.etape}
                        </div>
                        {i < fiche.schema.length - 1 && (
                          <div style={{ width: 2, flex: 1, background: "var(--border)", minHeight: 24, marginTop: 4 }} />
                        )}
                      </div>
                      {/* Contenu */}
                      <div className="card" style={{ flex: 1, marginBottom: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6, color: "var(--ink)" }}>
                          {etape.label}
                        </div>
                        <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                          {etape.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "astuce" && (
              <div>
                <div className="card" style={{ border: "2px solid var(--gold)", background: "var(--gold-light)" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--gold-dark)", marginBottom: 12 }}>
                    💡 Astuce pour l'examen
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--ink)", fontStyle: "italic" }}>
                    {fiche.astuce_exam}
                  </p>
                </div>

                <div className="card" style={{ marginTop: 16 }}>
                  <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 14 }}>Citation à mémoriser</div>
                  <div style={{ fontSize: 12, color: "var(--ink-muted)", marginBottom: 12 }}>À citer tel quel dans tes copies</div>
                  <div style={{
                    fontFamily: "var(--font-serif)", fontSize: 13, lineHeight: 1.7,
                    padding: "14px 18px", background: "var(--parchment)",
                    borderLeft: "3px solid var(--ink)", color: "var(--ink-soft)",
                    borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
                  }}>
                    {arrêt.juridiction}, {arrêt.date} — {arrêt.titre}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* Chat IA */}
        <div className="card" style={{ marginTop: 32 }}>
          <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 15 }}>
            🤖 Pose une question à l'IA
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-muted)", marginBottom: 16 }}>
            Besoin d'une précision sur cet arrêt ? L'IA te répond.
          </div>

          {reponseIA && (
            <div style={{
              marginBottom: 16, padding: "14px 18px",
              background: "var(--teal-light)", borderRadius: "var(--radius-md)",
              fontSize: 13, lineHeight: 1.7, color: "var(--ink-soft)",
              animation: "fadeIn 0.3s ease",
            }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                Réponse IA
              </div>
              {reponseIA}
            </div>
          )}

          <div style={{ display: "flex", gap: 10 }}>
            <input
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => e.key === "Enter" && poserQuestion()}
              placeholder={`Ex : Quelle est la portée de ${arrêt.titre} sur le droit actuel ?`}
              style={{
                flex: 1, padding: "10px 16px",
                border: "1px solid var(--border-strong)",
                borderRadius: "var(--radius-md)",
                fontFamily: "var(--font-sans)", fontSize: 13,
                outline: "none", background: "white",
              }}
            />
            <button
              className="btn btn-primary"
              onClick={poserQuestion}
              disabled={loadingQuestion || !question.trim()}
              style={{ padding: "10px 18px", opacity: loadingQuestion ? 0.6 : 1 }}
            >
              {loadingQuestion ? "..." : "→"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
