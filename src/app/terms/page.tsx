import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation — AutoBail",
  description:
    "Règles d'utilisation de la plateforme AutoBail, droits et obligations des utilisateurs.",
  openGraph: {
    title: "Conditions générales d'utilisation — AutoBail",
    description:
      "Règles d'utilisation de la plateforme AutoBail, droits et obligations des utilisateurs.",
    url: "/terms",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Conditions générales d'utilisation — AutoBail",
    description:
      "Règles d'utilisation de la plateforme AutoBail, droits et obligations des utilisateurs.",
  },
};
import { ArrowLeft } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

export default function TermsPage() {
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
          <h1 className="text-3xl font-bold mb-2 ab-serif" style={{ color: "var(--ab-ink)", letterSpacing: "-0.02em" }}>Conditions Générales d'Utilisation</h1>
          <p className="text-sm mb-8" style={{ color: "var(--ab-text-3)" }}>Dernière mise à jour : 1er janvier 2026</p>

          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--ab-text-2)" }}>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>1. Objet</h2>
              <p>
                Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation de la plateforme AutoBail, éditée par la société AutoBail SAS. En créant un compte ou en utilisant le service, vous acceptez sans réserve les présentes CGU.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>2. Description du service</h2>
              <p>
                AutoBail est une plateforme SaaS de gestion locative destinée aux bailleurs particuliers en France. Le service permet notamment de :
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Gérer des biens immobiliers, locataires et baux</li>
                <li>Suivre les paiements de loyer et générer des quittances</li>
                <li>Accéder à un assistant IA spécialisé en droit locatif</li>
                <li>Gérer les demandes de maintenance</li>
                <li>Produire des synthèses fiscales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>3. Accès au service</h2>
              <p>
                L'accès au service est réservé aux personnes physiques majeures ou aux personnes morales. L'utilisateur doit s'inscrire avec une adresse email valide et choisir un mot de passe sécurisé. Il est responsable de la confidentialité de ses identifiants.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>4. Plans et facturation</h2>
              <p>AutoBail propose plusieurs plans :</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Free</strong> : gratuit, fonctionnalités limitées (1 bien)</li>
                <li><strong>Starter</strong> : 9,90 €/mois ou 99 €/an</li>
                <li><strong>Pro</strong> : 24,90 €/mois ou 249 €/an</li>
              </ul>
              <p className="mt-2">
                Les abonnements sont sans engagement et peuvent être résiliés à tout moment. Le remboursement au prorata n'est pas applicable pour les abonnements annuels, sauf en cas de faute de notre part.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>5. Obligations de l'utilisateur</h2>
              <p>L'utilisateur s'engage à :</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Utiliser le service conformément à la législation française en vigueur</li>
                <li>Ne pas utiliser AutoBail à des fins frauduleuses ou illégales</li>
                <li>Fournir des informations exactes lors de l'inscription</li>
                <li>Ne pas tenter de contourner les mécanismes de sécurité</li>
                <li>Respecter la vie privée de ses locataires lors de la saisie de leurs données</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>6. Responsabilités</h2>
              <p>
                AutoBail est un outil d'aide à la gestion locative. Les informations fournies, notamment celles générées par l'assistant IA juridique, ont valeur indicative et ne constituent pas un conseil juridique professionnel. L'utilisateur reste seul responsable de ses décisions de gestion et de leur conformité à la législation.
              </p>
              <p className="mt-2">
                AutoBail ne saurait être tenu responsable des dommages indirects résultant de l'utilisation du service, d'une interruption temporaire, ou d'une perte de données due à un événement extérieur à notre contrôle.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>7. Propriété intellectuelle</h2>
              <p>
                L'ensemble des éléments constituant le service AutoBail (code, interface, marque, logo, contenus) est la propriété exclusive d'AutoBail SAS et est protégé par le droit de la propriété intellectuelle. Toute reproduction non autorisée est interdite.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>8. Résiliation</h2>
              <p>
                L'utilisateur peut supprimer son compte à tout moment depuis les paramètres. AutoBail se réserve le droit de suspendre ou supprimer un compte en cas de violation des présentes CGU, après notification préalable sauf urgence.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>9. Modification des CGU</h2>
              <p>
                AutoBail se réserve le droit de modifier les présentes CGU à tout moment. Les utilisateurs seront informés par email des modifications significatives. La poursuite de l'utilisation du service après modification vaut acceptation des nouvelles CGU.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>10. Droit applicable</h2>
              <p>
                Les présentes CGU sont soumises au droit français. En cas de litige, les parties s'engagent à rechercher une solution amiable avant tout recours judiciaire. À défaut, les tribunaux compétents seront ceux du ressort du siège social d'AutoBail SAS.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>11. Contact</h2>
              <p>
                Pour toute question : <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a>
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
            <Link href="/cookies" className="hover:opacity-100 transition-opacity">Cookies</Link>
            <Link href="/legal" className="hover:opacity-100 transition-opacity">Mentions légales</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
