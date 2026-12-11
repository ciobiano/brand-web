import type { Metadata } from "next";
import OrdioCaseStudy from "./_components/case-study";

export const metadata: Metadata = {
	title: "Ordio | Recordings into captioned videos",
	description:
		"Ordio turns voice recordings and podcast episodes into captioned videos timed word by word, using Whisper for transcription and GPT-4o-mini to find the clips worth posting.",
};

export default function OrdioPage() {
	return <OrdioCaseStudy />;
}
