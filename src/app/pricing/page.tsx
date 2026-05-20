import type { Metadata } from "next";
import PricingPage from "./_pricing";

export const metadata: Metadata = {
  title: "Tarifs — AutoBail",
  description:
    "Choisissez votre plan : Free à vie, Starter à 9,90€/mois ou Pro à 19,90€/mois. Sans engagement, sans carte bancaire pour commencer.",
  openGraph: {
    title: "Tarifs AutoBail",
    description: "Choisissez votre plan : Free à vie, Starter 9,90€/mois, Pro 19,90€/mois.",
    url: "/pricing",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
};

export default function Page() {
  return <PricingPage />;
}
