import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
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

const portfolioDescription =
  "Portfolio Jordhy Rifky Pratama, full-stack developer. Catatan magang 23 minggu dan proyek web serta aplikasi mobile.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jordhy-portfolio.vercel.app"),
  title: "Jordhy Rifky Pratama, Full-Stack Developer",
  description: portfolioDescription,
  keywords: ["full-stack developer", "portfolio", "internship", "react", "nextjs", "laravel"],
  authors: [{ name: "Jordhy Rifky Pratama" }],
  openGraph: {
    title: "Jordhy Rifky Pratama, Full-Stack Developer",
    description: portfolioDescription,
    type: "website",
    url: "https://jordhy-portfolio.vercel.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jordhy Rifky Pratama, full-stack developer, dengan tampilan PsikoTest",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jordhy Rifky Pratama, Full-Stack Developer",
    description: portfolioDescription,
    images: ["/og-image.png"],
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
      className={`${fraunces.variable} ${jakarta.variable}`}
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
