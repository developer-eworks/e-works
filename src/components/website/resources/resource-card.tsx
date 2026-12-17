import Link from "next/link";
import type { Resource } from "@/data/website/resources";

export function ResourceCard({
	resource,
	featured = false,
}: {
	resource: Resource;
	featured?: boolean;
}) {
	return (
		<article
			className={`group flex flex-col justify-between border-border border-t pt-5 ${featured ? "min-h-72" : "min-h-56"}`}
		>
			<div>
				<div className="flex items-center justify-between gap-4 text-muted-foreground text-sm">
					<span className="font-semibold text-primary">{resource.label}</span>
					<span>{resource.readTime}</span>
				</div>
				<h2
					className={`mt-7 max-w-2xl font-bold leading-[0.98] tracking-[-0.04em] transition-colors group-hover:text-primary ${featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}
				>
					<Link href={`/resources/${resource.slug}`}>{resource.title}</Link>
				</h2>
				<p className="mt-5 max-w-xl text-muted-foreground leading-7">
					{resource.excerpt}
				</p>
			</div>
			<Link
				className="mt-8 inline-flex w-fit items-center gap-2 font-semibold text-sm underline-offset-4 hover:text-primary hover:underline"
				href={`/resources/${resource.slug}`}
			>
				Read {resource.label.toLowerCase()} <span aria-hidden="true">→</span>
			</Link>
		</article>
	);
}
