import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "In Memoriam | Elizabeth Anne Montgomery",
  description:
    "A formal obituary honoring the life of Elizabeth Anne Montgomery."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
