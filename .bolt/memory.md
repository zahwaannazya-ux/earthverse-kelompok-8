# Project memory

## Product intent & audience

- **Earthverse**: situs edukasi interaktif satu halaman (HTML/CSS/JS murni) tentang Bumi & tata surya, dalam Bahasa Indonesia.
- Konten: 8 unit materi, timeline geologi (12 peristiwa), lab simulasi (rotasi & revolusi Bumi, canvas), halaman video YouTube (modal), kuis 20 soal, glosarium, halaman about.
- Audiens: pelajar (materi panjang, kuis, progres belajar).
- Fitur belajar: navigasi antar-halaman tanpa reload (fungsi `go`), progres & refleksi tersimpan di `localStorage`, unit terkunci sampai unit sebelumnya "selesai" (dianggap selesai begitu dibuka).

## Brand personality & voice

- Tema edukatif-eksploratif "angkasa": megah, saintifik, kini lebih premium & immersive.
- Voice konten: instruksional, ramah pelajar.

## Visual design & UX direction

- **Redesign tahap 2 "Cosmic Observatory" selesai dieksekusi & dilaporkan**: latar cosmic black → navy, glow atmosferik lembut, aksen ganda (emas = identitas/aksi utama; **electric blue** = fokus, progres, indikator aktif) — akhir dari gradasi emas monoton.
- Tipografi: Space Grotesk (judul) + Inter (teks), skala `clamp`.
- Hasil redesign per section: hero dengan gradien emas terpoles + tata surya 340px di mobile; nav bersih dengan underline emas & menu mobile panel; kartu unit punya ikon centang saat selesai + label eyebrow biru; kolom baca materi lebih lega; timeline & lab memakai panel beraksen emas-biru, slider biru; kuis punya bar progres biru + animasi skor; glosarium 2 kolom desktop.
- Kontras teks redup (caption, footer, abu) sudah dinaikkan.
- Animasi tetap fade antar halaman, reveal on scroll, parallax bintang, glow subtle pada tombol; semua menghormati `prefers-reduced-motion`.
- Preferensi user: layout dinamis, hindari kesan kumpulan card seragam; desain tetap ringan.

## Decisions, constraints & rationale

- **Teknologi dikunci**: HTML/CSS/JS vanilla; dilarang menghapus fitur/konten, mengubah fungsi JS, sistem navigasi, atau struktur tanpa kebutuhan; perubahan kode butuh persetujuan laporan/proposal dulu.
- Struktur: `index.html` (7 section), `style.css`, `script.js` (data hard-coded), `assets/unit1–6.jpg`; Vite dev tooling (`package.json`, `vite.config.mjs` → build ke `dist`, `.gitignore`) sudah terpasang & build sukses; script `index.html` memakai `type="module"`.
- Tag `</ul>` tak berpasangan di Glosarium sudah dibersihkan saat redesign.
- Tidak ada backend — data tetap hard-coded/localStorage.

## Open questions & assumptions

- **Menunggu feedback user** atas hasil redesign (intensitas glow, warna aksen biru) sebelum lanjut ke tahap berikutnya.
- Status unit "selesai" begitu dibuka belum dikonfirmasi memang diinginkan.
- Asumsi: audiens utama pelajar Indonesia; deployment Vercel via `npm run build`, output `dist`.