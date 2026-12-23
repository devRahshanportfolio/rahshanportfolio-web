"use client";

import { useState } from "react";
import { ProcessStep } from "@/lib/types";
import Reveal from "@/components/Reveal";

export default function ProcessSection({
  title,
  subtitle,
  ctaText,
  steps,
}: {
  title: string;
  subtitle: string;
  ctaText: string;
  steps: ProcessStep[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex] || steps[0];

  return (
    <section
      id="process"
      className="bg-[#f4f4ef] text-[#1e2124] py-14 sm:py-16 px-5 sm:px-10 lg:px-6"
    >
      <div className="max-w-[1360px] lg:max-w-none mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Giant 2-line Heading + Subtitle + Royal Blue CTA */}
        <Reveal className="lg:col-span-6 flex flex-col items-start gap-4 sm:gap-6">
          <h2 className="heading-display text-[clamp(1.75rem,8vw,2.5rem)] sm:text-6xl lg:text-[64px] font-bold text-[#1e2124] max-w-2xl">
            {title}
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#4d5051] leading-[1.6] max-w-md">
            {subtitle}
          </p>
          <a href="#contact" className="rn-blue-btn mt-1 w-full sm:w-auto">
            <span className="rn-bar" />
            <span className="flex-1 text-center sm:flex-none sm:text-left pr-4 sm:pr-0">
              {ctaText}
            </span>
          </a>
        </Reveal>

        {/* Right Column: Directly on #f4f4ef (NO outer card box) */}
        <Reveal delay={140} className="lg:col-span-6 flex flex-col gap-7 sm:gap-10">
          {/* 4 Compact Rounded-Rectangle Tab Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {steps.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={step.id || idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-[10px] text-[13px] sm:text-[14px] font-medium transition-colors ${
                    active
                      ? "bg-[#e6e0db] text-[#1e2124] font-semibold"
                      : "bg-white text-[#1e2124] hover:bg-[#ece7e2]"
                  }`}
                >
                  {step.tab_label}
                </button>
              );
            })}
          </div>

          {/* Active Step Heading & Description directly on #f4f4ef */}
          {current && (
            <div className="flex flex-col gap-3 sm:gap-4 max-w-[480px]">
              <h3 className="heading-display text-[26px] sm:text-[36px] font-bold text-[#1e2124]">
                {current.title}
              </h3>
              <p className="text-[16px] text-[#4d5051] leading-[1.65]">
                {current.description}
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
