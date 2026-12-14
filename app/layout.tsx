
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REVIEW ME",
  description: "Discover trusted professionals and share honest reviews.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
