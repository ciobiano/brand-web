import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import OrdioCaseStudy from "./_components/case-study";

// Ordio's one family: weight carries display vs body (ordio-v1 DESIGN.md §8).
const nunito = Nunito({
	subsets: ["latin"],
	weight: ["400", "600", "800", "900"],
	display: "swap",
});

export const metadata: Metadata = {
	title: "Ordio | Recordings into captioned videos",
	description:
		"Ordio turns voice recordings and podcast episodes into captioned videos timed word by word, using Whisper for transcription and GPT-4o-mini to find the clips worth posting.",
};

export default function OrdioPage() {
	return <OrdioCaseStudy fontClassName={nunito.className} />;
}
