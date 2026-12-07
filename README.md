# Latih SKD 2026

Aplikasi latihan SKD CPNS 2026 yang berjalan langsung di browser. Tidak perlu server, akun, atau kunci API. Kisi-kisi, waktu, penilaian, dan ambang batas mengikuti KepmenPANRB No. 674 Tahun 2026.

**Bukan situs resmi.** Aplikasi ini tidak terafiliasi dengan BKN, KemenPANRB, atau instansi mana pun. Informasi resmi hanya di <https://sscasn.bkn.go.id>.

## Fitur

- **Target tiga lapis.** Ambang batas resmi, zona masuk SKB dari data CPNS 2024, dan acuan formasi tertentu (atau angka sendiri). Target total dibagi ke TWK, TIU, dan TKP.
- **Latihan per sub-materi.** Pembahasan langsung setelah menjawab, termasuk alasan kenapa setiap pilihan lain salah.
- **Antrean ulasan.** Soal yang salah muncul lagi besok, lalu 3 dan 7 hari kemudian.
- **Tryout.** Enam paket, masing-masing 110 soal, 100 menit (130 menit untuk peserta tunanetra), dinilai dengan aturan resmi. Ada kisi nomor, tanda ragu-ragu, dan pembahasan setelah selesai. Waktu tetap berjalan walau halaman ditutup.
- **Diagnostik singkat.** 32 soal, 29 menit, untuk memetakan sub-materi yang perlu didahulukan.
- **Latihan kilat.** Kilat Deret dan Kilat Hitung: 10 soal, 50 detik per soal.
- **Ringkasan materi.** Cara cepat ditulis bersama batasnya, dan semua contoh angkanya diuji otomatis.
- **Laporan progres.** Bisa dicetak atau disimpan sebagai PDF, disalin sebagai teks, diunduh sebagai file laporan `.json`, dan dicadangkan atau dipulihkan sebagai file `.json`. Cakupannya bisa dipilih: semua, satu tryout, satu sesi latihan, atau rentang tanggal.
- **Unggah laporan.** File laporan yang dikumpulkan dari waktu ke waktu (atau file cadangan) bisa diunggah sekaligus untuk mendapat ringkasan progres pribadi: simpulan, riwayat tryout dengan Peluang Lolos SKD dari tryout terakhir, dan perkembangan tiap sub-materi dari paruh awal ke paruh akhir jawaban. File dibaca di browser saja dan tidak mengubah data tersimpan. File dari dua profil berbeda ditolak, karena ringkasan ini untuk satu orang.
- **Peluang Lolos SKD.** Hasil tryout menampilkan nilai pasti dan peluang tiga lapis (ambang batas, zona SKB 2024, target formasi) yang dihitung dari kesalahan ukur jawabannya sendiri. Peluang ini perkiraan: tingkat kesulitan tryout belum dikalibrasi dengan nilai SKD sungguhan.
- **Penanda tipe baru 2026.** Soal penalaran induktif dan penalaran matriks diberi label di latihan, tryout, dan pembahasan.
- **Baca materi dan laporkan soal.** Di bawah setiap pembahasan ada tombol untuk membuka ringkasan materi tanpa meninggalkan latihan, dan tombol untuk menandai soal yang kuncinya diragukan. Daftar laporan bisa disalin dari menu Laporan lalu dikirim ke pengelola.

## Isi bank soal (versi 1.4, 7 Desember 2026)

Semua 21 sub-materi SKD 2026 sudah punya soal latihan dan ringkasan materi. Enam paket tryout lengkap (masing-masing 110 soal: TWK 30, TIU 35, TKP 45) memakai 660 soal yang berbeda satu sama lain. Soal tulisan tangan di tryout tidak pernah muncul di menu Latihan. Paket 1–3 tidak berubah sejak v1.2 (isi dan urutannya diuji sama persis), jadi riwayat lama tetap valid. Di paket 4–6, separuh soal deret, serial, analogi gambar, soal cerita, berhitung, perbandingan kuantitatif, dan analitis diambil dari ruang seed tipe tambahan (v1.2 dan v1.4). Isi paket 4–6 untuk berhitung, perbandingan kuantitatif, dan analitis berubah di v1.4; sub-materi lain sama dengan v1.3.

