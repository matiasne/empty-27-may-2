import type { Metadata } from "next";
import { RootLayout } from "@/interfaces/web/layout/RootLayout";
import "@/interfaces/web/styles/globals.css";

export const metadata: Metadata = {
  title: "boiler plate test 4",
  description: "Next.js + TypeScript + Tailwind with Clean Architecture",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout>{children}</RootLayout>;
}
