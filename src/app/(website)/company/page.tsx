import type { Metadata } from "next";
import { CompanyPage } from "@/components/website/company/company-page";

export const metadata: Metadata = {
	title: "Company | E-works",
	description: "Meet the connected team behind E-works and learn how we work.",
};

export default function CompanyRoute() {
	return <CompanyPage />;
}
