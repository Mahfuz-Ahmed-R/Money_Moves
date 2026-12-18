import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "About Money Moves",
  description:
    "Personal finance written for under-30s: first job, first apartment, student debt and gig income. Real numbers, free printables, no jargon.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <section className="block" id="about">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h1>About Money Moves</h1>
            <p>
              Personal finance written for one reader: under 30, first job or
              still studying, first apartment, maybe a student loan or a
              buy-now-pay-later balance — and paid weekly or every two weeks,
              not once a month.
            </p>
          </div>
        </div>

        <div className="about-cols">
          <div>
            <h3>What you’ll find here</h3>
            <ul>
              <li>
                <b>Budgeting basics</b> — 50/30/20, biweekly budgets, cash
                envelopes, loud budgeting, zero-based budgets for beginners.
              </li>
              <li>
                <b>Saving challenges</b> — 52-week, no-spend month, save $1,000
                fast, save $10,000 in a year.
              </li>
              <li>
                <b>Debt payoff</b> — snowball vs avalanche with worked examples
                and trackers.
              </li>
              <li>
                <b>First apartment money</b> — the real upfront costs, not
                just the rent.
              </li>
              <li>
                <b>Side hustles</b> — realistic pay and hours, no startup-cost
                fantasies.
              </li>
            </ul>
          </div>
          <div>
            <h3>How this site works</h3>
            <p>
              Every guide carries a worked example with real numbers and a free
              printable, because a tracker beats an essay. Posts are planned
              around what people actually search on Pinterest — “how to save
              money fast”, “52 week money challenge”, “sinking funds categories”
              — and published ahead of the January budgeting spike, when saving
              searches surge.
            </p>
            <p>
              Beginner investing education comes later in the plan, and it will
              stay education only: no stock picks, no “guaranteed returns”, ever.
            </p>
            <p>
              Questions about a guide, or a correction to one?{" "}
              <Link href="/contact">Send us a message</Link> — and you can read{" "}
              <Link href="/privacy">how we handle your privacy</Link>.
            </p>
          </div>
        </div>

        <div className="about-cols" style={{ marginTop: 26 }}>
          <div>
            <h3>About the author</h3>
            <p>
              Money Moves is written by <b>Mahfuz Ahmed</b>, who writes about
              budgeting and saving for under-30s from personal experience —
              first job, first apartment, first time a budget had to actually
              work. He is not a financial adviser, and nothing on this site is
              personal financial advice.
            </p>
          </div>
          <div>
            <h3>Editorial policy</h3>
            <p>
              Every number on this site is checked against its primary source
              before it is published, and the source is named on the page.
              Content here is educational, not personal financial advice. If a
              link ever earns the site a commission, that is disclosed next to
              the link.
            </p>
          </div>
        </div>

        <div className="disclaimer">
          <b>Important:</b> Money Moves is educational content, not financial
          advice. We are not financial advisers, and nothing here is a
          recommendation to buy, sell or sign up for any financial product.
          Numbers in the tools are estimates based on the figures you enter. If
          your debt or money situation feels out of control, talk to a free,
          qualified debt advice service in your country.
        </div>
      </div>
    </section>
  );
}
