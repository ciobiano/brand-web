import {
	CaseStudy,
	Client,
	CompanyInfo,
	FooterLinkGroup,
	HeroImage,
	JournalCardPreview,
	JournalEntry,
	JournalTagFilter,
	LogoSize,
	MapConfig,
	NavigationItem,
	Project,
	ProjectTagFilter,
	Service,
	SocialLink,
	TeamMember,
} from "./types";

const HERO_IMAGE_SEED = 42;
const HERO_IMAGE_LIMIT = 16;

const heroImagePool: readonly HeroImage[] = [
	{
		// 3840×2880, content kept inside the centre square so phone (square) cards don't crop it.
		src: "/assets/ordio/ordio-hero.png",
		alt: "Ordio: an audio waveform with one chosen clip highlighted and a caption",
		link: "/projects/ordio",
	},
	{
		// 3840×2880, content kept inside the centre square so phone (square) cards don't crop it.
		src: "/assets/sharpener/sharpener-cover.png",
		alt: "Sharpener: the app icon over a canvas with a hand-drawn wireframe",
		link: "/projects/sharpener",
	},
	{
		src: "/assets/tote-bag-mockup.jpg",
		alt: "Minimalist tote bag mockup with geometric shapes",
	},
	{
		src: "/assets/pottery-workshop-moodboard.jpg",
		alt: "Moodboard for a pottery workshop with earthy tones",
	},
	{
		src: "/assets/archiving-history-collage.jpg",
		alt: "Collage of historical archiving documents and photos",
	},
	{
		src: "/assets/photography-education-magazine.jpg",
		alt: "Open magazine layout featuring photography education",
	},
	{
		src: "/assets/solar-energy-dashboard-ui.jpeg",
		alt: "Clean solar energy monitoring dashboard UI",
	},
	{
		src: "/assets/lagos-street-vibe.jpg",
		alt: "Vibrant street scene from Lagos with local life",
	},
	{
		src: "/assets/red-macrame-bag.jpg",
		alt: "Close-up of a handcrafted red macrame bag",
	},
	{
		src: "/assets/street-fashion-orange.jpg",
		alt: "Modern street fashion photography in bright orange",
	},
	{
		src: "/assets/caribou-coffee-branding.jpg",
		alt: "Coffee packaging and brand materials",
	},
	{
		src: "/assets/cultural-procession-costumes.jpg",
		alt: "Traditional costumes at a cultural procession",
	},
	{
		src: "/assets/minimal-app-ui-showcase.jpg",
		alt: "Showcase of a minimalist app user interface",
	},
	
	{
		src: "/assets/aesthetic-collage-moodboard.jpg",
		alt: "Curated aesthetic moodboard with various textures",
	},
	{
		src: "/assets/digital-designer-portfolio-ui.jpg",
		alt: "Clean portfolio UI for a digital designer",
	},
	{
		src: "/assets/mighty-killers-hoodie-mockup.jpg",
		alt: "Printed streetwear hoodie mockup",
	},
];

const createSeededRandom = (seed: number) => () => {
	const x = Math.sin(seed++) * 10000;
	return x - Math.floor(x);
};

