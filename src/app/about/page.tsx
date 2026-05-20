import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Heart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.autobail.fr";

export const metadata: Metadata = {
  title: "Qui sommes-nous ? — AutoBail",
  description:
    "AutoBail est né d'un constat simple : gérer ses locations en France est inutilement compliqué. Découvrez notre histoire et notre mission.",
  openGraph: {
    title: "Qui sommes-nous ? — AutoBail",
    description:
      "AutoBail est né d'un constat simple : gérer ses locations en France est inutilement compliqué.",
    url: "/about",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}
    >
      {/* Header simple */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "var(--ab-cream)",
          borderBottom: `1px solid var(--ab-line)`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <ABSidebarLogo />
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href={APP_URL + "/signin"}
                className="text-sm font-medium"
                style={{ color: "var(--ab-text-2)" }}
              >
                Connexion
              </Link>
              <Link href={APP_URL + "/signup"}>
                <Button className="font-medium cursor-pointer">
                  S&apos;inscrire
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-6 uppercase tracking-wide"
            style={{
              background: "var(--ab-cream-2)",
              border: `1px solid var(--ab-line-2)`,
              color: "var(--ab-text-2)",
            }}
          >
            Notre histoire
          </div>
          <h1
            className="ab-serif text-4xl lg:text-6xl font-semibold mb-6 leading-tight"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Derrière AutoBail
          </h1>
          <p
            className="text-xl leading-relaxed"
            style={{ color: "var(--ab-text-2)" }}
          >
            Un outil créé par un bailleur, pour les bailleurs.
          </p>
        </div>
      </section>

      {/* L'histoire */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-3xl p-8 sm:p-12 mb-12"
            style={{
              background: "var(--ab-cream-2)",
              border: `1px solid var(--ab-line)`,
            }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: "var(--ab-ink)" }}
              >
                <span>👋</span>
              </div>
              <div>
                <p
                  className="font-bold text-lg"
                  style={{ color: "var(--ab-ink)" }}
                >
                  Romain Barthélémy
                </p>
                <p className="text-sm" style={{ color: "var(--ab-text-3)" }}>
                  Fondateur d&apos;AutoBail
                </p>
              </div>
            </div>

            <div
              className="space-y-5 leading-relaxed"
              style={{ color: "var(--ab-text-2)" }}
            >
              <p>
                AutoBail est né d&apos;un constat simple : gérer ses locations
                en France est inutilement compliqué. Entre les formulaires
                CERFA, l&apos;indexation IRL, les relances de loyers et les
                quittances mensuelles — la paperasse prend plus de temps que la
                gestion elle-même.
              </p>
              <p>
                J&apos;ai voulu créer l&apos;outil que j&apos;aurais aimé avoir
                dès le départ : simple, conforme à la législation française, et
                qui automatise tout ce qui peut l&apos;être.
              </p>
              <p>
                AutoBail n&apos;est pas un grand groupe. C&apos;est un projet
                construit avec soin, pour des bailleurs particuliers qui veulent
                gérer leurs biens sérieusement — sans y passer leurs
                week-ends.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <h2
            className="ab-serif text-3xl font-semibold mb-8 text-center"
            style={{ color: "var(--ab-ink)", letterSpacing: "-0.03em" }}
          >
            Ce en quoi on croit
          </h2>

          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Shield,
                title: "Conformité d'abord",
                desc: "La loi française est complexe. AutoBail la gère pour vous — IRL, ALUR, RGPD — sans que vous ayez à vous en préoccuper.",
              },
              {
                icon: Zap,
                title: "Simplicité radicale",
                desc: "Si une tâche prend plus de 2 clics, on peut faire mieux. On automatise tout ce qui est répétitif pour que vous vous concentriez sur l'essentiel.",
              },
              {
                icon: Heart,
                title: "Fait pour durer",
                desc: "AutoBail n'est pas un outil jetable. On construit quelque chose de solide, évolutif, et toujours aligné avec vos besoins.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl p-6"
                style={{
                  background: "var(--ab-paper)",
                  border: `1px solid var(--ab-line)`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "var(--ab-ink)" }}
                >
                  <v.icon
                    className="w-5 h-5"
                    style={{ color: "var(--ab-cream)" }}
                  />
                </div>
                <h3
                  className="font-bold mb-2"
                  style={{ color: "var(--ab-ink)" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div
            className="rounded-3xl p-8 text-center"
            style={{ background: "var(--ab-ink)" }}
          >
            <h2
              className="ab-serif text-2xl font-semibold mb-3"
              style={{ color: "var(--ab-cream)", letterSpacing: "-0.03em" }}
            >
              Une question ? Une suggestion ?
            </h2>
            <p
              className="mb-6 text-sm"
              style={{ color: "var(--ab-cream)", opacity: 0.65 }}
            >
              On répond à tous les emails. N&apos;hésitez pas à écrire.
            </p>
            <a href="mailto:contact@autobail.fr">
              <Button
                size="lg"
                className="font-semibold cursor-pointer"
                style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}
              >
                contact@autobail.fr
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer minimal */}
      <footer
        className="py-8 px-4 sm:px-6 lg:px-8"
        style={{
          background: "var(--ab-ink-2)",
          borderTop: `1px solid rgba(245,241,234,0.1)`,
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link href="/">
            <ABSidebarLogo variant="dark" style={{ mixBlendMode: "screen" }} />
          </Link>
          <p
            className="text-sm"
            style={{ color: "var(--ab-cream)", opacity: 0.35 }}
          >
            © 2026 AutoBail. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
