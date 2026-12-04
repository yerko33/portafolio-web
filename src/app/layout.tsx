import type { Metadata } from "next";
import { Merriweather, Inter, Sora } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.role}`,
  description: portfolioData.personal.subheadline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${merriweather.variable} ${inter.variable} ${sora.variable} dark`}
    >
      <body className="min-h-screen bg-black text-white antialiased selection:bg-[#c6ff2e] selection:text-black">
        {children}
      </body>
    </html>
  );
}
