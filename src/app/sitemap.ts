import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { roles } from "@/lib/careers";

const baseUrl = "https://www.voryncapital.com";

/**
 * Bump this when the site content meaningfully changes.
 *
 * Deliberately a fixed date, not `new Date()`. A sitemap whose `lastmod` is the
 * moment of the request claims every page changed on every crawl; Google treats
 * that as an untrustworthy signal and ignores `lastmod` for the whole site.
 */
const LAST_MODIFIED = new Date("2026-09-14");

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const pages: Entry[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/advisory", changeFrequency: "monthly", priority: 0.8 },
  { path: "/asset-management", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faqs", changeFrequency: "monthly", priority: 0.7 },
  { path: "/governance", changeFrequency: "yearly", priority: 0.5 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.5 },
  { path: "/news", changeFrequency: "weekly", priority: 0.5 },
  { path: "/credits", changeFrequency: "yearly", priority: 0.2 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = pages.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));

  // Product detail pages were missing entirely - these are the highest-intent
  // landing pages on the site, so they belong in the sitemap.
  const productPages = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const careerPages = roles.map((role) => ({
    url: `${baseUrl}/careers/${role.slug}`,
    lastModified: new Date("2026-12-19"),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...productPages, ...careerPages];
}
