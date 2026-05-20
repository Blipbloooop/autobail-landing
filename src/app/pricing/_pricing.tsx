"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  X,
  ArrowLeft,
  ArrowRight,
  Shield,
  Zap,
  HeadphonesIcon,
  Star,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.autobail.fr";

// ─── Données des plans ────────────────────────────────────────────────────────

const PLANS = [
  {
    id: "FREE" as const,
    label: "Free",
    badge: null,
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Pour découvrir AutoBail",
    highlight: false,
    features: [
      { label: "1 bien immobilier", included: true },
      { label: "1 locataire", included: true },
      { label: "Quittances de loyer", included: true },
      { label: "Suivi des paiements", included: true },
      { label: "Indexation IRL", included: true },
      { label: "Documents illimités", included: false },
      { label: "Import Excel / CSV", included: false },
      { label: "Génération de contrat de bail", included: false },
      { label: "Rappels & avis d'échéance", included: false },
      { label: "Rapports fiscaux & export comptable", included: false },
      { label: "Suivi des diagnostics", included: false },
      { label: "Assistant juridique IA", included: false },
      { label: "Portail locataire", included: false },
      { label: "Scoring risque locataire IA", included: false },
      { label: "Analyse photos état des lieux IA", included: false },
      { label: "Génération d'annonces IA", included: false },
      { label: "Signature électronique", included: false },
      { label: "Assurance loyers impayés (GLI)", included: false },
    ],
    ctaLabel: "Commencer gratuitement",
    ctaVariant: "outline" as const,
  },
  {
    id: "STARTER" as const,
    label: "Starter",
    badge: "Le plus populaire",
    monthlyPrice: 9.9,
    yearlyPrice: 99,
    description: "Pour les bailleurs actifs",
    highlight: true,
    features: [
      { label: "Jusqu'à 5 biens immobiliers", included: true },
      { label: "Locataires illimités", included: true },
      { label: "Quittances de loyer", included: true },
      { label: "Suivi des paiements", included: true },
      { label: "Indexation IRL automatique", included: true },
      { label: "Documents illimités", included: true },
      { label: "Import Excel / CSV", included: true },
      { label: "Génération de contrat de bail", included: true },
      { label: "Rappels & avis d'échéance", included: true },
      { label: "Rapports fiscaux & export comptable", included: true },
      { label: "Suivi des diagnostics", included: true },
      { label: "Assistant juridique IA", included: true },
      { label: "Portail locataire", included: false },
      { label: "Scoring risque locataire IA", included: false },
      { label: "Analyse photos état des lieux IA", included: false },
      { label: "Génération d'annonces IA", included: false },
      { label: "Signature électronique", included: false },
      { label: "Assurance loyers impayés (GLI)", included: false },
    ],
    ctaLabel: "Commencer",
    ctaVariant: "default" as const,
  },
  {
    id: "PRO" as const,
    label: "Pro",
    badge: null,
    monthlyPrice: 19.9,
    yearlyPrice: 199,
    description: "Pour les bailleurs professionnels",
    highlight: false,
    features: [
      { label: "Biens immobiliers illimités", included: true },
      { label: "Locataires illimités", included: true },
      { label: "Quittances de loyer", included: true },
      { label: "Suivi des paiements", included: true },
      { label: "Indexation IRL automatique", included: true },
      { label: "Documents illimités", included: true },
      { label: "Import Excel / CSV", included: true },
      { label: "Génération de contrat de bail", included: true },
      { label: "Rappels & avis d'échéance", included: true },
      { label: "Rapports fiscaux & export comptable", included: true },
      { label: "Suivi des diagnostics", included: true },
      { label: "Assistant juridique IA", included: true },
      { label: "Portail locataire", included: true },
      { label: "Scoring risque locataire IA", included: true },
      { label: "Analyse photos état des lieux IA", included: true },
      { label: "Génération d'annonces IA", included: true },
      { label: "Signature électronique", included: true },
      { label: "Assurance loyers impayés (GLI)", included: true },
    ],
    ctaLabel: "Commencer",
    ctaVariant: "outline" as const,
  },
];

