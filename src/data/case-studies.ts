export const caseStudies = [
  {
    slug: "lumina-fashion-ecommerce",
    client: "Lumina Fashion",
    industry: "E-Commerce",
    title: "How We Tripled Lumina's Revenue in 10 Weeks",
    summary:
      "A complete digital transformation — new brand identity, redesigned Shopify storefront, and mobile-first customer journey — delivered a 340% revenue increase and cut cart abandonment by 62%.",
    metrics: [
      { label: "Revenue Increase", value: "+340%" },
      { label: "Conversion Rate", value: "6.8%" },
      { label: "Cart Abandonment", value: "-62%" },
    ],
    services: ["Web Development", "Branding", "UX Design"],
    gradient: "from-rose-900/40 via-pink-900/20",
    featured: true,
    year: "2025",
  },
  {
    slug: "techvault-saas-growth",
    client: "TechVault SaaS",
    industry: "Technology",
    title: "From Ugly MVP to 50,000 Users: TechVault's Redesign Story",
    summary:
      "Eight weeks, a complete product redesign, and a design system built to scale. TechVault went from losing users to closing a $4.2M Series A, all driven by the new user experience.",
    metrics: [
      { label: "Active Users", value: "50,000" },
      { label: "Trial to Paid", value: "+180%" },
      { label: "Series A", value: "$4.2M" },
    ],
    services: ["Product Design", "Web Development", "Design System"],
    gradient: "from-blue-900/40 via-indigo-900/20",
    featured: true,
    year: "2025",
  },
  {
    slug: "alshamal-properties-launch",
    client: "AlShamal Properties",
    industry: "Real Estate",
    title: "Launching a Luxury Property Brand in the GCC from Scratch",
    summary:
      "With no existing digital presence, AlShamal needed to generate qualified property leads fast. Our demand generation engine delivered 12× lead volume at 68% lower cost per lead.",
    metrics: [
      { label: "Lead Volume", value: "12× increase" },
      { label: "Cost Per Lead", value: "-68%" },
      { label: "Units Sold", value: "38 in 6 months" },
    ],
    services: ["Digital Marketing", "Google Ads", "Meta Ads"],
    gradient: "from-amber-900/40 via-yellow-900/20",
    featured: false,
    year: "2025",
  },
  {
    slug: "mindedge-seo-turnaround",
    client: "MindEdge EdTech",
    industry: "Education",
    title: "2,000 to 45,000 Monthly Visitors: MindEdge's SEO Transformation",
    summary:
      "In 8 months, a comprehensive technical SEO strategy and content program grew MindEdge's organic traffic by 2,150%, generating a consistent pipeline of enrolled students.",
    metrics: [
      { label: "Monthly Visitors", value: "+2,150%" },
      { label: "Keyword Rankings", value: "Top 3 for 140+" },
      { label: "Enrollment", value: "+65%" },
    ],
    services: ["Technical SEO", "Content Strategy", "Analytics"],
    gradient: "from-violet-900/40 via-purple-900/20",
    featured: false,
    year: "2024",
  },
];

export type CaseStudy = (typeof caseStudies)[number];
