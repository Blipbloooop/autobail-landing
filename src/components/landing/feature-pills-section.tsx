"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Users,
  ScrollText,
  CreditCard,
  FileText,
  Wrench,
  BarChart3,
  Brain,
  UserCog,
  PenTool,
} from "lucide-react";
import { fadeInUp, staggerContainer, viewport } from "@/lib/motion";

const FONCTIONNALITES = [
  { icon: Building2, label: "Gestion des biens" },
  { icon: Users, label: "Suivi des locataires" },
  { icon: ScrollText, label: "Baux conformes" },
  { icon: CreditCard, label: "Suivi des paiements" },
  { icon: FileText, label: "Quittances automatiques" },
  { icon: Wrench, label: "Gestion des travaux" },
  { icon: BarChart3, label: "Rapports multi-biens" },
  { icon: Brain, label: "Assistant IA juridique" },
  { icon: UserCog, label: "Portail locataire" },
  { icon: PenTool, label: "Signature électronique" },
];

export function FeaturePillsSection() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8" style={{ background: "var(--ab-ink)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer(0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-wrap justify-center gap-3"
        >
          {FONCTIONNALITES.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              variants={fadeInUp}
              whileHover={{ scale: 1.05, background: "rgba(245,241,234,0.14)" }}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm cursor-default"
              style={{
                background: "rgba(245,241,234,0.08)",
                border: "1px solid rgba(245,241,234,0.15)",
                color: "var(--ab-cream)",
              }}
            >
              <Icon className="w-4 h-4" style={{ color: "var(--ab-cream)", opacity: 0.7 }} />
              {label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
