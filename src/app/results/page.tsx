import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getResults, getSiteSettings } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BeforeAfterSlider } from "@/components/ResultsSection";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function AllResultsPage() {
  const [settings, results] = await Promise.all([
    getSiteSettings(),
    getResults(),
  ]);

  return (
    <div className="min-h-screen bg-[#2f4549] text-[#f4f4ef]">
      <Navbar brandName={settings.brand_name} />

      <main className="pt-32 sm:pt-40 pb-24 sm:pb-28 px-5 sm:px-10 lg:px-6">
        <div className="max-w-[1360px] lg:max-w-none mx-auto flex flex-col gap-16 sm:gap-24">
          {/* Header */}
          <div className="flex flex-col gap-5 max-w-3xl">
            <Link
              href="/#results"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#b4c0c2] hover:text-white transition-colors self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <h1 className="heading-display text-5xl sm:text-7xl font-bold text-[#f4f4ef]">
              {settings.results_title}
            </h1>
            {settings.results_page_subtitle && (
              <p className="text-base sm:text-lg text-[#d1d8da] leading-relaxed">
                {settings.results_page_subtitle}
              </p>
            )}
          </div>

          {/* All Transformations */}
          {results.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center text-[#d1d8da]">
              No client results published yet.
            </div>
          ) : (
            <div className="flex flex-col gap-20 sm:gap-28">
              {results.map((item, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <div
                    key={item.id || idx}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                  >
                    {/* Quote & Client Info */}
                    <Reveal
                      className={`lg:col-span-6 flex flex-col gap-6 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#b4c0c2]">
                        Transformation {String(idx + 1).padStart(2, "0")}
                      </span>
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

                    {/* Interactive Before/After Slider */}
                    <Reveal
                      delay={120}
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
            </div>
          )}

          {/* Bottom CTA */}
          {(settings.results_cta_title || settings.results_cta_subtitle) && (
            <Reveal className="pt-12 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-col gap-2">
                {settings.results_cta_title && (
                  <h2 className="heading-display text-4xl sm:text-5xl font-bold text-[#f4f4ef]">
                    {settings.results_cta_title}
                  </h2>
                )}
                {settings.results_cta_subtitle && (
                  <p className="text-[15px] text-[#d1d8da]">
                    {settings.results_cta_subtitle}
                  </p>
                )}
              </div>
              {settings.process_cta_text && (
                <Link href="/#contact" className="rn-blue-btn self-start sm:self-auto">
                  <span className="rn-bar" />
                  <span>{settings.process_cta_text}</span>
                </Link>
              )}
            </Reveal>
          )}
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}

