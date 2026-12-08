export type CaseStudy = {
  slug: string;
  teritori: string;
  title: string;
  tagline: string;
  period: string;
  role: string;
  problem: string;
  flow: string[];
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
      "Tes psikologi konvensional itu merepotkan — harus datang ke lokasi, mengikuti jadwal kaku, dan menunggu lama hasilnya. Orang butuh psikotes online yang bisa dikerjakan dari mana saja, hasilnya cepat, dan tetap valid secara metode.",
    flow: [
      "Pengunjung datang ke landing — bisa langsung coba trial gratis 3 menit tanpa login",
      "Pilih asesmen, lalu selesaikan pembayaran",
      "Kerjakan tes di exam engine — timer berjalan, jawaban tersimpan otomatis, soal bisa ditandai",
      "Hasil terskor dan laporan bisa dilihat sesuai tier — trial, gratis, atau berbayar",
      "Untuk korporat: peserta dibuatkan akun oleh perusahaan dan ujiannya diawasi kamera",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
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
      "Tim layanan pelanggan kewalahan saat pesan masuk dari banyak akun WhatsApp — pesan terlewat, tidak jelas siapa membalas apa. Mereka butuh satu kotak masuk bersama yang bisa dipakai banyak agen sekaligus tanpa bentrok. Masalah pribadinya: saya dilempar ke proyek ini di minggu kedua Agustus tanpa pernah menulis satu baris Flutter pun sebelumnya.",
    flow: [
      "Agen login, lalu memilih akun WhatsApp yang sedang dipegang",
      "Masuk ke kotak masuk bersama — semua chat pelanggan ada di satu tempat",
      "Membalas pesan secara real-time, termasuk pesan suara",
      "Percakapan tersinkron di semua perangkat agen",
    ],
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
