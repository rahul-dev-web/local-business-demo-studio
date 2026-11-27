import type { Metadata } from "next";
import "./anyx-studio.css";

export const metadata: Metadata = {
  title: "ANYX Studio — Gaming Creative Studio UI Preview",
  description: "Front-end UI preview of the ANYX Studio gaming creative website. Backend actions are intentionally disconnected."
};

export default function AnyxStudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
