import Link from "next/link";
import Image from "next/image";

import { Project } from "@/data";

import ArrowIcon from "@/soul/primitives/icons/ArrowIcon";
import Badge from "@/soul/primitives/Badge";

export default function ProjectCard({ project }: { project: Project }) {
	return (
		<Link
			href={project.href}
			className="group relative flex h-full flex-col gap-3 rounded-xl p-2 transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-kainé-black z-20"
		>
			<div className="relative overflow-hidden rounded-lg">
				<div className="relative aspect-[15/10] overflow-hidden rounded-lg transition-[border-radius] duration-[250ms] ease-out md:group-hover:rounded-[40rem]">
					<Image
						src={project.imageSrc}
						alt={project.imageAlt}
						fill
						className="object-cover transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
						sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
						quality={90}
					/>
					<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
						<div className="relative w-[58%] max-w-xs translate-y-[7%] scale-95 opacity-0 transition-[transform,opacity] duration-[250ms] ease-out motion-reduce:transition-none group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-[1%] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-100">
							<div className="relative aspect-[296/197] overflow-hidden rounded-xl ring-1 ring-black/5">
								<Image
									src={project.imageSrc}
									alt={project.imageAlt}
									fill
									className="object-cover brightness-110"
									sizes="(max-width: 768px) 55vw, 320px"
									quality={90}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="flex min-w-0 flex-col gap-1">
				<div className="relative flex items-center overflow-hidden">
					<ArrowIcon
						className="pointer-events-none absolute left-0 -translate-x-full text-kainé-black transition-transform duration-[250ms] ease-out motion-reduce:transition-none md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 h-4 w-5"
						direction="right"
					/>
					<h3 className="pl-0 text-2xl leading-8 tracking-tight text-kainé-black transition-transform duration-[250ms] ease-out motion-reduce:transition-none md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-8">
						{project.title}
					</h3>
				</div>
				<p className="text-lg text-kainé-ink-subtle">{project.subtitle}</p>
			</div>
			<div className="flex flex-wrap gap-2">
				{project.tags.map((tag) => (
					<Badge
						key={`${project.id}-${tag}`}
						variant="outline"
						size="sm"
						className="border-kainé-ink-subtle text-kainé-ink-subtle tracking-tag"
					>
						{tag}
					</Badge>
				))}
			</div>
		</Link>
	);
}
