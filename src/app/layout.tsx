import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getSiteSettings();
    const title = settings.brand_name
      ? `${settings.brand_name} — ${settings.hero_subtitle || "Personal Training"}`
      : "RN";
    return {
      title,
      description: settings.hero_description || "",
      icons: {
        icon: "/favicon.png?v=4",
        shortcut: "/favicon.png?v=4",
        apple: "/favicon.png?v=4",
      },
    };
  } catch {
    return {
      title: "RN",
      icons: {
        icon: "/favicon.png?v=4",
        shortcut: "/favicon.png?v=4",
        apple: "/favicon.png?v=4",
      },
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;900&family=Inter:wght@400;600;700&family=Oswald:wght@600;700&family=Roboto+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-ink font-sans antialiased selection:bg-teal-deep selection:text-cream">
        {children}
      </body>
    </html>
  );
}
