import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="tentang" className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36">
      <Reveal>
        <p className="text-sm font-semibold text-accent-readable">
          Bab 04: Tentang saya
        </p>
        <h2 className="mt-3 max-w-4xl font-serif text-3xl font-semibold tracking-tight text-text sm:text-5xl">
          Bermula dari kalkulator profit game.
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="lg:col-span-3">
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted lg:text-lg [&>p]:m-0">
            <p>
              Saya mahasiswa D4 Sistem Informasi Kota Cerdas di Politeknik
              Indramayu. Saya mulai belajar programming secara mandiri saat SMA.
              Saat membutuhkan cara menghitung profit trading game Growtopia,
              saya membuat situs kalkulatornya sendiri.
            </p>
            <p>
              Sejak itu, saya membuat alat saat membutuhkannya dan belajar dari
              prosesnya. Sebelum magang, saya membangun sistem pengaduan desa,
              absensi organisasi, dan peringatan dini banjir untuk kebutuhan di
              sekitar saya.
            </p>
            <p>
              Magang di PT Beone Optima Solusi adalah pertama kalinya saya
              bekerja dalam standar industri: code review, testing wajib, CI,
              dan konsekuensi nyata kalau sistem rusak karena ada pengguna
              sungguhan di ujungnya. Lima setengah bulan itu mengubah cara saya
              menulis kode lebih dari bertahun-tahun belajar sendiri.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <aside className="h-full rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <p className="text-sm font-semibold text-accent2">
              Ringkasan
            </p>
            <dl className="mt-4 space-y-3">
              {[
                ["Basis", "Indramayu, Jawa Barat"],
                ["Pendidikan", "D4 Sistem Informasi Kota Cerdas, Politeknik Indramayu, 2023 sampai sekarang"],
                ["Magang", "PT Beone Optima Solusi, Tangerang, 01 Jul s.d. 12 Des 2026"],
                ["Fokus", "Full-stack web, React/Next.js; mobile Flutter"],
                ["Status", "Terbuka untuk junior role & freelance"],
              ].map(([term, value]) => (
                <div key={term} className="border-b border-border pb-2.5 last:border-0 last:pb-0">
                  <dt className="text-sm font-semibold text-muted">{term}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-text">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
