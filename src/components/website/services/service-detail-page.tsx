import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import {
	getRelatedServices,
	type ServiceOffering,
} from "@/data/website/services";

const accentClasses = {
	blue: "bg-[var(--primary)] text-white",
	lime: "bg-[var(--secondary)] text-[var(--text-strong)]",
	navy: "bg-[var(--text-strong)] text-white",
} as const;

export function ServiceDetailPage({ service }: { service: ServiceOffering }) {
	const relatedServices = getRelatedServices(service.id);

	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<section className={`${accentClasses[service.accent]} overflow-hidden`}>
				<div className="relative mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
					<div
						aria-hidden="true"
						className="absolute -right-24 -bottom-40 size-[28rem] rounded-full border-[44px] border-current/20"
					/>
					<Link
						className="relative inline-flex items-center gap-2 font-semibold text-sm underline-offset-4 hover:underline"
						href="/services"
					>
						<ArrowLeft className="size-4" /> All services
					</Link>
					<div className="relative mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
						<h1 className="max-w-4xl text-balance font-bold font-display text-6xl leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
							{service.title}
						</h1>
						<div>
							<p className="max-w-xl text-lg leading-8 opacity-85">
								{service.intro}
							</p>
							<ActionLink
								className="mt-8 border-current bg-transparent text-current hover:bg-white/10"
								href="/start-a-project"
								variant="outline"
							>
								Talk about your project <ArrowUpRight className="ml-2 size-4" />
							</ActionLink>
						</div>
					</div>
				</div>
			</section>
			<section className="mx-auto grid max-w-[1600px] gap-16 px-6 py-20 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16 lg:py-32">
				<div>
					<p className="font-semibold text-muted-foreground text-sm uppercase tracking-[0.16em]">
						What we do
					</p>
					<h2 className="mt-5 max-w-md font-bold text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl">
						Capability with a point of view.
					</h2>
				</div>
				<ul className="divide-y divide-border border-border border-t">
					{service.capabilities.map((capability) => (
						<li className="flex gap-5 py-6 text-xl leading-7" key={capability}>
							<span className="mt-1 grid size-6 shrink-0 place-items-center bg-[var(--secondary)] text-[var(--text-strong)]">
								<Check className="size-4" />
							</span>
							{capability}
						</li>
					))}
				</ul>
			</section>
			<section className="bg-[var(--surface-muted)]">
				<div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-16 lg:py-28">
					<div>
						<p className="font-semibold text-muted-foreground text-sm uppercase tracking-[0.16em]">
							The result
						</p>
						<h2 className="mt-5 max-w-xl font-bold text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl">
							Useful momentum, not more activity.
						</h2>
					</div>
					<div>
						<p className="max-w-lg text-lg text-muted-foreground leading-8">
							{service.fit}
						</p>
						<ul className="mt-10 space-y-5">
							{service.outcomes.map((outcome) => (
								<li
									className="border-border border-t pt-5 text-lg"
									key={outcome}
								>
									{outcome}
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>
			<section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-16 lg:py-32">
				<div className="border-[var(--text-strong)] border-t pt-8">
					<p className="font-semibold text-muted-foreground text-sm uppercase tracking-[0.16em]">
						Keep exploring
					</p>
					<div className="mt-8 grid gap-3 md:grid-cols-3">
						{relatedServices.map((related) => (
							<Link
								className="group flex min-h-40 flex-col justify-between border border-border bg-white p-6 transition-colors hover:bg-[var(--primary)] hover:text-white"
								href={`/services/${related.id}`}
								key={related.id}
							>
								<span className="font-bold text-2xl leading-none tracking-[-0.03em]">
									{related.title}
								</span>
								<span className="flex items-center justify-between text-sm">
									Explore service{" "}
									<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
								</span>
							</Link>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
