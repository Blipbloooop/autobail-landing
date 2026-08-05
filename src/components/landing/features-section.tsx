"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CreditCard,
  ScrollText,
  Brain,
  Wrench,
  Users,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";

interface Feature {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  stat: string;
}

const FEATURES: Feature[] = [
  {
    icon: LayoutDashboard,
    title: "Vue consolidée du parc",
    subtitle: "Piloté depuis un seul écran",
    description:
      "Occupation, loyers encaissés vs. attendus, évolution sur 12 mois et alertes sur les biens vacants — toute la santé de votre parc en un coup d'œil.",
    stat: "Tableau de bord multi-biens",
  },
  {
    icon: CreditCard,
    title: "Paiements & quittances",
    subtitle: "Suivi automatisé",
    description:
      "Suivez chaque loyer, générez les quittances en un clic et programmez des relances progressives — du rappel amiable à la mise en demeure.",
    stat: "Relances automatiques",
  },
  {
    icon: ScrollText,
    title: "Baux & signature électronique",
    subtitle: "Conforme loi ALUR",
    description:
      "Générez vos baux (vide, meublé, mobilité...), suivez les diagnostics et faites signer électroniquement, sans sortir de l'application.",
    stat: "Signature intégrée",
  },
  {
    icon: Brain,
    title: "Assistant IA juridique",
    subtitle: "Formé au droit locatif français",
    description:
      "Posez vos questions sur le droit locatif, faites rédiger vos courriers et naviguez la législation avec un assistant dédié aux bailleurs.",
    stat: "Inclus dès le plan Starter",
  },
  {
    icon: Wrench,
    title: "Suivi des travaux",
    subtitle: "Centralisé par bien",
    description:
      "Vos locataires signalent un problème directement depuis leur espace, vous suivez chaque intervention et gardez un historique complet par bien.",
    stat: "Historique complet",
  },
  {
    icon: Users,
    title: "Portail locataire & rapports fiscaux",
    subtitle: "Autonomie & conformité",
    description:
      "Vos locataires consultent paiements et documents en autonomie. Exportez vos rapports fiscaux (micro-foncier ou régime réel) en un clic.",
    stat: "Export comptable inclus",
  },
];

export function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center mb-16"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
            style={{
              background: "var(--ab-cream-2)",
              border: `1px solid var(--ab-line-2)`,
              color: "var(--ab-text-2)",
            }}
          >
            Fonctionnalités
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Tout ce qu'il faut pour gérer un parc, pas un seul bien
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--ab-text-2)" }}
          >
            Une plateforme complète pensée pour les bailleurs particuliers
            français, avec toutes les spécificités du droit locatif.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={fadeInUp} whileHover={{ y: -6 }}>
                <Card
                  className="group h-full border-2 transition-colors duration-300"
                  style={{ borderColor: "var(--ab-line)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ab-ink)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--ab-line)")}
                >
                  <CardContent className="p-8">
                    <div
                      className="w-14 h-14 rounded-lg flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                      style={{ background: "var(--ab-ink)" }}
                    >
                      <Icon className="w-7 h-7" style={{ color: "var(--ab-cream)" }} />
                    </div>
                    <h3 className="text-xl font-bold mb-1" style={{ color: "var(--ab-ink)" }}>
                      {feature.title}
                    </h3>
                    <p className="text-sm font-semibold mb-4" style={{ color: "var(--ab-blue)" }}>
                      {feature.subtitle}
                    </p>
                    <p className="mb-6 leading-relaxed text-sm" style={{ color: "var(--ab-text-2)" }}>
                      {feature.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold" style={{ color: "var(--ab-ink)" }}>
                        {feature.stat}
                      </span>
                      <Link
                        href="/features"
                        className="font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                        style={{ color: "var(--ab-blue)" }}
                      >
                        En savoir plus
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
