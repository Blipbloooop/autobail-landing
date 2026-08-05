"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ABSidebarLogo } from "@/components/icons/ab-logo";
import { MotionButton } from "@/components/landing/motion-button";
import { APP_URL } from "@/lib/site";

const NAV_LINKS = [
  { id: "fonctionnalites", label: "Fonctionnalités" },
  { id: "parc", label: "Votre parc" },
  { id: "pricing", label: "Tarifs" },
];

export function SiteHeader() {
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

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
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
            {NAV_LINKS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="relative text-sm font-medium cursor-pointer transition-colors group"
                style={{ color: "var(--ab-text-2)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ab-ink)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ab-text-2)")}
              >
                {label}
                <span
                  className="absolute -bottom-1 left-0 h-[1.5px] w-0 transition-all duration-200 group-hover:w-full"
                  style={{ background: "var(--ab-ink)" }}
                />
              </button>
            ))}
            <Link
              href="/blog"
              className="relative text-sm font-medium transition-colors group"
              style={{ color: "var(--ab-text-2)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ab-ink)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ab-text-2)")}
            >
              Blog
              <span
                className="absolute -bottom-1 left-0 h-[1.5px] w-0 transition-all duration-200 group-hover:w-full"
                style={{ background: "var(--ab-ink)" }}
              />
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
              <MotionButton
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="font-medium cursor-pointer"
              >
                S&apos;inscrire
              </MotionButton>
            </Link>
          </div>

          {/* Menu Mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 cursor-pointer"
            style={{ color: "var(--ab-ink)" }}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile ouvert */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden"
              style={{ borderTop: `1px solid var(--ab-line)` }}
            >
              <div className="flex flex-col space-y-4 py-4">
                {NAV_LINKS.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="text-left text-sm font-medium cursor-pointer"
                    style={{ color: "var(--ab-text-2)" }}
                  >
                    {label}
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
                  <Button className="w-full">S&apos;inscrire</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
