import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Anniversary, My Love 💕",
  description: "A special anniversary wish, made with love",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
