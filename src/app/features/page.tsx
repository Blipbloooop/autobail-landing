import type { Metadata } from "next";
import Link from "next/link";
import {
  CreditCard,
  ScrollText,
  Brain,
  Wrench,
  BarChart3,
  Bell,
  FileText,
  Users,
  ArrowLeft,
  Check,
  Upload,
  TableProperties,
  ClipboardList,
  Stethoscope,
  UserSquare2,
  Star,
  Megaphone,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.autobail.fr";

export const metadata: Metadata = {
  title: "Fonctionnalités — AutoBail, gestion locative simplifiée",
  description:
    "Baux numériques, révision IRL automatique, états des lieux, tableau de bord bailleur. Tout ce qu'il vous faut pour gérer vos locations.",
  openGraph: {
    title: "Fonctionnalités — AutoBail, gestion locative simplifiée",
    description:
      "Baux numériques, révision IRL automatique, états des lieux, tableau de bord bailleur. Tout ce qu'il vous faut pour gérer vos locations.",
    url: "/features",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fonctionnalités — AutoBail, gestion locative simplifiée",
    description:
      "Baux numériques, révision IRL automatique, états des lieux, tableau de bord bailleur. Tout ce qu'il vous faut pour gérer vos locations.",
  },
};

type Plan = "FREE" | "STARTER" | "PRO";

interface Feature {
  icon: React.ElementType;
  title: string;
  plan: Plan;
  description: string;
  details: string[];
}

const PLAN_BADGE: Record<Plan, { label: string; bg: string; color: string; border: string }> = {
  FREE: {
    label: "Gratuit",
    bg: "var(--ab-cream-2)",
    color: "var(--ab-text-2)",
    border: "var(--ab-line-2)",
  },
  STARTER: {
    label: "Starter",
    bg: "var(--ab-blue-soft)",
    color: "var(--ab-blue)",
    border: "var(--ab-blue-soft)",
  },
  PRO: {
    label: "Pro",
    bg: "var(--ab-ink)",
    color: "var(--ab-cream)",
    border: "var(--ab-ink)",
  },
};

const FEATURES: Feature[] = [
  {
    icon: CreditCard,
    title: "Paiements & Quittances",
    plan: "FREE",
    description:
      "Suivez chaque loyer mois par mois. Générez les quittances PDF en un clic, conformes à la législation française, et envoyez-les automatiquement à vos locataires par email.",
    details: [
      "Enregistrement des paiements reçus",
      "Génération PDF instantanée de la quittance",
      "Envoi automatique par email au locataire",
      "Historique complet des paiements",
      "Détection des impayés",
    ],
  },
  {
    icon: ScrollText,
    title: "Baux & Indexation IRL",
    plan: "FREE",
    description:
      "Créez et gérez vos baux, suivez les indexations IRL obligatoires via l'API INSEE, et accédez à tous vos documents légaux centralisés en un seul endroit.",
    details: [
      "Création et suivi des baux en cours",
      "Indexation IRL automatique (API INSEE)",
      "Gestion des états des lieux entrée / sortie",
      "Alertes d'échéances (fin de bail, préavis)",
      "Stockage sécurisé des documents",
    ],
  },
  {
    icon: Wrench,
    title: "Gestion des Travaux",
    plan: "FREE",
    description:
      "Centralisez toutes les demandes de maintenance de vos locataires. Suivez l'avancement des interventions et conservez un historique complet par bien immobilier.",
    details: [
      "Soumission de demandes par les locataires",
      "Statuts : ouvert, en cours, résolu",
      "Priorités : urgente, normale, faible",
      "Historique complet par bien",
      "Notifications de changement de statut",
    ],
  },
  {
    icon: Upload,
    title: "Documents & Photos",
    plan: "STARTER",
    description:
      "Stockez tous vos documents légaux et photos en toute sécurité. Pièces d'identité, assurances, DPE, photos d'état des lieux — tout est centralisé et accessible.",
    details: [
      "Upload de PDF, JPG, PNG, DOCX",
      "Association par bien, bail ou maintenance",
      "URLs signées temporaires (accès sécurisé)",
      "Suivi des dates d'expiration des documents",
      "Composant drag-and-drop intégré",
    ],
  },
  {
    icon: TableProperties,
    title: "Import Excel / CSV",
    plan: "STARTER",
    description:
      "Migrez depuis Excel en quelques minutes. Importez vos biens, locataires et historiques de paiements depuis un tableur, avec validation ligne par ligne.",
    details: [
      "Import de biens (adresse, surface, loyer, charges…)",
      "Import de locataires (nom, prénom, email, téléphone…)",
      "Import d'historique de paiements",
      "Validation avant import (erreurs listées)",
      "Template Excel pré-formaté téléchargeable",
    ],
  },
  {
    icon: ClipboardList,
    title: "Génération de Contrat de Bail",
    plan: "STARTER",
    description:
      "Générez des contrats de bail conformes à la loi ALUR en quelques clics. Pré-remplis depuis vos données existantes, avec toutes les annexes obligatoires.",
    details: [
      "Templates : bail vide, meublé, mobilité",
      "Pré-remplissage depuis les données du bail",
      "Toutes les clauses légales obligatoires",
      "Notice d'information locataire incluse",
      "Archivage automatique dans les documents",
    ],
  },
  {
    icon: Bell,
    title: "Rappels & Avis d'Échéance",
    plan: "STARTER",
    description:
      "Ne laissez plus passer une échéance. Avis d'échéance automatiques avant la date de paiement, relances en cas d'impayés et alertes de révision IRL.",
    details: [
      "Avis d'échéance envoyé X jours avant le loyer",
      "Alerte impayé J+5, J+15, J+30",
      "Rappels de révision IRL",
      "Alertes de fin de bail et préavis",
      "Récapitulatif hebdomadaire bailleur",
    ],
  },
  {
    icon: BarChart3,
    title: "Rapports Fiscaux & Export Comptable",
    plan: "STARTER",
    description:
      "Préparez votre déclaration de revenus fonciers sans stress. Exports CSV/Excel des loyers perçus, charges déductibles et pré-remplissage CERFA 2044.",
    details: [
      "Récapitulatif annuel des loyers perçus",
      "Export CSV / Excel des charges déductibles",
      "Rapport micro-foncier (abattement 30%)",
      "Rapport régime réel (recettes, charges, résultat)",
      "Pré-remplissage cases CERFA 2044 et 2042",
    ],
  },
  {
    icon: Stethoscope,
    title: "Suivi des Diagnostics Immobiliers",
    plan: "STARTER",
    description:
      "Gardez une vue d'ensemble sur tous vos diagnostics obligatoires. Alertes avant expiration, statuts visuels et suivi par bien.",
    details: [
      "DPE, amiante, plomb, électricité, gaz, ERP, Carrez, bruit",
      "Badge de statut : VALIDE / EXPIRE BIENTÔT / EXPIRÉ",
      "Alertes email avant expiration (6 mois)",
      "Documents joints par diagnostic",
      "Widget sur la fiche bien",
    ],
  },
  {
    icon: Brain,
    title: "Assistant IA Juridique",
    plan: "STARTER",
    description:
      "Un assistant IA spécialisé en droit locatif français répond à vos questions, rédige vos courriers et vous aide à naviguer la législation (loi ALUR, loi Élan, etc.).",
    details: [
      "Questions-réponses sur le droit locatif",
      "Rédaction de courriers types (congé, relance…)",
      "Spécialisé loi ALUR et loi Élan",
      "Powered by Google Gemini 2.0 Flash",
      "Réponses en français juridique",
    ],
  },
  {
    icon: Users,
    title: "Gestion des Locataires",
    plan: "FREE",
    description:
      "Un profil complet par locataire avec toutes les informations nécessaires : coordonnées, pièces justificatives, historique des paiements et documents.",
    details: [
      "Fiche locataire complète",
      "Stockage des pièces justificatives",
      "Historique des paiements",
      "Contacts d'urgence",
      "Suivi de la relation locative",
    ],
  },
  {
    icon: FileText,
    title: "État des Lieux + Analyse IA",
    plan: "STARTER",
    description:
      "Réalisez vos états des lieux numériques avec photos. En plan Pro, Gemini analyse automatiquement chaque photo pour détecter l'état des éléments et générer un rapport comparatif entrée/sortie.",
    details: [
      "Éditeur par pièce et par élément",
      "États : Bon / Usage / Mauvais / Absent",
      "Upload de photos par élément",
      "Génération PDF + envoi email au locataire",
      "Analyse IA des photos (Pro) — détection d'état + suggestion",
      "Rapport comparatif entrée/sortie avec estimation des dégradations (Pro)",
    ],
  },
  {
    icon: UserSquare2,
    title: "Portail Locataire",
    plan: "PRO",
    description:
      "Offrez à vos locataires un espace dédié pour consulter leurs quittances, leur bail, leur historique de paiements et signaler des demandes de maintenance — sans créer de compte.",
    details: [
      "Accès sécurisé par lien magique (sans mot de passe)",
      "Consultation et téléchargement des quittances PDF",
      "Accès au bail et aux documents associés",
      "Historique des paiements",
      "Signalement de demandes de maintenance",
    ],
  },
  {
    icon: Star,
    title: "Scoring Risque Locataire IA",
    plan: "PRO",
    description:
      "Évaluez la solvabilité d'un candidat locataire avant de signer. Un score de risque calculé par IA analyse les revenus, la stabilité professionnelle et la présence d'un garant.",
    details: [
      "Formulaire de dossier locataire complet",
      "Calcul automatique du taux d'effort (loyer / revenus)",
      "Analyse IA du profil via Gemini",
      "Score de risque avec recommandation et points de vigilance",
      "Archivage du dossier sur la fiche locataire",
    ],
  },
  {
    icon: Megaphone,
    title: "Génération d'Annonces Locatives IA",
    plan: "PRO",
    description:
      "Remettez votre bien en location rapidement. L'IA génère une annonce attractive et optimisée à partir des données de votre bien, adaptée à SeLoger, LeBonCoin et PAP.",
    details: [
      "Génération depuis les données du bien (surface, pièces, DPE, loyer…)",
      "Ton adapté : SeLoger, LeBonCoin, PAP",
      "Copie en un clic",
      "Possibilité de régénérer avec des instructions",
      "Powered by Google Gemini 2.0 Flash",
    ],
  },
  {
    icon: PenLine,
    title: "Signature Électronique",
    plan: "PRO",
    description:
      "Finalisez le flux bail 100% digital. Bailleur et locataire signent électroniquement le contrat et l'état des lieux via Yousign, conforme eIDAS.",
    details: [
      "Intégration Yousign (conforme eIDAS)",
      "Signature du contrat de bail par les deux parties",
      "Signature de l'état des lieux",
      "Notifications email à chaque étape",
      "Archivage automatique du document signé",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Assurance Loyers Impayés (GLI)",
    plan: "PRO",
    description:
      "Suivez votre couverture GLI et soyez alerté en cas d'impayé. Vérification automatique de la conformité du dossier locataire et liens vers les partenaires assureurs.",
    details: [
      "Suivi du contrat GLI (assureur, numéro, taux, franchise)",
      "Alerte en cas de loyer impayé dépassant le délai déclarable",
      "Checklist des pièces requises pour la GLI",
      "Conformité du dossier locataire vérifiée automatiquement",
      "Liens partenaires assureurs",
    ],
  },
];

export default function FeaturesPage() {
  const freeFeatures = FEATURES.filter((f) => f.plan === "FREE");
  const starterFeatures = FEATURES.filter((f) => f.plan === "STARTER");
  const proFeatures = FEATURES.filter((f) => f.plan === "PRO");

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
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1 text-sm transition-colors"
              style={{ color: "var(--ab-text-3)" }}
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à l'accueil
            </Link>
            <Link href="/pricing">
              <Button size="sm">Voir les tarifs</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-paper)", borderBottom: "1px solid var(--ab-line)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <span
            className="inline-block text-sm font-medium px-3 py-1 rounded-full mb-4"
            style={{
              background: "var(--ab-cream-2)",
              color: "var(--ab-text-2)",
              border: "1px solid var(--ab-line-2)",
            }}
          >
            Toutes les fonctionnalités
          </span>
          <h1
            className="ab-serif text-4xl font-semibold mb-4"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Tout ce dont vous avez besoin pour gérer vos biens
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--ab-text-2)" }}>
            AutoBail centralise l'ensemble de votre gestion locative dans une interface simple
            et conforme à la législation française.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6 text-sm flex-wrap">
            {(Object.entries(PLAN_BADGE) as [Plan, typeof PLAN_BADGE[Plan]][]).map(([plan, b]) => (
              <span
                key={plan}
                className="px-3 py-1 rounded-full font-medium"
                style={{ background: b.bg, color: b.color, border: `1px solid ${b.border}` }}
              >
                {b.label}
              </span>
            ))}
            <span style={{ color: "var(--ab-text-3)" }}>= plan requis</span>
          </div>
        </div>
      </section>

      {/* Features par plan */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 space-y-16">
        <FeaturesSection
          title="Inclus dans tous les plans"
          subtitle="Gratuit à vie, sans carte bancaire"
          features={freeFeatures}
        />
        <FeaturesSection
          title="Plan Starter"
          subtitle="La suite complète pour bailleurs actifs — 9,90€/mois"
          features={starterFeatures}
        />
        <FeaturesSection
          title="Plan Pro"
          subtitle="Intelligence artificielle avancée et outils professionnels — 19,90€/mois"
          features={proFeatures}
        />
      </div>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 text-center" style={{ background: "var(--ab-ink)" }}>
        <div className="max-w-2xl mx-auto">
          <h2
            className="ab-serif text-3xl font-semibold mb-4"
            style={{ color: "var(--ab-cream)", letterSpacing: "-0.03em" }}
          >
            Prêt à simplifier votre gestion locative ?
          </h2>
          <p className="mb-8" style={{ color: "var(--ab-cream)", opacity: 0.65 }}>
            Commencez gratuitement, sans carte bancaire.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={APP_URL + "/signup"}>
              <Button
                size="lg"
                style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}
              >
                Démarrer gratuitement
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                size="lg"
                variant="outline"
                style={{
                  borderColor: "rgba(245,241,234,0.3)",
                  color: "var(--ab-cream)",
                  background: "transparent",
                }}
              >
                Voir les tarifs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer minimal */}
      <footer className="py-8 px-4 text-center text-sm" style={{ background: "var(--ab-ink-2)" }}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ color: "var(--ab-cream)", opacity: 0.45 }}>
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

