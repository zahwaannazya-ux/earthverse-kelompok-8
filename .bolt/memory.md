# Project memory

## Product intent & audience

- **Earthverse**: situs edukasi interaktif satu halaman (HTML/CSS/JS murni) tentang Bumi & tata surya, dalam Bahasa Indonesia.
- Konten: 8 unit materi, timeline geologi (12 peristiwa), lab simulasi (rotasi & revolusi Bumi, canvas), halaman video YouTube (modal), kuis 20 soal, glosarium, halaman about.
- Audiens: pelajar (materi panjang, kuis, progres belajar).
- Fitur belajar: navigasi antar-halaman tanpa reload (fungsi `go`), progres & refleksi tersimpan di `localStorage`, unit terkunci sampai unit sebelumnya "selesai" (dianggap selesai begitu dibuka).

## Brand personality & voice

- Tema edukatif-eksploratif "angkasa": hero animasi bintang + tata surya, terasa megah & saintifik.
- Voice konten: instruksional, ramah pelajar.

## Visual design & UX direction

- Dark space theme — navy gelap dengan aksen emas/amber, glassmorphism.
- Tipografi: Space Grotesk (judul) + Inter (teks), skala font responsif via `clamp`.
- Animasi existing: fade antar halaman, reveal on scroll, ripple tombol, parallax bintang mengikuti mouse, hover states.
- Aksesibilitas sebagian ada: `aria-label`, `aria-modal`, `prefers-reduced-motion`.
- Area perbaikan teridentifikasi (belum dieksekusi, ditunda sampai user beri instruksi):
  - Kontras teks abu-abu redup di latar gelap perlu dinaikkan.
  - Hero mobile: ilustrasi tata surya menyusut jadi kotak ~300px — perlu diredesain.
  - Sidebar materi mobile makan ruang; status "selesai" kartu unit hanya via warna (butuh ikon/centang).
  - Paragraf materi terlalu padat; butuh spacing lebih lega.
  - Hierarki warna monoton (semuanya gradasi emas); butuh variasi aksi sekunder.
  - Kuis tanpa indikator progres; bisa tambah animasi skor/hasil. Transisi slide antar-unit opsional.

## Decisions, constraints & rationale

- **Teknologi dikunci**: HTML/CSS/JS vanilla; user melarang perubahan struktur tanpa alasan teknis, penghapusan fitur/konten, atau perubahan kode sebelum laporan disetujui.
- Struktur: `index.html` (satu halaman, 7 section), `style.css`, `script.js` (data materi/glosarium/quiz hard-coded), `assets/unit1–6.jpg`.
- **Langkah 1 (fix preview) SELESAI dan dilaporkan**:
  - Ditambahkan: `package.json` (dev/build/preview, Vite devDependency), `vite.config.mjs` (kompatibel Vercel: build → folder `dist`), `.gitignore` (`dist`).
  - Satu perubahan wajib di `index.html`: atribut `type="module"` pada tag script (tanpa itu Vite mengabaikan JS saat build produksi). Tampilan & fungsi tidak berubah.
  - Pengujian: build produksi sukses, server lokal merespons 200 untuk HTML/CSS/JS/gambar, error "Could not read package.json" hilang.
- Ditemukan (belum diperbaiki): tag `</ul>` penutup tak berpasangan di section Glosarium (baris 83).
- Tidak ada backend — semua data tetap hard-coded/localStorage.

## Open questions & assumptions

- **Menunggu instruksi user** sebelum masuk tahap redesign (user eksplisit melarang lanjut sendiri).
- Urutan/dampak perbaikan daftar redesign belum dikonfirmasi; fix `</ul>` Glosarium juga tertunda.
- Apakah unit dianggap "selesai" begitu dibuka memang diinginkan, atau harus setelah membaca sampai akhir?
- Asumsi: audiens utama pelajar Indonesia; deployment Vercel via build command `npm run build`, output `dist`.