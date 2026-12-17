import type { Metadata } from "next";
import { ServicesPage } from "@/components/website/services/services-page";

export const metadata: Metadata = {
	title: "Services | E-works",
	description:
		"Digital services across strategy, products, growth, brand, and content.",
};

export default function ServicesRoute() {
	return <ServicesPage />;
}
