import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://goodshot-snooker-preview.vercel.app"),
  title: "Goodshot Snooker Club · Allama Iqbal Town",
  description: "Goodshot Snooker Club in Allama Iqbal Town, Lahore — 4.2★ rated by 139 players.",
  openGraph: {
    title: "Goodshot Snooker Club · Allama Iqbal Town",
    description: "Allama Iqbal Town, Lahore — the most reviewed snooker club in the area. 139 players strong.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}