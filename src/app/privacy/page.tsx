import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité — AutoBail",
  description:
    "Collecte, traitement et protection de vos données personnelles. AutoBail respecte le RGPD et votre vie privée.",
  openGraph: {
    title: "Politique de confidentialité — AutoBail",
    description:
      "Collecte, traitement et protection de vos données personnelles. AutoBail respecte le RGPD et votre vie privée.",
    url: "/privacy",
    siteName: "AutoBail",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Politique de confidentialité — AutoBail",
    description:
      "Collecte, traitement et protection de vos données personnelles. AutoBail respecte le RGPD et votre vie privée.",
  },
};
import { ArrowLeft } from "lucide-react";
import { ABSidebarLogo } from "@/components/icons/ab-logo";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--ab-cream)" }}>
      <header className="sticky top-0 z-10" style={{ background: "var(--ab-cream)", borderBottom: "1px solid var(--ab-line)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ABSidebarLogo />
          </Link>
          <Link href="/" className="flex items-center gap-1 text-sm transition-colors" style={{ color: "var(--ab-text-3)" }}>
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl p-8 sm:p-12" style={{ background: "var(--ab-paper)", border: "1px solid var(--ab-line)" }}>
          <h1 className="text-3xl font-bold mb-2 ab-serif" style={{ color: "var(--ab-ink)", letterSpacing: "-0.02em" }}>Politique de confidentialité</h1>
          <p className="text-sm mb-8" style={{ color: "var(--ab-text-3)" }}>Dernière mise à jour : 1er janvier 2026</p>

          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--ab-text-2)" }}>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>1. Responsable du traitement</h2>
              <p>
                Le responsable du traitement des données personnelles collectées via AutoBail est la société <strong>AutoBail SAS</strong>, joignable à l'adresse : <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>2. Données collectées</h2>
              <p>Dans le cadre de l'utilisation de notre service, nous collectons les données suivantes :</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Données d'identification</strong> : nom, prénom, adresse email, mot de passe (hashé)</li>
                <li><strong>Données de gestion locative</strong> : informations sur vos biens, vos locataires et vos baux (saisies par vos soins)</li>
                <li><strong>Données de paiement</strong> : montants des loyers (aucune donnée bancaire n'est stockée directement)</li>
                <li><strong>Données de connexion</strong> : adresse IP, logs de connexion, type de navigateur</li>
                <li><strong>Cookies</strong> : voir notre <Link href="/cookies" style={{ color: "var(--ab-blue)" }}>politique cookies</Link></li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>3. Finalités du traitement</h2>
              <p>Vos données sont utilisées pour :</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Fournir et améliorer le service AutoBail</li>
                <li>Gérer votre compte et votre abonnement</li>
                <li>Envoyer des notifications liées à votre activité (quittances, rappels, alertes)</li>
                <li>Assurer la sécurité et prévenir les fraudes</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>4. Base légale</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Exécution du contrat</strong> : pour la fourniture du service</li>
                <li><strong>Intérêt légitime</strong> : pour la sécurité et l'amélioration du service</li>
                <li><strong>Obligation légale</strong> : pour la conservation des données comptables</li>
                <li><strong>Consentement</strong> : pour les communications marketing (optionnel)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>5. Durée de conservation</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Données de compte</strong> : durée de l'abonnement + 3 ans</li>
                <li><strong>Données locatives</strong> : 5 ans après la fin du bail (obligation légale)</li>
                <li><strong>Logs de connexion</strong> : 12 mois</li>
                <li><strong>Données de facturation</strong> : 10 ans (obligation comptable)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>6. Destinataires des données</h2>
              <p>Vos données peuvent être partagées avec :</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Vercel</strong> : hébergement de l'application (EU)</li>
                <li><strong>Neon</strong> : base de données PostgreSQL (EU)</li>
                <li><strong>Brevo</strong> : envoi des emails transactionnels</li>
                <li><strong>Google / Mistral</strong> : traitement IA des questions juridiques (données anonymisées)</li>
              </ul>
              <p className="mt-2">Aucune donnée n'est vendue ni partagée avec des tiers à des fins publicitaires.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>7. Vos droits (RGPD)</h2>
              <p>Conformément au RGPD, vous disposez des droits suivants :</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Droit d'accès</strong> : obtenir une copie de vos données</li>
                <li><strong>Droit de rectification</strong> : corriger des données inexactes</li>
                <li><strong>Droit à l'effacement</strong> : supprimer vos données (« droit à l'oubli »)</li>
                <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format lisible</li>
                <li><strong>Droit d'opposition</strong> : vous opposer à certains traitements</li>
                <li><strong>Droit à la limitation</strong> : limiter l'utilisation de vos données</li>
              </ul>
              <p className="mt-2">
                Pour exercer ces droits : <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a>. Nous répondons dans un délai de 30 jours. En cas de désaccord, vous pouvez saisir la <strong>CNIL</strong> (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" style={{ color: "var(--ab-blue)" }}>cnil.fr</a>).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>8. Sécurité</h2>
              <p>
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données : chiffrement TLS en transit, chiffrement AES-256 au repos, contrôle d'accès strict. Pour plus de détails, consultez notre <Link href="/security" style={{ color: "var(--ab-blue)" }}>page Sécurité</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--ab-ink)" }}>9. Contact</h2>
              <p>
                Pour toute question relative à cette politique : <a href="mailto:contact@autobail.fr" style={{ color: "var(--ab-blue)" }}>contact@autobail.fr</a>
              </p>
            </section>

          </div>
        </div>
      </main>

      <footer className="py-8 px-4 text-center text-sm" style={{ background: "var(--ab-ink-2)", color: "var(--ab-cream)", opacity: 0.45 }}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <span>© 2026 AutoBail. Tous droits réservés.</span>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:opacity-100 transition-opacity">CGU</Link>
            <Link href="/cookies" className="hover:opacity-100 transition-opacity">Cookies</Link>
            <Link href="/legal" className="hover:opacity-100 transition-opacity">Mentions légales</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
