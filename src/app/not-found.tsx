import Link from "next/link";
import { BrushUnderline } from "@/components/ui/Brand";
import { SiteChrome } from "@/components/layout/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="relative font-brush text-[7rem] leading-none text-forest md:text-[10rem]">
        404
        <BrushUnderline className="absolute -bottom-2 left-0 h-4 w-full text-sage" />
      </p>
      <h1 className="brush-title mt-8 text-4xl md:text-5xl">Page introuvable</h1>
      <p className="mt-4 max-w-md text-ink/65">Cette page n&apos;existe pas ou plus. La vibe continue ailleurs.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/boutique" className="btn btn-primary">Voir la boutique</Link>
        <Link href="/" className="btn btn-outline-dark">Retour à l&apos;accueil</Link>
      </div>
    </section>
    </SiteChrome>
  );
}
