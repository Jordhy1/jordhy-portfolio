import Image from "next/image";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Jordhy1",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jordhy-rifky-pratama-858745380/",
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: "mailto:jordhyrifkypratama17@gmail.com",
    icon: Mail,
  },
];

export default function Hero() {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-6">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        {/* Left — intro */}
        <div className="relative z-10 flex w-full flex-col justify-center py-8 sm:py-12">
          {/* Logbook label */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs text-muted">
              LOGBOOK MAGANG · PT BEONE OPTIMA SOLUSI · 01 JUL — 12 DES 2026
            </span>
          </div>

          <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-text sm:text-6xl">
            Jordhy Rifky
            <br />
            Pratama<span className="text-accent2">.</span>
          </h1>

          <p className="mt-4 font-mono text-sm text-accent-readable sm:text-base">
            full-stack developer
          </p>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Mahasiswa D4 Sistem Informasi Kota Cerdas. Selama 5,5 bulan magang
            di PT Beone Optima Solusi, saya membangun dua sistem production
            nyata: platform psikotes online dan aplikasi shared inbox WhatsApp
            untuk tim layanan pelanggan.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyek-magang"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:opacity-90 dark:text-black"
            >
              Lihat Proyek Magang
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border2 px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent-readable hover:text-accent-readable"
            >
              Hubungi Saya
            </a>
            <a
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-accent-readable"
            >
              Lihat Resume
            </a>
          </div>

          {/* Socials */}
          <div className="-ml-[0.6875rem] mt-8 flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-all hover:-translate-y-0.5 hover:bg-surface2 hover:text-text focus-visible:outline-2 focus-visible:outline-accent-readable focus-visible:outline-offset-2"
              >
                <Icon className="h-[1.375rem] w-[1.375rem]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right — foto dokumentasi lapangan */}
        <div className="relative flex items-center justify-center p-0 lg:p-8">
          <figure className="w-full max-w-sm">
            <div className="mb-2 flex items-center justify-between font-mono text-[0.65rem] tracking-wide text-muted">
              <span>6.23°LS — 106.67°BT</span>
              <span>TANGERANG, BANTEN</span>
            </div>
            <div className="rounded-xl border border-border bg-surface p-2.5 shadow-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src="/Jordhy PICT.png"
                  alt="Foto formal Jordhy Rifky Pratama dengan setelan jas hitam"
                  fill
                  priority
                  sizes="(min-width: 1024px) 33vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-2 flex items-center justify-between font-mono text-[0.65rem] tracking-wide text-muted">
              <span>DOK.01 — JORDHY RIFKY PRATAMA</span>
              <span>EKSPEDISI 2026</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
