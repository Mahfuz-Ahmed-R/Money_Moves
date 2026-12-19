import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPosts, SITE_URL } from "@/lib/supabase";
import { buildArticleLd } from "@/lib/ld";
import ArticleActions from "@/components/ArticleActions";
import AdSlot from "@/components/AdSlot";
import CommentsAndRatings from "@/components/CommentsAndRatings";
import ReadingTools from "@/components/ReadingTools";
import AuthorBox from "@/components/AuthorBox";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuickSavingsCalc from "@/components/QuickSavingsCalc";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPostBySlug(slug);
  if (!article) {
    return {
      title: "Guide Not Found | Money Moves",
    };
  }

  const canonical = `${SITE_URL}/article/${article.slug}/`;
  const fullTitle = `${article.title} | Money Moves`;

  return {
    title: fullTitle,
    description: article.excerpt,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title: fullTitle,
      description: article.excerpt,
      url: canonical,
      siteName: "Money Moves",
      images: article.img
        ? [
            {
              url: article.img,
              alt: article.alt,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: article.excerpt,
      images: article.img ? [article.img] : [],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = await getPosts();
  const idx = articles.findIndex((a) => a.slug === slug);
  const article = idx >= 0 ? articles[idx] : await getPostBySlug(slug);

  if (!article) {
    notFound();
  }

  const canonical = `${SITE_URL}/article/${article.slug}/`;
  const ld = buildArticleLd(article);

  const prev =
    articles.length > 0
      ? articles[(idx - 1 + articles.length) % articles.length]
      : null;
  const next =
    articles.length > 0 ? articles[(idx + 1) % articles.length] : null;

  const sameCat = articles.filter(
    (a) => a.slug !== article.slug && a.cat === article.cat
  );
  const others = articles.filter(
    (a) => a.slug !== article.slug && a.cat !== article.cat
  );
  const related = [...sameCat, ...others].slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />

      <article className="wrap" style={{ paddingTop: 10, paddingBottom: 20 }}>
        <Breadcrumbs
          siteUrl={SITE_URL}
          homeLabel="Guides"
          category={article.cat}
          title={article.title}
          currentUrl={canonical}
        />
        <ReadingTools
          site="money-moves"
          slug={article.slug}
          title={article.title}
          containerSelector=".art-body"
        />

        <div className="art-head">
          <h1>{article.title}</h1>
          <div className="art-meta">
            <span
              className="badge-free"
              style={{ background: "var(--surface2)" }}
            >
              {article.cat}
            </span>
            <span>{article.read}</span>
            <span>Updated {article.updated || "December 2026"}</span>
            {article.printable && (
              <span className="badge-free">Free printable inside</span>
            )}
          </div>
        </div>

        <ArticleActions
          title={article.title}
          url={canonical}
          image={article.img}
        />

        {article.img && (
          <div className="art-hero">
            <img
              src={article.img}
              alt={article.alt}
              style={article.pos ? { objectPosition: article.pos } : undefined}
            />
          </div>
        )}

        <div
          className="art-body"
          dangerouslySetInnerHTML={{ __html: article.body }}
        />

        <QuickSavingsCalc />

        <div className="art-foot">
          <div className="disclaimer">
            <b>Reminder:</b> educational content only — not financial advice.
            Check any product’s current terms before you sign up for anything.
          </div>

          {prev && next && (
            <div className="art-nav">
              <Link className="btn btn-ghost" href={`/article/${prev.slug}`}>
                ← {prev.title.split(":")[0]}
              </Link>
              <Link className="btn btn-green" href={`/article/${next.slug}`}>
                {next.title.split(":")[0]} →
              </Link>
            </div>
          )}
        </div>

        <AuthorBox
          siteName="Money Moves"
          nicheLine="Clear budgeting systems, saving challenges, and debt payoff guides with real numbers and zero jargon."
        />

        <AdSlot />

        <CommentsAndRatings site="money-moves" slug={article.slug} itemLabel="article" />

        <AdSlot />

        {related.length > 0 && (
          <section className="related-sec" aria-label="Related guides">
            <h2>Related guides</h2>
            <div className="grid">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  className="card"
                  href={`/article/${r.slug}`}
                >
                  <span className="ph">
                    <img src={r.img} alt={r.alt} loading="lazy" />
                  </span>
                  <span className="bd">
                    <span className="cat">{r.cat}</span>
                    <h3>{r.title}</h3>
                    <p>{r.excerpt}</p>
                    <span className="meta">
                      <span>{r.read}</span>
                      {r.printable && (
                        <span className="badge-free">Free printable</span>
                      )}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
