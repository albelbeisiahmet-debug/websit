import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE_URL, SITE_PHONE, SITE_EMAIL } from "@/lib/constants";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { BookingPageSection } from "@/components/sections/booking-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Book a Free Strategy Session",
    description:
      "Book a free strategy session, marketing audit, or proposal walkthrough with the Target Agency team. 30–60 minutes with a senior strategist.",
    locale,
    path: "/book-meeting",
    keywords: [
      "book digital marketing consultation",
      "free strategy session Istanbul",
      "marketing audit",
      "agency consultation Turkey",
    ],
  });
}

export default async function BookMeetingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Free Strategy Session with Target Agency",
    description:
      "30–60 minute one-on-one session with a senior digital strategist. No pitch, no pressure — honest advice on growing your business.",
    url: `${SITE_URL}/${locale}/book-meeting`,
    organizer: { "@id": `${SITE_URL}/#organization` },
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/${locale}/book-meeting`,
      description: "Free 30–60 minute strategy session",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE,
      email: SITE_EMAIL,
      contactType: "customer service",
    },
  };

  return (
    <>
      <JsonLd
        schema={[
          eventSchema,
          breadcrumbSchema([{ name: "Home", href: "" }, { name: "Book a Meeting" }], locale),
        ]}
      />
      <PageHeader
        eyebrow="Free Consultation"
        title="Book your strategy"
        titleAccent="session"
        description="30–60 minutes with a senior strategist. No pitch, no pressure — just honest advice on how to grow your business."
        center
      />
      <BookingPageSection locale={locale as Locale} />
    </>
  );
}
