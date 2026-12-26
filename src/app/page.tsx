import { Calendar, Mail, MapPin, Phone } from "lucide-react";
import { getAllHomeContent } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramsCarousel from "@/components/ProgramsCarousel";
import ProcessSection from "@/components/ProcessSection";
import ResultsSection from "@/components/ResultsSection";
import FaqSection from "@/components/FaqSection";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { AnimatedRating } from "@/components/CountUp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, programs, benefits, processSteps, results, faqs } =
    await getAllHomeContent();

  // Extract the 4 benefit cards and the center gym photo for the exact 3-col checkerboard layout
  const b0 = benefits[0];
  const b1 = benefits[1];
  const b2 = benefits[2];
  const b3 = benefits[3];
  const centerBenefitImage = benefits.find((b) => b.image_url)?.image_url || "";

  return (
    <div className="min-h-screen bg-[#f4f4ef] text-[#1e2124]">
      <Navbar brandName={settings.brand_name} />

      <main>
        {/* 1. EXACT FRAMER CINEMATIC HERO (#top) */}
        <header
          id="top"
          className="relative min-h-screen w-full flex flex-col justify-between bg-[#111315] text-white px-5 sm:px-10 lg:px-6 pt-28 sm:pt-32 lg:pt-28 pb-4 sm:pb-6 lg:pb-7 overflow-hidden"
        >
          {/* Full-bleed Moody Gym Video / Poster (supports optional Mobile Hero Video) */}
          <div className="absolute inset-0 z-0">
            {settings.hero_video_url || settings.hero_mobile_video_url ? (
              <>
                {settings.hero_mobile_video_url && (
                  <video
                    src={settings.hero_mobile_video_url}
                    poster={settings.hero_poster_url}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="block md:hidden w-full h-full object-cover object-center"
                  />
                )}
                {settings.hero_video_url && (
                  <video
                    src={settings.hero_video_url}
                    poster={settings.hero_poster_url}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={`${
                      settings.hero_mobile_video_url ? "hidden md:block" : "block"
                    } w-full h-full object-cover object-center`}
                  />
                )}
              </>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.hero_poster_url}
                alt={settings.hero_title}
                className="w-full h-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85" />
          </div>

          <div className="relative z-10 max-w-[1360px] lg:max-w-none w-full mx-auto flex-1 lg:flex-none flex flex-col justify-between min-h-[calc(100svh-7.5rem)] pb-6 sm:min-h-0 sm:pb-0 lg:min-h-[calc(100vh-14.5rem)]">
            {/* Top-Right Credentials on mobile, original Top-Left-Center on desktop */}
            <Reveal delay={50} className="w-full pt-2 sm:pt-4 flex justify-end lg:justify-start lg:pl-[14%]">
              <p className="font-mono text-[12px] sm:text-[14px] uppercase tracking-[0.06em] leading-[1.55] text-white/90 text-right lg:text-left max-w-[260px] sm:max-w-[360px]">
                {settings.hero_credentials}
              </p>
            </Reveal>

            {/* Middle 3-Column Horizontal Band */}
            <div className="w-full flex-1 lg:flex-none lg:mt-auto pt-8 pb-2 sm:py-12 lg:pt-0 lg:pb-10 flex flex-col justify-between lg:grid lg:grid-cols-12 gap-8 sm:gap-10 lg:items-end">
              <div className="flex flex-col gap-6 lg:contents my-auto lg:my-0">
                {/* Stacked ©20 / 26 (above Personal Coach on mobile, center column on desktop) */}
                <Reveal delay={200} className="order-1 lg:order-2 lg:col-span-2 flex justify-end lg:justify-center select-none">
                  <div className="heading-display text-[40px] sm:text-[68px] font-bold leading-[0.88] text-white text-right">
                    <div>©{settings.hero_year_top}</div>
                    <div>{settings.hero_year_bottom}</div>
                  </div>
                </Reveal>

                {/* Tagline + Personal Coach (left corner beneath ©2026 on mobile, original left column on desktop) */}
                <Reveal delay={120} className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-start text-left gap-1.5 sm:gap-2 mt-10 sm:mt-12 lg:mt-0 lg:pb-1">
                  <p className="text-[15px] sm:text-[18px] font-medium text-white/90">
                    {settings.hero_title}
                  </p>
                  <h4 className="heading-display text-[32px] sm:text-[38px] font-bold text-white leading-[1.02] max-w-sm">
                    {settings.hero_subtitle}
                  </h4>
                </Reveal>
              </div>

              {/* Right: 3-line description + Royal Blue Left-Bar CTA */}
              <Reveal delay={280} className="lg:order-3 lg:col-span-5 flex flex-col items-start lg:justify-self-end gap-5 sm:gap-6 mt-auto lg:mt-0 lg:self-start">
                <p className="text-[15px] sm:text-[16px] font-medium text-white/90 leading-[1.5] max-w-[340px]">
                  {settings.hero_description}
                </p>
                <a href="#contact" className="rn-blue-btn w-full sm:w-auto">
                  <span className="rn-bar" />
                  <span className="flex-1 text-center sm:flex-none sm:text-left pr-4 sm:pr-0">
                    {settings.hero_cta_text}
                  </span>
                </a>
              </Reveal>
            </div>
          </div>

          {/* Bottom Edge-to-Edge Giant Condensed Off-White Wordmark */}
          <Reveal delay={350} className="relative z-10 w-full max-w-[1440px] lg:max-w-none mx-auto pt-8 sm:pt-4 lg:pt-2">
            <h1 className="heading-display w-full text-center font-bold text-[#f5f5f0] text-[clamp(4.5rem,18vw,16.5rem)] lg:text-[clamp(6rem,17.5vw,19rem)] leading-[0.84] tracking-[-0.01em] select-none">
              {settings.brand_name}
            </h1>
          </Reveal>
        </header>

        {/* 2. PURE WHITE SCROLLING TICKER STRIP (#social-proof) */}
        <section
          id="social-proof"
          className="bg-white h-[76px] flex items-center overflow-hidden"
        >
          <Reveal>
            <div className="animate-rn-marquee flex items-center">
              {[...settings.ticker_items, ...settings.ticker_items].map(
                (item, idx) => (
                  <div
                    key={`${item}-${idx}`}
                    className="flex items-center gap-10 px-5 shrink-0"
                  >
                    <span className="text-[#1e2124] font-bold text-base leading-none">
                      *
                    </span>
                    <span className="font-sans text-[16px] sm:text-[17px] uppercase tracking-[0.02em] text-[#1e2124] font-bold whitespace-nowrap">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </Reveal>
        </section>

        {/* 3. STATS & FEATURED QUOTE (#stats — Borderless 50/50 on #f4f4ef) */}
        <section
          id="stats"
          className="bg-[#f4f4ef] text-[#1e2124] pt-12 pb-10 sm:py-28 px-5 sm:px-10 lg:px-6"
        >
          <div className="max-w-[1360px] lg:max-w-none mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Massive 4.9/5 + Caption */}
            <Reveal className="lg:col-span-6 flex flex-col gap-3">
              <AnimatedRating
                rating={settings.stats_rating}
                className="heading-display text-[clamp(5.5rem,12vw,9.5rem)] font-bold text-[#1e2124] leading-[0.88]"
              />
              <p className="text-[15px] text-[#4d5051]">
                {settings.stats_label}
              </p>
            </Reveal>

            {/* Right: Borderless Quote Mark + Bold Condensed Uppercase Quote + Rounded-Square Avatar */}
            <Reveal delay={140} className="lg:col-span-6 flex flex-col gap-7">
              <div className="heading-display text-5xl text-[#1e2124] leading-none select-none">
                &rdquo;
              </div>
              <p className="heading-display text-[22px] sm:text-[26px] font-bold leading-[1.2] text-[#1e2124] max-w-xl">
                {settings.featured_quote}
              </p>
              <div className="flex items-center gap-3.5 pt-1">
                {settings.featured_avatar_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.featured_avatar_url}
                    alt={settings.featured_author}
                    className="w-[44px] h-[44px] rounded-[8px] object-cover bg-[#e6e0db] shrink-0"
                  />
                )}
                <div className="flex flex-col">
                  <p className="text-[15px] font-medium text-[#1e2124]">
                    {settings.featured_author}
                  </p>
                  <p className="text-[13px] text-[#7a7e80]">
                    {settings.featured_meta}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. YOUR COACH (#author — 50/50 Split with 1:1 Portrait + Signature SVG) */}
        <section
          id="author"
          className="bg-[#f4f4ef] text-[#1e2124] pt-6 pb-16 sm:pb-28 px-5 sm:px-10 lg:px-6"
        >
          <div className="max-w-[1360px] lg:max-w-none mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Portrait Photo Card (matching Programs card design) */}
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-square w-full rounded-[14px] overflow-hidden bg-[#1e2124]/40 shadow-sm">
                {settings.coach_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.coach_image_url}
                    alt={settings.coach_name}
                    className="w-full h-full object-cover object-center"
                  />
                )}
              </div>
            </Reveal>

            {/* Right: YOUR COACH + Cursive Signature + Coach Name + Bio */}
            <Reveal delay={140} className="lg:col-span-6 flex flex-col gap-6 w-full">
              <div className="flex flex-col gap-3">
                <h2 className="heading-display text-5xl sm:text-6xl lg:text-[68px] font-bold text-[#1e2124]">
                  {settings.coach_section_title}
                </h2>
                {/* Handwritten Cursive Signature Motif */}
                <svg
                  viewBox="0 0 180 46"
                  className="w-36 h-10 text-[#1e2124]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 36 C16 14, 24 8, 30 10 C38 12, 34 24, 20 26 C30 28, 38 35, 48 34 C54 33, 60 20, 64 14 C65 24, 65 32, 66 35 C72 24, 82 14, 88 14 C92 14, 92 31, 98 32 C108 34, 126 26, 166 22" />
                </svg>
              </div>

              <div className="flex flex-col gap-1">
                <p className="heading-display text-[22px] font-bold text-[#1e2124]">
                  {settings.coach_name}
                </p>
                <p className="text-[15px] text-[#4d5051]">
                  {settings.coach_credentials}
                </p>
              </div>

              <div className="flex flex-col gap-5 pt-2 font-sans">
                <p className="text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-[#1e2124]">
                  {settings.coach_headline}
                </p>
                <p className="text-[17px] sm:text-[18px] tracking-[-0.01em] text-[#1e2124] leading-[1.52]">
                  {settings.coach_bio_1}
                </p>
                <p className="text-[17px] sm:text-[18px] tracking-[-0.01em] text-[#1e2124] leading-[1.52]">
                  {settings.coach_bio_2}
                </p>
                <p className="text-[17px] sm:text-[18px] tracking-[-0.01em] text-[#1e2124] leading-[1.52]">
                  {settings.coach_bio_3}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. PROGRAMS CAROUSEL (#programs on #2f4549) */}
        <ProgramsCarousel title={settings.programs_title} programs={programs} />

        {/* 6. BENEFITS (#benefits — White Container + 3-Col Checkerboard + Protruding Center Photo) */}
        <section
          id="benefits"
          className="bg-[#f4f4ef] text-[#1e2124] pt-12 pb-16 sm:py-28 px-5 sm:px-10 lg:px-6"
        >
          <div className="max-w-[1040px] mx-auto flex flex-col items-center gap-10 sm:gap-24">
            <Reveal className="w-full sm:w-auto">
              <h2 className="heading-display text-left sm:text-center text-[clamp(1.65rem,7.5vw,2.25rem)] sm:text-6xl lg:text-[68px] font-bold text-[#1e2124] max-w-3xl">
                {settings.benefits_title}
              </h2>
            </Reveal>

            {/* Pure White Outer Container */}
            <Reveal delay={100} className="-mx-5 w-[calc(100%+2.5rem)] sm:mx-0 sm:w-full bg-white rounded-none sm:rounded-[16px] px-5 py-7 sm:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-stretch">
                {/* Left Column: Dark Teal Top + Warm Sand Bottom */}
                <Reveal delay={160} className="flex flex-col gap-6 justify-between lg:pt-16">
                  {b0 && (
                    <div className="flex-1 bg-[#2f4549] text-white rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-3 sm:gap-6 sm:min-h-[200px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b0.title}
                      </h3>
                      <p className="text-[15px] text-[#e0e6e7] leading-[1.55]">
                        {b0.description}
                      </p>
                    </div>
                  )}
                  {b1 && (
                    <div className="flex-1 bg-[#e6e0db] text-[#1e2124] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-3 sm:gap-6 sm:min-h-[200px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b1.title}
                      </h3>
                      <p className="text-[15px] text-[#3a3d40] leading-[1.55]">
                        {b1.description}
                      </p>
                    </div>
                  )}
                </Reveal>

                {/* Center Column: Vertical Gym Photo Protruding Slightly Above Top Edge */}
                <Reveal delay={240} className="relative lg:-mt-20 min-h-[340px] lg:h-[520px] rounded-[16px] overflow-hidden bg-[#1e2124] shadow-lg">
                  {centerBenefitImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={centerBenefitImage}
                      alt={settings.brand_name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </Reveal>

                {/* Right Column: Warm Sand Top + Dark Teal Bottom */}
                <Reveal delay={320} className="flex flex-col gap-6 justify-between lg:pt-16">
                  {b2 && (
                    <div className="flex-1 bg-[#e6e0db] text-[#1e2124] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-3 sm:gap-6 sm:min-h-[200px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b2.title}
                      </h3>
                      <p className="text-[15px] text-[#3a3d40] leading-[1.55]">
                        {b2.description}
                      </p>
                    </div>
                  )}
                  {b3 && (
                    <div className="flex-1 bg-[#2f4549] text-white rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-3 sm:gap-6 sm:min-h-[200px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b3.title}
                      </h3>
                      <p className="text-[15px] text-[#e0e6e7] leading-[1.55]">
                        {b3.description}
                      </p>
                    </div>
                  )}
                </Reveal>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. 4-STEP PROCESS (#process) */}
        <ProcessSection
          title={settings.process_title}
          subtitle={settings.process_subtitle}
          ctaText={settings.process_cta_text}
          steps={processSteps}
        />

        {/* 8. RESULTS (#results — Show 2 on Homepage + View More button) */}
        <ResultsSection
          title={settings.results_title}
          results={results}
          limit={2}
          showViewMore
        />

        {/* 9. FAQ (#faq — Centered White Cards + Pale Ice-Blue Button) */}
        <FaqSection
          title={settings.faq_title}
          ctaTitle={settings.faq_cta_title}
          ctaLabel={settings.faq_cta_label}
          email={settings.contact_email}
          faqs={faqs}
        />

        {/* 10. CONTACT (#contact — Full-bleed Moody Gym Photo + #f4f4ef Form Card) */}
        <section
          id="contact"
          className="relative bg-[#14171a] text-white py-24 sm:py-28 px-5 sm:px-10 lg:px-6 overflow-hidden"
        >
          {settings.contact_bg_url && (
            <div className="absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={settings.contact_bg_url}
                alt="Contact background"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/55" />
            </div>
          )}

          <div className="relative z-10 max-w-[1360px] lg:max-w-none mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading + Intro + 4 Underlined Links with White Icon Badges */}
            <Reveal className="lg:col-span-6 flex flex-col gap-8">
              <div className="flex flex-col gap-5">
                <h2 className="heading-display text-5xl sm:text-6xl lg:text-[64px] font-bold text-[#f4f4ef] max-w-lg">
                  {settings.contact_title}
                </h2>
                <p className="text-[16px] text-white/85 leading-[1.6] max-w-md">
                  {settings.contact_subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-4 pt-2">
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="inline-flex items-center gap-3.5 text-white hover:text-[#dce8ff] transition-colors"
                >
                  <span className="w-6 h-6 rounded-[6px] bg-white text-[#1e2124] flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[15px] underline underline-offset-4">
                    {settings.contact_email}
                  </span>
                </a>

                <a
                  href={`tel:${settings.contact_phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-3.5 text-white hover:text-[#dce8ff] transition-colors"
                >
                  <span className="w-6 h-6 rounded-[6px] bg-white text-[#1e2124] flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[15px] underline underline-offset-4">
                    {settings.contact_phone}
                  </span>
                </a>

                <a
                  href={settings.contact_cal_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3.5 text-white hover:text-[#dce8ff] transition-colors"
                >
                  <span className="w-6 h-6 rounded-[6px] bg-white text-[#1e2124] flex items-center justify-center shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[15px] underline underline-offset-4">
                    {settings.contact_cal_label}
                  </span>
                </a>

                <a
                  href={settings.contact_maps_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3.5 text-white hover:text-[#dce8ff] transition-colors"
                >
                  <span className="w-6 h-6 rounded-[6px] bg-white text-[#1e2124] flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[15px] underline underline-offset-4">
                    {settings.contact_address}
                  </span>
                </a>
              </div>
            </Reveal>

            {/* Right Column: Off-White Form Card + Caption Below */}
            <Reveal delay={140} className="lg:col-span-6">
              <ContactForm
                programOptions={programs.map((p) => p.title)}
                goalOptions={settings.goal_options}
                note={settings.contact_note}
              />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
