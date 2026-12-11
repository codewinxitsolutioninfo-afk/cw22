import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Vighnaharta Ortho & Neurocare",
  title: { default: "Vighnaharta Ortho & Neurocare, Latur", template: "%s" },
  formatDetection: { telephone: true, address: true },
  authors: [{ name: "CodeWinx IT Solutions", url: "https://codewinxitsolution.com" }],
  creator: "CodeWinx IT Solutions",
  publisher: "Vighnaharta Ortho and Child Neuro Care and Rehabilitation Centre, Latur",
  category: "health",
  other: { "geo.region": "IN-MH", "geo.placename": "Latur", "content-language": "en-IN, mr-IN" },
};

export const viewport: Viewport = {
  themeColor: "#0b2442",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${bricolage.variable}`}>
      <body className="min-h-screen bg-white antialiased">{children}</body>
    </html>
  );
}
