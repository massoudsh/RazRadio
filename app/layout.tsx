import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const vazirmatn = localFont({
  src: [
    { path: "./fonts/Vazirmatn-Regular.woff", weight: "400", style: "normal" },
    { path: "./fonts/Vazirmatn-Bold.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
  fallback: ["Tahoma", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots: { index: false, follow: false },
  icons: { icon: "/radio-raaz-logo.svg" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#18142c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <a className="skip" href="#main">
          رفتن به محتوای اصلی
        </a>
        {children}
      </body>
    </html>
  );
}
