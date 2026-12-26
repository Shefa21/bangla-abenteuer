import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Nunito, Press_Start_2P } from "next/font/google";
import { Motion } from "@/components/Motion";
import { appConfig } from "@/config/app";
import "./globals.css";

const pressStart = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-press-start" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const hind = Hind_Siliguri({ weight: ["500"], subsets: ["bengali"], variable: "--font-hind" });

export const metadata: Metadata = {
  title: appConfig.appName,
  description: appConfig.bannerText,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf1dc",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${pressStart.variable} ${nunito.variable} ${hind.variable}`}>
      <body>
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
