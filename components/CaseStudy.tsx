import Image from "next/image";
import { internshipProjects, type CaseStudy as CaseStudyType } from "@/data/projects";
import Reveal from "./Reveal";

function VisualFrame({ visual, title }: { visual: CaseStudyType["visual"]; title: string }) {
  if (visual.frame === "phone") {
    return (
      <figure>
        <div className="mx-auto w-full max-w-[15rem] rounded-[1.75rem] border border-border2 bg-surface p-2 shadow-sm">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.35rem] bg-surface2">
            {visual.src ? (
              <Image
                src={visual.src}
                alt={visual.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 60vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center font-mono text-xs text-muted">
                {visual.caption}
              </div>
            )}
          </div>
        </div>
        {visual.src && (
          <figcaption className="mt-3 text-center font-mono text-[0.65rem] tracking-wide text-muted">
            {visual.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-border bg-surface2 px-3.5 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border2" />
          <span className="h-2.5 w-2.5 rounded-full bg-border2" />
          <span className="h-2.5 w-2.5 rounded-full bg-border2" />
          <span className="ml-3 font-mono text-[0.65rem] text-muted">
            {title.toLowerCase()}.local — environment lokal
          </span>
        </div>
        <div className="relative aspect-[16/10] bg-surface2">
          {visual.src ? (
            <Image
              src={visual.src}
              alt={visual.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center">
              <span className="rounded-md border border-dashed border-border2 px-4 py-3 font-mono text-xs text-muted">
                {visual.caption}
              </span>
            </div>
          )}
        </div>
      </div>
      {visual.src && (
        <figcaption className="mt-3 text-center font-mono text-[0.65rem] tracking-wide text-muted">
          {visual.caption}
        </figcaption>
      )}
    </figure>
  );
}

function WaypointDivider() {
  return (
    <div aria-hidden="true" className="my-16 flex items-center gap-4 sm:my-20">
      <span className="h-px flex-1 bg-border" />
      <span className="h-2 w-2 rotate-45 border border-accent2" />
      <span className="font-mono text-[0.65rem] tracking-widest text-muted">· · ·</span>
      <span className="h-2 w-2 rotate-45 border border-accent2" />
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function Entry({ project, flip }: { project: CaseStudyType; flip: boolean }) {
  return (
    <article className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      {/* visual — sticky di desktop supaya mengisi ruang saat konten panjang */}
      <div className={flip ? "lg:order-2" : ""}>
        <div className="space-y-6 lg:sticky lg:top-24">
          <VisualFrame visual={project.visual} title={project.title} />
          {project.extraVisual && (
            <figure>
              <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
                <div className="relative aspect-[16/9] bg-surface2">
                  <Image
                    src={project.extraVisual.src}
                    alt={project.extraVisual.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-center font-mono text-[0.65rem] tracking-wide text-muted">
                {project.extraVisual.caption}
              </figcaption>
            </figure>
          )}
        </div>
      </div>

      {/* content */}
      <div className={flip ? "lg:order-1" : ""}>
        <p className="font-mono text-xs uppercase tracking-wider text-accent2">
          {project.teritori} — {project.period}
        </p>
        <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted sm:text-base">{project.tagline}</p>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
            Masalah
          </p>
          <p className="mt-2 text-sm leading-relaxed text-text">{project.problem}</p>
        </div>

        <p className="mt-5 font-mono text-xs uppercase tracking-wider text-accent-readable">
          Peran — {project.role}
        </p>

        {/* alur pengguna */}
        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
            Alur di dalamnya
          </p>
          <ol className="mt-3 space-y-2">
            {project.flow.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="font-mono text-xs text-accent2">{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* catatan kegagalan */}
        <div className="mt-6 rounded-lg border border-border border-l-2 border-l-accent2 bg-surface p-4 sm:p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent2">
            Catatan kegagalan
          </p>
          <p className="mt-2 text-sm font-semibold text-text">{project.failure.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.failure.story}</p>
          <p className="mt-3 text-sm leading-relaxed text-text">
            <span className="font-mono text-xs uppercase tracking-wider text-accent-readable">
              Pelajaran —{" "}
            </span>
            {project.failure.lesson}
          </p>
        </div>

        {/* metrics */}
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
          {project.metrics.map((metric, i) => (
            <span key={metric} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="text-accent2">·</span>}
              {metric}
            </span>
          ))}
        </div>

        {/* stack */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function CaseStudy() {
  return (
    <section id="proyek-magang" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Bab 01 — Proyek selama magang
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          Dua sistem production, dua dunia berbeda.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Keduanya dibangun untuk dipakai orang sungguhan, bukan untuk portofolio.
          Yang bisa saya tunjukkan di sini dibatasi aturan kerahasiaan perusahaan —
          jadi yang saya tunjukkan adalah cara berpikirnya, bukan cuma tampilannya.
        </p>
      </Reveal>

      <div className="mt-14 sm:mt-16">
        {internshipProjects.map((project, i) => (
          <div key={project.slug}>
            {i > 0 && <WaypointDivider />}
            <Reveal>
              <Entry project={project} flip={i % 2 === 1} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
