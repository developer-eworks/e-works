import type { Metadata } from "next";
import { ResourcesPage } from "@/components/website/resources/resources-page";

export const metadata: Metadata = {
	title: "Resources | E-works",
	description: "Ideas, guides, and news from E-works.",
};

export default async function ResourcesRoute({
	searchParams,
}: {
	searchParams: Promise<{ type?: string }>;
}) {
	const { type } = await searchParams;
	return <ResourcesPage category={type} />;
}
