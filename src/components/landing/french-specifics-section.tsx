"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";

const SPECIFICITES = [
  {
    title: "Indexation IRL simplifiée",
    desc: "Simulez puis appliquez la révision annuelle de loyer en quelques clics, sans calcul manuel ni tableur.",
  },
  {
    title: "Quittances légales",
    desc: "Génération et envoi automatique chaque mois si le locataire en fait la demande.",
  },
  {
    title: "Suivi des délais de préavis",
    desc: "3 mois bailleur, 1 mois locataire en zone tendue — suivez vos échéances sans y penser.",
  },
  {
    title: "Dépôt de garantie",
    desc: "Calcul conforme : 1 mois de loyer HC max pour une location vide.",
  },
  {
    title: "Régime fiscal",
    desc: "Suivi micro-foncier (< 15 000€/an) ou régime réel selon votre situation.",
  },
  {
    title: "RGPD & sécurité",
    desc: "Données hébergées en France. Chiffrement, droit à l'oubli, audit trail.",
  },
];

export function FrenchSpecificsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: "var(--ab-ink)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center mb-12"
        >
          <motion.h2
            variants={fadeInUp}
            className="ab-serif text-3xl lg:text-4xl font-semibold mb-4"
            style={{ color: "var(--ab-cream)", letterSpacing: "-0.03em" }}
          >
            Conçu pour le droit locatif français
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "var(--ab-cream)", opacity: 0.65 }}
          >
            AutoBail intègre nativement les spécificités juridiques françaises.
          </motion.p>
        </motion.div>
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SPECIFICITES.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              whileHover={{ background: "rgba(245,241,234,0.1)" }}
              className="rounded-xl p-6"
              style={{
                background: "rgba(245,241,234,0.06)",
                border: "1px solid rgba(245,241,234,0.12)",
              }}
            >
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--ab-success)" }} />
                <div>
                  <h3 className="font-bold mb-1" style={{ color: "var(--ab-cream)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--ab-cream)", opacity: 0.65 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
