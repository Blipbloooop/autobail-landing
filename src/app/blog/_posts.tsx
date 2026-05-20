import type { ReactElement } from "react";

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: number;
  Content: () => ReactElement;
}

// ─── Composants de mise en page réutilisables ──────────────────────────────

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl font-bold mt-10 mb-4"
      style={{
        color: "var(--ab-ink)",
        fontFamily: "var(--font-dm-serif-display)",
      }}
    >
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="text-lg font-semibold mt-6 mb-3"
      style={{ color: "var(--ab-ink)" }}
    >
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-base leading-relaxed mb-4 opacity-80"
      style={{ color: "var(--ab-ink)" }}
    >
      {children}
    </p>
  );
}

function Ul({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-2 mb-6 pl-1">{children}</ul>;
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li
      className="flex gap-3 text-base leading-relaxed opacity-80"
      style={{ color: "var(--ab-ink)" }}
    >
      <span
        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: "var(--ab-ink)", opacity: 0.3 }}
      />
      <span>{children}</span>
    </li>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl px-5 py-4 my-6 text-base leading-relaxed font-medium"
      style={{ backgroundColor: "var(--ab-ink)", color: "var(--ab-cream)" }}
    >
      {children}
    </div>
  );
}

function Formula({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl px-5 py-4 my-6 font-mono text-sm leading-relaxed"
      style={{
        backgroundColor: "rgba(0,0,0,0.04)",
        color: "var(--ab-ink)",
        border: "1px solid rgba(0,0,0,0.08)",
      }}
    >
      {children}
    </div>
  );
}

function LetterBlock({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl px-6 py-5 my-6 font-mono text-sm leading-loose whitespace-pre-wrap"
      style={{
        backgroundColor: "rgba(0,0,0,0.03)",
        color: "var(--ab-ink)",
        border: "1px dashed rgba(0,0,0,0.12)",
      }}
    >
      {children}
    </div>
  );
}

interface TableProps {
  headers: string[];
  rows: (string | React.ReactNode)[][];
}

