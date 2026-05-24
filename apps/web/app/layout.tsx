import type { Metadata } from "next";
import localFont from "next/font/local";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import "./globals.css";

export const dynamic = "force-dynamic";

const sansFont = localFont({
  src: "./fonts/GeistVF.woff",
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
      <body
        className={`${sansFont.variable} bg-[var(--background)] pt-20 text-[var(--foreground)] [background-image:radial-gradient(circle_at_50%_-20%,color-mix(in_srgb,var(--primary)_12%,transparent),transparent_36rem)]`}
      >
        <TooltipProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
