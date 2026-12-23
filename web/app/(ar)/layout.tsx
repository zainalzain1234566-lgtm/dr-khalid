import type { Metadata } from "next";
import MotionProvider from "@/components/motion/MotionProvider";
import t from "@/messages/ar.json";
import { fontVars } from "@/lib/fonts";
import { clinicJsonLd, jsonLdHtml } from "@/lib/schema";
import { SITE_URL, themeScript } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: t.meta.title,
  description: t.meta.description,
  keywords: ["طبيب أسنان البصرة", "زراعة الأسنان البصرة", "تقويم الأسنان البصرة", "حشوة الأسنان البصرة", "حشوة ضوئية البصرة", "ابتسامة المشاهير", "خالد العطار", "عيادة أسنان الجنينة"],
  alternates: { canonical: "/", languages: { ar: "/", en: "/en" } },
  icons: { icon: "/icon.webp" },
  openGraph: {
    type: "website",
    locale: "ar_IQ",
    siteName: "عيادات الدكتور خالد العطار",
    title: t.meta.title,
    description: t.meta.description,
    images: [{ url: "/clinic/01.webp" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" data-theme="coral" className={fontVars} suppressHydrationWarning>
      <body className="grain">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(clinicJsonLd(t, "ar")) }} />
        <MotionProvider dir="rtl">{children}</MotionProvider>
      </body>
    </html>
  );
}
