import type { Metadata } from "next";
import { Forum } from "next/font/google";
import "./globals.css";

const forum = Forum({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-forum",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ambika G — Residential Interior Designer, Bengaluru",
  description: "Ambika G — Residential Interior Designer based in Bengaluru. Selected residential projects, renders and drawings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={forum.variable}>
      <body>{children}</body>
    </html>
  );
}
