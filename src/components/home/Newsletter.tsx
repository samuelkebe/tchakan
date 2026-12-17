import { ArrowUpRight, BellRing, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Annotation } from "@/components/ui/Brand";
import { WhatsAppIcon } from "@/components/ui/Icons";

const perks = [
  { icon: Sparkles, label: "Nouveautés en avant-première" },
  { icon: BellRing, label: "Alertes drops & éditions limitées" },
];

/** « Reste dans le mouvement » : invitation à rejoindre la chaîne WhatsApp TCHAKAN. */
export function Newsletter() {
  return (
    <section className="paper py-20 md:py-28" aria-labelledby="newsletter-title">
      <div className="container-x">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-ink/10 bg-white px-6 py-12 text-center md:px-16 md:py-16">
          <Annotation className="text-leaf">nouveautés · drops · éditions limitées</Annotation>
          <h2 id="newsletter-title" className="brush-title mt-3 text-[2.6rem] sm:text-6xl">
            Reste dans le mouvement test deploiement auto
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-ink/70">
            Rejoins la chaîne WhatsApp TCHAKAN et reçois en premier les actualités, les nouveautés et les prochaines
            collections, directement sur ton téléphone.
          </p>

          <ul className="mx-auto mt-7 flex max-w-2xl flex-wrap justify-center gap-2">
            {perks.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-semibold text-ink/80">
                <Icon className="h-3.5 w-3.5 text-leaf" /> {label}
              </li>
            ))}
          </ul>

          <a
            href={siteConfig.social.whatsappChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-8 min-h-14 px-8 text-[0.82rem]"
          >
            <WhatsAppIcon className="h-5 w-5" /> Rejoindre la chaîne WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-sm text-ink/50">Gratuit : tu peux quitter la chaîne à tout moment.</p>
        </div>
      </div>
    </section>
  );
}
