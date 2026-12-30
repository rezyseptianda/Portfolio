import type { Metadata } from "next";
import type { PortfolioData } from "@/types/portfolio";

/**
 * Build complete Next.js App Router metadata from centralized portfolio data.
 */
export function buildPortfolioMetadata(data: PortfolioData): Metadata {
  const { site, profile } = data;
  const canonicalUrl = site.domain.replace(/\/+$/, "");

  return {
    metadataBase: new URL(canonicalUrl),
    title: {
      default: site.title,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    keywords: site.keywords,
    authors: [{ name: profile.fullName, url: canonicalUrl }],
    creator: profile.fullName,
    publisher: profile.fullName,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: canonicalUrl,
      siteName: site.name,
      title: site.title,
      description: site.description,
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: site.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
      images: [site.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg",
      apple: "/icon.svg",
    },
  };
}

/**
 * Build schema.org JSON-LD Person structured data for search visibility.
 */
export function buildPersonJsonLd(data: PortfolioData) {
  const canonicalUrl = data.site.domain.replace(/\/+$/, "");
  const skills = data.about.skillGroups.flatMap((group) => group.items);
  const sameAs = data.profile.socialLinks.map((link) => link.href);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.fullName,
    alternateName: data.profile.shortName,
    url: canonicalUrl,
    image: `${canonicalUrl}${data.site.ogImage}`,
    jobTitle: data.profile.role,
    description: data.site.description,
    email: `mailto:${data.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
    },
    knowsAbout: Array.from(new Set(skills)),
    sameAs,
  };
}
