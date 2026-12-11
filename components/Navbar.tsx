"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/#proyek-magang", label: "Proyek" },
  { href: "/#perjalanan", label: "Linimasa" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/resume", label: "Resume" },
  { href: "/#contact", label: "Kontak" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionIds = ["proyek-magang", "perjalanan", "skill", "tentang", "contact"];
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0);
      let current = "";
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 120) {
          current = id;
        }
      });
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-bg/95"
          : "border-transparent bg-transparent"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-lg font-semibold tracking-tight text-text"
          aria-label="JRP, Jordhy Rifky Pratama, ke beranda"
        >
          <span className="md:hidden">JRP</span>
          <span className="hidden md:inline">Jordhy Rifky Pratama</span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("/#", "").replace("/", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                      link.href === "/resume"
                        ? "inline-flex items-center gap-1.5 border border-border2 px-3 py-1.5 font-medium text-text hover:border-accent-readable hover:text-accent-readable"
                        : isActive
                          ? "text-accent-readable"
                          : "text-muted hover:text-text"
                    }`}
                  >
                    {link.label === "Resume" && <Download aria-hidden="true" className="h-3.5 w-3.5" />}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="ml-3 border-l border-border pl-3">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:text-text"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-border bg-bg md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("/#", "").replace("/", "");
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-3 text-sm transition-colors ${
                      link.href === "/resume"
                        ? "inline-flex items-center gap-1.5 border border-border2 px-3 font-medium text-text hover:border-accent-readable hover:text-accent-readable"
                        : isActive
                          ? "text-accent-readable"
                          : "text-muted hover:text-text"
                    }`}
                  >
                    {link.label === "Resume" && <Download aria-hidden="true" className="h-3.5 w-3.5" />}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
