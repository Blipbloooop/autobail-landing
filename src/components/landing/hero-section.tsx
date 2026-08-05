"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { MotionButton } from "@/components/landing/motion-button";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { APP_URL } from "@/lib/site";

const TRUST_ITEMS = ["1 bien gratuit à vie", "Sans carte bancaire", "Prise en main en 5 min"];

const SIDEBAR_ITEMS = [
  "Tableau de bord",
  "Mes biens",
  "Locataires",
  "Baux",
  "Paiements",
  "Travaux",
];

const CHART_MONTHS = ["Mai", "Juil", "Sept", "Nov", "Jan", "Avr"];

const PORTFOLIO_STATS = [
  { label: "En attente", val: "890 €", color: "var(--ab-warn)" },
  { label: "Taux d'occupation", val: "100 %", color: "var(--ab-success)" },
  { label: "Trésorerie annuelle", val: "78 k€", color: "var(--ab-ink)" },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenu gauche */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-6 uppercase tracking-wide"
              style={{
                background: "var(--ab-cream-2)",
                border: `1px solid var(--ab-line-2)`,
                color: "var(--ab-text-2)",
              }}
            >
              🇫🇷 Pensé pour les propriétaires qui pensent grand
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ color: "var(--ab-ink)" }}
            >
              Votre parc locatif, piloté comme une entreprise
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl mb-8 leading-relaxed"
              style={{ color: "var(--ab-text-2)" }}
            >
              AutoBail centralise vos biens, loyers, baux et travaux dans un
              tableau de bord unique — pour garder le contrôle, que vous ayez
              2 ou 50 logements.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Link href={APP_URL + "/signup"}>
                <MotionButton
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  size="lg"
                  className="w-full sm:w-auto font-semibold px-8 py-6 text-base"
                  style={{ background: "#0B1220", color: "#fff" }}
                >
                  Démarrer gratuitement
                  <ArrowRight className="w-5 h-5 ml-2" />
                </MotionButton>
              </Link>
              <Link href="#fonctionnalites">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto font-semibold px-8 py-6 text-base cursor-pointer"
                  style={{ borderWidth: 2 }}
                >
                  Voir les fonctionnalités
                </Button>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-6 text-sm"
            >
              {TRUST_ITEMS.map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <Check className="w-4 h-4" style={{ color: "var(--ab-success)" }} />
                  <span style={{ color: "var(--ab-text-2)" }}>{t}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* MacBook mockup — dashboard multi-biens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: shouldReduceMotion ? 0 : [16, 0, -14, 0],
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                : {
                    opacity: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                    scale: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                    y: {
                      duration: 3.5,
                      ease: "easeInOut",
                      repeat: Infinity,
                      delay: 0.6,
                    },
                  }
            }
            className="relative w-full select-none"
          >
            {/* Lid — centré, plus étroit que la base pour l'effet réaliste */}
            <div style={{ margin: "0 auto", width: "94%" }}>
              <div
                style={{
                  background: "#DDDEDF",
                  padding: "3px 3px 0",
                  borderRadius: "14px 14px 0 0",
                  boxShadow:
                    "0 40px 80px rgba(0,0,0,0.18), 0 12px 32px rgba(0,0,0,0.10)",
                }}
              >
                {/* Bezel noir — haut et côtés uniquement */}
                <div
                  style={{
                    background: "#0D0D0D",
                    borderRadius: "12px 12px 0 0",
                    paddingTop: 14,
                    paddingLeft: 14,
                    paddingRight: 14,
                    paddingBottom: 0,
                  }}
                >
                  {/* Caméra */}
                  <div className="flex justify-center mb-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#2A2A2A" }} />
                  </div>

                  {/* Écran */}
                  <div className="overflow-hidden flex" style={{ background: "var(--ab-cream)" }}>
                    {/* Sidebar minimaliste */}
                    <div
                      className="flex flex-col shrink-0 py-4 px-2.5"
                      style={{
                        width: 88,
                        background: "var(--ab-cream)",
                        borderRight: "1px solid var(--ab-line)",
                      }}
                    >
                      <div
                        className="ab-serif text-[10px] font-normal mb-5 px-1"
                        style={{ color: "var(--ab-ink)", letterSpacing: "-0.02em" }}
                      >
                        Auto
                        <span
                          style={{
                            fontFamily: "var(--font-dm-sans),sans-serif",
                            fontStyle: "normal",
                            fontWeight: 700,
                          }}
                        >
                          Bail
                        </span>
                      </div>
                      {SIDEBAR_ITEMS.map((item, i) => (
                        <div
                          key={item}
                          className="rounded-lg px-2 py-1.5 mb-0.5 text-[7.5px]"
                          style={{
                            background: i === 0 ? "var(--ab-ink)" : "transparent",
                            color: i === 0 ? "var(--ab-cream)" : "var(--ab-text-2)",
                          }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>

                    {/* Contenu */}
                    <div className="flex-1 px-5 py-5" style={{ minHeight: 280 }}>
                      <div
                        className="text-[7px] font-semibold uppercase tracking-widest mb-1"
                        style={{ color: "var(--ab-text-3)" }}
                      >
                        Avril 2026
                      </div>
                      <div
                        className="ab-serif text-[15px] font-normal mb-5"
                        style={{ color: "var(--ab-ink)", letterSpacing: "-0.02em" }}
                      >
                        Tableau de bord
                        <br />
                        <span style={{ color: "var(--ab-text-2)" }}>Bonjour Élise 👋</span>
                      </div>

                      {/* Gros chiffre hero */}
                      <div className="mb-1">
                        <div
                          className="text-[7px] font-semibold uppercase tracking-widest mb-2"
                          style={{ color: "var(--ab-text-3)" }}
                        >
                          Loyers encaissés ce mois
                        </div>
                        <div
                          className="ab-serif ab-tabular font-normal leading-none"
                          style={{ fontSize: 36, color: "var(--ab-ink)", letterSpacing: "-0.04em" }}
                        >
                          6 540 €
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: "var(--ab-success)" }}
                          />
                          <span className="text-[8px]" style={{ color: "var(--ab-success)" }}>
                            6 sur 7 loyers reçus
                          </span>
                          <span className="text-[8px] ml-3" style={{ color: "var(--ab-text-3)" }}>
                            7 biens · 100 % occupés
                          </span>
                        </div>
                      </div>

                      {/* Chart */}
                      <div className="my-4">
                        <svg
                          viewBox="0 0 280 52"
                          className="w-full"
                          preserveAspectRatio="none"
                          style={{ height: 52 }}
                        >
                          <defs>
                            <linearGradient id="g3" x1="0" x2="0" y1="0" y2="1">
                              <stop offset="0%" stopColor="#0B1220" stopOpacity="0.08" />
                              <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          {[13, 26, 39, 52].map((y) => (
                            <line
                              key={y}
                              x1="0"
                              x2="280"
                              y1={y}
                              y2={y}
                              stroke="#E5DED1"
                              strokeDasharray="2 4"
                              strokeWidth="0.5"
                            />
                          ))}
                          <path
                            d="M0 42 L23 39 L46 44 L70 34 L93 37 L116 28 L140 32 L163 22 L186 25 L210 17 L233 13 L280 7 L280 52 L0 52Z"
                            fill="url(#g3)"
                          />
                          <path
                            d="M0 42 L23 39 L46 44 L70 34 L93 37 L116 28 L140 32 L163 22 L186 25 L210 17 L233 13 L280 7"
                            fill="none"
                            stroke="#0B1220"
                            strokeWidth="1.5"
                          />
                          <circle cx="280" cy="7" r="3" fill="#3B5BFF" />
                          <circle cx="280" cy="7" r="6" fill="#3B5BFF" fillOpacity="0.15" />
                        </svg>
                        <div className="flex justify-between mt-1">
                          {CHART_MONTHS.map((m) => (
                            <span key={m} className="text-[6.5px]" style={{ color: "var(--ab-text-3)" }}>
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* 3 stats */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {PORTFOLIO_STATS.map((s) => (
                          <div
                            key={s.label}
                            className="rounded-xl p-2.5"
                            style={{ background: "var(--ab-paper)", border: "1px solid var(--ab-line)" }}
                          >
                            <div
                              className="text-[6px] uppercase tracking-wider font-semibold mb-1.5"
                              style={{ color: "var(--ab-text-3)" }}
                            >
                              {s.label}
                            </div>
                            <div
                              className="ab-serif ab-tabular text-[14px] font-normal leading-none"
                              style={{ color: s.color }}
                            >
                              {s.val}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Chin noir */}
                  <div style={{ height: 11, background: "#0D0D0D" }} />
                </div>
              </div>
            </div>

            {/* Base clavier */}
            <div
              style={{
                height: 22,
                width: "calc(100% + 32px)",
                marginLeft: -16,
                background: "#F5F5F5",
                borderRadius: "0 0 10px 10px",
                position: "relative",
                boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "26%",
                  height: 4,
                  background: "#DCDCDC",
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 5,
                  background: "#1C1C1C",
                  borderRadius: "0 0 10px 10px",
                }}
              />
            </div>

            {/* Ombre au sol */}
            <div className="flex justify-center mt-1">
              <div
                style={{
                  width: "70%",
                  height: 6,
                  background: "rgba(0,0,0,0.07)",
                  borderRadius: 8,
                  filter: "blur(6px)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
