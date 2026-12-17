import type { Metadata } from "next";
import { ContactPage } from "@/components/website/contact/contact-page";

export const metadata: Metadata = {
	title: "Contact Us | E-works",
	description:
		"Talk to E-works about your next website, digital product, marketing, creative, or content project.",
};

export default function ContactUsPage() {
	return <ContactPage />;
}
