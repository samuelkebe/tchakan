import Link from "next/link";
import { getCatalog } from "@/lib/catalog-source";
import { infoLinks, navLinks, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Brand";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function Footer() {
  const { categories } = await getCatalog();
  const { social } = siteConfig;
  const socials = [
    { href: social.tiktok, label: "TikTok", Icon: TikTokIcon },
    { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: social.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((s) => s.href);

  return (
    <footer className="grain relative overflow-hidden bg-ink text-cream">
      <div aria-hidden className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-brush text-[24vw] leading-none text-cream/[0.04]">
        TCHAKAN
      </div>
      <div className="container-x relative z-[2] grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo tone="cream" />
          <p className="mt-6 text-sm leading-relaxed text-cream/70">
            Tchakan signifie <strong className="text-cream">force et authenticité</strong> en langue bété. Un streetwear qui
            célèbre l&apos;identité, la culture et l&apos;expression personnelle.
          </p>
          <p className="mt-4 font-brush text-lg text-sage">« Plus qu&apos;un vêtement, une vibe. »</p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TCHAKAN sur ${label}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 transition-colors hover:border-sage hover:bg-sage hover:text-ink"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Navigation">
          {navLinks.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Boutique">
          <FooterLink href="/boutique">Tous les produits</FooterLink>
          {categories.map((c) => (
            <FooterLink key={c.slug} href={`/boutique?categorie=${c.slug}`}>
              {c.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Aide">
          {infoLinks.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
          <li>
            <a
              href={buildWhatsAppUrl("Bonjour TCHAKAN ! J'ai une question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-sage hover:text-cream"
            >
              <WhatsAppIcon className="h-4 w-4" /> Contact WhatsApp
            </a>
          </li>
        </FooterCol>
      </div>
      <div className="container-x relative z-[2] flex flex-col gap-3 border-t border-cream/10 py-6 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} TCHAKAN. Tous droits réservés.</p>
        <p>
          Powered by{" "}
          <a
            href="https://porfolio-samuelkebe.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cream/75 underline-offset-4 transition-colors hover:text-sage hover:underline"
          >
            Samuel Kébé
          </a>
        </p>
        <p className="eyebrow text-[0.62rem] text-cream/60">{siteConfig.motto}</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-5 text-sage">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-cream/75 transition-colors hover:text-cream">
        {children}
      </Link>
    </li>
  );
}
