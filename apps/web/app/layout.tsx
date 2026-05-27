import type { Metadata } from "next";
import localFont from "next/font/local";
import { Toaster } from "@fjkm-quebec/ui/sonner";
import { TooltipProvider } from "@fjkm-quebec/ui/tooltip";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ThemeProvider } from "./theme-provider";
import "./globals.css";

export const dynamic = "force-dynamic";

const sansFont = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-app-sans",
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
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${sansFont.variable} bg-[var(--background)] pt-[var(--site-header-height)] text-foreground`}
      >
        <ThemeProvider>
          <TooltipProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
