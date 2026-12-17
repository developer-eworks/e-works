export const companyPages = [
	{
		slug: "careers",
		title: "Do work that moves something forward.",
		navigationLabel: "Careers",
		description:
			"We are building a thoughtful, connected team for people who care about useful strategy, considered craft, and the details that make work last.",
		intro:
			"The best work here is collaborative by default. You will work across disciplines, ask better questions, and see your thinking reach the people it was meant to help.",
		sections: [
			{
				heading: "How we work together",
				body: "We keep teams close to the problem and generous with context. Designers, strategists, engineers, and growth specialists bring their perspective early, so the work gets clearer before it gets bigger.",
			},
			{
				heading: "What we value",
				body: "Curiosity over certainty. Clear thinking over theatre. Craft that serves the outcome. We make room for strong points of view and expect people to explain the choices behind them.",
			},
			{
				heading: "Current opportunities",
				body: "We are always interested in meeting thoughtful people across strategy, design, engineering, growth, and content. Send us a note about the work you want to do and the perspective you would bring.",
			},
		],
		ctaLabel: "Introduce yourself",
		ctaHref: "mailto:hello@eworks.studio?subject=Career%20introduction",
	},
	{
		slug: "contact",
		title: "Start with a useful conversation.",
		navigationLabel: "Contact",
		description:
			"Bring us the challenge, ambition, or question behind your next move. We will help frame the right conversation.",
		intro:
			"You do not need a finished brief. A clear problem, a rough ambition, or a sense that something is stuck is enough to begin.",
		sections: [
			{
				heading: "What to include",
				body: "Tell us what you are trying to change, what is getting in the way, and what a useful outcome would look like. The more context you can share, the more useful our first response can be.",
			},
			{
				heading: "What happens next",
				body: "We review every enquiry carefully and come back with a clear next step. If there is a fit, we will bring the right people into an exploratory conversation.",
			},
		],
		ctaLabel: "Go to contact",
		ctaHref: "/contact-us",
	},
	{
		slug: "legal-information",
		title: "Clear terms for working together.",
		navigationLabel: "Legal Information",
		description:
			"The practical information that supports a transparent relationship with E-works.",
		intro:
			"We believe good partnerships are built on clear expectations. This page is the starting point for the policies and terms that govern how we work.",
		sections: [
			{
				heading: "Privacy",
				body: "We only use personal information for the purpose it was shared for, to respond to enquiries, deliver work, and maintain a useful relationship. A full privacy notice will be available here as the site evolves.",
			},
			{
				heading: "Terms of service",
				body: "Project scope, responsibilities, approvals, ownership, and payment terms are agreed in writing before work begins. The signed project agreement is the source of truth for each engagement.",
			},
			{
				heading: "Questions",
				body: "If you need a policy document or have a question about how we handle a specific situation, contact us and we will point you to the right information.",
			},
		],
		ctaLabel: "Contact E-works",
		ctaHref: "/contact-us",
	},
] as const;

export type CompanyPage = (typeof companyPages)[number];

export function getCompanyPage(slug: string) {
	return companyPages.find((page) => page.slug === slug);
}
