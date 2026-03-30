import { useState, useMemo } from "react";
import { NOTIONS as NOTIONS_OLD, AUTEURS as AUTEURS_OLD, CITATIONS as CITATIONS_OLD } from "../lib/contentData";
import { NOTIONS_L1, AUTEURS_L1, CITATIONS_L1 } from "../lib/dataL1";
import { NOTIONS_L2, AUTEURS_L2, CITATIONS_L2 } from "../lib/dataL2";
import { NOTIONS_L3, AUTEURS_L3, CITATIONS_L3 } from "../lib/dataL3";

const NOTIONS = [...NOTIONS_OLD, ...NOTIONS_L1, ...NOTIONS_L2, ...NOTIONS_L3];
const AUTEURS = [...AUTEURS_OLD, ...AUTEURS_L1, ...AUTEURS_L2, ...AUTEURS_L3];
const CITATIONS = [...CITATIONS_OLD, ...CITATIONS_L1, ...CITATIONS_L2, ...CITATIONS_L3];

const TABS = [
  { id: "notions", label: "📖 Notions clés" },
  { id: "auteurs", label: "🎓 Auteurs & ouvrages" },
  { id: "citations", label: "💬 Citations" },
];

const MATIERES_FILTER = [
  { id: "all", label: "Toutes" },
  { id: "civil", label: "Droit civil" },
  { id: "cc", label: "Droit constitutionnel" },
  { id: "admin", label: "Droit administratif" },
  { id: "penal", label: "Droit pénal" },
];

const TYPE_CITATION = [
  { id: "all", label: "Tous" },
  { id: "doctrine", label: "Doctrine" },
  { id: "texte_fondateur", label: "Textes fondateurs" },
  { id: "magistrat", label: "Magistrats" },
];

const TAG_CLASS = { cc: "tag-cc", civil: "tag-civil", admin: "tag-admin", penal: "tag-penal" };

