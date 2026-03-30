// ============================================================
// SUPABASE CONFIG — remplace avec tes vraies clés
// ============================================================
export const SUPABASE_URL = "https://TON_PROJECT.supabase.co";
export const SUPABASE_ANON_KEY = "ta_clé_anon_supabase";

// ============================================================
// ANTHROPIC API — proxy via Supabase Edge Function (sécurisé)
// En prod : crée une Edge Function Supabase qui appelle Claude
// ============================================================
export const CLAUDE_PROXY_URL = `${SUPABASE_URL}/functions/v1/claude-proxy`;

// ============================================================
// STRIPE CONFIG — remplace avec ta clé publique
// ============================================================
export const STRIPE_PUBLIC_KEY = "pk_test_...";
export const STRIPE_PRICE_ID = "price_..."; // 7.99€/mois

// ============================================================
// DONNÉES MOCK — jurisprudences de démonstration
// En prod, ces données viennent de Supabase
// ============================================================
export const ARRETS_DEMO = [
  {
    id: "blanco-1873",
    titre: "Arrêt Blanco",
    juridiction: "Tribunal des Conflits",
    date: "8 février 1873",
    annee_licence: "L1",
    matiere: "admin",
    matiere_label: "Droit administratif",
    important: true,
    resume: "Fondement de l'autonomie du droit administratif. La responsabilité de l'État pour les dommages causés par ses services publics ne peut être régie par les principes du Code civil.",
    mots_cles: ["service public", "responsabilité de l'État", "autonomie du droit administratif", "dualisme juridictionnel"],
    tombe_partiel: true,
  },
  {
    id: "labonne-1919",
    titre: "Arrêt Labonne",
    juridiction: "Conseil d'État",
    date: "8 août 1919",
    annee_licence: "L1",
    matiere: "admin",
    matiere_label: "Droit administratif",
    important: true,
    resume: "Le Président de la République dispose d'un pouvoir réglementaire propre, sans texte habilitant, pour assurer la police générale sur le territoire national.",
    mots_cles: ["pouvoir réglementaire", "police générale", "chef de l'État", "sans texte"],
    tombe_partiel: true,
  },
  {
    id: "dc-liberte-association-1971",
    titre: "Décision Liberté d'association",
    juridiction: "Conseil constitutionnel",
    date: "16 juillet 1971",
    annee_licence: "L1",
    matiere: "cc",
    matiere_label: "Droit constitutionnel",
    important: true,
    resume: "Le Conseil constitutionnel intègre le Préambule de 1958, la DDHC de 1789 et le Préambule de 1946 dans le bloc de constitutionnalité, créant ainsi une véritable hiérarchie des normes.",
    mots_cles: ["bloc de constitutionnalité", "Préambule 1946", "DDHC 1789", "hiérarchie des normes"],
    tombe_partiel: true,
  },
  {
    id: "lunus-1962",
    titre: "Arrêt Lunus",
    juridiction: "Cour de cassation, 1ère civ.",
    date: "16 janvier 1962",
    annee_licence: "L1",
    matiere: "civil",
    matiere_label: "Droit civil",
    important: true,
    resume: "Définit les conditions de la garde d'une chose. Le gardien est celui qui a l'usage, la direction et le contrôle de la chose. La garde ne peut être transférée qu'avec l'ensemble de ces attributs.",
    mots_cles: ["garde de la chose", "responsabilité du fait des choses", "usage direction contrôle", "art. 1242 C. civ."],
    tombe_partiel: false,
  },
  {
    id: "stephan-1941",
    titre: "Arrêt Stephan",
    juridiction: "Cour de cassation, Ch. réunies",
    date: "2 décembre 1941",
    annee_licence: "L1",
    matiere: "civil",
    matiere_label: "Droit civil",
    important: false,
    resume: "Précise le critère de la garde de la chose. En cas de chose en mouvement, la présomption de responsabilité joue en faveur de la victime contre le gardien.",
    mots_cles: ["garde", "chose en mouvement", "présomption", "responsabilité"],
    tombe_partiel: false,
  },
  {
    id: "nicolo-1989",
    titre: "Arrêt Nicolo",
    juridiction: "Conseil d'État",
    date: "20 octobre 1989",
    annee_licence: "L2",
    matiere: "admin",
    matiere_label: "Droit administratif",
    important: true,
    resume: "Le Conseil d'État accepte de contrôler la compatibilité des lois avec les traités internationaux, consacrant la supériorité des traités sur les lois postérieures (art. 55 Constitution).",
    mots_cles: ["contrôle de conventionalité", "traités internationaux", "art. 55", "loi postérieure"],
    tombe_partiel: true,
  },
  {
    id: "cohen-1975",
    titre: "Arrêt Jacques Vabre",
    juridiction: "Cour de cassation, Ch. mixte",
    date: "24 mai 1975",
    annee_licence: "L2",
    matiere: "cc",
    matiere_label: "Droit constitutionnel",
    important: true,
    resume: "La Cour de cassation reconnaît la primauté du droit communautaire sur la loi française postérieure, fondée sur l'art. 55 de la Constitution et la nature même du droit européen.",
    mots_cles: ["primauté droit européen", "art. 55", "contrôle de conventionalité", "loi postérieure"],
    tombe_partiel: true,
  },
  {
    id: "boulard-2007",
    titre: "Arrêt Boulard",
    juridiction: "Conseil d'État",
    date: "11 mai 2007",
    annee_licence: "L3",
    matiere: "admin",
    matiere_label: "Droit administratif",
    important: false,
    resume: "Le juge administratif peut soulever d'office le moyen tiré de l'illégalité d'un acte réglementaire servant de base légale à la décision attaquée.",
    mots_cles: ["moyens d'ordre public", "illégalité", "acte réglementaire", "juge administratif"],
    tombe_partiel: false,
  },
];

