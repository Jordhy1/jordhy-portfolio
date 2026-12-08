export type SkillArea = {
  area: string;
  berangkat: string[];
  tiba: string[];
};

export const skillAreas: SkillArea[] = [
  {
    area: "Peran",
    berangkat: ["Backend-oriented — logika, database, API; frontend seadanya yang penting jalan"],
    tiba: ["Fullstack developer — database, API, tampilan, test, sampai rilis"],
  },
  {
    area: "Web",
    berangkat: ["Level project latihan — jalan di laptop sendiri sudah cukup"],
    tiba: [
      "Level production — keamanan, performance, dan patch kritikal framework",
      "UX lengkap: loading, error, empty state, navigasi keyboard",
    ],
  },
  {
    area: "Mobile",
    berangkat: ["Flutter: nol — belum pernah menulis satu baris pun"],
    tiba: [
      "Flutter production: Riverpod, sinkronisasi real-time, multi-akun",
      "Sampai rebrand produk dan panduan pengguna yang di-generate otomatis",
    ],
  },
  {
    area: "Pengujian",
    berangkat: ["Coba manual di browser sendiri"],
    tiba: [
      "E2E Playwright dan unit test — bug fix diawali test yang gagal",
      "Quality gate CI: lint, typecheck, test wajib hijau sebelum merge",
    ],
  },
  {
    area: "Cara kerja",
    berangkat: ["Terbiasa mengerjakan semuanya sendirian dari awal sampai akhir"],
    tiba: [
      "Laporan tertulis terstruktur — mingguan dan bulanan",
      "Dokumentasi yang dipakai orang lain: panduan pengguna, handover",
      "Menjelaskan keputusan teknis ke orang non-teknis",
    ],
  },
];