export default function BibliothequePage({ user, onBack }) {
  const [tab, setTab] = useState("notions");
  const [annee, setAnnee] = useState(user?.annee || "L1");
  const [matiere, setMatiere] = useState("all");
  const [typeCit, setTypeCit] = useState("all");
  const [recherche, setRecherche] = useState("");
  const [openId, setOpenId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const notionsFiltrees = useMemo(() => NOTIONS.filter(n => {
    if (n.annee_licence !== annee) return false;
    if (matiere !== "all" && n.matiere !== matiere) return false;
    if (recherche) return n.titre.toLowerCase().includes(recherche.toLowerCase()) || n.definition.toLowerCase().includes(recherche.toLowerCase());
    return true;
  }), [annee, matiere, recherche]);

  const auteursFiltres = useMemo(() => AUTEURS.filter(a => {
    if (a.annee_licence !== annee) return false;
    if (matiere !== "all" && a.matiere !== matiere) return false;
    if (recherche) return a.nom.toLowerCase().includes(recherche.toLowerCase());
    return true;
  }), [annee, matiere, recherche]);

  const citationsFiltrees = useMemo(() => CITATIONS.filter(c => {
    if (c.annee_licence !== annee) return false;
    if (matiere !== "all" && c.matiere !== matiere) return false;
    if (typeCit !== "all" && c.type !== typeCit) return false;
    if (recherche) return c.texte.toLowerCase().includes(recherche.toLowerCase()) || (c.auteur || "").toLowerCase().includes(recherche.toLowerCase());
    return true;
  }), [annee, matiere, typeCit, recherche]);

  const copier = (texte, id) => {
    navigator.clipboard.writeText(texte);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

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
        <span style={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>Bibliothèque juridique</span>
      </header>

      <div style={{ display: "flex", minHeight: "calc(100vh - 58px)" }}>
        {/* Sidebar */}
        <aside style={{
          width: 200, background: "white", borderRight: "1px solid var(--border)",
          padding: "20px 14px", flexShrink: 0,
        }}>
          <div style={{ fontSize: 10, letterSpacing: "0.1em", color: "var(--ink-faint)", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>
            Année
          </div>
          {["L1", "L2", "L3"].map(a => (
            <button key={a} onClick={() => setAnnee(a)} style={{
              width: "100%", textAlign: "left", padding: "8px 12px",
              borderRadius: "var(--radius-sm)", border: "none", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: 13, marginBottom: 2,
              background: annee === a ? "var(--gold-light)" : "transparent",
              color: annee === a ? "var(--gold-dark)" : "var(--ink-soft)",
              fontWeight: annee === a ? 600 : 400,
            }}>{a}</button>
          ))}

          <div style={{ marginTop: 20, fontSize: 10, letterSpacing: "0.1em", color: "var(--ink-faint)", textTransform: "uppercase", marginBottom: 10, fontWeight: 600 }}>
            Matière
          </div>
          {MATIERES_FILTER.map(m => (
            <button key={m.id} onClick={() => setMatiere(m.id)} style={{
              width: "100%", textAlign: "left", padding: "7px 12px",
              borderRadius: "var(--radius-sm)", border: "none", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: 12, marginBottom: 1,
              background: matiere === m.id ? "var(--parchment)" : "transparent",
              color: matiere === m.id ? "var(--ink)" : "var(--ink-muted)",
              fontWeight: matiere === m.id ? 500 : 400,
            }}>{m.label}</button>
          ))}
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: "24px", overflow: "auto" }}>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--border)", marginBottom: 24 }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                padding: "10px 18px", border: "none", cursor: "pointer",
                fontFamily: "var(--font-sans)", fontSize: 13, background: "transparent",
                color: tab === t.id ? "var(--ink)" : "var(--ink-muted)",
                borderBottom: tab === t.id ? "2px solid var(--gold)" : "2px solid transparent",
                transition: "all 0.15s", marginBottom: -1,
                fontWeight: tab === t.id ? 500 : 400,
              }}>{t.label}</button>
            ))}
            <input
              value={recherche} onChange={e => setRecherche(e.target.value)}
              placeholder="Rechercher..."
              style={{
                marginLeft: "auto", padding: "7px 14px",
                border: "1px solid var(--border-strong)", borderRadius: 20,
                fontFamily: "var(--font-sans)", fontSize: 12,
                outline: "none", background: "white", width: 200,
              }}
            />
          </div>

          {/* Filtre type citation */}
          {tab === "citations" && (
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {TYPE_CITATION.map(t => (
                <button key={t.id} onClick={() => setTypeCit(t.id)} style={{
                  fontSize: 12, padding: "5px 14px", borderRadius: 20,
                  border: "1px solid var(--border-strong)", cursor: "pointer",
                  background: typeCit === t.id ? "var(--ink)" : "white",
                  color: typeCit === t.id ? "var(--ivory)" : "var(--ink-muted)",
                  fontFamily: "var(--font-sans)",
                }}>{t.label}</button>
              ))}
            </div>
          )}

          {/* NOTIONS */}
          {tab === "notions" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {notionsFiltrees.length === 0 && <EmptyState />}
              {notionsFiltrees.map((n, i) => (
                <div key={n.id} className="card" style={{ animation: `fadeUp 0.3s ease ${i * 0.04}s both` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", cursor: "pointer" }}
                    onClick={() => setOpenId(openId === n.id ? null : n.id)}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                        <span className={`tag ${TAG_CLASS[n.matiere] || "tag-cc"}`}>{n.matiere_label}</span>
                      </div>
                      <div style={{ fontFamily: "var(--font-serif)", fontSize: 16, fontWeight: 700, marginBottom: 6 }}>
                        {n.titre}
                      </div>
                      <p style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6 }}>{n.definition}</p>
                    </div>
                    <span style={{ fontSize: 18, color: "var(--ink-faint)", marginLeft: 16, flexShrink: 0 }}>
                      {openId === n.id ? "▲" : "▼"}
                    </span>
                  </div>

                  {openId === n.id && (
                    <div style={{ marginTop: 16, borderTop: "1px solid var(--border)", paddingTop: 16, animation: "fadeIn 0.2s ease" }}>
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-faint)", marginBottom: 8 }}>
                          Éléments clés
                        </div>
                        {n.elements_cles.map((e, i) => (
                          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 6 }}>
                            <span style={{ color: "var(--gold)", fontWeight: 700, flexShrink: 0 }}>→</span>
                            <span style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.5 }}>{e}</span>
                          </div>
                        ))}
                      </div>
                      {n.distinction && (
                        <div style={{
                          padding: "10px 14px", background: "var(--gold-light)",
                          borderRadius: "var(--radius-sm)", borderLeft: "3px solid var(--gold)",
                          fontSize: 13, color: "var(--ink-soft)",
                        }}>
                          <strong>À distinguer :</strong> {n.distinction}
                        </div>
                      )}
                      <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {n.mots_cles.map(m => (
                          <span key={m} style={{ fontSize: 10, padding: "2px 8px", background: "var(--parchment)", borderRadius: 20, color: "var(--ink-soft)" }}>
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* AUTEURS */}
          {tab === "auteurs" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
              {auteursFiltres.length === 0 && <EmptyState />}
              {auteursFiltres.map((a, i) => (
                <div key={a.id} className="card" style={{ animation: `fadeUp 0.3s ease ${i * 0.05}s both` }}>
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 12 }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
                      background: "var(--ink)", color: "var(--ivory)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-serif)", fontSize: 16, fontWeight: 700,
                    }}>
                      {a.nom.split(" ").map(w => w[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontFamily: "var(--font-serif)", fontSize: 15, fontWeight: 700 }}>{a.nom}</div>
                      <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>{a.dates}</div>
                      <span className={`tag ${TAG_CLASS[a.matiere] || "tag-cc"}`} style={{ marginTop: 4, display: "inline-flex" }}>
                        {a.matiere_label}
                      </span>
                    </div>
                  </div>

                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--gold-dark)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                    {a.qualite}
                  </div>

                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 11, color: "var(--ink-faint)", marginBottom: 3 }}>Ouvrage phare</div>
                    <div style={{ fontSize: 13, fontWeight: 500, fontStyle: "italic" }}>{a.ouvrage_phare}</div>
                  </div>

                  <div style={{
                    padding: "10px 12px", background: "var(--parchment)",
                    borderLeft: "3px solid var(--gold)", borderRadius: "0 var(--radius-sm) var(--radius-sm) 0",
                    fontSize: 12, color: "var(--ink-soft)", fontStyle: "italic", lineHeight: 1.6,
                    marginBottom: 12,
                  }}>
                    "{a.citation_connue}"
                  </div>

                  <div style={{ fontSize: 12, color: "var(--ink-muted)", lineHeight: 1.6 }}>
                    {a.pourquoi_incontournable}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CITATIONS */}
          {tab === "citations" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {citationsFiltrees.length === 0 && <EmptyState />}
              {citationsFiltrees.map((c, i) => (
                <div key={c.id} className="card" style={{ animation: `fadeUp 0.3s ease ${i * 0.04}s both` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                        <span className={`tag ${TAG_CLASS[c.matiere] || "tag-cc"}`}>{c.matiere === "civil" ? "Droit civil" : c.matiere === "cc" ? "Droit const." : "Droit admin."}</span>
                        <span style={{
                          fontSize: 10, padding: "3px 9px", borderRadius: 20, fontWeight: 500,
                          background: c.type === "doctrine" ? "var(--purple-light)" : c.type === "texte_fondateur" ? "var(--gold-light)" : "var(--teal-light)",
                          color: c.type === "doctrine" ? "var(--purple)" : c.type === "texte_fondateur" ? "var(--gold-dark)" : "var(--teal)",
                        }}>
                          {c.type === "doctrine" ? "Doctrine" : c.type === "texte_fondateur" ? "Texte fondateur" : "Magistrat"}
                        </span>
                      </div>
                      <blockquote style={{
                        fontFamily: "var(--font-serif)", fontSize: 15, lineHeight: 1.7,
                        color: "var(--ink)", borderLeft: "3px solid var(--gold)",
                        paddingLeft: 16, marginBottom: 10, fontStyle: "italic",
                      }}>
                        "{c.texte}"
                      </blockquote>
                      <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                        {c.auteur && <span style={{ fontWeight: 500 }}>{c.auteur} — </span>}
                        {c.source}
                      </div>
                    </div>
                    <button
                      onClick={() => copier(`"${c.texte}" — ${c.auteur ? c.auteur + ", " : ""}${c.source}`, c.id)}
                      style={{
                        flexShrink: 0, padding: "7px 12px", border: "1px solid var(--border-strong)",
                        borderRadius: "var(--radius-sm)", background: copiedId === c.id ? "var(--gold-light)" : "white",
                        color: copiedId === c.id ? "var(--gold-dark)" : "var(--ink-muted)",
                        fontSize: 12, cursor: "pointer", fontFamily: "var(--font-sans)",
                        transition: "all 0.15s",
                      }}
                    >
                      {copiedId === c.id ? "✓ Copié" : "Copier"}
                    </button>
                  </div>
                  <div style={{
                    marginTop: 12, padding: "8px 12px",
                    background: "var(--parchment)", borderRadius: "var(--radius-sm)",
                    fontSize: 11, color: "var(--ink-muted)",
                  }}>
                    💡 <strong>Usage :</strong> {c.usage}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ textAlign: "center", padding: "60px 0", color: "var(--ink-muted)", gridColumn: "1/-1" }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>📚</div>
      <div style={{ fontSize: 15 }}>Aucun contenu pour ces critères.</div>
    </div>
  );
}
