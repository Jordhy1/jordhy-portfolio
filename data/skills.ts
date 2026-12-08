export type DiffFile = {
  file: string;
  context: string[];
  removed: string[];
  added: string[];
};

export const skillDiff: DiffFile[] = [
  {
    file: "peran.md",
    context: [],
    removed: ["Backend-oriented — logika, database, API; frontend seadanya yang penting jalan"],
    added: ["Fullstack production — database, API, tampilan, test, sampai rilis"],
  },
  {
    file: "web.md",
    context: ["React, Next.js, TypeScript"],
    removed: ["Level project latihan — jalan di laptop sendiri sudah cukup"],
    added: [
      "Level production — keamanan, performance, dan patch kritikal framework",
      "UX lengkap: loading, error, empty state, navigasi keyboard",
    ],
  },
  {
    file: "mobile.md",
    context: [],
    removed: ["Flutter: nol — belum pernah menulis satu baris pun"],
    added: [
      "Flutter production: Riverpod, sinkronisasi real-time, multi-akun",
      "Sampai rebrand produk dan panduan pengguna yang di-generate otomatis",
    ],
  },
  {
    file: "pengujian.md",
    context: [],
    removed: ["Pengujian: coba manual di browser sendiri"],
    added: [
      "E2E Playwright dan unit test — bug fix diawali test yang gagal",
      "Quality gate CI: lint, typecheck, test wajib hijau sebelum merge",
    ],
  },
  {
    file: "cara-kerja.md",
    context: ["Problem solving, belajar mandiri"],
    removed: ["Terbiasa mengerjakan semuanya sendirian dari awal sampai akhir"],
    added: [
      "Laporan tertulis terstruktur — mingguan dan bulanan",
      "Dokumentasi yang dipakai orang lain: panduan pengguna, handover",
      "Menjelaskan keputusan teknis ke orang non-teknis",
    ],
  },
];
