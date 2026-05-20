import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { POSTS, getPostBySlug } from "../_posts";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.autobail.fr";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

const CATEGORY_COLORS: Record<string, string> = {
  Juridique: "bg-blue-50 text-blue-700",
  Fiscalité: "bg-amber-50 text-amber-700",
  "Gestion locative": "bg-emerald-50 text-emerald-700",
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    publisher: {
      "@type": "Organization",
      name: "AutoBail",
      url: "https://autobail.fr",
    },
    inLanguage: "fr-FR",
  };

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "var(--ab-cream)" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-2xl mx-auto px-4 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm mb-10 opacity-60 hover:opacity-100 transition-opacity"
          style={{ color: "var(--ab-ink)" }}
        >
          ← Retour au blog
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full ${CATEGORY_COLORS[post.category] ?? "bg-gray-100 text-gray-600"}`}
          >
            {post.category}
          </span>
          <span
            className="text-xs opacity-40"
            style={{ color: "var(--ab-ink)" }}
          >
            {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            {" · "}
            {post.readingTime} min de lecture
          </span>
        </div>

        <h1
          className="text-3xl lg:text-4xl font-bold mb-6 leading-tight"
          style={{
            color: "var(--ab-ink)",
            fontFamily: "var(--font-dm-serif-display)",
          }}
        >
          {post.title}
        </h1>

        <p
          className="text-lg opacity-70 mb-10 leading-relaxed"
          style={{ color: "var(--ab-ink)" }}
        >
          {post.description}
        </p>

        <article>
          <post.Content />
        </article>

        <div
          className="mt-16 rounded-2xl p-8 text-center"
          style={{ backgroundColor: "var(--ab-ink)", color: "var(--ab-cream)" }}
        >
          <p className="text-sm opacity-60 mb-1">
            AutoBail automatise tout ça pour vous
          </p>
          <p className="text-xl font-semibold mb-6">
            Essayez gratuitement — sans carte bancaire
          </p>
          <Link
            href={APP_URL + "/signup"}
            className="inline-block px-6 py-3 rounded-xl font-medium text-sm transition-opacity hover:opacity-80"
            style={{
              backgroundColor: "var(--ab-cream)",
              color: "var(--ab-ink)",
            }}
          >
            Créer mon compte gratuit
          </Link>
        </div>
      </div>
    </main>
  );
}
