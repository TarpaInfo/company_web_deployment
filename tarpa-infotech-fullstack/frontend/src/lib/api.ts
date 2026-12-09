import {
  BlogPostItem,
  BootstrapPayload,
  PageSEOData,
  PortfolioProjectItem,
  ServiceItem,
} from "@/types/agency";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export const FALLBACK_DATA: BootstrapPayload = {
  settings: {
    company_name: "Tarpa Infotech",
    legal_name: "Tarpa Infotech Pvt. Ltd.",
    tagline: "Inspiring vision into reality.",
    sub_headline:
      "Tarpa Infotech Pvt. Ltd. transforms ambitious ideas into high-converting Next.js websites, distinctive brand systems, and scalable Django applications.",
    logo_url: null,
    favicon_url: null,
    meta_title: "Tarpa Infotech Pvt. Ltd. — Web Development, Branding & Software Company in Nepal",
    meta_description:
      "Tarpa Infotech Pvt. Ltd. builds high-converting Next.js web platforms, brand identities, and Django software systems in Kathmandu, Nepal.",
    meta_keywords:
      "Tarpa Infotech, Web Development Nepal, Software Company Kathmandu, Next.js, React, Django",
    og_image_url: null,
    location: "Kageshwori Manohara, Kathmandu, Nepal",
    phone: "+977 980 0000000",
    email: "hello@tarpainfotech.com",
    usd_to_npr_rate: "135.00",
    linkedin_url: "https://linkedin.com",
    instagram_url: "https://instagram.com",
    facebook_url: "https://facebook.com",
    github_url: "https://github.com",
  },
  metrics: [
    { id: 1, value: "50", prefix: "$", suffix: "M+", decimals: 0, label: "Client Revenue Generated", sublabel: "Measurable commercial impact across global deployments" },
    { id: 2, value: "3", prefix: "", suffix: "x", decimals: 0, label: "Faster Launch Velocity", sublabel: "Next.js + Django modular stack & senior execution" },
    { id: 3, value: "120", prefix: "", suffix: "+", decimals: 0, label: "Projects Shipped Worldwide", sublabel: "Across Nepal, USA, Europe, Australia & Middle East" },
    { id: 4, value: "4.9", prefix: "", suffix: " / 5 ★", decimals: 1, label: "Verified Client Rating", sublabel: "Long-term retention & 94% referral partnerships" },
  ],
  journey: [
    { id: 1, step_number: "01", title: "Build Customer Trust", summary: "First impressions happen in 50ms.", detail: "Authoritative brand identities and ultra-clean interfaces that position you as the category leader." },
    { id: 2, step_number: "02", title: "Help People Find You", summary: "Dominate high-intent search.", detail: "Semantic Next.js SSR architecture, Core Web Vitals optimization, and targeted SEO growth." },
    { id: 3, step_number: "03", title: "Turn Visitors Into Enquiries", summary: "Frictionless UX engineered for action.", detail: "Persuasive hierarchy and interactive touchpoints that convert browsers into qualified leads." },
    { id: 4, step_number: "04", title: "Turn Enquiries Into Customers", summary: "Reliability that closes deals.", detail: "Sub-second load times and intuitive Django-powered workflows eliminate buyer hesitation." },
    { id: 5, step_number: "05", title: "Business Growth", summary: "Compounding digital equity.", detail: "Scalable APIs, analytics telemetry, and continuous CRO as your revenue multiplies." },
  ],
  services: [
    {
      id: 1,
      slug: "web-development",
      number: "01",
      category: "engineering",
      category_label: "Engineering",
      title: "Web Development",
      tagline: "Custom Next.js, React & Django platforms built for sub-second speed.",
      base_price_usd: 1800,
      timeline: "3–5 Weeks",
      deliverables: ["Next.js & React Frontend", "Django REST API & Admin CMS", "Payment Gateway Integration", "GSAP Motion Choreography", "99+ Lighthouse Score"],
    },
    {
      id: 2,
      slug: "brand-identity",
      number: "02",
      category: "design",
      category_label: "Design & Brand",
      title: "Brand Identity",
      tagline: "Distinctive visual systems that command authority and build lasting equity.",
      base_price_usd: 1200,
      timeline: "2–3 Weeks",
      deliverables: ["Brand Positioning Strategy", "Logo & Mark Systems", "Typography & Color Tokens", "Packaging & Collateral", "Brand Guidelines Book"],
    },
    {
      id: 3,
      slug: "ui-ux-engineering",
      number: "03",
      category: "design",
      category_label: "Design & Brand",
      title: "UI/UX Engineering",
      tagline: "Intuitive product interfaces, wireframes, and scalable Figma design systems.",
      base_price_usd: 1400,
      timeline: "2–4 Weeks",
      deliverables: ["User Journey Audits", "Interactive Figma Prototypes", "Multi-Brand Token Systems", "SaaS & Mobile App UX", "Usability Testing"],
    },
    {
      id: 4,
      slug: "digital-marketing",
      number: "04",
      category: "growth",
      category_label: "Growth & SEO",
      title: "Digital Marketing",
      tagline: "Data-backed acquisition funnels engineered to turn attention into pipeline.",
      base_price_usd: 900,
      timeline: "Ongoing / Monthly",
      deliverables: ["Meta & Google Search Ads", "Conversion Rate Optimization", "GA4 Server-Side Tracking", "Social Growth Strategy", "B2B Lead Funnels"],
    },
    {
      id: 5,
      slug: "seo-optimization",
      number: "05",
      category: "growth",
      category_label: "Growth & SEO",
      title: "SEO Optimization",
      tagline: "Technical search dominance and structured authority that compounds organically.",
      base_price_usd: 800,
      timeline: "4–8 Weeks",
      deliverables: ["Technical Crawl & Vitals Audit", "JSON-LD Structured Schema", "Keyword Cluster Architecture", "On-Page Semantic Tuning", "Authority Backlinks"],
    },
    {
      id: 6,
      slug: "cloud-hosting",
      number: "06",
      category: "engineering",
      category_label: "Engineering",
      title: "Domain & Cloud Hosting",
      tagline: "Enterprise AWS/Cloudflare edge infrastructure with 99.9% uptime.",
      base_price_usd: 450,
      timeline: "48 Hours Setup",
      deliverables: ["Cloudflare Edge CDN & WAF", "Docker & CI/CD Pipelines", "SSL & Daily Backups", "Domain & Email Setup", "24/7 Uptime Monitoring"],
    },
  ],
  projects: [
    {
      id: 1,
      slug: "himalayan-peak-roasters",
      title: "Himalayan Peak Roasters",
      category: "ecommerce",
      category_label: "E-Commerce",
      year: "2026",
      client: "Himalayan Peak Agro Pvt. Ltd.",
      metrics: "+185% Online Orders",
      summary: "Direct-to-consumer specialty coffee store built with Next.js & Django REST, featuring subscription billing and edge-cached checkout.",
      tech_stack: ["Next.js", "React", "Django", "GSAP"],
      accent_color: "#FF4D1C",
      cover_image_url: null,
      live_url: "",
    },
    {
      id: 2,
      slug: "everest-alpine-aviation",
      title: "Everest Alpine Aviation",
      category: "travel",
      category_label: "Travel & Trek",
      year: "2026",
      client: "Everest Alpine Heli Services",
      metrics: "3.4x Booking Inquiries",
      summary: "Real-time charter booking platform featuring live altitude weather widgets, 3D route previews, and instant concierge quotes.",
      tech_stack: ["Next.js", "TypeScript", "Django", "Mapbox GL"],
      accent_color: "#38BDF8",
      cover_image_url: null,
      live_url: "",
    },
  ],
  testimonials: [
    {
      id: 1,
      quote: "Tarpa Infotech completely transformed our digital presence. Their Next.js & Django engineering speed elevated our conversion rate within the first month.",
      author: "Aarav Shrestha",
      role: "Managing Director, Everest Alpine Aviation",
      rating: "5.0",
    },
    {
      id: 2,
      quote: "Working with Tarpa felt like having an in-house Silicon Valley product team right here in Kathmandu. Every transition was crafted to perfection.",
      author: "Srijana Gurung",
      role: "Founder, Himalayan Peak Roasters",
      rating: "5.0",
    },
  ],
  faqs: [
    {
      id: 1,
      question: "How fast can Tarpa Infotech ship a new website?",
      answer: "Most custom Next.js + Django websites launch in 3 to 5 weeks depending on scope, motion complexity, and content readiness.",
    },
    {
      id: 2,
      question: "Can we update logos, projects, and prices dynamically?",
      answer: "Yes! Log into your Django Admin dashboard (/admin) to upload your logo, edit service prices, publish case studies, and view incoming quote requests.",
    },
  ],
};

