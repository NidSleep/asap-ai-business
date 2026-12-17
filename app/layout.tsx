import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const text = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TronSales — Your 24/7 AI Sales Team",
  description:
    "Stop losing customers to slow replies. TronSales replies within 30 seconds on WhatsApp, Telegram and your website, follows up automatically, and keeps customer data in your company.",
  openGraph: {
    title: "TronSales — Stop losing customers to slow replies",
    description:
      "Your 24/7 AI sales team: 30-second replies, automatic follow-up, every channel in one inbox, and daily reports.",
    siteName: "TronSales",
    images: [{ url: "https://wave-ai-landing-gamma.vercel.app/tronsales-social.png", width: 1200, height: 630, alt: "TronSales" }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
