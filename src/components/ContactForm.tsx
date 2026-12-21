"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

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
  const [programInterest, setProgramInterest] = useState(defaultProgram);
  const [primaryGoal, setPrimaryGoal] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const isComplete = Boolean(
    name.trim() && email.trim() && programInterest && primaryGoal && message.trim()
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
          <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
            <span>Email*</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] placeholder:text-[#7a7e80] focus:outline-none focus:border-[#2563eb] transition-colors"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
            <span>Program interest*</span>
            <select
              required
              value={programInterest}
              onChange={(e) => setProgramInterest(e.target.value)}
              className="w-full rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] focus:outline-none focus:border-[#2563eb] transition-colors"
            >
              <option value="" disabled>
                Select one
              </option>
              {programOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#1e2124]">
            <span>Primary goal*</span>
            <select
              required
              value={primaryGoal}
              onChange={(e) => setPrimaryGoal(e.target.value)}
              className="w-full rounded-t-[8px] border-0 border-b border-[#9ca3af] bg-[#ecece6] px-3.5 py-2.5 text-[14px] text-[#1e2124] focus:outline-none focus:border-[#2563eb] transition-colors"
            >
              <option value="" disabled>
                Select one
              </option>
              {goalOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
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
