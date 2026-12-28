# AGENTS.md — deploy_finalproject_hactiv8

Situs CV statis final project Hacktiv8 (2023) milik ikimukti: `index.html` +
`assets/css/styles.css` + `assets/js/scripts.js`, tanpa build/package manager.
Status arsip 2023; target deploy tidak tercatat di repo.

## Aturan

- Jangan mengarang URL deploy/homepage, tautan portofolio/sertifikat, atau data
  CV baru; yang belum terbukti tulis sebagai belum terverifikasi/keputusan pemilik.
- Ini CV pribadi publik: email/telepon/alamat/foto/resume PDF sudah terpublikasi
  atas tampaknya kesengajaan pemilik. Jangan menambah data pribadi (apalagi
  pihak ketiga) dan jangan memprivat-kan/mempublikasikan ulang tanpa keputusan Megan.
- Lisensi all rights reserved (konten pribadi); jangan ganti ke MIT/lisensi lain
  tanpa keputusan Megan. Logo pihak ketiga bukan milik repo ini.
- Folder `assets/img/portofolio/` ejaannya memang begitu dan dirujuk 8x dari
  `index.html`; rename harus mengubah semua referensi dan sadar risiko URL lama.
- Form kontak tanpa backend: jalur jujurnya `mailto:`; jangan kembalikan klaim
  "pesan terkirim" tanpa pengiriman nyata.
- Dependensi CDN (Font Awesome 6.4.2, SweetAlert2 11): pin versi persis dan
  pertimbangkan SRI/self-host; jangan muat file `.js` sebagai stylesheet.
- Aset gambar: kompres/resize sebelum commit (logo sekolah tampil maks 50px);
  gambar di bawah fold pakai `loading="lazy"`.
- Issue wajib bukti: path:baris, output, atau tautan. Secret tidak pernah
  ditulis nilainya (repo ini tidak punya secret saat audit 2026-12-28).
