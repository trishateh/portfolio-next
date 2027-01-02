import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_URL, sharing, socials } from "@/lib/site";
import JsonLd from "./components/site/JsonLd";
import styles from "./components/site/site.module.css";
import { themeScript } from "./components/site/theme-script";
import "./globals.css";

// Self-hosted: `next/font/google` in Next 14.1 crashes on some of the font URLs
// Google serves. Licence in fonts/HostGrotesk-OFL.txt.
const hostGrotesk = localFont({
  src: "./fonts/HostGrotesk-latin.woff2",
  variable: "--font-host-grotesk",
  weight: "300 800",
  display: "swap",
});

const title = "Trisha Teh, senior full-stack engineer";
const description =
  "Senior full-stack engineer with 5+ years building trading, lending and payments products, on-chain and off.";

const images = [
  {
    url: "/images/og/home.jpg",
    width: 1200,
    height: 630,
    alt: "I used to be a doctor. Now I build software. A red pulse turns into a price chart.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: "Trisha Teh", url: SITE_URL }],
  creator: "Trisha Teh",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    type: "website",
    images,
    ...sharing.openGraph,
  },
  twitter: { title, description, images, ...sharing.twitter },
  manifest: "/manifest.json",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Trisha Teh",
      jobTitle: "Senior Full-Stack Engineer",
      description:
        "Senior full-stack engineer with 5+ years of experience. Builds trading and lending products, from React front ends to Go services and smart contracts.",
      url: SITE_URL,
      sameAs: Object.values(socials),
      knowsAbout: [
        "DeFi",
        "Smart contracts",
        "Solidity",
        "Solana",
        "Ethereum",
        "React",
        "Next.js",
        "React Native",
        "TypeScript",
        "Go",
        "Node.js",
      ],
      knowsLanguage: ["en", "zh", "ms"],
      alumniOf: { "@type": "CollegeOrUniversity", name: "International Medical University" },
      worksFor: { "@type": "Organization", name: "Yei Finance" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Trisha Teh",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script adds attributes to <html> before React starts.
    <html lang="en" className={hostGrotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className={styles.skip}>
          Skip to content
        </a>
        <JsonLd data={jsonLd} />
        {children}
      </body>
    </html>
  );
}
