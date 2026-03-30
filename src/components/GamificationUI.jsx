import { useState } from "react";
import { BADGES, NIVEAUX, getBadgesDebloques } from "../lib/gamification";

// ============================================================
// NOTIFICATION XP FLOTTANTE (apparaît brièvement)
// ============================================================
export function XPNotification({ xpGagne }) {
  if (!xpGagne) return null;
  return (
    <div style={{
      position: "fixed", top: 72, right: 20, zIndex: 500,
      background: "var(--ink)", color: "var(--gold)",
      padding: "10px 18px", borderRadius: "var(--radius-md)",
      fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 8,
      animation: "fadeUp 0.3s ease",
      boxShadow: "var(--shadow-md)",
    }}>
      <span style={{ fontSize: 16 }}>⚡</span>
      +{xpGagne.xp} XP
    </div>
  );
}

// ============================================================
// POPUP NOUVEAU BADGE
// ============================================================
export function BadgePopup({ badge, onDismiss }) {
  if (!badge) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 600,
      background: "rgba(26,24,20,0.6)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }} onClick={onDismiss}>
      <div style={{
        background: "white", borderRadius: "var(--radius-lg)",
        padding: "40px 36px", textAlign: "center", maxWidth: 320,
        animation: "fadeUp 0.35s ease",
        border: badge.rare ? "2px solid var(--gold)" : "1px solid var(--border)",
        boxShadow: "var(--shadow-lg)",
      }}>
        {badge.rare && (
          <div style={{
            fontSize: 10, fontWeight: 600, letterSpacing: "0.1em",
            textTransform: "uppercase", color: "var(--gold-dark)",
            background: "var(--gold-light)", padding: "3px 12px",
            borderRadius: 20, display: "inline-block", marginBottom: 16,
          }}>
            ✦ Badge rare
          </div>
        )}
        <div style={{ fontSize: 56, marginBottom: 16, lineHeight: 1 }}>{badge.emoji}</div>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: 22, marginBottom: 8 }}>
          Badge débloqué !
        </div>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, color: "var(--ink)" }}>
          {badge.nom}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.6, marginBottom: 24 }}>
          {badge.description}
        </div>
        <button onClick={onDismiss} style={{
          padding: "10px 24px", border: "none", borderRadius: "var(--radius-md)",
          background: "var(--gold)", color: "white", fontFamily: "var(--font-sans)",
          fontSize: 14, fontWeight: 500, cursor: "pointer",
        }}>
          Super ! 🎉
        </button>
      </div>
    </div>
  );
}

// ============================================================
// BARRE XP + NIVEAU (dans le header)
// ============================================================
export function XPBar({ niveau, progression, stats, compact = false }) {
  if (!niveau || !progression || !stats) return null;

  if (compact) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 14 }}>{niveau.emoji}</span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--ink)", lineHeight: 1 }}>
            {niveau.titre}
          </div>
          <div style={{ width: 80, height: 4, background: "var(--parchment)", borderRadius: 2, marginTop: 3 }}>
            <div style={{
              height: "100%", borderRadius: 2,
              background: niveau.couleur,
              width: `${progression.pct}%`,
              transition: "width 0.5s ease",
            }} />
          </div>
        </div>
        <span style={{ fontSize: 11, color: "var(--ink-faint)", fontWeight: 500 }}>
          {stats.xp_total || 0} XP
        </span>
      </div>
    );
  }

  return (
    <div style={{ padding: "16px 20px", background: "var(--parchment)", borderRadius: "var(--radius-md)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>{niveau.emoji}</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>{niveau.titre}</div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>Niveau {niveau.niveau}</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: niveau.couleur }}>{stats.xp_total || 0} XP</div>
          {progression.prochainNiveau && (
            <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>
              encore {progression.xpRestant} XP → {progression.prochainNiveau.titre}
            </div>
          )}
        </div>
      </div>
      <div style={{ height: 8, background: "white", borderRadius: 4, overflow: "hidden", border: "1px solid var(--border)" }}>
        <div style={{
          height: "100%", borderRadius: 4,
          background: niveau.couleur,
          width: `${progression.pct}%`,
          transition: "width 0.6s ease",
        }} />
      </div>
      {progression.prochainNiveau && (
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ fontSize: 10, color: "var(--ink-faint)" }}>{niveau.titre}</span>
          <span style={{ fontSize: 10, color: "var(--ink-faint)" }}>{progression.prochainNiveau.emoji} {progression.prochainNiveau.titre}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================
// STREAK DISPLAY
// ============================================================
export function StreakDisplay({ stats }) {
  if (!stats) return null;
  const streak = stats.streak_actuel || 0;
  const flammeColor = streak >= 7 ? "#EF9F27" : streak >= 3 ? "#D85A30" : "#B5B0A7";

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6,
      padding: "6px 12px", borderRadius: 20,
      background: streak > 0 ? "rgba(215,90,48,0.08)" : "var(--parchment)",
      border: `1px solid ${streak > 0 ? "rgba(215,90,48,0.2)" : "var(--border)"}`,
    }}>
      <span style={{ fontSize: 16, filter: streak === 0 ? "grayscale(1)" : "none" }}>🔥</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: flammeColor }}>{streak}</span>
      <span style={{ fontSize: 11, color: "var(--ink-muted)" }}>
        {streak <= 1 ? "jour" : "jours"}
      </span>
    </div>
  );
}

