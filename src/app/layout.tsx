import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sunset - Deprecation Tracker",
  description: "Track service deprecations, owners, and migration impact before sunset becomes an incident.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
