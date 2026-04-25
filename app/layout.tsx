import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "KATALOG — Multi-Category Catalog",
  description:
    "A curated showcase of premium machines, devices, and vehicles across Cars, Bikes, Phones, and Computers.",
  keywords: ["catalog", "cars", "bikes", "phones", "computers"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-text-primary font-body min-h-screen">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
