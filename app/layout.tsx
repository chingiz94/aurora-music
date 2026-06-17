import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeBoot } from "@/components/theme-boot";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Aurora Music",
  description: "Музыкальный веб-сервис с подборками, аналитикой и glassmorphism-админкой."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${inter.variable} ${space.variable}`}>
        <ThemeBoot />
        {children}
      </body>
    </html>
  );
}
