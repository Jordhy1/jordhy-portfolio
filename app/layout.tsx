import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
});

export const metadata: Metadata = {
  title: "Jordhy Rifky Pratama — Full-Stack Developer",
  description:
    "Portfolio pribadi Jordhy Rifky Pratama, Full-Stack Developer yang membangun aplikasi web end-to-end.",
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
      className={`${inter.variable} ${jbMono.variable}`}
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
