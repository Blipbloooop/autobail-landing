"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";
import { MotionButton } from "@/components/landing/motion-button";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";
import { APP_URL } from "@/lib/site";

export function FinalCtaSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: "var(--ab-ink)" }}>
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-6">
          <ABSidebarLogo variant="dark" />
        </motion.div>
        <motion.h2
          variants={fadeInUp}
          className="ab-serif text-4xl lg:text-5xl font-semibold mb-6"
          style={{ color: "var(--ab-cream)", letterSpacing: "-0.03em" }}
        >
          Prêt à professionnaliser la gestion de votre parc ?
        </motion.h2>
        <motion.p variants={fadeInUp} className="text-xl mb-10" style={{ color: "var(--ab-cream)", opacity: 0.65 }}>
          Créez votre compte gratuitement, ajoutez votre premier bien, et
          passez à l&apos;échelle quand vous êtes prêt.
        </motion.p>
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={APP_URL + "/signup"}>
            <MotionButton
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              size="lg"
              className="w-full sm:w-auto font-semibold px-10 py-6 text-lg"
              style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}
            >
              Créer mon compte gratuit
              <ArrowRight className="w-5 h-5 ml-2" />
            </MotionButton>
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
        </motion.div>
      </motion.div>
    </section>
  );
}
