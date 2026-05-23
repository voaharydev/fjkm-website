import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { SiteHeader } from "./site-header";
import "./globals.css";

const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FJKM Quebec",
  description: "Site web de la FJKM Quebec",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${googleSans.variable} bg-[var(--background)] text-[var(--foreground)]`}>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
