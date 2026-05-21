import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Faisal Hayat | Graphic and Digital Designer",
  description:
    "One-page portfolio for Muhammad Faisal Hayat, a graphic and digital designer.",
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
