import Link from "next/link";
import { ADDRESS, LINKS, SITE } from "@/lib/constants";

const FOOTER_LINKS = [
  { label: "Instagram", href: LINKS.instagram },
  { label: "WhatsApp", href: LINKS.whatsapp },
  { label: "Localização", href: LINKS.maps },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-void pb-10 pt-20 sm:pt-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl text-bone">{SITE.name.toUpperCase()}</p>
            <p className="mt-3 font-sans text-[11px] uppercase tracking-eyebrow text-navy-light">
              {SITE.tagline}
            </p>
          </div>

          <div>
            <p className="font-sans text-[11px] uppercase tracking-eyebrow text-mist-dim">
              Navegação
            </p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="font-sans text-sm text-mist transition-colors duration-300 hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[11px] uppercase tracking-eyebrow text-mist-dim">
              Contato
            </p>
            <div className="mt-5 space-y-1 font-sans text-sm text-mist">
              <p>{ADDRESS.line1}</p>
              <p>{ADDRESS.neighborhood}</p>
              <p>{ADDRESS.city}</p>
              <a
                href={LINKS.phoneHref}
                data-cursor="link"
                className="mt-3 inline-block text-bone transition-colors duration-300 hover:text-navy-light"
              >
                {LINKS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="font-sans text-xs text-mist-dim">
            © 2026 {SITE.name}. Todos os direitos reservados.
          </p>
          <p className="font-sans text-xs text-mist-dim">{SITE.artist}</p>
        </div>
      </div>
    </footer>
  );
}
