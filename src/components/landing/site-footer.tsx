import Link from "next/link";
import { Instagram, Linkedin, Shield } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

const PRODUIT_LINKS = [
  { label: "Fonctionnalités", href: "/features" },
  { label: "Tarifs", href: "/pricing" },
  { label: "Qui sommes-nous ?", href: "/about" },
  { label: "Sécurité", href: "/security" },
  { label: "Mises à jour", href: "/changelog" },
  { label: "Blog", href: "/blog" },
];

const LEGAL_LINKS = [
  { label: "Confidentialité", href: "/privacy" },
  { label: "CGU", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Mentions légales", href: "/legal" },
];

export function SiteFooter() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8" style={{ background: "var(--ab-ink-2)", color: "var(--ab-cream)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-10 mb-10">
          {/* Logo & desc */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4 cursor-pointer">
              <ABSidebarLogo variant="dark" style={{ mixBlendMode: "screen" }} />
            </Link>
            <p className="mb-4 leading-relaxed text-sm" style={{ color: "var(--ab-cream)", opacity: 0.55 }}>
              La plateforme de gestion locative pour les bailleurs
              particuliers français qui gèrent un parc de biens. Simple,
              conforme, efficace.
            </p>
            <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "var(--ab-cream)", opacity: 0.55 }}>
              <Shield className="w-4 h-4" style={{ color: "var(--ab-success)" }} />
              <span>Conforme RGPD • 🇫🇷 Made in France</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/autobailapp/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-100"
                style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                aria-label="AutoBail sur Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/autobail"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-100"
                style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                aria-label="AutoBail sur LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Produit */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wide mb-4"
              style={{ color: "var(--ab-cream)", opacity: 0.45 }}
            >
              Produit
            </h4>
            <ul className="space-y-3">
              {PRODUIT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-opacity hover:opacity-100"
                    style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wide mb-4"
              style={{ color: "var(--ab-cream)", opacity: 0.45 }}
            >
              Légal
            </h4>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-opacity hover:opacity-100"
                    style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: "1px solid rgba(245,241,234,0.1)" }}
        >
          <div className="text-sm" style={{ color: "var(--ab-cream)", opacity: 0.35 }}>
            © 2026 AutoBail. Tous droits réservés.
          </div>
          <div className="text-sm" style={{ color: "var(--ab-cream)", opacity: 0.35 }}>
            contact@autobail.fr
          </div>
        </div>
      </div>
    </footer>
  );
}
