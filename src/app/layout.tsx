import type { Metadata } from "next";
import "./globals.css";
import StoryShell from "@/components/story/shell";

export const metadata: Metadata = {
  title: "Sunset - The life and death of a service",
  description: "A story-driven system of record for service deprecations, owners, and migration impact.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoryShell>{children}</StoryShell>
      </body>
    </html>
  );
}
