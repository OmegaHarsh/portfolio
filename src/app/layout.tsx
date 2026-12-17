import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

// Display: an expressive grotesk with width + optical-size axes, used as a graphic element.
const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

// Body: a quiet, highly readable sans.
const sans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"],
});

// The reviewer's handwriting: red-pen margin notes and hand-filled form entries.
const hand = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

// Technical annotations: test IDs, labels, statuses.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = profile.seoTitle;
const description = profile.seoDescription;

export const metadata: Metadata = {
  // Makes every relative URL (canonical, Open Graph image) absolute on the live domain.
  metadataBase: new URL(profile.url),
  title,
  description,
  applicationName: profile.name,
  // The Markdown summary for AI assistants (see src/lib/llms.ts).
  alternates: { canonical: "/", types: { "text/markdown": "/llms.txt" } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  keywords: [
    "Harsh Shahu",
    "Harsh Anil Shahu",
    "Harsh Shahu QA",
    "Harsh Shahu Pune",
    "QA Engineer",
    "AI Testing",
    "LLM Chatbot Testing",
    "Claude Code",
    "Software Tester",
    "Playwright",
    "Automation Testing",
    "Manual Testing",
    "API Testing",
    "Payment Testing",
    "Pune",
  ],
  authors: [{ name: profile.fullName, url: profile.url }],
  creator: profile.fullName,
  category: "portfolio",
  openGraph: {
    title,
    description,
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
    type: "profile",
    firstName: "Harsh",
    lastName: "Shahu",
    username: profile.githubLabel,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e6",
};

// Structured data: tells search engines this page is the profile of one specific person,
// and links that person to the same identity on LinkedIn and GitHub.
const personId = `${profile.url}/#person`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${profile.url}/#profile`,
      url: profile.url,
      name: title,
      description,
      inLanguage: "en-IN",
      mainEntity: { "@id": personId },
      isPartOf: { "@id": `${profile.url}/#website` },
    },
    {
      "@type": "WebSite",
      "@id": `${profile.url}/#website`,
      url: profile.url,
      name: profile.name,
      alternateName: [profile.fullName, `${profile.name} Portfolio`],
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      alternateName: [profile.fullName, profile.githubLabel],
      givenName: "Harsh",
      familyName: "Shahu",
      url: profile.url,
      image: `${profile.url}/opengraph-image`,
      jobTitle: profile.role,
      description,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      worksFor: { "@type": "Organization", name: "Abmiro Solutions" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Mauli Group of Institutions, Shegaon" },
      knowsAbout: [
        "Software testing",
        "Quality assurance",
        "AI-assisted testing",
        "LLM chatbot testing",
        "Claude Code",
        "Playwright",
        "Test automation",
        "API testing",
        "Payment security testing",
      ],
      knowsLanguage: ["English", "Hindi", "Marathi"],
      sameAs: [profile.linkedin, profile.github],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
