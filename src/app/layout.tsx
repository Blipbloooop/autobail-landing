import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "sonner";
import { dmSans, dmSerifDisplay, jetbrainsMono } from "@/brand/fonts";
import "./globals.css";

const GTM_ID = "GTM-TNJBL94N";
const GA_ID = "G-ESJYYLEDV4";

export const metadata: Metadata = {
  metadataBase: new URL("https://autobail.fr"),
  title: {
    default: "AutoBail — Logiciel de gestion locative pour bailleurs",
    template: "%s | AutoBail",
  },
  description:
    "Gérez vos locations sans agence : baux, quittances, état des lieux et révision IRL en quelques clics.",
  openGraph: {
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://autobail.fr/#organization",
      name: "AutoBail",
      url: "https://autobail.fr",
      logo: "https://autobail.fr/logo/autobail-mark-tile-ink-1024.png",
      contactPoint: {
        "@type": "ContactPoint",
        email: "contact@autobail.fr",
        contactType: "customer support",
        availableLanguage: "French",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://autobail.fr/#website",
      url: "https://autobail.fr",
      name: "AutoBail",
      publisher: { "@id": "https://autobail.fr/#organization" },
      inLanguage: "fr-FR",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://autobail.fr/#app",
      name: "AutoBail",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        description: "Formule gratuite disponible",
      },
      description:
        "Logiciel de gestion locative pour bailleurs particuliers en France. Baux, quittances, révision IRL, états des lieux.",
      url: "https://autobail.fr",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <Script
        id="gtm-script"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
        }}
      />
      <body className={`${dmSans.variable} ${dmSerifDisplay.variable} ${jetbrainsMono.variable}`}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster richColors position="top-right" />
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        <Script
          id="ga4-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `,
          }}
        />
      </body>
    </html>
  );
}
