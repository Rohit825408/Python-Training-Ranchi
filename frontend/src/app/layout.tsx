import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Python Training in Ranchi",
  description: "Learn Python programming and build your coding career in Ranchi.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
