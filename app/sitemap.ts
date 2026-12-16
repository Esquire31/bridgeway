import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/navigation";
import { STANDARDS, standardSlug } from "@/content/standards";

// Legal pages are left out: they are not pages anyone searches for.
const PAGES = ["", "/services", "/standards", "/company", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...STANDARDS.map((s) => `/standards/${standardSlug(s.id)}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
