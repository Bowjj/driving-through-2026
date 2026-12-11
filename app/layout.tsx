import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Driving Through 2026",
  description: "A personal journey through mental health, stress, wellness, and growth.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f5f1e8",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
