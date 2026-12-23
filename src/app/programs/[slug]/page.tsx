import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Quote } from "lucide-react";
import { getProgramBySlug, getPrograms, getSiteSettings } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, program, allPrograms] = await Promise.all([
    getSiteSettings(),
    getProgramBySlug(slug),
    getPrograms(),
  ]);

  if (!program) {
    notFound();
  }

  const otherPrograms = allPrograms
    .filter((p) => p.slug !== program.slug)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar brandName={settings.brand_name} />

      <main className="pt-28 sm:pt-36">
        {/* Program Hero & Details */}
        <section className="px-4 sm:px-10 pb-20 sm:pb-28">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
            <Link
              href="/#programs"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted hover:text-ink transition-colors self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Programs</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Copy */}
              <Reveal className="lg:col-span-6 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <h1 className="heading-display text-5xl sm:text-6xl lg:text-[72px] font-bold text-ink">
                    {program.title}
                  </h1>
                  {program.tags && (
                    <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.08em] text-teal-deep">
                      {program.tags}
                    </p>
                  )}
                </div>

                {/* Level & Duration Meta Pills */}
                <div className="grid grid-cols-2 gap-4 py-5 border-y border-stone-border">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                      Level:
                    </span>
                    <span className="font-semibold text-base text-ink">
                      {program.level}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                      Duration:
                    </span>
                    <span className="font-semibold text-base text-ink">
                      {program.duration}
                    </span>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                  {program.overview || program.short_description}
                </p>

                {program.availability_note && (
                  <p className="text-sm font-medium text-ink bg-white border border-stone-border/70 rounded-xl px-4 py-3">
                    {program.availability_note}
                  </p>
                )}

                {/* What's Included */}
                {program.included_items.length > 0 && (
                  <div className="flex flex-col gap-4 pt-2">
                    <h5 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                      What&apos;s included
                    </h5>
                    <ul className="flex flex-col gap-3">
                      {program.included_items.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-[15px] text-ink"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-teal-deep text-cream flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2">
                  <a
                    href="#ready-to-begin"
                    className="rn-pill-btn bg-obsidian text-cream hover:bg-teal-deep"
                  >
                    <span>Book a Free Intro Call</span>
                    <span className="rn-pill-circle bg-cream text-obsidian">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </Reveal>

              {/* Right Cover Image */}
              <Reveal delay={140} className="lg:col-span-6">
                <div className="relative aspect-[4/3] lg:aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-stone-warm shadow-xl">
                  {program.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={program.image_url}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Program Client Result Highlight */}
        {program.result_quote && (
          <section className="bg-teal-deep text-cream py-20 px-4 sm:px-10">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <Reveal className="lg:col-span-4">
                <h2 className="heading-display text-4xl sm:text-6xl font-bold text-cream">
                  Results
                </h2>
              </Reveal>
              <Reveal delay={140} className="lg:col-span-8 bg-white/5 border border-white/10 rounded-[24px] p-8 sm:p-12 flex flex-col gap-6">
                <Quote className="w-8 h-8 text-cream/40" />
                <p className="text-xl sm:text-2xl italic leading-relaxed text-cream">
                  &ldquo;{program.result_quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-white/10">
                  <p className="font-semibold text-lg text-white">
                    {program.result_author}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-cream/65">
                    {program.result_meta}
                  </p>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* Ready to Begin Inquiry Section */}
        <section
          id="ready-to-begin"
          className="bg-cream text-ink py-20 sm:py-28 px-4 sm:px-10"
        >
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="heading-display text-4xl sm:text-6xl font-bold text-ink">
                Ready to Begin?
              </h2>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                Book a free 20-minute strategy call. We&apos;ll talk about where
                you are, where you want to be, and how {program.title} fits your
                goals.
              </p>
            </Reveal>
            <Reveal delay={140} className="lg:col-span-7">
              <ContactForm
                defaultProgram={program.title}
                programOptions={allPrograms.map((p) => p.title)}
                goalOptions={settings.goal_options}
                note={settings.contact_note}
                darkNote
              />
            </Reveal>
          </div>
        </section>

        {/* Other Programs */}
        {otherPrograms.length > 0 && (
          <section className="bg-cream text-ink py-16 px-4 sm:px-10 border-t border-stone-border">
            <div className="max-w-[1440px] mx-auto flex flex-col gap-10">
              <Reveal className="flex items-end justify-between gap-4">
                <h2 className="heading-display text-4xl sm:text-5xl font-bold text-ink">
                  Other programs
                </h2>
                <Link
                  href="/#programs"
                  className="font-mono text-xs uppercase tracking-[0.1em] text-ink hover:text-teal-deep underline underline-offset-4"
                >
                  Explore All
                </Link>
              </Reveal>
              <Reveal delay={120} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherPrograms.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/programs/${p.slug}`}
                    className="group bg-white rounded-[20px] border border-stone-border/70 p-6 sm:p-8 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform shadow-sm"
                  >
                    <div className="flex flex-col gap-3">
                      <h3 className="font-sans text-2xl font-semibold tracking-[-0.03em] text-ink group-hover:text-teal-deep transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-[15px] text-ink-muted leading-relaxed">
                        {p.short_description}
                      </p>
                      <div className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                        {p.level} • {p.duration}
                      </div>
                    </div>
                    <div className="relative aspect-[3/2] rounded-xl overflow-hidden bg-stone-warm">
                      {p.image_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-obsidian text-cream flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </Reveal>
            </div>
          </section>
        )}
      </main>

      <Footer settings={settings} />
    </div>
  );
}

