import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { NavigationBar } from "@/components/layout/NavigationBar";

const outfitDisplay = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const outfitBody = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CODECELL — The Competitive Programming Infrastructure of TSEC",
  description:
    "Enter the computational network. CODECELL is the competitive programming club of Thadomal Shahani Engineering College — weekly challenges, live arenas, and a thriving community of algorithmic thinkers.",
  keywords: [
    "CODECELL",
    "TSEC",
    "competitive programming",
    "coding club",
    "algorithms",
    "hackathon",
    "TSEC Hacks",
  ],
  openGraph: {
    title: "CODECELL — The Network",
    description: "Enter the computational infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfitDisplay.variable} ${outfitBody.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-void text-text-primary antialiased flex flex-col min-h-screen">
        <LenisProvider>
          <NavigationBar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}

