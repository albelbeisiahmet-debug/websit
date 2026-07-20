export const blogPosts = [
  {
    slug: "digital-marketing-trends-2026",
    category: "Strategy",
    title: "10 Digital Marketing Trends Reshaping Business in 2026",
    excerpt:
      "AI-generated content, hyper-personalized ad targeting, and the death of the third-party cookie are changing everything. Here's what your strategy needs to adapt.",
    author: "Ahmet Yılmaz",
    readTime: 8,
    date: "Jan 12, 2026",
    gradient: "from-amber-500/10 to-violet-500/10",
    tags: ["AI", "Strategy", "Trends"],
    featured: true,
  },
  {
    slug: "why-your-website-kills-conversions",
    category: "Web Development",
    title: "Why Your Website Is Killing Your Conversions (And How to Fix It)",
    excerpt:
      "A beautiful website that doesn't convert is an expensive hobby. We analyzed 50 underperforming sites and found the same 6 problems every time.",
    author: "Zeynep Kara",
    readTime: 6,
    date: "Jan 8, 2026",
    gradient: "from-blue-500/10 to-cyan-500/10",
    tags: ["CRO", "Web Design", "UX"],
    featured: true,
  },
  {
    slug: "ai-powered-marketing-guide-2026",
    category: "AI & Technology",
    title: "The Complete Guide to AI-Powered Marketing in 2026",
    excerpt:
      "From automated campaign optimization to AI-generated video ads — this is the toolkit every marketing team needs. We break down what actually works vs. the hype.",
    author: "Mert Çelik",
    readTime: 12,
    date: "Dec 28, 2025",
    gradient: "from-emerald-500/10 to-teal-500/10",
    tags: ["AI", "Tools", "Automation"],
    featured: false,
  },
  {
    slug: "middle-east-digital-market-guide",
    category: "Regional Insights",
    title: "Turkish Brands in the Middle East: A Digital Strategy Blueprint",
    excerpt:
      "The GCC is one of the world's fastest-growing digital markets. Here's the complete strategic guide for Turkish businesses looking to expand across the region.",
    author: "Fatima Al-Sayed",
    readTime: 10,
    date: "Dec 20, 2025",
    gradient: "from-rose-500/10 to-orange-500/10",
    tags: ["GCC", "Turkey", "Expansion"],
    featured: false,
  },
  {
    slug: "seo-for-ecommerce-2026",
    category: "SEO",
    title: "E-Commerce SEO in 2026: The Playbook for Product Pages That Rank",
    excerpt:
      "Google's product listing experience has changed dramatically. Schema markup, page experience signals, and AI-generated review summaries are reshaping how products get discovered.",
    author: "Ahmet Yılmaz",
    readTime: 9,
    date: "Dec 14, 2025",
    gradient: "from-lime-500/10 to-green-500/10",
    tags: ["SEO", "E-Commerce", "Technical"],
    featured: false,
  },
  {
    slug: "social-media-algorithms-2026",
    category: "Social Media",
    title: "Every Major Social Media Algorithm Explained (2026 Update)",
    excerpt:
      "Instagram, TikTok, LinkedIn — every platform's algorithm has changed. What worked in 2024 is actively penalized in 2026. Here's the up-to-date playbook.",
    author: "Zeynep Kara",
    readTime: 7,
    date: "Dec 5, 2025",
    gradient: "from-pink-500/10 to-purple-500/10",
    tags: ["Social Media", "Algorithm", "Strategy"],
    featured: false,
  },
];

export type BlogPost = (typeof blogPosts)[number];
