import type { Metadata } from "next";
import { InfoPage, ToComplete } from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "Guide des tailles",
  description: "Trouve la bonne taille pour tes t-shirts, hoodies et sweats TCHAKAN.",
  alternates: { canonical: "/guide-des-tailles" },
};

/** Mesures à renseigner par TCHAKAN (en cm). null = non renseigné. */
const sizes: { size: string; chest: number | null; length: number | null }[] = [
  { size: "S", chest: null, length: null },
  { size: "M", chest: null, length: null },
  { size: "L", chest: null, length: null },
  { size: "XL", chest: null, length: null },
  { size: "XXL", chest: null, length: null },
];

export default function SizeGuidePage() {
  return (
    <InfoPage eyebrow="Aide" title="Guide des tailles" intro="Pour trouver la coupe qui te ressemble. En cas de doute, demande conseil sur WhatsApp.">
      <h2>T-shirts, hoodies et sweats</h2>
      <div className="not-prose mt-4 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <caption className="sr-only">Mesures des vêtements par taille, en centimètres</caption>
          <thead className="bg-forest text-cream">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Taille</th>
              <th scope="col" className="px-5 py-3 font-semibold">Largeur poitrine (cm)</th>
              <th scope="col" className="px-5 py-3 font-semibold">Longueur (cm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {sizes.map((s) => (
              <tr key={s.size}>
                <th scope="row" className="px-5 py-3 font-bold">{s.size}</th>
                <td className="px-5 py-3 text-ink/60">{s.chest ?? "à renseigner"}</td>
                <td className="px-5 py-3 text-ink/60">{s.length ?? "à renseigner"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ToComplete>mesures réelles de chaque modèle (fichier src/app/guide-des-tailles/page.tsx).</ToComplete>

      <h2>Comment prendre tes mesures</h2>
      <ul>
        <li><strong>Largeur poitrine :</strong> pose un vêtement qui te va bien à plat et mesure d&apos;une aisselle à l&apos;autre.</li>
        <li><strong>Longueur :</strong> mesure du point le plus haut de l&apos;épaule jusqu&apos;au bas du vêtement.</li>
        <li>Compare ces mesures au tableau ci-dessus. Entre deux tailles ? Prends la plus grande pour un effet plus ample.</li>
      </ul>

      <h2>Casquettes et accessoires</h2>
      <p>Les casquettes et accessoires sont proposés en taille unique, sauf mention contraire sur la fiche produit.</p>
    </InfoPage>
  );
}
