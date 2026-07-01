import type { Metadata } from "next";
import "./globals.css";
import { SiteLayout } from "@/components/SiteLayout";
import { Fraunces, Inter } from "next/font/google";

const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

const fontDisplay = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Wohnmobile Mittelhessen — Moderne Wohnmobil-Vermietung",
  description:
    "Wohnmobile Mittelhessen: Moderne Wohnmobile und Wohnwagen aus Weilburg. Jetzt Wohnmobil entdecken, Anfragen stellen und entspannt in den Urlaub starten."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${fontSans.variable} ${fontDisplay.variable}`}>
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
