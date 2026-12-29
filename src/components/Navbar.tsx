"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/#programs" },
  { label: "Results", href: "/#results" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#author" },
  { label: "FAQs", href: "/#faq" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar({ brandName = "RN" }: { brandName?: string }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  function smoothScrollToY(targetY: number, duration = 750) {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    const startTime = performance.now();
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    setOpen(false);
    if (pathname !== "/") return;

    if (href === "/") {
      e.preventDefault();
      window.history.pushState(null, "", "/");
      smoothScrollToY(0);
      return;
    }

    if (href.startsWith("/#")) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        window.history.pushState(null, "", href);
        const top = target.getBoundingClientRect().top + window.scrollY;
        smoothScrollToY(top);
      }
    }
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div
      ref={navRef}
      className="fixed top-6 left-6 z-50 pointer-events-none"
    >
      <nav className="relative flex flex-col items-start pointer-events-none w-[184px]">
        {/* Exact Framer Top-Left Pill: White when closed, Inverts to Dark #26292c when open */}
        <div
          className={`pointer-events-auto w-full h-[44px] flex items-center justify-between rounded-[10px] pl-4 pr-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.16)] transition-colors duration-200 ${
            open ? "bg-[#26292c] text-white" : "bg-white text-[#1e2124]"
          }`}
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-display font-bold text-[19px] tracking-[0.04em] uppercase leading-none select-none"
            aria-label={`${brandName} Home`}
          >
            {brandName}
          </Link>

          {/* Exact Framer Flip-Switch Toggle Button (44x32px) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className={`relative w-[44px] h-[32px] rounded-[8px] flex items-center justify-center transition-colors duration-200 ${
              open ? "bg-white" : "bg-[#1e2124]"
            }`}
          >
            <span
              className={`block w-[18px] h-[2px] rounded-full transition-all duration-200 ${
                open
                  ? "bg-[#1e2124] translate-y-[4px]"
                  : "bg-white -translate-y-[4px]"
              }`}
            />
          </button>
        </div>

        {/* Exact Framer Matching-Width Dark Dropdown Card (No Arrows, Clean Links) */}
        <div
          className={`mt-2 w-[184px] origin-top transition-all duration-200 ease-out ${
            open
              ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="bg-[#26292c] rounded-[14px] px-4 py-3 shadow-2xl border border-white/[0.06]">
            <ul className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block py-2 text-[15px] font-medium tracking-[-0.01em] text-[#a1a1aa] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