| Tes | Sub-materi | Latihan | Tryout (6 paket) |
|---|---|---|---|
| TWK | Nasionalisme, integritas, bela negara, empat konsensus, bahasa Indonesia | 30 soal tulisan tangan per sub-materi | 6 per paket per sub-materi (180 soal) |
| TIU | Penalaran induktif | 30 soal tulisan tangan | 4 per paket (24 soal) |
| TIU | Silogisme (22 bentuk), analitis (urutan/jadwal/tinggi badan dan duduk melingkar, masing-masing 3 jenis pertanyaan) | Dibuat otomatis, dicek dengan uji semua kemungkinan. Arti "kanan" pada duduk melingkar diturunkan ulang dari geometri oleh pemeriksa | 4 per paket masing-masing |
| TIU | Berhitung, deret angka, perbandingan kuantitatif, soal cerita | Dibuat otomatis, dicek ulang tanpa pembulatan. Deret: 14 pola termasuk deret huruf, bilangan prima, pangkat tiga, dan dua suku berikutnya. Soal cerita: 14 pola termasuk menyusul, campuran, bunga tunggal, himpunan, skala. Berhitung: 9 pola termasuk operasi buatan (simbol) dan KPK/FPB. Perbandingan kuantitatif: 9 pola termasuk luas/keliling bangun datar dan pecahan yang sangat dekat | 3–4 per paket masing-masing |
| TIU | Serial, analogi gambar, penalaran matriks | Gambar dibuat otomatis, aturannya disimpulkan ulang oleh pemeriksa. Unsur yang berubah: bentuk, arsiran, jumlah titik, arah panah, dan posisi benda kecil (termasuk gabungan dua aturan) | 3 per paket masing-masing |
| TKP | Pelayanan publik, jejaring kerja, sosial budaya, adaptasi TIK, profesionalisme, anti radikalisme | 30 soal tulisan tangan per sub-materi | 7–8 per paket per sub-materi (270 soal) |

Total soal tulisan tangan: 834 (360 latihan, 474 tryout). Tipe soal otomatis yang ditambahkan di v1.2 dan v1.4 memakai ruang seed terpisah, sehingga soal dan riwayat tryout lama tetap sama persis (diuji pada 122.400 seed lama: 0 berbeda). Di ruang seed baru, separuh soal memakai tipe tambahan dan separuh lagi tipe lama. Soal TIU buatan generator tidak habis untuk latihan; variasinya dibatasi jumlah pola, jadi untuk sub-materi itu ukurannya adalah jumlah pola, bukan jumlah angka.

Ada juga **diagnostik singkat** (32 soal, 29 menit) yang memetakan sub-materi yang perlu didahulukan. Soalnya diambil dari bank latihan yang belum dikerjakan.

