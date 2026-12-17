import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/ui/ContactForm";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Une question, une commande, une collaboration ? Contacte TCHAKAN sur WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { social, email } = siteConfig;
  const channels = [
    { href: buildWhatsAppUrl("Bonjour TCHAKAN !"), label: "WhatsApp", detail: siteConfig.whatsappDisplay, Icon: WhatsAppIcon },
    { href: social.tiktok, label: "TikTok", detail: social.tiktokHandle, Icon: TikTokIcon },
    social.instagram && { href: social.instagram, label: "Instagram", detail: "Suivre TCHAKAN", Icon: InstagramIcon },
    social.facebook && { href: social.facebook, label: "Facebook", detail: "Suivre TCHAKAN", Icon: FacebookIcon },
    email && { href: `mailto:${email}`, label: "E-mail", detail: email, Icon: Mail },
  ].filter(Boolean) as { href: string; label: string; detail: string; Icon: React.ComponentType<{ className?: string }> }[];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons-en"
        intro="Une question sur une pièce, une taille, une commande ou une collaboration ? Le plus rapide, c'est WhatsApp."
      />
      <div className="container-x grid gap-10 pb-24 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <ul className="space-y-3">
          {channels.map(({ href, label, detail, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-[1.5rem] bg-white p-5 transition-colors hover:bg-mist"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest text-cream transition-transform group-hover:-rotate-6">
                  <Icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-bold uppercase tracking-tight">{label}</span>
                  <span className="text-sm text-ink/60">{detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="rounded-[2rem] bg-white p-6 md:p-10">
          <h2 className="brush-title text-4xl">Écris-nous</h2>
          <p className="mt-2 text-sm text-ink/60">Ton message est transmis directement à TCHAKAN via WhatsApp.</p>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
