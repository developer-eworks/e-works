import {
	ArrowDownRight,
	ArrowUpRight,
	Calendar,
	HelpCircle,
	Mail,
	MapPin,
	Phone,
} from "lucide-react";
import Image from "next/image";
import { ActionLink } from "@/components/ui/action";
import { KathmanduStudioTime } from "@/components/website/contact/local-time";
import { PageHero } from "@/components/website/layout/page-hero";
import { contact, contactFaqs, teamLeads } from "@/data/website/contact";

function ContactHeroVisual() {
	return (
		<div className="relative border border-border bg-background p-5 sm:p-7">
			<div className="absolute top-0 right-0 h-24 w-24 border-border border-b border-l bg-primary-subtle/60" />
			<div className="relative">
				<div className="flex items-center justify-between border-border border-b pb-4">
					<span className="font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
						E-works / studio
					</span>
					<span className="flex items-center gap-2 font-mono text-muted-foreground text-xs">
						<span className="size-2 rounded-full bg-secondary" />
						Open for new work
					</span>
				</div>
				<div className="grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
					<div>
						<p className="font-display font-semibold text-2xl text-foreground leading-tight sm:text-3xl">
							Bring us the hard part.
						</p>
						<p className="mt-3 max-w-xs text-muted-foreground text-sm leading-6">
							We’ll help turn the business problem into a clear next move.
						</p>
					</div>
					<ArrowDownRight aria-hidden="true" className="size-12 text-primary" />
				</div>
				<div className="grid grid-cols-2 border-border border-t pt-4 text-xs">
					<div>
						<p className="text-muted-foreground">Response time</p>
						<p className="mt-1 font-semibold text-foreground">
							Within 24 hours
						</p>
					</div>
					<div>
						<p className="text-muted-foreground">Studio time</p>
						<KathmanduStudioTime />
					</div>
				</div>
			</div>
		</div>
	);
}

