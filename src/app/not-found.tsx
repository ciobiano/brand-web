import Button from "@/soul/primitives/Button";

export default function NotFound() {
	return (
		<div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4 text-center">
			<h1 className="text-4xl font-extrabold tracking-tight text-kainé-black">Page not found</h1>
			<p className="max-w-prose text-lg text-kainé-ink-muted">
				This page doesn&apos;t exist, or it has moved.
			</p>
			<Button variant="primary" size="md" href="/">
				Go to the home page
			</Button>
		</div>
	);
}
