import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { ar } from "@/lib/i18n";
import { SERVICE_PAGES, servicePageBySlug } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = servicePageBySlug((await params).slug);
  if (!page) return {};
  const c = page.ar;
  return pageMeta({ lang: "ar", title: c.metaTitle ?? `${c.title} | ${ar.header.clinicName}`, description: c.description, path: `/services/${page.slug}`, bilingual: true });
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const page = servicePageBySlug((await params).slug);
  if (!page) notFound();
  return <ServiceDetail t={ar} page={page} />;
}
