import { cache } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import fallbackData from "@/data/fallback.json";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://moneymoves-five.vercel.app";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://uienjtdtsyeppurzwqwt.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpZW5qdGR0c3llcHB1cnp3cXd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDk0MDIsImV4cCI6MjExMTcyNTQwMn0.wsolwTp9jiP-7qATcS3X0m8v6x7WYamHoBsipospEVE";

export const SUPABASE_TABLE =
  process.env.NEXT_PUBLIC_SUPABASE_TABLE || "money_moves_posts";

export const SUPABASE_BUCKET =
  process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "money-moves-images";

export const CATEGORIES = [
  "All",
  "Budgeting Basics",
  "Saving Challenges",
  "Debt Payoff",
  "First Apartment",
  "Side Hustles",
] as const;

export const ADMIN_CATEGORIES = [
  "Budgeting Basics",
  "Saving Challenges",
  "Debt Payoff",
  "First Apartment",
  "Side Hustles",
] as const;

export interface PostMeta {
  read?: string;
  printable?: boolean;
  updated?: string;
  pos?: string;
}

export interface PostRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string | null;
  body?: unknown[];
  body_html: string | null;
  image_path: string | null;
  alt_text: string | null;
  meta: PostMeta | null;
  featured_order: number | null;
  created_at?: string;
  updated_at?: string;
}

export interface Article {
  id: string;
  slug: string;
  cat: string;
  read: string;
  printable: boolean;
  updated: string;
  pos?: string;
  title: string;
  img: string;
  image_path: string;
  alt: string;
  excerpt: string;
  body: string;
  featured_order: number;
  created_at?: string;
  updated_at?: string;
}

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return client;
}

export function photoUrl(imagePath: string | null | undefined): string {
  if (!imagePath) return "";
  if (/^https?:\/\//i.test(imagePath) || imagePath.startsWith("data:")) {
    return imagePath;
  }
  return `${SUPABASE_URL}/storage/v1/object/public/${SUPABASE_BUCKET}/${imagePath}`;
}

export function normalizeBodyHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html.replace(/href="#article-([a-z0-9-]+)"/gi, 'href="/article/$1"');
}

export function mapRow(r: PostRow): Article {
  const m = r.meta || {};
  return {
    id: r.id,
    slug: r.slug,
    cat: r.category || "Budgeting Basics",
    read: m.read || "6 min read",
    printable: !!m.printable,
    updated: m.updated || "December 2026",
    pos: m.pos,
    title: r.title,
    img: photoUrl(r.image_path),
    image_path: r.image_path || "",
    alt: r.alt_text || r.title,
    excerpt: r.excerpt || "",
    body: normalizeBodyHtml(r.body_html),
    featured_order: r.featured_order ?? 0,
    created_at: r.created_at,
    updated_at: r.updated_at,
  };
}

export const getPosts = cache(async (): Promise<Article[]> => {
  try {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from(SUPABASE_TABLE)
      .select("*")
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      const dbPosts = (data as PostRow[]).map(mapRow);
      const dbSlugs = new Set(dbPosts.map((p) => p.slug));
      const extra = (fallbackData as PostRow[])
        .filter((r) => !dbSlugs.has(r.slug))
        .map(mapRow);
      return [...dbPosts, ...extra].sort(
        (a, b) => a.featured_order - b.featured_order
      );
    }
  } catch {
    // Fall back to bundled data
  }
  return (fallbackData as PostRow[]).map(mapRow);
});

export const getPostBySlug = cache(async (slug: string): Promise<Article | null> => {
  try {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from(SUPABASE_TABLE)
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && data) {
      return mapRow(data as PostRow);
    }
  } catch {
    // Fall back to bundled data
  }
  const found = (fallbackData as PostRow[]).find((r) => r.slug === slug);
  return found ? mapRow(found) : null;
});
