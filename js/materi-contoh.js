/* Contoh soal di halaman Ringkasan materi (v1.10).
   - Contoh dengan "gen" diambil dari generator aplikasi dengan seed tetap. Seed-nya sengaja jauh dari
     rentang yang dipakai latihan dan tryout, jadi contoh ini praktis tidak akan muncul lagi sebagai soal.
     "kunci" dicek oleh tests/cek-contoh.js: kalau generator berubah, uji gagal dan teks cara cepat harus ditinjau.
   - Contoh tanpa "gen" ditulis sendiri untuk aplikasi ini (penalaran induktif dan TKP).
   - Jawaban contoh tidak dicatat ke progres. */
window.MATERI_CONTOH = {
  penalaran_induktif: [
    { judul: "Kesimpulan yang paling didukung data",
      stem: "Data kunjungan perpustakaan daerah di sebuah kabupaten:\n• 2023: buka Senin–Jumat, rata-rata 120 pengunjung per hari.\n• 2024: buka Senin–Sabtu, rata-rata 125 pengunjung per hari.\n• 2025: buka Senin–Sabtu dan menambah layanan sore, rata-rata 180 pengunjung per hari.\n\nKesimpulan yang paling didukung data tersebut adalah …",
      opsi: ["Layanan sore adalah satu-satunya penyebab naiknya pengunjung.", "Kenaikan terbesar terjadi pada tahun layanan sore ditambahkan.", "Perpustakaan di kabupaten lain akan ramai bila membuka layanan sore.", "Buka pada hari Sabtu tidak menambah pengunjung sama sekali.", "Minat baca warga kabupaten itu naik 50% dari 2023 ke 2025."],
      kunci: 1,
      bahas: "Rata-rata pengunjung naik 5 orang per hari dari 2023 ke 2024, lalu naik 55 orang dari 2024 ke 2025, yaitu tahun layanan sore ditambahkan. Pilihan B hanya menyatakan apa yang terlihat di data, tanpa mengklaim sebab yang pasti.",
      salah: ["Kata \"satu-satunya\" melampaui data. Bisa saja ada sebab lain pada tahun yang sama.", "", "Data hanya dari satu kabupaten, jadi tidak bisa dipakai untuk meramal kabupaten lain.", "Bertentangan dengan data: rata-rata naik 5 orang per hari setelah buka Sabtu.", "Data mencatat jumlah kunjungan, bukan minat baca. Angka 50% memang cocok dengan 120 → 180, dan itulah jebakannya."],
      cepat: "Coret dulu pilihan yang memakai kata mutlak (satu-satunya, sama sekali) dan pilihan yang membahas hal di luar data (kabupaten lain, minat baca). Yang tersisa hanya B.",
      batas: "Kata mutlak tidak selalu salah. Di soal \"KECUALI\" atau \"yang TIDAK dapat disimpulkan\", pilihan seperti itu justru bisa menjadi jawabannya." },
    { judul: "Pernyataan yang paling melemahkan",
      stem: "Setelah sebuah desa mulai memakai pupuk organik pada musim tanam 2025, hasil panen padinya naik 20% dibanding tahun 2024. Kepala desa menyimpulkan bahwa pupuk organik itulah yang menaikkan hasil panen.\n\nPernyataan yang paling melemahkan kesimpulan tersebut adalah …",
      opsi: ["Pupuk organik itu dibuat sendiri oleh kelompok tani di desa itu.", "Desa tetangga tanpa pupuk organik hasil panennya tetap.", "Harga gabah pada 2025 lebih tinggi daripada 2024.", "Tahun 2024 dilanda kemarau, sedangkan 2025 hujannya cukup.", "Luas sawah yang ditanami pada kedua tahun itu sama."],
      kunci: 3,
      bahas: "Untuk melemahkan klaim sebab-akibat, cari penjelasan lain yang terjadi pada waktu yang sama. Kemarau pada 2024 membuat panen tahun itu rendah, jadi kenaikan pada 2025 bisa terjadi karena hujan yang cukup, bukan karena pupuknya.",
      salah: ["Asal pupuk tidak berhubungan dengan kesimpulan.", "Justru cenderung memperkuat: desa pembanding tanpa pupuk organik tidak naik.", "Harga gabah tidak memengaruhi jumlah panen.", "", "Justru menyingkirkan satu penjelasan lain (luas sawah bertambah), jadi cenderung memperkuat."],
      cepat: "Untuk soal \"melemahkan\", cari pilihan yang menawarkan sebab lain pada waktu dan tempat yang sama. Di sini sebab lainnya adalah cuaca di kedua tahun yang dibandingkan.",
      batas: "Penjelasan lain harus berlaku pada waktu dan tempat yang sama. Kejadian di desa lain atau di tahun lain tidak melemahkan kesimpulan." }
  ],

  silogisme: [
    { gen: 500000000, kunci: "B", judul: "Sebagian dan tidak ada",
      cepat: "Pola \"sebagian A adalah B\" ditambah \"tidak ada B yang C\" selalu menghasilkan \"sebagian A bukan C\". Kenali polanya, lalu cari pilihan yang subjeknya A (penerima beasiswa).",
      batas: "Perhatikan subjeknya. Pilihan C dan E sama-sama terlalu kuat: penerima beasiswa yang bukan donatur tetap bisa saja ikut pelatihan." },
    { judul: "Silogisme berantai dan kontraposisi",
      stem: "Premis 1: Jika jadwal vaksinasi diumumkan, maka warga datang ke posyandu.\nPremis 2: Jika warga datang ke posyandu, maka cakupan imunisasi meningkat.\n\nKesimpulan yang tepat adalah …",
      opsi: ["Jika jadwal vaksinasi tidak diumumkan, maka cakupan imunisasi tidak meningkat.", "Jika cakupan imunisasi meningkat, maka jadwal vaksinasi tidak diumumkan.", "Jika cakupan imunisasi tidak meningkat, maka jadwal vaksinasi tidak diumumkan.", "Cakupan imunisasi meningkat.", "Tidak dapat ditarik kesimpulan yang pasti."],
      kunci: 2,
      bahas: "Gabungkan kedua premis: jika jadwal vaksinasi diumumkan (p), maka cakupan imunisasi meningkat (r). Bentuk setaranya (kontraposisi): jika cakupan imunisasi tidak meningkat, maka jadwal vaksinasi tidak diumumkan.",
      salah: ["Ini menyangkal syarat (jika tidak p maka tidak r), dan itu tidak sah.", "Arahnya terbalik (jika r maka tidak p), dan itu tidak sah.", "", "Premis tidak menyebut jadwal benar-benar diumumkan, jadi r belum pasti terjadi.", "Ada kesimpulan pasti: jika p maka r, atau bentuk setaranya."],
      cepat: "Dari \"jika p maka q\" dan \"jika q maka r\", kesimpulannya \"jika p maka r\" atau bentuk setaranya \"jika tidak r maka tidak p\". Kalau bentuk pertama tidak ada di pilihan, cari bentuk kedua.",
      batas: "Pilihan B juga memakai kata \"tidak\", tetapi arahnya terbalik (jika r maka tidak p), dan itu tidak sah. Pilihan A juga keliru karena menyangkal syarat. Cocokkan p dan r-nya, jangan hanya bentuk kalimatnya." }
  ],

  analitis: [
    { gen: 1500000009, kunci: "C", judul: "Urutan tiba",
      cepat: "Mulai dari syarat yang paling mengikat: Cahya ketiga. Ani tidak boleh kedua atau keempat (tidak berurutan dengan Cahya), tidak bisa pertama (Bayu lebih awal), dan tidak bisa keenam (Dimas lebih akhir). Jadi Ani kelima dan Dimas keenam. Farah, Eka, dan Bayu mengisi posisi 1, 2, dan 4 dengan Farah sebelum Eka, sehingga Farah pasti di posisi 1 atau 2: Farah pasti tiba lebih awal daripada Cahya.",
      batas: "Untuk soal \"pasti benar\", jangan berhenti di satu susunan. Pilihan A (Eka keempat) benar di dua dari tiga susunan, tetapi tidak pasti." },
    { gen: 1500000000, kunci: "D", judul: "Duduk melingkar",
      cepat: "Tulis rantai ke arah kanan dari dua syarat \"tepat di sebelah kanan\": Laras → Irfan → Hana. Dengan enam kursi, orang yang berhadapan berjarak 3 kursi. Hitung 3 kursi ke kanan dari Hana: kursi itu tepat sebelum Laras. Itulah kursi Kevin, jadi Laras pasti tepat di sebelah kanan Kevin.",
      batas: "Kanan dihitung dari arah hadap orangnya. Untuk orang yang menghadap ke tengah, arah kanan pada gambar meja dari atas adalah berlawanan arah jarum jam. Konsistenlah memakai satu arah." },
    { judul: "Jujur–bohong",
      stem: "Pintu gudang kantor tidak terkunci semalam. Lima satpam, yaitu Arif, Bayu, Candra, Dimas, dan Edo, dimintai keterangan. Hanya satu di antara mereka yang lupa mengunci pintu gudang.\n\n• Arif: “Bukan saya yang lupa mengunci pintu gudang.”\n• Bayu: “Candra yang lupa mengunci pintu gudang.”\n• Candra: “Bayu berbohong.”\n• Dimas: “Bukan Edo yang lupa mengunci pintu gudang.”\n• Edo: “Yang lupa mengunci pintu gudang adalah Arif atau Bayu.”\n\nJika diketahui hanya satu orang yang berbohong, siapa yang lupa mengunci pintu gudang?",
      opsi: ["Arif", "Bayu", "Candra", "Dimas", "Edo"],
      kunci: 1,
      bahas: "Candra menyebut Bayu berbohong, jadi tepat satu di antara mereka berbohong. Karena hanya satu orang yang berbohong, Arif, Dimas, dan Edo pasti jujur. Arif jujur berarti bukan Arif. Edo jujur berarti pelakunya Arif atau Bayu, jadi Bayu. Cek: Dimas benar (bukan Edo), Candra benar, dan hanya Bayu yang salah karena menuduh Candra. Yang berbohong justru pelakunya sendiri.",
      salah: ["Jika Arif yang lupa, pernyataan Arif dan Bayu sama-sama salah: ada dua yang berbohong.", "", "Jika Candra yang lupa, pernyataan Candra dan Edo salah: ada dua yang berbohong.", "Jika Dimas yang lupa, pernyataan Bayu dan Edo salah: ada dua yang berbohong.", "Jika Edo yang lupa, pernyataan Bayu, Dimas, dan Edo salah: ada tiga yang berbohong."],
      cepat: "Cari dulu pasangan yang saling bertentangan: Candra berkata \"Bayu berbohong\". Tepat satu dari mereka salah, jadi tiga orang lainnya pasti jujur. Dari pernyataan Arif dan Edo saja jawabannya langsung terlihat: Bayu.",
      batas: "Jalan pintas ini butuh pasangan yang saling bertentangan. Kalau tidak ada, uji lima kemungkinan pelaku satu per satu dan hitung pernyataan yang salah." }
  ],

  // v1.17: contoh soal gambar dari ruang seed v6, satu per level
  serial: [
    { gen: 6500000034, kunci: "D", judul: "Dasar · Satu benda berjalan di bingkai",
      cepat: "Hanya kotak hitam yang bergerak: kiri atas → atas → kanan atas → kanan, yaitu satu posisi searah jarum jam setiap langkah. Satu langkah lagi dari kanan adalah kanan bawah: D. Panah dan bulatan putih tidak berubah, jadi semua pilihan sama di unsur itu.",
      batas: "Hitung dari gambar terakhir, bukan dari gambar pertama. Pilihan lain adalah kesalahan yang umum: belum dipindah, arah terbalik, atau dua langkah." },
    { gen: 6500000014, kunci: "B", judul: "Menengah · Dua unsur, arah berlawanan",
      cepat: "Lacak panah dulu: berputar 45° searah jarum jam setiap langkah, jadi berikutnya ke kiri atas (B dan C). Lalu kotak hitam: kanan → kiri atas → bawah → kanan atas, yaitu 3 posisi berlawanan arah jarum jam, jadi berikutnya di kiri (B dan E). Hanya B yang cocok dengan keduanya.",
      batas: "Satu unsur yang cocok baru menyisakan dua pilihan. Di soal Menengah, kunci baru tunggal setelah semua unsur yang berubah dicek." },
    { gen: 6500000023, kunci: "C", judul: "Sulit · Langkah yang bertambah",
      cepat: "Bulatan putih mudah: satu posisi searah jarum jam setiap langkah, jadi berikutnya di bawah (A dan C). Panahnya tidak berlangkah tetap: 45°, 90°, 135°, 180° searah jarum jam. Langkah berikutnya 225°, jadi dari bawah panah sampai di kanan atas: C.",
      batas: "Kalau langkahnya tidak tetap, tulis besar langkahnya satu per satu. Pilihan A memutar panah ke arah sebaliknya; menjawab dengan langkah terakhir (180° lagi) juga salah." }
  ],

  analogi_gambar: [
    { gen: 6500000002, kunci: "D", judul: "Dasar · Satu perubahan",
      cepat: "Dari gambar pertama ke kedua, hanya kotak hitam yang berubah: dari atas ke kanan atas, satu posisi searah jarum jam. Terapkan pada gambar ketiga: dari kiri bawah, satu posisi searah jarum jam adalah kiri. Jawabannya D.",
      batas: "Pilihan B menyalin posisi kotak dari gambar kedua, jebakan yang paling sering. Perubahan selalu diterapkan pada gambar ketiga." },
    { gen: 6500000006, kunci: "B", judul: "Menengah · Jumlah sisi dan isi",
      cepat: "Ada dua perubahan: jumlah sisi berkurang satu (segi lima menjadi persegi) dan isi berubah dari kosong menjadi penuh. Gambar ketiga segi enam kosong, jadi jawabannya segi lima penuh: B. Pilihan D hanya mengubah isi, C hanya mengubah bentuk.",
      batas: "Bentuk berubah lewat jumlah sisi, bukan disalin dari gambar kedua. Kalau gambar ketiga lingkaran, aturan jumlah sisi tidak bisa dipakai." },
    { gen: 6500000020, kunci: "A", judul: "Sulit · Cermin atau putar?",
      cepat: "Panah berbalik dari kanan ke kiri, dan kotak hitam pindah dari kanan atas ke kiri atas. Kalau diputar 180°, kotak itu seharusnya ke kiri bawah, jadi ini cermin kiri-kanan: kiri dan kanan bertukar, atas dan bawah tetap. Cerminkan gambar ketiga: panah ke kanan, kotak hitam di kanan bawah. Jawabannya A.",
      batas: "Panah mendatar tampak sama setelah diputar 180° maupun dicerminkan kiri-kanan. Pakai benda lain, misalnya kotak di pojok, untuk memastikan." },
    { gen: 7500000017, kunci: "B", judul: "Model ikon · Menengah · Posisi dan warna",
      cepat: "Kelompoknya makanan dan pakaian. Pakaian hitam di kanan atas gambar pertama pindah ke kiri atas dan menjadi putih, sedangkan makanan putih di kiri atas pindah ke kanan atas dan menjadi hitam. Jadi posisinya dicerminkan kiri–kanan, lalu warnanya dibalik. Pada gambar ketiga, kemeja putih (kanan atas) pindah ke kiri atas menjadi pakaian hitam, rok putih (kiri atas) pindah ke kanan atas menjadi pakaian hitam, celana pendek hitam (kanan bawah) pindah ke kiri bawah menjadi pakaian putih, dan es krim putih (kiri bawah) pindah ke kanan bawah menjadi makanan hitam. Jawabannya B.",
      batas: "Pilihan D sudah mencerminkan kelompoknya tetapi warnanya ditinggal di posisi lama, sedangkan A, C, dan E memakai perpindahan lain. Bendanya boleh berbeda; yang dicocokkan hanya kelompok dan warna di setiap posisi." },
    { gen: 7500000014, kunci: "D", judul: "Model ikon · Sulit · Kelompok ditukar",
      cepat: "Kelompoknya buah dan kendaraan. Gambar pertama berisi tiga buah dan satu kendaraan, sedangkan gambar kedua berisi tiga kendaraan dan satu buah. Perpindahan saja tidak bisa mengubah jumlah itu, jadi kelompoknya ditukar. Cocokkan posisinya: buah hitam di kiri bawah gambar pertama menjadi kendaraan hitam di kiri atas, dan kendaraan putih di kanan atas menjadi buah putih di kanan bawah. Jadi posisinya diputar 90° searah jarum jam, warnanya ikut berpindah, lalu kelompoknya ditukar. Pada gambar ketiga, helikopter hitam (kiri bawah) pindah ke kiri atas menjadi buah hitam, pisang hitam (kiri atas) pindah ke kanan atas menjadi kendaraan hitam, ceri hitam (kanan bawah) pindah ke kiri bawah menjadi kendaraan hitam, dan kapal putih (kanan atas) pindah ke kanan bawah menjadi buah putih. Jawabannya D.",
      batas: "Pilihan C sudah diputar dengan benar tetapi kelompoknya belum ditukar, sedangkan A memakai putaran 180°. Hitung jumlah setiap kelompok dulu: kalau jumlahnya berubah dari gambar pertama ke kedua, pasti ada kelompok yang ditukar. Kalau jumlahnya sama, kemungkinan itu tetap perlu dicek." }
  ],

  penalaran_matriks: [
    { gen: 6500000010, kunci: "E", judul: "Dasar · Setiap baris punya awal sendiri",
      cepat: "Bentuk dan isi sama di semua kotak, jadi yang dicari hanya arah panah. Di baris 1 panah berputar 90° berlawanan arah jarum jam dari kiri ke kanan (kanan → atas → kiri), begitu juga di baris 2 (kiri bawah → kanan bawah → kanan atas). Di baris 3: kanan bawah → kanan atas → kiri atas. Jawabannya E.",
      batas: "Setiap baris dimulai dari arah yang berbeda, jadi jangan menyalin kotak di atas tanda tanya. Yang sama di setiap baris adalah besar dan arah putarannya." },
    { gen: 6500000011, kunci: "C", judul: "Menengah · Tanda tanya di awal baris",
      cepat: "Bentuk: setiap baris dan kolom memuat persegi, segi lima, dan segi enam masing-masing sekali. Baris 1 sudah punya segi enam dan segi lima, jadi tanda tanya persegi (B atau C). Panah: di setiap baris berputar 90° berlawanan arah jarum jam dari kiri ke kanan. Kotak di kanan tanda tanya menunjuk ke bawah, jadi mundur satu langkah: 90° searah jarum jam dari bawah, yaitu kiri. Jawabannya C.",
      batas: "Kalau tanda tanya ada di awal baris, langkahnya dibalik: mundur satu langkah dari kotak di sebelahnya." },
    { gen: 6500000023, kunci: "C", judul: "Sulit · Dua arah baca",
      cepat: "Bentuk: baris 1 sudah punya segi lima dan segi enam, jadi tanda tanya persegi (C atau E). Panah: setiap kolom berputar 90° searah jarum jam dari atas ke bawah, dan awal tiap kolom bergeser 45°. Di kolom 1, dua kotak yang ada menunjuk kiri atas lalu kanan atas, jadi kotak di atasnya satu langkah sebelum kiri atas: kiri bawah. Jawabannya C.",
      batas: "Saat dua aturan memakai arah baca berbeda (baris untuk bentuk, kolom untuk panah), kerjakan per unsur dan tulis arahnya supaya tidak tercampur." }
  ],

  berhitung: [
    { gen: 1500000044, kunci: "E", judul: "Mencoret lewat angka satuan",
      cepat: "Angka satuan: √144 = 12 (satuan 2), 5³ = 125 (satuan 5), 8² = 64 (satuan 4). 2 + 5 − 4 = 3, dan hanya 73 yang bersatuan 3.",
      batas: "Hanya untuk penjumlahan, pengurangan, dan perkalian bilangan bulat. Kalau ada dua pilihan bersatuan sama, tetap hitung sampai selesai." },
    { gen: 1500000012, kunci: "C", judul: "Persen sebagai pecahan",
      cepat: "45% = 9/20, jadi 160 ÷ 20 × 9 = 72. Lalu 1/5 × 40 = 8. Totalnya 80. Perkiraan juga membantu: 45% dari 160 ada di antara 40% (64) dan 50% (80), jadi hasil akhirnya di antara 72 dan 88. Hanya 80 yang masuk rentang itu.",
      batas: "Angka satuan tidak membantu di sini karena ada persen dan pecahan (pembagian), dan dua pilihan (80 dan 70) sama-sama bersatuan 0." }
  ],

  perbandingan_kuantitatif: [
    { gen: 1500000016, kunci: "A", judul: "Pecahan yang sangat dekat",
      cepat: "Lihat kekurangannya dari 1: 15/23 kurang 8/23, dan 13/21 kurang 8/21. Kedua kekurangan berpembilang sama (8), dan pecahan berpembilang sama makin kecil kalau penyebutnya makin besar, jadi 8/23 < 8/21. Artinya P lebih dekat ke 1, sehingga P > Q.",
      batas: "Cara \"kekurangan dari 1\" hanya cepat kalau kekurangannya mudah dibandingkan. Kalau tidak, pakai kali silang seperti di pembahasan: 15 × 21 = 315 dan 13 × 23 = 299." },
    { gen: 3500000000, kunci: "D", judul: "Tiga data dengan x (format 2026)",
      cepat: "Bandingkan lewat selisih. P − R = x, selalu positif, jadi R < P. Q − P = x² − 3x + 3: untuk x = 5 hasilnya 13 dan untuk x = 6 hasilnya 21, keduanya positif, jadi P < Q. Urutannya R < P < Q.",
      batas: "Selisih hanya praktis kalau bentuknya sederhana. Kalau tidak, hitung P, Q, dan R untuk setiap nilai x seperti di pembahasan." }
  ],

  soal_cerita: [
    { gen: 500000291, kunci: "A", judul: "Diskon bertingkat",
      cepat: "Kalikan sisa persentasenya: sisa 60% lalu sisa 75%, dan 60% × 75% = 45%. Jadi harganya 45% × Rp640.000 = Rp288.000. Pilihan Rp224.000 adalah jebakan untuk yang menjumlahkan diskonnya menjadi 65%.",
      batas: "Mengalikan sisa persentase hanya cepat kalau hasil kalinya mudah, seperti 60% × 75%. Kalau tidak, hitung bertahap seperti di pembahasan." },
    { gen: 1500000099, kunci: "D", judul: "Menyusul",
      cepat: "Ubah menjadi soal mengejar jarak. Saat Fajar berangkat (09.00), Kartika sudah 60 km di depan. Fajar mendekat 90 − 60 = 30 km setiap jam, jadi butuh 60 ÷ 30 = 2 jam. 09.00 + 2 jam = 11.00. Pilihan 10.00 adalah jebakan untuk yang menghitung 2 jam dari keberangkatan Kartika.",
      batas: "Selisih kecepatan hanya untuk dua kendaraan yang searah. Kalau berlawanan arah (berpapasan), kecepatannya dijumlahkan." },
    { judul: "Kombinasi dengan syarat",
      stem: "Dari 6 pegawai pria dan 4 pegawai wanita akan dibentuk tim monitoring beranggotakan 3 orang, terdiri atas 2 pria dan 1 wanita. Semua anggota tim memiliki tugas yang sama. Banyak cara membentuk tim tersebut adalah …",
      opsi: ["19 cara", "24 cara", "36 cara", "60 cara", "120 cara"],
      kunci: 3,
      bahas: "Pilih 2 pria dari 6: 6 × 5 ÷ 2 = 15 cara. Pilih 1 wanita dari 4: 4 cara. Kedua pilihan terjadi bersamaan (2 pria dan 1 wanita), jadi dikalikan: 15 × 4 = 60 cara.",
      salah: ["Menjumlahkan 15 + 4. Pilihan pria dan wanita terjadi bersamaan, jadi dikalikan.", "Hanya memilih 1 pria: 6 × 4.", "Tertukar menjadi 1 pria dan 2 wanita: 6 × (4 × 3 ÷ 2) = 36.", "", "Itu memilih 3 orang dari 10 tanpa memperhatikan syarat 2 pria dan 1 wanita: 10 × 9 × 8 ÷ 6 = 120."],
      cepat: "Pecah menjadi dua pilihan kecil, pria dulu lalu wanita. Kata \"dan\" berarti hasilnya dikalikan: 15 × 4 = 60.",
      batas: "Aturan kali hanya untuk pilihan yang terjadi bersamaan. Kalau soalnya \"tim berisi 3 pria atau 3 wanita\", hitung masing-masing lalu jumlahkan." }
  ],

  deret_angka: [
    { gen: 500000005, kunci: "E", judul: "Deret berselang",
      cepat: "Angkanya naik-turun antara kecil dan besar, jadi pisahkan suku ganjil (7, 10, 13, 16) dan suku genap (58, 62, 66). Yang ditanya suku ke-8, yaitu suku genap: 66 + 4 = 70.",
      batas: "Hitung dulu posisi suku yang ditanya. Melanjutkan deret yang salah adalah kesalahan paling umum di soal berselang." },
    { gen: 500000030, kunci: "B", judul: "Selisih yang berlipat",
      cepat: "Selisihnya 2, 4, 8, 16, 32: selalu dikali 2. Selisih berikutnya 64, jadi 84 + 64 = 148.",
      batas: "Pilihan 116 (84 + 32) adalah jebakan untuk yang menganggap selisih terakhir berulang. Selalu cek pola selisihnya sampai suku terakhir." },
    { gen: 3400000198, kunci: "E", judul: "Deret dalam tabel",
      cepat: "Cari rumus dari baris 1, lalu langsung uji di baris 2. Baris 1 (7, 7, 56) cocok dengan banyak rumus: 7 × 7 + 7, (7 + 7) × 4, 7 + 7², (7 + 1) × 7, dan 7² + 7. Baris 2 (7, 2, 51) hanya menyisakan satu: 7² + 2 = 51. Jadi x = 11² + 13 = 121 + 13 = 134. Empat pilihan lain adalah hasil rumus yang hanya cocok di baris 1.",
      batas: "Kalau rumusnya tidak ketemu per baris, coba per kolom. Kalau setelah dicek di dua baris masih ada dua rumus yang cocok, pilih yang paling sederhana (tanpa angka tambahan), karena itu yang biasanya dimaksud pembuat soal. Soal tabel di aplikasi ini dipilih supaya hanya ada satu jawaban." }
  ],

  pelayanan_publik: [
    { judul: "Pemohon yang tidak bisa hadir",
      stem: "Seorang warga datang mengurus dokumen untuk ibunya yang sedang sakit di rumah, padahal layanan itu mensyaratkan pemohon hadir sendiri atau memberi surat kuasa. Ia belum membawa surat kuasa. Sikap Anda …",
      opsi: ["menjelaskan syarat surat kuasa dan semua dokumen yang perlu dibawa nanti", "memproses berkasnya tanpa surat kuasa karena alasannya masuk akal", "menjelaskan syarat surat kuasa dan menawarkan layanan jemput bola", "memintanya kembali bersama ibunya setelah ibunya sehat", "menolak berkasnya karena aturan mewajibkan pemohon datang sendiri"],
      skor: [4, 1, 5, 3, 2],
      bahas: "Aturan surat kuasa melindungi pemilik dokumen, jadi tidak boleh dilewati. Layanan terbaik tetap mengikuti aturan sambil memberi jalan keluar yang paling memudahkan warga.",
      salah: ["Sesuai aturan dan jelas, tetapi belum memudahkan.", "Melanggar prosedur yang melindungi pemilik dokumen.", "Memberi jalan keluar sesuai aturan dan memudahkan pemohon yang sakit.", "Sesuai aturan, tetapi layanan tertunda tanpa kepastian.", "Kaku dan tidak memberi tahu pilihan surat kuasa."],
      cepat: "Urutkan dari dua sisi: apakah aturan dipatuhi, dan seberapa besar warga dibantu. Melanggar aturan demi membantu tetap bernilai paling rendah.",
      batas: "Layanan jemput bola hanya bernilai tinggi kalau memang tersedia di instansi itu. Menjanjikan layanan yang tidak ada justru menyesatkan warga." }
  ],

  jejaring_kerja: [
    { judul: "Tawaran bantuan relawan",
      stem: "Sebuah komunitas relawan menawarkan tenaga untuk membantu kegiatan vaksinasi massal yang diadakan kantor Anda. Mereka belum pernah bekerja sama dengan instansi pemerintah. Sikap Anda …",
      opsi: ["meminta mereka mengirim surat resmi lebih dulu sebelum dipertimbangkan", "menerima bantuan mereka lalu menyerahkan semua tugas kepada mereka", "menyambut tawaran itu, memberi pembekalan, dan membagi tugas yang jelas", "menerima bantuan mereka dan meminta mereka mengikuti arahan petugas di lapangan", "menolak karena mereka belum pernah bekerja sama dengan pemerintah"],
      skor: [3, 1, 5, 4, 2],
      bahas: "Jejaring dengan masyarakat memperkuat layanan, asalkan tertata. Sikap terbaik menerima bantuan sambil memastikan relawan siap dan tugasnya jelas.",
      salah: ["Hati-hati, tetapi bantuan yang dibutuhkan tertunda.", "Berisiko bagi layanan karena relawan belum dibekali.", "Membangun kerja sama yang tertata dan aman bagi layanan.", "Kerja sama terbangun, tetapi tanpa persiapan.", "Menutup peluang jejaring tanpa alasan kuat."],
      cepat: "Untuk jejaring kerja, skor tertinggi biasanya membuka kerja sama sekaligus menatanya dengan baik, bukan sekadar menerima atau menolak.",
      batas: "Menerima kerja sama tetap harus dalam batas wewenang. Tugas yang memerlukan keahlian khusus, seperti menyuntik, tetap hanya untuk petugas yang berwenang." }
  ],

  sosial_budaya: [
    { judul: "Acara makan siang di bulan puasa",
      stem: "Panitia kantor berencana mengadakan acara makan siang bersama pada bulan puasa, karena hanya hari itu jadwal pimpinan kosong. Sebagian besar pegawai berpuasa. Sikap Anda sebagai anggota panitia …",
      opsi: ["menyarankan rekan yang berpuasa tidak perlu ikut acara itu", "mengusulkan buka puasa bersama atau acara tanpa makan siang", "tetap mengadakan acara dan mencatat siapa saja yang tidak hadir", "mengusulkan agar acaranya tetap bisa diikuti rekan yang berpuasa tanpa harus makan", "mengikuti rencana panitia dan memaklumi rekan yang tidak hadir"],
      skor: [2, 5, 1, 4, 3],
      bahas: "Kegiatan kantor sebaiknya bisa diikuti semua pegawai. Menyesuaikan bentuk acara menghormati ibadah rekan tanpa mengorbankan tujuan acara.",
      salah: ["Meminggirkan rekan karena ibadahnya.", "Semua pegawai bisa ikut tanpa mengorbankan ibadahnya.", "Menekan rekan yang sedang beribadah.", "Peduli, tetapi rekan yang berpuasa tetap kurang nyaman.", "Pasif terhadap rencana yang meminggirkan banyak rekan."],
      cepat: "Untuk sosial budaya, skor tertinggi biasanya mengubah rencana agar semua orang bisa terlibat, bukan meminta sebagian orang menyesuaikan diri atau mundur.",
      batas: "Penyesuaian tetap harus wajar. Kalau acaranya wajib dan waktunya tidak bisa diubah, mencari bentuk acara lain lebih tepat daripada membatalkannya." }
  ],

  adaptasi_tik: [
    { judul: "Aplikasi tidak resmi di komputer kantor",
      stem: "Seorang rekan meminta Anda memasang aplikasi tambahan yang tidak resmi di komputer kantor agar bisa mengunduh video materi pelatihan dari sebuah situs. Sikap Anda …",
      opsi: ["memasangnya setelah memastikan aplikasi itu banyak dipakai orang", "memasangnya lalu membagikan aplikasi itu ke rekan lain", "menolak dan meminta berkas videonya langsung dari penyelenggara", "menolak dan menyarankannya bertanya ke bagian TI tentang cara yang aman", "memasangnya di komputer rekan itu, bukan di komputer Anda sendiri"],
      skor: [3, 1, 5, 4, 2],
      bahas: "Aplikasi tidak resmi bisa membawa risiko keamanan bagi jaringan kantor. Sikap terbaik menolak memasangnya sambil tetap membantu rekan mendapatkan materinya lewat jalur resmi.",
      salah: ["Populer tidak berarti aman atau diizinkan.", "Menyebarkan risiko keamanan ke banyak perangkat.", "Aman dan tetap membantu rekan mendapat materinya.", "Aman, tetapi rekan belum terbantu.", "Tetap memasang aplikasi tidak resmi di perangkat kantor."],
      cepat: "Untuk adaptasi teknologi, skor tertinggi biasanya aman sekaligus tetap menyelesaikan kebutuhan, bukan sekadar menolak.",
      batas: "Menolak saja tidak cukup untuk skor 5 kalau masih ada cara resmi untuk membantu. Sebaliknya, cara yang praktis tetapi tidak aman selalu bernilai rendah." }
  ],

  profesionalisme: [
    { judul: "Kesalahan di laporan yang sudah terkirim",
      stem: "Anda baru sadar bahwa laporan bulanan yang Anda kirim selama tiga bulan terakhir memakai rumus yang salah, walaupun selisih angkanya kecil. Sikap Anda …",
      opsi: ["melapor ke atasan dan memperbaiki ketiga laporan yang sudah terkirim itu", "membiarkannya sampai ada orang lain yang menyadari kesalahan itu", "menyesuaikan angka laporan berikutnya agar totalnya tampak benar", "melapor ke atasan, memperbaiki laporan, dan menambah langkah pengecekan", "memperbaiki rumus untuk laporan bulan-bulan berikutnya saja"],
      skor: [4, 2, 1, 5, 3],
      bahas: "Kesalahan sendiri, sekecil apa pun, harus diakui dan diperbaiki secara terbuka. Sikap terbaik juga mencegah kesalahan yang sama terulang.",
      salah: ["Jujur dan tuntas, tetapi pencegahannya belum ada.", "Tidak bertanggung jawab atas kesalahan sendiri.", "Menutupi kesalahan dengan manipulasi data.", "Jujur, tuntas, dan mencegah kesalahan terulang.", "Kesalahan di laporan lama dibiarkan."],
      cepat: "Di profesionalisme, cari pilihan yang terbuka, tuntas, dan mencegah masalah terulang. Pilihan yang diam-diam atau menutupi biasanya bernilai paling rendah.",
      batas: "Terbuka bukan berarti melaporkan setiap salah ketik kecil yang belum dikirim ke siapa pun. Kesalahan yang sudah sampai ke orang lain wajib diperbaiki secara terbuka." }
  ],

  anti_radikalisme: [
    { judul: "Ajakan menolak kepala desa",
      stem: "Di grup warga, seseorang membagikan ajakan menolak kepala desa yang baru terpilih karena agamanya berbeda dengan mayoritas warga. Sikap Anda …",
      opsi: ["diam saja dan tidak menanggapi ajakan itu di grup", "mendukung ajakan itu karena suara mayoritas warga harus dihormati", "mengingatkan bahwa pemilihannya sah dan meminta admin menghapus ajakan itu", "mengingatkan di grup bahwa kepala desa itu terpilih secara sah lewat pemilihan", "meneruskan ajakan itu ke grup lain untuk didiskusikan"],
      skor: [3, 1, 5, 4, 2],
      bahas: "Setiap warga negara punya hak yang sama untuk dipilih tanpa memandang agama. Ajakan menolak pemimpin yang sah karena agamanya adalah intoleransi: perlu diluruskan dan dihentikan penyebarannya.",
      salah: ["Tidak ikut menyebarkan, tetapi pasif.", "Mendukung diskriminasi dan menolak hasil pemilihan yang sah.", "Meluruskan dan menghentikan penyebaran lewat pengelola grup.", "Meluruskan, tetapi ajakannya masih bisa terus beredar.", "Ikut menyebarkan ajakan diskriminatif."],
      cepat: "Untuk anti radikalisme, skor tertinggi biasanya meluruskan secara santun dan mencegah penyebaran. Diam bernilai sedang, ikut menyebarkan bernilai paling rendah.",
      batas: "Jangan melabeli radikal secara berlebihan. Kritik yang damai terhadap kinerja kepala desa bukan intoleransi." }
  ]
};
