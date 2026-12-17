import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action";
import { type CompanyPage, companyPages } from "@/data/website/company";

export function CompanyDetailPage({ page }: { page: CompanyPage }) {
	return (
		<main className="relative isolate z-10 min-h-screen bg-background text-foreground">
			<header className="border-border border-b bg-[var(--surface-muted)]">
				<div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
					<Link
						className="inline-flex items-center gap-2 font-semibold text-sm underline-offset-4 hover:text-primary hover:underline"
						href="/company"
					>
						<ArrowLeft className="size-4" /> Company
					</Link>
					<div className="mt-20 max-w-4xl">
						<p className="font-mono text-primary text-xs uppercase tracking-[0.18em]">
							{page.navigationLabel}
						</p>
						<h1 className="mt-6 text-balance font-bold font-display text-6xl leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
							{page.title}
						</h1>
						<p className="mt-8 max-w-2xl text-muted-foreground text-xl leading-8">
							{page.description}
						</p>
					</div>
				</div>
			</header>
			<section className="mx-auto grid max-w-[1200px] gap-16 px-6 py-20 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:px-16 lg:py-32">
				<aside className="lg:sticky lg:top-28 lg:self-start">
					<p className="font-mono text-muted-foreground text-xs uppercase tracking-[0.18em]">
						Company
					</p>
					<nav
						aria-label="Company pages"
						className="mt-5 divide-y divide-border border-border border-t"
					>
						{companyPages.map((item) => (
							<Link
								className={`block py-4 text-sm transition-colors hover:text-primary ${item.slug === page.slug ? "font-semibold text-primary" : "text-muted-foreground"}`}
								href={`/company/${item.slug}`}
								key={item.slug}
							>
								{item.navigationLabel}
							</Link>
						))}
					</nav>
				</aside>
				<div className="max-w-2xl">
					<p className="mb-12 text-muted-foreground text-xl leading-8">
						{page.intro}
					</p>
					{page.sections.map((section) => (
						<section
							className="border-border border-t py-8 first:border-t-0 first:pt-0"
							key={section.heading}
						>
							<h2 className="font-bold font-display text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
								{section.heading}
							</h2>
							<p className="mt-5 text-lg text-muted-foreground leading-8">
								{section.body}
							</p>
						</section>
					))}
					<ActionLink className="mt-8" href={page.ctaHref}>
						{page.ctaLabel} <ArrowUpRight className="ml-2 size-4" />
					</ActionLink>
				</div>
			</section>
			<section className="mx-auto max-w-[1200px] px-6 pb-24 sm:px-10 lg:px-16">
				<div className="border-[var(--text-strong)] border-t pt-8">
					<Link
						className="inline-flex items-center gap-2 font-semibold text-sm hover:text-primary"
						href="/company"
					>
						<ArrowLeft className="size-4" /> Back to company
					</Link>
				</div>
			</section>
		</main>
	);
}
