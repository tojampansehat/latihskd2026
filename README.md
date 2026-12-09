# Latih SKD 2026

Aplikasi latihan SKD CPNS 2026 yang berjalan langsung di browser. Tidak perlu server, akun, atau kunci API. Kisi-kisi, waktu, penilaian, dan ambang batas mengikuti KepmenPANRB No. 674 Tahun 2026.

**Bukan situs resmi.** Aplikasi ini tidak terafiliasi dengan BKN, KemenPANRB, atau instansi mana pun. Informasi resmi hanya di <https://sscasn.bkn.go.id>.

## Fitur

- **Target dan ambang batas.** Sejak v1.8 pengguna cukup mengisi jenis kebutuhan dan satu angka target total (isian awal 400). Ambang batas (passing grade) jenis kebutuhannya selalu tampil di formulir dan Beranda sebagai syarat wajib. Target dibagi ke TWK, TIU, dan TKP mengikuti pola nilai pemenang CPNS 2024, dengan target TKP paling tinggi 200; kelebihannya dipindah ke TWK dan TIU. Profil lama (formasi acuan atau "ambang batas saja") tetap memakai target yang sudah tersimpan.
- **Rencana belajar setelah tryout.** Hasil tryout resmi terbaru memuat paling banyak tiga sub-materi untuk dikejar sampai tryout berikutnya, dengan tombol Materi, Latihan, dan Ulangi yang salah. Urutannya: tes yang masih di bawah ambang batas didahulukan (satu sub-materi terberat dari tiap tes itu), lalu selisih poin terhadap target per tes. Capaian ditulis bersama jumlah datanya (misalnya "benar 64% dari 22 jawaban terakhir"), digabung dari tryout dan latihan percobaan pertama; data di bawah 10 jawaban ditandai "data masih sedikit" dan bobotnya dikecilkan. Urutan yang sama dipakai di "Langkah berikutnya" di Beranda dan "Fokus minggu ini" di Laporan.
- **Tahapan persiapan (v1.11.1).** Beranda menampilkan empat tahap: petakan lewat diagnostik, latihan prioritas, tryout berkala, dan ulas kesalahan. Status tiap tahap dihitung dari riwayat sendiri, dan tahap yang sedang berjalan diberi tombol langsung. Tryout berikutnya dijadwalkan dari sisa hari dan sisa paket, lalu ikut muncul di "Langkah berikutnya" begitu waktunya tiba. Setelah dua tryout, muncul saran mengerjakan tryout dari luar aplikasi sebagai pembanding, karena nilai di sini belum dikalibrasi.
- **Latihan per sub-materi.** Pembahasan langsung setelah menjawab, termasuk alasan kenapa setiap pilihan lain salah.
- **Antrean ulasan.** Soal yang salah muncul lagi besok, lalu 3 dan 7 hari kemudian.
- **Tryout.** Enam paket, masing-masing 110 soal, 100 menit (130 menit untuk pelamar disabilitas sensorik netra; pilihan ini hanya muncul untuk jenis kebutuhan disabilitas), dinilai dengan aturan resmi. Sejak v1.7 layar ujiannya mengikuti CAT BKN: jawaban tersimpan lewat Simpan dan Lanjutkan, ada Lewatkan soal ini, kotak nomor merah/hijau, dan Selesai Ujian baru aktif setelah semua soal dijawab (mengacu pada panduan CAT BKN). Setiap paket hanya dinilai sekali: kesempatan pertama yang dipakai di laporan dan perkiraan peluang. Setelah itu pengguna membaca pembahasan dan mengulang soal yang salah. Akurasi per sub-materi juga hanya dihitung dari soal yang baru pertama kali dikerjakan. Waktu tetap berjalan walau halaman ditutup.
- **Diagnostik singkat.** 32 soal, 29 menit, untuk memetakan sub-materi yang perlu didahulukan.
- **Latihan kilat.** Kilat Deret dan Kilat Hitung: 10 soal, 50 detik per soal.
- **Ringkasan materi.** Cara cepat ditulis bersama batasnya, dan semua contoh angkanya diuji otomatis. Sejak v1.10, setiap sub-materi TIU punya dua contoh soal dan setiap aspek TKP punya satu contoh soal; deret angka mendapat contoh ketiga (tabel) di v1.11, jadi totalnya 27 contoh. Contohnya dikerjakan dulu, baru pembahasan, cara cepat, dan batasnya terbuka; jawabannya tidak dicatat ke progres. Contoh TIU angka dan gambar diambil dari generator dengan seed tetap di luar rentang latihan dan tryout, lalu dicocokkan isinya dengan 20.000 soal latihan pertama per sub-materi dan semua soal tryout, demo, diagnostik, dan latihan kilat supaya tidak ada yang kembar. Contoh penalaran induktif dan TKP ditulis baru dan diuji supaya tidak mirip soal di bank (`node tests/cek-contoh.js`).
- **Laporan progres.** Bisa dicetak atau disimpan sebagai PDF, disalin sebagai teks, diunduh sebagai file laporan `.json`, dan dicadangkan atau dipulihkan sebagai file `.json`. Cakupannya bisa dipilih: semua, satu tryout, satu sesi latihan, atau rentang tanggal.
- **Unggah laporan.** File laporan yang dikumpulkan dari waktu ke waktu (atau file cadangan) bisa diunggah sekaligus untuk mendapat ringkasan progres pribadi: simpulan, riwayat tryout dengan Peluang Lolos SKD dari tryout terakhir, dan perkembangan tiap sub-materi dari paruh awal ke paruh akhir jawaban. File dibaca di browser saja dan tidak mengubah data tersimpan. File dari dua profil berbeda ditolak, karena ringkasan ini untuk satu orang.
- **Peluang Lolos SKD.** Hasil tryout menampilkan nilai pasti dan peluang tiga lapis (ambang batas, zona SKB 2024, target formasi) yang dihitung dari kesalahan ukur jawabannya sendiri. Peluang ini perkiraan: tingkat kesulitan tryout belum dikalibrasi dengan nilai SKD sungguhan.
- **Penanda tipe baru 2026.** Soal penalaran induktif dan penalaran matriks diberi label "Tipe baru 2026"; soal perbandingan kuantitatif tiga data diberi label "Format 2026". Label muncul di latihan, tryout, pembahasan, dan hasil tryout.
- **Baca materi dan laporkan soal.** Di bawah setiap pembahasan ada tombol untuk membuka ringkasan materi tanpa meninggalkan latihan, dan tombol untuk menandai soal yang kuncinya diragukan. Daftar laporan bisa disalin dari menu Laporan lalu dikirim ke pengelola.

