import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./editorial.css";
import "./exhibition.css";
import "./portfolio-layout.css";

const forum = localFont({
  src: "./fonts/Forum-Regular.ttf",
  weight: "400",
  variable: "--font-forum",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ambika G — Residential Interior Designer, Bengaluru",
  description: "Ambika G — Residential Interior Designer based in Bengaluru. Selected residential projects, renders and drawings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={forum.variable}>
      <body>{children}</body>
    </html>
  );
}
