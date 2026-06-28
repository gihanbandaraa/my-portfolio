import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gihanbandara.dev"),
  title: {
    default: "Gihan Bandara | Full Stack Software Developer",
    template: "%s | Gihan Bandara"
  },
  description:
    "A next-generation interactive portfolio for Gihan Bandara, a full stack software developer building web applications, REST APIs, and production software.",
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
  openGraph: {
    title: "Gihan Bandara | Full Stack Software Developer",
    description: "Explore GihanOS: a futuristic full-stack developer portfolio operating environment.",
    url: "https://gihanbandara.dev",
    siteName: "GihanOS",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080a" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
