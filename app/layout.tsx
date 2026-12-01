import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import ServiceWorker from "@/components/ServiceWorker";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sam Sherkulov | Front-End Developer",
  description: "Portfolio of Sam Sherkulov",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100`}
      >
        <Cursor />
        <ServiceWorker />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
