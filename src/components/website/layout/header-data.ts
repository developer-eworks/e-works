import { serviceOfferings } from "@/data/website/services";

const companyLinks = [
	{ label: "Careers", href: "/company/careers" },
	{ label: "Contact", href: "/company/contact" },
	{ label: "Legal Information", href: "/company/legal-information" },
];

const serviceLinks = serviceOfferings.map((service) => ({
	label: service.title,
	href: `/services/${service.id}`,
}));
const resourceLinks = [
	{ label: "All resources", href: "/resources" },
	{ label: "Insights", href: "/resources?type=insight" },
	{ label: "Guides", href: "/resources?type=guide" },
	{ label: "News", href: "/resources?type=news" },
];

export const menuConfigs = {
	services: {
		introTitle: "How We Help",
		introDescription:
			"One coordinated team across the disciplines that move a business forward.",
		sectionTitle: "Our Capabilities",
		sectionDescription:
			"Practical digital services built around your business goals.",
		links: serviceLinks,
	},
	resources: {
		introTitle: "Resources",
		introDescription:
			"Ideas and insights for building a stronger digital business.",
		sectionTitle: "Explore",
		sectionDescription: "Keep learning with the latest from E-works.",
		links: resourceLinks,
	},
	company: {
		introTitle: "About E-works",
		introDescription: "Our vision, mission, and impact.",
		sectionTitle: "Company Information",
		sectionDescription:
			"Careers, contact information, legal documents, and more.",
		links: companyLinks,
	},
} as const;

export type Menu = keyof typeof menuConfigs;
