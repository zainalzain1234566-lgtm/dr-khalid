import type { MetadataRoute } from "next";
import { DOCTOR_PAGES } from "@/lib/doctors";
import { SERVICE_PAGES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/en`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/book`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/cases`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/reviews`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/certificates`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/en/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...SERVICE_PAGES.flatMap((s) => [
      { url: `${SITE_URL}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 },
      { url: `${SITE_URL}/en/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 },
    ]),
    ...DOCTOR_PAGES.flatMap((d) => [
      { url: `${SITE_URL}/doctors/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.8 },
      { url: `${SITE_URL}/en/doctors/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.7 },
    ]),
  ];
}
