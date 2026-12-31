# deploy_finalproject_hactiv8

Firmansyah Mukti Wijaya - Curriculum Vitae: situs CV statis (HTML/CSS/JavaScript
tanpa build) yang dibuat sebagai final project Hacktiv8 pada 2023.

## Status

Arsip final project 2023; isi CV membeku di tahun itu (pengalaman, pendidikan,
portofolio, dan 31 sertifikasi). Belum terbukti masih menjadi CV yang berlaku
atau sudah digantikan situs lain — perbarui bagian ini bila statusnya berubah.
Cara deploy/target hosting tidak tercatat di repo (tidak ada config
Netlify/Vercel/GitHub Pages/Docker dan homepage GitHub kosong saat audit
2026-12-28).

## Menjalankan lokal

Tidak ada build dan tidak ada `package.json`. Buka `index.html` langsung, atau
sajikan folder ini dengan static server apa pun, misalnya:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Perintah di atas pola umum static server, belum diuji ulang pada putaran audit
2026-12-28 (audit statis).

## Struktur

- `index.html` — satu-satunya halaman (1.341 baris saat audit 2026-12-31): banner, about,
  experience, education, portfolio, achievements, form kontak.
- `assets/css/styles.css` — seluruh gaya (908 baris).
- `assets/js/scripts.js` — smooth scroll, read-more, efek typing, unduh resume,
  form kontak (mailto, tanpa backend).
- `assets/img/` — foto profil, logo sekolah (`school/`), gambar portofolio
  (`portofolio/`, ejaan folder memang begitu), logo sertifikasi (`cert/`).
- `assets/resume/Resume-Firmansyah-Mukti-Wijaya.pdf` — resume yang diunduh
  pengunjung; hanya PDF biner, sumbernya tidak ada di repo.

## Dependensi eksternal (CDN)

- Font Awesome 7.3.1 (cdnjs) — ikon.
- SweetAlert2 11.27.1 (jsDelivr) — dialog unduh resume dan form kontak.

Keduanya dipin versi persis dan dimuat dengan SRI (`integrity` +
`crossorigin`) sejak audit dependensi 2026-12-31. Font Awesome naik ke
7.3.1 atas keputusan pemilik 2026-12-31; semua kelas ikon yang dipakai
halaman terverifikasi ada di CSS 7.3.1.

## Privasi

Halaman ini mempublikasikan email, nomor telepon, alamat, foto, dan PDF resume
pemiliknya. Itu tampaknya disengaja untuk CV publik; jangan tambahkan data
pribadi lain (atau data pihak ketiga) tanpa keputusan pemilik.

## Lisensi

All rights reserved — lihat `LICENSE`. Isi CV, foto, dan resume adalah konten
pribadi, bukan karya untuk dipakai ulang; logo/nama pihak ketiga tetap milik
pemegang haknya masing-masing.
