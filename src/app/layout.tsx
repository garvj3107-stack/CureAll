import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CUREALL PHARMACEUTICALS | Care · Commitment · Cure",
    template: "%s | CUREALL PHARMACEUTICALS",
  },
  description:
    "CUREALL PHARMACEUTICALS digital product catalogue and corporate showcase — 26 formulations across 6 therapeutic categories.",
  icons: {
    icon: "/cure.jpeg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${outfit.className} h-full antialiased`}
    >
      <body className="bg-two-tone-canvas min-h-full flex flex-col font-sans text-white selection:bg-[#A774FF]/35 selection:text-white">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
