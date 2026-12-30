// Lignes du tableau comparatif, par slug de formule.
// Le prix et la taille du groupe viennent de la base de données.
export const comparisonRows = [
  { key: "omra", label: "Omra accompagnée" },
  { key: "rites", label: "Visite des rites du Hajj" },
  { key: "medine", label: "Visites à Médine" },
  { key: "transferts", label: "Transferts" },
];

export const comparisonBySlug = {
  "formule-complete-makkah": { name: "Makkah", omra: "Oui", rites: "Oui", medine: "—", transferts: "Jeddah, Makkah" },
  "formule-standart-accompagnement-omra": { name: "Standard", omra: "Oui", rites: "Oui", medine: "—", transferts: "—" },
  "formule-complete-medine": { name: "Médine", omra: "—", rites: "—", medine: "Oui", transferts: "Gare et hôtel" },
  "formule-premium-makkah-medine": { name: "Premium", omra: "Oui", rites: "Oui", medine: "Oui", transferts: "Jeddah, Makkah, Médine" },
};
