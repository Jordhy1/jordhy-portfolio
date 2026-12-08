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
    <section className="mx-auto mt-20 max-w-7xl px-6 sm:mt-24">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-8">
        {/* Left — intro */}
        <div className="relative z-10 flex w-full flex-col justify-center py-4 sm:py-8">
          {/* Logbook label */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-sm text-muted">
              Logbook magang · <span className="hidden sm:inline">PT Beone Optima Solusi · </span>1 Jul — 12 Des 2026
            </span>
          </div>

          <h1 className="font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-text sm:text-6xl lg:text-7xl">
            Jordhy Rifky
            <br />
            Pratama<span className="text-accent2">.</span>
          </h1>

          <p className="mt-5 inline-block self-start -rotate-2 rounded-lg bg-highlight px-3 py-1 text-sm font-semibold text-text sm:text-base">
            full-stack developer
          </p>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Mahasiswa D4 Sistem Informasi Kota Cerdas yang selama 5,5 bulan
            magang di PT Beone Optima Solusi membangun dua sistem production
            nyata — platform psikotes online dan aplikasi shared inbox WhatsApp
            untuk tim layanan pelanggan.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyek-magang"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 dark:text-black"
            >
              Lihat Proyek Magang
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border2 px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent-readable hover:text-accent-readable"
            >
              Hubungi Saya
            </a>
            <a
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl px-2.5 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-accent-readable"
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
                className="flex h-11 w-11 items-center justify-center rounded-xl text-muted transition-all hover:-translate-y-0.5 hover:bg-surface2 hover:text-text focus-visible:outline-2 focus-visible:outline-accent-readable focus-visible:outline-offset-2"
              >
                <Icon className="h-[1.375rem] w-[1.375rem]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right — foto dokumentasi lapangan */}
        <div className="relative order-first flex items-center justify-start p-0 lg:order-none lg:justify-center lg:p-8">
          <figure className="relative w-full max-w-[11rem] sm:max-w-xs lg:max-w-sm">
            <div className="mb-2 flex items-center justify-between text-xs text-muted">
              <span>Tangerang</span>
              <span className="hidden sm:inline">Banten</span>
            </div>
            <div className="relative rotate-2 rounded-2xl border border-border bg-surface p-2.5 shadow-sm transition-transform hover:rotate-0">
              <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 rounded-sm bg-highlight" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image
                  src="/jordhy.webp"
                  alt="Foto formal Jordhy Rifky Pratama dengan setelan jas hitam"
                  fill
                  priority
                  sizes="(min-width: 1024px) 33vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-2 flex items-center justify-between text-xs text-muted">
              <span>Foto 01<span className="hidden sm:inline"> — Jordhy Rifky Pratama</span></span>
              <span className="hidden sm:inline">Ekspedisi 2026</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