// ============================================================
// PAGE PROFIL GAMIFICATION COMPLÈTE
// ============================================================
export function ProfilGamification({ user, stats, niveau, progression, onBack }) {
  const [onglet, setOnglet] = useState("progression");
  if (!stats || !niveau) return null;

  const badgesDebloques = getBadgesDebloques(stats);
  const badgesIds = stats.badges_debloques || [];
  const categoriesBadges = ["connexion", "streak", "arrêts", "quiz", "niveau", "special"];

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
        <span style={{ fontFamily: "var(--font-serif)", fontSize: 16 }}>Mon profil</span>
      </header>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "32px 24px" }}>
        {/* Carte profil */}
        <div className="card" style={{
          marginBottom: 24, padding: "28px",
          background: `linear-gradient(135deg, ${niveau.couleur}15, white)`,
          border: `1px solid ${niveau.couleur}40`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: niveau.couleur, color: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, fontWeight: 700, flexShrink: 0,
            }}>
              {user.avatar}
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: 20, marginBottom: 2 }}>
                {user.nom}
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 6 }}>
                {user.email} · {user.annee}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 18 }}>{niveau.emoji}</span>
                <span style={{ fontWeight: 600, color: niveau.couleur, fontSize: 14 }}>
                  {niveau.titre}
                </span>
                <span style={{ fontSize: 12, color: "var(--ink-faint)" }}>
                  · Niveau {niveau.niveau}
                </span>
              </div>
            </div>
          </div>

          {/* Stats rapides */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
            {[
              { label: "XP total", value: stats.xp_total || 0, suffix: " XP" },
              { label: "Streak max", value: stats.streak_max || 0, suffix: "j" },
              { label: "Arrêts lus", value: stats.arrets_lus || 0, suffix: "" },
              { label: "Badges", value: badgesIds.length, suffix: "" },
            ].map(({ label, value, suffix }) => (
              <div key={label} style={{
                background: "white", borderRadius: "var(--radius-md)",
                padding: "12px", textAlign: "center",
                border: "1px solid var(--border)",
              }}>
                <div style={{ fontWeight: 700, fontSize: 20, color: "var(--ink)" }}>
                  {value}{suffix}
                </div>
                <div style={{ fontSize: 10, color: "var(--ink-muted)", marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Barre XP */}
          <XPBar niveau={niveau} progression={progression} stats={stats} />
        </div>

        {/* Streak actuel */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
                🔥 Série en cours
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                {stats.streak_actuel > 0
                  ? `Tu révises depuis ${stats.streak_actuel} jour${stats.streak_actuel > 1 ? "s" : ""} d'affilée !`
                  : "Connecte-toi demain pour commencer une série !"
                }
              </div>
            </div>
            <div style={{
              fontFamily: "var(--font-serif)", fontSize: 48, fontWeight: 700,
              color: stats.streak_actuel >= 7 ? "#EF9F27" : stats.streak_actuel >= 3 ? "#D85A30" : "var(--ink-faint)",
              lineHeight: 1,
            }}>
              {stats.streak_actuel || 0}
            </div>
          </div>
          {/* Calendrier des 7 derniers jours */}
          <div style={{ marginTop: 16, display: "flex", gap: 6 }}>
            {Array.from({ length: 7 }).map((_, i) => {
              const actif = i < (stats.streak_actuel || 0);
              return (
                <div key={i} style={{
                  flex: 1, height: 8, borderRadius: 4,
                  background: actif ? "#D85A30" : "var(--parchment)",
                  transition: "background 0.2s",
                }} />
              );
            })}
          </div>
          <div style={{ marginTop: 6, fontSize: 10, color: "var(--ink-faint)", display: "flex", justifyContent: "space-between" }}>
            <span>Il y a 6j</span>
            <span>Aujourd'hui</span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--border)", marginBottom: 24 }}>
          {[
            { id: "progression", label: "🎯 Niveaux" },
            { id: "badges", label: `🏅 Badges (${badgesIds.length}/${BADGES.length})` },
          ].map(t => (
            <button key={t.id} onClick={() => setOnglet(t.id)} style={{
              padding: "10px 18px", border: "none", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: 13, background: "transparent",
              color: onglet === t.id ? "var(--ink)" : "var(--ink-muted)",
              borderBottom: onglet === t.id ? "2px solid var(--gold)" : "2px solid transparent",
              marginBottom: -1, fontWeight: onglet === t.id ? 500 : 400,
            }}>{t.label}</button>
          ))}
        </div>

        {/* Niveaux */}
        {onglet === "progression" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {NIVEAUX.map((n, i) => {
              const atteint = (stats.xp_total || 0) >= n.xp_min;
              const estActuel = n.niveau === niveau.niveau;
              return (
                <div key={n.niveau} className="card" style={{
                  display: "flex", alignItems: "center", gap: 16,
                  opacity: atteint ? 1 : 0.5,
                  border: estActuel ? `2px solid ${n.couleur}` : "1px solid var(--border)",
                  background: estActuel ? `${n.couleur}10` : "white",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
                    background: atteint ? n.couleur : "var(--parchment)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20,
                  }}>
                    {atteint ? n.emoji : "🔒"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: atteint ? n.couleur : "var(--ink-faint)" }}>
                      {n.titre} {estActuel && <span style={{ fontSize: 10, background: n.couleur, color: "white", padding: "1px 7px", borderRadius: 20, marginLeft: 6 }}>Actuel</span>}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>Niveau {n.niveau} · {n.xp_min} XP</div>
                  </div>
                  {atteint
                    ? <span style={{ color: n.couleur, fontSize: 18 }}>✓</span>
                    : <span style={{ fontSize: 12, color: "var(--ink-faint)" }}>{n.xp_min - (stats.xp_total || 0)} XP manquants</span>
                  }
                </div>
              );
            })}
          </div>
        )}

        {/* Badges */}
        {onglet === "badges" && (
          <div>
            {categoriesBadges.map(cat => {
              const badgesCat = BADGES.filter(b => b.categorie === cat);
              if (badgesCat.length === 0) return null;
              const labelsCategories = {
                connexion: "Connexion", streak: "Série", "arrêts": "Arrêts",
                quiz: "Quiz", niveau: "Niveaux", special: "Spéciaux ✨",
              };
              return (
                <div key={cat} style={{ marginBottom: 28 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: 12 }}>
                    {labelsCategories[cat]}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 10 }}>
                    {badgesCat.map(badge => {
                      const debloques = badgesIds.includes(badge.id);
                      return (
                        <div key={badge.id} className="card" style={{
                          textAlign: "center", padding: "16px 12px",
                          opacity: debloques ? 1 : 0.4,
                          border: badge.rare && debloques ? "2px solid var(--gold)" : "1px solid var(--border)",
                          background: badge.rare && debloques ? "var(--gold-light)" : "white",
                        }}>
                          <div style={{ fontSize: 28, marginBottom: 8, filter: debloques ? "none" : "grayscale(1)" }}>
                            {badge.emoji}
                          </div>
                          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: "var(--ink)" }}>
                            {badge.nom}
                          </div>
                          <div style={{ fontSize: 10, color: "var(--ink-muted)", lineHeight: 1.4 }}>
                            {debloques ? badge.description : "???"}
                          </div>
                          {badge.rare && debloques && (
                            <div style={{ marginTop: 6, fontSize: 9, color: "var(--gold-dark)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                              ✦ Rare
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
