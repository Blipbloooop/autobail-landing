"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowRight,
  Check,
  ChevronRight,
  Shield,
  BarChart3,
  FileText,
  Bell,
  Brain,
  Building2,
  Wrench,
  CreditCard,
  ScrollText,
  Users,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ABSidebarLogo } from "@/components/icons/ab-logo";
import { CookieConsent } from "@/components/ui/cookie-consent";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.autobail.fr";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const features = [
    {
      icon: CreditCard,
      title: "Paiements & Quittances",
      subtitle: "Suivi automatisé",
      description:
        "Suivez chaque loyer, générez les quittances en un clic et envoyez-les automatiquement par email. Conformes à la législation française.",
      stat: "Génération en 1 clic",
    },
    {
      icon: ScrollText,
      title: "Baux & Documents",
      subtitle: "100% conforme loi ALUR",
      description:
        "Créez et gérez vos baux, suivez les indexations IRL via l'API INSEE, et accédez à tous vos documents légaux au même endroit.",
      stat: "Indexation IRL automatique",
    },
    {
      icon: Brain,
      title: "Assistant IA Juridique",
      subtitle: "Powered by Mistral & Gemini",
      description:
        "Un assistant IA formé au droit locatif français répond à vos questions, rédige vos courriers et vous aide à naviguer la législation.",
      stat: "Spécialisé droit français",
    },
    {
      icon: Wrench,
      title: "Gestion des Travaux",
      subtitle: "Suivi des interventions",
      description:
        "Centralisez toutes les demandes de maintenance, suivez l'avancement et conservez un historique complet par bien.",
      stat: "Historique complet",
    },
  ];

  const profiles = [
    {
      name: "Débutants",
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
      name: "Particuliers",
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
      name: "Investisseurs",
      description: "Biens illimités",
      icon: "📈",
      benefits: [
        "Biens illimités",
        "Portail locataire self-service",
        "Scoring risque locataire IA",
        "Signature électronique",
        "Assurance loyers impayés (GLI)",
      ],
    },
  ];

  const fonctionnalites = [
    { icon: Building2, label: "Gestion des biens" },
    { icon: Users, label: "Suivi des locataires" },
    { icon: ScrollText, label: "Baux conformes" },
    { icon: CreditCard, label: "Suivi des paiements" },
    { icon: FileText, label: "Quittances automatiques" },
    { icon: Wrench, label: "Gestion des travaux" },
    { icon: BarChart3, label: "Rapports & analytics" },
    { icon: Brain, label: "Assistant IA" },
    { icon: Bell, label: "Alertes & rappels" },
    { icon: Shield, label: "Conformité RGPD" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}
    >
      {/* ── Header ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "var(--ab-cream)",
          borderBottom: `1px solid var(--ab-line)`,
          boxShadow: scrolled ? "var(--ab-shadow-sm)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <ABSidebarLogo />
            </Link>

            {/* Navigation Desktop */}
            <nav className="hidden lg:flex items-center space-x-8">
              {["fonctionnalites", "profils", "pricing"].map((id, i) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="text-sm font-medium cursor-pointer transition-colors"
                  style={{ color: "var(--ab-text-2)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--ab-ink)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--ab-text-2)")
                  }
                >
                  {["Fonctionnalités", "Solutions", "Tarifs"][i]}
                </button>
              ))}
              <Link
                href="/blog"
                className="text-sm font-medium transition-colors"
                style={{ color: "var(--ab-text-2)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--ab-ink)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--ab-text-2)")
                }
              >
                Blog
              </Link>
            </nav>

            {/* Actions Desktop */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href={APP_URL + "/signin"}
                className="text-sm font-medium transition-colors"
                style={{ color: "var(--ab-text-2)" }}
              >
                Connexion
              </Link>
              <Link href={APP_URL + "/signup"}>
                <Button className="font-medium cursor-pointer">
                  S'inscrire
                </Button>
              </Link>
            </div>

            {/* Menu Mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 cursor-pointer"
              style={{ color: "var(--ab-ink)" }}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Menu Mobile ouvert */}
          {isMenuOpen && (
            <div
              className="lg:hidden py-4"
              style={{ borderTop: `1px solid var(--ab-line)` }}
            >
              <div className="flex flex-col space-y-4">
                {["fonctionnalites", "profils", "pricing"].map((id, i) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="text-left text-sm font-medium cursor-pointer"
                    style={{ color: "var(--ab-text-2)" }}
                  >
                    {["Fonctionnalités", "Solutions", "Tarifs"][i]}
                  </button>
                ))}
                <Link
                  href="/blog"
                  className="text-left text-sm font-medium"
                  style={{ color: "var(--ab-text-2)" }}
                >
                  Blog
                </Link>
                <hr style={{ borderColor: "var(--ab-line)" }} />
                <Link
                  href={APP_URL + "/signin"}
                  className="text-sm font-medium"
                  style={{ color: "var(--ab-text-2)" }}
                >
                  Connexion
                </Link>
                <Link href={APP_URL + "/signup"}>
                  <Button className="w-full">S'inscrire</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Contenu gauche */}
            <div>
              <div
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-6 uppercase tracking-wide"
                style={{
                  background: "var(--ab-cream-2)",
                  border: `1px solid var(--ab-line-2)`,
                  color: "var(--ab-text-2)",
                }}
              >
                🇫🇷 Conçu pour les bailleurs français
              </div>

              <h1
                className="text-4xl lg:text-6xl font-bold mb-6 leading-tight"
                style={{ color: "var(--ab-ink)" }}
              >
                La gestion locative simplifiée pour les bailleurs
              </h1>

              <p
                className="text-xl mb-8 leading-relaxed"
                style={{ color: "var(--ab-text-2)" }}
              >
                AutoBail centralise toute votre gestion locative : baux, loyers,
                quittances, travaux et documents légaux — conforme à la
                législation française.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href={APP_URL + "/signup"}>
                  <Button
                    size="lg"
                    className="w-full sm:w-auto font-semibold px-8 py-6 text-base"
                    style={{ background: "#0B1220", color: "#fff" }}
                  >
                    Démarrer gratuitement
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection("fonctionnalites")}
                  className="w-full sm:w-auto font-semibold px-8 py-6 text-base cursor-pointer"
                  style={{ borderWidth: 2 }}
                >
                  Voir les fonctionnalités
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                {[
                  "1 bien gratuit à vie",
                  "Sans carte bancaire",
                  "Prise en main en 5 min",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2">
                    <Check
                      className="w-4 h-4"
                      style={{ color: "var(--ab-success)" }}
                    />
                    <span style={{ color: "var(--ab-text-2)" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* MacBook mockup — inspiré oeni.app */}
            <style>{`
              @keyframes bounceHero {
                0%   { transform: translateY(0px); }
                50%  { transform: translateY(-14px); }
                100% { transform: translateY(0px); }
              }
            `}</style>
            <div
              className="relative w-full select-none"
              style={{ animation: "bounceHero 3.5s ease-in-out infinite" }}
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
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#2A2A2A" }}
                      />
                    </div>

                    {/* Écran */}
                    <div
                      className="overflow-hidden flex"
                      style={{ background: "var(--ab-cream)" }}
                    >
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
                          style={{
                            color: "var(--ab-ink)",
                            letterSpacing: "-0.02em",
                          }}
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
                        {[
                          "Tableau de bord",
                          "Mes biens",
                          "Locataires",
                          "Baux",
                          "Paiements",
                          "Travaux",
                        ].map((item, i) => (
                          <div
                            key={item}
                            className="rounded-lg px-2 py-1.5 mb-0.5 text-[7.5px]"
                            style={{
                              background:
                                i === 0 ? "var(--ab-ink)" : "transparent",
                              color:
                                i === 0
                                  ? "var(--ab-cream)"
                                  : "var(--ab-text-2)",
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>

                      {/* Contenu */}
                      <div
                        className="flex-1 px-5 py-5"
                        style={{ minHeight: 280 }}
                      >
                        {/* Greeting */}
                        <div
                          className="text-[7px] font-semibold uppercase tracking-widest mb-1"
                          style={{ color: "var(--ab-text-3)" }}
                        >
                          Avril 2026
                        </div>
                        <div
                          className="ab-serif text-[15px] font-normal mb-5"
                          style={{
                            color: "var(--ab-ink)",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          Tableau de bord
                          <br />
                          <span style={{ color: "var(--ab-text-2)" }}>
                            Bonjour Élise 👋
                          </span>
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
                            style={{
                              fontSize: 36,
                              color: "var(--ab-ink)",
                              letterSpacing: "-0.04em",
                            }}
                          >
                            6 540 €
                          </div>
                          <div className="flex items-center gap-1.5 mt-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ background: "var(--ab-success)" }}
                            />
                            <span
                              className="text-[8px]"
                              style={{ color: "var(--ab-success)" }}
                            >
                              6 sur 7 loyers reçus
                            </span>
                            <span
                              className="text-[8px] ml-3"
                              style={{ color: "var(--ab-text-3)" }}
                            >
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
                              <linearGradient
                                id="g3"
                                x1="0"
                                x2="0"
                                y1="0"
                                y2="1"
                              >
                                <stop
                                  offset="0%"
                                  stopColor="#0B1220"
                                  stopOpacity="0.08"
                                />
                                <stop
                                  offset="100%"
                                  stopColor="#0B1220"
                                  stopOpacity="0"
                                />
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
                            <circle
                              cx="280"
                              cy="7"
                              r="6"
                              fill="#3B5BFF"
                              fillOpacity="0.15"
                            />
                          </svg>
                          <div className="flex justify-between mt-1">
                            {["Mai", "Juil", "Sept", "Nov", "Jan", "Avr"].map(
                              (m) => (
                                <span
                                  key={m}
                                  className="text-[6.5px]"
                                  style={{ color: "var(--ab-text-3)" }}
                                >
                                  {m}
                                </span>
                              ),
                            )}
                          </div>
                        </div>

                        {/* 3 stats */}
                        <div className="grid grid-cols-3 gap-2.5">
                          {[
                            {
                              label: "En attente",
                              val: "890 €",
                              color: "var(--ab-warn)",
                            },
                            {
                              label: "Taux d'occupation",
                              val: "100 %",
                              color: "var(--ab-success)",
                            },
                            {
                              label: "Trésorerie annuelle",
                              val: "78 k€",
                              color: "var(--ab-ink)",
                            },
                          ].map((s) => (
                            <div
                              key={s.label}
                              className="rounded-xl p-2.5"
                              style={{
                                background: "var(--ab-paper)",
                                border: "1px solid var(--ab-line)",
                              }}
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

                    {/* Chin noir — bas du bezel écran, la "barre noire" entre l'écran et la charnière */}
                    <div style={{ height: 11, background: "#0D0D0D" }} />
                  </div>
                </div>
              </div>

              {/* Base clavier — plus longue que le lid, déborde des deux côtés */}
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
                {/* Trackpad */}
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
                {/* Bord bas sombre */}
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
            </div>
          </div>
        </div>
      </section>

      {/* ── Pills fonctionnalités ── */}
      <section
        className="py-10 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-ink)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {fonctionnalites.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                style={{
                  background: "rgba(245,241,234,0.08)",
                  border: "1px solid rgba(245,241,234,0.15)",
                  color: "var(--ab-cream)",
                }}
              >
                <Icon
                  className="w-4 h-4"
                  style={{ color: "var(--ab-cream)", opacity: 0.7 }}
                />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="fonctionnalites" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
              style={{
                background: "var(--ab-cream-2)",
                border: `1px solid var(--ab-line-2)`,
                color: "var(--ab-text-2)",
              }}
            >
              Fonctionnalités
            </div>
            <h2
              className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
              style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
            >
              Tout ce dont vous avez besoin
            </h2>
            <p
              className="text-xl max-w-3xl mx-auto"
              style={{ color: "var(--ab-text-2)" }}
            >
              Une plateforme complète pensée pour les bailleurs particuliers
              français, avec toutes les spécificités du droit locatif.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="group border-2 transition-all duration-300"
                  style={{ borderColor: "var(--ab-line)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "var(--ab-ink)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "var(--ab-line)")
                  }
                >
                  <CardContent className="p-8">
                    <div
                      className="w-14 h-14 rounded-lg flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                      style={{ background: "var(--ab-ink)" }}
                    >
                      <Icon
                        className="w-7 h-7"
                        style={{ color: "var(--ab-cream)" }}
                      />
                    </div>
                    <h3
                      className="text-2xl font-bold mb-1"
                      style={{ color: "var(--ab-ink)" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm font-semibold mb-4"
                      style={{ color: "var(--ab-blue)" }}
                    >
                      {feature.subtitle}
                    </p>
                    <p
                      className="mb-6 leading-relaxed"
                      style={{ color: "var(--ab-text-2)" }}
                    >
                      {feature.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: "var(--ab-ink)" }}
                      >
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
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Spécificités françaises ── */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-ink)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="ab-serif text-3xl lg:text-4xl font-semibold mb-4"
              style={{ color: "var(--ab-cream)", letterSpacing: "-0.03em" }}
            >
              Conçu pour le droit locatif français
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{ color: "var(--ab-cream)", opacity: 0.65 }}
            >
              AutoBail intègre nativement les spécificités juridiques
              françaises.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Indexation IRL",
                desc: "Calcul automatique via l'API INSEE. Révision annuelle conforme et sans erreur.",
              },
              {
                title: "Quittances légales",
                desc: "Génération et envoi automatique chaque mois si le locataire en fait la demande.",
              },
              {
                title: "Préavis réglementaires",
                desc: "3 mois bailleur, 1 mois locataire en zone tendue — géré automatiquement.",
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
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl p-6"
                style={{
                  background: "rgba(245,241,234,0.06)",
                  border: "1px solid rgba(245,241,234,0.12)",
                }}
              >
                <div className="flex items-start gap-3">
                  <Check
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: "var(--ab-success)" }}
                  />
                  <div>
                    <h3
                      className="font-bold mb-1"
                      style={{ color: "var(--ab-cream)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--ab-cream)", opacity: 0.65 }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pourquoi AutoBail ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
              style={{
                background: "var(--ab-cream-2)",
                border: `1px solid var(--ab-line-2)`,
                color: "var(--ab-text-2)",
              }}
            >
              Pourquoi nous choisir
            </div>
            <h2
              className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
              style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
            >
              Pourquoi choisir AutoBail ?
            </h2>
            <p
              className="text-xl max-w-3xl mx-auto"
              style={{ color: "var(--ab-text-2)" }}
            >
              Des alternatives existent. Voici ce qui nous différencie vraiment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                emoji: "🇫🇷",
                title: "100 % conçu pour la France",
                desc: "IRL via l'API INSEE, baux loi ALUR, quittances légales, préavis zone tendue… Chaque détail du droit locatif français est intégré nativement.",
              },
              {
                emoji: "🆓",
                title: "Gratuit à vie pour 1 bien",
                desc: "Pas d'essai limité à 14 jours. Le plan Free est permanent. Vous payez uniquement quand vous avez besoin de plus.",
              },
              {
                emoji: "🤖",
                title: "IA juridique incluse",
                desc: "Un assistant formé au droit locatif français répond à vos questions, rédige vos courriers et vous guide — inclus dans le plan Starter.",
              },
              {
                emoji: "⚡",
                title: "Prise en main en 5 minutes",
                desc: "Pas besoin de formation. L'interface est pensée pour des bailleurs particuliers, pas pour des gestionnaires professionnels.",
              },
              {
                emoji: "🔒",
                title: "Données sécurisées en France",
                desc: "Hébergement Vercel + Neon, conformité RGPD, chiffrement au repos, droit à l'oubli. Vos données restent les vôtres.",
              },
              {
                emoji: "📞",
                title: "Support humain, vraiment",
                desc: "Pas de chatbot. Si vous avez un problème, vous écrivez à un humain qui vous répond dans les 24h.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 transition-all duration-200"
                style={{
                  background: "var(--ab-paper)",
                  border: `1px solid var(--ab-line)`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--ab-ink)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--ab-line)")
                }
              >
                <div className="text-3xl mb-4">{item.emoji}</div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "var(--ab-ink)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ab-text-2)" }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Profils ── */}
      <section
        id="profils"
        className="py-24 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-cream-2)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
              style={{
                background: "var(--ab-paper)",
                border: `1px solid var(--ab-line)`,
                color: "var(--ab-text-2)",
              }}
            >
              Solutions par profil
            </div>
            <h2
              className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
              style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
            >
              Pour chaque type de bailleur
            </h2>
            <p
              className="text-xl max-w-3xl mx-auto"
              style={{ color: "var(--ab-text-2)" }}
            >
              Que vous ayez 1 ou 50 biens, AutoBail s&apos;adapte à votre
              situation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {profiles.map((profile, index) => (
              <Card
                key={index}
                className="border-2 transition-all"
                style={{ borderColor: "var(--ab-line)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--ab-ink)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--ab-line)")
                }
              >
                <CardContent className="p-8 text-center">
                  <div className="text-5xl mb-4">{profile.icon}</div>
                  <h3
                    className="text-2xl font-bold mb-1"
                    style={{ color: "var(--ab-ink)" }}
                  >
                    {profile.name}
                  </h3>
                  <p
                    className="mb-6 text-sm"
                    style={{ color: "var(--ab-text-3)" }}
                  >
                    {profile.description}
                  </p>
                  <ul className="space-y-3 text-left">
                    {profile.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="flex items-center"
                        style={{ color: "var(--ab-text-2)" }}
                      >
                        <Check
                          className="w-5 h-5 mr-3 shrink-0"
                          style={{ color: "var(--ab-success)" }}
                        />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 uppercase tracking-wide"
              style={{
                background: "var(--ab-cream-2)",
                border: `1px solid var(--ab-line-2)`,
                color: "var(--ab-text-2)",
              }}
            >
              Tarification simple
            </div>
            <h2
              className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
              style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
            >
              Commencez gratuitement
            </h2>
            <p
              className="text-xl max-w-3xl mx-auto"
              style={{ color: "var(--ab-text-2)" }}
            >
              Pas de frais cachés. Pas de surprise. Passez au Pro quand vous en
              avez besoin.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <Card
              className="border-2"
              style={{ borderColor: "var(--ab-line)" }}
            >
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: "var(--ab-ink)" }}
                  >
                    Free
                  </h3>
                  <p className="mb-4" style={{ color: "var(--ab-text-2)" }}>
                    Pour découvrir AutoBail
                  </p>
                  <div className="flex items-baseline mb-1">
                    <span
                      className="ab-serif ab-tabular font-normal"
                      style={{
                        fontSize: 48,
                        lineHeight: 1,
                        color: "var(--ab-ink)",
                      }}
                    >
                      0€
                    </span>
                    <span
                      className="ml-2"
                      style={{ color: "var(--ab-text-2)" }}
                    >
                      /mois
                    </span>
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--ab-success)" }}
                  >
                    Gratuit à vie
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "1 bien immobilier",
                    "1 locataire",
                    "Quittances de loyer",
                    "Suivi des paiements",
                    "Indexation IRL",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center">
                      <Check
                        className="w-5 h-5 mr-3 shrink-0"
                        style={{ color: "var(--ab-success)" }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--ab-text-2)" }}
                      >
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

            {/* Starter */}
            <Card
              className="border-2 relative"
              style={{ borderColor: "var(--ab-ink)" }}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span
                  className="px-4 py-1 rounded-full text-xs font-bold uppercase"
                  style={{
                    background: "var(--ab-ink)",
                    color: "var(--ab-cream)",
                  }}
                >
                  Le plus populaire
                </span>
              </div>
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: "var(--ab-ink)" }}
                  >
                    Starter
                  </h3>
                  <p className="mb-4" style={{ color: "var(--ab-text-2)" }}>
                    Pour les bailleurs actifs
                  </p>
                  <div className="flex items-baseline mb-1">
                    <span
                      className="ab-serif ab-tabular font-normal"
                      style={{
                        fontSize: 48,
                        lineHeight: 1,
                        color: "var(--ab-ink)",
                      }}
                    >
                      9,90€
                    </span>
                    <span
                      className="ml-2"
                      style={{ color: "var(--ab-text-2)" }}
                    >
                      /mois
                    </span>
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--ab-blue)" }}
                  >
                    ou 99€/an
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Jusqu'à 5 biens",
                    "Locataires illimités",
                    "Documents illimités",
                    "Import Excel / CSV",
                    "Génération de contrat de bail",
                    "Rappels & avis d'échéance",
                    "Rapports fiscaux & export comptable",
                    "Suivi des diagnostics",
                    "Assistant IA juridique",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center">
                      <Check
                        className="w-5 h-5 mr-3 shrink-0"
                        style={{ color: "var(--ab-ink)" }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--ab-text-2)" }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href={APP_URL + "/signup?redirect=%2Fpricing%3Fplan%3DSTARTER%26interval%3Dmonthly"}>
                  <Button className="w-full font-semibold cursor-pointer">
                    Choisir Starter
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro */}
            <Card
              className="border-2"
              style={{ borderColor: "var(--ab-line)" }}
            >
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: "var(--ab-ink)" }}
                  >
                    Pro
                  </h3>
                  <p className="mb-4" style={{ color: "var(--ab-text-2)" }}>
                    Pour les bailleurs professionnels
                  </p>
                  <div className="flex items-baseline mb-1">
                    <span
                      className="ab-serif ab-tabular font-normal"
                      style={{
                        fontSize: 48,
                        lineHeight: 1,
                        color: "var(--ab-ink)",
                      }}
                    >
                      19,90€
                    </span>
                    <span
                      className="ml-2"
                      style={{ color: "var(--ab-text-2)" }}
                    >
                      /mois
                    </span>
                  </div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--ab-text-3)" }}
                  >
                    ou 199€/an
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Biens illimités",
                    "Tout le plan Starter",
                    "Portail locataire self-service",
                    "Scoring risque locataire IA",
                    "Analyse photos état des lieux IA",
                    "Génération d'annonces IA",
                    "Signature électronique (Yousign)",
                    "Assurance loyers impayés (GLI)",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center">
                      <Check
                        className="w-5 h-5 mr-3 shrink-0"
                        style={{ color: "var(--ab-success)" }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--ab-text-2)" }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href={APP_URL + "/signup?redirect=%2Fpricing%3Fplan%3DPRO%26interval%3Dmonthly"}>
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
          </div>

          <div className="mt-16 flex items-center justify-center gap-12 flex-wrap">
            {[
              { icon: Shield, text: "Données sécurisées" },
              { icon: Check, text: "Sans engagement" },
              { icon: Bell, text: "Support inclus" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon
                  className="w-6 h-6"
                  style={{ color: "var(--ab-text-3)" }}
                />
                <span
                  className="font-medium"
                  style={{ color: "var(--ab-text-2)" }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Final ── */}
      <section
        className="py-24 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-ink)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ABSidebarLogo variant="dark" />
          </div>
          <h2
            className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
            style={{ color: "var(--ab-cream)", letterSpacing: "-0.03em" }}
          >
            Prêt à simplifier votre gestion locative ?
          </h2>
          <p
            className="text-xl mb-10"
            style={{ color: "var(--ab-cream)", opacity: 0.65 }}
          >
            Créez votre compte gratuitement et gérez votre premier bien sans
            limite de temps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={APP_URL + "/signup"}>
              <Button
                size="lg"
                className="w-full sm:w-auto font-semibold px-10 py-6 text-lg"
                style={{
                  background: "var(--ab-cream)",
                  color: "var(--ab-ink)",
                }}
              >
                Créer mon compte gratuit
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href={APP_URL + "/signin"}>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto font-semibold px-10 py-6 text-lg cursor-pointer"
                style={{
                  borderWidth: 2,
                  borderColor: "rgba(245,241,234,0.3)",
                  color: "var(--ab-cream)",
                  background: "transparent",
                }}
              >
                J&apos;ai déjà un compte
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Cookie consent ── */}
      <CookieConsent />

      {/* ── Footer ── */}
      <footer
        className="py-12 px-4 sm:px-6 lg:px-8"
        style={{ background: "var(--ab-ink-2)", color: "var(--ab-cream)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-10 mb-10">
            {/* Logo & desc */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-4 cursor-pointer">
                <ABSidebarLogo
                  variant="dark"
                  style={{ mixBlendMode: "screen" }}
                />
              </Link>
              <p
                className="mb-4 leading-relaxed text-sm"
                style={{ color: "var(--ab-cream)", opacity: 0.55 }}
              >
                La plateforme de gestion locative pour les bailleurs
                particuliers français. Simple, conforme, efficace.
              </p>
              <div
                className="flex items-center gap-2 text-sm mb-4"
                style={{ color: "var(--ab-cream)", opacity: 0.55 }}
              >
                <Shield
                  className="w-4 h-4"
                  style={{ color: "var(--ab-success)" }}
                />
                <span>Conforme RGPD • 🇫🇷 Made in France</span>
              </div>
              {/* Réseaux sociaux */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/autobailapp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-100"
                  style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                  aria-label="AutoBail sur Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/autobail"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-100"
                  style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                  aria-label="AutoBail sur LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Produit */}
            <div>
              <h4
                className="font-semibold text-sm uppercase tracking-wide mb-4"
                style={{ color: "var(--ab-cream)", opacity: 0.45 }}
              >
                Produit
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Fonctionnalités", href: "/features" },
                  { label: "Tarifs", href: "/pricing" },
                  { label: "Qui sommes-nous ?", href: "/about" },
                  { label: "Sécurité", href: "/security" },
                  { label: "Mises à jour", href: "/changelog" },
                  { label: "Blog", href: "/blog" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm transition-opacity hover:opacity-100"
                      style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Légal */}
            <div>
              <h4
                className="font-semibold text-sm uppercase tracking-wide mb-4"
                style={{ color: "var(--ab-cream)", opacity: 0.45 }}
              >
                Légal
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Confidentialité", href: "/privacy" },
                  { label: "CGU", href: "/terms" },
                  { label: "Cookies", href: "/cookies" },
                  { label: "Mentions légales", href: "/legal" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm transition-opacity hover:opacity-100"
                      style={{ color: "var(--ab-cream)", opacity: 0.55 }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
            style={{ borderTop: "1px solid rgba(245,241,234,0.1)" }}
          >
            <div
              className="text-sm"
              style={{ color: "var(--ab-cream)", opacity: 0.35 }}
            >
              © 2026 AutoBail. Tous droits réservés.
            </div>
            <div
              className="text-sm"
              style={{ color: "var(--ab-cream)", opacity: 0.35 }}
            >
              contact@autobail.fr
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
