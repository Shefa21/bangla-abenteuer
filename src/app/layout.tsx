import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Nunito, Press_Start_2P } from "next/font/google";
import { AccountSync } from "@/components/account/AccountSync";
import { Daylight } from "@/components/Daylight";
import { InstallSupport } from "@/components/install/InstallSupport";
import { Motion } from "@/components/Motion";
import { Welcome } from "@/components/welcome/Welcome";
import { appConfig } from "@/config/app";
import { catchEarlyOffer } from "@/lib/browser";
import "./globals.css";

const pressStart = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-press-start" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const hind = Hind_Siliguri({ weight: ["500"], subsets: ["bengali"], variable: "--font-hind" });

export const metadata: Metadata = {
  title: appConfig.appName,
  description: appConfig.tagline,
  appleWebApp: { capable: true, title: appConfig.shortName, statusBarStyle: "default" },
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
        <script dangerouslySetInnerHTML={{ __html: catchEarlyOffer }} />
        <Daylight />
        <AccountSync />
        <InstallSupport />
        <Motion>
          <Welcome>{children}</Welcome>
        </Motion>
      </body>
    </html>
  );
}
