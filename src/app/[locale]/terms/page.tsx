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
    title: "Terms of Service",
    description: "Terms governing the use of Target Agency services and this website. Written clearly, not to trap you.",
    locale,
    path: "/terms",
    noIndex: false,
  });
}

const sections = [
  {
    title: "Acceptance of Terms",
    body: `By accessing our website or engaging our services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services. These terms apply to all visitors, clients, and others who access or use our services.`,
  },
  {
    title: "Services",
    body: `Target Agency provides digital marketing, web development, branding, SEO, social media management, content creation, photography, video production, and related services as agreed in individual Statements of Work (SOW) or service agreements. The specific scope, deliverables, timeline, and pricing for each engagement are defined in the SOW signed by both parties.`,
  },
  {
    title: "Intellectual Property",
    body: `Upon receipt of full payment, all deliverables created specifically for your project — including designs, copy, and code — become your property. Target Agency retains the right to display completed work in its portfolio unless otherwise agreed in writing. Third-party assets (stock photography, licensed fonts, stock music) remain subject to their respective licenses.`,
  },
  {
    title: "Payments and Refunds",
    body: `Payment terms are specified in each SOW. For project work, a non-refundable kickoff payment is required to begin work. For retainer services, fees are billed monthly in advance. Invoices are due within 14 days of issue. Late payments may result in work pausing until the outstanding balance is settled. Refunds for completed work are not provided.`,
  },
  {
    title: "Client Responsibilities",
    body: `You agree to provide accurate information, timely feedback, and necessary materials (brand assets, credentials, content) required for us to deliver the services. Delays caused by failure to provide required information may affect timelines and pricing. You represent that any materials you provide do not infringe third-party intellectual property rights.`,
  },
  {
    title: "Revisions and Scope Changes",
    body: `Each service includes a defined number of revision rounds as stated in the SOW. Additional revisions, scope additions, or significant changes to agreed direction may be subject to additional fees. We will notify you before proceeding with any out-of-scope work.`,
  },
  {
    title: "Confidentiality",
    body: `Both parties agree to keep confidential any proprietary or sensitive information shared in the course of the engagement. This includes business strategies, pricing, unreleased products, and client lists. This obligation survives the termination of any agreement.`,
  },
  {
    title: "Termination",
    body: `Either party may terminate a retainer agreement with 30 days' written notice. Project agreements may be terminated for material breach by either party, provided written notice is given and the breach is not cured within 14 days. Upon termination, you are responsible for fees for work completed up to the termination date.`,
  },
  {
    title: "Limitation of Liability",
    body: `Target Agency's liability in connection with any service is limited to the fees paid for that service in the three months prior to the claim. We are not liable for indirect, incidental, consequential, or punitive damages. We do not guarantee specific results such as search rankings, follower counts, revenue targets, or advertising ROI, as these depend on many factors outside our control.`,
  },
  {
    title: "Governing Law",
    body: `These terms are governed by the laws of the Republic of Turkey. Any disputes arising from these terms or from our services shall be resolved through binding arbitration in Istanbul, Turkey, unless both parties agree otherwise in writing.`,
  },
  {
    title: "Changes to These Terms",
    body: `We reserve the right to update these terms at any time. For active clients, material changes will be communicated by email. Continued use of our services after changes constitutes acceptance of the updated terms.`,
  },
  {
    title: "Contact",
    body: `Questions about these Terms of Service:\n\nTarget Agency\nEmail: info@targetagency.com.tr\nPhone: +90 530 398 79 93`,
  },
];

export default async function TermsPage({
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
          <h1 className="text-display mb-4">Terms of Service</h1>
          <p className="text-muted-foreground text-sm">Last updated: January 2026</p>
          <div className="mt-6 p-4 rounded-xl bg-gold/5 border border-gold/15 text-sm text-muted-foreground">
            These terms define the relationship between you and Target Agency. We've written them to be readable — not to trap you, but to protect both parties.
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
