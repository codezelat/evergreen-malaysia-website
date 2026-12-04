import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/company";
import { newsArticles } from "@/lib/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const navigationUpdated = new Date("2026-12-04");
  const siteUpdated = new Date("2026-07-29");
  const pages: MetadataRoute.Sitemap = [
    {
      url: `${siteOrigin}/`,
      lastModified: navigationUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteOrigin}/about-us`,
      lastModified: navigationUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteOrigin}/products`,
      lastModified: navigationUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteOrigin}/our-industries`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteOrigin}/news-csr`,
      lastModified: siteUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteOrigin}/contact-us`,
      lastModified: navigationUpdated,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteOrigin}/privacy-policy`,
      lastModified: navigationUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteOrigin}/terms-of-use`,
      lastModified: navigationUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteOrigin}/cookie-policy`,
      lastModified: navigationUpdated,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteOrigin}/accessibility`,
      lastModified: navigationUpdated,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  return [
    ...pages,
    ...newsArticles.map((article) => ({
      url: `${siteOrigin}/news-csr/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
