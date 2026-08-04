import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "antd/dist/reset.css";
import "./globals.css";
import "@/styles/components/loader.scss";
import "@/styles/components/not-found.scss";
import "@/styles/components/sidebar-drawer.scss";
import Providers from "@/components/Providers";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Study Abroad",
  description: "Study Abroad Admin Panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
