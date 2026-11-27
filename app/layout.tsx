import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "DemoPage + Next.js App Router Starter",
  description:
    "Put a live, read-only AI product demo with docs-cited Q&A behind your Book a demo button in Next.js App Router.",
};

const DEMO_SLUG = process.env.NEXT_PUBLIC_DEMOPAGE_SLUG || "demopage";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif", color: "#111", background: "#fafafa" }}>
        {children}
        {/* Loaded once in the root layout; no 'use client' wrapper required. */}
        <Script
          src="https://app.demopage.io/embed.js"
          data-demo={DEMO_SLUG}
          data-button="none"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
