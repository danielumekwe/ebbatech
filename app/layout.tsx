import type { Metadata, Viewport } from "next";
import { Poppins, Raleway } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/rebuild/analytics";
import { SITE_URL } from "@/lib/rebuild/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-poppins", display: "swap" });
const raleway = Raleway({ subsets: ["latin"], weight: ["400"], variable: "--font-raleway", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/assets/mark.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${poppins.variable} ${raleway.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
