"use client";

import { useState } from "react";
import { Copy, Download } from "lucide-react";

export default function PromptActions({ prompt }: { prompt: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href="/flyer/flyer-carousel.md" download="flyer-carousel.md" data-transition-ignore
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101114] px-6 py-4 text-lg text-white hover:bg-neutral-700">
          <Download size={20} aria-hidden /> Download prompt
        </a>
        <button type="button" onClick={copyPrompt}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-400 px-6 py-4 text-lg hover:bg-neutral-100">
          <Copy size={20} aria-hidden /> <span aria-live="polite">{status === "copied" ? "Prompt copied" : "Copy prompt"}</span>
        </button>
      </div>
      {status === "manual" && (
        <label className="mt-5 block">
          Select and copy the prompt below.
          <textarea className="mt-2 h-40 w-full rounded-xl border p-3" readOnly value={prompt} onFocus={event => event.target.select()} />
        </label>
      )}
    </>
  );
}
