"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Article } from "@/lib/supabase";

interface HeaderProps {
  articles: Article[];
}

export default function Header({ articles }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleLegacyHash() {
      if (window.location.pathname !== "/") return;
      const h = window.location.hash || "";
      if (!h) return;
      const search = window.location.search;
      if (h === "#about") router.replace(`/about${search}`);
      else if (h === "#privacy") router.replace(`/privacy${search}`);
      else if (h === "#contact") router.replace(`/contact${search}`);
      else if (h === "#admin") router.replace(`/admin${search}`);
      else if (h.startsWith("#article-")) {
        const slug = h.slice(9).replace(/\/+$/, "");
        if (slug && /^[A-Za-z0-9._~-]+$/.test(slug))
          router.replace(`/article/${slug}${search}`);
      }
    }

    handleLegacyHash();
    window.addEventListener("hashchange", handleLegacyHash);
    return () => window.removeEventListener("hashchange", handleLegacyHash);
  }, [router]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlayOpen(true);
        setQuery("");
        setTimeout(() => inputRef.current?.focus(), 40);
      } else if (e.key === "Escape") {
        setOverlayOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const openOverlay = () => {
    setOverlayOpen(true);
    setQuery("");
    setTimeout(() => inputRef.current?.focus(), 40);
  };

  const q = query.trim().toLowerCase();
  const results = articles.filter(
    (a) =>
      !q ||
      `${a.title} ${a.cat} ${a.excerpt}`.toLowerCase().includes(q)
  );

  return (
    <>
      <header className="site">
        <div className="wrap header-in">
          <Link className="brand" href="/" aria-label="Money Moves home">
            <span className="brand-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 19V10M9.5 19V5M15 19v-8M20 19V7"
                  stroke="#DFA32A"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M3 21h18"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>
              <span className="brand-name">
                Money <em>Moves</em>
              </span>
              <br />
              <span className="brand-sub">Budget · Save · Debt-free</span>
            </span>
          </Link>

          <nav className="main" aria-label="Main">
            <Link
              href="/#guides"
              className={pathname === "/" ? "active" : undefined}
            >
              Guides
            </Link>
            <Link href="/#tools">Free Tools</Link>
            <Link
              href="/about"
              className={pathname === "/about" ? "active" : undefined}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={pathname === "/contact" ? "active" : undefined}
            >
              Contact
            </Link>
          </nav>

          <button
            className="kbd-btn"
            type="button"
            onClick={openOverlay}
            aria-label="Quick find a guide"
          >
            ⌘K Quick find
          </button>
        </div>
      </header>

      <div
        className={`overlay${overlayOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Quick find"
        onClick={(e) => {
          if (e.target === e.currentTarget) setOverlayOpen(false);
        }}
      >
        <div className="box">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick find a guide…"
            aria-label="Quick find a guide"
          />
          <div className="results">
            {results.length > 0 ? (
              results.map((a) => (
                <Link
                  key={a.slug}
                  href={`/article/${a.slug}`}
                  onClick={() => setOverlayOpen(false)}
                >
                  <b>{a.title}</b>
                  <small>
                    {a.cat} · {a.read}
                  </small>
                </Link>
              ))
            ) : (
              <div style={{ padding: 12, color: "var(--ink-soft)" }}>
                No guides match. Try “save”, “debt” or “budget”.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
