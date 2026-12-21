import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteSettings } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default async function NotFound() {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col justify-between">
      <Navbar brandName={settings.brand_name} />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-40 gap-6">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-teal-deep">
          Error 404
        </span>
        <h1 className="heading-display text-6xl sm:text-8xl font-bold text-ink">
          Page Not Found
        </h1>
        <p className="text-base sm:text-lg text-ink-muted max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="rn-pill-btn mt-2 bg-obsidian text-cream hover:bg-teal-deep"
        >
          <span>Back to Home</span>
          <span className="rn-pill-circle bg-cream text-obsidian">
            <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      </main>
      <Footer settings={settings} />
    </div>
  );
}

