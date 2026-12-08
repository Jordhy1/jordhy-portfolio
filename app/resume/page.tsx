import { Calendar, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";

type Entry = {
  title: string;
  period: string;
  location: string;
  points: string[];
};

const experience: Entry[] = [
  {
    title: "Full-Stack Developer Intern — PT Beone Optima Solusi",
    period: "Jul — Des 2026",
    location: "Tangerang, Banten",
    points: [
      "Membangun dan merawat platform asesmen psikologi online (Next.js, TypeScript, Prisma, PostgreSQL) — exam engine, scoring 4 instrumen, laporan PDF, payment gateway",
      "Membangun aplikasi mobile shared inbox WhatsApp (Flutter, Riverpod) dari nol — tanpa pengalaman Flutter sebelumnya",
      "Menangani insiden production, patch keamanan framework, dan persiapan skala beban tinggi dengan Redis waiting room",
      "E2E testing Playwright, quality gate CI, dan 117 test ditambahkan dalam satu hari",
    ],
  },
];

const education: Entry[] = [
  {
    title: "D4 Sistem Informasi Kota Cerdas — Politeknik Indramayu",
    period: "2023 — sekarang",
    location: "Indramayu, Jawa Barat",
    points: [
      "Membangun 3 sistem berbasis web: absensi organisasi, pengaduan masyarakat desa, dan peringatan dini banjir",
      "Belajar React, Next.js, Laravel, dan teknologi web modern secara mandiri di luar perkuliahan",
    ],
  },
  {
    title: "SMA Negeri 1 Tukdana",
    period: "2020 — 2023",
    location: "Indramayu, Jawa Barat",
    points: [
      "Membangun website kalkulator profit trading game Growtopia",
      "Mulai belajar web development secara otodidak",
    ],
  },
];

function Timeline({ entries, label }: { entries: Entry[]; label: string }) {
  return (
    <>
      <h2 className="mt-14 font-mono text-xs uppercase tracking-wider text-accent2 first:mt-0">
        {label}
      </h2>
      <div className="relative mt-6 space-y-8 border-l-2 border-border pl-8">
        {entries.map((entry) => (
          <Reveal key={entry.title}>
            <div className="relative">
              <span className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-bg">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <article className="rounded-xl border border-border bg-surface p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-text">{entry.title}</h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {entry.location}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-surface2 px-3 py-1.5 font-mono text-xs text-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    {entry.period}
                  </span>
                </div>
                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {entry.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-accent2" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">Resume</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-text sm:text-5xl">
          Pengalaman &amp; pendidikan.
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          Ringkasan pengalaman kerja dan latar belakang akademik.
          [ISI — tombol unduh PDF menyusul setelah CV final]
        </p>
      </Reveal>

      <Timeline entries={experience} label="Pengalaman" />
      <Timeline entries={education} label="Pendidikan" />
    </div>
  );
}
