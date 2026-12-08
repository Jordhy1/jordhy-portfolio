import { skillAreas } from "@/data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skill" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Bab 03 — Perbekalan
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          Sebelum berangkat, sesudah tiba.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Bukan persentase — tidak ada cara jujur mengukur skill dalam angka.
          Yang dicatat di sini adalah apa yang bisa saya kerjakan saat berangkat,
          dan apa yang bisa saya kerjakan saat tiba.
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="hidden grid-cols-[9rem_1fr_1fr] gap-8 border-b border-border bg-surface2 px-6 py-3 font-mono text-xs uppercase tracking-wider text-muted md:grid">
            <span>Area</span>
            <span>Berangkat — 01 Jul</span>
            <span className="text-accent-readable">Tiba — 12 Des</span>
          </div>

          <ul className="divide-y divide-border">
            {skillAreas.map((s) => (
              <li key={s.area} className="grid gap-4 px-5 py-6 sm:px-6 md:grid-cols-[9rem_1fr_1fr] md:gap-8">
                <h3 className="font-serif text-lg font-semibold tracking-tight text-text">{s.area}</h3>

                <div>
                  <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-muted md:hidden">
                    Berangkat — 01 Jul
                  </p>
                  <ul className="space-y-2">
                    {s.berangkat.map((line) => (
                      <li key={line} className="text-sm leading-relaxed text-muted">{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="md:border-l md:border-border md:pl-8">
                  <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-accent-readable md:hidden">
                    Tiba — 12 Des
                  </p>
                  <ul className="space-y-2">
                    {s.tiba.map((line) => (
                      <li key={line} className="text-sm leading-relaxed text-text">
                        <span aria-hidden="true" className="mr-2.5 inline-block h-1 w-1 rotate-45 bg-accent2 align-middle" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
