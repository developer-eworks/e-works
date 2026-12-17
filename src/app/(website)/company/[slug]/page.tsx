import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyDetailPage } from "@/components/website/company/company-detail-page";
import { companyPages, getCompanyPage } from "@/data/website/company";

export function generateStaticParams() {
	return companyPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const page = getCompanyPage(slug);
	if (!page) return { title: "Company page not found | E-works" };
	return {
		title: `${page.navigationLabel} | E-works`,
		description: page.description,
	};
}

export default async function CompanyDetailRoute({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const page = getCompanyPage(slug);
	if (!page) notFound();
	return <CompanyDetailPage page={page} />;
}
