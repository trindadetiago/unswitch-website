import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unswitch — Your assistant. Your computer. Your call.",
  description: "An open-source personal assistant for your email, calendar, notes and everyday work. On your computer, with permissions you set.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
