import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import { getRelatedResources, type Resource } from "@/data/website/resources";

export function ResourceDetailPage({ resource }: { resource: Resource }) {
	const relatedResources = getRelatedResources(resource.slug);

	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<article>
				<header className="border-border border-b bg-[var(--surface-muted)]">
					<div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
						<Link
							className="inline-flex items-center gap-2 font-semibold text-sm underline-offset-4 hover:text-primary hover:underline"
							href="/resources"
						>
							<ArrowLeft className="size-4" /> All resources
						</Link>
						<div className="mt-20 max-w-4xl">
							<div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground text-sm">
								<span className="font-semibold text-primary">
									{resource.label}
								</span>
								<span>{resource.date}</span>
								<span>{resource.readTime}</span>
							</div>
							<h1 className="mt-7 text-balance font-bold font-display text-6xl leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
								{resource.title}
							</h1>
							<p className="mt-8 max-w-2xl text-muted-foreground text-xl leading-8">
								{resource.intro}
							</p>
						</div>
					</div>
				</header>
				<div className="mx-auto grid max-w-[1200px] gap-16 px-6 py-20 sm:px-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-24 lg:px-16 lg:py-32">
					<aside className="lg:sticky lg:top-28 lg:self-start">
						<p className="font-semibold text-muted-foreground text-sm uppercase tracking-[0.16em]">
							In this resource
						</p>
						<ol className="mt-5 space-y-3 text-sm leading-6">
							{resource.sections.map((section, index) => (
								<li key={section.heading}>
									<a
										className="text-muted-foreground hover:text-primary"
										href={`#section-${index + 1}`}
									>
										{section.heading}
									</a>
								</li>
							))}
						</ol>
					</aside>
					<div className="max-w-2xl">
						{resource.sections.map((section, index) => (
							<section
								className="border-border border-t py-8 first:border-t-0 first:pt-0"
								id={`section-${index + 1}`}
								key={section.heading}
							>
								<h2 className="font-bold text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
									{section.heading}
								</h2>
								<p className="mt-5 text-lg text-muted-foreground leading-8">
									{section.body}
								</p>
							</section>
						))}
					</div>
				</div>
			</article>
			<section className="bg-[var(--text-strong)] text-white">
				<div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-end lg:px-16 lg:py-24">
					<div>
						<p className="font-semibold text-sm text-white/60 uppercase tracking-[0.16em]">
							Keep the conversation going
						</p>
						<h2 className="mt-5 max-w-2xl font-bold text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl">
							Have a question this raised?
						</h2>
					</div>
					<ActionLink
						className="border-[var(--secondary)] bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:border-[var(--secondary-hover)] hover:bg-[var(--secondary-hover)]"
						href="/start-a-project"
					>
						Start a project <ArrowUpRight className="ml-2 size-4" />
					</ActionLink>
				</div>
			</section>
			{relatedResources.length > 0 && (
				<section className="mx-auto max-w-[1200px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
					<p className="font-semibold text-muted-foreground text-sm uppercase tracking-[0.16em]">
						More to read
					</p>
					<div className="mt-8 grid gap-3 md:grid-cols-2">
						{relatedResources.map((related) => (
							<Link
								className="group border-border border-t pt-5"
								href={`/resources/${related.slug}`}
								key={related.slug}
							>
								<span className="font-semibold text-primary text-sm">
									{related.label}
								</span>
								<h2 className="mt-4 font-bold text-3xl leading-tight tracking-[-0.03em] group-hover:text-primary">
									{related.title}
								</h2>
								<span className="mt-6 inline-flex items-center gap-2 text-sm">
									Read more{" "}
									<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
								</span>
							</Link>
						))}
					</div>
				</section>
			)}
		</main>
	);
}
