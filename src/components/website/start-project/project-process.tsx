import { Check } from "lucide-react";
import { contactSteps } from "@/data/website/start-project";

export function ProjectProcess() {
	return (
		<section
			aria-labelledby="project-process-title"
			className="border-border border-y bg-surface-muted/50"
		>
			<div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
				<div className="max-w-2xl">
					<span className="font-mono text-primary text-xs uppercase tracking-[0.18em]">
						Transparent workflow
					</span>
					<h2
						className="mt-4 font-bold font-display text-4xl leading-[0.96] tracking-[-0.04em] sm:text-5xl"
						id="project-process-title"
					>
						What happens after you reach out
					</h2>
					<p className="mt-5 max-w-xl text-[var(--text-default)] text-lg leading-8">
						A simple, useful process from first conversation to a roadmap you
						can act on.
					</p>
				</div>
				<div className="mt-14 grid border-border border-t sm:grid-cols-3">
					{contactSteps.map((step) => (
						<div
							className="border-border border-b py-7 sm:border-r sm:border-b-0 sm:px-6 sm:last:border-r-0 sm:last:pr-0 sm:first:pl-0"
							key={step.step}
						>
							<div className="flex items-center justify-between gap-4">
								<span className="font-mono text-primary text-sm">
									{step.step}
								</span>
								<span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wide">
									{step.timeframe}
								</span>
							</div>
							<h3 className="mt-8 font-display font-semibold text-foreground text-xl">
								{step.title}
							</h3>
							<p className="mt-3 text-muted-foreground text-sm leading-6">
								{step.description}
							</p>
							<div className="mt-7 flex items-center gap-2 text-muted-foreground text-xs">
								<Check className="size-4 text-secondary" />
								<span>Zero-obligation exploratory phase</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
