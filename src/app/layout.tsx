import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Streaming Tech TV+",
  description:
    "The Home of Streaming Tech talks curated from all over the world and the only place for Streaming Tech Sweden talks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-bg-primary text-text-primary antialiased min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-accent-primary focus:text-white focus:rounded-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <footer className="border-t border-border-subtle mt-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col gap-8">
              {/* Top row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-bold text-text-primary tracking-tight">
                      Streaming Tech TV<span className="text-accent-primary">+</span>
                    </span>
                  </div>
                  <p className="text-sm text-text-tertiary max-w-md">
                    The only place for Streaming Tech talks in the Nordics.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href="https://slack.streamingtech.se"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    Join Slack Community
                  </a>
                  <a
                    href="https://streamingtech.se"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    streamingtech.se
                  </a>
                </div>
              </div>
              {/* Bottom row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border-subtle">
                <nav
                  className="flex items-center gap-6 text-sm text-text-tertiary"
                  aria-label="Footer navigation"
                >
                  <span className="hover:text-text-secondary cursor-pointer transition-colors">
                    About
                  </span>
                  <span className="hover:text-text-secondary cursor-pointer transition-colors">
                    Accessibility
                  </span>
                  <span className="hover:text-text-secondary cursor-pointer transition-colors">
                    Privacy
                  </span>
                  <span className="hover:text-text-secondary cursor-pointer transition-colors">
                    Terms
                  </span>
                </nav>
                <p className="text-xs text-text-tertiary">
                  Powered by{" "}
                  <a
                    href="https://www.eyevinntechnology.se"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-primary hover:text-accent-hover transition-colors"
                  >
                    Eyevinn Technology
                  </a>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
