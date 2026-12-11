"use client";

import { useRef, useState, type FormEvent } from "react";
import Badge from "@/soul/primitives/Badge";
import Button from "@/soul/primitives/Button";
import { companyInfo, contactFormOptions } from "@/data";

const DEFAULT_BUDGET = 15000;
const MIN_BUDGET = 0;
const MAX_BUDGET = 100000;
const BUDGET_STEP = 500;

type FieldName = "name" | "email";
type Errors = Partial<Record<FieldName, string>>;

/**
 * Hand-off states. "idle": nothing sent yet. "handedOff": the mailto link has
 * fired; we can't know if an email app opened, so the panel says what should
 * have happened and offers a copy fallback. "copied" / "copyFailed" are the
 * fallback's own results.
 */
type SendState = "idle" | "handedOff" | "copied" | "copyFailed";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(name: string, email: string): Errors {
  const errors: Errors = {};
  if (!name) errors.name = "Add your name so I know who's writing.";
  if (!email) errors.email = "Add your email so I can reply.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "That email looks incomplete. Check the @ and the domain.";
  return errors;
}

/**
 * Project inquiry. There is no backend: sending opens the visitor's email app
 * with their answers filled in, addressed to me. The note under the button
 * says so, so nobody expects a message to be sent silently.
 */
export function InquiryForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [startMonth, setStartMonth] = useState("");
  const [endMonth, setEndMonth] = useState("");
  const [budget, setBudget] = useState(DEFAULT_BUDGET);
  const [errors, setErrors] = useState<Errors>({});
  const [sendState, setSendState] = useState<SendState>("idle");
  const [message, setMessage] = useState({ subject: "", body: "" });
  const formRef = useRef<HTMLFormElement>(null);

  // Once a field has an error, re-check it as the visitor types so the
  // message clears the moment it's fixed (never shown before the first send).
  const recheck = (field: FieldName) => {
    if (!errors[field] || !formRef.current) return;
    const data = new FormData(formRef.current);
    const next = validate(String(data.get("name") ?? "").trim(), String(data.get("email") ?? "").trim());
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`${message.subject}\n\n${message.body}`);
      setSendState("copied");
    } catch {
      setSendState("copyFailed");
    }
  };

  const toggle = (label: string) => {
    setSendState("idle");
    setSelected((prev) => (prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]));
  };

  const inputBase =
    "w-full min-h-12 rounded-2xl border border-kainé-black bg-white px-4 py-2 text-base text-kainé-black";

  const errorRing = "border-red-700 ring-1 ring-red-700";
  const errorText = "text-sm text-red-700";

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

    const found = validate(name, field("email"));
    setErrors(found);
    const firstInvalid = (["name", "email"] as const).find((key) => found[key]);
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLInputElement>(`#${firstInvalid}`)?.focus();
      setSendState("idle");
      return;
    }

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
    const body = lines.join("\n");
    setMessage({ subject, body });
    setSendState("handedOff");
    window.location.href = `mailto:${companyInfo.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      ref={formRef}
      noValidate
      className="w-full space-y-10 lg:space-y-12"
      onSubmit={handleSubmit}
      // An edit after the hand-off makes the copied message stale: hide the panel until the next send.
      onChange={() => sendState !== "idle" && setSendState("idle")}
    >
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
            <input id="start" type="month" value={startMonth} onChange={(e) => {
                const value = e.target.value;
                setStartMonth(value);
                // Launch can't come before the start; clear it rather than keep an impossible range.
                if (value && endMonth && endMonth < value) setEndMonth("");
              }} className={monthInput} />
          </div>
          <div className="space-y-2">
            <label htmlFor="end" className="block text-sm text-kainé-black">
              Launch
            </label>
            <input id="end" type="month" min={startMonth || undefined} value={endMonth} onChange={(e) => setEndMonth(e.target.value)} className={monthInput} />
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
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className={`${inputBase} ${errors.name ? errorRing : ""}`}
              placeholder="Your name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              onChange={() => recheck("name")}
            />
            {errors.name && <p id="name-error" className={errorText}>{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm text-kainé-black">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={`${inputBase} ${errors.email ? errorRing : ""}`}
              placeholder="you@example.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={() => recheck("email")}
            />
            {errors.email && <p id="email-error" className={errorText}>{errors.email}</p>}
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

        {/* Polite live region: announces the hand-off without stealing focus. */}
        <div aria-live="polite" className="max-w-prose">
          {sendState !== "idle" && (
            <div className="space-y-3 rounded-2xl border border-kainé-black p-4">
              <p className="text-base text-kainé-black">
                Your email app should now be open with your message filled in. Press send there
                and it comes straight to me.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-kainé-ink-muted">
                <span>Nothing opened?</span>
                <button
                  type="button"
                  onClick={copyMessage}
                  className="underline underline-offset-2 text-kainé-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kainé-black"
                >
                  {sendState === "copied" ? "Copied" : "Copy your message"}
                </button>
                <span>
                  {sendState === "copyFailed"
                    ? `Copying didn't work here. Email ${companyInfo.contact.email} directly.`
                    : `and paste it into an email to ${companyInfo.contact.email}.`}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
