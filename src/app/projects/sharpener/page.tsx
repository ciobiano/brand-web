import type { Metadata } from "next";
import SharpenerCaseStudy from "./_components/case-study";

export const metadata: Metadata = {
	title: "Sharpener | A native design and whiteboard app",
	description:
		"Sharpener is a free, native design and whiteboard app for Mac, Windows and Linux, built in Rust. User flows, notes and editable screens on one canvas, saved as plain folders.",
};

export default function SharpenerPage() {
	return <SharpenerCaseStudy />;
}
