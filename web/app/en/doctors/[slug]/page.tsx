import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DoctorDetail from "@/components/DoctorDetail";
import { DOCTOR_PAGES, doctorPageBySlug } from "@/lib/doctors";
import { en } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => DOCTOR_PAGES.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/en/doctors/[slug]">): Promise<Metadata> {
  const page = doctorPageBySlug((await params).slug);
  if (!page) return {};
  const title = `${page.en.title} | ${en.header.clinicName}`;
  return {
    title,
    description: page.en.description,
    alternates: { canonical: `/en/doctors/${page.slug}`, languages: { ar: `/doctors/${page.slug}`, en: `/en/doctors/${page.slug}` } },
    openGraph: { type: "profile", title, description: page.en.description, locale: "en_US", images: [{ url: page.img }] },
  };
}

export default async function Page({ params }: PageProps<"/en/doctors/[slug]">) {
  const page = doctorPageBySlug((await params).slug);
  if (!page) notFound();
  return <DoctorDetail t={en} page={page} />;
}
