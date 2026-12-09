import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { fetchPageSEO, fetchSiteBootstrap } from "@/lib/api";
import SiteShell from "@/components/SiteShell";
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const [{ settings }, homeSeo] = await Promise.all([
    fetchSiteBootstrap(),
    fetchPageSEO("home"),
  ]);

  const metaTitle =
    homeSeo.meta_title ||
    settings.meta_title ||
    `${settings.legal_name} | Web Development, Branding & Software Company in Nepal`;

  const metaDescription =
    homeSeo.meta_description ||
    settings.meta_description ||
    settings.sub_headline;

  const rawKeywords = homeSeo.meta_keywords || settings.meta_keywords;
  const keywords = rawKeywords
    ? rawKeywords.split(",").map((k) => k.trim()).filter(Boolean)
    : ["Tarpa Infotech", "Web Development Nepal", "Next.js", "React", "Django"];

  const faviconUrl = settings.favicon_url || settings.logo_url || "/tarpa-logo.jpg";
  const ogImageUrl = homeSeo.og_image_url || settings.og_image_url || faviconUrl;

  return {
    title: {
      default: metaTitle,
      template: `%s | ${settings.legal_name}`,
    },
    description: metaDescription,
    keywords,
    icons: {
      icon: [{ url: faviconUrl }],
      shortcut: [{ url: faviconUrl }],
      apple: [{ url: faviconUrl }],
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: settings.legal_name,
      title: metaTitle,
      description: metaDescription,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: settings.legal_name }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bootstrapData = await fetchSiteBootstrap();

  return (
    <html lang="en" data-theme="dark" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">
        <SiteShell data={bootstrapData}>{children}</SiteShell>
      </body>
    </html>
  );
}