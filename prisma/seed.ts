import { PrismaClient } from "@prisma/client";
import { PrismaNeonHttp } from "@prisma/adapter-neon";
import { neon } from "@neondatabase/serverless";
import crypto from "crypto";

const sql = neon(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL!);
const adapter = new PrismaNeonHttp(sql);
const prisma = new PrismaClient({ adapter } as never);

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = await new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(password, salt, 310000, 32, "sha256", (err, key) => {
      if (err) reject(err);
      else resolve(`${salt}:${key.toString("hex")}`);
    });
  });
  return hash;
}

async function main() {
  console.log("🌱  Seeding database...");

  // ── Admin user ─────────────────────────────────────────────
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@targetagency.com.tr";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "TargetAdmin2026!";
  const adminHash = await hashPassword(adminPassword);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Admin",
      role: "SUPER_ADMIN",
      active: true,
      emailVerified: new Date(),
      password: adminHash,
    },
  });
  console.log(`✓  Admin user: ${admin.email}`);

  // ── Services ───────────────────────────────────────────────
  const services = [
    {
      title: { en: "Digital Marketing", tr: "Dijital Pazarlama", ar: "التسويق الرقمي" },
      slug: "digital-marketing",
      description: {
        en: "Data-driven digital marketing strategies that grow your brand and drive measurable results.",
        tr: "Markanızı büyüten ve ölçülebilir sonuçlar sağlayan veri odaklı dijital pazarlama stratejileri.",
        ar: "استراتيجيات تسويق رقمي مبنية على البيانات تنمي علامتك التجارية وتحقق نتائج قابلة للقياس.",
      },
      excerpt: {
        en: "SEO, SEM, social media, and content marketing under one roof.",
        tr: "SEO, SEM, sosyal medya ve içerik pazarlaması tek çatı altında.",
        ar: "SEO وSEM ووسائل التواصل الاجتماعي وتسويق المحتوى تحت سقف واحد.",
      },
      icon: "TrendingUp",
      order: 1,
      featured: true,
    },
    {
      title: { en: "Web Development", tr: "Web Geliştirme", ar: "تطوير الويب" },
      slug: "web-development",
      description: {
        en: "Modern, fast, and scalable web applications built with the latest technologies.",
        tr: "En yeni teknolojilerle inşa edilmiş modern, hızlı ve ölçeklenebilir web uygulamaları.",
        ar: "تطبيقات ويب حديثة وسريعة وقابلة للتوسع مبنية بأحدث التقنيات.",
      },
      excerpt: {
        en: "Next.js, React, TypeScript — production-ready from day one.",
        tr: "Next.js, React, TypeScript — ilk günden itibaren production-ready.",
        ar: "Next.js وReact وTypeScript — جاهز للإنتاج من اليوم الأول.",
      },
      icon: "Code2",
      order: 2,
      featured: true,
    },
    {
      title: { en: "Brand Identity", tr: "Marka Kimliği", ar: "هوية العلامة التجارية" },
      slug: "brand-identity",
      description: {
        en: "Crafting distinctive brand identities that resonate with your target audience and stand out in the market.",
        tr: "Hedef kitlenizle rezonansa giren ve pazarda öne çıkan özgün marka kimlikleri.",
        ar: "تصميم هويات تجارية مميزة تتردد صداها مع جمهورك المستهدف وتبرز في السوق.",
      },
      excerpt: {
        en: "Logo, typography, color systems, and brand guidelines.",
        tr: "Logo, tipografi, renk sistemleri ve marka kılavuzu.",
        ar: "الشعار والخطوط والألوان وإرشادات العلامة التجارية.",
      },
      icon: "Palette",
      order: 3,
      featured: true,
    },
    {
      title: { en: "SEO & Analytics", tr: "SEO ve Analitik", ar: "تحسين محركات البحث والتحليلات" },
      slug: "seo-analytics",
      description: {
        en: "Comprehensive SEO audits, on-page optimization, link building, and analytics reporting.",
        tr: "Kapsamlı SEO denetimleri, sayfa içi optimizasyon, link building ve analitik raporlama.",
        ar: "تدقيق SEO الشامل وتحسين الصفحة وبناء الروابط وتقارير التحليلات.",
      },
      excerpt: {
        en: "Dominate search results and understand your audience.",
        tr: "Arama sonuçlarına hükmedin ve hedef kitlenizi anlayın.",
        ar: "سيطر على نتائج البحث وافهم جمهورك.",
      },
      icon: "Search",
      order: 4,
      featured: false,
    },
    {
      title: { en: "Social Media Management", tr: "Sosyal Medya Yönetimi", ar: "إدارة وسائل التواصل الاجتماعي" },
      slug: "social-media",
      description: {
        en: "Strategic social media management that builds community, drives engagement, and converts followers into customers.",
        tr: "Topluluk inşa eden, etkileşim yaratan ve takipçileri müşterilere dönüştüren stratejik sosyal medya yönetimi.",
        ar: "إدارة استراتيجية لوسائل التواصل الاجتماعي تبني مجتمعاً وتحرك التفاعل وتحول المتابعين إلى عملاء.",
      },
      excerpt: {
        en: "Content calendars, community management, paid social.",
        tr: "İçerik takvimleri, topluluk yönetimi, ücretli sosyal.",
        ar: "تقويمات المحتوى وإدارة المجتمع والإعلانات المدفوعة.",
      },
      icon: "Share2",
      order: 5,
      featured: false,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: { ...s, active: true },
    });
  }
  console.log(`✓  ${services.length} services`);

  // ── Portfolio projects ──────────────────────────────────────
  const projects = [
    {
      title: { en: "Elevate Fashion Platform", tr: "Elevate Moda Platformu", ar: "منصة Elevate للأزياء" },
      slug: "elevate-fashion-platform",
      excerpt: { en: "A luxury e-commerce experience redefining online fashion retail.", tr: "Çevrimiçi moda perakendeciliğini yeniden tanımlayan lüks bir e-ticaret deneyimi.", ar: "" },
      description: { en: "Full redesign and rebuild of a luxury fashion e-commerce platform, focusing on conversion optimization and premium UX.", tr: "", ar: "" },
      status: "FEATURED" as const,
      featured: true,
      coverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
      tags: ["e-commerce", "fashion", "ui-design", "next.js"],
      client: "Elevate Fashion",
      year: 2025,
      order: 1,
    },
    {
      title: { en: "FinTech Dashboard", tr: "FinTech Gösterge Paneli", ar: "لوحة تحكم FinTech" },
      slug: "fintech-dashboard",
      excerpt: { en: "Real-time analytics dashboard for a leading fintech startup.", tr: "Önde gelen bir fintech girişimi için gerçek zamanlı analitik gösterge paneli.", ar: "" },
      description: { en: "Complex data visualization and real-time analytics for financial portfolio management.", tr: "", ar: "" },
      status: "COMPLETED" as const,
      featured: true,
      coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
      tags: ["fintech", "analytics", "react", "charts"],
      client: "NovaPay",
      year: 2024,
      order: 2,
    },
    {
      title: { en: "HealthTech Mobile App", tr: "Sağlık Teknolojisi Mobil Uygulaması", ar: "تطبيق الصحة المحمول" },
      slug: "healthtech-mobile-app",
      excerpt: { en: "Patient-centered health tracking app with AI-powered insights.", tr: "Yapay zeka destekli içgörülerle hasta odaklı sağlık takip uygulaması.", ar: "" },
      description: { en: "Mobile-first health tracking platform integrating wearable data with AI diagnostics.", tr: "", ar: "" },
      status: "COMPLETED" as const,
      featured: false,
      coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
      tags: ["health", "mobile", "ai", "react-native"],
      client: "MedTrack",
      year: 2024,
      order: 3,
    },
  ];

  const projectRecords: Record<string, string> = {};
  for (const p of projects) {
    const proj = await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, images: [] },
    });
    projectRecords[p.slug] = proj.id;
  }
  console.log(`✓  ${projects.length} portfolio projects`);

  // ── Testimonials ───────────────────────────────────────────
  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Elevate Fashion",
      role: "CMO",
      rating: 5,
      featured: true,
      order: 1,
      content: {
        en: "Target Agency completely transformed our online presence. Revenue up 200% in six months.",
        tr: "Target Agency çevrimiçi varlığımızı tamamen dönüştürdü. Altı ayda gelir %200 arttı.",
        ar: "حوّل Target Agency حضورنا الرقمي بالكامل. ارتفعت الإيرادات بنسبة 200٪ في ستة أشهر.",
      },
    },
    {
      name: "Marcus Chen",
      company: "NovaPay",
      role: "CEO",
      rating: 5,
      featured: true,
      order: 2,
      content: {
        en: "The dashboard they built handles millions of transactions daily without a hiccup. Exceptional engineering.",
        tr: "İnşa ettikleri gösterge paneli günlük milyonlarca işlemi sorunsuz yönetiyor. İstisnai mühendislik.",
        ar: "لوحة التحكم التي بنوها تتعامل مع الملايين من المعاملات يومياً دون أي عقبة. هندسة استثنائية.",
      },
    },
    {
      name: "Ayesha Raza",
      company: "MedTrack",
      role: "Product Director",
      rating: 5,
      featured: true,
      order: 3,
      content: {
        en: "From concept to launch in 3 months. The team understood our complex healthcare requirements perfectly.",
        tr: "Kavramdan lansmanı 3 ayda. Ekip karmaşık sağlık hizmetleri gereksinimlerimizi mükemmel anladı.",
        ar: "من المفهوم إلى الإطلاق في 3 أشهر. فهم الفريق متطلباتنا المعقدة في الرعاية الصحية بشكل مثالي.",
      },
    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.upsert({
      where: { id: t.name.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: { ...t, id: undefined },
    }).catch(async () => {
      // id not matching — just create if not a duplicate
      const existing = await prisma.testimonial.findFirst({ where: { name: t.name } });
      if (!existing) await prisma.testimonial.create({ data: t });
    });
  }
  console.log(`✓  ${testimonials.length} testimonials`);

  // ── FAQs ───────────────────────────────────────────────────
  const faqs = [
    {
      question: { en: "How long does a typical project take?", tr: "Tipik bir proje ne kadar sürer?", ar: "كم من الوقت يستغرق المشروع العادي؟" },
      answer: { en: "Project timelines vary by scope. A website redesign typically takes 4–8 weeks, while a full digital marketing campaign can run 3–6 months.", tr: "Proje süreleri kapsama göre değişir. Bir web sitesi yeniden tasarımı genellikle 4-8 hafta, tam bir dijital pazarlama kampanyası 3-6 ay sürebilir.", ar: "تختلف الجداول الزمنية للمشروع حسب النطاق. يستغرق إعادة تصميم موقع الويب عادةً 4-8 أسابيع، بينما قد تستمر حملة التسويق الرقمي الكاملة 3-6 أشهر." },
      category: "general",
      order: 1,
      active: true,
    },
    {
      question: { en: "Do you work with international clients?", tr: "Uluslararası müşterilerle çalışıyor musunuz?", ar: "هل تعملون مع عملاء دوليين؟" },
      answer: { en: "Yes, we work with clients worldwide. We offer services in English, Turkish, and Arabic and are experienced with cross-timezone collaboration.", tr: "Evet, dünya genelinde müşterilerle çalışıyoruz. İngilizce, Türkçe ve Arapça hizmet sunuyor, zaman dilimi ötesi işbirliğinde deneyimliyiz.", ar: "نعم، نعمل مع عملاء من جميع أنحاء العالم. نقدم خدمات باللغات الإنجليزية والتركية والعربية." },
      category: "general",
      order: 2,
      active: true,
    },
    {
      question: { en: "What is your pricing model?", tr: "Fiyatlandırma modeliniz nedir?", ar: "ما هو نموذج التسعير الخاص بك؟" },
      answer: { en: "We offer project-based, retainer, and hourly pricing depending on the engagement type. Contact us for a custom quote.", tr: "Proje türüne bağlı olarak proje bazlı, aylık anlaşma ve saatlik fiyatlandırma sunuyoruz.", ar: "نقدم تسعيراً قائماً على المشروع والعقد الشهري والساعي بناءً على نوع التعاون." },
      category: "pricing",
      order: 1,
      active: true,
    },
    {
      question: { en: "Can you handle both design and development?", tr: "Hem tasarım hem de geliştirmeyi üstlenebilir misiniz?", ar: "هل يمكنكم التعامل مع التصميم والتطوير معاً؟" },
      answer: { en: "Absolutely. We are a full-service agency with dedicated design and engineering teams who collaborate closely throughout every project.", tr: "Kesinlikle. Her proje boyunca yakın iş birliği içinde çalışan özel tasarım ve mühendislik ekiplerine sahip tam hizmet sunan bir ajansız.", ar: "بالتأكيد. نحن وكالة متكاملة الخدمات مع فرق تصميم وهندسة متخصصة تتعاون بشكل وثيق." },
      category: "services",
      order: 1,
      active: true,
    },
  ];

  for (const faq of faqs) {
    await prisma.fAQ.create({ data: faq }).catch(() => {});
  }
  console.log(`✓  ${faqs.length} FAQs`);

  // ── Settings ───────────────────────────────────────────────
  const settings = [
    { key: "site_name", value: "Target Agency" },
    { key: "site_tagline", value: "Digital Growth Agency" },
    { key: "site_email", value: "info@targetagency.com.tr" },
    { key: "site_phone", value: "+90 212 000 0000" },
    { key: "site_address", value: "Istanbul, Turkey" },
    {
      key: "site_description",
      value: {
        en: "Target Agency — A full-service digital marketing agency specializing in web development, brand identity, SEO, and social media management.",
        tr: "Target Agency — Web geliştirme, marka kimliği, SEO ve sosyal medya yönetimi konusunda uzmanlaşmış tam hizmet dijital pazarlama ajansı.",
        ar: "وكالة Target — وكالة تسويق رقمي متكاملة الخدمات متخصصة في تطوير الويب وهوية العلامة التجارية وتحسين محركات البحث وإدارة وسائل التواصل الاجتماعي.",
      },
    },
    {
      key: "social_links",
      value: {
        twitter: "https://twitter.com/targetagency",
        instagram: "https://instagram.com/targetagency",
        linkedin: "https://linkedin.com/company/targetagency",
      },
    },
    {
      key: "business_hours",
      value: {
        monday: "09:00-18:00",
        tuesday: "09:00-18:00",
        wednesday: "09:00-18:00",
        thursday: "09:00-18:00",
        friday: "09:00-17:00",
        saturday: "Closed",
        sunday: "Closed",
      },
    },
    {
      key: "site_languages",
      value: [
        { code: "en", name: "English", flag: "🇬🇧", active: true, isDefault: true, rtl: false },
        { code: "tr", name: "Turkish", flag: "🇹🇷", active: true, isDefault: false, rtl: false },
        { code: "ar", name: "Arabic", flag: "🇸🇦", active: true, isDefault: false, rtl: true },
      ],
    },
    {
      key: "team_members",
      value: [
        {
          id: "1",
          name: "Alex Rivera",
          role: { en: "CEO & Creative Director", tr: "CEO ve Kreatif Direktör", ar: "الرئيس التنفيذي والمدير الإبداعي" },
          bio: { en: "15+ years building brands that matter.", tr: "Önemli markalar inşa etmenin 15+ yılı.", ar: "أكثر من 15 عاماً في بناء العلامات التجارية." },
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
          linkedin: "",
          twitter: "",
        },
        {
          id: "2",
          name: "Priya Sharma",
          role: { en: "Head of Engineering", tr: "Mühendislik Direktörü", ar: "رئيسة الهندسة" },
          bio: { en: "Full-stack architect obsessed with performance.", tr: "Performansa takıntılı full-stack mimar.", ar: "مهندسة معمارية متكاملة مهووسة بالأداء." },
          image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
          linkedin: "",
          twitter: "",
        },
        {
          id: "3",
          name: "Omar Hassan",
          role: { en: "Digital Marketing Lead", tr: "Dijital Pazarlama Lideri", ar: "قائد التسويق الرقمي" },
          bio: { en: "Data-driven growth marketer with 10+ years of experience.", tr: "10+ yıl deneyimli veri odaklı büyüme pazarlamacısı.", ar: "مسوّق نمو مبني على البيانات مع أكثر من 10 سنوات من الخبرة." },
          image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
          linkedin: "",
          twitter: "",
        },
      ],
    },
    {
      key: "pricing_plans",
      value: [
        {
          id: "1",
          name: { en: "Starter", tr: "Başlangıç", ar: "المبتدئ" },
          price: 1499,
          currency: "USD",
          period: "month",
          featured: false,
          features: ["5 pages website", "Basic SEO", "Monthly report", "Email support"],
          cta: { en: "Get Started", tr: "Başlayın", ar: "ابدأ" },
        },
        {
          id: "2",
          name: { en: "Growth", tr: "Büyüme", ar: "النمو" },
          price: 2999,
          currency: "USD",
          period: "month",
          featured: true,
          features: ["15 pages website", "Full SEO package", "Social media (3 platforms)", "Weekly reports", "Priority support"],
          cta: { en: "Most Popular", tr: "En Popüler", ar: "الأكثر شعبية" },
        },
        {
          id: "3",
          name: { en: "Enterprise", tr: "Kurumsal", ar: "المؤسسي" },
          price: null,
          currency: "USD",
          period: "month",
          featured: false,
          features: ["Unlimited pages", "Custom strategy", "Full-service marketing", "Dedicated account manager", "24/7 support"],
          cta: { en: "Contact Us", tr: "Bize Ulaşın", ar: "اتصل بنا" },
        },
      ],
    },
    {
      key: "career_listings",
      value: [
        {
          id: "1",
          title: { en: "Senior Next.js Developer", tr: "Kıdemli Next.js Geliştirici", ar: "مطور Next.js أول" },
          department: { en: "Engineering", tr: "Mühendislik", ar: "الهندسة" },
          location: "Istanbul / Remote",
          type: "Full-time",
          active: true,
          requirements: ["5+ years React experience", "Next.js App Router expertise", "TypeScript required"],
        },
        {
          id: "2",
          title: { en: "Digital Marketing Manager", tr: "Dijital Pazarlama Müdürü", ar: "مدير التسويق الرقمي" },
          department: { en: "Marketing", tr: "Pazarlama", ar: "التسويق" },
          location: "Istanbul",
          type: "Full-time",
          active: true,
          requirements: ["3+ years in digital marketing", "Google Analytics & Ads certified", "Strong analytical skills"],
        },
      ],
    },
    {
      key: "theme_colors",
      value: {
        background: "#0A0A0A",
        surface: "#171717",
        surfaceElevated: "#1E1E1E",
        sidebar: "#0F0F0F",
        accent: "#D4AF37",
        foreground: "#FFFFFF",
        mutedForeground: "#A1A1AA",
        border: "#2A2A2A",
      },
    },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: { value: s.value as never },
      create: { key: s.key, value: s.value as never },
    });
  }
  console.log(`✓  ${settings.length} settings`);

  console.log("\n✅  Seed complete.");
}

main()
  .catch((e) => {
    console.error("❌  Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
