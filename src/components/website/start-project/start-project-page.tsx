import { ArrowUpRight, Calendar, MessageSquare } from "lucide-react";
import { ActionLink } from "@/components/ui/action";
import { PageHero } from "@/components/website/layout/page-hero";
import { ProjectIntakeForm } from "@/components/website/start-project/project-intake-form";
import { ProjectProcess } from "@/components/website/start-project/project-process";
import { contact } from "@/data/website/contact";

function ProjectHeroVisual() {
	return (
		<div className="relative border border-border bg-background p-5 sm:p-7">
			<div className="absolute top-0 right-0 h-24 w-24 border-border border-b border-l bg-primary-subtle/60" />
			<div className="relative">
				<div className="flex items-center justify-between border-border border-b pb-4">
					<span className="font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
						E-works / project intake
					</span>
					<span className="font-mono text-muted-foreground text-xs">
						01 / 05
					</span>
				</div>
				<div className="py-10">
					<p className="max-w-sm font-display font-semibold text-2xl text-foreground leading-tight sm:text-3xl">
						A useful brief starts with the right questions.
					</p>
					<div className="mt-8 h-px w-full bg-border">
						<div className="h-px w-1/5 bg-primary" />
					</div>
					<p className="mt-3 font-mono text-muted-foreground text-xs uppercase tracking-[0.16em]">
						Tell us what you know so far
					</p>
				</div>
				<div className="flex items-center gap-2 border-border border-t pt-4 text-muted-foreground text-xs">
					<MessageSquare className="size-4 text-primary" />
					<span>Usually takes 5–7 minutes</span>
				</div>
			</div>
		</div>
	);
}

export function StartProjectPage({ available }: { available: boolean }) {
	return (
		<main className="relative isolate z-10 bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
			<PageHero
				action={
					<ActionLink href={`mailto:${contact.email}`} variant="outline">
						Email us directly
					</ActionLink>
				}
				breadcrumb="Start a project"
				description="Give us the context behind the project, and we’ll bring the right mix of strategy, technology, marketing, creative, and content to the conversation."
				title="Start with the problem worth solving."
				visual={<ProjectHeroVisual />}
			/>

			<section
				aria-label="Project enquiry form"
				className="mx-auto grid max-w-[1600px] gap-16 px-6 py-16 sm:px-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24 lg:px-16 lg:py-24"
			>
				<aside className="lg:pt-2">
					<p className="font-mono text-primary text-xs uppercase tracking-[0.18em]">
						Project enquiry
					</p>
					<h2 className="mt-4 max-w-md font-bold font-display text-4xl leading-[0.96] tracking-[-0.04em] sm:text-5xl">
						Bring us the ambition, not a perfect brief.
					</h2>
					<p className="mt-6 max-w-md text-[var(--text-default)] text-lg leading-8">
						Tell us what you are trying to change, who it is for, and what is
						getting in the way. A few useful details are enough to get started.
					</p>
					<div className="mt-12 border-border border-t pt-5">
						<div className="flex items-center gap-3">
							<Calendar className="size-5 text-primary" />
							<div>
								<p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
									Prefer a call?
								</p>
								<p className="mt-2 font-display font-semibold text-foreground text-xl">
									Book a 20-min intro
								</p>
							</div>
						</div>
						<a
							className="mt-5 inline-flex items-center gap-2 border-foreground border-b pb-1 font-semibold text-foreground text-sm transition-colors hover:border-primary hover:text-primary"
							href={contact.calendarUrl}
							rel="noopener noreferrer"
							target="_blank"
						>
							<span>Open calendar availability</span>
							<ArrowUpRight className="size-4" />
						</a>
					</div>
				</aside>
				<ProjectIntakeForm available={available} />
			</section>

			<ProjectProcess />
		</main>
	);
}