function FeaturesSection({
  title,
  subtitle,
  features,
}: {
  title: string;
  subtitle: string;
  features: Feature[];
}) {
  return (
    <section className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold" style={{ color: "var(--ab-ink)" }}>{title}</h2>
        <p className="mt-1" style={{ color: "var(--ab-text-3)" }}>{subtitle}</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          const badge = PLAN_BADGE[feature.plan];
          return (
            <div
              key={feature.title}
              className="rounded-2xl p-6 flex flex-col transition-shadow hover:shadow-md"
              style={{
                background: "var(--ab-paper)",
                border: "1px solid var(--ab-line)",
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="inline-flex p-2.5 rounded-xl"
                  style={{ background: "var(--ab-ink)" }}
                >
                  <Icon className="h-5 w-5" style={{ color: "var(--ab-cream)" }} />
                </div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: badge.bg, color: badge.color, border: `1px solid ${badge.border}` }}
                >
                  {badge.label}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--ab-ink)" }}>
                {feature.title}
              </h3>
              <p className="mb-4 leading-relaxed text-sm flex-1" style={{ color: "var(--ab-text-2)" }}>
                {feature.description}
              </p>
              <ul className="space-y-1.5">
                {feature.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-sm" style={{ color: "var(--ab-text-2)" }}>
                    <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--ab-success)" }} />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
