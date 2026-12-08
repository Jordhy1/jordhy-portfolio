import { skillAreas } from "@/data/skills";
import Reveal from "./Reveal";

// profil elevasi: level 0-5 dipetakan kualitatif, bukan persentase
function elevationPath(levels: number[]): string {
  const xs = [110, 310, 510, 710];
  const base = 176;
  const step = 27;
  const pts = levels.map((lv, i) => [xs[i], base - lv * step]);
  // kurva halus sederhana antar titik
  let d = `M 30 ${pts[0][1] + 12} L ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  d += ` L 790 ${pts[pts.length - 1][1] + 12}`;
  return d;
}

export default function Skills() {
  const before = elevationPath(skillAreas.map((s) => s.beforeLevel));
  const after = elevationPath(skillAreas.map((s) => s.afterLevel));

  return (
    <section id="skill" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Bab 03 — Bekal yang didapat
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          Elevasi sebelum dan sesudah pendakian.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Bukan persentase — tidak ada cara jujur mengukur skill dalam angka.
          Ini penilaian kualitatif terhadap apa yang benar-benar bisa saya kerjakan,
          sebelum berangkat dan sesudah tiba.
        </p>
      </Reveal>

      <Reveal>
        <figure className="mt-12 rounded-xl border border-border bg-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block w-6 border-t-2 border-dashed border-muted" />
              sebelum magang
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block h-0.5 w-6 bg-accent" />
              sesudah magang
            </span>
            <span className="ml-auto hidden sm:inline">elevasi relatif — kualitatif</span>
          </div>

          <svg viewBox="0 0 820 230" className="mt-4 w-full" role="img" aria-label="Profil elevasi empat area skill sebelum dan sesudah magang, semuanya meningkat">
            {/* garis dasar */}
            <line x1="30" y1="176" x2="790" y2="176" className="stroke-border" strokeWidth="1" />
            {/* elevasi sebelum */}
            <path d={before} fill="none" className="stroke-muted" strokeWidth="2" strokeDasharray="5 6" />
            {/* elevasi sesudah */}
            <path d={after} fill="none" className="stroke-accent" strokeWidth="2.5" />
            {/* marker + label stasiun */}
            {skillAreas.map((s, i) => {
              const x = [110, 310, 510, 710][i];
              return (
                <g key={s.area}>
                  <circle cx={x} cy={176 - s.afterLevel * 27} r="4" className="fill-accent" />
                  <circle cx={x} cy={176 - s.beforeLevel * 27} r="3" className="fill-muted" />
                  <text x={x} y={210} textAnchor="middle" className="fill-muted font-mono" fontSize="11">
                    {s.area}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption className="sr-only">
            Empat area skill — React dan Next.js, mobile Flutter, testing dan CI, komunikasi tim — semuanya meningkat sesudah magang.
          </figcaption>
        </figure>
      </Reveal>

      {/* detail per area */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {skillAreas.map((s) => (
          <Reveal key={s.area}>
            <article className="h-full rounded-xl border border-border bg-surface p-5">
              <h3 className="font-serif text-lg font-semibold tracking-tight text-text">{s.area}</h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed">
                <p className="text-muted">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">Sebelum — </span>
                  {s.before}
                </p>
                <p className="text-text">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent-readable">Sesudah — </span>
                  {s.after}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
