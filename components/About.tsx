import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="tentang" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-accent-readable">
          Bab 04 — Tentang saya
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          Bermula dari kalkulator profit game.
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-5 lg:gap-14">
        <Reveal className="lg:col-span-3">
          <div className="space-y-5 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              Saya mahasiswa D4 Sistem Informasi Kota Cerdas di Politeknik
              Indramayu. Perjalanan ke programming tidak dimulai dari kelas atau
              bootcamp — tapi dari SMA, saat saya butuh cara menghitung profit
              trading di game Growtopia dan memutuskan membangun websitenya
              sendiri. Dari situ saya belajar web development secara mandiri.
            </p>
            <p>
              Polanya tidak pernah berubah sejak itu: butuh sesuatu, bangun
              sendiri, belajar dari kegagalannya. Sistem pengaduan desa,
              absensi organisasi, peringatan dini banjir — semuanya lahir dari
              kebutuhan nyata di sekitar saya, jauh sebelum magang dimulai.
            </p>
            <p>
              Magang di PT Beone Optima Solusi adalah pertama kalinya saya
              bekerja dalam standar industri: code review, testing wajib, CI,
              dan konsekuensi nyata kalau sistem rusak — karena ada pengguna
              sungguhan di ujungnya. Lima setengah bulan itu mengubah cara saya
              menulis kode lebih dari bertahun-tahun belajar sendiri.
            </p>
            <p className="text-text">
              [ISI — minat di luar programming: ditulis sendiri oleh Jordhy]
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-2">
          <aside className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent2">
              Data lapangan
            </p>
            <dl className="mt-4 space-y-4">
              {[
                ["Basis", "Indramayu, Jawa Barat"],
                ["Pendidikan", "D4 Sistem Informasi Kota Cerdas — Politeknik Indramayu, 2023 — sekarang"],
                ["Magang", "PT Beone Optima Solusi, Tangerang — 01 Jul s.d. 12 Des 2026"],
                ["Fokus", "Full-stack web — React/Next.js; mobile Flutter"],
                ["Status", "Terbuka untuk junior role & freelance"],
              ].map(([term, value]) => (
                <div key={term} className="border-b border-border pb-3 last:border-0 last:pb-0">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">{term}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-text">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
