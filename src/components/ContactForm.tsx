"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, ChevronDown } from "lucide-react";

function CustomSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Select one",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]"
    >
      <span>{label}</span>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between rounded-t-[8px] border-0 border-b bg-[#ecece6] px-3.5 py-2.5 text-left text-[16px] sm:text-[14px] transition-colors focus:outline-none ${
          open ? "border-[#2563eb]" : "border-[#9ca3af]"
        }`}
      >
        <span className={value ? "text-[#1e2124]" : "text-[#7a7e80]"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#4d5051] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 z-30 max-h-60 overflow-y-auto rounded-[12px] bg-white p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.14)] border border-[#e5e7eb]"
        >
          {options.map((opt) => {
            const selected = opt === value;
            return (
              <li key={opt}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between rounded-[8px] px-3 py-2.5 text-left text-[14px] transition-colors ${
                    selected
                      ? "bg-[#dce8ff]/60 text-[#2563eb] font-semibold"
                      : "text-[#1e2124] hover:bg-[#f4f4ef]"
                  }`}
                >
                  <span>{opt}</span>
                  {selected && <Check className="w-4 h-4 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const COUNTRY_CODES = [
  { code: "+971", label: "AE (+971)" },
  { code: "+91", label: "IN (+91)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+1", label: "US (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+65", label: "SG (+65)" },
  { code: "+64", label: "NZ (+64)" },
  { code: "+60", label: "MY (+60)" },
  { code: "+94", label: "LK (+94)" },
  { code: "+49", label: "DE (+49)" },
  { code: "+33", label: "FR (+33)" },
  { code: "+81", label: "JP (+81)" },
];

export default function ContactForm({
  defaultProgram = "",
  programOptions = [],
  goalOptions = [],
  note = "",
  darkNote = false,
}: {
  defaultProgram?: string;
  programOptions?: string[];
  goalOptions?: string[];
  note?: string;
  darkNote?: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+971");
  const [phone, setPhone] = useState("");
  const [programInterest, setProgramInterest] = useState(defaultProgram);
  const [primaryGoal, setPrimaryGoal] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const isComplete = Boolean(
    name.trim() &&
      (email.trim() || phone.trim()) &&
      programInterest &&
      primaryGoal &&
      message.trim()
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() && !phone.trim()) {
      setError("Please enter either your email address or mobile number.");
      return;
    }
    if (!programInterest || !primaryGoal) {
      setError("Please select your program interest and primary goal.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const formattedPhone = phone.trim()
        ? phone.trim().startsWith("+")
          ? phone.trim()
          : `${countryCode} ${phone.trim()}`
        : "";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: formattedPhone,
          program_interest: programInterest,
          primary_goal: primaryGoal,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setProgramInterest(defaultProgram);
      setPrimaryGoal("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-[#f4f4ef] text-[#1e2124] rounded-[16px] p-8 sm:p-10 shadow-xl flex flex-col items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-[#2f4549]/10 text-[#2f4549] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="heading-display text-3xl font-bold">
          Call Request Received
        </h3>
        <p className="text-[#4d5051] text-[15px] leading-relaxed">
          Thanks for reaching out. We&apos;ll review your intake details and get
          back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm font-medium underline underline-offset-4 text-[#1e2124] hover:text-[#2563eb]"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        onSubmit={handleSubmit}
        className="bg-[#f4f4ef] text-[#1e2124] rounded-[16px] p-6 sm:p-8 shadow-xl flex flex-col gap-5"
      >
        <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
          <span>Name*</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] placeholder:text-[#7a7e80] focus:outline-none focus:border-[#2563eb] transition-colors"
          />
        </label>

        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] placeholder:text-[#7a7e80] focus:outline-none focus:border-[#2563eb] transition-colors"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
              <span>Mobile Number</span>
              <div className="flex items-stretch gap-2">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="shrink-0 rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-2.5 py-2.5 text-[13px] text-[#1e2124] focus:outline-none focus:border-[#2563eb] transition-colors"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your number"
                  className="w-full min-w-0 rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] placeholder:text-[#7a7e80] focus:outline-none focus:border-[#2563eb] transition-colors"
                />
              </div>
            </label>
          </div>
          <p className="text-[11px] text-[#4d5051]">
            * Please provide either an Email or a Mobile Number.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <CustomSelect
            label="Program interest*"
            value={programInterest}
            onChange={setProgramInterest}
            options={[...programOptions, "Not sure yet"]}
          />

          <CustomSelect
            label="Primary goal*"
            value={primaryGoal}
            onChange={setPrimaryGoal}
            options={goalOptions}
          />
        </div>

        <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
          <span>Message*</span>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your goals, current training, and schedule..."
            className="w-full rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] placeholder:text-[#7a7e80] focus:outline-none focus:border-[#2563eb] transition-colors resize-none"
          />
        </label>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`relative w-full flex items-center justify-center rounded-[8px] py-3.5 px-5 text-[13px] font-semibold uppercase tracking-[0.05em] text-white transition-colors ${
            isComplete
              ? "bg-[#2563eb] hover:bg-[#1d4ed8]"
              : "bg-[#84a9f7] hover:bg-[#2563eb]"
          }`}
        >
          <span className="absolute left-4 w-[2px] h-4 bg-white rounded-full" />
          <span>{submitting ? "Sending..." : "Book My Free Call"}</span>
        </button>
      </form>

      {note && (
        <p
          className={`text-[13px] ${
            darkNote ? "text-[#4d5051]" : "text-white/85"
          }`}
        >
          {note}
        </p>
      )}
    </div>
  );
}