function Table({ headers, rows }: TableProps) {
  return (
    <div
      className="overflow-x-auto my-6 rounded-xl"
      style={{ border: "1px solid rgba(0,0,0,0.08)" }}
    >
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: "rgba(0,0,0,0.04)" }}>
            {headers.map((h, i) => (
              <th
                key={i}
                className="text-left px-4 py-3 font-semibold"
                style={{
                  color: "var(--ab-ink)",
                  borderBottom: "1px solid rgba(0,0,0,0.08)",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              style={{
                borderBottom:
                  ri < rows.length - 1
                    ? "1px solid rgba(0,0,0,0.06)"
                    : undefined,
              }}
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className="px-4 py-3 opacity-80"
                  style={{ color: "var(--ab-ink)" }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Articles ──────────────────────────────────────────────────────────────

function ContentIRL() {
  return (
    <>
      <H2>Qu'est-ce que l'IRL ?</H2>
      <P>
        L'Indice de Référence des Loyers (IRL) est publié chaque trimestre par
        l'INSEE. Il sert de base légale pour réviser le montant du loyer en
        cours de bail. Sans clause de révision dans le bail, aucune augmentation
        n'est possible.
      </P>

      <H2>Quand peut-on réviser le loyer ?</H2>
      <P>
        La révision ne peut intervenir qu'une fois par an, à la date prévue dans
        le bail (généralement la date anniversaire). Si vous ne l'avez pas
        appliquée à temps, vous disposez d'un délai d'un an pour la réclamer
        rétroactivement — au-delà, vous perdez le droit à cette révision.
      </P>

      <H2>Quel trimestre de référence utiliser ?</H2>
      <P>
        Le trimestre de référence est celui mentionné dans le bail —
        généralement le dernier IRL publié à la date de signature. Si votre bail
        ne le précise pas, on prend le dernier trimestre connu à la date d'effet
        de la révision.
      </P>

      <H2>La formule de calcul</H2>
      <Formula>
        Nouveau loyer = Loyer actuel × (IRL du trimestre de référence ÷ IRL du
        même trimestre N-1)
      </Formula>
      <Callout>
        <strong>Exemple avec T1 2026 :</strong> Loyer actuel 800 €, IRL T1 2026
        = 146,60, IRL T1 2025 = 145,47
        <br />→ Nouveau loyer = 800 × (146,60 ÷ 145,47) ={" "}
        <strong>806,21 €</strong>
      </Callout>

      <H2>Tableau complet des valeurs IRL (2022–2026)</H2>
      <P>Source : INSEE.</P>
      <Table
        headers={["Trimestre", "Valeur IRL", "Variation annuelle"]}
        rows={[
          ["T1 2026", "146,60", "+0,78 %"],
          ["T4 2025", "145,78", "+0,79 %"],
          ["T3 2025", "145,77", "+0,87 %"],
          ["T2 2025", "146,68", "+1,04 %"],
          ["T1 2025", "145,47", "+1,40 %"],
          ["T4 2024", "144,64", "+1,82 %"],
          ["T3 2024", "144,51", "+2,47 %"],
          ["T2 2024", "145,17", "+3,26 %"],
          ["T1 2024", "143,46", "+3,50 %"],
          ["T4 2023", "142,06", "+3,50 %"],
          ["T3 2023", "141,03", "+3,49 %"],
          ["T2 2023", "140,59", "+3,50 %"],
          ["T1 2023", "138,61", "+3,49 %"],
          ["T4 2022", "137,26", "+3,50 %"],
          ["T3 2022", "136,27", "+3,49 %"],
          ["T2 2022", "135,84", "+3,60 %"],
          ["T1 2022", "133,93", "+2,48 %"],
        ]}
      />

      <H2>Les erreurs fréquentes à éviter</H2>
      <Ul>
        <Li>
          <strong>
            Appliquer la révision rétroactivement sur plusieurs années :
          </strong>{" "}
          vous ne pouvez réclamer que les 12 derniers mois, pas les années
          précédentes oubliées
        </Li>
        <Li>
          <strong>Arrondir à l'euro supérieur :</strong> la loi n'autorise pas
          d'arrondi favorable au bailleur — arrondissez au centime ou au cent
          inférieur
        </Li>
        <Li>
          <strong>Oublier la clause d'indexation :</strong> sans cette clause
          dans le bail, toute révision est nulle, même si vous connaissez l'IRL
          sur le bout des doigts
        </Li>
      </Ul>

      <H2>Modèle de lettre de révision</H2>
      <P>
        Envoyez ce courrier par lettre recommandée avec AR, ou par email si le
        bail le prévoit :
      </P>
      <LetterBlock>
        {`[Votre nom et adresse]
[Date]

Objet : Révision du loyer — application de l'IRL

Madame, Monsieur [Nom du locataire],

Conformément à la clause d'indexation prévue à l'article [...] de notre bail
en date du [...], je vous informe de la révision annuelle du loyer de votre
logement situé au [adresse].

Sur la base de l'Indice de Référence des Loyers du [trimestre de référence]
publié par l'INSEE :
— IRL de référence (année N)   : [valeur]
— IRL de référence (année N-1) : [valeur ancienne]

Le nouveau loyer mensuel hors charges sera de [montant] € à compter du [date].

Veuillez agréer, Madame, Monsieur, mes salutations distinguées.

[Signature]`}
      </LetterBlock>

      <H2>Ce qu'AutoBail fait pour vous</H2>
      <P>
        AutoBail interroge l'API INSEE à chaque trimestre et calcule
        automatiquement la révision à la date anniversaire du bail. Vous recevez
        une notification, le nouveau loyer est calculé, et la lettre est
        pré-remplie — il ne vous reste qu'à l'envoyer.
      </P>
    </>
  );
}

function ContentQuittance() {
  return (
    <>
      <H2>Qu'est-ce qu'une quittance de loyer ?</H2>
      <P>
        La quittance de loyer est un document écrit par lequel le bailleur
        reconnaît avoir reçu le paiement du loyer et des charges. Elle constitue
        une preuve de paiement pour le locataire.
      </P>

      <H2>Est-ce obligatoire ?</H2>
      <P>
        Oui — dès lors que votre locataire en fait la demande, vous avez
        l'obligation légale de lui remettre une quittance (article 21 de la loi
        du 6 juillet 1989). Cette obligation est d'ordre public : vous ne pouvez
        pas y déroger contractuellement.
      </P>
      <P>
        En revanche, si le locataire ne demande pas de quittance, vous n'êtes
        pas tenu de la produire spontanément.
      </P>

      <H2>Que doit contenir la quittance ?</H2>
      <Ul>
        <Li>Le nom et l'adresse du bailleur</Li>
        <Li>Le nom du locataire</Li>
        <Li>L'adresse du logement</Li>
        <Li>La période concernée (mois)</Li>
        <Li>Le montant du loyer hors charges</Li>
        <Li>Le montant des charges</Li>
        <Li>Le montant total acquitté</Li>
        <Li>La date de paiement</Li>
        <Li>La signature du bailleur (ou mention équivalente)</Li>
      </Ul>

      <H2>Quittance vs reçu de loyer</H2>
      <Callout>
        La quittance atteste d'un paiement <strong>complet</strong>. Si le
        locataire n'a payé qu'une partie du loyer, émettez un{" "}
        <strong>reçu de loyer</strong> indiquant le montant partiel reçu et le
        solde restant dû.
      </Callout>

      <H2>Délai de remise</H2>
      <P>
        La loi n'impose pas de délai précis, mais la jurisprudence considère
        qu'elle doit être remise dans un délai raisonnable après réception du
        paiement — généralement sous 8 jours.
      </P>

      <H2>Refus de délivrer la quittance</H2>
      <P>
        Le bailleur qui refuse de remettre une quittance peut être condamné à
        des dommages et intérêts par le tribunal. C'est une faute contractuelle.
      </P>

      <H2>Format électronique</H2>
      <P>
        La quittance peut être transmise par email si le locataire a donné son
        accord. Elle n'a pas besoin d'être envoyée en recommandé.
      </P>
    </>
  );
}

function ContentBailMeuble() {
  return (
    <>
      <H2>Les différences fondamentales</H2>
      <P>
        Le choix entre bail meublé et bail vide impacte la durée d'engagement,
        la fiscalité, et le profil de locataires. En 2026, le paysage fiscal du
        meublé a évolué — voici ce qui change concrètement pour votre décision.
      </P>

      <H2>Durée du bail</H2>
      <Table
        headers={["", "Bail vide", "Bail meublé"]}
        rows={[
          ["Durée minimale", "3 ans", "1 an (9 mois pour étudiant)"],
          ["Préavis bailleur", "6 mois", "3 mois"],
          ["Préavis locataire (zone tendue)", "1 mois", "1 mois"],
          ["Renouvellement", "Tacite, 3 ans", "Tacite, 1 an"],
        ]}
      />

      <H2>Dépôt de garantie</H2>
      <Table
        headers={["Type de bail", "Plafond légal"]}
        rows={[
          ["Bail vide", "1 mois de loyer hors charges"],
          ["Bail meublé", "2 mois de loyer hors charges"],
        ]}
      />

      <H2>Fiscalité : ce qui a changé en 2026</H2>
      <H3>Location vide → revenus fonciers</H3>
      <Ul>
        <Li>
          Micro-foncier si revenus {"<"} 15 000 €/an : abattement forfaitaire de
          30 %
        </Li>
        <Li>
          Régime réel au-delà : déduction des charges réelles (travaux, intérêts
          d'emprunt…)
        </Li>
      </Ul>

      <H3>Location meublée → BIC</H3>
      <Ul>
        <Li>
          LMNP si revenus {"<"} 23 000 €/an ou {"<"} 50 % des revenus globaux
        </Li>
        <Li>
          Micro-BIC : abattement de 50 % — réduit à{" "}
          <strong>30 % en zone tendue</strong>
        </Li>
        <Li>
          Régime réel : déduction des charges + amortissement du bien et du
          mobilier en cours de détention
        </Li>
      </Ul>

      <H2>Le grand changement 2026 : la réintégration des amortissements</H2>
      <P>
        La loi de finances 2025 a introduit une règle qui rebat les cartes du
        LMNP au régime réel : les amortissements déduits pendant la détention
        sont désormais{" "}
        <strong>
          réintégrés dans la plus-value imposable lors de la revente
        </strong>
        .
      </P>
      <Callout>
        <strong>Concrètement :</strong> si vous avez déduit 50 000 €
        d'amortissements sur 10 ans, ces 50 000 € viennent s'ajouter à votre
        plus-value taxable au moment de la cession. L'économie d'impôt annuelle
        est donc partiellement récupérée à la sortie.
      </Callout>
      <P>
        Cela ne supprime pas l'intérêt du meublé — l'avantage de trésorerie
        pendant la détention reste réel — mais il faut désormais intégrer cet
        effet dans le calcul de rentabilité global, surtout si vous envisagez de
        revendre à moyen terme.
      </P>

      <H2>Ce que doit contenir un logement meublé</H2>
      <P>
        Le décret du 31 juillet 2015 impose une liste minimale de mobilier :
      </P>
      <Ul>
        <Li>Literie avec couette ou couverture</Li>
        <Li>Volets ou rideaux dans la chambre</Li>
        <Li>Plaques de cuisson</Li>
        <Li>Four ou micro-ondes</Li>
        <Li>Réfrigérateur avec compartiment congélateur</Li>
        <Li>Vaisselle et ustensiles de cuisine</Li>
        <Li>Table et sièges</Li>
        <Li>Étagères de rangement</Li>
        <Li>Luminaires</Li>
        <Li>Matériel d'entretien ménager</Li>
      </Ul>

      <H2>Quel profil de locataire ?</H2>
      <Table
        headers={["Type de bail", "Profil typique", "Avantage principal"]}
        rows={[
          [
            "Bail vide",
            "Familles, couples stables",
            "Moins de rotation, revenu prévisible",
          ],
          [
            "Bail meublé",
            "Étudiants, jeunes actifs, expatriés",
            "Loyer +15–30 %, cashflow optimisé",
          ],
        ]}
      />

      <H2>Notre recommandation en 2026</H2>
      <Callout>
        <strong>Détention longue (+15 ans) :</strong> le meublé LMNP au régime
        réel reste intéressant — l'avantage de trésorerie s'accumule, et la
        plus-value à la revente bénéficie des abattements pour durée de
        détention.
        <br />
        <br />
        <strong>Horizon de revente court/moyen (&lt; 10 ans) :</strong> l'effet
        de la réintégration des amortissements est plus pénalisant — simulez
        avec un expert-comptable avant de vous engager.
        <br />
        <br />
        <strong>T4 ou T5 avec locataires familiaux :</strong> le bail vide reste
        souvent plus simple et plus lisible fiscalement.
      </Callout>
    </>
  );
}

// ─── Index ─────────────────────────────────────────────────────────────────

export const POSTS: Post[] = [
  {
    slug: "revision-irl-2026-calcul-modele-lettre",
    title: "Révision IRL 2026 : calcul, délais et modèle de lettre",
    description:
      "Comment appliquer la révision de l'Indice de Référence des Loyers en 2026 : formule de calcul, valeurs IRL 2026, erreurs à éviter et modèle de lettre prêt à envoyer.",
    category: "Juridique",
    publishedAt: "2026-04-29",
    readingTime: 7,
    Content: ContentIRL,
  },
  {
    slug: "quittance-loyer-obligations-legales",
    title: "Quittance de loyer : vos obligations légales en tant que bailleur",
    description:
      "La quittance de loyer est obligatoire dès que le locataire en fait la demande. Ce qu'elle doit contenir, comment la délivrer, et ce que risque le bailleur en cas de refus.",
    category: "Juridique",
    publishedAt: "2026-04-28",
    readingTime: 5,
    Content: ContentQuittance,
  },
  {
    slug: "bail-meuble-vs-vide-quelle-option",
    title: "Bail meublé vs bail vide : quelle option choisir en 2026 ?",
    description:
      "Durée de bail, fiscalité, dépôt de garantie, préavis… Et le grand changement 2026 : la réintégration des amortissements LMNP dans la plus-value de cession.",
    category: "Fiscalité",
    publishedAt: "2026-04-27",
    readingTime: 8,
    Content: ContentBailMeuble,
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
