import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "싱글쿡 - 1인 가구 맞춤 주간 레시피 플래너",
  description: "매주 월요일, 보유한 재료로 일주일 치 간편 레시피를 자동으로 추천받고 AI 챗봇과 함께 맞춤형 요리를 계획해보세요.",
  keywords: ["1인 가구", "레시피", "요리", "AI 챗봇", "주간 플래너", "싱글쿡"],
  authors: [{ name: "싱글쿡" }],
  openGraph: {
    title: "싱글쿡 - 1인 가구 맞춤 주간 레시피 플래너",
    description: "매주 월요일, 보유한 재료로 일주일 치 간편 레시피를 자동으로 추천받고 AI 챗봇과 함께 맞춤형 요리를 계획해보세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
