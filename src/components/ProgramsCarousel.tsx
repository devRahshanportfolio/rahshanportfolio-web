"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ProgramItem } from "@/lib/types";
import Reveal from "@/components/Reveal";

export default function ProgramsCarousel({
  title,
  programs,
}: {
  title: string;
  programs: ProgramItem[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);

  function smoothScrollLeft(el: HTMLElement, target: number, duration = 380) {
    if (animRef.current) cancelAnimationFrame(animRef.current);

    const start = el.scrollLeft;
    const distance = target - start;
    if (Math.abs(distance) < 1) return;

    const startTime = performance.now();
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      el.scrollLeft = start + distance * easeOutCubic(progress);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      }
    };

    animRef.current = requestAnimationFrame(step);
  }

  function scrollByCard(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth < 640 ? 20 : 32;
    const step = firstCard
      ? firstCard.offsetWidth + gap
      : Math.min(440, el.clientWidth * 0.85);
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    let target: number;
    if (dir === 1 && el.scrollLeft >= maxScroll - 4) {
      target = 0;
    } else if (dir === -1 && el.scrollLeft <= 4) {
      target = maxScroll;
    } else {
      target = Math.max(0, Math.min(maxScroll, el.scrollLeft + dir * step));
    }

    smoothScrollLeft(el, target);
  }

  return (
    <section
      id="programs"
      className="bg-[#2f4549] text-[#f4f4ef] py-24 sm:py-28 px-5 sm:px-10 lg:px-6 overflow-hidden"
    >
      <div className="max-w-[1360px] lg:max-w-none mx-auto flex flex-col gap-12 sm:gap-16">
        {/* Header Row: Giant 2-line Heading Left + Dark Rounded-Square Arrows Right */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="heading-display text-5xl sm:text-6xl lg:text-[68px] font-bold text-[#f4f4ef] max-w-xl">
            {title}
          </h2>
          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous program"
              className="w-10 h-10 rounded-[8px] bg-[#1e2124] text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next program"
              className="w-10 h-10 rounded-[8px] bg-[#1e2124] text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Reveal>

        {/* Borderless Carousel directly on #2f4549 */}
        <Reveal delay={140}>
          <div
            ref={trackRef}
            className="flex gap-5 sm:gap-8 overflow-x-auto no-scrollbar pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
          {programs.map((program, idx) => (
            <Link
              key={`${program.slug}-${idx}`}
              href={`/programs/${program.slug}`}
              className="group shrink-0 w-[78vw] sm:w-[380px] lg:w-[calc(33.333%-21.33px)] flex flex-col justify-between gap-6"
            >
              {/* Top Text Stack directly on #2f4549 */}
              <div className="flex flex-col gap-3">
                <h3 className="heading-display text-[28px] sm:text-[30px] font-bold text-white leading-[1.08] group-hover:text-[#dce8ff] transition-colors">
                  {program.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#d1d8da]">
                  {program.short_description}
                </p>
                <div className="flex items-center gap-2 pt-1 text-[15px] font-semibold text-white">
                  <span>{program.level}</span>
                  <span>•</span>
                  <span>{program.duration}</span>
                </div>
              </div>

              {/* Bottom Image with White Rounded-Rect Arrow Button in Bottom-Right */}
              <div className="relative aspect-square w-full rounded-[14px] overflow-hidden bg-[#1e2124]/40">
                {program.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={program.image_url}
                    alt={program.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-[#1e2124]/40" />
                )}
                <span className="absolute bottom-4 right-4 w-[44px] h-[32px] rounded-[8px] bg-white text-[#1e2124] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
