import type { MetadataRoute } from "next";
import { calculators } from "../lib/calculators";
import { categoryGuides } from "../lib/categories";

const base = "https://build.easytool.me";
const contentUpdate = "2026-08-16";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, lastModified: contentUpdate },
    { url: `${base}/calculators`, lastModified: contentUpdate },
    ...categoryGuides.map((guide) => ({ url: `${base}/categories/${guide.slug}`, lastModified: contentUpdate })),
    ...calculators.map((calculator) => ({ url: `${base}/calculators/${calculator.slug}`, lastModified: contentUpdate })),
    { url: `${base}/about`, lastModified: contentUpdate },
    { url: `${base}/methodology`, lastModified: contentUpdate },
    { url: `${base}/privacy`, lastModified: "2026-08-02" },
    { url: `${base}/terms`, lastModified: "2026-07-31" },
    { url: `${base}/contact`, lastModified: "2026-07-31" },
  ];
}
