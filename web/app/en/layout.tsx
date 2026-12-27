import type { Metadata } from "next";
import MotionProvider from "@/components/motion/MotionProvider";
import { en as t } from "@/lib/i18n";
import { fontVars } from "@/lib/fonts-en";
import { SITE_NAME, clinicJsonLd, jsonLdHtml } from "@/lib/schema";
import { SITE_URL, themeScript } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: t.meta.title,
  description: t.meta.description,
  keywords: ["dentist Basra", "dental implants Basra", "orthodontics Basra", "dental fillings Basra", "Khalid Al-Attar", "dental clinic Iraq"],
  alternates: { canonical: "/en", languages: { ar: "/", en: "/en" } },
  icons: { icon: "/icon.webp" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: t.meta.title,
    description: t.meta.description,
    images: [{ url: "/clinic/01.webp" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function EnLayout({ children }: LayoutProps<"/en">) {
  return (
    <html lang="en" dir="ltr" data-theme="coral" className={fontVars} suppressHydrationWarning>
      <body className="grain">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(clinicJsonLd(t, "en")) }} />
        <MotionProvider dir="ltr">{children}</MotionProvider>
      </body>
    </html>
  );
}
