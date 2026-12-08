export type SkillArea = {
  area: string;
  before: string;
  after: string;
  // level 1-5 untuk profil elevasi — kualitatif, bukan persentase
  beforeLevel: number;
  afterLevel: number;
};

export const skillAreas: SkillArea[] = [
  {
    area: "React & Next.js",
    before: "Bisa membangun project sendiri dari tutorial dan dokumentasi",
    after: "Membangun sistem production: arsitektur, security, performance, dan patch keamanan framework",
    beforeLevel: 2,
    afterLevel: 4,
  },
  {
    area: "Mobile — Flutter",
    before: "Nol — belum pernah menulis satu baris pun",
    after: "Membangun aplikasi production: state management, real-time sync, sampai rebrand dan panduan pengguna",
    beforeLevel: 0,
    afterLevel: 3,
  },
  {
    area: "Testing & CI",
    before: "Testing berarti dicoba manual di browser sendiri",
    after: "E2E Playwright, quality gate CI, audit area yang belum teruji — 117 test dalam satu hari",
    beforeLevel: 1,
    afterLevel: 4,
  },
  {
    area: "Cakupan fullstack",
    before: "Backend-oriented — logika, database, dan API; frontend seadanya yang penting jalan",
    after: "Fullstack production — frontend yang terasa seperti produk: design system, state management, dan UX lengkap dengan loading, error, dan empty state",
    beforeLevel: 1,
    afterLevel: 4,
  },
  {
    area: "Komunikasi tim",
    before: "Terbiasa mengerjakan project sendirian dari awal sampai akhir",
    after: "Laporan tertulis terstruktur, dokumentasi untuk pengguna lain, dan menjelaskan keputusan teknis ke non-teknis",
    beforeLevel: 1,
    afterLevel: 3,
  },
];
