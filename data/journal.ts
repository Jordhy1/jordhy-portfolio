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
    title: "Membangun PsikoTest",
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
    phase: "Mulai Flutter dari nol",
    title: "Mulai Flutter dari nol",
    story:
      "Pertengahan Agustus, saya melanjutkan perawatan sistem web sambil mulai membangun aplikasi mobile. Saat itu saya belum pernah menulis Flutter sebelumnya.",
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
    title: "Testing otomatis dan quality gate",
    story:
      "Saya mulai menggunakan testing otomatis, quality gate di CI, audit log, dan enkripsi. Perubahan kode diperiksa sebelum digabung.",
    highlights: [
      "Testing otomatis end-to-end",
      "Quality gate di CI: lint, typecheck, test wajib hijau",
      "Jejak audit dan perlindungan data sensitif",
    ],
  },
  {
    month: "Oktober",
    period: "W14 sampai W18",
    phase: "Insiden dan skala",
    title: "Insiden dan skala",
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
    phase: "Perawatan",
    title: "Perawatan aplikasi mobile",
    story:
      "Saya menyelesaikan rebrand aplikasi mobile, membangun fitur pesan suara, dan memeriksa bug yang berulang. Pola kesalahan yang sama saya kelompokkan supaya bisa ditangani lebih awal.",
    highlights: [
      "Rebrand ChatXpress: nama, logo, maskot",
      "Pesan suara ala WhatsApp",
      "Audit bug berulang dan pengelompokan pola kesalahan ke dalam 6 keluarga",
      "Panduan pengguna dengan screenshot otomatis",
    ],
  },
];
