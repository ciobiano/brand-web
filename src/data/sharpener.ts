// Sharpener case study content.
//
// Sourced from the Sharpener repo (github.com/ciobiano/sharpener): README.md,
// PROGRESS.md, Cargo.toml, site/src/lib/site.ts and the git log, plus the
// "Sharpener Logo Studies" canvas for the brand. Commit counts are from
// `git shortlog` on main as of 2026-12-10.

import type { CaseStudyLink, CaseStudyStat, CaseStudyStep } from "./ordio";

export interface SharpenerCaseStudy {
	title: string;
	tagline: string;
	lead: string;
	facts: { label: string; value: string }[];
	origin: string[];
	added: CaseStudyStep[];
	agents: string[];
	stats: CaseStudyStat[];
	brand: string[];
	stack: string[];
	demoVideoSrc: string;
	demoPoster: string;
	iconSrc: string;
	/** The one committing action on the page: gets Sharpener's solid blue. */
	primaryLink: CaseStudyLink;
	links: CaseStudyLink[];
}

export const sharpenerCaseStudy: SharpenerCaseStudy = {
	title: "Sharpener",
	tagline: "Keep the rough work in view.",
	lead: "Sharpener is a free design and whiteboard app for Mac. User flows, sticky notes and editable screens sit on one infinite canvas, and every project saves as a plain folder on your Mac.",
	facts: [
		{ label: "Role", value: "Maintainer, product, brand" },
		{ label: "Status", value: "1.0.0, free for Mac" },
		{ label: "Built with", value: "Rust, wgpu, winit, egui" },
	],
	origin: [
		"Sharpener started as a fork of Sketch, an open-source app by Michael Shimeles that rebuilt how Paper behaves, clean-room, in Rust. No Paper code or assets are in it.",
		"I took the fork, gave it a name and a brand, and kept building. It's mine to ship now, but the canvas engine underneath is his work and the README says so.",
	],
	added: [
		{
			title: "A style panel that does real CSS",
			body: "Outline, per-side borders, box, drop and inner shadows, layer and backdrop filters, text stroke. Laid out like Figma's UI3, and the same styles export to SVG and PDF.",
		},
		{
			title: "Design tokens",
			body: "Named colours, sizes and type styles in a Tokens panel. Link a layer's property to a token from the inspector and it updates when the token changes.",
		},
		{
			title: "Prototypes",
			body: "Play a frame as an interactive prototype and click through to the next one.",
		},
		{
			title: "Video export",
			body: "Record any layer to an H.264 MP4 on macOS. Frames spool to disk as compressed deltas, so long recordings don't eat memory.",
		},
		{
			title: "A real Mac app",
			body: "Universal build for Apple Silicon and Intel, signed and notarized, with Sparkle checking for updates once a day.",
		},
	],
	agents: [
		"Sharpener runs an MCP server, so an agent like Claude Code can draw on the canvas while you watch. Every agent edit is one undo step.",
		"I added comments that people and agents both work through. Mention @Claude Code on the canvas and the comment goes straight to that agent's session. You can hold comments until you hit Send, or send them right away.",
	],
	stats: [
		{ value: "113", label: "of the repo's 183 commits are mine" },
		{ value: "1.0.0", label: "shipped on 10 December 2026" },
		{ value: "macOS 11+", label: "one download for Apple Silicon and Intel" },
	],
	brand: [
		"The mark is one block cut in two along a single blade, the pieces slid apart. Blue and ink at rest. Pink only shows where the cut is being shown.",
		"Every colour comes from the app's own theme, so the icon, the site and the canvas all agree.",
	],
	stack: ["Rust", "wgpu", "winit", "egui", "lyon", "MCP", "Sparkle", "SvelteKit"],
	// A real screen recording of Sharpener in light mode: sketching a wireframe,
	// then asking Claude Code for a page. The project open in it is this site,
	// under its old template name.
	demoVideoSrc: "/assets/sharpener/sharpener-demo.mp4",
	demoPoster: "/assets/sharpener/sharpener-demo-poster.jpg",
	iconSrc: "/assets/sharpener/sharpener-icon.svg",
	primaryLink: {
		label: "Download for Mac",
		href: "https://github.com/ciobiano/sharpener/releases/download/v1.0.0/Sharpener.dmg",
	},
	links: [{ label: "Code on GitHub", href: "https://github.com/ciobiano/sharpener" }],
};
