import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getInsightBySlug, getInsights, getSiteSettings } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RichText from "@/components/RichText";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, post, allPosts] = await Promise.all([
    getSiteSettings(),
    getInsightBySlug(slug),
    getInsights(),
  ]);

  if (!post) {
    notFound();
  }

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar brandName={settings.brand_name} />

      <main className="pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-10">
        <article className="max-w-4xl mx-auto flex flex-col gap-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted hover:text-ink transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </Link>

          <Reveal className="flex flex-col gap-6">
            <span className="self-start px-3.5 py-1 rounded-full bg-teal-deep text-cream font-mono text-xs uppercase tracking-[0.08em]">
              {post.category}
            </span>
            <h1 className="heading-display text-4xl sm:text-6xl font-bold text-ink leading-[1.02]">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-stone-border font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              <span>{post.author_name}</span>
              <span>•</span>
              <span>{post.published_date}</span>
              <span>•</span>
              <span>{post.read_time}</span>
            </div>
          </Reveal>

          {post.cover_image_url && (
            <Reveal delay={100} className="aspect-[16/9] w-full rounded-[24px] overflow-hidden bg-stone-warm shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover_image_url}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </Reveal>
          )}

          <Reveal delay={160} className="bg-white rounded-[24px] border border-stone-border/70 p-7 sm:p-12 shadow-sm">
            <RichText content={post.content} />
          </Reveal>
        </article>

        {/* Related Insights */}
        {related.length > 0 && (
          <section className="max-w-[1440px] mx-auto mt-24 pt-16 border-t border-stone-border flex flex-col gap-10">
            <Reveal>
              <h2 className="heading-display text-4xl sm:text-5xl font-bold text-ink">
                More Insights
              </h2>
            </Reveal>
            <Reveal delay={120} className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group bg-white rounded-[20px] border border-stone-border/70 p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform"
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-teal-deep">
                      {item.category}
                    </span>
                    <h3 className="font-sans text-xl font-semibold tracking-[-0.02em] text-ink group-hover:text-teal-deep transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-stone-border/60 font-mono text-xs text-ink-muted">
                    <span>
                      {item.published_date} • {item.read_time}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </Reveal>
          </section>
        )}
      </main>

      <Footer settings={settings} />
    </div>
  );
}

