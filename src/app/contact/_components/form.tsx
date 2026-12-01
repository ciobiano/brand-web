"use client";

import { useState } from "react";
import Image from "next/image";
import Badge from "@/soul/primitives/Badge";
import Button from "@/soul/primitives/Button";
import { contactFormOptions } from "@/data";

const DEFAULT_BUDGET = 15000;
const MIN_BUDGET = 0;
const MAX_BUDGET = 100000;
const BUDGET_STEP = 500;

export function InquiryForm() {

  const [selected, setSelected] = useState<string[]>([]);
  const [startMonth, setStartMonth] = useState("");
  const [endMonth, setEndMonth] = useState("");
  const [budget, setBudget] = useState(DEFAULT_BUDGET);

  const toggle = (label: string) =>
    setSelected((prev) => (prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]));

  const inputBase =
    "w-full min-h-12 rounded-2xl border border-kainé-black bg-white px-4 py-2 text-base text-kainé-black";

  return (
    <form className="w-full space-y-10 lg:space-y-12">
      <div className="space-y-6">
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight">How can we help?</h3>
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
        <h3 className="text-xl font-medium tracking-tight">Tell us more about your project.</h3>
        <div className="relative">


          <label htmlFor="about" className="sr-only">
            Briefly describe your project
          </label>
          <textarea
            id="about"
            placeholder="Briefly describe your project."
            className="min-h-[140px] w-full resize-y rounded-2xl border border-kainé-black p-4 text-base"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-medium tracking-tight">Do you already have a website?</h3>
        <label htmlFor="domain" className="block text-sm text-kainé-black">
          Domain
        </label>
        <input id="domain" type="text" inputMode="url" placeholder="e.g. example.com" className={inputBase} />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-medium tracking-tight">What does your timing look like?</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="start" className="block text-sm text-kainé-black">
              Start
            </label>
            <input id="start" type="month" value={startMonth} onChange={(e) => setStartMonth(e.target.value)} className={inputBase} />
          </div>
          <div className="space-y-2">
            <label htmlFor="end" className="block text-sm text-kainé-black">
              Completion
            </label>
            <input id="end" type="month" value={endMonth} onChange={(e) => setEndMonth(e.target.value)} className={inputBase} />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-medium tracking-tight">What do you plan to invest?</h3>
        <div className="flex items-center gap-4">
          <input
            aria-label="Budget"
            type="range"
            min={MIN_BUDGET}
            max={MAX_BUDGET}
            step={BUDGET_STEP}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-black"
          />
          <div className="whitespace-nowrap rounded-full border border-kainé-line px-3 py-1.5 text-sm">${" "}
            {budget.toLocaleString()}
          </div>
        </div>
        <p className="text-sm text-kainé-ink-subtle">A ballpark figure is fine.</p>
      </div>

      <div className="space-y-4 ">
        <h3 className="text-xl font-medium tracking-tight">Contact details</h3>
        <div className="grid grid-cols-1  gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="first" className="block text-sm text-kainé-black">First name*</label>
            <input id="first" className={inputBase} placeholder="Your first name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="last" className="block text-sm text-kainé-black">Last name*</label>
            <input id="last" className={inputBase} placeholder="Your last name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm text-kainé-black">Email*</label>
            <input id="email" type="email" className={inputBase} placeholder="you@company.com" />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm text-kainé-black">Phone*</label>
            <input id="phone" type="tel" className={inputBase} placeholder="+1 (555) 000‑0000" />
          </div>
          <div className="space-y-2">
            <label htmlFor="role" className="block text-sm text-kainé-black">Position</label>
            <input id="role" className={inputBase} placeholder="Your role" />
          </div>
          <div className="space-y-2">
            <label htmlFor="company" className="block text-sm text-kainé-black">Company</label>
            <input id="company" className={inputBase} placeholder="Company name" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-medium tracking-tight">Comments</h3>
        <textarea aria-label="Comments" className="min-h-[140px] w-full resize-y rounded-2xl border border-kainé-black p-4 text-base" />
      </div>

      <div className="space-y-6">
        <Button variant="primary" size="md" href="/contact" >
          Send inquiry
        </Button>

        <div className="w-full bg-kainé-muted rounded-xl p-4 md:p-5">
          <div className="mb-2 text-kainé-ink-muted">Your inquiry inbox says:</div>
          <div className="flex items-center gap-3">
            <div className="relative h-16 w-16 overflow-hidden rounded-xl">
              <Image
                src="/assets/journal/journal-07.jpg"
                alt="Team"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-xl md:text-2xl">We’ll be in touch shortly. See you then 👋</p>
          </div>
        </div>
      </div>
    </form>
  );
}