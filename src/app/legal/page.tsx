import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales — AutoBail",
  description:
    "Informations légales sur l'éditeur, l'hébergeur et les conditions d'utilisation de la plateforme AutoBail.",
  openGraph: {
    title: "Mentions légales — AutoBail",
    description:
      "Informations légales sur l'éditeur, l'hébergeur et les conditions d'utilisation de la plateforme AutoBail.",
    url: "/legal",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mentions légales — AutoBail",
    description:
      "Informations légales sur l'éditeur, l'hébergeur et les conditions d'utilisation de la plateforme AutoBail.",
  },
};
import { ArrowLeft } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

export default function LegalPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--ab-cream)" }}>
      <header className="sticky top-0 z-10" style={{ background: "var(--ab-cream)", borderBottom: "1px solid var(--ab-line)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ABSidebarLogo />
          </Link>
          <Link href="/" className="flex items-center gap-1 text-sm transition-colors" style={{ color: "var(--ab-text-3)" }}>
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl p-8 sm:p-12" style={{ background: "var(--ab-paper)", border: "1px solid var(--ab-line)" }}>
          <h1 className="text-3xl font-bold mb-2 ab-serif" style={{ color: "var(--ab-ink)", letterSpacing: "-0.02em" }}>Mentions légales</h1>
          <p className="text-sm mb-8" style={{ color: "var(--ab-text-3)" }}>Conformément à l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN)</p>

          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--ab-text-2)" }}>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Éditeur du site</h2>
              <div className="bg-gray-50 rounded-xl p-4 space-y-1">
                <p><strong>Raison sociale :</strong> AutoBail SAS</p>
                <p><strong>Forme juridique :</strong> Société par Actions Simplifiée (SAS)</p>
                <p><strong>Capital social :</strong> 1 000 €</p>
                <p><strong>Siège social :</strong> France</p>
                <p><strong>Email :</strong> <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a></p>
                <p><strong>Directeur de la publication :</strong> Romain Barthelemy</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Hébergement</h2>
              <div className="bg-gray-50 rounded-xl p-4 space-y-1">
                <p><strong>Hébergeur applicatif :</strong> Vercel Inc.</p>
                <p><strong>Adresse :</strong> 340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis</p>
                <p><strong>Site :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--ab-blue)" }}>vercel.com</a></p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 space-y-1 mt-3">
                <p><strong>Hébergeur base de données :</strong> Neon Inc.</p>
                <p><strong>Adresse :</strong> 110 William St, New York, NY 10038, États-Unis</p>
                <p><strong>Site :</strong> <a href="https://neon.tech" target="_blank" rel="noopener noreferrer" style={{ color: "var(--ab-blue)" }}>neon.tech</a></p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Propriété intellectuelle</h2>
              <p>
                L'ensemble du contenu de ce site (textes, images, logos, code source, interface graphique) est la propriété exclusive d'AutoBail SAS et est protégé par les lois françaises et internationales relatives à la propriété intellectuelle.
              </p>
              <p className="mt-2">
                Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie du site, sans l'accord préalable et écrit d'AutoBail SAS, est strictement interdite.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Données personnelles</h2>
              <p>
                Les informations recueillies sur ce site font l'objet d'un traitement informatique destiné à la gestion des comptes utilisateurs et à la fourniture du service. Conformément au Règlement (UE) 2016/679 (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression de vos données.
              </p>
              <p className="mt-2">
                Pour en savoir plus, consultez notre <Link href="/privacy" style={{ color: "var(--ab-blue)" }}>politique de confidentialité</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Cookies</h2>
              <p>
                Ce site utilise des cookies nécessaires à son fonctionnement. Pour en savoir plus, consultez notre <Link href="/cookies" style={{ color: "var(--ab-blue)" }}>politique de cookies</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Limitation de responsabilité</h2>
              <p>
                AutoBail SAS s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Cependant, AutoBail SAS ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition, notamment celles générées par l'assistant IA qui ont valeur indicative uniquement.
              </p>
              <p className="mt-2">
                AutoBail SAS décline toute responsabilité pour tout dommage résultant d'une intrusion frauduleuse d'un tiers ayant entraîné une modification des informations mises à disposition sur le site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Droit applicable</h2>
              <p>
                Le présent site et ses mentions légales sont soumis au droit français. Tout litige relatif à son utilisation sera soumis à la compétence exclusive des tribunaux français.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Contact</h2>
              <p>
                Pour tout signalement de contenu illicite ou pour toute question : <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a>
              </p>
            </section>

          </div>
        </div>
      </main>

      <footer className="py-8 px-4 text-center text-sm" style={{ background: "var(--ab-ink-2)", color: "var(--ab-cream)", opacity: 0.45 }}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <span>© 2026 AutoBail. Tous droits réservés.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:opacity-100 transition-opacity">Confidentialité</Link>
            <Link href="/terms" className="hover:opacity-100 transition-opacity">CGU</Link>
            <Link href="/cookies" className="hover:opacity-100 transition-opacity">Cookies</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
