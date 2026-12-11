import React from "react";
import Hero from "@/soul/sections/hero";
import Cases from "@/soul/sections/cases";
import Journal from "@/soul/sections/journal";
import { companyInfo } from "@/data";
export default function Page() {
	return (
		<>
			<Hero title={companyInfo.shortName} morphTo={companyInfo.handle} cta_text="Scroll" />
			<Cases />
			<Journal />
		</>
	);
}
