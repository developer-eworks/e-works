import type { Metadata } from "next";
import { StartProjectPage } from "@/components/website/start-project/start-project-page";
import { env } from "@/env";

export const metadata: Metadata = {
	title: "Start a Project | E-works",
	description:
		"Tell E-works about your next website, digital product, marketing, creative, or content project.",
};

export default function StartAProjectPage() {
	return (
		<StartProjectPage
			available={Boolean(
				env.DATABASE_URL ||
					(env.RESEND_API_KEY &&
						env.CONTACT_FROM_EMAIL &&
						env.CONTACT_TO_EMAIL),
			)}
		/>
	);
}
