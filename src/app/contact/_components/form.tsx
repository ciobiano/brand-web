"use client";

import { useState, type FormEvent } from "react";
import Badge from "@/soul/primitives/Badge";
import Button from "@/soul/primitives/Button";
import { companyInfo, contactFormOptions } from "@/data";

const DEFAULT_BUDGET = 15000;
const MIN_BUDGET = 0;
const MAX_BUDGET = 100000;
const BUDGET_STEP = 500;

/**
 * Project inquiry. There is no backend: sending opens the visitor's email app
 * with their answers filled in, addressed to kainé. The note under the button
 * says so, so nobody expects a message to be sent silently.
 */
export function InquiryForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [startMonth, setStartMonth] = useState("");
  const [endMonth, setEndMonth] = useState("");
  const [budget, setBudget] = useState(DEFAULT_BUDGET);

  const toggle = (label: string) =>
    setSelected((prev) => (prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]));

  const inputBase =
    "w-full min-h-12 rounded-2xl border border-kainé-black bg-white px-4 py-2 text-base text-kainé-black";

  // iOS Safari gives month inputs their own fixed width and centres the value, so
  // they spilled past the other fields. Without the native appearance they fill
  // the column and read from the left like the rest. iOS only (the @supports
  // check): elsewhere it would pull the calendar icon off the right edge.
  const monthInput = `${inputBase} min-w-0 supports-[-webkit-touch-callout:none]:flex supports-[-webkit-touch-callout:none]:appearance-none items-center [&::-webkit-date-and-time-value]:m-0 [&::-webkit-date-and-time-value]:text-left`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const name = field("name");

    const lines = [
      `Name: ${name}`,
      `Email: ${field("email")}`,
      field("company") && `Company: ${field("company")}`,
      field("phone") && `Phone: ${field("phone")}`,
      selected.length > 0 && `Looking for: ${selected.join(", ")}`,
      field("domain") && `Current website: ${field("domain")}`,
      (startMonth || endMonth) && `Timing: ${startMonth || "?"} to ${endMonth || "?"}`,
      `Budget: about $${budget.toLocaleString()}`,
      "",
      field("about"),
    ].filter((line): line is string => line !== false && line !== "");

    const subject = `Project inquiry from ${name}`;
    window.location.href = `mailto:${companyInfo.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <form className="w-full space-y-10 lg:space-y-12" onSubmit={handleSubmit}>
      <div className="space-y-6">
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight">What can I help with?</h3>
        <div className="flex flex-wrap gap-3">
          {contactFormOptions.map((opt) => (
            <Badge
              key={opt}
              variant="filter"
              interactive
              active={selected.includes(opt)}
              onClick={() => toggle(opt)}
            >
              {opt}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-medium tracking-tight">Tell me about your project</h3>
        <label htmlFor="about" className="sr-only">
          Project description
        </label>
        <textarea
          id="about"
          name="about"
          placeholder="What are you making, and who is it for?"
          className="min-h-[140px] w-full resize-y rounded-2xl border border-kainé-black p-4 text-base"
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-medium tracking-tight">Do you already have a website?</h3>
        <label htmlFor="domain" className="block text-sm text-kainé-black">
          Website address (optional)
        </label>
        <input id="domain" name="domain" type="text" inputMode="url" placeholder="example.com" className={inputBase} />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-medium tracking-tight">When would you like to start?</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="start" className="block text-sm text-kainé-black">
              Start
            </label>
            <input id="start" type="month" value={startMonth} onChange={(e) => setStartMonth(e.target.value)} className={monthInput} />
          </div>
          <div className="space-y-2">
            <label htmlFor="end" className="block text-sm text-kainé-black">
              Launch
            </label>
            <input id="end" type="month" value={endMonth} onChange={(e) => setEndMonth(e.target.value)} className={monthInput} />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-medium tracking-tight">What&apos;s your budget?</h3>
        <div className="flex items-center gap-4">
          <input
            aria-label="Budget in US dollars"
            type="range"
            min={MIN_BUDGET}
            max={MAX_BUDGET}
            step={BUDGET_STEP}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-black"
          />
          <div className="whitespace-nowrap rounded-full border border-kainé-line px-3 py-1.5 text-sm tabular-nums">
            ${budget.toLocaleString()}
          </div>
        </div>
        <p className="text-sm text-kainé-ink-subtle">A rough figure is fine.</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-medium tracking-tight">Your details</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm text-kainé-black">Name</label>
            <input id="name" name="name" required autoComplete="name" className={inputBase} placeholder="Your name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm text-kainé-black">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={inputBase} placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <label htmlFor="company" className="block text-sm text-kainé-black">Company (optional)</label>
            <input id="company" name="company" autoComplete="organization" className={inputBase} placeholder="Company name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm text-kainé-black">Phone (optional)</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputBase} placeholder="+234 800 000 0000" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Button variant="primary" size="md" type="submit">
          Send inquiry
        </Button>
        <p className="max-w-prose text-sm text-kainé-ink-muted">
          This opens your email app with your answers filled in. Prefer to write
          directly? Email{" "}
          <a href={`mailto:${companyInfo.contact.email}`} className="underline">
            {companyInfo.contact.email}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
