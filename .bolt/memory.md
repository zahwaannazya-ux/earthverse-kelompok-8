# Project memory

## Product intent & audience

- **Earthverse**: situs edukasi interaktif satu halaman (HTML/CSS/JS murni) tentang Bumi & tata surya.
- Konten: 8 unit materi, timeline geologi (12 peristiwa), lab simulasi (rotasi & revolusi Bumi, canvas), halaman video YouTube (modal), kuis 20 soal, glosarium, halaman about.
- Audiens: pelajar (materi panjang, kuis, progres belajar) — dipakai dalam Bahasa Indonesia.
- Fitur belajar: navigasi antar-halaman tanpa reload (fungsi `go`), progres & refleksi tersimpan di `localStorage`, unit terkunci sampai unit sebelumnya "selesai" (dianggap selesai begitu dibuka).

## Brand personality & voice

- Tema edukatif-eksploratif "angkasa": nama Earthverse, hero animasi bintang + tata surya, terasa megah & saintifik.
- Voice konten: instruksional, ramah pelajar.

## Visual design & UX direction

- Identitas visual: dark space theme — navy gelap dengan aksen emas/amber, glassmorphism.
- Tipografi: Space Grotesk (judul) + Inter (teks), skala font responsif via `clamp`.
- Animasi existing: fade antar halaman, reveal on scroll, ripple tombol, parallax bintang mengikuti mouse, hover states.
- Aksesibilitas sudah ada sebagian: `aria-label`, `aria-modal`, dukungan `prefers-reduced-motion`.
- Area perbaikan teridentifikasi (belum dieksekusi):
  - Kontras teks abu-abu redup di latar gelap (caption, footer) perlu dinaikkan.
  - Hero mobile: ilustrasi tata surya menyusut jadi kotak ~300px di bawah teks — perlu diredesain agar tetap megah.
  - Sidebar materi di mobile memakan ruang di atas; layout kartu unit hanya menandai "selesai" via warna (butuh ikon/centang).
  - Paragraf materi terlalu panjang/padat; perlu spacing lebih lega.
  - Hierarki warna monoton (semua gradasi emas); butuh variasi untuk aksi sekunder.
  - UX kuis: tanpa indikator progres; bisa tambah animasi skor/hasil.
  - Transisi slide antar-unit materi sebagai peningkatan opsional.

## Decisions, constraints & rationale

- **Teknologi dikunci**: pertahankan HTML/CSS/JS vanilla; user eksplisit melarang perubahan struktur tanpa alasan teknis, penghapusan fitur/konten, atau perubahan kode sebelum laporan disetujui.
- Struktur: `index.html` (satu halaman, 7 section), `style.css` (~118 baris), `script.js` (~212 baris; data materi/glosarium/quiz hard-coded), `assets/unit1–6.jpg`.
- Semua modul terhubung via ID elemen HTML; konsisten dan berfungsi.
- Preview Bolt gagal: tidak ada `package.json` (error `Could not read package.json`). Solusi disetujui arah: tambah `package.json` + Vite (dev server) tanpa menyentuh file aplikasi.
- Ditemukan: tag `</ul>` penutup tak berpasangan di section Glosarium (baris 83) — perlu dibersihkan.

## Open questions & assumptions

- Menunggu konfirmasi user: eksekusi langkah 1 (fix preview) dulu, atau seluruh rekomendasi sekaligus.
- Apakah unit dianggap "selesai" begitu dibuka memang perilaku yang diinginkan, atau harus setelah membaca sampai akhir?
- Asumsi: audiens utama pelajar Indonesia; tidak ada backend — semua data tetap hard-coded/localStorage.