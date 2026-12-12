import Image from "next/image";

import type { VideoPlatform, VideoPost } from "@/data";
import ArrowIcon from "@/soul/primitives/icons/ArrowIcon";

const platformLabel: Record<VideoPlatform, string> = {
	tiktok: "TikTok",
	youtube: "YouTube",
	instagram: "Instagram",
};

const formatDate = (iso: string) =>
	new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
	});

export default function VideoCard({ video }: { video: VideoPost }) {
	return (
		<a
			href={video.href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${video.hook} Watch on ${platformLabel[video.platform]}, ${video.duration}`}
			className="group flex w-full flex-col gap-4 text-kainé-black [@media(pointer:coarse)]:select-none [@media(pointer:coarse)]:[-webkit-touch-callout:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kainé-black"
		>
			{/* Vertical frame, same ratio as the video itself. */}
			<div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-kainé-charcoal">
				<Image
					src={video.thumbnail}
					alt=""
					fill
					sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 48vw"
					draggable={false}
					className="object-cover transition-transform duration-[400ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]"
				/>
				{/* Bottom fade so the hook stays legible on any thumbnail. */}
				<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

				<div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-xs font-medium sm:text-sm">
					<span className="rounded-full bg-white px-2.5 py-1 text-kainé-black">
						{platformLabel[video.platform]}
					</span>
					<span className="rounded-full bg-black/60 px-2.5 py-1 text-white tabular-nums">
						{video.duration}
					</span>
				</div>

				<span
					aria-hidden
					className="absolute left-1/2 top-1/2 flex h-11 w-11 sm:h-14 sm:w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-kainé-black transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-110"
				>
					<svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
						<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
					</svg>
				</span>

				<p className="absolute inset-x-3 bottom-3 text-base font-medium leading-snug tracking-tight text-white text-balance sm:inset-x-4 sm:bottom-4 sm:text-lg lg:text-xl">
					{video.hook}
				</p>
			</div>

			<div className="flex min-w-0 flex-col gap-1.5">
				<p className="text-xs text-kainé-ink-subtle sm:text-sm">
					{video.topic} · {formatDate(video.postedAt)}
					{video.views && <> · {video.views} views</>}
				</p>
				{video.note && (
					<p className="text-base leading-6 text-kainé-ink-muted sm:text-lg sm:leading-7">
						{video.note}
					</p>
				)}
				<span className="mt-1 inline-flex items-center gap-2 self-start border-b border-current text-base">
					Watch on {platformLabel[video.platform]}
					<ArrowIcon direction="right" className="h-3 w-4 transition-transform duration-[250ms] ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1" />
				</span>
			</div>
		</a>
	);
}
