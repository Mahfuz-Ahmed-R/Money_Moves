import Link from "next/link";
import { getPosts } from "@/lib/supabase";
import { buildWebsiteLd } from "@/lib/ld";
import AdSlot from "@/components/AdSlot";
import GuideExplorer from "@/components/GuideExplorer";
import FreeTools from "@/components/FreeTools";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await getPosts();
  const ld = buildWebsiteLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Small money moves, <span className="hl">big change</span> — built
              for your first-paycheck years.
            </h1>
            <p className="lede">
              Budgeting, saving challenges and debt payoff for under-30s: first
              jobs, first apartments, student debt and gig income. Every guide
              uses real numbers and comes with a free printable — no jargon, no
              “skip the coffee” lectures.
            </p>
            <ul className="hero-points">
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
                Worked examples on a real paycheck — $2,400 take-home, not a
                fantasy salary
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
                A free tracker or checklist in every guide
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
                Free tools below: 50/30/20 calculator, 52-week builder, snowball
                vs avalanche
              </li>
            </ul>
            <div className="hero-cta">
              <a className="btn btn-green" href="#guides">
                Start with the guides
              </a>
              <a className="btn btn-ghost" href="#tools">
                Try the free tools
              </a>
            </div>
          </div>

          <div>
            <div className="hero-img">
              <img
                src="/hero.jpg"
                alt="Money Moves budgeting desk with planner and calculator"
              />
            </div>
            <p className="hero-note">
              New here? Start with the{" "}
              <Link href="/article/503020-budget">50/30/20 budget</Link>, then
              pick one saving challenge.
            </p>
          </div>
        </div>
      </section>

      <AdSlot />
      <GuideExplorer articles={articles} />
      <FreeTools />
      <AdSlot />
    </>
  );
}
