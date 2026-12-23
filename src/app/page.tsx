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
          className="relative min-h-screen w-full flex flex-col justify-between bg-[#111315] text-white px-5 sm:px-10 pt-28 sm:pt-32 pb-4 sm:pb-6 overflow-hidden"
        >
          {/* Full-bleed Moody Gym Video / Poster */}
          <div className="absolute inset-0 z-0">
            {settings.hero_video_url ? (
              <video
                src={settings.hero_video_url}
                poster={settings.hero_poster_url}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-center"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.hero_poster_url}
                alt={settings.hero_title}
                className="w-full h-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />
          </div>

          {/* Top-Left-Center 2-line Credentials */}
          <Reveal delay={50} className="relative z-10 max-w-[1360px] w-full mx-auto pt-4 sm:pl-[14%]">
            <p className="text-[15px] sm:text-[16px] leading-[1.4] text-white/90 max-w-[260px]">
              {settings.hero_credentials}
            </p>
          </Reveal>

          {/* Middle 3-Column Horizontal Band */}
          <div className="relative z-10 max-w-[1360px] w-full mx-auto my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Small tagline + Bold Condensed 2-line Subheading */}
            <Reveal delay={120} className="lg:col-span-5 flex flex-col gap-2">
              <p className="text-[16px] sm:text-[18px] font-medium text-white/90">
                {settings.hero_title}
              </p>
              <h4 className="heading-display text-[32px] sm:text-[38px] font-bold text-white leading-[1.02] max-w-sm">
                {settings.hero_subtitle}
              </h4>
            </Reveal>

            {/* Center: Stacked ©20 / 26 */}
            <Reveal delay={200} className="lg:col-span-2 flex lg:justify-center select-none">
              <div className="heading-display text-[48px] sm:text-[54px] font-bold leading-[0.88] text-white text-left lg:text-center">
                <div>©{settings.hero_year_top}</div>
                <div>{settings.hero_year_bottom}</div>
              </div>
            </Reveal>

            {/* Right: 3-line description + Royal Blue Left-Bar CTA */}
            <Reveal delay={280} className="lg:col-span-5 flex flex-col items-start lg:items-start lg:pl-12 gap-6">
              <p className="text-[15px] sm:text-[16px] text-white/85 leading-[1.5] max-w-[340px]">
                {settings.hero_description}
              </p>
              <a href="#contact" className="rn-blue-btn">
                <span className="rn-bar" />
                <span>{settings.hero_cta_text}</span>
              </a>
            </Reveal>
          </div>

          {/* Bottom Edge-to-Edge Giant Condensed Off-White Wordmark */}
          <Reveal delay={350} className="relative z-10 w-full max-w-[1440px] mx-auto pt-4">
            <h1 className="heading-display w-full text-center font-bold text-[#f5f5f0] text-[clamp(4.5rem,18vw,16.5rem)] leading-[0.82] tracking-[-0.03em] select-none">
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
                    <span className="font-sans text-[14px] sm:text-[15px] uppercase tracking-[0.02em] text-[#1e2124] font-medium whitespace-nowrap">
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
          className="bg-[#f4f4ef] text-[#1e2124] py-24 sm:py-28 px-5 sm:px-10"
        >
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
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
          className="bg-[#f4f4ef] text-[#1e2124] py-20 sm:py-28 px-5 sm:px-10"
        >
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Near-square 1:1 Portrait Photo */}
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-square w-full rounded-[16px] overflow-hidden bg-[#e6e0db]">
                {settings.coach_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.coach_image_url}
                    alt={settings.coach_name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </Reveal>

            {/* Right: YOUR COACH + Cursive Signature + Coach Name + Bio */}
            <Reveal delay={140} className="lg:col-span-6 flex flex-col gap-6 max-w-[540px]">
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

              <div className="flex flex-col gap-5 pt-2">
                <p className="text-[17px] font-semibold text-[#1e2124]">
                  {settings.coach_headline}
                </p>
                <p className="text-[16px] text-[#4d5051] leading-[1.65]">
                  {settings.coach_bio_1}
                </p>
                <p className="text-[16px] text-[#4d5051] leading-[1.65]">
                  {settings.coach_bio_2}
                </p>
                <p className="text-[16px] text-[#4d5051] leading-[1.65]">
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
          className="bg-[#f4f4ef] text-[#1e2124] py-24 sm:py-28 px-5 sm:px-10"
        >
          <div className="max-w-[1080px] mx-auto flex flex-col items-center gap-20 sm:gap-24">
            <Reveal>
              <h2 className="heading-display text-center text-5xl sm:text-6xl lg:text-[68px] font-bold text-[#1e2124] max-w-3xl">
                {settings.benefits_title}
              </h2>
            </Reveal>

            {/* Pure White Outer Container */}
            <Reveal delay={100} className="w-full bg-white rounded-[16px] p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {/* Left Column: Dark Teal Top + Warm Sand Bottom */}
                <Reveal delay={160} className="flex flex-col gap-6 justify-between">
                  {b0 && (
                    <div className="flex-1 bg-[#2f4549] text-white rounded-[10px] p-7 flex flex-col justify-between gap-8 min-h-[240px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b0.title}
                      </h3>
                      <p className="text-[15px] text-[#e0e6e7] leading-[1.55]">
                        {b0.description}
                      </p>
                    </div>
                  )}
                  {b1 && (
                    <div className="flex-1 bg-[#e6e0db] text-[#1e2124] rounded-[10px] p-7 flex flex-col justify-between gap-8 min-h-[240px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b1.title}
                      </h3>
                      <p className="text-[15px] text-[#3a3d40] leading-[1.55]">
                        {b1.description}
                      </p>
                    </div>
                  )}
                </Reveal>

                {/* Center Column: Tall Vertical Gym Photo Protruding Above Top Edge */}
                <Reveal delay={240} className="relative lg:-mt-20 min-h-[380px] lg:min-h-full rounded-[16px] overflow-hidden bg-[#1e2124] shadow-lg">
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
                <Reveal delay={320} className="flex flex-col gap-6 justify-between">
                  {b2 && (
                    <div className="flex-1 bg-[#e6e0db] text-[#1e2124] rounded-[10px] p-7 flex flex-col justify-between gap-8 min-h-[240px]">
                      <h3 className="heading-display text-[26px] font-bold leading-[1.08]">
                        {b2.title}
                      </h3>
                      <p className="text-[15px] text-[#3a3d40] leading-[1.55]">
                        {b2.description}
                      </p>
                    </div>
                  )}
                  {b3 && (
                    <div className="flex-1 bg-[#2f4549] text-white rounded-[10px] p-7 flex flex-col justify-between gap-8 min-h-[240px]">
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

        {/* 8. RESULTS (#results — Stacked Alternating Zigzag on #2f4549) */}
        <ResultsSection title={settings.results_title} results={results} />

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
          className="relative bg-[#14171a] text-white py-24 sm:py-28 px-5 sm:px-10 overflow-hidden"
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

          <div className="relative z-10 max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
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
