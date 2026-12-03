import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ScrollSmootherWrapper from "../soul/primitives/ScrollSmootherWrapper";
import Footer from "@/soul/sections/footer";
import { Providers } from "@/soul/primitives/page-transition";
import Navigation from "@/soul/sections/nav/Navigation";
import CustomCursor from "@/soul/primitives/CustomCursor";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

export const metadata: Metadata = {
	title: "kainé — Design engineer",
	description:
		"kainé is a design engineer in Lagos, Nigeria, designing and building interfaces with care for motion, type and detail.",
	// iOS Safari otherwise rewrites phone numbers and addresses into links before
	// React hydrates, which fails hydration and re-renders the whole page.
	formatDetection: { telephone: false, email: false, address: false },
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={inter.variable}>
			<body className="font-athletics">
				<Providers>
					<CustomCursor />
					<Navigation />
					<ScrollSmootherWrapper contentClassName="pt-16">
						<>
							{children}
							<Footer />
						</>
					</ScrollSmootherWrapper>
				</Providers>
			</body>
		</html>
	);
}
