import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { contactPageSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { ContactPageSection } from "@/components/sections/contact-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Contact Us — Let's Build Something",
    description:
      "Get in touch with Target Agency. Tell us about your project and we'll reply within 24 hours with honest, expert advice. No spam, ever.",
    locale,
    path: "/contact",
    keywords: [
      "contact Target Agency",
      "hire digital marketing agency",
      "get a quote Istanbul",
      "digital agency consultation",
      "web development inquiry",
    ],
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        schema={[
          contactPageSchema(locale),
          breadcrumbSchema([{ name: "Home", href: "" }, { name: "Contact" }], locale),
        ]}
      />
      <PageHeader
        eyebrow="Contact Us"
        title="Start a conversation"
        description="Tell us what you're building. We'll tell you honestly whether and how we can help."
      />
      <ContactPageSection locale={locale as Locale} />
    </>
  );
}
