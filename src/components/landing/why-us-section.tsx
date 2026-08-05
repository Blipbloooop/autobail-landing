"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";

const REASONS = [
  {
    emoji: "🇫🇷",
    title: "100 % conçu pour la France",
    desc: "Baux loi ALUR, quittances légales, révision IRL, préavis zone tendue… Chaque détail du droit locatif français est intégré nativement.",
  },
  {
    emoji: "📊",
    title: "Un tableau de bord qui grandit avec vous",
    desc: "Du premier bien au cinquantième, la même vue consolidée : occupation, trésorerie et alertes sur tout votre parc.",
  },
  {
    emoji: "🆓",
    title: "Gratuit à vie pour 1 bien",
    desc: "Pas d'essai limité dans le temps. Le plan Free est permanent. Vous payez uniquement quand votre parc grandit.",
  },
  {
    emoji: "🤖",
    title: "IA juridique incluse",
    desc: "Un assistant formé au droit locatif français répond à vos questions, rédige vos courriers et vous guide — inclus dès le plan Starter.",
  },
  {
    emoji: "🔒",
    title: "Données sécurisées en France",
    desc: "Hébergement conforme RGPD, chiffrement au repos, droit à l'oubli. Vos données restent les vôtres.",
  },
  {
    emoji: "📞",
    title: "Support humain, vraiment",
    desc: "Pas de chatbot. Si vous avez un problème, vous écrivez à un humain qui vous répond dans les 24h.",
  },
];

export function WhyUsSection() {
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
              background: "var(--ab-cream-2)",
              border: `1px solid var(--ab-line-2)`,
              color: "var(--ab-text-2)",
            }}
          >
            Pourquoi nous choisir
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Pourquoi choisir AutoBail ?
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--ab-text-2)" }}
          >
            Des alternatives existent. Voici ce qui nous différencie vraiment.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {REASONS.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              whileHover={{ y: -4, borderColor: "var(--ab-ink)" }}
              className="rounded-2xl p-6"
              style={{ background: "var(--ab-paper)", border: `1px solid var(--ab-line)` }}
            >
              <div className="text-3xl mb-4">{item.emoji}</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "var(--ab-ink)" }}>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ab-text-2)" }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
