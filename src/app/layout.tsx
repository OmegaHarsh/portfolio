import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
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

// Technical annotations: test IDs, labels, statuses.
const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = `${profile.name} · ${profile.role}`;

export const metadata: Metadata = {
  title,
  description: profile.summary,
  keywords: [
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
  authors: [{ name: profile.fullName }],
  openGraph: {
    title,
    description: profile.tagline,
    type: "profile",
  },
  twitter: { card: "summary", title, description: profile.tagline },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e6",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
