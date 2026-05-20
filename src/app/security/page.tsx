import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Lock,
  Eye,
  Server,
  ArrowLeft,
  Check,
  KeyRound,
  CloudOff,
  FileCheck,
} from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

export const metadata: Metadata = {
  title: "Sécurité — AutoBail",
  description:
    "AutoBail protège vos données locatives avec chiffrement, authentification forte et conformité RGPD.",
  openGraph: {
    title: "Sécurité — AutoBail",
    description:
      "AutoBail protège vos données locatives avec chiffrement, authentification forte et conformité RGPD.",
    url: "/security",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Sécurité — AutoBail",
    description:
      "AutoBail protège vos données locatives avec chiffrement, authentification forte et conformité RGPD.",
  },
};

const SECURITY_SECTIONS = [
  {
    icon: Lock,
    title: "Chiffrement des données",
    items: [
      "Toutes les données sont chiffrées en transit (TLS 1.3)",
      "Chiffrement au repos des données sensibles (AES-256)",
      "Mots de passe hashés avec bcrypt (facteur de coût élevé)",
      "Clés de chiffrement stockées séparément des données",
    ],
  },
  {
    icon: KeyRound,
    title: "Authentification sécurisée",
    items: [
      "Authentification via Better Auth (standard OAuth 2.0)",
      "Support Google & Microsoft OAuth",
      "Tokens JWT avec expiration courte (15 min)",
      "Refresh tokens en cookies HttpOnly uniquement",
      "Vérification obligatoire de l'email à l'inscription",
    ],
  },
  {
    icon: Server,
    title: "Infrastructure",
    items: [
      "Hébergement Vercel (datacenter européens disponibles)",
      "Base de données PostgreSQL via Neon (chiffrée)",
      "Sauvegardes automatiques quotidiennes",
      "Haute disponibilité (SLA 99.9%)",
      "Environnements production/développement strictement séparés",
    ],
  },
  {
    icon: Eye,
    title: "Protection des accès",
    items: [
      "Rate limiting sur toutes les routes API",
      "Protection CSRF sur toutes les mutations",
      "Validation et sanitisation de toutes les entrées",
      "Messages d'erreur génériques en production",
      "Audit trail sur les actions sensibles",
    ],
  },
  {
    icon: CloudOff,
    title: "Vos données vous appartiennent",
    items: [
      "Aucune revente ni partage de vos données avec des tiers",
      "Données stockées en Europe",
      "Export complet de vos données sur demande",
      "Suppression définitive sur demande (droit à l'oubli RGPD)",
      "Aucun accès employé aux données locataires sans autorisation",
    ],
  },
  {
    icon: FileCheck,
    title: "Conformité RGPD",
    items: [
      "Conformité au Règlement Général sur la Protection des Données",
      "Registre des traitements tenu à jour",
      "Durées de conservation définies et respectées",
      "Consentement explicite collecté",
      "DPO désigné (contact : contact@autobail.fr)",
    ],
  },
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--ab-cream)" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10"
        style={{ background: "var(--ab-cream)", borderBottom: "1px solid var(--ab-line)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <ABSidebarLogo />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-sm transition-colors"
            style={{ color: "var(--ab-text-3)" }}
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-paper)", borderBottom: "1px solid var(--ab-line)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
            style={{ background: "var(--ab-ink)" }}
          >
            <Shield className="h-8 w-8" style={{ color: "var(--ab-cream)" }} />
          </div>
          <h1
            className="ab-serif text-4xl font-semibold mb-4"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Sécurité & Confidentialité
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--ab-text-2)" }}>
            La sécurité de vos données est notre priorité absolue. Voici comment nous protégeons
            vos informations et celles de vos locataires.
          </p>
          <div
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full"
            style={{
              background: "var(--ab-success-soft)",
              color: "var(--ab-success)",
            }}
          >
            <Check className="h-4 w-4" />
            Conforme RGPD · Données hébergées en Europe · Made in France
          </div>
        </div>
      </section>

      {/* Security sections */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.title}
                className="rounded-2xl p-6"
                style={{ background: "var(--ab-paper)", border: "1px solid var(--ab-line)" }}
              >
                <div
                  className="inline-flex p-3 rounded-xl mb-4"
                  style={{ background: "var(--ab-cream-2)" }}
                >
                  <Icon className="h-6 w-6" style={{ color: "var(--ab-ink)" }} />
                </div>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "var(--ab-ink)" }}>
                  {section.title}
                </h2>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "var(--ab-text-2)" }}
                    >
                      <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--ab-success)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact sécurité */}
      <section
        className="py-12 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-paper)", borderTop: "1px solid var(--ab-line)" }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--ab-ink)" }}>
            Signaler une vulnérabilité
          </h2>
          <p className="mb-6" style={{ color: "var(--ab-text-2)" }}>
            Si vous découvrez une faille de sécurité, merci de nous contacter immédiatement.
            Nous nous engageons à traiter votre rapport dans les 48 heures.
          </p>
          <a
            href="mailto:contact@autobail.fr"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-opacity hover:opacity-90"
            style={{ background: "var(--ab-ink)", color: "var(--ab-cream)" }}
          >
            contact@autobail.fr
          </a>
        </div>
      </section>

      {/* Footer minimal */}
      <footer className="py-8 px-4 text-center text-sm" style={{ background: "var(--ab-ink-2)" }}>
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ color: "var(--ab-cream)", opacity: 0.45 }}
        >
          <span>© 2026 AutoBail. Tous droits réservés.</span>
          <div className="flex gap-4">
            {[["Confidentialité", "/privacy"], ["CGU", "/terms"], ["Mentions légales", "/legal"]].map(([label, href]) => (
              <Link key={label} href={href} className="hover:opacity-100 transition-opacity">{label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
