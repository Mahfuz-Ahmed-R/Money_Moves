import Link from "next/link";
import { getPosts } from "@/lib/supabase";
import { buildWebsiteLd } from "@/lib/ld";
import AdSlot from "@/components/AdSlot";
import GuideExplorer from "@/components/GuideExplorer";
import FreeTools from "@/components/FreeTools";
import { CountUp, HeroSlideshow, type SlideItem } from "@/components/MotionPrimitives";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await getPosts();
  const ld = buildWebsiteLd();

  const slides: SlideItem[] = [
    {
      src: "/hero.jpg",
      alt: "Money Moves budgeting desk with planner and calculator",
      caption: "First-Paycheck Budget & Ledger",
    },
    ...articles
      .filter((a) => Boolean(a.img))
      .slice(0, 3)
      .map((a) => ({
        src: a.img,
        alt: a.alt || a.title,
        caption: a.title,
        href: `/article/${a.slug}`,
      })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker fade-up" style={{ animationDelay: "0.05s" }}>
              PERSONAL FINANCE LEDGER · WORKED EXAMPLES
            </p>
            <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>
              Small money moves, <span className="hl">big change</span> — built
              for your first-paycheck years.
            </h1>
            <p className="lede fade-up" style={{ animationDelay: "0.2s" }}>
              Budgeting, saving challenges, and debt payoff for under-30s:
              first jobs, first apartments, student loans, and gig income.
              Worked math on an example{" "}
              <strong className="mono">
                <CountUp target={2400} prefix="$" />
              </strong>{" "}
              take-home — never a fantasy salary.
            </p>
            <ul className="hero-points fade-up" style={{ animationDelay: "0.28s" }}>
              <li>
                <span className="tick">
                  <svg viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6.5 4.8 9 10 3"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Worked examples on an example paycheck — $2,400/mo take-home
              </li>
              <li>
                <span className="tick">
                  <svg viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6.5 4.8 9 10 3"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                A free printable tracker or checklist in every guide
              </li>
              <li>
                <span className="tick">
                  <svg viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6.5 4.8 9 10 3"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                Interactive tools: 50/30/20 split, 52-week builder, snowball vs avalanche
              </li>
            </ul>
            <div className="hero-cta fade-up" style={{ animationDelay: "0.35s" }}>
              <a className="btn btn-green" href="#guides">
                Browse {articles.length} guides ↓
              </a>
              <a className="btn btn-ghost" href="#tools">
                Open free tools
              </a>
            </div>
            <dl className="hero-metrics fade-up" style={{ animationDelay: "0.42s" }}>
              <div>
                <dt>RULE SPLIT</dt>
                <dd>
                  <CountUp target={50} />/<CountUp target={30} />/<CountUp target={20} />
                </dd>
              </div>
              <div>
                <dt>SAVINGS SPRINT</dt>
                <dd>
                  <CountUp target={52} suffix=" wks" />
                </dd>
              </div>
              <div>
                <dt>GUIDES LIVE</dt>
                <dd>
                  <CountUp target={articles.length} suffix="+" />
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <HeroSlideshow slides={slides} />
            <p className="hero-note">
              New here? Start with the{" "}
              <Link href="/article/503020-budget">50/30/20 budget</Link>, then
              pick one saving challenge.
            </p>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            {articles.map((a) => a.title.toUpperCase()).join("  ·  ")}  ·  
          </span>
          <span>
            {articles.map((a) => a.title.toUpperCase()).join("  ·  ")}  ·  
          </span>
        </div>
      </div>

      <AdSlot />
      <GuideExplorer articles={articles} />
      <FreeTools />

      <section className="wrap">
        <div className="band">
          <div className="band-head">
            <p className="hero-kicker">MONEY SYSTEM</p>
            <h2>Three steps on every paycheck</h2>
          </div>
          <div className="steps3">
            <div className="step3">
              <span className="n">01</span>
              <b>Map your real take-home</b>
              <p>
                Split rent, groceries, and bills on an example $2,400–$3,500
                paycheck using our 50/30/20 calculator.
              </p>
            </div>
            <div className="step3">
              <span className="n">02</span>
              <b>Run one 30-day or 52-week sprint</b>
              <p>
                Build an emergency buffer fast with printable trackers that make
                progress visible every Friday.
              </p>
            </div>
            <div className="step3">
              <span className="n">03</span>
              <b>Pick snowball or avalanche</b>
              <p>
                Compare exact payoff months and interest saved before sending an
                extra dollar to debt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AdSlot />
    </>
  );
}