## Isi bank soal (versi 1.9, 7 Desember 2026)

Di v1.9, pilihan pengecoh di semua 450 soal TKP lama ditulis ulang, dan setiap aspek TKP mendapat 20 soal latihan baru (L31–L50), sehingga latihan TKP menjadi 50 soal per aspek. Pengecoh lama terlalu mudah dibuang: pilihan terburuk sering memuat kata negatif mencolok ("mengabaikan", "menolak"), dan pilihan terbaik sering memuat kata "positif" yang sama dari soal ke soal. Posisi dan skor setiap pilihan di soal tryout tidak berubah, hanya kalimatnya, jadi nilai TKP tryout yang sudah dikerjakan tetap berlaku.

Semua 21 sub-materi SKD 2026 sudah punya soal latihan dan ringkasan materi. Enam paket tryout lengkap (masing-masing 110 soal: TWK 30, TIU 35, TKP 45) memakai 660 soal yang berbeda satu sama lain. Soal tulisan tangan di tryout tidak pernah muncul di menu Latihan. Di v1.6, semua soal gambar (serial, analogi gambar, penalaran matriks; 9 per paket) dan soal perbandingan kuantitatif tiga data (1 per paket) diganti dengan versi berpengecoh seimbang, karena versi lama bisa ditebak dengan memilih pilihan yang paling mirip dengan pilihan lain (lihat kontrol mutu). Versi baru memakai ruang seed sendiri (soal gambar 3e9, tiga data 3e9), sehingga soal lama di riwayat tetap tampil persis seperti saat dikerjakan. Sejak v1.5, setiap paket 1–6 juga memuat format kisi-kisi 2026: satu soal matriks operasi antar-kolom, satu soal matriks dengan kotak kosong yang berpindah, dan satu soal perbandingan kuantitatif tiga data. Dibanding v1.5, sepuluh nomor per paket berubah (9 soal gambar dan 1 soal perbandingan kuantitatif); 100 nomor lain diuji sama persis. Riwayat lama tetap terbaca karena soal disimpan per seed, tetapi nilai paket yang dikerjakan sebelum dan sesudah v1.6 tidak sepenuhnya sebanding. Di paket 4–6, separuh soal deret, soal cerita, berhitung, perbandingan kuantitatif, dan analitis diambil dari ruang seed tipe tambahan (v1.2 dan v1.4). Soal gambar di semua paket diambil dari ruang seed v1.6, yang memuat tipe lama dan tipe tambahan. Isi paket 4–6 untuk berhitung, perbandingan kuantitatif, dan analitis berubah di v1.4; sub-materi lain sama dengan v1.3.