export async function fetchSiteBootstrap(): Promise<BootstrapPayload> {
  try {
    const res = await fetch(`${API_BASE}/bootstrap/`, {
      next: { tags: ["bootstrap"], revalidate: 30 },
    });
    if (!res.ok) throw new Error("Failed to fetch bootstrap data");
    return await res.json();
  } catch {
    return FALLBACK_DATA;
  }
}

export async function fetchPageSEO(pageKey: string): Promise<PageSEOData> {
  try {
    const res = await fetch(`${API_BASE}/seo/${pageKey}/`, {
      next: { tags: ["seo", `seo-${pageKey}`], revalidate: 60 },
    });
    if (!res.ok) return {};
    return await res.json();
  } catch {
    return {};
  }
}

export async function fetchProjectBySlug(slug: string): Promise<PortfolioProjectItem | null> {
  try {
    const res = await fetch(`${API_BASE}/projects/${slug}/`, {
      next: { tags: ["projects", `project-${slug}`], revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return FALLBACK_DATA.projects.find((p) => p.slug === slug) || null;
  }
}

export async function fetchServiceBySlug(slug: string): Promise<ServiceItem | null> {
  try {
    const res = await fetch(`${API_BASE}/services/${slug}/`, {
      next: { tags: ["services", `service-${slug}`], revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return FALLBACK_DATA.services.find((s) => s.slug === slug) || null;
  }
}

export async function submitQuoteRequest(payload: {
  full_name: string;
  email: string;
  company_name: string;
  selected_services: string[];
  currency: "USD" | "NPR";
  estimated_total: number;
  notes?: string;
}) {
  const res = await fetch(`${API_BASE}/quotes/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Could not submit quote request");
  }
  return res.json();
}

export const FALLBACK_BLOG_POSTS: BlogPostItem[] = [
  {
    id: 1,
    slug: "nextjs-15-django-5-architecture-guide",
    title: "Why We Pair Next.js 15 & Django 5 for High-Converting Platforms",
    category: "engineering",
    category_label: "Engineering & Architecture",
    excerpt:
      "How combining Next.js Server-Side Rendering with Django REST Framework delivers sub-second Core Web Vitals and an intuitive CMS.",
    content: `## Speed Meets Structured Content\n\nModern businesses need both instant frontend performance and a battle-tested admin backend. At Tarpa Infotech, pairing **Next.js 15** with **Django 5** gives our clients the best of both worlds.\n\n### Key Architectural Advantages\n- **Sub-Second First Contentful Paint:** Next.js streams pre-rendered HTML from the edge while revalidating Django API updates automatically.\n- **Enterprise Security & Admin CMS:** Django's ORM, authentication, and customizable admin panels let non-technical teams update pages, SEO metadata, and media in seconds.\n- **Clean API Contracts:** Django REST Framework exposes typed JSON endpoints consumed across web and mobile apps.`,
    cover_image_url: null,
    author_name: "Tarpa Engineering Team",
    author_role: "Kathmandu Studio",
    read_time_minutes: 6,
    is_featured: true,
    published_at: "2026-12-01T10:00:00Z",
    updated_at: "2026-12-01T10:00:00Z",
  },
  {
    id: 2,
    slug: "technical-seo-checklist-nepal-businesses",
    title: "The 2026 Technical SEO Checklist for Growing Brands in Nepal",
    category: "seo",
    category_label: "SEO & Growth Strategy",
    excerpt:
      "From structured JSON-LD schema to Core Web Vitals and dynamic per-page metadata, here is how we engineer search dominance.",
    content: `## Beyond Basic Keywords\n\nRanking competitively in Kathmandu and international markets requires technical precision built directly into your codebase.\n\n### What Actually Moves the Needle\n- **Dynamic Per-Page Metadata:** Every service, case study, and article needs a unique title, description, and OpenGraph preview.\n- **Zero Layout Shift & Fast LCP:** Optimizing font loading, image formats, and GSAP animations keeps Lighthouse performance scores above 95.\n- **Topical Authority Hubs:** Publishing deep, practical engineering and growth guides builds compounding organic traffic.`,
    cover_image_url: null,
    author_name: "Tarpa Growth Lab",
    author_role: "Search & Strategy",
    read_time_minutes: 5,
    is_featured: false,
    published_at: "2026-11-24T10:00:00Z",
    updated_at: "2026-11-24T10:00:00Z",
  },
];

export async function fetchBlogPosts(): Promise<BlogPostItem[]> {
  try {
    const res = await fetch(`${API_BASE}/blog/`, {
      next: { tags: ["blog"], revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch blog posts");
    const data = await res.json();
    // Handles both plain list and DRF paginated { results: [...] }
    const posts = Array.isArray(data) ? data : data.results || [];
    return posts.length > 0 ? posts : FALLBACK_BLOG_POSTS;
  } catch {
    return FALLBACK_BLOG_POSTS;
  }
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPostItem | null> {
  try {
    const res = await fetch(`${API_BASE}/blog/${slug}/`, {
      next: { tags: ["blog", `blog-${slug}`], revalidate: 60 },
    });
    if (!res.ok) {
      return FALLBACK_BLOG_POSTS.find((p) => p.slug === slug) || null;
    }
    return await res.json();
  } catch {
    return FALLBACK_BLOG_POSTS.find((p) => p.slug === slug) || null;
  }
}