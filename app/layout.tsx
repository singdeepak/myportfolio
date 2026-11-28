import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "react-github-calendar/tooltips.css";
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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Deepak Singh | Independent Web Developer",
  description:
    "I design and build thoughtful digital experiences, websites, and web applications for ambitious businesses.",
  openGraph: {
    title: "Deepak Singh | Independent Web Developer",
    description:
      "I design and build thoughtful digital experiences, websites, and web applications for ambitious businesses.",
    images: [
      {
        url: "/professional-headshot.png",
        width: 1254,
        height: 1254,
        alt: "Deepak Singh",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
