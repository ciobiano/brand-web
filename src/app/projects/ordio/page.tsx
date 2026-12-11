import type { Metadata } from "next";
import OrdioCaseStudy from "./_components/case-study";

export const metadata: Metadata = {
	title: "Ordio | Podcasts into captioned clips",
	description:
		"Ordio turns podcasts and voice recordings into short captioned clips, using Whisper for transcription and GPT-4o-mini to find the moments worth posting.",
};

export default function OrdioPage() {
	return <OrdioCaseStudy />;
}
