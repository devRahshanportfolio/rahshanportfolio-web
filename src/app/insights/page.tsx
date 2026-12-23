import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getInsights, getSiteSettings } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [settings, insights] = await Promise.all([
    getSiteSettings(),
    getInsights(),
  ]);

  const categories = [
    "All",
    ...Array.from(new Set(insights.map((i) => i.category))),
  ];
  const activeCategory = category || "All";
  const filtered =
    activeCategory === "All"
      ? insights
      : insights.filter(
          (i) => i.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar brandName={settings.brand_name} />

      <main className="pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12 sm:gap-16">
          {/* Header */}
          <Reveal className="flex flex-col gap-5 max-w-3xl">
            <h1 className="heading-display text-5xl sm:text-7xl font-bold text-ink">
              {settings.insights_title}
            </h1>
            <p className="text-base sm:text-xl text-ink-muted leading-relaxed">
              {settings.insights_subtitle}
            </p>
          </Reveal>

          {/* Category Filter Pills */}
          <Reveal delay={100} className="flex flex-wrap gap-2.5">
            {categories.map((cat) => {
              const isActive =
                cat.toLowerCase() === activeCategory.toLowerCase();
              return (
                <Link
                  key={cat}
                  href={cat === "All" ? "/insights" : `/insights?category=${encodeURIComponent(cat)}`}
                  className={`px-5 py-2 rounded-full font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                    isActive
                      ? "bg-obsidian text-cream"
                      : "bg-white text-ink-muted border border-stone-border hover:bg-stone-warm hover:text-ink"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </Reveal>

          {/* Insights Grid */}
          <Reveal delay={180} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="group bg-white rounded-[20px] border border-stone-border/70 overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-warm">
                  {post.cover_image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-obsidian/80 backdrop-blur-sm text-cream font-mono text-[11px] uppercase tracking-[0.08em]">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex flex-col gap-4 flex-1 justify-between">
                  <div className="flex flex-col gap-3">
                    <h2 className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-snug text-ink group-hover:text-teal-deep transition-colors">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-stone-border/60 flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-muted">
                      {post.published_date} • {post.read_time}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-cream text-ink flex items-center justify-center group-hover:bg-obsidian group-hover:text-cream transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}

