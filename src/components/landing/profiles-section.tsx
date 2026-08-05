"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";

interface Profile {
  name: string;
  description: string;
  icon: string;
  benefits: string[];
}

const PROFILES: Profile[] = [
  {
    name: "Premier bien",
    description: "1 bien",
    icon: "🏠",
    benefits: [
      "1 bien immobilier",
      "Suivi des paiements",
      "Quittances de loyer",
      "Indexation IRL",
      "Support email inclus",
    ],
  },
  {
    name: "Portefeuille en croissance",
    description: "Jusqu'à 5 biens",
    icon: "📋",
    benefits: [
      "Jusqu'à 5 biens",
      "Locataires illimités",
      "Génération de contrat de bail",
      "Assistant IA juridique",
      "Rapports fiscaux & export comptable",
    ],
  },
  {
    name: "Parc illimité",
    description: "Biens illimités",
    icon: "📈",
    benefits: [
      "Biens illimités",
      "Portail locataire self-service",
      "Analyse photos état des lieux par IA",
      "Signature électronique intégrée",
      "Tableau de bord multi-biens avancé",
    ],
  },
];

export function ProfilesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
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
              background: "var(--ab-paper)",
              border: `1px solid var(--ab-line)`,
              color: "var(--ab-text-2)",
            }}
          >
            Solutions par profil
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Que vous ayez 2 ou 50 biens
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--ab-text-2)" }}
          >
            AutoBail s&apos;adapte à votre parc, pas l&apos;inverse.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid lg:grid-cols-3 gap-8"
        >
          {PROFILES.map((profile) => (
            <motion.div key={profile.name} variants={fadeInUp} whileHover={{ y: -4 }}>
              <Card
                className="h-full border-2 transition-colors"
                style={{ borderColor: "var(--ab-line)" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--ab-ink)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--ab-line)")}
              >
                <CardContent className="p-8 text-center">
                  <div className="text-5xl mb-4">{profile.icon}</div>
                  <h3 className="text-2xl font-bold mb-1" style={{ color: "var(--ab-ink)" }}>
                    {profile.name}
                  </h3>
                  <p className="mb-6 text-sm" style={{ color: "var(--ab-text-3)" }}>
                    {profile.description}
                  </p>
                  <ul className="space-y-3 text-left">
                    {profile.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center" style={{ color: "var(--ab-text-2)" }}>
                        <Check className="w-5 h-5 mr-3 shrink-0" style={{ color: "var(--ab-success)" }} />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
