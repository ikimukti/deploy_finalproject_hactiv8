# Security — deploy_finalproject_hactiv8

Situs statis tanpa backend, tanpa akun, dan tanpa secret di repo (audit statis
2026-12-28 tidak menemukan API key/token/password di HTML/CSS/JS).

Risiko utama: script/style CDN (Font Awesome, SweetAlert2) tanpa SRI, dan data
pribadi pemilik yang memang terpublikasi di halaman + PDF resume.

Laporkan masalah keamanan lewat issue di repo ini dengan bukti (path:baris,
URL, dampak) — jangan sertakan nilai secret/data pribadi pihak ketiga.
Rotasi kredensial dan perubahan visibilitas repo adalah keputusan pemilik.
