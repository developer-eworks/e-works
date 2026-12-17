export const budgetOptions = [
	{ id: "tier-1", label: "< $5,000", desc: "Audit / Sprint" },
	{ id: "tier-2", label: "$5,000 – $15,000", desc: "Growth Website" },
	{ id: "tier-3", label: "$15,000 – $30,000", desc: "Full Platform" },
	{ id: "tier-4", label: "$30,000+", desc: "Enterprise Partner" },
	{
		id: "flexible",
		label: "Let's scope together",
		desc: "Open to recommendation",
	},
] as const;

export const timelineOptions = [
	{ id: "asap", label: "Immediately (< 2 weeks)" },
	{ id: "1-2-months", label: "1 – 2 months" },
	{ id: "3-6-months", label: "3 – 6 months" },
	{ id: "flexible", label: "Flexible / Planning" },
] as const;

export const contactSteps = [
	{
		step: "01",
		title: "Discovery & Fit Review",
		timeframe: "Within 24 Hours",
		description:
			"We review your business goals, target audience, and existing digital footprint to ensure we're the right multidisciplinary partner for you.",
	},
	{
		step: "02",
		title: "Strategy Session",
		timeframe: "30-min Video Call",
		description:
			"Speak directly with our technical, creative, and marketing leads. We dissect the problem and map out practical opportunities without fluff.",
	},
	{
		step: "03",
		title: "Transparent Roadmap",
		timeframe: "Within 3 Business Days",
		description:
			"You receive a clear scope, milestone breakdown, transparent pricing, and team allocation ready for immediate kickoff.",
	},
] as const;
