import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/angles", "/book", "/privacy", "/terms"].map((p) => ({ url: `https://rkv-consulting.com${p}` }));
}
