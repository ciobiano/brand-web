// Ordio case study content.
//
// Confirmed by Ralph (via the project brief): Ordio turns podcasts and voice
// recordings into captioned short clips, it has an AI Clip Finder built on
// Whisper and GPT-4o-mini, and it has a transcription pipeline for long episodes.
//
// Anything marked GUESS below is Claude's wording of how it probably works.
// Ralph should confirm or correct each one before this goes live.

export interface CaseStudyStep {
	title: string;
	body: string;
}

export interface CaseStudyLink {
	label: string;
	href: string;
}

export interface OrdioCaseStudy {
	title: string;
	lead: string;
	facts: { label: string; value: string }[];
	problem: string[];
	steps: CaseStudyStep[];
	stack: string[];
	learned: string[];
	/** Set to a file in /public (e.g. "/assets/ordio/demo.mp4") to show the demo. */
	demoVideoSrc?: string;
	demoPoster?: string;
	links: CaseStudyLink[];
}

export const ordioCaseStudy: OrdioCaseStudy = {
	title: "Ordio",
	lead: "Ordio turns podcasts and voice recordings into short clips with captions on. You drop in an episode, it finds the moments worth posting, and it hands them back ready to go.",
	facts: [
		// GUESS: role and status. Add the year once confirmed.
		{ label: "Role", value: "Design and engineering" },
		{ label: "Type", value: "AI product" },
		{ label: "Built with", value: "Whisper, GPT-4o-mini" },
	],
	problem: [
		// GUESS: framing of the problem, written from the product description.
		"A long episode usually has a handful of moments people would actually share. Finding them means listening back to the whole thing, scrubbing, trimming, and typing captions by hand.",
		"Honestly, most people skip that part. So the episode goes out once and the best bits never get seen on the platforms where clips do the work.",
	],
	steps: [
		{
			title: "Transcribe the whole episode",
			// GUESS: chunking and word-level timestamps.
			body: "Long recordings go through a transcription pipeline built on Whisper. The audio gets split into chunks, each chunk is transcribed, then it all gets stitched back together with timestamps, so an hour-long episode doesn't fall over halfway.",
		},
		{
			title: "Find the clips",
			// GUESS: what the Clip Finder looks for.
			body: "The AI Clip Finder reads the transcript with GPT-4o-mini and picks out segments that stand on their own. A strong opinion, a story with an ending, a line that lands without the five minutes before it.",
		},
		{
			title: "Cut and caption",
			// GUESS: output formats.
			body: "Each pick comes back as a short vertical clip with captions timed to the words. Ready for TikTok, Reels or Shorts without opening an editor.",
		},
	],
	stack: ["Whisper", "GPT-4o-mini"],
	learned: [
		// GUESS: lessons. Replace with what actually happened.
		"GPT-4o-mini does a good job picking moments, and it's cheap enough to run on every upload. Mind you, it's only as good as the timestamps you feed it, so most of the work ended up on the transcription side.",
	],
	demoVideoSrc: undefined,
	demoPoster: "/assets/ordio/ordio-cover.jpg",
	// Add the live app and repo here when they're ready to share.
	links: [],
};
