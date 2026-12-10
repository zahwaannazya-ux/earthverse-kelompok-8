# Project memory

## Product intent & audience

- **Earthverse**: situs edukasi interaktif satu halaman (HTML/CSS/JS murni) tentang Bumi & tata surya, dalam Bahasa Indonesia.
- Konten: 8 unit materi, timeline geologi (12 peristiwa), lab simulasi (rotasi & revolusi Bumi, canvas), halaman video YouTube (modal), kuis 20 soal, glosarium, halaman about.
- Audiens: pelajar (materi panjang, kuis, progres belajar).
- Fitur belajar: navigasi antar-halaman tanpa reload (fungsi `go`), progres & refleksi tersimpan di `localStorage`, unit terkunci sampai unit sebelumnya "selesai" (dianggap selesai begitu dibuka).

## Brand personality & voice

- Tema edukatif-eksploratif "angkasa"; kini diarahkan ke **Apple-inspired minimalism × Cosmic Observatory** — premium, elegan, cinematic, interaksi sangat smooth.
- Voice konten: instruksional, ramah pelajar.

## Visual design & UX direction

- **Redesign tahap 3 "Prismatic" (Apple-inspired) dieksekusi penuh**, menggantikan estetika glow tahap 2:
  - Prinsip: "ink on void" (teks tanpa bingkai kartu; kartu hanya untuk elemen interaktif), layered depth (bintang → konten → kaca liquid), typography-first, kurva motion Apple `cubic-bezier(.32,.72,0,1)`; hover = lift 2px + brightening, bukan glow (glow dikurangi drastis).
  - Navbar: pill mengambang visionOS (kaca tipis, full-round, terpisah dari tepi atas); menu mobile panel lembut di bawah tombol.
  - Hero cinematic asimetris: judul ~5rem, tata surya dominan kanan, CTA pill, progress garis tipis, tinggi 88% layar.
  - Dashboard editorial: unit 1 featured besar (nomor raksasa tipis + ring progres), unit 2–8 baris editorial dengan nomor dua digit, separator hairline, centang emas, hover shift halus — tanpa grid kartu seragam.
  - Materi tanpa kotak, callout garis kiri ala Apple Docs, bagian lipat tanda "+" berputar; kuis: opsi baris minimalis hairline, progres titik-titik, skor akhir angka raksasa bergradien; slider ala Apple (track tipis, knob putih); timeline garis vertikal titik emas; glosarium 2 kolom baris hairline.
  - Mobile: tap target ≥44px, layout dirancang native-feel (bukan versi desktop yang mengecil).
- Palet tetap: cosmic black → navy, soft gold (identitas), electric blue (aksi/interaksi); pencahayaan lebih lembut.
- Tipografi: Space Grotesk + Inter, skala `clamp`, heading besar.
- Animasi tetap menghormati `prefers-reduced-motion`.
- Preferensi user: hindari dashboard generik & kartu seragam, komposisi asimetris, setiap section punya karakter berbeda, tidak semua konten dibungkus kotak, glassmorphism hanya selektif.

## Decisions, constraints & rationale

- **Teknologi dikunci**: HTML/CSS/JS vanilla; tanpa library baru tanpa persetujuan; dilarang menghapus konten/fitur atau mengubah logika JS, `localStorage`, sistem navigasi; perubahan kode butuh proposal/laporan dulu.
- Redesign tahap 3: ~95% di `style.css`; markup dashboard/timeline disesuaikan via HTML + render script tanpa menyentuh data/logika.
- Struktur: `index.html` (7 section), `style.css`, `script.js` (data hard-coded), `assets/unit1–6.jpg`; Vite tooling terpasang, script `type="module"`, build ke `dist` sukses.
- Dua bug kuis (selektor kehilangan karakter `$`, halaman kuis crash) ditemukan dan diperbaiki; pemeriksaan error browser bersih.
- Tag `</ul>` tak berpasangan di Glosarium sudah dibersihkan.

## Open questions & assumptions

- **Menunggu feedback user** atas hasil redesign Prismatic (terutama Home/hero + dashboard, Kuis, tampilan mobile) sebelum penyempurnaan berikutnya.
- Status unit "selesai" begitu dibuka belum dikonfirmasi memang diinginkan.
- Asumsi: audiens utama pelajar Indonesia; deployment Vercel via `npm run build`, output `dist`.