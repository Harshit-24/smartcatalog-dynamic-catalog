import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartCatalog - Discover Premium Products",
  description:
    "Explore our curated collection of premium products across multiple categories with intelligent search and filtering",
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
