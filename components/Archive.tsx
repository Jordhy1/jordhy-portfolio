import { ArrowUpRight } from "lucide-react";
import { archiveProjects } from "@/data/projects";
import { GithubIcon } from "./icons";
import Reveal from "./Reveal";

export default function Archive() {
  return (
    <section id="arsip" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Lampiran — Arsip sebelum ekspedisi
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          Proyek-proyek sebelum magang.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Dikerjakan di masa kuliah dan belajar mandiri — skala lebih kecil,
          tapi di sinilah fondasinya diletakkan.
        </p>
      </Reveal>

      <Reveal>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {archiveProjects.map((p) => (
            <li key={p.title} className="group py-5">
              <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-serif text-lg font-semibold tracking-tight text-text">
                      {p.title}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-wider text-accent2">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.desc}</p>
                  <p className="mt-2 font-mono text-xs text-muted">{p.tags.join(" · ")}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-border2 px-3 py-1.5 text-xs font-semibold text-text transition-colors hover:border-accent-readable hover:text-accent-readable"
                    >
                      Demo
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Repositori GitHub ${p.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border2 text-muted transition-colors hover:border-accent-readable hover:text-accent-readable"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <a
          href="https://github.com/Jordhy1"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-accent-readable transition-opacity hover:opacity-80"
        >
          repositori lainnya di github.com/Jordhy1
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </Reveal>
    </section>
  );
}
