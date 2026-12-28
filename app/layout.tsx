import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/layout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samruddhi Mhaske | Portfolio",
  description:
    "Personal portfolio of Samruddhi Mhaske, a third-year Electronics and Telecommunication Engineering student.",
};

export const viewport: Viewport = {
  themeColor: "#080A12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased scroll-pt-20`}
    >
      <body className="min-h-full bg-background text-foreground font-sans overflow-x-clip flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-surface-elevated focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-foreground focus:border focus:border-accent-primary focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1 flex flex-col pt-16">
            {children}
          </main>
        </MotionProvider>
      </body>
    </html>
  );
}
