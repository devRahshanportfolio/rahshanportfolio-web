"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FaqItem } from "@/lib/types";
import Reveal from "@/components/Reveal";

export default function FaqSection({
  title,
  ctaTitle,
  ctaLabel,
  email,
  faqs,
}: {
  title: string;
  ctaTitle: string;
  ctaLabel: string;
  email: string;
  faqs: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#f4f4ef] text-[#1e2124] py-24 sm:py-28 px-5 sm:px-10 lg:px-6"
    >
      <div className="max-w-[640px] mx-auto flex flex-col items-center gap-12 sm:gap-14">
        {/* Centered Giant 2-Line Heading */}
        <Reveal>
          <h2 className="heading-display text-center text-5xl sm:text-6xl lg:text-[64px] font-bold text-[#1e2124]">
            {title}
          </h2>
        </Reveal>

        {/* Separate Pure White Rounded Cards (NO borders/dividers) */}
        <div className="w-full flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={faq.id || idx} delay={idx * 60}>
                <div className="bg-white rounded-[12px] px-6 py-5 transition-shadow">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-sans text-[16px] font-semibold tracking-[-0.015em] text-[#1e2124]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 w-6 h-6 rounded-[6px] bg-[#1e2124] text-white flex items-center justify-center">
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-3.5"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[15px] text-[#4d5051] leading-[1.6] pr-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Centered Still Have Questions? + Soft Ice-Blue Button */}
        <Reveal delay={120} className="flex flex-col items-center gap-5 pt-4 text-center">
          <h3 className="heading-display text-[32px] sm:text-[36px] font-bold text-[#1e2124]">
            {ctaTitle}
          </h3>
          <a href={`mailto:${email}`} className="rn-ice-btn">
            <span className="rn-bar" />
            <span>{ctaLabel}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
