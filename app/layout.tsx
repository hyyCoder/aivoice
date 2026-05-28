import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "Soniq AI | Audio & Video Voice Enhancement",
    template: "%s | Soniq AI"
  },
  description: "AI-powered studio voice enhancement, noise removal, transcription, subtitles, dubbing, and video audio repair for creators and teams.",
  keywords: ["AI audio enhancement", "voice cleaner", "podcast mastering", "noise removal", "video audio repair"],
  openGraph: {
    title: "Soniq AI Voice Enhancement",
    description: "Studio-quality speech cleanup for audio and video creators.",
    url: "/",
    siteName: "Soniq AI",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Soniq AI Voice Enhancement",
    description: "Clean, repair, master, subtitle, and export audio/video with AI."
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0d14" }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
