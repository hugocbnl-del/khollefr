import { useState } from "react";

// Hook pour appeler Claude via l'API Anthropic
// En production : passe par une Edge Function Supabase pour ne pas exposer la clé API
export function useClaude() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const callClaude = async (prompt, systemPrompt = "") => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // EN PRODUCTION : retire cette ligne et passe par une Edge Function Supabase
          // "x-api-key": import.meta.env.VITE_ANTHROPIC_KEY,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt || `Tu es un expert juridique pédagogue spécialisé dans la formation des étudiants en droit français. 
Tu expliques les concepts juridiques avec clarté, précision et des exemples concrets.
Réponds toujours en français. Sois synthétique mais complet.`,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map((b) => b.text || "").join("\n") || "";
      setLoading(false);
      return text;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return null;
    }
  };

  // Génère une fiche complète pour un arrêt
  const genererFiche = async (arrêt) => {
    const prompt = `Génère une fiche pédagogique complète pour l'arrêt suivant destinée à un étudiant en ${arrêt.annee_licence} de droit :

**Arrêt : ${arrêt.titre}**
Juridiction : ${arrêt.juridiction}
Date : ${arrêt.date}
Matière : ${arrêt.matiere_label}
Résumé court : ${arrêt.resume}

La fiche doit contenir en JSON strict (pas de markdown, juste le JSON) :
{
  "faits": "Résumé des faits en 2-3 phrases simples",
  "procedure": "Historique procédural en 1-2 phrases",
  "probleme_juridique": "La question de droit posée en une phrase",
  "solution": "La solution retenue par la juridiction en 2-3 phrases",
  "portee": "La portée et l'importance de cet arrêt en 2-3 phrases",
  "schema": [
    {"etape": 1, "label": "nom_etape", "description": "description courte"},
    {"etape": 2, "label": "nom_etape", "description": "description courte"},
    {"etape": 3, "label": "nom_etape", "description": "description courte"}
  ],
  "astuce_exam": "Un conseil pratique pour citer cet arrêt à l'examen"
}`;

    const raw = await callClaude(prompt);
    if (!raw) return null;
    try {
      const clean = raw.replace(/```json|```/g, "").trim();
      return JSON.parse(clean);
    } catch {
      return { faits: raw, portee: "", solution: "", probleme_juridique: "", procedure: "", schema: [], astuce_exam: "" };
    }
  };

  // Génère une explication simple d'un concept juridique
  const expliquerConcept = async (concept, contexteArrêt) => {
    return callClaude(
      `Explique le concept juridique "${concept}" en lien avec ${contexteArrêt} en 3-4 phrases simples, adaptées à un étudiant en L1 droit. Donne un exemple concret.`
    );
  };

  // Génère un indice pour le quiz
  const donnerIndice = async (question, options) => {
    return callClaude(
      `Pour cette question de quiz en droit : "${question}"\nOptions : ${options.join(", ")}\nDonne un indice subtil sans révéler la réponse. 2 phrases maximum.`
    );
  };

  return { callClaude, genererFiche, expliquerConcept, donnerIndice, loading, error };
}
