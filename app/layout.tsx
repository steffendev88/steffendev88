import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Steffen Hareide | Senior Full Stack Engineer",
  description:
    "Senior Full Stack Engineer with 8+ years of experience building scalable applications, high-performance APIs, and cloud-native systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0a192f] text-[#8892b0] antialiased">{children}</body>
    </html>
  );
}
