export const resourceCategories = ["insight", "guide", "news"] as const;

export type ResourceCategory = (typeof resourceCategories)[number];

export const resources = [
	{
		slug: "website-that-works-harder",
		title: "What makes a website work harder for growth?",
		excerpt:
			"A practical way to connect positioning, experience, and conversion before a redesign begins.",
		category: "insight",
		label: "Insight",
		date: "2026-11-14",
		readTime: "6 min read",
		intro:
			"A better website is rarely the result of a prettier interface alone. It is the result of making the next decision easier for the right person.",
		sections: [
			{
				heading: "Start with the decision, not the page",
				body: "Before choosing a layout, identify what a visitor needs to understand, believe, and do. That sequence gives every page a job and keeps the experience from becoming a collection of disconnected screens.",
			},
			{
				heading: "Make value visible early",
				body: "The strongest digital experiences make the business useful in the first few seconds. Clear language, relevant proof, and a confident route forward create more momentum than visual novelty on its own.",
			},
			{
				heading: "Design the handoff",
				body: "A website should not end at the button. It should prepare the next conversation with the right context, the right expectation, and the right information for both sides.",
			},
		],
	},
	{
		slug: "search-intent-before-content",
		title: "Search intent comes before content volume",
		excerpt:
			"Why publishing more is not a search strategy, and how to find the topics that deserve your attention.",
		category: "guide",
		label: "Guide",
		date: "2026-10-28",
		readTime: "8 min read",
		intro:
			"Organic growth begins with a useful understanding of what people are trying to solve—not a spreadsheet full of keywords.",
		sections: [
			{
				heading: "Read the question behind the query",
				body: "The same words can signal research, comparison, urgency, or purchase intent. Group opportunities by the decision someone is trying to make, then build the page that helps them make it.",
			},
			{
				heading: "Choose depth over frequency",
				body: "A small number of genuinely useful pages can create more authority than a large archive of shallow posts. Invest where your expertise and your audience's needs overlap.",
			},
			{
				heading: "Let performance shape the next brief",
				body: "Search data is not only a reporting layer. It is evidence for what to clarify, what to combine, and where a real customer question remains unanswered.",
			},
		],
	},
	{
		slug: "small-teams-better-digital-systems",
		title: "How small teams build better digital systems",
		excerpt:
			"A field note on choosing fewer tools, clearer ownership, and a system your team can actually maintain.",
		category: "insight",
		label: "Insight",
		date: "2026-09-19",
		readTime: "5 min read",
		intro:
			"A digital system earns its place when it reduces decisions instead of creating another layer of work.",
		sections: [
			{
				heading: "Design for the team you have",
				body: "The best workflow is the one that matches the capacity, confidence, and responsibilities of the people who will use it after launch.",
			},
			{
				heading: "Make ownership obvious",
				body: "A good system makes it easy to know what needs attention, who can change it, and what good looks like. Clarity is a product feature for internal work too.",
			},
			{
				heading: "Leave room to evolve",
				body: "Start with the smallest useful structure, document the important decisions, and keep the seams visible so the next improvement does not require a rebuild.",
			},
		],
	},
	{
		slug: "brand-consistency-is-not-sameness",
		title: "Brand consistency is not sameness",
		excerpt:
			"The most useful brand systems create recognition without flattening every channel into the same shape.",
		category: "guide",
		label: "Guide",
		date: "2026-08-07",
		readTime: "7 min read",
		intro:
			"Consistency gives a brand memory. A system gives a team the freedom to use that memory well in different situations.",
		sections: [
			{
				heading: "Protect the recognisable parts",
				body: "A strong system defines the few elements that must remain familiar, then makes space for context, audience, and channel to influence everything around them.",
			},
			{
				heading: "Give people useful constraints",
				body: "Guidelines should answer real questions: how to sound, how to compose, how to use proof, and how to make something quickly without making it generic.",
			},
			{
				heading: "Measure recognition through behaviour",
				body: "The point of consistency is not visual policing. It is helping people recognise, trust, and choose your business across more than one interaction.",
			},
		],
	},
	{
		slug: "eworks-wins-digital-partner-award",
		title: "E-works recognised as a digital partner for growing teams",
		excerpt:
			"A note from the team on the work, partnerships, and practical outcomes behind this year's recognition.",
		category: "news",
		label: "News",
		date: "2026-07-02",
		readTime: "3 min read",
		intro:
			"We are grateful to be recognised alongside the teams and clients who make the work meaningful.",
		sections: [
			{
				heading: "The work behind the recognition",
				body: "This moment reflects a pattern we care about: bringing strategy, design, engineering, and growth into the same conversation early enough to make better decisions.",
			},
			{
				heading: "What we are taking forward",
				body: "We will keep investing in clear thinking, useful craft, and partnerships that leave teams with more capability than they started with.",
			},
		],
	},
	{
		slug: "from-campaign-to-compounding-system",
		title: "From campaign to compounding system",
		excerpt:
			"How to turn a successful burst of attention into a more durable acquisition and content engine.",
		category: "news",
		label: "News",
		date: "2026-06-11",
		readTime: "5 min read",
		intro:
			"A campaign is a useful start. The real value comes from learning what should keep working after the launch window closes.",
		sections: [
			{
				heading: "Capture the useful signal",
				body: "Look beyond the top-line result. The strongest learning may be in the audience response, language, objections, or creative angle that earned attention.",
			},
			{
				heading: "Build the next layer",
				body: "Turn the signal into a page, story, product improvement, or repeatable channel. This is where short-term performance becomes an asset for the business.",
			},
			{
				heading: "Keep the loop alive",
				body: "A compounding system is a habit of learning. Give the team a lightweight rhythm for reviewing evidence and choosing the next useful experiment.",
			},
		],
	},
] as const;

export type Resource = (typeof resources)[number];

export function getResource(slug: string) {
	return resources.find((resource) => resource.slug === slug);
}

export function getResourcesByCategory(category?: string) {
	if (!category || !resourceCategories.includes(category as ResourceCategory)) {
		return resources;
	}
	return resources.filter((resource) => resource.category === category);
}

export function getRelatedResources(currentSlug: string) {
	const current = getResource(currentSlug);
	return resources
		.filter(
			(resource) =>
				resource.slug !== currentSlug &&
				resource.category === current?.category,
		)
		.slice(0, 2);
}
