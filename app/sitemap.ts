import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.medmoods.com";
  return ["", "/features", "/about", "/download", "/faq", "/contact", "/privacy", "/terms", "/community-guidelines"].map(path => ({ url: base + path }));
}
