import { useState } from "react";
import { QUIZ_QUESTIONS } from "../lib/data";
import { useClaude } from "../hooks/useClaude";

export default function QuizPage({ user, onBack }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [indice, setIndice] = useState("");
  const [loadingIndice, setLoadingIndice] = useState(false);
  const { donnerIndice } = useClaude();

  const q = QUIZ_QUESTIONS[current];
  const isCorrect = confirmed && selected === q.reponse;

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
    if (selected === q.reponse) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setConfirmed(false);
      setIndice("");
    }
  };

  const handleIndice = async () => {
    setLoadingIndice(true);
    const i = await donnerIndice(q.question, q.options);
    setIndice(i || "Relis attentivement le résumé des arrêts clés de ton cours.");
    setLoadingIndice(false);
  };

  const restart = () => {
    setCurrent(0); setSelected(null); setConfirmed(false);
    setScore(0); setFinished(false); setIndice("");
  };

  const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "var(--ivory)" }}>
      {/* Header */}
      <header style={{
        background: "white", borderBottom: "1px solid var(--border)",
        padding: "0 24px", height: 58,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button className="btn btn-ghost" onClick={onBack} style={{ padding: "6px 12px", fontSize: 13 }}>
            ← Retour
          </button>
          <span style={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>Quiz jurisprudence</span>
        </div>
        {!finished && (
          <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
            Question {current + 1}/{QUIZ_QUESTIONS.length} · Score : {score}
          </div>
        )}
      </header>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "48px 24px" }}>
        {finished ? (
          /* Résultats */
          <div style={{ textAlign: "center", animation: "fadeUp 0.4s ease" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>
              {pct >= 80 ? "🏆" : pct >= 60 ? "🎓" : "📚"}
            </div>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: 32, marginBottom: 8 }}>
              {score}/{QUIZ_QUESTIONS.length} bonnes réponses
            </h1>
            <div style={{
              fontSize: 48, fontWeight: 700, color: pct >= 80 ? "var(--gold)" : pct >= 60 ? "var(--teal)" : "var(--crimson)",
              fontFamily: "var(--font-serif)", marginBottom: 24,
            }}>
              {pct}%
            </div>
            <p style={{ fontSize: 14, color: "var(--ink-muted)", marginBottom: 32, lineHeight: 1.7 }}>
              {pct >= 80
                ? "Excellent ! Tu maîtrises ces arrêts. Passe aux fiches de L2."
                : pct >= 60
                ? "Pas mal ! Revois les arrêts que tu as manqués et recommence."
                : "Continue à réviser. Utilise les fiches détaillées pour consolider."
              }
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button className="btn btn-gold" onClick={restart}>Recommencer le quiz</button>
              <button className="btn btn-outline" onClick={onBack}>Voir les fiches</button>
            </div>
          </div>
        ) : (
          /* Question */
          <div style={{ animation: "fadeUp 0.35s ease" }}>
            {/* Progress */}
            <div style={{
              height: 4, background: "var(--parchment)", borderRadius: 2, marginBottom: 32, overflow: "hidden",
            }}>
              <div style={{
                height: "100%", background: "var(--gold)",
                width: `${((current) / QUIZ_QUESTIONS.length) * 100}%`,
                transition: "width 0.3s ease", borderRadius: 2,
              }} />
            </div>

            {/* Question */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: 12 }}>
                Question {current + 1}
              </div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 20, lineHeight: 1.4, color: "var(--ink)" }}>
                {q.question}
              </h2>
            </div>

            {/* Options */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {q.options.map((opt, i) => {
                let bg = "white", border = "1px solid var(--border-strong)", color = "var(--ink)";
                if (confirmed) {
                  if (i === q.reponse) { bg = "#E1F5EE"; border = "2px solid var(--teal)"; color = "var(--teal)"; }
                  else if (i === selected && i !== q.reponse) { bg = "var(--crimson-light)"; border = "2px solid var(--crimson)"; color = "var(--crimson)"; }
                  else { bg = "var(--parchment)"; color = "var(--ink-faint)"; }
                } else if (selected === i) {
                  bg = "var(--gold-light)"; border = "2px solid var(--gold)";
                }
                return (
                  <button key={i} onClick={() => !confirmed && setSelected(i)} style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "14px 18px", borderRadius: "var(--radius-md)",
                    border, background: bg, cursor: confirmed ? "default" : "pointer",
                    fontFamily: "var(--font-sans)", fontSize: 14, textAlign: "left",
                    color, transition: "all 0.15s", lineHeight: 1.5,
                  }}>
                    <span style={{
                      width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                      border: "1px solid currentColor", display: "flex",
                      alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600,
                    }}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Explication après confirmation */}
            {confirmed && (
              <div style={{
                padding: "16px 20px", marginBottom: 20,
                background: isCorrect ? "#E1F5EE" : "var(--crimson-light)",
                borderRadius: "var(--radius-md)", animation: "fadeIn 0.3s ease",
                borderLeft: `3px solid ${isCorrect ? "var(--teal)" : "var(--crimson)"}`,
              }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, color: isCorrect ? "var(--teal)" : "var(--crimson)" }}>
                  {isCorrect ? "✓ Bonne réponse !" : "✗ Pas tout à fait..."}
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ink-soft)" }}>
                  {q.explication}
                </p>
              </div>
            )}

            {/* Indice IA */}
            {!confirmed && indice && (
              <div style={{
                padding: "14px 18px", marginBottom: 20,
                background: "var(--purple-light)", borderRadius: "var(--radius-md)",
                animation: "fadeIn 0.3s ease",
              }}>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--purple)", marginBottom: 6 }}>
                  💡 Indice IA
                </div>
                <p style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.6 }}>{indice}</p>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: "flex", gap: 10 }}>
              {!confirmed ? (
                <>
                  {!indice && (
                    <button
                      className="btn btn-outline"
                      onClick={handleIndice}
                      disabled={loadingIndice}
                      style={{ fontSize: 13 }}
                    >
                      {loadingIndice ? "..." : "💡 Indice IA"}
                    </button>
                  )}
                  <button
                    className="btn btn-primary"
                    onClick={handleConfirm}
                    disabled={selected === null}
                    style={{ flex: 1, opacity: selected === null ? 0.5 : 1 }}
                  >
                    Valider ma réponse
                  </button>
                </>
              ) : (
                <button className="btn btn-gold" onClick={handleNext} style={{ flex: 1 }}>
                  {current + 1 >= QUIZ_QUESTIONS.length ? "Voir mes résultats →" : "Question suivante →"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
