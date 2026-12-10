import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: {
    // Applied by nested segments (for example a future /episodes/[slug]);
    // the home page in this segment must set its own absolute title.
    default: `${site.name} — پیش از دیوارها، صدا`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: site.name,
    title: "رادیو راز — پیش از دیوارها، صدا",
    description: site.description,
  },
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
