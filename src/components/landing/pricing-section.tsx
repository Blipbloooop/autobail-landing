"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bell, Check, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { MotionButton } from "@/components/landing/motion-button";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";
import { APP_URL } from "@/lib/site";

const FREE_FEATURES = [
  "1 bien immobilier",
  "1 locataire",
  "Quittances de loyer",
  "Suivi des paiements",
  "Indexation IRL",
];

const STARTER_FEATURES = [
  "Jusqu'à 5 biens",
  "Locataires illimités",
  "Documents illimités",
  "Génération de contrat de bail",
  "Rappels & relances automatiques",
  "Rapports fiscaux & export comptable",
  "Suivi des diagnostics",
  "Assistant IA juridique",
];

const PRO_FEATURES = [
  "Biens illimités",
  "Tout le plan Starter",
  "Portail locataire self-service",
  "Analyse photos état des lieux par IA",
  "Signature électronique intégrée",
  "Tableau de bord & rapports multi-biens avancés",
];

const TRUST_ROW = [
  { icon: Shield, text: "Données sécurisées" },
  { icon: Check, text: "Sans engagement" },
  { icon: Bell, text: "Support inclus" },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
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
            Tarification simple
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Commencez gratuitement
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--ab-text-2)" }}
          >
            Pas de frais cachés. Pas de surprise. Passez au niveau supérieur
            quand votre parc grandit.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {/* Free */}
          <motion.div variants={fadeInUp} whileHover={{ y: -4 }}>
            <Card className="h-full border-2" style={{ borderColor: "var(--ab-line)" }}>
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--ab-ink)" }}>
                    Free
                  </h3>
                  <p className="mb-4" style={{ color: "var(--ab-text-2)" }}>
                    Pour découvrir AutoBail
                  </p>
                  <div className="flex items-baseline mb-1">
                    <span
                      className="ab-serif ab-tabular font-normal"
                      style={{ fontSize: 48, lineHeight: 1, color: "var(--ab-ink)" }}
                    >
                      0€
                    </span>
                    <span className="ml-2" style={{ color: "var(--ab-text-2)" }}>
                      /mois
                    </span>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--ab-success)" }}>
                    Gratuit à vie
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {FREE_FEATURES.map((f) => (
                    <li key={f} className="flex items-center">
                      <Check className="w-5 h-5 mr-3 shrink-0" style={{ color: "var(--ab-success)" }} />
                      <span className="text-sm" style={{ color: "var(--ab-text-2)" }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href={APP_URL + "/signup"}>
                  <Button
                    variant="outline"
                    className="w-full font-semibold cursor-pointer"
                    style={{ borderWidth: 2 }}
                  >
                    Démarrer gratuitement
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          {/* Starter */}
          <motion.div variants={fadeInUp} whileHover={{ y: -4 }}>
            <Card className="h-full border-2 relative" style={{ borderColor: "var(--ab-ink)" }}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span
                  className="px-4 py-1 rounded-full text-xs font-bold uppercase"
                  style={{ background: "var(--ab-ink)", color: "var(--ab-cream)" }}
                >
                  Le plus populaire
                </span>
              </div>
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--ab-ink)" }}>
                    Starter
                  </h3>
                  <p className="mb-4" style={{ color: "var(--ab-text-2)" }}>
                    Pour les bailleurs actifs
                  </p>
                  <div className="flex items-baseline mb-1">
                    <span
                      className="ab-serif ab-tabular font-normal"
                      style={{ fontSize: 48, lineHeight: 1, color: "var(--ab-ink)" }}
                    >
                      9,90€
                    </span>
                    <span className="ml-2" style={{ color: "var(--ab-text-2)" }}>
                      /mois
                    </span>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--ab-blue)" }}>
                    ou 99€/an
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {STARTER_FEATURES.map((f) => (
                    <li key={f} className="flex items-center">
                      <Check className="w-5 h-5 mr-3 shrink-0" style={{ color: "var(--ab-ink)" }} />
                      <span className="text-sm" style={{ color: "var(--ab-text-2)" }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={
                    APP_URL +
                    "/signup?redirect=%2Fpricing%3Fplan%3DSTARTER%26interval%3Dmonthly"
                  }
                >
                  <MotionButton
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full font-semibold cursor-pointer"
                  >
                    Choisir Starter
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </MotionButton>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          {/* Pro */}
          <motion.div variants={fadeInUp} whileHover={{ y: -4 }}>
            <Card className="h-full border-2" style={{ borderColor: "var(--ab-line)" }}>
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--ab-ink)" }}>
                    Pro
                  </h3>
                  <p className="mb-4" style={{ color: "var(--ab-text-2)" }}>
                    Pour les parcs qui grandissent
                  </p>
                  <div className="flex items-baseline mb-1">
                    <span
                      className="ab-serif ab-tabular font-normal"
                      style={{ fontSize: 48, lineHeight: 1, color: "var(--ab-ink)" }}
                    >
                      19,90€
                    </span>
                    <span className="ml-2" style={{ color: "var(--ab-text-2)" }}>
                      /mois
                    </span>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: "var(--ab-text-3)" }}>
                    ou 199€/an
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {PRO_FEATURES.map((f) => (
                    <li key={f} className="flex items-center">
                      <Check className="w-5 h-5 mr-3 shrink-0" style={{ color: "var(--ab-success)" }} />
                      <span className="text-sm" style={{ color: "var(--ab-text-2)" }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={APP_URL + "/signup?redirect=%2Fpricing%3Fplan%3DPRO%26interval%3Dmonthly"}
                >
                  <Button
                    variant="outline"
                    className="w-full font-semibold cursor-pointer"
                    style={{ borderWidth: 2 }}
                  >
                    Choisir Pro
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-16 flex items-center justify-center gap-12 flex-wrap"
        >
          {TRUST_ROW.map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <item.icon className="w-6 h-6" style={{ color: "var(--ab-text-3)" }} />
              <span className="font-medium" style={{ color: "var(--ab-text-2)" }}>
                {item.text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
