import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import AppShell from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "City Main | Explore Kochi",
    template: "%s | City Main",
  },
  description:
    "Kochi-first city exploration and booking platform — frontend prototype.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}