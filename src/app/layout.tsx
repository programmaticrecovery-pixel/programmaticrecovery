import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Programmatic Recovery",
  description: "Account Recovery Solutions",
  icons: {
    icon: "/programmaticlogo.svg",
    apple: "/programmaticlogo.svg",
  },
  openGraph: {
    title: "Programmatic Recovery",
  description: "Account Recovery Solutions",
    images: [
      {
        url: "/programmaticlogo.svg",
        alt: "Programmatic Recovery Logo",
        width: 800,
        height: 600,
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
