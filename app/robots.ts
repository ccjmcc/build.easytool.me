import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return { rules: [{ userAgent: "*", allow: "/", disallow: ["/__debug"] }], sitemap: "https://build.easytool.me/sitemap.xml", host: "https://build.easytool.me" }; }