const deterministicShuffle = <T,>(items: readonly T[], seed: number): T[] => {
	const random = createSeededRandom(seed);
	const copy = [...items];

	for (let i = copy.length - 1; i > 0; i -= 1) {
		const j = Math.floor(random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}

	return copy;
};

export const heroImages: HeroImage[] = deterministicShuffle(
	heroImagePool,
	HERO_IMAGE_SEED
).slice(0, HERO_IMAGE_LIMIT);

export const allHeroImages = heroImagePool;

export const getHeroImages = (count: number = HERO_IMAGE_LIMIT): HeroImage[] =>
	deterministicShuffle(heroImagePool, HERO_IMAGE_SEED).slice(0, count);

export const projectsData: Project[] = [
	{
		id: "ordio",
		accentColor: "ordio",
		title: "Ordio",
		subtitle: "Captions and clips from long recordings",
		info: "Voice and podcast episodes into captioned videos",
		description:
			"Word-timed captions and a Clip Finder for postable moments. Next.js, TypeScript, Convex. Whisper + GPT-4o-mini. Active since Feb 2026.",
		tags: ["Product", "AI", "Audio"],
		imageSrc: "/assets/ordio/ordio-cover.png",
		imageAlt: "Audio waveform with one chosen clip highlighted and a caption under it",
		href: "/projects/ordio",
	},
	{
		id: "sharpener",
		accentColor: "sharpener",
		title: "Sharpener",
		subtitle: "A design and whiteboard app for Mac",
		info: "Flows, notes and editable screens on one canvas",
		description:
			"A free, native Mac app for design and whiteboarding. Rust, wgpu and egui. Projects save as plain folders. Version 1.0.0 shipped Dec 2026.",
		tags: ["Product", "Design tool", "Rust"],
		imageSrc: "/assets/sharpener/sharpener-cover.png",
		imageAlt: "The Sharpener icon over the app's window, with a hand-drawn wireframe on the canvas, on Sharpener blue",
		href: "/projects/sharpener",
	},
	// Sample projects: placeholders until real case studies are added. Names are
	// generic on purpose so none of them reads as real client work.
	{
		id: "coffee-roaster-identity",
		accentColor: "accent-1",
		title: "Coffee Roaster Identity",
		subtitle: "Sample project",
		sample: true,
		info: "Packaging and identity for a small-batch roaster",
		description:
			"A placeholder for a brand case study: logo, packaging and a colour system built around the brewing ritual.",
		tags: ["Branding", "Packaging"],
		imageSrc: "/assets/caribou-coffee-branding.jpg",
		imageAlt: "Coffee packaging and brand materials laid out on a table",
		href: "#",
	},
	{
		id: "solar-dashboard",
		accentColor: "accent-2",
		title: "Solar Energy Dashboard",
		subtitle: "Sample project",
		sample: true,
		info: "Turning solar output data into a readable dashboard",
		description:
			"A placeholder for a product case study: charts and status views that make energy data quick to scan.",
		tags: ["Product", "Web"],
		imageSrc: "/assets/solar-energy-dashboard-ui.jpeg",
		imageAlt: "Solar energy monitoring dashboard on a phone screen",
		href: "#",
	},
	{
		id: "streetwear-label",
		accentColor: "accent-3",
		title: "Streetwear Label",
		subtitle: "Sample project",
		sample: true,
		info: "Visual direction for an independent clothing label",
		description:
			"A placeholder for a graphic design case study: merch, type and imagery for a community-led label.",
		tags: ["Branding", "Graphic Design"],
		imageSrc: "/assets/mighty-killers-hoodie-mockup.jpg",
		imageAlt: "Front and back of a dark green printed hoodie",
		href: "#",
	},
	{
		id: "design-education-magazine",
		accentColor: "accent-4",
		title: "Design Education Magazine",
		subtitle: "Sample project",
		sample: true,
		info: "An editorial layout about learning to see",
		description:
			"A placeholder for an editorial case study: a quiet grid that lets photography carry the pages.",
		tags: ["Editorial"],
		imageSrc: "/assets/photography-education-magazine.jpg",
		imageAlt: "Open magazine spread with photography and text",
		href: "#",
	},
	{
		id: "skincare-content",
		accentColor: "accent-1",
		title: "Skincare Social Content",
		subtitle: "Sample project",
		sample: true,
		info: "Mobile-first content for a natural skincare brand",
		description:
			"A placeholder for a content case study: short, unscripted posts designed for the phone screen.",
		tags: ["Content"],
		imageSrc: "/assets/bare-minerals-social-ui.jpg",
		imageAlt: "Hand holding a phone showing a skincare social post",
		href: "#",
	},
	{
		id: "lagos-living",
		accentColor: "accent-2",
		title: "Lagos Living",
		subtitle: "Sample project",
		sample: true,
		info: "A photo essay about the city's daily rhythm",
		description:
			"A placeholder for a storytelling case study: street photography and texture from Lagos, Nigeria, as an interactive essay.",
		tags: ["Editorial", "Web"],
		imageSrc: "/assets/lagos-street-vibe.jpg",
		imageAlt: "Busy street scene in Lagos",
		href: "#",
	},
	{
		id: "heritage-archive",
		accentColor: "accent-3",
		title: "Heritage Archive",
		subtitle: "Sample project",
		sample: true,
		info: "An identity system for a digital archive",
		description:
			"A placeholder for an identity case study: a modular system for organising historical documents online.",
		tags: ["Branding", "Editorial"],
		imageSrc: "/assets/archiving-history-collage.jpg",
		imageAlt: "Collage of historical documents and photographs",
		href: "#",
	},
	{
		id: "arts-festival",
		accentColor: "accent-4",
		title: "Arts Festival Identity",
		subtitle: "Sample project",
		sample: true,
		info: "A geometric identity for a regional arts festival",
		description:
			"A placeholder for a branding case study: a visual language built from local architectural patterns.",
		tags: ["Branding", "Graphic Design"],
		imageSrc: "/assets/sharjah-tote-bag-orange.jpg",
		imageAlt: "Orange tote bag printed with a geometric pattern",
		href: "#",
	},
	{
		id: "studio-planner",
		accentColor: "accent-1",
		title: "Studio Planner",
		subtitle: "Sample project",
		sample: true,
		info: "A project tool for small creative teams",
		description:
			"A placeholder for a product case study: planning, status and handoff in one calm interface.",
		tags: ["Product", "Web"],
		imageSrc: "/assets/project-management-ui.jpg",
		imageAlt: "Project management interface with task lists and a timeline",
		href: "#",
	},
	{
		id: "layout-editor",
		accentColor: "accent-2",
		title: "Layout Editor",
		subtitle: "Sample project",
		sample: true,
		info: "A fast editor for precise layouts",
		description:
			"A placeholder for a product case study: fine control over layout without slowing the browser down.",
		tags: ["Product", "Experiment"],
		imageSrc: "/assets/app-editor-interface.jpg",
		imageAlt: "Visual editor with layout controls in a side panel",
		href: "#",
	},
];

/** Real work only. Sample projects stay in projectsData but are never shown. */
export const publishedProjects: Project[] = projectsData.filter(
	(project) => !project.sample
);

export const projectTags = [
	"Show all",
	"AI",
	"Design tool",
	"Rust",
	"Audio",
	"Branding",
	"Graphic Design",
	"Editorial",
	"Packaging",
	"Content",
	"Web",
	"Product",
	"Experiment",
] satisfies ReadonlyArray<ProjectTagFilter>;

export const journalTags = [
	"Process",
	"Design",
	"Motion",
	"Design Systems",
	"Accessibility",
	"Interaction",
	"Typography",
	"Mobile",
	"Performance",
	"Books",
	"References",
	"Case Study",
	"Culture",
] satisfies ReadonlyArray<JournalTagFilter>;

export const journalEntries: JournalEntry[] = [
	// Sample posts: placeholders until real writing is published.
	{
		id: "design-in-the-browser",
		title: "Why I design in the browser",
		summary: "Notes on moving from static mockups to working prototypes.",
		tags: ["Process", "Design"],
		imageSrc: "/assets/journal/journal-01.jpg",
		imageAlt: "Whiteboard planning session with sticky notes",
		href: "#",
	},
	{
		id: "motion-that-explains",
		title: "Motion that explains, not decorates",
		summary: "When an animation earns its place, and when it gets in the way.",
		tags: ["Motion", "Interaction"],
		imageSrc: "/assets/journal/journal-02.jpg",
		imageAlt: "Designer sketching concepts at a desk",
		href: "#",
	},
	{
		id: "design-system-for-one",
		title: "A design system for one",
		summary: "Tokens, type and spacing rules for a personal portfolio.",
		tags: ["Design Systems", "Design"],
		imageSrc: "/assets/journal/journal-03.jpg",
		imageAlt: "Abstract visualisation of a connected network",
		href: "#",
	},
	{
		id: "easing-curves",
		title: "The easing curves I keep using",
		summary: "A handful of curves that cover almost every interface animation.",
		tags: ["Motion"],
		imageSrc: "/assets/journal/journal-04.jpg",
		imageAlt: "People talking around a meeting table",
		href: "#",
	},
	{
		id: "colour-in-both-themes",
		title: "Colour that works in both themes",
		summary: "Checking contrast before it becomes a problem.",
		tags: ["Accessibility", "Design"],
		imageSrc: "/assets/journal/journal-05.jpg",
		imageAlt: "Colour swatches and printed materials on a table",
		href: "#",
	},
	{
		id: "small-interactions",
		title: "Small interactions, big difference",
		summary: "Details that make a static site feel alive without slowing it down.",
		tags: ["Interaction"],
		imageSrc: "/assets/journal/journal-06.jpg",
		imageAlt: "Analytics dashboard open on a laptop",
		href: "#",
	},
	{
		id: "reading-list",
		title: "My reading list on interface craft",
		summary: "The books that changed how I look at screens.",
		tags: ["Books"],
		imageSrc: "/assets/journal/journal-07.jpg",
		imageAlt: "Group of people sharing a relaxed moment",
		href: "#",
	},
	{
		id: "rebuilding-my-portfolio",
		title: "Rebuilding my portfolio from scratch",
		summary: "What I kept, what I cut, and why.",
		tags: ["Case Study", "Process"],
		imageSrc: "/assets/journal/journal-08.jpg",
		imageAlt: "Printed design work pinned to a wall",
		href: "#",
	},
	{
		id: "typography-as-voice",
		title: "Typography as voice",
		summary: "How one typeface can carry a whole site.",
		tags: ["Typography"],
		imageSrc: "/assets/journal/journal-09.jpg",
		imageAlt: "Two designers reviewing work on a screen",
		href: "#",
	},
	{
		id: "touch-first",
		title: "Designing for touch first",
		summary: "What changes when the pointer is a thumb.",
		tags: ["Mobile", "Interaction"],
		imageSrc: "/assets/journal/journal-10.jpg",
		imageAlt: "Close-up of a mobile interface",
		href: "#",
	},
	{
		id: "fast-pages",
		title: "Fast pages are a design decision",
		summary: "Treating performance as part of the visual brief.",
		tags: ["Performance"],
		imageSrc: "/assets/journal/journal-11.jpg",
		imageAlt: "Plants in a bright, quiet workspace",
		href: "#",
	},
	{
		id: "where-i-find-ideas",
		title: "Where I find ideas",
		summary: "The sites and studios I return to for reference.",
		tags: ["References"],
		imageSrc: "/assets/journal/journal-12.jpg",
		imageAlt: "Laptop set up at a home desk",
		href: "#",
	},
	{
		id: "accessible-by-default",
		title: "Accessible by default",
		summary: "Focus states, contrast and reduced motion from the first commit.",
		tags: ["Accessibility"],
		imageSrc: "/assets/journal/journal-13.jpg",
		imageAlt: "Font pairings displayed on a screen",
		href: "#",
	},
	{
		id: "scroll-stories",
		title: "Scroll-driven stories with GSAP",
		summary: "Pinning, scrubbing, and knowing when to stop.",
		tags: ["Motion"],
		imageSrc: "/assets/journal/journal-14.jpg",
		imageAlt: "Person celebrating in front of a screen",
		href: "#",
	},
	{
		id: "notes-from-lagos",
		title: "Design notes from Lagos",
		summary: "What the city teaches me about colour, type and rhythm.",
		tags: ["Culture"],
		imageSrc: "/assets/journal/journal-15.jpg",
		imageAlt: "Person presenting slides to a small audience",
		href: "#",
	},
];

export const journalData: JournalCardPreview[] = journalEntries.map(
	({ imageSrc, imageAlt, title, summary, tags, href }) => ({
		image: imageSrc,
		alt: imageAlt,
		title,
		description: summary,
		tags,
		href,
	})
);

export const navigationItems: NavigationItem[] = [
	{
		name: "Projects",
		href: "/projects",
		message: "Selected work",
		image: "/images/placeholder1.jpg",
		className: "md:top-[20%] md:left-[55%] md:-translate-x-1/2",
	},
	{
		name: "About",
		href: "/agency",
		message: "Who I am",
		image: "/images/placeholder2.jpg",
		className: "md:top-[35%] md:left-[%]",
	},
	{
		name: "Journal",
		href: "/journal",
		message: "Notes and ideas",
		image: "/images/placeholder3.jpg",
		className: "md:top-[50%] md:right-[25%] md",
	},
	{
		name: "Contact",
		href: "/contact",
		message: "Start a project",
		image: "/images/placeholder4.jpg",
		className: "md:bottom-[20%] md:left-[50%] md:-translate-x-1/2",
	},
];

// Every social profile the site can show. Leave a URL empty to hide it; the
// footer lists only the ones that are filled in.
const socialLinks: SocialLink[] = [
	{ id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@sirr.raph" },
	{ id: "youtube", label: "YouTube", href: "" },
	{ id: "github", label: "GitHub", href: "https://github.com/ciobiano" },
	{ id: "x", label: "X", href: "" },
	{ id: "linkedin", label: "LinkedIn", href: "" },
	{ id: "instagram", label: "Instagram", href: "" },
];

export const companyInfo: CompanyInfo = {
	// name: full display name. shortName: the preloader and map pin.
	// handle: the hero word and nav logo (set as "sirr" + red dot + muted "raph"),
	// and the social username.
	name: "Israel Obiano",
	shortName: "Raph",
	handle: "sirr.raph",
	legalName: "Chukwuemeka Israel Obiano",
	// Leave city/full empty to hide the location in the footer, menu and contact page.
	address: {
		street: "",
		city: "Abuja, Nigeria",
		country: "Nigeria",
		full: "Abuja, Nigeria",
	},
	contact: {
		email: "israelobiano@yahoo.com",
		phone: "+234 903 843 2630",
	},
	social: socialLinks,
	// The footer splits this at " and " onto two lines.
	tagline: "Designs the screens and writes the code.",
};

export const publishedSocials = companyInfo.social.filter((link) => link.href);

export const footerLinks: FooterLinkGroup[] = [
	{
		title: "Pages",
		items: [
			{ href: "/projects", text: "Projects" },
			{ href: "/agency", text: "About" },
			{ href: "/journal", text: "Journal" },
			{ href: "/contact", text: "Contact" },
		],
	},
	...(publishedSocials.length
		? [
				{
					title: "Elsewhere",
					items: publishedSocials.map(({ href, label }) => ({ href, text: label })),
				},
			]
		: []),
];

export const services: Service[] = [
	{
		id: "interface-design",
		title: "interface design",
		description:
			"I design the screens people use. Empty states, error states, and the ones that appear when data is late.",
		services: ["Product interfaces", "Design systems", "Interaction"],
		image: "/images/placeholder1.jpg",
	},
	{
		id: "front-end",
		title: "front-end development",
		description: "I write the React and TypeScript. Same person who designed it.",
		services: ["Next.js", "TypeScript", "Production code"],
		image: "/images/placeholder2.jpg",
	},
	{
		id: "ai-features",
		title: "AI features",
		description:
			"I add the AI that ships. On Ordio the accuracy check caught the 6% of transcripts still missing after 700 tests. I fixed the reference transcripts when they were wrong.",
		services: ["Whisper", "GPT-4o-mini", "Evaluation", "Convex"],
		image: "/images/placeholder3.jpg",
	},
	{
		id: "motion",
		title: "motion and interaction",
		description:
			"Page transitions, scroll animation, keyboard menus, reduced-motion support. This site is an example.",
		services: ["GSAP", "Accessibility", "Micro-interactions"],
		image: "/images/placeholder4.jpg",
	},
];

export const contactFormOptions: string[] = [
	"Website",
	"Web app or product",
	"Design system",
	"Motion and interaction",
	"AI feature",
	"Prototype",
	"Something else",
];

export const mapConfig: MapConfig = {
	// Abuja, Nigeria
	longitude: 7.4951,
	latitude: 9.0579,
	zoom: 11,
};

export const logoSize: LogoSize = {
	width: 64,
	height: 64,
};

export const transitionWords: string[] = [
	"designs and builds",
	"writes the code",
	"ships products",
	"posts the breaks",
	"keeps tests honest",
	"builds what he designs",
];

export * from "./types";
export * from "./videos";