export function ContactPage() {
	return (
		<main className="relative isolate z-10 bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
			<PageHero
				breadcrumb="Contact us"
				description="Tell us what you’re working toward, where things feel stuck, and what a useful outcome looks like. We’ll bring the right people to the first conversation."
				title="Let’s make the next move clear."
				visual={<ContactHeroVisual />}
			/>

			<section
				aria-label="Contact options and inquiry form"
				className="mx-auto grid max-w-[1600px] gap-16 px-6 py-16 sm:px-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24 lg:px-16 lg:py-24"
			>
				<aside>
					<div className="flex items-start justify-between gap-6">
						<div>
							<p className="font-mono text-primary text-xs uppercase tracking-[0.18em]">
								Start here
							</p>
							<h2 className="mt-4 max-w-md font-bold font-display text-4xl leading-[0.96] tracking-[-0.04em] sm:text-5xl">
								Good work starts with a clear conversation.
							</h2>
						</div>
						<ArrowDownRight
							aria-hidden="true"
							className="mt-1 size-9 shrink-0 text-primary"
						/>
					</div>
					<p className="mt-6 max-w-md text-[var(--text-default)] text-lg leading-8">
						Not sure where to begin? Share your goals, what’s holding your
						business back, or the outcome you want to see. We’ll help frame the
						scope.
					</p>

					<div className="mt-12 border-border border-t">
						<h3 className="py-4 font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
							Direct lines
						</h3>
						<div className="divide-y divide-border border-border border-b">
							<div className="flex items-center justify-between gap-4 py-5">
								<div className="flex items-center gap-3">
									<Mail className="size-5 text-primary" />
									<div>
										<p className="text-muted-foreground text-xs">
											Email us directly
										</p>
										<a
											className="font-semibold text-foreground text-sm hover:text-primary sm:text-base"
											href={`mailto:${contact.email}`}
										>
											{contact.email}
										</a>
									</div>
								</div>
								<span className="font-mono text-muted-foreground text-xs">
									&lt; 24h
								</span>
							</div>
							<div className="flex items-center justify-between gap-4 py-5">
								<div className="flex items-center gap-3">
									<Phone className="size-5 text-primary" />
									<div>
										<p className="text-muted-foreground text-xs">
											Phone & WhatsApp
										</p>
										<a
											className="font-semibold text-foreground text-sm hover:text-primary sm:text-base"
											href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
										>
											{contact.phone}
										</a>
									</div>
								</div>
								<span className="font-mono text-muted-foreground text-xs">
									Direct line
								</span>
							</div>
						</div>
					</div>

					<div className="mt-12 border-border border-t pt-5">
						<div className="flex items-center justify-between gap-4">
							<div>
								<p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
									Prefer a call?
								</p>
								<p className="mt-2 font-display font-semibold text-foreground text-xl">
									Book a 20-min intro
								</p>
							</div>
							<Calendar className="size-6 text-primary" />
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

					<div className="mt-12 border-border border-t pt-5">
						<div className="flex items-center gap-2">
							<MapPin className="size-5 text-primary" />
							<h3 className="font-display font-semibold text-foreground text-xl">
								{contact.locations[0]?.name}
							</h3>
						</div>
						<p className="mt-3 text-muted-foreground text-sm leading-6">
							{contact.locations[0]?.address}
						</p>
						<p className="mt-1 font-mono text-muted-foreground text-xs">
							{contact.locations[0]?.hours}
						</p>
						<div className="mt-5 overflow-hidden border border-border bg-surface-muted">
							<iframe
								allowFullScreen
								className="h-44 w-full border-0 grayscale"
								loading="lazy"
								referrerPolicy="strict-origin-when-cross-origin"
								src={contact.locations[0]?.mapUrl}
								title={`Map: ${contact.locations[0]?.name}`}
							/>
						</div>
						<a
							className="mt-4 inline-flex items-center gap-2 font-semibold text-primary text-xs hover:underline"
							href={contact.locations[0]?.directionsUrl}
							rel="noopener noreferrer"
							target="_blank"
						>
							<span>Get directions via Google Maps</span>
							<ArrowUpRight className="size-3.5" />
						</a>
					</div>

					<div className="mt-12 border-border border-t pt-5">
						<p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
							The people you’ll meet
						</p>
						<div className="mt-4 divide-y divide-border">
							{teamLeads.map((lead) => (
								<div
									className="flex items-center gap-3 py-3 first:pt-0"
									key={lead.name}
								>
									<div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-border">
										<Image
											alt={lead.name}
											className="object-cover"
											fill
											sizes="36px"
											src={lead.avatar}
										/>
									</div>
									<div className="min-w-0">
										<p className="truncate font-semibold text-foreground text-sm">
											{lead.name}
										</p>
										<p className="truncate text-muted-foreground text-xs">
											{lead.role}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</aside>

				<div className="border-border border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
					<p className="font-mono text-primary text-xs uppercase tracking-[0.18em]">
						Ready when you are
					</p>
					<h2 className="mt-4 max-w-xl font-bold font-display text-4xl leading-[0.96] tracking-[-0.04em] sm:text-5xl">
						Have a project in mind?
					</h2>
					<p className="mt-6 max-w-lg text-[var(--text-default)] text-lg leading-8">
						You do not need a finished brief. Start with the challenge, the
						ambition, or the question you are trying to answer. We will help
						shape the next step.
					</p>
					<ActionLink className="mt-8" href="/start-a-project">
						Start a Project
					</ActionLink>
					<div className="mt-16 border-border border-t pt-5">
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
				</div>
			</section>

			<section
				aria-labelledby="faq-title"
				className="mx-auto grid max-w-[1600px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-16 lg:py-24"
			>
				<div>
					<div className="flex items-center gap-2 font-mono text-primary text-xs uppercase tracking-[0.18em]">
						<HelpCircle className="size-4" />
						<span>Before we start</span>
					</div>
					<h2
						className="mt-4 max-w-md font-bold font-display text-4xl leading-[0.96] tracking-[-0.04em] sm:text-5xl"
						id="faq-title"
					>
						Questions worth answering early.
					</h2>
					<p className="mt-5 max-w-md text-[var(--text-default)] text-lg leading-8">
						A few practical answers about fit, timing, pricing, and ownership.
					</p>
					<p className="mt-8 max-w-md border-primary border-l-2 pl-4 text-muted-foreground text-sm leading-6">
						Have a custom requirement? Write directly to{" "}
						<a
							className="font-medium text-primary underline underline-offset-4"
							href={`mailto:${contact.email}`}
						>
							{contact.email}
						</a>
						.
					</p>
				</div>
				<div className="divide-y divide-border border-border border-t">
					{contactFaqs.map((faq, idx) => (
						<div
							className="grid gap-4 py-6 sm:grid-cols-[2rem_1fr]"
							key={faq.question}
						>
							<span className="font-mono text-primary text-xs">0{idx + 1}</span>
							<div>
								<h3 className="font-display font-semibold text-foreground text-xl">
									{faq.question}
								</h3>
								<p className="mt-3 max-w-2xl text-muted-foreground text-sm leading-6 sm:text-base">
									{faq.answer}
								</p>
							</div>
						</div>
					))}
				</div>
			</section>
		</main>
	);
}
