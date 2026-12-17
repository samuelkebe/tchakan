import type { CulturalIdentity, LanguageFamily } from "./identity-types";
import { identityLibrary } from "./identities-library";
import { identityPrints, printVisual } from "./identity-prints";

/** Bibliothèque complète. Pour ajouter un peuple : ajouter une entrée dans identities-library.ts. */
export const identities: CulturalIdentity[] = identityLibrary.map((i) => ({
  ...i,
  // Visuel central : celui fourni dans la fiche, sinon l'objet détouré du print TCHAKAN existant.
  visual: i.visual ?? printVisual(i.slug, i.name),
  print: i.print ?? identityPrints[i.slug] ?? null,
}));

export function getIdentity(slug: string): CulturalIdentity | undefined {
  return identities.find((i) => i.slug === slug);
}

export const families: { name: LanguageFamily; description: string }[] = (
  [
    { name: "Mandé", description: "Langues mandé : nord-ouest, ouest et centre-ouest." },
    { name: "Krou", description: "Langues krou : centre-ouest et sud-ouest." },
    { name: "Akan", description: "Langues akan (tano) : centre, est et sud-est." },
    { name: "Kwa lagunaire", description: "Langues lagunaires du sud-est, souvent dites « akan lagunaires »." },
    { name: "Gur", description: "Langues gur (voltaïques) : nord et nord-est." },
    { name: "Atlantique", description: "Langues atlantiques, dont le peul : présentes surtout au nord." },
  ] satisfies { name: LanguageFamily; description: string }[]
).filter((f) => identities.some((i) => i.family === f.name));
