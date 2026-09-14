import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      {/* Section header */}
      <div className="fade-up mb-12">
        <p className="font-mono text-sm text-accent">02. About</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">
          About me
        </h2>
      </div>

      <div className="grid gap-12 md:grid-cols-5">
        {/* Bio */}
        <div className="fade-up space-y-4 md:col-span-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-accent" />
              Politeknik Indramayu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" />
              Indramayu, West Java
            </span>
          </div>

          <p className="leading-relaxed text-muted">
            I&apos;m a 6th-semester student of{" "}
            <span className="font-medium text-text">
              Smart City Information Systems
            </span>{" "}
            at Politeknik Indramayu, passionate about web development with a
            strong interest in both frontend and backend.
          </p>
          <p className="leading-relaxed text-muted">
            I believe great code is not just functional — it should be{" "}
            <span className="font-medium text-text">
              readable, maintainable, and scalable
            </span>
            . I also have a keen interest in UI design and web accessibility.
          </p>
          <p className="leading-relaxed text-muted">
            Currently seeking an{" "}
            <span className="font-medium text-accent">
              internship opportunity
            </span>{" "}
            to grow alongside an experienced team.
          </p>
        </div>

        {/* Gaming ranks — collage */}
        <div className="fade-up md:col-span-2">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
            When I&apos;m not coding
          </h3>
          <div className="relative mr-3 pb-8">
            {/* Main — MLBB */}
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-border bg-surface2">
              <Image
                src="/Imo.jpeg"
                alt="Mobile Legends — Mythical Immortal rank"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 380px"
              />
              <div className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white">
                MLBB · Mythical Immortal
              </div>
            </div>

            {/* Secondary — CODM, overlapping bottom-right */}
            <div className="absolute bottom-0 right-0 w-[40%] rotate-[4deg] overflow-hidden rounded-xl border-4 border-bg bg-surface2 shadow-xl transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-square">
                <Image
                  src="/Master.jpeg"
                  alt="Call of Duty Mobile — Legendary rank"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
                <div className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white">
                  CODM · Legendary
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}