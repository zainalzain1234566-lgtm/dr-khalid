import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";
import DoctorDetail from "@/components/DoctorDetail";
import { DOCTOR_PAGES, doctorPageBySlug } from "@/lib/doctors";
import { ar } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => DOCTOR_PAGES.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const page = doctorPageBySlug((await params).slug);
  if (!page) return {};
  const c = page.ar;
  return pageMeta({ lang: "ar", title: c.metaTitle, description: c.description, path: `/doctors/${page.slug}`, bilingual: true, image: page.img, type: "profile" });
}

export default async function Page({ params }: PageProps<"/doctors/[slug]">) {
  const page = doctorPageBySlug((await params).slug);
  if (!page) notFound();
  return <DoctorDetail t={ar} page={page} />;
}
