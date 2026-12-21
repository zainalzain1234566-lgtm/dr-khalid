import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { en } from "@/lib/i18n";
import { SERVICE_PAGES, servicePageBySlug } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/en/services/[slug]">): Promise<Metadata> {
  const page = servicePageBySlug((await params).slug);
  if (!page) return {};
  const title = `${page.en.title} | ${en.header.clinicName}`;
  return {
    title,
    description: page.en.description,
    alternates: { canonical: `/en/services/${page.slug}`, languages: { ar: `/services/${page.slug}`, en: `/en/services/${page.slug}` } },
    openGraph: { title, description: page.en.description, locale: "en_US" },
  };
}

export default async function Page({ params }: PageProps<"/en/services/[slug]">) {
  const page = servicePageBySlug((await params).slug);
  if (!page) notFound();
  return <ServiceDetail t={en} page={page} />;
}
