import { skillDiff } from "@/data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skill" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Bab 03 — Bekal yang didapat
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          Sebelum berangkat, sesudah tiba.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Bukan persentase — tidak ada cara jujur mengukur skill dalam angka.
          Format diff dipilih karena yang penting bukan levelnya, tapi apa yang
          berubah.
        </p>
      </Reveal>

      <Reveal>
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
          {/* terminal chrome */}
          <div className="flex items-center gap-2 border-b border-border bg-surface2 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-border2" />
            <span className="h-2.5 w-2.5 rounded-full bg-border2" />
            <span className="h-2.5 w-2.5 rounded-full bg-border2" />
            <span className="ml-3 font-mono text-xs text-muted">
              <span className="text-accent-readable">$</span> git diff sebelum-magang..sesudah-magang
            </span>
          </div>

          <div className="space-y-6 p-4 sm:p-6">
            {skillDiff.map((f) => (
              <div key={f.file} className="overflow-hidden rounded-lg border border-border">
                <p className="border-b border-border bg-surface2 px-4 py-2 font-mono text-xs text-muted">
                  {f.file}
                </p>
                <div className="font-mono text-xs leading-relaxed sm:text-sm">
                  {f.context.map((line) => (
                    <p key={line} className="px-4 py-1.5 text-muted">
                      <span aria-hidden="true" className="mr-2 inline-block w-3 text-center">&nbsp;</span>
                      {line}
                    </p>
                  ))}
                  {f.removed.map((line) => (
                    <p key={line} className="bg-red-500/10 px-4 py-1.5 text-red-800 dark:text-red-300">
                      <span aria-hidden="true" className="mr-2 inline-block w-3 text-center font-bold">-</span>
                      {line}
                    </p>
                  ))}
                  {f.added.map((line) => (
                    <p key={line} className="bg-accent-soft px-4 py-1.5 text-accent-readable">
                      <span aria-hidden="true" className="mr-2 inline-block w-3 text-center font-bold">+</span>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
