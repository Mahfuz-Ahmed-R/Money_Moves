import Link from "next/link";
import SocialShare from "@/components/SocialShare";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="cols">
          <div>
            <h4>Money Moves</h4>
            <ul>
              <li>
                <Link href="/#guides">All guides</Link>
              </li>
              <li>
                <Link href="/#tools">Free tools</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Start here</h4>
            <ul>
              <li>
                <Link href="/article/503020-budget">The 50/30/20 budget</Link>
              </li>
              <li>
                <Link href="/article/save-1000-fast">
                  Save $1,000 in 30 days
                </Link>
              </li>
              <li>
                <Link href="/article/snowball-vs-avalanche">
                  Snowball vs avalanche
                </Link>
              </li>
              <li>
                <Link href="/article/first-apartment-budget">
                  First apartment costs
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Editorial standards</h4>
            <ul>
              <li>
                <Link href="/about">About the author</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link href="/contact">Send a correction</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="fineprint">
          <span>
            <b>Affiliate disclosure:</b> some links on Money Moves may be
            affiliate links. If you sign up through one, the site may earn a
            commission at no extra cost to you. Only US/UK-available products
            are promoted, and ads are labelled “Advertisement”.
          </span>
          <span>
            © 2026 Money Moves. Educational content only — not financial advice.
          </span>
          <SocialShare compact label="Share with friends" />
        </div>
      </div>
    </footer>
  );
}
