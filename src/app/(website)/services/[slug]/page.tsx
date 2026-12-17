import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/website/services/service-detail-page";
import { getServiceOffering, serviceOfferings } from "@/data/website/services";

export function generateStaticParams() {
	return serviceOfferings.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const service = getServiceOffering(slug);
	if (!service) return { title: "Service not found | E-works" };
	return { title: `${service.title} | E-works`, description: service.intro };
}

export default async function ServiceRoute({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const service = getServiceOffering(slug);
	if (!service) notFound();
	return <ServiceDetailPage service={service} />;
}
