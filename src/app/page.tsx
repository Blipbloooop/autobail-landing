import type { Metadata } from "next";
import LandingPage from "./_landing";

export const metadata: Metadata = {
  title: "AutoBail — Logiciel de gestion locative pour bailleurs",
  description:
    "Gérez vos locations sans agence : baux, quittances, état des lieux et révision IRL en quelques clics. Essai gratuit 14 jours sans carte bancaire.",
  openGraph: {
    title: "AutoBail — Logiciel de gestion locative pour bailleurs",
    description:
      "Gérez vos locations sans agence : baux, quittances, état des lieux et révision IRL en quelques clics. Essai gratuit 14 jours sans carte bancaire.",
    url: "/",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBail — Logiciel de gestion locative pour bailleurs",
    description:
      "Gérez vos locations sans agence : baux, quittances, état des lieux et révision IRL en quelques clics. Essai gratuit 14 jours sans carte bancaire.",
  },
};

export default function Page() {
  return <LandingPage />;
}
