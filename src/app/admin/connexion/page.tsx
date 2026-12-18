import type { Metadata } from "next";
import { TchakanMark } from "@/components/ui/TchakanMark";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Connexion" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; session?: string }> }) {
  const { next, session } = await searchParams;
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <div className="grain relative hidden flex-col justify-between overflow-hidden bg-forest p-12 text-cream lg:flex">
        <div className="pattern-tribal absolute inset-0" aria-hidden />
        <div className="relative flex items-center gap-3">
          <TchakanMark className="h-11 w-11" />
          <span className="font-brush text-2xl">TCHAKAN</span>
        </div>
        <div className="relative">
          <p className="eyebrow text-sage">Back-office</p>
          <p className="mt-4 max-w-md font-condensed text-6xl uppercase leading-[0.95]">
            Commandes, stock,
            <br />
            catalogue.
            <br />
            <span className="text-sage">Un seul endroit.</span>
          </p>
        </div>
        <p className="relative text-sm text-cream/60">Accès réservé à l&apos;équipe TCHAKAN.</p>
      </div>

      <div className="flex items-center justify-center bg-cream px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <TchakanMark className="h-10 w-10" />
            <span className="font-brush text-2xl">TCHAKAN</span>
          </div>
          <h1 className="font-condensed text-4xl uppercase">Connexion</h1>
          <p className="mb-8 mt-1 text-sm text-ink/60">Identifie-toi pour accéder au back-office.</p>
          <LoginForm
            next={next}
            notice={session === "expiree" ? "Ta session a expiré : reconnecte-toi pour continuer." : undefined}
          />
        </div>
      </div>
    </div>
  );
}
