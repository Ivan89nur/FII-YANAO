import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ФИИ ЯНАО — Федерация искусственного интеллекта Ямало-Ненецкого автономного округа",
  description:
    "Автономная некоммерческая организация «Федерация искусственного интеллекта ЯНАО». Развитие AI-технологий в Арктике. Технологическая экосистема будущего.",
  keywords: ["ФИИ ЯНАО", "искусственный интеллект", "ЯНАО", "Ямал", "AI", "технологии", "арктика", "инновации"],
  openGraph: {
    title: "ФИИ ЯНАО — Федерация искусственного интеллекта",
    description: "Технологическая экосистема будущего Арктики",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col relative bg-white">
        <Header />
        <main className="flex-1 pt-[44px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
