import { journalWaypoints } from "@/data/journal";
import Reveal from "./Reveal";
import RouteLine from "./RouteLine";

export default function Journey() {
  return (
    <section id="perjalanan" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Bab 02 — Perjalanan magang
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          23 minggu, lima fase, satu rute.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Diringkas dari catatan bulanan yang memang saya tulis selama magang —
          bukan diceritakan ulang belakangan. Termasuk bagian yang gagal.
        </p>
      </Reveal>

      <div className="relative mt-14 sm:mt-16">
        {/* track garis rute */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[0.6875rem] top-0 w-0.5 bg-border lg:left-1/2 lg:-translate-x-1/2"
        />
        <RouteLine />

        {/* titik awal */}
        <div className="relative pb-10 pl-10 lg:pl-0">
          <span
            aria-hidden="true"
            className="absolute left-[0.3125rem] top-1 h-3 w-3 rounded-full border-2 border-accent bg-bg lg:left-1/2 lg:-translate-x-1/2"
          />
          <div className="lg:mx-auto lg:w-fit lg:text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-accent2">
              Titik berangkat — 01 Jul 2026 · Indramayu → Tangerang
            </p>
          </div>
        </div>

        {/* waypoints */}
        <div className="space-y-14">
          {journalWaypoints.map((wp, i) => {
            const left = i % 2 === 0;
            return (
              <Reveal key={wp.month}>
                <div className="relative pl-10 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
                  {/* waypoint marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[0.4375rem] top-1.5 h-2.5 w-2.5 rotate-45 border-2 border-accent2 bg-bg lg:left-1/2 lg:-translate-x-1/2"
                  />
                  <div className={left ? "" : "lg:col-start-2"}>
                    <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-mono text-xs uppercase tracking-wider text-accent2">
                          {wp.month} · {wp.period}
                        </p>
                        <p className="font-mono text-xs uppercase tracking-wider text-muted">
                          Fase — {wp.phase}
                        </p>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold tracking-tight text-text sm:text-2xl">
                        {wp.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{wp.story}</p>
                      <ul className="mt-4 space-y-2 border-t border-border pt-4">
                        {wp.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                            <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rotate-45 bg-accent2" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* titik akhir */}
        <div className="relative pt-12 pl-10 lg:pl-0">
          <span
            aria-hidden="true"
            className="absolute left-[0.3125rem] top-[3.25rem] h-3 w-3 rotate-45 border-2 border-accent2 bg-accent2 lg:left-1/2 lg:-translate-x-1/2"
          />
          <div className="lg:mx-auto lg:w-fit lg:text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-accent2">
              Tiba — 12 Des 2026 · 23 minggu kemudian
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
