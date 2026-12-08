export type CaseStudy = {
  slug: string;
  teritori: string;
  title: string;
  tagline: string;
  period: string;
  role: string;
  problem: string;
  built: string[];
  failure: {
    title: string;
    story: string;
    lesson: string;
  };
  stack: string[];
  metrics: string[];
  visual: {
    frame: "browser" | "phone";
    src: string | null;
    alt: string;
    caption: string;
  };
  extraVisual?: {
    src: string;
    alt: string;
    caption: string;
  };
};

export const internshipProjects: CaseStudy[] = [
  {
    slug: "psikotest",
    teritori: "Teritori 01 · Web",
    title: "PsikoTest",
    tagline: "Platform asesmen psikologi online — dari nol sampai production",
    period: "JUL — DES 2026",
    role: "Full-stack developer, end-to-end",
    problem:
      "Perusahaan membutuhkan platform psikotes online yang bisa dipakai dua model sekaligus: peserta mandiri (B2C) yang membeli dan mengerjakan tes sendiri, dan peserta korporat (B2B) yang ujiannya diawasi proctor. Sistem harus menangani pembayaran, scoring empat instrumen psikologi, sampai laporan PDF — tanpa tim QA khusus.",
    built: [
      "Exam engine: autosave jawaban, timer, flagging soal, navigasi keyboard",
      "Scoring 4 instrumen: DISC, MBTI, PAPI Kostick, CFIT",
      "Laporan PDF otomatis dengan tiering hasil (trial/gratis/berbayar)",
      "Payment gateway Duitku, kode redeem, voucher",
      "Integrasi WhatsApp untuk OTP, invoice, dan pengingat",
      "Kamera proctoring untuk peserta korporat",
      "Redis waiting room untuk admission control saat beban tinggi",
      "117 test ditambahkan dalam satu hari untuk area yang belum teruji",
    ],
    failure: {
      title: "Implementasi salah karena berasumsi",
      story:
        "Di salah satu fitur inti, saya menulis logika berdasarkan asumsi tentang bagaimana aturannya bekerja — dan ternyata salah. Kesalahan ini baru ketahuan saat hasilnya diverifikasi terhadap referensi resmi. Saya harus mempelajari ulang dokumentasi metodenya, menulis ulang logika dari nol, lalu memvalidasi ulang seluruhnya.",
      lesson:
        "Aturan domain tidak bisa ditebak dari intuisi — harus diverifikasi ke sumber referensinya, dan harus ada test yang membuktikannya benar, bukan cuma membuktikannya jalan.",
    },
    stack: [
      "Next.js 16",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Playwright",
      "k6",
      "GitLab CI",
      "Sentry",
    ],
    metrics: [
      "4 instrumen tes",
      "3 peran pengguna",
      "50+ halaman UI",
      "E2E tested",
    ],
    visual: {
      frame: "browser",
      src: "/projects/psikotest-exam.png",
      alt: "Antarmuka pengerjaan tes PsikoTest: timer, navigasi 90 soal per blok, dan shortcut keyboard — environment lokal dengan data uji",
      caption: "DOK.02 — exam engine, environment lokal + data uji",
    },
    extraVisual: {
      src: "/projects/psikotest-home.png",
      alt: "Halaman landing publik PsikoTest dengan penawaran trial gratis 3 menit",
      caption: "DOK.03 — landing publik",
    },
  },
  {
    slug: "chatxpress",
    teritori: "Teritori 02 · Mobile",
    title: "ChatXpress",
    tagline: "Shared inbox WhatsApp untuk tim layanan pelanggan",
    period: "AGU — DES 2026",
    role: "Mobile developer — Flutter, dari nol",
    problem:
      "Tim layanan pelanggan membutuhkan satu kotak masuk bersama untuk banyak akun WhatsApp — beberapa agen membalas pesan dari perangkat masing-masing tanpa bentrok. Masalah pribadinya: saya dilempar ke proyek ini di minggu kedua Agustus tanpa pernah menulis satu baris Flutter pun sebelumnya.",
    built: [
      "Aplikasi mobile Flutter + Riverpod dari nol",
      "Autentikasi multi-akun dengan pemilihan akun",
      "Chat list dan chat room dengan sinkronisasi real-time",
      "Pesan suara ala WhatsApp",
      "Rebrand lengkap: nama, logo, dan maskot",
      "Panduan pengguna dengan screenshot yang di-generate otomatis",
    ],
    failure: {
      title: "Berhasil di kantor, gagal di dunia nyata",
      story:
        "Ada fitur yang bekerja sempurna saat saya uji di koneksi kantor yang stabil — tapi ternyata gagal diam-diam dalam kondisi jaringan nyata yang tidak stabil. Tidak ada error, tidak ada indikasi apa pun di UI; masalahnya baru terasa saat aplikasi dipakai sungguhan.",
      lesson:
        "Sistem yang baik bukan soal berhasil dalam kondisi ideal — tapi bagaimana ia berperilaku dalam kondisi terburuknya. Sekarang saya selalu menguji dalam kondisi jaringan yang buruk, bukan cuma yang ideal.",
    },
    stack: ["Flutter", "Dart", "Riverpod", "WebSocket", "GO Router"],
    metrics: [
      "0 baris Flutter sebelumnya",
      "16 layar terdokumentasi",
      "Rebrand penuh",
    ],
    visual: {
      frame: "phone",
      src: "/projects/chatxpress-login.png",
      alt: "Layar login ChatXpress dengan badge MOCK — environment data palsu",
      caption: "DOK.04 — layar login, environment mock",
    },
  },
];

export type ArchiveProject = {
  title: string;
  year: string;
  desc: string;
  tags: string[];
  demo?: string;
  github?: string;
};

export const archiveProjects: ArchiveProject[] = [
  {
    title: "Sistem Pengaduan Masyarakat Desa Lajer",
    year: "sebelum magang",
    desc: "Web untuk warga Desa Lajer menyampaikan keluhan dan aspirasi ke perangkat desa secara online.",
    tags: ["Laravel", "Tailwind CSS", "MySQL"],
    github: "https://github.com/Jordhy1/pengaduan-desa-lajer",
  },
  {
    title: "Sistem Absensi Organisasi",
    year: "sebelum magang",
    desc: "Absensi berbasis QR Code untuk organisasi mahasiswa — multi-organisasi dengan peran admin dan anggota.",
    tags: ["Next.js", "TypeScript", "Prisma", "NextAuth"],
    github: "https://github.com/Jordhy1/absensi-organisasi",
  },
  {
    title: "Sistem Peringatan Dini Banjir",
    year: "sebelum magang",
    desc: "Monitoring dan penyampaian informasi kondisi banjir secara cepat — satu-satunya yang punya demo live.",
    tags: ["Next.js", "React", "Supabase", "Vercel"],
    demo: "https://sistem-peringtan-dini-banjir.vercel.app/",
    github: "https://github.com/Jordhy1/Sistem-peringtan-dini-banjir",
  },
];
