import type { MetadataRoute } from "next";

const baseUrl = "https://www.voryncapital.com";

const paths = [
  "",
  "/about",
  "/products",
  "/advisory",
  "/asset-management",
  "/governance",
  "/careers",
  "/news",
  "/faqs",
  "/contact",
  "/credits",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));
}