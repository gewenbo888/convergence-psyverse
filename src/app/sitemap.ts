import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://convergence.psyverse.fun";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/atlas`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/environments`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/crossdomain`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/timeline`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
