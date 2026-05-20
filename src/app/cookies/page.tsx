import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de cookies — AutoBail",
  description:
    "Utilisation des cookies sur AutoBail et gestion de vos préférences de confidentialité.",
  openGraph: {
    title: "Politique de cookies — AutoBail",
    description:
      "Utilisation des cookies sur AutoBail et gestion de vos préférences de confidentialité.",
    url: "/cookies",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Politique de cookies — AutoBail",
    description:
      "Utilisation des cookies sur AutoBail et gestion de vos préférences de confidentialité.",
  },
};
import { ArrowLeft } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

const COOKIE_TYPES = [
  {
    name: "Cookies strictement nécessaires",
    required: true,
    description: "Ces cookies sont indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés.",
    examples: [
      { name: "better-auth.session_token", purpose: "Maintien de votre session de connexion", duration: "15 minutes (renouvellement automatique)" },
      { name: "better-auth.csrf_token", purpose: "Protection contre les attaques CSRF", duration: "Session" },
    ],
  },
  {
    name: "Cookies de préférences",
    required: false,
    description: "Ces cookies permettent de mémoriser vos préférences (thème, langue, etc.).",
    examples: [
      { name: "autobail_prefs", purpose: "Mémorisation de vos préférences d'affichage", duration: "1 an" },
    ],
  },
  {
    name: "Cookies analytiques",
    required: false,
    description: "Ces cookies nous aident à comprendre comment le site est utilisé, afin de l'améliorer. Les données sont anonymisées.",
    examples: [
      { name: "_vercel_analytics", purpose: "Mesure d'audience anonymisée (Vercel Analytics)", duration: "30 jours" },
    ],
  },
];

export default function CookiesPage() {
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
          <h1 className="text-3xl font-bold mb-2 ab-serif" style={{ color: "var(--ab-ink)", letterSpacing: "-0.02em" }}>Politique de cookies</h1>
          <p className="text-sm mb-8" style={{ color: "var(--ab-text-3)" }}>Dernière mise à jour : 1er janvier 2026</p>

          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--ab-text-2)" }}>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Qu'est-ce qu'un cookie ?</h2>
              <p>
                Un cookie est un petit fichier texte déposé sur votre appareil (ordinateur, tablette, smartphone) lors de votre visite sur un site web. Il permet de mémoriser des informations sur votre navigation et d'assurer certaines fonctionnalités.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Les cookies utilisés par AutoBail</h2>
              <div className="space-y-6">
                {COOKIE_TYPES.map((type) => (
                  <div key={type.name} className="border border-gray-200 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <h3 className="font-semibold text-gray-900 text-sm">{type.name}</h3>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        type.required
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {type.required ? "Obligatoire" : "Optionnel"}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-600 mb-3">{type.description}</p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="text-gray-500">
                              <th className="text-left font-medium pb-2 pr-4">Nom</th>
                              <th className="text-left font-medium pb-2 pr-4">Finalité</th>
                              <th className="text-left font-medium pb-2">Durée</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {type.examples.map((cookie) => (
                              <tr key={cookie.name}>
                                <td className="py-2 pr-4 font-mono text-gray-700">{cookie.name}</td>
                                <td className="py-2 pr-4 text-gray-600">{cookie.purpose}</td>
                                <td className="py-2 text-gray-600 whitespace-nowrap">{cookie.duration}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Comment gérer vos cookies ?</h2>
              <p>
                Les cookies strictement nécessaires ne peuvent pas être désactivés car ils sont indispensables au fonctionnement de l'application.
              </p>
              <p className="mt-2">
                Pour les autres cookies, vous pouvez les désactiver directement dans les paramètres de votre navigateur :
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Chrome</strong> : Paramètres → Confidentialité et sécurité → Cookies</li>
                <li><strong>Firefox</strong> : Paramètres → Vie privée et sécurité → Cookies</li>
                <li><strong>Safari</strong> : Préférences → Confidentialité</li>
                <li><strong>Edge</strong> : Paramètres → Cookies et autorisations de site</li>
              </ul>
              <p className="mt-2 text-gray-500">
                Attention : la désactivation des cookies peut affecter certaines fonctionnalités du service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>Contact</h2>
              <p>
                Pour toute question relative à notre utilisation des cookies : <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a>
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
            <Link href="/legal" className="hover:opacity-100 transition-opacity">Mentions légales</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
