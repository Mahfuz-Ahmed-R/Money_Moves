import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Privacy Policy | Money Moves",
  description:
    "How Money Moves handles visit data, cookies, Google AdSense, affiliate links, and contact messages.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <section className="block" id="privacy">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h1>Privacy Policy</h1>
            <p>Last updated: December 3, 2026</p>
          </div>
        </div>

        <div className="page-text">
          <p>
            This page explains what information Money Moves collects when you
            visit, and how it is used. We keep it short and in plain words.
          </p>

          <h3>What we collect</h3>
          <ul>
            <li>
              <b>Visit data.</b> Like most websites, we receive standard
              technical information: your browser type, device, the pages you
              view, and roughly where in the world you are visiting from
              (country level).
            </li>
            <li>
              <b>Cookies.</b> This site and its advertising partners use cookies
              to remember simple preferences and to show and measure ads.
            </li>
            <li>
              <b>Messages you send us.</b> If you use the contact form, we
              receive the name, email address, and message you type, so we can
              reply. Nothing else about you is collected through the form.
            </li>
            <li>
              <b>Tools on this site.</b> The free calculators and builders
              (50/30/20, 52-week challenge, snowball vs avalanche) run entirely
              in your browser. The numbers you type are never sent to us or
              stored anywhere.
            </li>
          </ul>

          <h3>Advertising — Google AdSense</h3>
          <p>
            Money Moves is free to read, and it is supported by display
            advertising. This site shows ads served by <b>Google AdSense</b>.
            Google and its partners may use cookies — including the Google
            advertising cookie — to show ads based on your visits to this and
            other websites. That is how the site earns money: advertisers pay to
            show ads here, and the site earns a share of that.
          </p>
          <p>
            You can turn off personalised advertising in your{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>
            , and learn more about how Google uses data at{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              policies.google.com
            </a>
            . You can also opt out of third-party vendor cookies at{" "}
            <a
              href="https://optout.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>{" "}
            (US) or{" "}
            <a
              href="https://www.youronlinechoices.eu"
              target="_blank"
              rel="noopener noreferrer"
            >
              youronlinechoices.eu
            </a>{" "}
            (EU).
          </p>

          <h3>Affiliate links</h3>
          <p>
            Some links on this site are affiliate links. If you sign up through
            one, the site may earn a commission at no extra cost to you. Only
            products available in the US/UK are ever promoted, and affiliate
            links are disclosed where they appear.
          </p>

          <h3>What we do not do</h3>
          <ul>
            <li>We do not sell your personal information.</li>
            <li>
              We do not ask for passwords, payment details, or ID on this site.
            </li>
            <li>
              We do not knowingly collect information from children under 13.
            </li>
          </ul>

          <h3>Your choices</h3>
          <p>
            You can block or delete cookies in your browser settings at any time
            — the guides and tools will still work. If you contacted us and
            want your message deleted, write to us through the{" "}
            <Link href="/contact">contact page</Link> and we will remove it.
          </p>

          <h3>Changes</h3>
          <p>
            If this policy changes, the new version will be posted on this page
            with a new date at the top.
          </p>
        </div>
      </div>
    </section>
  );
}
