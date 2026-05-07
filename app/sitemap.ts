import type { MetadataRoute } from "next";
import { cityList } from "@/data/cities";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://where-to-travel.co.za";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, priority: 1 },
    { url: `${base}/about`, lastModified: now, priority: 0.6 },
    { url: `${base}/partner-hub`, lastModified: now, priority: 0.6 },
    { url: `${base}/itinerary`, lastModified: now, priority: 0.8 },
    ...cityList.map((c) => ({
      url: `${base}/${c.slug}`,
      lastModified: now,
      priority: 0.9,
    })),
  ];
}
