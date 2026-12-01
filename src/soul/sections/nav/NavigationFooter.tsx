import { companyInfo } from "@/data";

export default function NavigationFooter() {
	return (
		<div className="absolute bottom-8 left-0 right-0 flex justify-between gap-8 text-base md:text-lg text-white/80 px-4 sm:px-5 lg:px-6 xl:px-8" data-cursor-invert>
			<div className="hidden md:block">
				{companyInfo.name}<br />
				{companyInfo.address.street}<br />
				{companyInfo.address.city}
			</div>

			<div className="flex gap-8 text-center">
				<div>
					{companyInfo.contact.email}<br />
					{companyInfo.contact.phone}
				</div>
				<div className="text-right">
					Instagram<br />
					LinkedIn
				</div>
			</div>
		</div>
	);
}
