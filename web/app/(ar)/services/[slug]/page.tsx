import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { ar } from "@/lib/i18n";
import { SERVICE_PAGES, servicePageBySlug } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = servicePageBySlug((await params).slug);
  if (!page) return {};
  const title = `${page.ar.title} | ${ar.header.clinicName}`;
  return {
    title,
    description: page.ar.description,
    alternates: { canonical: `/services/${page.slug}`, languages: { ar: `/services/${page.slug}`, en: `/en/services/${page.slug}` } },
    openGraph: { title, description: page.ar.description, locale: "ar_IQ" },
  };
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const page = servicePageBySlug((await params).slug);
  if (!page) notFound();
  return <ServiceDetail t={ar} page={page} />;
}
