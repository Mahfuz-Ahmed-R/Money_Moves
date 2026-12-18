"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES, type Article } from "@/lib/supabase";

const PER_PAGE = 12;

interface GuideExplorerProps {
  articles: Article[];
}

export default function GuideExplorer({ articles }: GuideExplorerProps) {
  const [rawQuery, setRawQuery] = useState("");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(rawQuery);
      setPage(1);
    }, 200);
    return () => clearTimeout(t);
  }, [rawQuery]);

  const q = query.trim().toLowerCase();
  const filtered = articles.filter((a) => {
    if (cat !== "All" && a.cat !== cat) return false;
    if (!q) return true;
    return `${a.title} ${a.excerpt} ${a.cat}`.toLowerCase().includes(q);
  });

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, pages);
  const start = (safePage - 1) * PER_PAGE;
  const slice = filtered.slice(start, start + PER_PAGE);

  const scrollToGuides = () => {
    const el = document.getElementById("guides");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    scrollToGuides();
  };

  return (
    <section className="block" id="guides">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>The guides</h2>
            <p>
              {articles.length} guides — practical budgeting, saving challenges,
              debt payoff, first apartment checklists and side hustles. Search,
              filter by topic, and open any guide for the full steps, the worked
              example and the printable checklist.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="searchbox">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="m20 20-3.5-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <input
              id="searchInput"
              type="search"
              value={rawQuery}
              onChange={(e) => setRawQuery(e.target.value)}
              placeholder="Search guides — try “debt”, “challenge”, “apartment”…"
              aria-label="Search guides"
            />
          </div>
        </div>

        <div className="chips" role="group" aria-label="Filter guides by topic">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${cat === c ? " on" : ""}`}
              onClick={() => {
                setCat(c);
                setPage(1);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {slice.length > 0 ? (
          <div className="grid">
            {slice.map((a, idx) => (
              <Link
                key={a.slug}
                className="card"
                href={`/article/${a.slug}`}
                style={{ animationDelay: `${60 * idx}ms` }}
              >
                <span className="ph">
                  <Image
                    src={a.img}
                    alt={a.alt || a.title}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 380px"
                    style={a.pos ? { objectPosition: a.pos } : undefined}
                  />
                </span>
                <span className="bd">
                  <span className="cat">{a.cat}</span>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <span className="meta">
                    <span>{a.read}</span>
                    {a.printable && (
                      <span className="badge-free">Free printable</span>
                    )}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty">
            No guides match that search. Try a shorter word — “save”, “budget”
            or “debt”.
          </div>
        )}

        {pages > 1 && (
          <nav className="pager" aria-label="Guide pages">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => handlePageChange(safePage - 1)}
            >
              ← Previous
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={n === safePage ? "on" : undefined}
                onClick={() => handlePageChange(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= pages}
              onClick={() => handlePageChange(safePage + 1)}
            >
              Next →
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
