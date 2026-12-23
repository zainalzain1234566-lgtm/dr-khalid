import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DoctorDetail from "@/components/DoctorDetail";
import { DOCTOR_PAGES, doctorPageBySlug } from "@/lib/doctors";
import { ar } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => DOCTOR_PAGES.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const page = doctorPageBySlug((await params).slug);
  if (!page) return {};
  const title = `${page.ar.title} | ${ar.header.clinicName}`;
  return {
    title,
    description: page.ar.description,
    alternates: { canonical: `/doctors/${page.slug}`, languages: { ar: `/doctors/${page.slug}`, en: `/en/doctors/${page.slug}` } },
    openGraph: { type: "profile", title, description: page.ar.description, locale: "ar_IQ", images: [{ url: page.img }] },
  };
}

export default async function Page({ params }: PageProps<"/doctors/[slug]">) {
  const page = doctorPageBySlug((await params).slug);
  if (!page) notFound();
  return <DoctorDetail t={ar} page={page} />;
}
