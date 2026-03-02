import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "StretchFlow — Stretch Reminders & Guided Exercises",
    template: "%s | StretchFlow",
  },
  description:
    "Stay flexible with timed stretch reminders and guided exercises. Choose from 30+ stretches for neck, back, shoulders & more.",
  keywords: [
    "stretching",
    "stretch reminders",
    "guided stretches",
    "desk stretches",
    "flexibility",
    "stretch timer",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
