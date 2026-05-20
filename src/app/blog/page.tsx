import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "./_posts";

export const metadata: Metadata = {
  title: "Blog — Conseils pour bailleurs",
  description:
    "Guides pratiques sur la gestion locative en France : IRL, quittances, baux, fiscalité LMNP et réglementation.",
  openGraph: {
    title: "Blog AutoBail — Conseils pour bailleurs",
    description:
      "Guides pratiques sur la gestion locative en France : IRL, quittances, baux, fiscalité LMNP et réglementation.",
  },
};

const CATEGORY_COLORS: Record<string, string> = {
  Juridique: "bg-blue-50 text-blue-700",
  Fiscalité: "bg-amber-50 text-amber-700",
  "Gestion locative": "bg-emerald-50 text-emerald-700",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--ab-cream)" }}>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm mb-10 opacity-60 hover:opacity-100 transition-opacity"
          style={{ color: "var(--ab-ink)" }}
        >
          ← AutoBail
        </Link>

        <h1
          className="text-4xl font-bold mb-3"
          style={{ color: "var(--ab-ink)", fontFamily: "var(--font-dm-serif-display)" }}
        >
          Blog
        </h1>
        <p className="text-lg opacity-60 mb-12" style={{ color: "var(--ab-ink)" }}>
          Guides pratiques pour gérer vos locations en toute sérénité.
        </p>

        <div className="space-y-6">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border p-6 hover:shadow-md transition-shadow"
              style={{
                backgroundColor: "white",
                borderColor: "rgba(0,0,0,0.08)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full ${CATEGORY_COLORS[post.category] ?? "bg-gray-100 text-gray-600"}`}
                >
                  {post.category}
                </span>
                <span className="text-xs opacity-40" style={{ color: "var(--ab-ink)" }}>
                  {new Date(post.publishedAt).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                  {" · "}
                  {post.readingTime} min de lecture
                </span>
              </div>
              <h2
                className="text-xl font-semibold mb-2 leading-snug"
                style={{ color: "var(--ab-ink)" }}
              >
                {post.title}
              </h2>
              <p className="text-sm leading-relaxed opacity-60" style={{ color: "var(--ab-ink)" }}>
                {post.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
