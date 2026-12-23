import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ChatProvider } from "@/components/chat/ChatProvider";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { Nav } from "@/components/Nav";
import { CommandPalette } from "@/components/CommandPalette";
import { themeScript } from "@/components/ThemeToggle.script";
import { Footer } from "@/components/Footer";
import { getProjectSummaries } from "@/lib/content";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/lib/site";

// Fonts are in the repo, so builds don't depend on Google Fonts. Licences are next to the files.
const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const literata = localFont({ src: "./fonts/literata.woff2", variable: "--font-literata", weight: "200 900", display: "swap", preload: false });

// Lets search engines connect the site to the person and their profiles.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  url: site.url,
  jobTitle: site.role,
  description: site.tagline,
  email: `mailto:${site.email}`,
  affiliation: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
  sameAs: [site.github, site.linkedin],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName}, ${site.role}`, template: `%s | ${site.fullName}` },
  description: site.tagline,
  openGraph: { title: `${site.fullName}, ${site.role}`, description: site.tagline, type: "website", siteName: site.fullName },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f5fa" },
    { media: "(prefers-color-scheme: dark)", color: "#101a33" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const projects = getProjectSummaries();
  return (
    <html lang="en" className={`${archivo.variable} ${literata.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <ChatProvider projects={projects}>
          <Nav />
          <div id="main" className="overflow-x-clip">
            {children}
            <Footer />
          </div>
          <CommandPalette />
          <ChatWidget />
        </ChatProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