const FAQ = [
  {
    q: "Puis-je changer de plan à tout moment ?",
    a: "Oui, vous pouvez upgrader ou downgrader votre abonnement à tout moment depuis vos paramètres. Les changements prennent effet immédiatement, avec un ajustement au prorata.",
  },
  {
    q: "Y a-t-il un engagement minimum ?",
    a: "Non, aucun engagement. Les abonnements mensuels se renouvellent chaque mois et peuvent être annulés à tout moment. L'abonnement annuel est remboursable dans les 14 jours suivant l'achat.",
  },
  {
    q: "Que se passe-t-il si je dépasse la limite de biens du plan Free ?",
    a: "Le plan Free est limité à 1 bien et 1 locataire. Pour ajouter un deuxième bien, vous devrez passer au plan Starter ou Pro.",
  },
  {
    q: "Mes données sont-elles sécurisées ?",
    a: "Oui. Toutes vos données sont chiffrées en transit (HTTPS) et au repos. Nos serveurs sont hébergés en Europe (conformité RGPD). Vous pouvez supprimer votre compte et toutes vos données à tout moment.",
  },
  {
    q: "Les fonctionnalités IA consomment-elles des crédits supplémentaires ?",
    a: "Non. Toutes les fonctionnalités IA incluses dans votre plan sont illimitées et sans surcoût. Aucun crédit à acheter.",
  },
  {
    q: "Comment fonctionne le plan annuel ?",
    a: "Le plan annuel est facturé en une seule fois : 99€ pour Starter (au lieu de 118,80€) et 199€ pour Pro (au lieu de 238,80€). Vous économisez respectivement 19,80€ et 39,80€ par an.",
  },
];

// ─── Composant FAQ ────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4 cursor-pointer"
      >
        <span className="font-medium text-sm">{q}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        )}
      </button>
      {open && (
        <p className="pb-4 text-sm text-muted-foreground leading-relaxed">{a}</p>
      )}
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatPrice(price: number): string {
  return price % 1 === 0
    ? price.toString()
    : price.toFixed(2).replace(".", ",");
}

// ─── Page principale ──────────────────────────────────────────────────────────

