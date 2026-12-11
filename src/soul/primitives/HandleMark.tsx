import React from "react";

type HandleMarkProps = {
	handle: string;
	/** Show only the part before the dot, plus the dot ("sirr."): the nav logo. */
	short?: boolean;
	/** Colour of the part after the dot. Default: the muted grey used on white. */
	restClassName?: string;
};

/**
 * The handle set like a code property: "sirr" in the text colour, the dot in
 * the brand red (the only colour on a page that uses it), "raph" muted.
 * A handle without a dot renders as plain text.
 */
export default function HandleMark({
	handle,
	short = false,
	restClassName = "text-kainé-gray",
}: HandleMarkProps) {
	const dot = handle.indexOf(".");
	if (dot === -1) return <>{handle}</>;

	const base = handle.slice(0, dot);
	const rest = handle.slice(dot + 1);

	return (
		<>
			{base}
			<span className="text-kainé-red">.</span>
			{!short && <span className={restClassName}>{rest}</span>}
		</>
	);
}
