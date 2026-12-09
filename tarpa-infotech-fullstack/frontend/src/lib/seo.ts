import type { Metadata } from "next";
import { fetchPageSEO, fetchSiteBootstrap } from "./api";

export async function buildPageMetadata(
  pageKey: string,
  overrides?: {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string | null;
  }
): Promise<Metadata> {
  const [{ settings }, pageSeo] = await Promise.all([
    fetchSiteBootstrap(),
    fetchPageSEO(pageKey),
  ]);

  const title =
    overrides?.title ||
    pageSeo.meta_title ||
    settings.meta_title ||
    `${settings.legal_name} — ${settings.tagline}`;

  const description =
    overrides?.description ||
    pageSeo.meta_description ||
    settings.meta_description ||
    settings.sub_headline;

  const rawKeywords =
    overrides?.keywords ||
    pageSeo.meta_keywords ||
    settings.meta_keywords ||
    "Tarpa Infotech, Tarpa Infotech Pvt. Ltd., Web Development Nepal, Next.js, React, Django";

  const keywords = rawKeywords
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const favicon = settings.favicon_url || settings.logo_url || "/tarpa-logo.jpg";
  const ogImage =
    overrides?.image || pageSeo.og_image_url || settings.og_image_url || favicon;

  return {
    title,
    description,
    keywords,
    icons: {
      icon: [{ url: favicon }],
      shortcut: [{ url: favicon }],
      apple: [{ url: favicon }],
    },
    openGraph: {
      type: "website",
      siteName: settings.legal_name,
      title,
      description,
      images: ogImage ? [{ url: ogImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}