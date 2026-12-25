import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-sans-thai/thai-400.css";
import "@fontsource/ibm-plex-sans-thai/thai-500.css";
import "@fontsource/ibm-plex-sans-thai/thai-600.css";
import "./globals.css";
import "./studio.css";
import "./presentation.css";
import { BRAND } from "@/config/brand";
import { MotionProvider } from "@/components/MotionProvider";

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const TITLE = `${BRAND.wordmark} | ${BRAND.tagline}`;

export const metadata: Metadata = {
  metadataBase: BRAND.url ? new URL(BRAND.url) : undefined,
  title: { default: TITLE, template: `%s | ${BRAND.wordmark}` },
  description: BRAND.description,
  applicationName: BRAND.name,
  icons: { icon: "/monolith.svg" },
  keywords: [
    "systems integrator",
    "enterprise infrastructure",
    "data center design",
    "hybrid cloud",
    "core networking",
    "zero trust security",
    "managed NOC",
    "AIOps",
    "Kubernetes",
    "SD-WAN",
  ],
  alternates: { canonical: "/", languages: { en: "/", th: "/th" } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND.name,
    title: TITLE,
    description: BRAND.description,
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: BRAND.description,
    images: ["/opengraph-image"],
  },
  robots: { index: BRAND.indexable, follow: BRAND.indexable },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
