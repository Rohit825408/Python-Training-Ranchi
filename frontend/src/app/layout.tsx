import type { Metadata } from "next";
import { Header } from "@/components/website/header";
import { Footer } from "@/components/website/footer";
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
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
