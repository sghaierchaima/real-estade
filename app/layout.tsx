import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Real Estate Lisbon",
  description: "Professional-grade property tools",

import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Real Estate Lisbon",
  description: "Buy property in Portugal",

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body>{children}</body>

      <body className={inter.className}>{children}</body>

    </html>
  );
}