| Tes | Sub-materi | Latihan | Tryout (6 paket) |
|---|---|---|---|
| TWK | Nasionalisme, integritas, bela negara, empat konsensus, bahasa Indonesia | 30 soal tulisan tangan per sub-materi | 6 per paket per sub-materi (180 soal) |
| TIU | Penalaran induktif | 30 soal tulisan tangan | 4 per paket (24 soal) |
| TIU | Silogisme (22 bentuk), analitis (urutan/jadwal/tinggi badan dan duduk melingkar, masing-masing 3 jenis pertanyaan) | Dibuat otomatis, dicek dengan uji semua kemungkinan. Arti "kanan" pada duduk melingkar diturunkan ulang dari geometri oleh pemeriksa | 4 per paket masing-masing |
| TIU | Berhitung, deret angka, perbandingan kuantitatif, soal cerita | Dibuat otomatis, dicek ulang tanpa pembulatan. Deret: 14 pola termasuk deret huruf, bilangan prima, pangkat tiga, dan dua suku berikutnya, ditambah deret dalam tabel 3 × 3 sejak v1.11 (19 jenis rumus, per baris atau per kolom, x bisa di hasil atau di dalam rumus). Soal cerita: 14 pola termasuk menyusul, campuran, bunga tunggal, himpunan, skala. Berhitung: 9 pola termasuk operasi buatan (simbol) dan KPK/FPB. Perbandingan kuantitatif: 12 pola termasuk luas/keliling bangun datar, pecahan yang sangat dekat, dan tiga data (P, Q, R) dengan kemungkinan nilai sama atau bergantung pada x; soal tiga data diberi label **Format 2026** | 3–4 per paket masing-masing |
| TIU | Serial, analogi gambar, penalaran matriks | Gambar dibuat otomatis, aturannya disimpulkan ulang oleh pemeriksa. Unsur yang berubah: bentuk, arsiran, jumlah titik, arah panah, dan posisi benda kecil (termasuk gabungan dua aturan). Matriks juga memuat operasi antar-kolom (gabung, yang sama hilang, hanya yang sama, dikurangi) dan kotak kosong di posisi mana saja | 3 per paket masing-masing |
| TKP | Pelayanan publik, jejaring kerja, sosial budaya, adaptasi TIK, profesionalisme, anti radikalisme | 50 soal tulisan tangan per sub-materi | 7–8 per paket per sub-materi (270 soal) |

Total soal tulisan tangan: 954 (480 latihan, 474 tryout). Tipe soal otomatis yang ditambahkan di v1.2, v1.4, dan v1.5 memakai ruang seed terpisah, sehingga soal dan riwayat tryout lama tetap sama persis (diuji pada 122.400 seed lama: 0 berbeda). Di ruang seed baru, separuh soal memakai tipe tambahan dan separuh lagi tipe lama. Soal TIU buatan generator tidak habis untuk latihan; variasinya dibatasi jumlah pola, jadi untuk sub-materi itu ukurannya adalah jumlah pola, bukan jumlah angka.

Ada juga **diagnostik singkat** (32 soal, 29 menit) yang memetakan sub-materi yang perlu didahulukan. Soalnya diambil dari bank latihan yang belum dikerjakan.

