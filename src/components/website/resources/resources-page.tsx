import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import { ResourceCard } from "@/components/website/resources/resource-card";
import {
	getResourcesByCategory,
	resourceCategories,
} from "@/data/website/resources";

const categoryLabels = {
	insight: "Insights",
	guide: "Guides",
	news: "News",
} as const;

export function ResourcesPage({ category }: { category?: string }) {
	const filteredResources = getResourcesByCategory(category);
	const activeCategory = resourceCategories.includes(
		category as (typeof resourceCategories)[number],
	)
		? category
		: undefined;

	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<section className="border-border border-b bg-[var(--surface-muted)]">
				<div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-16 lg:py-24">
					<div>
						<nav aria-label="Breadcrumb" className="mb-10 flex gap-3 text-sm">
							<Link className="underline-offset-4 hover:underline" href="/">
								Home
							</Link>
							<span aria-hidden="true">/</span>
							<span aria-current="page">Resources</span>
						</nav>
						<h1 className="max-w-4xl text-balance font-bold font-display text-6xl leading-[0.92] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
							Useful thinking for the work ahead.
						</h1>
					</div>
					<p className="max-w-lg text-lg text-muted-foreground leading-8">
						Ideas, guides, and news from the people at E-works—written to help
						you make a clearer next move.
					</p>
				</div>
			</section>
			<section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-16 lg:py-32">
				<nav
					aria-label="Resource categories"
					className="mb-16 flex flex-wrap gap-x-8 gap-y-3 border-border border-b pb-5"
				>
					<Link
						className={`font-semibold text-sm ${!activeCategory ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
						href="/resources"
					>
						All resources
					</Link>
					{resourceCategories.map((item) => (
						<Link
							className={`font-semibold text-sm ${activeCategory === item ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
							href={`/resources?type=${item}`}
							key={item}
						>
							{categoryLabels[item]}
						</Link>
					))}
				</nav>
				{filteredResources.length > 0 ? (
					<div className="grid gap-x-12 gap-y-16 lg:grid-cols-2">
						{filteredResources.map((resource, index) => (
							<ResourceCard
								featured={index === 0 && !activeCategory}
								key={resource.slug}
								resource={resource}
							/>
						))}
					</div>
				) : (
					<p className="py-20 text-lg text-muted-foreground">
						No resources are available in this category yet.
					</p>
				)}
			</section>
			<section className="mx-auto grid max-w-[1600px] gap-8 px-6 pb-32 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-end lg:px-16">
				<h2 className="max-w-2xl font-bold text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl">
					Bring the next question to the table.
				</h2>
				<ActionLink href="/start-a-project">
					Start a project <ArrowUpRight className="ml-2 size-4" />
				</ActionLink>
			</section>
		</main>
	);
}
