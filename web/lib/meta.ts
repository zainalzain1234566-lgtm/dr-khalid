import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/schema";

type PageMeta = {
  title: string;
  description: string;
  path: string; // Arabic path, e.g. "/services/x"; the English page is the same path under /en
  lang?: "ar" | "en";
  bilingual?: boolean; // the page exists in both languages
  image?: string;
  type?: "website" | "profile";
};

// Next replaces `alternates` and `openGraph` whole instead of merging them with the layout's, so a page
// that sets only part of either loses its share image or inherits the homepage's canonical.
export function pageMeta({ title, description, path, lang = "ar", bilingual = false, image = "/clinic/01.webp", type = "website" }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: lang === "en" ? `/en${path}` : path,
      ...(bilingual ? { languages: { ar: path, en: `/en${path}` } } : {}),
    },
    openGraph: { type, title, description, siteName: SITE_NAME, locale: lang === "en" ? "en_US" : "ar_IQ", images: [{ url: image }] },
  };
}
