export type JournalWaypoint = {
  month: string;
  period: string;
  phase: string;
  title: string;
  story: string;
  highlights: string[];
};

export const journalWaypoints: JournalWaypoint[] = [
  {
    month: "Juli",
    period: "W1 sampai W4",
    phase: "Fondasi",
    title: "Dari nol, langsung ke sistem nyata",
    story:
      "Minggu-minggu pertama langsung membangun PsikoTest dari nol: autentikasi, CRUD, bank soal, sampai exam engine. Di sinilah kegagalan pertama tercatat. Logika yang saya tulis berdasarkan asumsi ternyata salah dan harus diriset ulang dari referensi resminya.",
    highlights: [
      "Setup arsitektur project dari nol",
      "Autentikasi dan manajemen peran pengguna",
      "Bank soal dan exam engine",
      "Kegagalan pertama: implementasi berasumsi, riset ulang referensi",
    ],
  },
  {
    month: "Agustus",
    period: "W5 sampai W9",
    phase: "Dua dunia",
    title: "Dilempar ke teritori asing",
    story:
      "Pertengahan bulan, pekerjaan bercabang dua. Selain mengamankan sistem web yang sudah berjalan, saya ditugaskan membangun aplikasi mobile tanpa pernah menulis Flutter sebelumnya. Di sinilah teritori kedua ekspedisi dimulai.",
    highlights: [
      "Penguatan keamanan sistem setelah review",
      "Flutter dari nol dalam hitungan hari",
      "Versi pertama aplikasi mobile lahir",
    ],
  },
  {
    month: "September",
    period: "W10 sampai W13",
    phase: "Disiplin",
    title: "Dari yang penting jalan ke engineering profesional",
    story:
      "Bulan perubahan cara berpikir: testing otomatis, quality gate di CI, audit log, enkripsi. Kode yang dulu cukup asal jalan sekarang harus membuktikan dirinya benar setiap saat.",
    highlights: [
      "Testing otomatis end-to-end",
      "Quality gate di CI: lint, typecheck, test wajib hijau",
      "Jejak audit dan perlindungan data sensitif",
    ],
  },
  {
    month: "Oktober",
    period: "W14 sampai W18",
    phase: "Insiden & skala",
    title: "Bulan paling menegangkan",
    story:
      "Bug production ditemukan karena konfigurasi environment yang salah membuat fitur menunjuk ke arah yang keliru. Di bulan yang sama, ada patch keamanan framework, persiapan menghadapi beban pengguna serentak, dan penambahan test besar-besaran.",
    highlights: [
      "Insiden production: kesalahan konfigurasi environment ditemukan, diperbaiki, dan didokumentasikan",
      "Patch keamanan kritikal framework",
      "Persiapan menghadapi beban pengguna serentak",
      "Penambahan test besar-besaran untuk area yang belum teruji",
    ],
  },
  {
    month: "November",
    period: "W19 sampai W23",
    phase: "Kraftsman",
    title: "Merawat seperti pemilik",
    story:
      "Fase pematangan: rebrand lengkap aplikasi mobile, fitur yang terasa seperti produk sungguhan, dan audit bug berulang. Pola kesalahan yang sama dikelompokkan supaya tidak kambuh lagi.",
    highlights: [
      "Rebrand ChatXpress: nama, logo, maskot",
      "Pesan suara ala WhatsApp",
      "Audit bug berulang dan pengelompokan pola kesalahan ke dalam 6 keluarga",
      "Panduan pengguna dengan screenshot otomatis",
    ],
  },
];