### Kontrol mutu yang sudah dijalankan
- Kunci soal buatan generator diperiksa program terpisah yang membaca teks atau gambar yang tampil: 0 kesalahan dari sekitar 92.000 soal unik. Pemeriksa itu terbukti menangkap kunci yang sengaja dirusak.
- Posisi kunci A–E diratakan. Di paket 4–6, kunci TWK tersebar 6/6/6/6/6 (paket 4: 7/6/6/5/6) dan pilihan berskor 5 pada TKP tersebar 9/10/9/8/9. Panjang pilihan diuji dengan beberapa strategi menebak pada 384 soal tulisan tangan TWK/TIU: selalu memilih yang terpanjang benar 16%, yang terpendek 17%, membuang yang terpanjang dan terpendek lalu menebak 20% (menebak acak 20%). Pada penalaran induktif, selalu memilih pilihan berkata "cenderung/kemungkinan" benar 26%.
- TKP (450 soal): memilih pilihan berdasarkan urutan panjangnya memberi rata-rata 2,7–3,2 dari 5, dekat dengan menebak acak (3,0). Pilihan berskor 5 paling sering berada di urutan panjang tengah (30%), jadi selalu memilih pilihan berpanjang tengah memberi rata-rata 3,2, sedikit di atas acak.
- Kemiripan antarsoal diperiksa (`tests/cek-mirip.js`); soal yang isinya sama dengan soal tryout sudah diganti.
- Batasan yang masih ada: skor TKP 1–5 adalah penilaian penulis dan belum ditelaah orang lain; gunakan tombol **Laporkan soal** bila ada yang janggal. Tingkat kesulitan dan nilai tryout belum dikalibrasi dengan nilai SKD sungguhan, jadi jangan dibaca sebagai ramalan nilai. Pilihan kelima pada soal perbandingan kuantitatif dua besaran (misalnya "2P = Q") tidak pernah benar, karena bawaan format soalnya.

## Pasang di GitHub Pages

1. Buat repository baru di GitHub. Untuk akun gratis, repository harus **publik** supaya bisa memakai Pages.
2. Unggah seluruh isi folder ini sehingga `index.html` berada di akar (root) repository. Ikutkan file `.nojekyll`.
3. Buka **Settings → Pages**. Di **Build and deployment**, pilih *Deploy from a branch*, cabang `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu satu sampai dua menit. Alamatnya akan muncul di halaman yang sama, biasanya `https://<username>.github.io/<nama-repo>/`.

Catatan:

- GitHub Pages tidak ditujukan untuk usaha komersial seperti toko online atau layanan berbayar. Untuk latihan gratis bersama teman, aman.
- Progres setiap orang tersimpan di browser masing-masing (localStorage). Tidak ada data yang dikirim ke server. Ingatkan teman untuk mengunduh cadangan dari menu Laporan secara berkala.
- Di pratinjau Claude, tombol cetak dan unduh diblokir. Di GitHub Pages keduanya berfungsi.

## Menambah soal

1. Buat file baru di `js/bank/`, misalnya `js/bank/twk-nasionalisme.js`, berisi:

   ```js
   SKD_BANK.add([
   {
     id: "NAS-L001", tes: "TWK", sub: "nasionalisme", pool: "latihan", level: 2,
     stem: "Teks soal …",
     opsi: ["A", "B", "C", "D", "E"],
     kunci: 2,                                   // 0 = A … 4 = E
     bahas: "Pembahasan kenapa jawabannya benar.",
     salah: ["Kenapa A salah", "Kenapa B salah", "", "Kenapa D salah", "Kenapa E salah"]
   }
   ]);
   ```

   - `sub` harus salah satu id di `js/ketentuan.js` (misalnya `nasionalisme`, `silogisme`, `pelayanan_publik`).
   - `pool`: `latihan` untuk menu Latihan, `to1` sampai `to6` untuk paket tryout, `diag` untuk diagnostik. Soal tryout tidak pernah muncul di Latihan.
   - Soal **TKP** memakai `skor: [5 angka]` (setiap angka 1–5 tepat sekali) sebagai ganti `kunci`, dan `salah` berisi alasan skor untuk **semua** pilihan. Patokan skor ada di ringkasan materi TKP.
2. Tambahkan `<script src="js/bank/nama-file.js"></script>` di `index.html`, sebelum `js/app.js`.
3. Jalankan `node tests/cek-bank.js`. Soal yang formatnya salah tidak dimuat aplikasi dan dilaporkan di sini.

Jumlah soal per sub-materi di setiap paket tryout diatur di `komposisiTO` dalam `js/ketentuan.js`. Ini asumsi aplikasi, karena aturan resmi hanya menetapkan jumlah soal per tes (TWK 30, TIU 35, TKP 45).

