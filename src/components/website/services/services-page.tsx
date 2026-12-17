import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import { ServicesGrid } from "@/components/website/services/services-grid";

export function ServicesPage() {
	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<section className="border-border border-b bg-[var(--surface-muted)]">
				<div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-16 lg:py-24">
					<div>
						<nav aria-label="Breadcrumb" className="mb-10 flex gap-3 text-sm">
							<Link className="underline-offset-4 hover:underline" href="/">
								Home
							</Link>
							<span aria-hidden="true">/</span>
							<span aria-current="page">Services</span>
						</nav>
						<h1 className="max-w-4xl text-balance font-bold font-display text-6xl leading-[0.92] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
							The right mix of capability for what comes next.
						</h1>
					</div>
					<p className="max-w-lg text-lg text-muted-foreground leading-8">
						From the first strategic question to the final interaction, we bring
						the disciplines that make digital growth useful.
					</p>
				</div>
			</section>
			<section
				aria-labelledby="services-list-title"
				className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-16 lg:py-32"
			>
				<div className="mb-12 flex items-end justify-between gap-8">
					<h2
						className="max-w-xl font-bold text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl"
						id="services-list-title"
					>
						Choose the pressure point.
					</h2>
					<p className="hidden max-w-sm text-muted-foreground leading-7 md:block">
						Each service can stand alone. The best work usually happens when the
						right few move together.
					</p>
				</div>
				<ServicesGrid />
			</section>
			<section className="mx-auto grid max-w-[1600px] gap-8 px-6 pb-32 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-end lg:px-16">
				<div>
					<h2 className="max-w-2xl font-bold text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl">
						Good work starts with the right question.
					</h2>
				</div>
				<ActionLink href="/start-a-project">
					Start a project <ArrowUpRight className="ml-2 size-4" />
				</ActionLink>
			</section>
		</main>
	);
}
