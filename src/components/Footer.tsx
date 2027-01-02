import Link from "next/link";
import { SiteSettings } from "@/lib/types";
import Reveal from "@/components/Reveal";

function SocialBadgeIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("x") || key.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (key.includes("instagram")) {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes("facebook")) {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
      </svg>
    );
  }
  if (key.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81M10 15V9l5.2 3z" />
    </svg>
  );
}

export default function Footer({ settings }: { settings: SiteSettings }) {
  const activeSocialLinks = (settings.social_links || []).filter(
    (s) => s.url && s.url.trim() !== "" && s.url.trim() !== "#"
  );

  return (
    <footer className="bg-[#f4f4ef] text-[#1e2124] px-5 sm:px-10 lg:px-6 pt-20 pb-6 overflow-hidden">
      <div className="max-w-[1360px] lg:max-w-none mx-auto flex flex-col gap-14">
        {/* Top 4-Column Row (Open on #f4f4ef, NO dark card) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Col 1: Giant Condensed Tagline + Copyright */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <h4 className="heading-display text-3xl sm:text-[36px] font-bold leading-[1.06] max-w-sm text-[#1e2124]">
              {settings.footer_tagline}
            </h4>
            <p className="text-[13px] text-[#4d5051]">
              {settings.copyright_text}
            </p>
          </div>

          {/* Col 2, 3, 4: SITEMAP, LEGAL, FOLLOW */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* SITEMAP */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7a7e80]">
                SITEMAP
              </p>
              <div className="flex flex-col gap-2.5 text-[13px] font-semibold uppercase tracking-[0.02em]">
                <Link href="/#author" className="hover:text-[#2563eb] transition-colors">
                  About
                </Link>
                <Link href="/#programs" className="hover:text-[#2563eb] transition-colors">
                  Programs
                </Link>
                <Link href="/#results" className="hover:text-[#2563eb] transition-colors">
                  Results
                </Link>
                <Link href="/#process" className="hover:text-[#2563eb] transition-colors">
                  Process
                </Link>
              </div>
            </div>

            {/* LEGAL */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7a7e80]">
                LEGAL
              </p>
              <div className="flex flex-col gap-2.5 text-[13px] font-semibold uppercase tracking-[0.02em]">
                <Link href="/legal/privacy-policy" className="hover:text-[#2563eb] transition-colors">
                  Privacy policy
                </Link>
                <Link href="/legal/terms-of-service" className="hover:text-[#2563eb] transition-colors">
                  Terms of service
                </Link>
              </div>
            </div>

            {/* FOLLOW with Dark Charcoal Rounded-Square Social Icons */}
            {activeSocialLinks.length > 0 && (
              <div className="flex flex-col gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7a7e80]">
                  FOLLOW
                </p>
                <div className="flex flex-col gap-2.5">
                  {activeSocialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.02em] text-[#1e2124] hover:text-[#2563eb] transition-colors"
                    >
                      <span className="w-6 h-6 rounded-[6px] bg-[#1e2124] text-white flex items-center justify-center group-hover:bg-[#2563eb] transition-colors shrink-0">
                        <SocialBadgeIcon label={s.label} />
                      </span>
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* Massive Edge-to-Edge Dark Charcoal Brand Wordmark */}
        <Reveal delay={140} className="pt-4 w-full">
          <Link
            href="/"
            className="block w-full text-center font-display font-bold text-[clamp(4.2rem,20vw,18rem)] leading-[0.82] tracking-[-0.03em] text-[#1e2124] hover:text-[#2f4549] transition-colors uppercase select-none"
          >
            {settings.footer_wordmark || settings.brand_name}
          </Link>
        </Reveal>
      </div>
    </footer>
  );
}