// ============================================================
// QUIZ QUESTIONS MOCK
// ============================================================
export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Quel arrêt a fondé l'autonomie du droit administratif en France ?",
    options: ["Arrêt Labonne (1919)", "Arrêt Blanco (1873)", "Décision Liberté d'association (1971)", "Arrêt Nicolo (1989)"],
    reponse: 1,
    explication: "L'arrêt Blanco de 1873 rendu par le Tribunal des Conflits est le fondateur de l'autonomie du droit administratif. Il pose que la responsabilité de l'État ne peut être régie par le Code civil.",
    arrêt_id: "blanco-1873",
  },
  {
    id: 2,
    question: "Qu'est-ce que le 'bloc de constitutionnalité' selon la décision de 1971 ?",
    options: [
      "Le seul texte de la Constitution de 1958",
      "La Constitution + DDHC 1789 + Préambule 1946",
      "Le Code civil et les lois organiques",
      "Les décisions du Conseil d'État uniquement",
    ],
    reponse: 1,
    explication: "La décision Liberté d'association de 1971 intègre dans le bloc de constitutionnalité la Constitution de 1958, la DDHC de 1789 et le Préambule de la Constitution de 1946.",
    arrêt_id: "dc-liberte-association-1971",
  },
  {
    id: 3,
    question: "Dans l'arrêt Labonne (1919), le Conseil d'État reconnaît au Président :",
    options: [
      "Un pouvoir de dissolution de l'Assemblée",
      "Un pouvoir réglementaire propre sans texte habilitant",
      "La compétence pour juger les actes administratifs",
      "Le droit de signer des traités sans ratification",
    ],
    reponse: 1,
    explication: "L'arrêt Labonne reconnaît au chef de l'État un pouvoir réglementaire propre, autonome, non subordonné à une habilitation législative, pour la police générale sur l'ensemble du territoire.",
    arrêt_id: "labonne-1919",
  },
  {
    id: 4,
    question: "Qui est 'gardien de la chose' selon l'arrêt Lunus (1962) ?",
    options: [
      "Le propriétaire légal de la chose",
      "L'assureur de la chose",
      "Celui qui a l'usage, la direction et le contrôle de la chose",
      "L'État en toutes circonstances",
    ],
    reponse: 2,
    explication: "L'arrêt Lunus définit le gardien comme la personne qui dispose de l'usage, de la direction et du contrôle de la chose au moment du dommage. Ce n'est pas nécessairement le propriétaire.",
    arrêt_id: "lunus-1962",
  },
  {
    id: 5,
    question: "L'arrêt Nicolo (1989) du Conseil d'État porte sur :",
    options: [
      "La responsabilité sans faute de l'État",
      "Le contrôle de conventionnalité des lois par rapport aux traités",
      "L'autonomie des collectivités locales",
      "La hiérarchie entre décrets et ordonnances",
    ],
    reponse: 1,
    explication: "L'arrêt Nicolo accepte enfin que le Conseil d'État contrôle la compatibilité des lois avec les traités internationaux (art. 55 Constitution), même pour les lois postérieures au traité.",
    arrêt_id: "nicolo-1989",
  },
];
