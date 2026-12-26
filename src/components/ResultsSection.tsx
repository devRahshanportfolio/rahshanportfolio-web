"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResultItem } from "@/lib/types";
import Reveal from "@/components/Reveal";

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  alt,
  beforePosition = 20,
  afterPosition = 20,
}: {
  beforeUrl: string;
  afterUrl: string;
  alt: string;
  beforePosition?: number;
  afterPosition?: number;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-square rounded-[14px] overflow-hidden select-none bg-[#1e2124]/40 shadow-xl">
      {/* After Image (Full Background) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterUrl}
        alt={`${alt} After`}
        style={{ objectPosition: `50% ${afterPosition}%` }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeUrl}
          alt={`${alt} Before`}
          style={{ objectPosition: `50% ${beforePosition}%` }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Small Dark Translucent Badges */}
      <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-[6px] bg-black/55 backdrop-blur-sm text-white text-[12px] font-medium">
        Before
      </span>
      <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-[6px] bg-black/55 backdrop-blur-sm text-white text-[12px] font-medium">
        After
      </span>

      {/* Thin White Vertical Divider Line with Minimal < > White Chevrons */}
      <div
        className="absolute top-0 bottom-0 z-10 w-[1.5px] bg-white/90 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center gap-2 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
          <ChevronLeft className="w-5 h-5" />
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>

      {/* Accessible Range Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare before and after for ${alt}`}
        className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}

export default function ResultsSection({
  title,
  results,
  limit,
  showViewMore = false,
}: {
  title: string;
  results: ResultItem[];
  limit?: number;
  showViewMore?: boolean;
}) {
  if (!results.length) return null;

  const visibleResults = limit ? results.slice(0, limit) : results;

  return (
    <section
      id="results"
      className="bg-[#2f4549] text-[#f4f4ef] py-24 sm:py-28 px-5 sm:px-10 lg:px-6"
    >
      <div className="max-w-[1360px] lg:max-w-none mx-auto flex flex-col gap-20 sm:gap-28">
        {/* Exact Framer Stacked Alternating Zigzag Blocks */}
        {visibleResults.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={item.id || idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
            >
              {/* Text Column */}
              <Reveal
                className={`lg:col-span-6 flex flex-col gap-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <h2 className="heading-display text-5xl sm:text-6xl lg:text-[68px] font-bold text-[#f4f4ef]">
                  {title}
                </h2>
                <blockquote className="font-sans text-lg sm:text-xl lg:text-[22px] italic leading-[1.55] text-[#e8ecec] max-w-xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="flex flex-col gap-0.5 pt-2">
                  <p className="font-semibold text-[16px] text-white">
                    {item.author_name}
                  </p>
                  <p className="text-[14px] text-[#b4c0c2]">
                    {item.author_meta}
                  </p>
                </div>
              </Reveal>

              {/* Near-Square Before/After Slider Column */}
              <Reveal
                delay={140}
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <BeforeAfterSlider
                  beforeUrl={item.before_image_url}
                  afterUrl={item.after_image_url}
                  alt={item.author_name}
                  beforePosition={item.before_position ?? 20}
                  afterPosition={item.after_position ?? 20}
                />
              </Reveal>
            </div>
          );
        })}

        {showViewMore && (
          <Reveal className="flex justify-center pt-2">
            <Link href="/results" className="rn-blue-btn">
              <span className="rn-bar" />
              <span>View More Results</span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
