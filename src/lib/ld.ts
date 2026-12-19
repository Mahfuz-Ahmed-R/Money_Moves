import { SITE_URL, type Article } from "./supabase";

export function buildWebsiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Money Moves",
    url: `${SITE_URL}/`,
    description:
      "Simple budgeting, saving challenges and debt payoff guides for under-30s. Worked numbers, free printables, no jargon.",
    publisher: {
      "@type": "Organization",
      name: "Money Moves",
    },
  };
}

export function buildArticleLd(article: Article) {
  const published = article.created_at
    ? article.created_at.slice(0, 10)
    : "2026-12-02";
  const modified = article.updated_at
    ? article.updated_at.slice(0, 10)
    : published;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.img ? [article.img] : [],
    datePublished: published,
    dateModified: modified,
    author: {
      "@type": "Person",
      name: "Mahfuz Ahmed",
    },
    publisher: {
      "@type": "Organization",
      name: "Money Moves",
    },
    mainEntityOfPage: `${SITE_URL}/article/${article.slug}/`,
  };
}
