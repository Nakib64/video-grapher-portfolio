import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rafe Adeyemi | Film & Commercial Editor, Soho",
  description:
    "Rafe Adeyemi is a freelance film editor cutting commercials, music videos and short films from a cutting room on Dean Street, Soho, London.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--ground)] text-[var(--ink)] selection:bg-[var(--accent)] selection:text-[var(--on-accent)]">
        {children}
      </body>
    </html>
  );
}
