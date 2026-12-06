import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./anyx-studio.css";
import "./space-background.css";
import "./launch-intro.css";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-anyx-body",
  display: "swap"
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-anyx-display",
  display: "swap"
});

const utilityFont = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-anyx-utility",
  display: "swap"
});

export const metadata: Metadata = {
  title: "ANYX Studio — Gaming Creative Studio",
  description: "A creative studio for gaming teams, creators and competitive communities. Explore concept work, services and digital assets."
};

export default function AnyxStudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={bodyFont.variable + " " + displayFont.variable + " " + utilityFont.variable + " anyx-fonts"}>
      {children}
    </div>
  );
}
