import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/components/site/Header";
import Footer from "@/app/components/site/Footer";
import localFont from "next/font/local";

const croogla = localFont({
  src: "../public/fonts/fonnts.com-croogla_4f-regular.otf",
  variable: "--font-croogla", // The CSS variable name
});

export const metadata: Metadata = {
  title: "Ambassadex - Healthcare Recruitment & Roster Platform",
  description:
    "South African healthcare recruitment and operational roster management platform for regulated healthcare environments",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* 1. Add croogla.variable so the CSS variable exists */}
      {/* 2. Add font-sans so it becomes the default for all text */}
      <body className={`${croogla.variable} font-sans antialiased`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
