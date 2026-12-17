import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetailPage } from "@/components/website/resources/resource-detail-page";
import { getResource, resources } from "@/data/website/resources";

export function generateStaticParams() {
	return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const resource = getResource(slug);
	if (!resource) return { title: "Resource not found | E-works" };
	return {
		title: `${resource.title} | E-works`,
		description: resource.excerpt,
	};
}

export default async function ResourceRoute({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const resource = getResource(slug);
	if (!resource) notFound();
	return <ResourceDetailPage resource={resource} />;
}
