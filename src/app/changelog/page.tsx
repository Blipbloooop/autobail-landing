import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Changelog — AutoBail",
  description:
    "Historique des mises à jour et nouvelles fonctionnalités de la plateforme AutoBail.",
  openGraph: {
    title: "Changelog — AutoBail",
    description:
      "Historique des mises à jour et nouvelles fonctionnalités de la plateforme AutoBail.",
    url: "/changelog",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Changelog — AutoBail",
    description:
      "Historique des mises à jour et nouvelles fonctionnalités de la plateforme AutoBail.",
  },
};
import { ArrowLeft, Zap, Wrench, Shield, Star } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

type ChangeType = "feat" | "fix" | "security" | "perf";

interface Change {
  type: ChangeType;
  text: string;
}

interface Release {
  version: string;
  date: string;
  badge?: string;
  badgeBg?: string;
  badgeColor?: string;
  changes: Change[];
}

const CHANGELOG: Release[] = [
  {
    version: "1.3.0",
    date: "Mars 2026",
    badge: "Actuelle",
    badgeBg: "var(--ab-success-soft)",
    badgeColor: "var(--ab-success)",
    changes: [
      { type: "feat", text: "Génération de quittances PDF via Vercel Blob (stockage privé sécurisé)" },
      { type: "feat", text: "Système de plans (Free / Starter / Pro) avec blocage des fonctionnalités" },
      { type: "feat", text: "Page de tarification avec toggle mensuel / annuel" },
      { type: "fix", text: "Correction de l'affichage sur mobile de la page d'accueil" },
      { type: "security", text: "Accès aux PDFs via URLs signées temporaires uniquement" },
    ],
  },
  {
    version: "1.2.0",
    date: "Février 2026",
    changes: [
      { type: "feat", text: "Assistant IA juridique (Mistral + Gemini) pour les questions de droit locatif" },
      { type: "feat", text: "Gestion des demandes de maintenance avec statuts et priorités" },
      { type: "feat", text: "Rapports fiscaux : synthèse annuelle des loyers et charges" },
      { type: "perf", text: "Optimisation des requêtes Prisma sur le dashboard" },
      { type: "fix", text: "Correction du calcul de l'indexation IRL avec l'API INSEE" },
    ],
  },
  {
    version: "1.1.0",
    date: "Janvier 2026",
    changes: [
      { type: "feat", text: "Envoi automatique des quittances par email (Brevo)" },
      { type: "feat", text: "Rappels automatiques de loyer impayé (J+5, J+15, J+30)" },
      { type: "feat", text: "Gestion des locataires avec fiches complètes et pièces justificatives" },
      { type: "feat", text: "Suivi des baux avec alertes d'échéances" },
      { type: "fix", text: "Correction du rechargement de page après création d'un bien" },
    ],
  },
  {
    version: "1.0.0",
    date: "Décembre 2025",
    badge: "Lancement",
    badgeBg: "var(--ab-blue-soft)",
    badgeColor: "var(--ab-blue)",
    changes: [
      { type: "feat", text: "Lancement public d'AutoBail" },
      { type: "feat", text: "Authentification (email/password, Google, Microsoft)" },
      { type: "feat", text: "Gestion des biens immobiliers" },
      { type: "feat", text: "Suivi des paiements de loyer" },
      { type: "feat", text: "Génération de quittances conformes à la loi française" },
      { type: "security", text: "Conformité RGPD, données hébergées en Europe" },
    ],
  },
];

const TYPE_CONFIG: Record<ChangeType, { label: string; bg: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  feat:     { label: "Nouveau",      bg: "var(--ab-blue-soft)",    color: "var(--ab-blue)",    icon: Star },
  fix:      { label: "Correction",   bg: "var(--ab-warn-soft)",    color: "var(--ab-warn)",    icon: Wrench },
  security: { label: "Sécurité",     bg: "var(--ab-success-soft)", color: "var(--ab-success)", icon: Shield },
  perf:     { label: "Performance",  bg: "var(--ab-cream-2)",      color: "var(--ab-text-2)",  icon: Zap },
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--ab-cream)" }}>
      {/* Header */}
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

      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ background: "var(--ab-paper)", borderBottom: "1px solid var(--ab-line)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 ab-serif" style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}>Mises à jour</h1>
          <p className="text-lg" style={{ color: "var(--ab-text-2)" }}>
            Toutes les nouveautés, corrections et améliorations d'AutoBail.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            {CHANGELOG.map((release) => (
              <div key={release.version} className="relative">
                {/* Version header */}
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-2xl font-bold" style={{ color: "var(--ab-ink)" }}>v{release.version}</h2>
                  {release.badge && (
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: release.badgeBg, color: release.badgeColor }}
                    >
                      {release.badge}
                    </span>
                  )}
                  <span className="text-sm ml-auto" style={{ color: "var(--ab-text-3)" }}>{release.date}</span>
                </div>

                {/* Changes */}
                <div className="rounded-2xl divide-y" style={{ background: "var(--ab-paper)", border: "1px solid var(--ab-line)", borderColor: "var(--ab-line)" }}>
                  {release.changes.map((change, idx) => {
                    const config = TYPE_CONFIG[change.type];
                    const Icon = config.icon;
                    return (
                      <div key={idx} className="flex items-start gap-4 p-4">
                        <span
                          className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap"
                          style={{ background: config.bg, color: config.color }}
                        >
                          <Icon className="h-3 w-3" />
                          {config.label}
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--ab-text-2)" }}>{change.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer minimal */}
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
