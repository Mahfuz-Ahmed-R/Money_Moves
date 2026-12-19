import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { getPosts, photoUrl, SITE_URL } from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollHelpers from "@/components/ScrollHelpers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const HERO_OG_IMAGE = photoUrl("savings-jar.webp");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Money Moves — Budgeting, Saving Challenges & Debt Payoff for Under-30s",
  description:
    "Money Moves — simple budgeting, saving challenges and debt payoff guides for under-30s. Worked numbers, free printables, no jargon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title:
      "Money Moves — Budgeting, Saving Challenges & Debt Payoff for Under-30s",
    description:
      "Money Moves — simple budgeting, saving challenges and debt payoff guides for under-30s. Worked numbers, free printables, no jargon.",
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Money Moves",
    locale: "en_US",
    images: [
      {
        url: HERO_OG_IMAGE,
        alt: "A glass savings jar filling with coins beside a paper savings tracker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Money Moves — Budgeting, Saving Challenges & Debt Payoff for Under-30s",
    description:
      "Money Moves — simple budgeting, saving challenges and debt payoff guides for under-30s. Worked numbers, free printables, no jargon.",
    images: [HERO_OG_IMAGE],
  },
  icons: {
    icon: "data:,",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const articles = await getPosts();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(window.location.pathname!=='/')return;var h=window.location.hash||'';if(h.indexOf('#article-')!==0)return;var slug=h.slice(9).replace(/\/+$/,'');if(!slug||!/^[A-Za-z0-9._~-]+$/.test(slug))return;window.location.replace('/article/'+slug+window.location.search);}catch(e){}})();",
          }}
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CLNVV2B9JV"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-CLNVV2B9JV');`}
        </Script>
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3076310103347341"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />

        <ScrollHelpers />
        <Header articles={articles} />
        <main id="top">{children}</main>
        <Footer />
              <Analytics />
      </body>
    </html>
  );
}
