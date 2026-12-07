# Rubrik skor TKP

BKN tidak pernah membuka kunci skor TKP. Rubrik ini disusun dari pola yang sama-sama muncul di beberapa sumber bimbel dan contoh soal yang dipublikasikan (diperiksa 6 Desember 2026). Patokan ini adalah tafsiran terbaik yang tersedia, bukan kunci resmi.

## Patokan umum

| Skor | Ciri |
|---|---|
| 5 | Proaktif, menyelesaikan masalah sekarang, sesuai aturan, membagi beban secara adil, mengutamakan kepentingan publik/organisasi |
| 4 | Benar dan beritikad baik, tetapi kurang tuntas: sopan tanpa solusi, solusi tanpa inisiatif pribadi, dedikasi berlebihan yang membebani satu orang, atau persuasi pribadi saat perlu jalur resmi |
| 3 | Netral/pasif: tidak salah, tetapi menunggu arahan atau tidak berbuat apa-apa |
| 2 | Menghindar, menunda, melempar tanggung jawab, bekerja sendiri tanpa koordinasi, keluar dari masalah (misalnya keluar dari grup) |
| 1 | Melanggar aturan, emosional/kasar, mempermalukan orang lain, ikut menyebarkan hal yang merugikan, merugikan organisasi |

## Aturan yang paling sering menentukan

1. **Eskalasi ke atasan bergantung pada beratnya masalah.**
   - Urusan dalam wewenang sendiri: menyelesaikan sendiri dengan cara sah = 5; minta izin atau keputusan atasan = 3–4.
   - Pelanggaran serius (ajakan kekerasan, konten anti-Pancasila, SARA, korupsi, kebocoran data): lapor lewat jalur resmi = 5; menegur pribadi = 4; keluar/menghindar = 2–3.
2. **Inisiatif mengalahkan menunggu.** Menunggu perintah = 3, mengabaikan = 1–2.
3. **Kerja tim:** membagi beban secara adil = 5; mengambil alih semua pekerjaan = 4 (tidak berkelanjutan); bekerja sendiri tanpa koordinasi = 2; melimpahkan ke bawahan = 1.
4. **Pelayanan:** menuntaskan layanan sebelum hak pribadi (misalnya istirahat) = 5; sopan tetapi menunda = 4.
5. **Kesalahan sendiri:** mengakui dan memperbaiki = 5; menyembunyikan atau menyalahkan orang lain = 1.

## Perbedaan antarsumber (dicatat, belum diputuskan seragam)

- Menolak penyerobot antrean secara tegas vs menjelaskan prosedur antrean: satu sumber memberi 5 dan 4 secara berurutan. Aplikasi ini memakai "menolak dengan sopan dan menjelaskan prosedur" sebagai 5.
- Lapor ke atasan dalam konflik tim biasa: ada yang memberi 4, ada yang 3. Aplikasi ini memakai 3–4 tergantung ada tidaknya usaha sendiri lebih dulu.

## Pemeriksaan otomatis

`node tests/audit-tkp.js` menandai pilihan yang skornya berlawanan dengan aturan di atas (misalnya "menunggu" diberi 4, "keluar dari grup" diberi 3 ke atas, atau lapor resmi untuk pelanggaran serius diberi ≤3). Hasilnya daftar untuk ditelaah, bukan vonis.

## Sumber

- masoemuniversity.ac.id, artikel cara menjawab TKP (prinsip proaktif, lapor atasan = 4 dalam konflik tim, menunggu instruksi = 3).
- mamikos.com, contoh soal CAT dengan skor per pilihan (minta izin atasan = 3, lapor atasan dan pihak berwenang untuk konten anti-ideologi = 5, keluar grup = 2).
- daftarsekolah.spmb.teknokrat.ac.id, panduan TKP per aspek (apa yang membuat 4 berbeda dari 5).
