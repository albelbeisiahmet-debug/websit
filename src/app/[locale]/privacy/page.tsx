import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: "Privacy Policy",
    description: "How Target Agency collects, uses, and protects your personal data. Plain language, no legalese.",
    locale,
    path: "/privacy",
    noIndex: false,
  });
}

const sections = [
  {
    title: "Information We Collect",
    body: `We collect information you provide directly — such as your name, email address, phone number, and company name — when you fill out a contact form, book a meeting, or subscribe to our newsletter. We also automatically collect certain usage data when you visit our website, including your IP address, browser type, pages visited, and time spent on the site, through standard server logs and analytics tools (Google Analytics 4).`,
  },
  {
    title: "How We Use Your Information",
    body: `We use the information we collect to: respond to your inquiries and fulfill our service agreements; send you project updates and reports relevant to active engagements; send marketing communications if you have opted in; improve our website and service offerings; and comply with legal obligations. We do not sell, rent, or trade your personal data to third parties for their own marketing purposes.`,
  },
  {
    title: "Cookies and Tracking",
    body: `Our website uses cookies to maintain session state, remember your preferences, and gather analytics data. We use Google Analytics to understand how visitors interact with our site. You may decline non-essential cookies via our cookie banner. You can also configure your browser to block all cookies, though this may affect certain functionality.`,
  },
  {
    title: "Data Storage and Security",
    body: `Your data is stored on servers located in the European Economic Area (EEA) and the United Arab Emirates. We use industry-standard encryption (TLS 1.2+) to protect data in transit. Access to personal data is restricted to authorized personnel who need it to perform their job functions. We retain your data for as long as necessary to fulfill the purposes outlined in this policy, or as required by law.`,
  },
  {
    title: "Your Rights",
    body: `Depending on your jurisdiction, you may have the right to: access the personal data we hold about you; request correction of inaccurate data; request deletion of your data; object to or restrict certain processing activities; and data portability. To exercise any of these rights, contact us at info@targetagency.com.tr. We will respond within 30 days.`,
  },
  {
    title: "Third-Party Services",
    body: `We use the following third-party services that may process your data: Google Analytics (website analytics), Google Workspace (email and document storage), and HubSpot or equivalent CRM (client relationship management). Each of these providers maintains their own privacy policy and data processing agreements with us.`,
  },
  {
    title: "Children's Privacy",
    body: `Our services are not directed at children under the age of 16. We do not knowingly collect personal data from children. If you believe we have inadvertently collected data from a child, please contact us immediately and we will delete it.`,
  },
  {
    title: "Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. When we do, we will update the "Last Updated" date below and, for material changes, notify you by email if you are an existing client. We encourage you to review this page periodically.`,
  },
  {
    title: "Contact Us",
    body: `For any privacy-related questions, requests, or complaints, please contact:\n\nTarget Agency\nEmail: info@targetagency.com.tr\nPhone: +90 530 398 79 93\nAddress: Istanbul, Turkey`,
  },
];

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="section-y">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 pt-16">
          <div className="flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Legal</span>
          </div>
          <h1 className="text-display mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground text-sm">Last updated: January 2026</p>
          <div className="mt-6 p-4 rounded-xl bg-gold/5 border border-gold/15 text-sm text-muted-foreground">
            This policy explains how Target Agency ("we," "us," or "our") handles your personal information. We believe in transparency — no legalese designed to obscure what we actually do.
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {sections.map((section, i) => (
            <div key={section.title} className="pb-10 border-b border-white/6 last:border-0">
              <h2 className="font-display font-bold text-xl mb-4 flex items-start gap-3">
                <span className="text-gold/40 text-sm font-mono mt-1 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
