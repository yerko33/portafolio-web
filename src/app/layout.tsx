import type { Metadata } from "next";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.role}`,
  description: portfolioData.hero.subheadline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
              <script src="https://site-editor-studio.vercel.app/bridge.js" defer />
</head>
      <body className="min-h-screen bg-[#140E18] text-[#FAF8FB] antialiased selection:bg-[#B98AC4] selection:text-[#211A24]">
        {children}
      </body>
    </html>
  );
}
