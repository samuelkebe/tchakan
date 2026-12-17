"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, openWhatsApp } from "@/lib/whatsapp";
import { Annotation } from "@/components/ui/Brand";

/**
 * Inscription aux actualités.
 * Aucun service d'e-mailing n'est encore branché : l'inscription est transmise
 * à TCHAKAN par WhatsApp. Pour brancher un outil (Brevo, Mailchimp…), remplacer
 * la fonction onSubmit par un appel à son API.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Merci d'indiquer une adresse e-mail valide.");
      return;
    }
    setError("");
    openWhatsApp(
      buildWhatsAppUrl(
        `Bonjour TCHAKAN !\n\nJe souhaite recevoir vos actualités, nouveautés et prochaines collections.\n\nMon e-mail : ${email.trim()}`,
      ),
    );
    setSent(true);
  }

  return (
    <section className="paper py-20 md:py-28" aria-labelledby="newsletter-title">
      <div className="container-x">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-ink/10 bg-white px-6 py-12 text-center md:px-16 md:py-16">
          <Annotation className="text-leaf">nouveautés · drops · éditions limitées</Annotation>
          <h2 id="newsletter-title" className="brush-title mt-3 text-[2.6rem] sm:text-6xl">
            Reste dans le mouvement
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-ink/70">
            Reçois en premier les actualités, les nouveautés et les prochaines collections TCHAKAN.
          </p>
          <form onSubmit={onSubmit} noValidate className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Adresse e-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ton@email.com"
              aria-invalid={!!error}
              aria-describedby="newsletter-msg"
              className="input flex-1 rounded-full px-5"
            />
            <button type="submit" className="btn btn-primary shrink-0">
              S&apos;inscrire <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          <p id="newsletter-msg" className="mt-3 min-h-5 text-sm" role="status">
            {error ? (
              <span className="text-red-700">{error}</span>
            ) : sent ? (
              <span className="text-forest">Envoie le message WhatsApp qui vient de s&apos;ouvrir pour confirmer ton inscription.</span>
            ) : (
              <span className="text-ink/50">Ta demande d&apos;inscription est envoyée à TCHAKAN via WhatsApp.</span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
