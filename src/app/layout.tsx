import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AdminSessionProvider } from "@/lib/auth/AdminSessionContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { publicImageUrl } from "@/lib/assets/public-image-url";
import { siteConfig } from "@/lib/data/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shridurga-ice.example"),
  title: {
    default: `${siteConfig.name} — Dairy chilling & wholesale`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.tagline,
  icons: {
    icon: [{ url: publicImageUrl(siteConfig.logoSrc), type: "image/png" }],
    apple: publicImageUrl(siteConfig.logoSrc),
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        <AdminSessionProvider>
          <SiteChrome>{children}</SiteChrome>
        </AdminSessionProvider>
      </body>
    </html>
  );
}
