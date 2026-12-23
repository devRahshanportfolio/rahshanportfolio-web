import { notFound } from "next/navigation";
import { getLegalPage, getSiteSettings } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RichText from "@/components/RichText";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function LegalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, page] = await Promise.all([
    getSiteSettings(),
    getLegalPage(slug),
  ]);

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar brandName={settings.brand_name} />

      <main className="pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-10">
        <div className="max-w-3xl mx-auto flex flex-col gap-8">
          <Reveal className="flex flex-col gap-4">
            <h1 className="heading-display text-5xl sm:text-6xl font-bold text-ink">
              {page.title}
            </h1>
            {page.subtitle && (
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                {page.subtitle}
              </p>
            )}
            {page.last_updated && (
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Last Updated: {page.last_updated}
              </p>
            )}
          </Reveal>

          <Reveal delay={120} className="bg-white rounded-[24px] border border-stone-border/70 p-7 sm:p-12 shadow-sm">
            <RichText content={page.content} />
          </Reveal>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}