export default function PricingPage() {
  const [interval, setInterval] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ABSidebarLogo size={24} />
          </Link>
          <div className="flex items-center gap-2">
            <Link href={APP_URL + "/signin"}>
              <Button variant="ghost" size="sm" className="cursor-pointer">
                Se connecter
              </Button>
            </Link>
            <Link href={APP_URL + "/signup"}>
              <Button size="sm" className="cursor-pointer">
                Créer un compte
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* Titre */}
        <div className="text-center space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à l&apos;accueil
          </Link>
          <h1 className="text-4xl font-bold">Choisissez votre plan</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Commencez gratuitement. Passez à la vitesse supérieure quand vous en avez besoin.
          </p>
        </div>

        {/* Toggle mensuel / annuel */}
        <div className="flex items-center justify-center gap-4">
          <span
            className={`text-sm font-medium ${interval === "monthly" ? "text-foreground" : "text-muted-foreground"}`}
          >
            Mensuel
          </span>
          <button
            onClick={() => setInterval(interval === "monthly" ? "yearly" : "monthly")}
            aria-label="Basculer en facturation annuelle"
            aria-pressed={interval === "yearly"}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors cursor-pointer ${
              interval === "yearly" ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                interval === "yearly" ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-medium ${interval === "yearly" ? "text-foreground" : "text-muted-foreground"}`}
            >
              Annuel
            </span>
            <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">
              Jusqu&apos;à 40€ économisés
            </span>
          </div>
        </div>

        {/* Cards des plans */}
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => {
            const price = interval === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
            // Lien vers app.autobail.fr/signup avec le plan présélectionné
            const signupUrl = `${APP_URL}/signup?plan=${plan.id}&interval=${interval}`;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border-2 p-8 flex flex-col gap-6 ${
                  plan.highlight
                    ? "border-primary shadow-lg shadow-primary/10"
                    : "border-border"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* En-tête */}
                <div>
                  <h2 className="text-xl font-bold mb-1">{plan.label}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

                  {plan.monthlyPrice === 0 ? (
                    <div>
                      <span className="text-4xl font-bold">0€</span>
                      <span className="text-muted-foreground text-sm ml-1">/mois</span>
                      <p className="text-xs text-emerald-600 font-medium mt-1">Gratuit pour toujours</p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-4xl font-bold">{formatPrice(price)}€</span>
                      <span className="text-muted-foreground text-sm ml-1">
                        /{interval === "monthly" ? "mois" : "an"}
                      </span>
                      {interval === "yearly" && (
                        <p className="text-xs text-muted-foreground mt-1">
                          soit {(price / 12).toFixed(2).replace(".", ",")}€/mois
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* CTA → redirige vers app.autobail.fr */}
                <Link href={signupUrl}>
                  <Button
                    variant={plan.ctaVariant}
                    className="w-full cursor-pointer"
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>

                {/* Séparateur */}
                <div className="border-t border-border" />

                {/* Features */}
                <ul className="space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-start gap-2.5 text-sm">
                      {f.included ? (
                        <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-4 w-4 text-muted-foreground/40 shrink-0 mt-0.5" />
                      )}
                      <span className={f.included ? "text-foreground" : "text-muted-foreground/60"}>
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Garanties */}
        <div className="grid sm:grid-cols-3 gap-6 py-4">
          {[
            {
              icon: Shield,
              title: "Données sécurisées",
              desc: "Chiffrement bout en bout, hébergement en Europe, conformité RGPD.",
            },
            {
              icon: Zap,
              title: "Sans engagement",
              desc: "Annulez à tout moment en un clic. Aucuns frais cachés.",
            },
            {
              icon: HeadphonesIcon,
              title: "Support inclus",
              desc: "Support par email inclus dans tous les plans, même gratuit.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 p-5 rounded-xl border border-border">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">{title}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tableau comparatif */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center">Comparaison détaillée</h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-4 font-semibold">Fonctionnalité</th>
                  <th className="text-center px-4 py-4 font-semibold">Free</th>
                  <th className="text-center px-4 py-4 font-semibold text-primary">Starter</th>
                  <th className="text-center px-4 py-4 font-semibold">Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { label: "Biens immobiliers", free: "1", starter: "5", pro: "Illimités" },
                  { label: "Locataires", free: "1", starter: "Illimités", pro: "Illimités" },
                  { label: "Quittances de loyer", free: true, starter: true, pro: true },
                  { label: "Suivi des paiements", free: true, starter: true, pro: true },
                  { label: "Indexation IRL", free: true, starter: true, pro: true },
                  { label: "État des lieux (entrée / sortie)", free: true, starter: true, pro: true },
                  { label: "Documents illimités", free: false, starter: true, pro: true },
                  { label: "Import Excel / CSV", free: false, starter: true, pro: true },
                  { label: "Génération de contrat de bail", free: false, starter: true, pro: true },
                  { label: "Rappels & avis d'échéance", free: false, starter: true, pro: true },
                  { label: "Rapports fiscaux & export comptable", free: false, starter: true, pro: true },
                  { label: "Suivi des diagnostics immobiliers", free: false, starter: true, pro: true },
                  { label: "Assistant juridique IA", free: false, starter: true, pro: true },
                  { label: "Portail locataire", free: false, starter: false, pro: true },
                  { label: "Scoring risque locataire IA", free: false, starter: false, pro: true },
                  { label: "Analyse photos état des lieux IA", free: false, starter: false, pro: true },
                  { label: "Génération d'annonces locatives IA", free: false, starter: false, pro: true },
                  { label: "Signature électronique (Yousign)", free: false, starter: false, pro: true },
                  { label: "Assurance loyers impayés (GLI)", free: false, starter: false, pro: true },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-muted/30">
                    <td className="px-6 py-3 font-medium">{row.label}</td>
                    {(["free", "starter", "pro"] as const).map((col) => {
                      const val = row[col];
                      const isPopular = col === "starter";
                      return (
                        <td
                          key={col}
                          className={`px-4 py-3 text-center ${isPopular ? "bg-primary/5" : ""}`}
                        >
                          {typeof val === "boolean" ? (
                            val ? (
                              <Check className="h-4 w-4 text-emerald-500 mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                            )
                          ) : (
                            <span className={isPopular ? "text-primary font-medium" : ""}>{val}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-center mb-6">Questions fréquentes</h2>
          <div className="rounded-xl border border-border px-6">
            {FAQ.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>

        {/* CTA final */}
        <div className="text-center space-y-4 pb-8">
          <div className="flex items-center justify-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <h2 className="text-2xl font-bold">Prêt à simplifier votre gestion locative ?</h2>
          <p className="text-muted-foreground">Rejoignez les bailleurs qui font confiance à AutoBail.</p>
          <Link href={APP_URL + "/signup"}>
            <Button size="lg" className="cursor-pointer">
              Commencer gratuitement
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
