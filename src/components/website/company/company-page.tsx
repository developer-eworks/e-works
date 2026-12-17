import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import { AboutVisual } from "@/components/website/about/about-visual";
import { TeamSection } from "@/components/website/about/team-section";
import { PageHero } from "@/components/website/layout/page-hero";
import { about } from "@/data/website/about";
import { companyPages } from "@/data/website/company";

export function CompanyPage() {
	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<PageHero
				action={
					<ActionLink href="/start-a-project">Start a project</ActionLink>
				}
				breadcrumb="Company"
				description="A connected team of strategists, designers, engineers, growth specialists, and storytellers helping businesses move forward with more clarity."
				title="The people behind the work."
				visual={<AboutVisual />}
			/>
			<section className="mx-auto grid max-w-[1600px] gap-8 px-6 py-20 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16 lg:py-32">
				<div>
					<p className="font-mono text-primary text-xs uppercase tracking-[0.18em]">
						Why E-works
					</p>
					<h2 className="mt-5 max-w-md font-bold font-display text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl">
						{about.title}
					</h2>
				</div>
				<div className="space-y-6">
					{about.body.map((paragraph) => (
						<p
							className="max-w-2xl text-lg text-muted-foreground leading-8"
							key={paragraph}
						>
							{paragraph}
						</p>
					))}
				</div>
			</section>
			<section
				aria-labelledby="company-information-title"
				className="bg-[var(--surface-muted)]"
			>
				<div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
					<div className="max-w-2xl">
						<h2
							className="font-bold font-display text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl"
							id="company-information-title"
						>
							Company information, made easy to find.
						</h2>
						<p className="mt-6 text-lg text-muted-foreground leading-8">
							Explore the practical details behind our team, our relationships,
							and the way we work.
						</p>
					</div>
					<div className="mt-14 grid gap-3 md:grid-cols-3">
						{companyPages.map((page) => (
							<Link
								className="group flex min-h-64 flex-col justify-between border border-border bg-white p-6 transition-colors hover:bg-[var(--primary)] hover:text-white"
								href={`/company/${page.slug}`}
								key={page.slug}
							>
								<div>
									<span className="font-mono text-muted-foreground text-xs uppercase tracking-[0.16em] group-hover:text-white/70">
										{page.navigationLabel}
									</span>
									<h3 className="mt-8 font-bold font-display text-3xl leading-none tracking-[-0.04em]">
										{page.title}
									</h3>
								</div>
								<span className="flex items-center justify-between border-current/20 border-t pt-4 text-sm">
									Explore{" "}
									<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
								</span>
							</Link>
						))}
					</div>
				</div>
			</section>
			<div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-16 lg:py-32">
				<TeamSection />
			</div>
		</main>
	);
}
