import { companyInfo } from "@/data";

export default function NavigationFooter() {
	return (
		<div className="absolute bottom-8 left-0 right-0 flex justify-between gap-8 text-base md:text-lg text-white/80 px-4 sm:px-5 lg:px-6 xl:px-8" data-cursor-invert>
			<div className="hidden md:block">
				{companyInfo.name}
				{companyInfo.address.city && (
					<>
						<br />
						{companyInfo.address.city}
					</>
				)}
			</div>

			<div className="text-right">
				<a href={`mailto:${companyInfo.contact.email}`} className="hover:text-white">
					{companyInfo.contact.email}
				</a>
				<br />
				<a href={`tel:${companyInfo.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">{companyInfo.contact.phone}</a>
			</div>
		</div>
	);
}
