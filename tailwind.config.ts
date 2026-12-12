import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/soul/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			backgroundImage: {
				"gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
				"gradient-conic":
					"conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
			},
			fontFamily: {
				sans: ["var(--font-inter)", "Helvetica", "Arial", "sans-serif"],
				athletics: [
					"Athletics",
					"Inter",
					"Helvetica",
					"Arial",
					"sans-serif",
				],
			},
			colors: {
				"kainé-white": "#ffffff",
				"kainé-black": "#101114",
				"kainé-gray": "#929296",
				"kainé-red": "rgb(var(--kainé-red) / <alpha-value>)",
				// Light-page tokens (see design system README → Colour)
				"kainé-charcoal": "#1f2126", // button-fill
				"kainé-charcoal-hover": "#141618", // button-fill-hover
				"kainé-soft": "#f5f7f6", // canvas-soft
				"kainé-muted": "#e8ebe9", // surface-muted
				"kainé-ink-muted": "#525252", // ink-muted (was neutral-600)
				"kainé-ink-subtle": "#6a6a6a", // ink-subtle: AA (4.5:1+) on every light ground
				"kainé-line": "#e5e5e5", // line (was neutral-200)
				"kainé-highlight": "#c084fc", // interaction accent (purple)
				// Case-card accents: card grounds only, always with kainé-black text
				"case-coral": "#d9613a",
				"case-blush": "#f2acac",
				"case-butter": "#fedd93",
				"case-teal": "#81b7bf",
				"case-lavender": "#e8e0f0",
				// Ordio's own brand (ordio-v1 DESIGN.md, "ACID"): one ink, one paper,
				// one lime. Lime marks the chosen value or the one commit, nothing else.
				ordio: {
					ink: "#0a0b0a",
					subtle: "#101110",
					"surface-1": "#141517",
					"surface-2": "#1c1d20",
					"surface-3": "#26282b",
					paper: "#f4f5ef",
					lime: "#c6ff3d",
					info: "#6be0ff",
				},
				// Sharpener's own colours (Sharpener Logo Studies, "Brand rules"): one blue,
				// one ink, the canvas greys, and pink only where the cut or a guide shows.
				sharpener: {
					blue: "#1447e6",
					"blue-light": "#2b7fff",
					ink: "#1d1d1f",
					paper: "#fafafa",
					canvas: "#e9e9ef",
					dots: "#cfcfd8",
					pink: "#f22f7a",
				},
			},
			animation: {
				"scroll-hint": "scroll 2s ease-in-out infinite",
				// Durations and curves follow the motion vocabulary (src/lib/motion.ts).
				"fade-in-up": "fade-in-up 600ms cubic-bezier(0.23, 1, 0.32, 1) forwards",
				"scale-in": "scale-in 250ms cubic-bezier(0.23, 1, 0.32, 1) forwards",
				"slide-down": "slide-down 700ms cubic-bezier(0.77, 0, 0.175, 1) forwards",
				"marquee-soft": "marquee-soft 40s linear infinite",
			},
			keyframes: {
				scroll: {
					"0%, 100%": { transform: "translateY(0)" },
					"50%": { transform: "translateY(8px)" },
				},
				"fade-in-up": {
					"0%": {
						opacity: "0",
						transform: "translateY(24px)",
					},
					"100%": {
						opacity: "1",
						transform: "translateY(0)",
					},
				},
				"scale-in": {
					"0%": {
						opacity: "0",
						transform: "scale(0.95)",
					},
					"100%": {
						opacity: "1",
						transform: "scale(1)",
					},
				},
				"slide-down": {
					"0%": { transform: "translateY(0)" },
					"100%": { transform: "translateY(-100%)" },
				},
				"marquee-soft": {
					"0%": { transform: "translateX(0)" },
					"100%": { transform: "translateX(-50%)" },
				},
			},
			// Easing tokens (Motion.md). `ease-out` and `ease-in-out` replace
			// Tailwind's weak built-in curves; `ease-soft-overshoot` replaces the
			// old `kainé-bounce` (cursor morphs and the button bullet only).
			transitionTimingFunction: {
				out: "cubic-bezier(0.23, 1, 0.32, 1)",
				"in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
				overlay: "cubic-bezier(0.85, 0, 0.15, 1)",
				"soft-overshoot": "cubic-bezier(0.34, 1.3, 0.64, 1)",
				"kainé-ease": "cubic-bezier(0.25, 0.1, 0.25, 1)",
			},
			spacing: {
				"1205": "1205px", // kainé hero height
			},
			fontSize: {
				// hero: the home wordmark only. 353.4px max, shrinks with the viewport.
				"kainé-hero": [
					"clamp(5.5rem, 26vw, 22.0875rem)",
					{ lineHeight: "0.9", letterSpacing: "-0.025em" },
				],
				// display: page titles (Projects, Journal, Agency, footer, contact "Hello!")
				display: [
					"clamp(4.5rem, 16vw, 14rem)",
					{ lineHeight: "0.85", letterSpacing: "-0.025em" },
				],
				// lead: intro statements, 20px on phones up to 28px
				lead: [
					"clamp(1.25rem, 2.5vw, 1.75rem)",
					{ lineHeight: "1.2", letterSpacing: "-0.01em" },
				],
				"3xl": [
					"32px",
					{
						lineHeight: "32px",
						letterSpacing: "-0.64px",
					},
				],
			},
			letterSpacing: {
				"kainé-tight": "-0.025em",
				tag: "0.12em",
			},
		},
	},
	plugins: [],
};

export default config;