### Kontrol mutu yang sudah dijalankan
- Kunci soal buatan generator diperiksa program terpisah yang membaca teks atau gambar yang tampil: 0 kesalahan dari sekitar 130.000 soal unik. Pemeriksa itu terbukti menangkap kunci yang sengaja dirusak.
- Cara menebak tanpa memahami soal diuji untuk setiap generator (`node tests/isyarat-pilihan.js`): pilihan paling mirip/paling beda (soal gambar), urutan paling tengah (tiga data), nilai tengah/paling rapat (angka), terpanjang/terpendek (kalimat). Semua generator yang dipakai sekarang memberi 13–28% (menebak acak 20%). Sebelum v1.6, soal gambar memberi 84–100% pada tebakan "paling mirip" dan soal tiga data memberi 77% pada tebakan "paling tengah" (dihitung dari soal berkunci A–D); versi itu tidak dipakai lagi kecuali untuk membaca riwayat lama.
- Posisi kunci A–E diratakan. Di paket 4–6, kunci TWK tersebar 6/6/6/6/6 (paket 4: 7/6/6/5/6) dan pilihan berskor 5 pada TKP tersebar 9/10/9/8/9. Panjang pilihan diuji dengan beberapa strategi menebak pada 384 soal tulisan tangan TWK/TIU: selalu memilih yang terpanjang benar 16%, yang terpendek 17%, membuang yang terpanjang dan terpendek lalu menebak 20% (menebak acak 20%). Pada penalaran induktif, selalu memilih pilihan berkata "cenderung/kemungkinan" benar 26%.
- TKP (570 soal, `node tests/isyarat-tkp-kata.js`): tiga cara menebak tanpa membaca situasi diuji. Rata-rata skor per soal (menebak acak 3,00): memilih pilihan dengan kata "positif" terbanyak (koordinasi, membantu, melaporkan, dan sejenisnya) 3,26, sebelum v1.9 3,70; memilih berdasarkan urutan panjang 2,7–3,35 per aspek (sebelum v1.9: 2,6–3,5). Pilihan berskor 1 yang memuat kata negatif mencolok turun dari 33% ke 9%. Aspek yang paling mudah ditebak dengan kata kunci adalah anti radikalisme (3,56).
- TKP, uji yang lebih keras: model kata sederhana yang dilatih dari skor soal-soal lain di bank ini, lalu hanya membaca teks pilihan (tanpa situasinya), masih memilih pilihan dengan rata-rata skor 4,2 (sebelum v1.9: 4,7). Artinya orang yang sudah hafal pola jawaban TKP gaya bank ini masih terbantu walau tidak membaca situasi. Sebagian memang bawaan TKP (sikap yang dinilai sama di banyak situasi), sebagian gaya satu penulis. Soal baru L31–L50 diuji dengan cara yang sama dan hasilnya setara soal lama (4,2), jadi soal baru tidak lebih mudah ditebak, tetapi juga belum lebih sulit.
- Fakta TWK dicek ulang pada 9 Desember 2026 untuk semua 330 soal: nomor dan isi pasal dicocokkan dengan UUD NRI 1945 dalam satu naskah (JDIH BKN), definisi Komponen Cadangan dan Komponen Pendukung dengan UU No. 23 Tahun 2019 (JDIH Setkab), dan aturan ejaan dengan EYD Edisi V (Badan Bahasa). Tidak ada kunci yang salah. Lima soal diperbaiki: dua karena kalimat soalnya kurang tepat (BEL-L12: definisi Komponen Pendukung yang bisa tertukar dengan Komponen Cadangan; BEL-T105: kalimatnya menyiratkan semua sumber daya Komponen Cadangan bersifat sukarela, padahal UU itu menyebut sifat sukarela untuk warga negara; soalnya kini menanyakan pengertian Komponen Cadangan), dan tiga karena pembahasannya kurang tepat (EMP-L01 istilah Empat Pilar, BEL-L26 rujukan pasal, INT-L21 definisi gratifikasi). Fakta lainnya (sejarah dan tanggal, UU No. 24 Tahun 2009, UU No. 3 Tahun 2002, UU Tipikor, UU No. 28 Tahun 1999, dan bentuk baku KBBI) dicek dari pengetahuan penulis tanpa membuka sumbernya satu per satu.
- Halaman ringkasan materi perbandingan kuantitatif gagal tampil setidaknya sejak v1.5 (juga jendela "Baca materi" dari pembahasan latihannya) karena satu koma yang hilang di data materinya. Diperbaiki di v1.10, dan kini setiap halaman materi dibuka otomatis di `tests/uji-fitur.py`, ditambah pemeriksaan struktur data materi di `tests/cek-contoh.js`.
- Deret angka dalam tabel (v1.11, 9 Desember 2026). Kisi-kisi resmi tidak merinci bentuk ini, tetapi soal tabel angka banyak beredar di latihan bimbel, jadi ditambahkan sebagai variasi deret angka: kira-kira sepertiga soal latihan deret angka baru dan satu dari empat soal deret angka di setiap paket TO 1–6 (soal deret terakhir di paket diganti; 109 soal lain di setiap paket tetap sama, riwayat tryout lama tidak berubah). Masalah utama soal jenis ini: dua baris lengkap tidak pernah cukup untuk memastikan rumus kalau semua rumus dibolehkan. Contoh yang beredar di media sosial (2, 3, 13 · 4, 1, 17 · 5, 2, x; maksudnya kuadrat dijumlah, x = 29) juga cocok dengan kiri − tengah + 14 (x = 17) dan kiri² × tengah + 1 (x = 51). Aturan di aplikasi ini: rumus "wajar" adalah rumus dengan paling banyak satu angka yang tidak ada di tabel (koefisien atau konstanta; pangkat 2 dan 3 tidak dihitung), dan soal hanya dipakai kalau semua rumus wajar yang cocok dengan baris dan kolom lengkap memberi x yang sama. Pemeriksa terpisah (`python3 tests/verifikasi_tabel.py`) menurunkan ulang rumus dari tabel yang tampil dengan tata bahasa rumus yang ditulis sendiri dan lebih luas (109 aturan, termasuk (a + k) × b dan pembagian): 0 masalah dari 19.897 soal unik, dan pemeriksa itu terbukti menangkap contoh media sosial tadi sebagai ambigu serta 500 kunci yang sengaja digeser. Tebakan tanpa memahami soal: nilai tengah 21%, paling rapat 20% (menebak acak 20%). Batasnya: definisi "wajar" adalah pilihan penulis; rumus dengan dua angka tambahan (misalnya 3 × kiri + tengah + 4) sengaja tidak dihitung.
- Pemeriksaan v1.10.1 (9 Desember 2026): seed yang berbeda ternyata bisa menghasilkan soal yang sama, jadi seed di luar rentang latihan belum menjamin contoh di ringkasan materi tidak kembar. Tiga contoh di v1.10 ternyata sama dengan soal latihan atau tryout (satu di antaranya muncul di diagnostik) dan sudah diganti; pemeriksaan isinya kini permanen di `tests/cek-contoh.js`. Pembahasan soal generator juga dirapikan tanpa mengubah soal dan kunci (26.115 soal dibandingkan dengan v1.9.1, 604 pembahasan berubah): tanda minus tidak lagi ditulis sebagai tanda hubung, spasi ganda dihapus, dan pembahasan perbandingan kuantitatif rentang kini menjelaskan bila urutan P dan Q di soal terbalik dari contoh umumnya. Ringkasan materi: kalimat sifat sukarela Komponen Cadangan diperjelas (untuk warga negara), ancaman hibrida ditambahkan, dan jebakan silogisme "dua premis berakhir adalah B" diberi contoh.
- Kemiripan antarsoal diperiksa (`tests/cek-mirip.js`); soal yang isinya sama dengan soal tryout sudah diganti.
- Skor TKP diaudit dengan aturan rubrik (`node tests/audit-tkp.js`, patokan di `docs/rubrik-tkp.md`): 0 soal perlu ditelaah ulang.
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
node tests/isyarat-tkp-kata.js      # TKP: tebakan dari kata "positif/negatif" dan panjang per aspek (gagal bila di atas 3,4)
node tests/isyarat-panjang.js       # TWK/TIU: peluang benar bila selalu memilih terpanjang/terpendek
node tests/isyarat-hedge.js         # penalaran induktif: peluang benar bila memilih kata "cenderung"
node tests/cek-mirip.js 0.6         # pasangan soal yang terlalu mirip
node tests/cek-deret.js             # 30.000 seed generator deret
python3 tests/verifikasi_deret.py   # pemeriksa deret independen (menolak soal ambigu)
python3 tests/verifikasi_tabel.py   # deret dalam tabel: rumus diturunkan ulang dari tabel, menolak tabel yang punya dua jawaban
python3 tests/verifikasi_numerik.py # berhitung, perbandingan kuantitatif, soal cerita
python3 tests/verifikasi_verbal.py  # silogisme (model himpunan/proposisi) dan analitis (semua urutan)
python3 tests/verifikasi_figural.py # serial, analogi gambar, matriks (aturan disimpulkan ulang dari gambar)
node tests/audit-tkp.js             # skor TKP dibanding rubrik di docs/rubrik-tkp.md
node tests/audit-pengecoh.js        # heuristik pengecoh yang tidak nyambung (TWK/TIU) dan pilihan TKP yang terlalu kasar
node tests/cek-materi-numerik.js    # setiap contoh di ringkasan materi numerik
node tests/cek-contoh.js            # contoh soal di ringkasan materi: kunci generator, format, kemiripan dengan bank, kembar dengan latihan/tryout, struktur data materi
node tests/isyarat-pilihan.js       # tebakan tanpa memahami soal pada soal generator (gagal bila di atas 30%)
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
