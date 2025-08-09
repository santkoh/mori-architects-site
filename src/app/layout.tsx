import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "森建築設計室 | 地方の小さな建築事務所",
  description:
    "戸建ての新築・リノベーション、小規模店舗の設計監理。地域に寄り添う建築をご提案します。",
  keywords: [
    "建築設計",
    "リノベーション",
    "小規模店舗設計",
    "地方",
    "森建築設計室",
  ],
  openGraph: {
    title: "森建築設計室 | 地方の小さな建築事務所",
    description:
      "戸建ての新築・リノベーション、小規模店舗の設計監理。地域に寄り添う建築をご提案します。",
    siteName: "森建築設計室",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
