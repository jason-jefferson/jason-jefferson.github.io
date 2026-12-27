import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s · ${PROFILE.name}`,
  },
  description:
    "Frontend Engineer with 8.5+ years building scalable, accessible web applications across React, Angular, TypeScript, Next.js, and Gatsby. Greater Philadelphia / Remote.",
  metadataBase: new URL(PROFILE.siteUrl),
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "8.5+ years of frontend engineering across React, Angular, TypeScript, Next.js, WCAG accessibility, Lighthouse performance, and technical SEO.",
    url: PROFILE.siteUrl,
    siteName: PROFILE.name,
    type: "website",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.siteUrl,
  email: `mailto:${PROFILE.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Norristown",
    addressRegion: "PA",
    addressCountry: "US",
  },
  sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl],
  knowsAbout: [
    "React",
    "Angular",
    "TypeScript",
    "Next.js",
    "Gatsby",
    "Tailwind CSS",
    "WCAG Accessibility",
    "Technical SEO",
    "Shopify Liquid",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="concourse-ground flex min-h-screen flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
