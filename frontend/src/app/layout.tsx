import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AuraStay | Luxury Hotel & Resort Management Suite",
  description: "Experience the ultimate hospitality operations demo. Built with gold accents and cinematic aesthetics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy-950 text-white font-sans selection:bg-gold-500/30 selection:text-gold-200">
        <div className="flex flex-col flex-1 relative">
          {children}
        </div>
      </body>
    </html>
  );
}
