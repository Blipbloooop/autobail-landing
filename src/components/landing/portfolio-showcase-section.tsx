"use client";

import { motion } from "framer-motion";
import { Building2, MapPin, TrendingUp } from "lucide-react";
import { AnimatedCounter } from "@/components/landing/animated-counter";
import { fadeInUp, scaleIn, staggerContainer, viewport } from "@/lib/motion";

const SUMMARY_STATS = [
  { label: "Biens gérés", value: 4, suffix: "" },
  { label: "Taux d'occupation", value: 92, suffix: "%" },
  { label: "Loyers mensuels suivis", value: 8250, suffix: " €" },
];

interface PropertyCard {
  name: string;
  city: string;
  status: "Loué" | "Vacant";
  rent: string;
}

const PROPERTIES: PropertyCard[] = [
  { name: "Appartement T2", city: "Lyon 3e", status: "Loué", rent: "780 €/mois" },
  { name: "Maison T4", city: "Bordeaux", status: "Loué", rent: "1 350 €/mois" },
  { name: "Studio meublé", city: "Lille", status: "Loué", rent: "520 €/mois" },
  { name: "Local commercial", city: "Marseille", status: "Vacant", rent: "1 600 €/mois" },
];

export function PortfolioShowcaseSection() {
  return (
    <section id="parc" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "var(--ab-cream-2)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center mb-14"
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
            Gestion de portefeuille
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Un seul tableau de bord, tout votre parc
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--ab-text-2)" }}
          >
            Fini les fichiers Excel dispersés et les relances au feeling.
            Chaque bien de votre parc a sa fiche, ses locataires, ses
            paiements — et une vue d'ensemble qui les réunit tous.
          </motion.p>
        </motion.div>

        {/* Illustration : mini tableau de bord de portefeuille */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="rounded-2xl overflow-hidden max-w-5xl mx-auto"
          style={{
            background: "var(--ab-paper)",
            border: "1px solid var(--ab-line)",
            boxShadow: "var(--ab-shadow-lg)",
          }}
        >
          {/* Bandeau stats */}
          <div
            className="grid grid-cols-3 divide-x"
            style={{ borderBottom: "1px solid var(--ab-line)" }}
          >
            {SUMMARY_STATS.map((stat) => (
              <div key={stat.label} className="px-4 sm:px-8 py-6 text-center" style={{ borderColor: "var(--ab-line)" }}>
                <div
                  className="ab-serif ab-tabular font-normal leading-none mb-2"
                  style={{ fontSize: "clamp(22px, 4vw, 34px)", color: "var(--ab-ink)" }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--ab-text-3)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Grille de biens */}
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid sm:grid-cols-2 gap-4 p-6 sm:p-8"
          >
            {PROPERTIES.map((property) => (
              <motion.div
                key={property.name}
                variants={fadeInUp}
                whileHover={{ y: -3 }}
                className="flex items-center gap-4 rounded-xl p-4"
                style={{ background: "var(--ab-cream)", border: "1px solid var(--ab-line)" }}
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "var(--ab-ink)" }}
                >
                  <Building2 className="w-5 h-5" style={{ color: "var(--ab-cream)" }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm truncate" style={{ color: "var(--ab-ink)" }}>
                      {property.name}
                    </span>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full shrink-0"
                      style={{
                        background:
                          property.status === "Loué" ? "var(--ab-success-soft)" : "var(--ab-warn-soft)",
                        color: property.status === "Loué" ? "var(--ab-success)" : "var(--ab-warn)",
                      }}
                    >
                      {property.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs mt-0.5" style={{ color: "var(--ab-text-3)" }}>
                    <MapPin className="w-3 h-3" />
                    {property.city}
                  </div>
                  <div
                    className="ab-tabular text-xs font-semibold mt-1 flex items-center gap-1"
                    style={{ color: "var(--ab-text-2)" }}
                  >
                    <TrendingUp className="w-3 h-3" />
                    {property.rent}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
