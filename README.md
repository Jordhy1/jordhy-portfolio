# Portfolio — Jordhy Rifky Pratama

Logbook ekspedisi magang: 23 minggu di PT Beone Optima Solusi (Jul — Des 2026),
membangun dua sistem production — platform psikotes online (PsikoTest) dan
aplikasi shared inbox WhatsApp (ChatXpress).

## Menjalankan lokal

```bash
npm install
npm run dev
npm run build && npm run start
```

## Struktur konten

Semua konten ada di file data — edit tanpa menyentuh komponen:

| File | Isi |
|---|---|
| `data/projects.ts` | Case study proyek magang + arsip proyek lama |
| `data/journal.ts` | Jurnal perjalanan magang per fase/bulan |
| `data/skills.ts` | Skill sebelum vs sesudah magang |

Konten yang belum final ditandai `[ISI — ...]` — cari marker itu sebelum deploy.

## Kredit aset

| Aset | Sumber | Lisensi/hak |
|---|---|---|
| `public/Jordhy PICT.png` | Foto formal milik Jordhy Rifky Pratama | Hak pribadi |
| `public/projects/chatxpress-login.png` | Screenshot environment MOCK dari sistem panduan pengguna ChatXpress yang dibuat sendiri — tidak memuat data pengguna/internal | Dipakai dengan batasan: hanya layar non-admin, data palsu |
| Font Fraunces | Google Fonts (via next/font) | OFL |
| Font Plus Jakarta Sans | Google Fonts (via next/font) | OFL — buatan Indonesia, juga dipakai di PsikoTest |
| Font JetBrains Mono | Google Fonts (via next/font) | OFL |
| Ikon | lucide-react | ISC |

## Batasan kerahasiaan

Tidak ada screenshot area admin/internal, data peserta/pengguna, URL internal,
atau informasi infrastruktur perusahaan. Cerita kegagalan sengaja
diabstraksikan dari detail teknis internal produk.

## Teknis

Next.js 16 + Tailwind CSS v4. Mode gelap/terang, prefers-reduced-motion
dihormati, target Lighthouse Performance + Accessibility 90+.
