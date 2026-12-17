export const serviceOfferings = [
	{
		id: "digital-presence",
		title: "Digital Presence",
		description:
			"Clear, conversion-focused digital experiences that make your business easier to understand, trust, and choose.",
		work: ["Strategy", "UX / UI", "Web Experiences"],
		accent: "blue",
		intro:
			"Make the first impression do more work. We shape websites and digital touchpoints that clarify your value and move people toward action.",
		capabilities: [
			"Digital strategy and experience planning",
			"Information architecture and UX design",
			"Web design, development, and CMS builds",
			"Conversion journeys and performance foundations",
		],
		outcomes: [
			"A clearer story for the people you want to reach",
			"A flexible digital foundation your team can grow with",
			"More useful journeys from first visit to enquiry",
		],
		fit: "For businesses whose website has become a bottleneck for growth.",
	},
	{
		id: "digital-products",
		title: "Digital Products",
		description:
			"Reliable platforms, applications, and internal tools built around how your business operates and grows.",
		work: ["Product Strategy", "Applications", "Internal Tools"],
		accent: "lime",
		intro:
			"Turn a hard-to-explain process into a product people can use. We combine product thinking, design, and engineering to make complex work feel straightforward.",
		capabilities: [
			"Product discovery and technical direction",
			"Interface design and prototyping",
			"Web application and platform development",
			"Internal tools, integrations, and ongoing improvement",
		],
		outcomes: [
			"A product direction grounded in real user needs",
			"Less friction in the workflows that matter most",
			"A maintainable product foundation for the next stage",
		],
		fit: "For teams replacing manual work or turning a strong idea into a useful product.",
	},
	{
		id: "organic-growth",
		title: "Organic Growth",
		description:
			"Search and content systems that help the right people discover your business without relying only on paid reach.",
		work: ["Technical SEO", "Search Strategy", "Content Discovery"],
		accent: "navy",
		intro:
			"Build discoverability into the way your business communicates. We connect technical health, search intent, and useful content into a system that compounds.",
		capabilities: [
			"Technical SEO audits and implementation",
			"Search opportunity and competitor research",
			"Content planning and information architecture",
			"Measurement, reporting, and continuous optimisation",
		],
		outcomes: [
			"A stronger presence for the searches that matter",
			"Content built around real questions and commercial intent",
			"A repeatable organic growth system, not isolated fixes",
		],
		fit: "For businesses ready to turn existing expertise into consistent discovery.",
	},
	{
		id: "demand-generation",
		title: "Demand Generation",
		description:
			"Focused campaigns and acquisition systems that turn attention into qualified interest and measurable momentum.",
		work: ["Campaigns", "Paid Media", "Acquisition"],
		accent: "lime",
		intro:
			"Put your best offer in front of the right people. We plan, launch, and learn from campaigns that connect creative attention to business outcomes.",
		capabilities: [
			"Campaign strategy and channel planning",
			"Creative concepts and landing experiences",
			"Paid search, social, and media management",
			"Acquisition reporting and experimentation",
		],
		outcomes: [
			"A sharper route from attention to qualified demand",
			"Campaign creative that is connected to the offer",
			"Clearer learning about which channels deserve investment",
		],
		fit: "For teams with a proven offer that need a more focused route to market.",
	},
	{
		id: "brand-experience",
		title: "Brand Experience",
		description:
			"Visual direction and brand assets that make your business easier to recognize and remember.",
		work: ["Art Direction", "Brand Systems", "Visual Design"],
		accent: "blue",
		intro:
			"Give the value you already create a visual language people can recognise. We make brand systems that hold together across every important touchpoint.",
		capabilities: [
			"Brand positioning and visual direction",
			"Identity systems and art direction",
			"Campaign, presentation, and sales assets",
			"Design guidelines for consistent in-house use",
		],
		outcomes: [
			"A more confident and recognisable market presence",
			"A visual system your team can use without guesswork",
			"Better continuity from brand promise to customer experience",
		],
		fit: "For businesses that have outgrown an inconsistent or forgettable identity.",
	},
	{
		id: "content-communications",
		title: "Content & Communications",
		description:
			"Useful stories, pages, and communications that build trust and keep your brand relevant across channels.",
		work: ["Editorial", "Social Content", "Storytelling"],
		accent: "navy",
		intro:
			"Say something worth returning to. We turn knowledge, perspective, and proof into content that earns attention and helps people make a decision.",
		capabilities: [
			"Editorial strategy and content systems",
			"Website, campaign, and sales copy",
			"Social content and thought leadership",
			"Content production, governance, and optimisation",
		],
		outcomes: [
			"A clearer point of view across your channels",
			"Content that supports discovery and commercial conversations",
			"A practical publishing rhythm your team can sustain",
		],
		fit: "For teams with a story to tell but no consistent system for telling it.",
	},
] as const;

export type ServiceOffering = (typeof serviceOfferings)[number];

export function getServiceOffering(slug: string) {
	return serviceOfferings.find((service) => service.id === slug);
}

export function getRelatedServices(currentId: string) {
	return serviceOfferings
		.filter((service) => service.id !== currentId)
		.slice(0, 3);
}
