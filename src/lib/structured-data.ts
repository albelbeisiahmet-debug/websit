import { SITE_URL, SITE_NAME, SITE_EMAIL, SITE_PHONE, SOCIAL_LINKS } from "@/lib/constants";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SchemaOrg = Record<string, any>;

const PUBLISHER = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo-mark.svg`,
    width: 200,
    height: 60,
  },
};

// ─── Core ────────────────────────────────────────────────────────────────────

export function organizationSchema(): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "Target Dijital Ajans",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo-mark.svg`,
      width: 200,
      height: 60,
    },
    image: `${SITE_URL}/api/og?title=${encodeURIComponent(SITE_NAME)}`,
    description:
      "Premium digital marketing agency specializing in web development, branding, AI solutions, SEO, and growth strategies. Based in Istanbul, serving Turkey, Middle East and globally.",
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Istanbul",
      addressRegion: "Istanbul",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.0082,
      longitude: 28.9784,
    },
    areaServed: [
      { "@type": "Country", name: "Turkey" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Kuwait" },
    ],
    sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.tiktok],
    foundingDate: "2023",
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 10, maxValue: 50 },
    knowsAbout: [
      "Digital Marketing",
      "Web Development",
      "Brand Identity",
      "Search Engine Optimization",
      "Social Media Marketing",
      "AI Solutions",
      "Content Marketing",
      "Google Ads",
      "Meta Ads",
      "TikTok Ads",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Agency Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Identity" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO & Growth" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Management" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Solutions" } },
      ],
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_PHONE,
        contactType: "customer service",
        email: SITE_EMAIL,
        availableLanguage: ["English", "Turkish", "Arabic"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE_EMAIL,
        url: `${SITE_URL}/en/contact`,
      },
    ],
  };
}

export function websiteSchema(locale = "en"): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/${locale}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function localBusinessSchema(): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    url: SITE_URL,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    image: `${SITE_URL}/api/og?title=${encodeURIComponent(SITE_NAME)}&description=${encodeURIComponent("Premium digital marketing agency in Istanbul")}`,
    description:
      "Premium digital marketing agency in Istanbul. Web development, branding, SEO, social media, and AI-powered marketing solutions.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Istanbul",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.0082,
      longitude: 28.9784,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
    currenciesAccepted: "USD, EUR, TRY",
    sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.tiktok],
  };
}

// ─── Content ─────────────────────────────────────────────────────────────────

export function blogPostingSchema(opts: {
  title: string;
  excerpt: string;
  slug: string;
  author: string;
  date: string;
  tags: string[];
  locale: string;
  image?: string;
}): SchemaOrg {
  const { title, excerpt, slug, author, date, tags, locale, image } = opts;
  const imageUrl = image ?? `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&category=Blog`;
  const url = `${SITE_URL}/${locale}/blog/${slug}`;
  const dateIso = new Date(date).toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description: excerpt,
    url,
    datePublished: dateIso,
    dateModified: dateIso,
    inLanguage: locale,
    keywords: tags.join(", "),
    author: {
      "@type": "Person",
      name: author,
      url: `${SITE_URL}/${locale}/about`,
    },
    publisher: PUBLISHER,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_URL}/${locale}/blog#blog`,
      name: `${SITE_NAME} Blog`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    articleSection: tags[0] ?? "Digital Marketing",
    wordCount: 1200,
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  slug: string;
  locale: string;
}): SchemaOrg {
  const { name, description, slug, locale } = opts;
  const url = `${SITE_URL}/${locale}/services/${slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    provider: { "@id": `${SITE_URL}/#organization` },
    serviceType: name,
    areaServed: [
      { "@type": "Country", name: "Turkey" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/${locale}/contact`,
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        description: "Custom pricing based on project scope. Contact us for a quote.",
      },
    },
  };
}

export function portfolioItemSchema(opts: {
  title: string;
  description: string;
  slug: string;
  service: string;
  year: string;
  locale: string;
}): SchemaOrg {
  const { title, description, slug, service, year, locale } = opts;
  const url = `${SITE_URL}/${locale}/portfolio/${slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: title,
    description,
    url,
    dateCreated: year,
    creator: { "@id": `${SITE_URL}/#organization` },
    genre: service,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function caseStudySchema(opts: {
  title: string;
  summary: string;
  slug: string;
  client: string;
  industry: string;
  year: string;
  locale: string;
  image?: string;
}): SchemaOrg {
  const { title, summary, slug, client, industry, year, locale, image } = opts;
  const imageUrl = image ?? `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&category=${encodeURIComponent(industry)}`;
  const url = `${SITE_URL}/${locale}/case-studies/${slug}`;
  const dateIso = new Date(`${year}-01-01`).toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description: summary,
    url,
    datePublished: dateIso,
    dateModified: dateIso,
    about: { "@type": "Organization", name: client, industry },
    author: PUBLISHER,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: industry,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: { name: string; href?: string }[],
  locale: string
): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: `${SITE_URL}/${locale}${item.href}` } : {}),
    })),
  };
}

export function contactPageSchema(locale: string): SchemaOrg {
  const url = `${SITE_URL}/${locale}/contact`;
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#contactpage`,
    name: "Contact Target Agency",
    description: "Get in touch with Target Agency for digital marketing and web development services.",
    url,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
}

export function servicesListSchema(
  services: { name: string; slug: string; description: string }[],
  locale: string
): SchemaOrg {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Target Agency Services",
    description: "Full suite of digital marketing and technology services",
    url: `${SITE_URL}/${locale}/services`,
    itemListElement: services.map((svc, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: svc.name,
      url: `${SITE_URL}/${locale}/services/${svc.slug}`,
      description: svc.description,
    })),
  };
}
