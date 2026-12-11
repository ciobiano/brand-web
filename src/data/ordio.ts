// Ordio case study content.
//
// Sourced from the Ordio repo (github.com/ciobiano/ordio-v1): README.md,
// CONTEXT.md, DESIGN.md, packages/engine/src/media/episodePlan.ts and
// apps/web/src/app/api/find-clips/route.ts. Only the "Role" fact is inferred.

export interface CaseStudyStep {
	title: string;
	body: string;
}

export interface CaseStudyLink {
	label: string;
	href: string;
}

export interface CaseStudyStat {
	value: string;
	label: string;
}

export interface OrdioCaseStudy {
	title: string;
	tagline: string;
	lead: string;
	facts: { label: string; value: string }[];
	problem: string[];
	steps: CaseStudyStep[];
	accuracy: {
		intro: string;
		stats: CaseStudyStat[];
		link: CaseStudyLink;
	};
	learned: string[];
	stack: string[];
	/** Set to a file in /public (e.g. "/assets/ordio/demo.mp4") to show the demo. */
	demoVideoSrc?: string;
	demoPoster?: string;
	/** Shown under the demo, e.g. to say it's a mock-up. */
	demoNote?: string;
	/** The one committing action on the page: gets Ordio's solid lime. */
	primaryLink: CaseStudyLink;
	links: CaseStudyLink[];
}

export const ordioCaseStudy: OrdioCaseStudy = {
	title: "Ordio",
	tagline: "Turn a recording into a video people will actually watch.",
	lead: "Ordio takes a voice recording, a podcast episode or the audio from a clip you already have, and gives you back a captioned video timed word by word. Record or upload, pick a look, export an MP4.",
	facts: [
		// Inferred: Ralph's repo, no other contributors named.
		{ label: "Role", value: "Design and engineering" },
		{ label: "Status", value: "Live at ordio.space" },
		{ label: "Built with", value: "Next.js, Convex, Whisper, GPT-4o-mini" },
	],
	problem: [
		"Audio doesn't travel on social platforms. Video does, and most of it gets watched on mute. So the captions end up being the product, and they have to land on the right word at the right time.",
		"Podcasts have it worse. An hour-long episode might have three moments worth posting, and finding them means listening back to the whole thing.",
	],
	steps: [
		{
			title: "Capture",
			body: "Speak into the mic or drop in a file. Fourteen audio formats work, plus mp4, mov, mkv and webm. For video, the audio track gets pulled out before decode.",
		},
		{
			title: "Transcribe, word by word",
			body: "Live captions stream while you record, but they're throwaway. The real pass sends the finished recording to Whisper for word-level timestamps, because a transcript that's perfect and 400ms out of sync is still broken.",
		},
		{
			title: "Long episodes",
			body: "Anything over 15 minutes goes down the episode pipeline. It gets cut into roughly 10-minute chunks, at a pause so no word gets sliced, and each chunk goes to Whisper on its own. That keeps every request under Whisper's 25MB limit, for episodes up to 90 minutes.",
		},
		{
			title: "Clip Finder",
			body: "GPT-4o-mini reads the transcript one sentence per line and proposes up to three moments of 30 to 60 seconds. Strong claims, emotional peaks, punchlines. Then the code snaps each one to sentence boundaries and trims the \"so, um\" off the start. If the model returns trash, it falls back to the loudest 45-second windows.",
		},
		{
			title: "Render and export",
			body: "Everything from here runs in the browser. Each frame is drawn from the waveform, the words, the style and the time, so the preview and the exported MP4 come out identical. WebCodecs encodes it, with ffmpeg.wasm as the fallback for Safari.",
		},
	],
	accuracy: {
		intro: "Captioning tools love to say they capture your voice. Nobody shares numbers, and most of us don't sound like a US or UK narrator. So I measured it, accented speech included.",
		stats: [
			{ value: "90.9%", label: "word accuracy overall" },
			{ value: "84.1%", label: "on quiet African-accented speech" },
			{ value: "20", label: "test recordings, four of them my own voice" },
		],
		link: {
			label: "Read: You can't unit-test a speech model",
			href: "https://ordio.space/writing/you-cant-unit-test-a-speech-model",
		},
	},
	learned: [
		"The first eval run caught a silent truncation on long audio, a wrong reference inside LibriSpeech itself, and two wrong references of my own.",
		"Honestly, the bigger gap is timing. Word error rate measures text, so a transcript can score perfect with every word out of sync. That eval isn't built yet.",
	],
	stack: ["Next.js", "React", "Convex", "Whisper", "GPT-4o-mini", "WebCodecs", "Modal"],
	// Made by Claude: a silent motion mock-up of the flow (Clip Finder, word-by-word
	// captions, export), not a screen recording. The episode length, timestamps and
	// caption line are illustrative. Swap in a real recording when there is one.
	demoVideoSrc: "/assets/ordio/ordio-demo.mp4",
	demoPoster: "/assets/ordio/ordio-demo-poster.jpg",
	// The clip carries its own "not a screen recording" label, so no note here.
	demoNote: undefined,
	primaryLink: { label: "Try Ordio", href: "https://ordio.space" },
	links: [{ label: "Code on GitHub", href: "https://github.com/ciobiano/ordio-v1" }],
};
