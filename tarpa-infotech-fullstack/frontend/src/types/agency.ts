export interface SiteSettings {
  company_name: string;
  legal_name: string;
  tagline: string;
  sub_headline: string;
  logo_url: string | null;
  favicon_url?: string | null;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  og_image_url?: string | null;
  location: string;
  phone: string;
  email: string;
  usd_to_npr_rate: string;
  linkedin_url: string;
  instagram_url: string;
  facebook_url: string;
  github_url: string;
}

export interface PageSEOData {
  page_key?: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  og_image_url?: string | null;
}

export interface MetricItem {
  id: number;
  value: string;
  prefix: string;
  suffix: string;
  decimals: number;
  label: string;
  sublabel: string;
}

export interface GrowthStepItem {
  id: number;
  step_number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  number: string;
  category: "engineering" | "design" | "growth";
  category_label: string;
  title: string;
  tagline: string;
  base_price_usd: number;
  timeline: string;
  deliverables: string[];
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
}

export interface PortfolioProjectItem {
  id: number;
  slug: string;
  title: string;
  category: "ecommerce" | "travel" | "web" | "branding";
  category_label: string;
  year: string;
  client: string;
  metrics: string;
  summary: string;
  tech_stack: string[];
  accent_color: string;
  cover_image_url: string | null;
  live_url: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  rating: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface BootstrapPayload {
  settings: SiteSettings;
  metrics: MetricItem[];
  journey: GrowthStepItem[];
  services: ServiceItem[];
  projects: PortfolioProjectItem[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];
}

export interface BlogPostItem {
  id: number;
  slug: string;
  title: string;
  category: "engineering" | "design" | "seo" | "agency";
  category_label: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  author_name: string;
  author_role: string;
  read_time_minutes: number;
  is_featured: boolean;
  published_at: string;
  updated_at: string;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  og_image_url?: string | null;
}