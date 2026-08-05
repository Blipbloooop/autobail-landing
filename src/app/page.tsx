import type { Metadata } from "next";
import LandingPage from "./_landing";

export const metadata: Metadata = {
  title: "AutoBail — Gérez votre parc locatif comme une entreprise",
  description:
    "AutoBail centralise vos biens, loyers, baux et travaux dans un tableau de bord unique. 1 bien gratuit à vie, sans carte bancaire.",
  openGraph: {
    title: "AutoBail — Gérez votre parc locatif comme une entreprise",
    description:
      "AutoBail centralise vos biens, loyers, baux et travaux dans un tableau de bord unique. 1 bien gratuit à vie, sans carte bancaire.",
    url: "/",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBail — Gérez votre parc locatif comme une entreprise",
    description:
      "AutoBail centralise vos biens, loyers, baux et travaux dans un tableau de bord unique. 1 bien gratuit à vie, sans carte bancaire.",
  },
};

export default function Page() {
  return <LandingPage />;
}
