import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
});

export const metadata: Metadata = {
  title: "Jordhy Rifky Pratama — Full-Stack Developer",
  description:
    "Logbook ekspedisi magang Jordhy Rifky Pratama — 23 minggu membangun sistem production: platform psikotes online dan aplikasi shared inbox WhatsApp.",
  keywords: ["frontend developer", "portfolio", "internship", "react", "nextjs", "laravel"],
  authors: [{ name: "Jordhy Rifky Pratama" }],
  openGraph: {
    title: "Jordhy Rifky Pratama — Full-Stack Developer",
    description: "Portfolio pribadi Jordhy Rifky Pratama, Full-Stack Developer.",
    type: "website",
    // url: "https://namakamu.vercel.app",
  },
};

const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem("theme");
      var dark = stored
        ? stored === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (dark) document.documentElement.classList.add("dark");
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${fraunces.variable} ${jakarta.variable} ${jbMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="bg-bg text-text font-sans antialiased"
        suppressHydrationWarning
      >
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