## Mengubah aturan

Semua angka resmi (jumlah soal, waktu, nilai maksimum, ambang batas, jadwal, sumber) ada di `js/ketentuan.js`. Data acuan CPNS 2024 ada di `js/acuan.js`.

## Pemeriksaan

Perlu Node.js dan Python 3. Untuk uji di browser: `pip install playwright && playwright install chromium`.

```
node tests/cek-bank.js              # format bank soal tulisan tangan, sebaran kunci, isyarat panjang pilihan
node tests/panjang-opsi.js js/bank/twk-*.js   # soal yang kuncinya satu-satunya pilihan terpanjang
node tests/isyarat-tkp.js js/bank/tkp-*.js    # seberapa banyak skor TKP bisa ditebak dari panjang pilihan
node tests/isyarat-panjang.js       # TWK/TIU: peluang benar bila selalu memilih terpanjang/terpendek
node tests/isyarat-hedge.js         # penalaran induktif: peluang benar bila memilih kata "cenderung"
node tests/cek-mirip.js 0.6         # pasangan soal yang terlalu mirip
node tests/cek-deret.js             # 30.000 seed generator deret
python3 tests/verifikasi_deret.py   # pemeriksa deret independen (menolak soal ambigu)
python3 tests/verifikasi_numerik.py # berhitung, perbandingan kuantitatif, soal cerita
python3 tests/verifikasi_verbal.py  # silogisme (model himpunan/proposisi) dan analitis (semua urutan)
python3 tests/verifikasi_figural.py # serial, analogi gambar, matriks (aturan disimpulkan ulang dari gambar)
node tests/audit-tkp.js             # skor TKP dibanding rubrik di docs/rubrik-tkp.md
node tests/audit-pengecoh.js        # heuristik pengecoh yang tidak nyambung (TWK/TIU) dan pilihan TKP yang terlalu kasar
node tests/cek-materi-numerik.js    # setiap contoh di ringkasan materi numerik
python3 tests/uji-tampilan.py       # semua halaman di browser, desktop dan ponsel
python3 tests/uji-fitur.py          # cadangan, hapus data, target, waktu habis, jadwal ulasan, baca materi, laporkan soal, unduh/unggah laporan (termasuk file berbahaya)
python3 tests/uji-tryout.py         # enam tryout penuh dan diagnostik: jumlah soal, waktu, nilai, tanpa soal kembar antarpaket
```

Setelah menulis soal baru, jalankan `node tests/ratakan-kunci.js js/bank/nama-file.js` untuk meratakan posisi kunci (urutan pilihan diacak, alasan per pilihan ikut berpindah; pada TKP yang diratakan posisi pilihan berskor 5), lalu `node tests/cek-bank.js`. Variabel `OFFSET=0..4` menggeser sisa pembagian agar kunci dalam satu paket tidak menumpuk di huruf yang sama. Jangan jalankan ulang pada file soal yang sudah dipakai pengguna: jawaban tersimpan merujuk ke urutan pilihan. Pembahasan juga jangan menyebut huruf pilihan ("pilihan C"), karena hurufnya berubah saat diacak.

## Sumber dan data

- KepmenPANRB No. 674 Tahun 2026 dan PermenPANRB No. 18 Tahun 2026 (tautan ada di halaman Ketentuan).
- Acuan nilai dari pengumuman resmi hasil akhir CPNS Kemendikbudristek TA 2024. Aplikasi hanya memuat angka statistik dan nilai tanpa nama. Jangan mengunggah file lampiran asli ke repository, karena berisi data pribadi peserta.
- Soal ditulis atau dibuat untuk aplikasi ini dan tidak menyalin soal dari sumber lain.

## Lisensi

Belum ditentukan. Pilih sendiri sebelum repository dibagikan, misalnya MIT untuk kode dan CC BY-NC-SA 4.0 untuk isi soal dan materi, lalu tambahkan file `LICENSE`.
