// Single source of truth for search metadata. Change SITE_URL when a custom
// domain goes live — canonicals, sitemap, robots and llms.txt all follow it.
export const SITE_URL = "https://omegle.health";
export const BRAND = "Omegle";
export const SITE_DESCRIPTION =
  "Omegle is a free random video chat for adults (18+). It runs in the browser and needs no account.";
export const BRAND_NOTE =
  "Omegle is back at omegle.health: a new app from a new team, rebuilt for video chat on any device.";
export const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/JlUsEWViLFaUf15OG1gH2yd00yC3/social-images/social-1784640144933-og-image.webp";

export interface Faq {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  text: string;
}

export const absoluteUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export function canonical(path: string) {
  const url = absoluteUrl(path);
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [{ property: "og:url", content: url }],
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    // Escape "<" so copy can never close the script tag early.
    children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
      /</g,
      "\\u003c",
    ),
  };
}

interface PageHead {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  schema?: Record<string, unknown>[];
  /** Translations of this page, itself included, for hreflang. */
  alternates?: { lang: string; path: string }[];
}

/** Full head() payload for a public page. */
export function pageHead({
  title,
  description,
  path,
  type = "website",
  schema = [],
  alternates = [],
}: PageHead) {
  const c = canonical(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
      ...c.meta,
    ],
    links: [
      ...c.links,
      ...alternates.map((x) => ({
        rel: "alternate",
        hrefLang: x.lang,
        href: absoluteUrl(x.path),
      })),
    ],
    scripts: schema.map(jsonLd),
  };
}

/* ---------------------------- Schema builders ---------------------------- */

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export const siteSchema: Record<string, unknown> = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: BRAND,
      url: absoluteUrl("/"),
      description: BRAND_NOTE,
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: BRAND,
      alternateName: "omegle.health",
      url: absoluteUrl("/"),
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: BRAND,
      url: absoluteUrl("/"),
      description: SITE_DESCRIPTION,
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires a modern browser with camera and microphone access",
      image: OG_IMAGE,
      publisher: { "@id": ORG_ID },
      audience: { "@type": "PeopleAudience", suggestedMinAge: 18 },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};

export const faqSchema = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const howToSchema = (name: string, description: string, steps: Step[]) => ({
  "@type": "HowTo",
  name,
  description,
  step: steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.title,
    text: s.text,
  })),
});

export const breadcrumbSchema = (crumbs: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});
