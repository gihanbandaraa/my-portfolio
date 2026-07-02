import type { Metadata, Viewport } from "next";
import { Bangers, Inter, JetBrains_Mono, Permanent_Marker, Rajdhani } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { siteTheme, themeCssVariables } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const street = Rajdhani({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-street", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const brush = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-brush", display: "swap" });
const marker = Permanent_Marker({ subsets: ["latin"], weight: "400", variable: "--font-marker", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gihanbandara.dev"),
  title: {
    default: "Gihan Bandara | Full Stack Software Developer",
    template: "%s | Gihan Bandara"
  },
  description:
    "Gihan Bandara is a full-stack developer building fast, scalable, and beautiful web applications, SaaS products, REST APIs, and digital experiences.",
  authors: [{ name: "Gihan Bandara" }],
  keywords: [
    "Gihan Bandara",
    "Full Stack Software Developer",
    "Next.js",
    "React",
    "Node.js",
    "Full Stack Developer",
    "Sri Lanka Software Developer"
  ],
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.png", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png"
  },
  openGraph: {
    title: "Gihan Bandara | Full Stack Software Developer",
    description:
      "Explore the portfolio of Gihan Bandara, a full-stack developer creating smooth digital products and production web applications.",
    url: "https://gihanbandara.dev",
    siteName: "Gihan Bandara Portfolio",
    images: [
      {
        url: "/portfolio/hero-gihan.png",
        width: 1536,
        height: 2304,
        alt: "Gihan Bandara portfolio artwork"
      }
    ],
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Gihan Bandara | Full Stack Software Developer",
    description: "Fast, scalable, beautiful web experiences by Gihan Bandara.",
    images: ["/portfolio/hero-gihan.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteTheme.colors.background.hex
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${street.variable} ${mono.variable} ${brush.variable} ${marker.variable}`}
        style={themeCssVariables}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
