/**
 * L'API ne connaît que le nom des couleurs : leur teinte d'affichage est définie ici.
 * Ajouter une ligne pour chaque nouvelle couleur saisie dans le back-office.
 */
const COLOR_HEX: Record<string, string> = {
  noir: "#171A17",
  "vert foret": "#245B37",
  "blanc casse": "#F7F5ED",
  "vert sauge": "#A8BD8C",
  blanc: "#FFFFFF",
  ecru: "#EFE8D8",
  beige: "#D9C7A7",
  sable: "#C9B48C",
  gris: "#8A8D8A",
  "gris chine": "#A3A6A3",
  anthracite: "#3A3D3A",
  kaki: "#6B6B3A",
  olive: "#5C6B2E",
  marron: "#6B4426",
  camel: "#B07A45",
  bordeaux: "#6D1A2A",
  rouge: "#B3261E",
  orange: "#D9731A",
  jaune: "#E3B51C",
  rose: "#E59AAE",
  bleu: "#2F5FA8",
  "bleu marine": "#1C2A44",
  "bleu ciel": "#8EC1E8",
  violet: "#5B3A8C",
};

const FALLBACK = "#9CA3AF";

export function colorHex(name: string): string {
  const key = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
  return COLOR_HEX[key] ?? FALLBACK;
}
