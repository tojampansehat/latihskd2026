/* TIU – Penalaran induktif (materi baru SKD 2026). Pool: latihan.
   Ditulis sendiri, tidak disalin dari sumber lain. */
SKD_BANK.add([
{
  id: "IND-L001", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Selama tiga bulan pengamatan di sebuah kantor pelayanan, hari Senin selalu menjadi hari dengan pengunjung terbanyak, sedangkan hari Jumat selalu menjadi hari dengan pengunjung paling sedikit. Pola ini muncul di setiap minggu yang diamati.\n\nKesimpulan yang paling didukung oleh pengamatan tersebut adalah …",
  opsi: [
    "Di kantor itu, Senin cenderung menjadi hari paling ramai.",
    "Kantor pelayanan di kota lain juga paling ramai pada hari Senin.",
    "Pengunjung datang pada hari Senin karena kantor tutup lebih awal pada hari Jumat.",
    "Pengunjung kantor itu cenderung datang hari Senin karena antreannya lebih pendek.",
    "Pada bulan berikutnya, hari Senin pasti menjadi hari paling ramai."
  ],
  kunci: 0,
  bahas: "Data hanya berasal dari satu kantor selama tiga bulan. Kesimpulan yang aman adalah kecenderungan di kantor itu sendiri.",
  salah: ["",
    "Melampaui data: yang diamati hanya satu kantor, kantor di kota lain tidak diamati.",
    "Menyebut sebab (jam tutup) yang sama sekali tidak ada di data.",
    "Kata \"cenderung\" tidak menyelamatkan pilihan ini: alasan antrean lebih pendek tidak ada di data, dan justru Senin hari paling ramai.",
    "Penalaran induktif menghasilkan kemungkinan, bukan kepastian. Kata \"pasti\" berlebihan."]
},
{
  id: "IND-L002", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Seorang peneliti mencatat bahwa siswa yang rutin sarapan memiliki nilai rata-rata ujian lebih tinggi daripada siswa yang jarang sarapan. Ia menyimpulkan bahwa sarapan meningkatkan prestasi belajar.\n\nInformasi mana yang paling MELEMAHKAN kesimpulan tersebut?",
  opsi: [
    "Menu sarapan para siswa sangat beragam.",
    "Sebagian siswa yang jarang sarapan mengaku lebih suka makan siang.",
    "Siswa yang rutin sarapan umumnya juga tidur cukup dan didampingi belajar di rumah.",
    "Nilai ujian semua siswa diukur dengan soal yang sama dan diperiksa oleh guru yang sama.",
    "Penelitian serupa di beberapa sekolah lain juga menemukan siswa yang sarapan bernilai lebih tinggi."
  ],
  kunci: 2,
  bahas: "Kalau siswa yang rutin sarapan juga berbeda dalam hal lain (tidur, pendampingan belajar), nilai yang lebih tinggi bisa disebabkan faktor-faktor itu, bukan sarapannya. Ini penjelasan lain yang melemahkan klaim sebab-akibat.",
  salah: [
    "Ragam menu tidak menyentuh hubungan sarapan dan nilai.",
    "Kesukaan makan siang tidak berkaitan dengan klaim.",
    "",
    "Justru membuat perbandingan nilai lebih adil, jadi tidak melemahkan.",
    "Justru memperkuat, karena hasilnya berulang di tempat lain."]
},
{
  id: "IND-L003", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Kota P, Q, dan R sama-sama membangun jalur sepeda yang terpisah dari jalan mobil. Ketiganya mencatat kenaikan jumlah pesepeda pada tahun berikutnya. Kota S, T, dan U tidak membangun jalur terpisah, dan jumlah pesepedanya relatif tetap.\n\nPola umum yang paling tepat dari informasi tersebut adalah …",
  opsi: [
    "Kota yang membangun jalur sepeda terpisah cenderung mengalami penurunan jumlah mobil.",
    "Kota yang tidak membangun jalur sepeda terpisah sama sekali tidak memiliki pesepeda.",
    "Jumlah pesepeda di sebuah kota hanya dipengaruhi oleh ada atau tidaknya jalur sepeda.",
    "Kota P, Q, dan R adalah kota dengan pesepeda terbanyak di Indonesia.",
    "Jalur sepeda terpisah cenderung diikuti kenaikan pesepeda."
  ],
  kunci: 4,
  bahas: "Di semua kota yang membangun jalur terpisah, pesepeda bertambah. Di kota yang tidak membangun, jumlahnya tetap. Pola yang didukung adalah kecenderungan, tanpa klaim berlebihan.",
  salah: [
    "Data tidak membahas jumlah mobil sama sekali, walaupun kalimatnya memakai kata \"cenderung\".",
    "Bertentangan dengan data: jumlah pesepeda di S, T, U \"relatif tetap\", bukan nol.",
    "Kata \"hanya\" berlebihan. Data tidak menutup kemungkinan faktor lain.",
    "Tidak ada perbandingan dengan kota lain di Indonesia.",
    ""]
},
{
  id: "IND-L004", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Jumlah pengguna layanan daring sebuah dinas (dalam ribu orang):\n2021: 12   •   2022: 18   •   2023: 27   •   2024: 40   •   2025: 61\n\nPernyataan yang paling sesuai dengan pola data tersebut adalah …",
  opsi: [
    "Kenaikan jumlah pengguna setiap tahun selalu sama besarnya.",
    "Naik sekitar 1,5 kali lipat per tahun.",
    "Jumlah pengguna akan mulai menurun pada 2026.",
    "Kenaikan terbesar terjadi pada tahun 2022.",
    "Jumlah pengguna pada 2025 kurang dari tiga kali jumlah pengguna pada 2021."
  ],
  kunci: 1,
  bahas: "Bandingkan setiap tahun dengan tahun sebelumnya: 18/12 = 1,5; 27/18 = 1,5; 40/27 ≈ 1,48; 61/40 ≈ 1,53. Polanya kenaikan sekitar 1,5 kali per tahun.",
  salah: [
    "Kenaikannya +6, +9, +13, +21, jadi tidak sama besar.",
    "",
    "Tidak ada data yang menunjukkan penurunan.",
    "Kenaikan 2022 justru yang terkecil (+6). Yang terbesar 2025 (+21).",
    "Tiga kali jumlah 2021 = 36. Jumlah 2025 (61) lebih dari itu, jadi pernyataan ini salah."]
},
{
  id: "IND-L005", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Sebuah perpustakaan daerah yang biasanya tutup pukul 16.00 memperpanjang jam buka hingga pukul 20.00. Dalam tiga bulan, jumlah kunjungan naik 30%. Kepala perpustakaan menyimpulkan bahwa kenaikan itu terjadi karena jam buka yang lebih panjang.\n\nPernyataan yang paling MEMPERKUAT kesimpulan tersebut adalah …",
  opsi: [
    "Pada periode yang sama, perpustakaan juga menambah banyak koleksi buku baru yang diminati pelajar.",
    "Perpustakaan itu memiliki ruang baca khusus anak.",
    "Kunjungan ke perpustakaan di daerah lain juga naik pada periode yang sama.",
    "Hampir semua tambahan kunjungan terjadi pukul 16.00–20.00, jam yang dulu tutup.",
    "Sebagian pengunjung mengeluhkan kurangnya tempat parkir."
  ],
  kunci: 3,
  bahas: "Kalau tambahan kunjungan hampir semuanya terjadi pada jam yang baru dibuka, hubungan antara perpanjangan jam dan kenaikan kunjungan menjadi sangat kuat.",
  salah: [
    "Malah melemahkan: ada penyebab lain (koleksi baru) yang bisa menjelaskan kenaikan.",
    "Tidak berkaitan dengan perubahan jam buka.",
    "Malah melemahkan: kenaikan bisa jadi tren umum, bukan karena jam buka.",
    "",
    "Tidak berkaitan dengan penyebab kenaikan kunjungan."]
},
{
  id: "IND-L006", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Hasil survei kepuasan di empat puskesmas:\n• Puskesmas 1 (memakai antrean daring): 82%\n• Puskesmas 2 (memakai antrean daring): 85%\n• Puskesmas 3 (tanpa antrean daring): 64%\n• Puskesmas 4 (tanpa antrean daring): 70%\n\nKesimpulan yang paling didukung oleh data tersebut adalah …",
  opsi: [
    "Antrean daring adalah satu-satunya penyebab kepuasan warga.",
    "Warga di keempat puskesmas lebih menyukai antrean daring daripada antrean biasa.",
    "Di puskesmas yang disurvei, kepuasan warga cenderung lebih tinggi bila memakai antrean daring.",
    "Puskesmas yang memakai antrean daring cenderung memiliki dokter yang lebih banyak.",
    "Jika antrean daring diterapkan di semua puskesmas, kepuasan warga pasti naik di atas 80%."
  ],
  kunci: 2,
  bahas: "Dua puskesmas dengan antrean daring sama-sama punya kepuasan lebih tinggi daripada dua puskesmas tanpa antrean daring. Kesimpulan yang tepat dibatasi pada puskesmas yang disurvei dan dirumuskan sebagai kecenderungan.",
  salah: [
    "\"Satu-satunya penyebab\" tidak bisa disimpulkan dari empat data.",
    "Survei mengukur kepuasan, bukan pilihan warga antara dua jenis antrean.",
    "",
    "Jumlah dokter tidak ada di data. Kata \"cenderung\" tidak membuatnya didukung.",
    "\"Pasti\" dan angka 80% adalah ramalan yang tidak didukung data."]
},
{
  id: "IND-L007", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Pelatihan di Desa A, B, dan C diikuti banyak peserta. Ketiganya diadakan setelah musim panen dan diumumkan lewat pengajian serta arisan warga. Pelatihan di Desa D dan E sepi peserta. Keduanya diadakan saat musim tanam dan hanya diumumkan lewat surat ke kantor desa.\n\nAgar pelatihan di Desa F ramai peserta, langkah yang paling sesuai dengan pola tersebut adalah …",
  opsi: [
    "Mengadakan pelatihan setelah musim panen dan mengumumkannya lewat kegiatan warga.",
    "Mengadakan pelatihan saat musim tanam agar materinya bisa langsung dipraktikkan di sawah.",
    "Mengirim surat resmi ke kantor desa jauh-jauh hari.",
    "Memperpendek durasi pelatihan menjadi setengah hari.",
    "Memberikan uang transportasi kepada setiap peserta."
  ],
  kunci: 0,
  bahas: "Pelatihan yang ramai punya dua ciri yang sama: waktunya setelah panen dan diumumkan lewat kegiatan warga. Langkah yang mengikuti pola itu adalah menerapkan kedua ciri tersebut.",
  salah: [
    "",
    "Musim tanam justru ciri pelatihan yang sepi.",
    "Pengumuman lewat surat justru ciri pelatihan yang sepi.",
    "Durasi tidak dibahas dalam data.",
    "Uang transportasi tidak dibahas dalam data."]
},
{
  id: "IND-L008", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Dalam lima tahun terakhir di Kabupaten X, setiap kali harga cabai segar naik tajam, permintaan cabai kering olahan dari UMKM setempat juga naik.\n\nSemua pernyataan berikut didukung oleh informasi tersebut, KECUALI …",
  opsi: [
    "Di kabupaten itu, kenaikan tajam harga cabai segar diikuti kenaikan permintaan cabai kering olahan.",
    "Ada keterkaitan antara harga cabai segar dan permintaan cabai kering olahan di kabupaten itu.",
    "Pola tersebut teramati di Kabupaten X.",
    "Kenaikan harga cabai segar membuat pendapatan semua UMKM di Kabupaten X meningkat.",
    "Bila harga cabai segar naik tajam tahun depan, permintaan cabai kering olahan kemungkinan ikut naik."
  ],
  kunci: 3,
  bahas: "Informasinya hanya tentang permintaan cabai kering olahan. Pendapatan \"semua UMKM\" tidak dibahas, jadi pernyataan D tidak didukung.",
  salah: [
    "Didukung: ini isi informasinya.",
    "Didukung: dua hal itu bergerak bersama berulang kali.",
    "Didukung: datanya memang dari Kabupaten X.",
    "",
    "Didukung: prakiraan yang dirumuskan hati-hati (\"kemungkinan\") dari pola yang berulang."]
},
{
  id: "IND-L009", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Setelah sebuah dinas meluncurkan aplikasi pengaduan daring, jumlah pengaduan warga naik dua kali lipat. Seorang pejabat menyimpulkan bahwa kualitas layanan dinas memburuk sejak aplikasi diluncurkan.\n\nPernyataan yang paling MELEMAHKAN kesimpulan pejabat tersebut adalah …",
  opsi: [
    "Sebagian besar pengaduan menyangkut jalan rusak.",
    "Jumlah pegawai dinas tidak bertambah sejak aplikasi diluncurkan.",
    "Pengaduan yang masuk lewat aplikasi ditanggapi lebih cepat daripada pengaduan lewat surat.",
    "Warga yang mengadu lewat aplikasi umumnya berusia di bawah 40 tahun.",
    "Dulu banyak warga enggan mengadu karena harus datang ke kantor dan mengisi formulir."
  ],
  kunci: 4,
  bahas: "Opsi E memberi penjelasan lain: pengaduan bertambah karena mengadu menjadi lebih mudah, bukan karena layanan memburuk. Masalah yang dulu tidak dilaporkan kini tercatat.",
  salah: [
    "Isi pengaduan tidak menjelaskan mengapa jumlahnya naik.",
    "Kalaupun relevan, cenderung mendukung kesimpulan pejabat, bukan melemahkan.",
    "Kecepatan tanggapan tidak menjelaskan kenaikan jumlah pengaduan.",
    "Usia pengadu tidak menyentuh hubungan antara aplikasi dan kualitas layanan.",
    ""]
},
{
  id: "IND-L010", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Data empat kecamatan:\n• Kecamatan A: jarak rata-rata ke SMP 2 km, angka putus sekolah 3%\n• Kecamatan B: 5 km, 6%\n• Kecamatan C: 8 km, 10%\n• Kecamatan D: 12 km, 15%\n\nPola yang paling tepat dari data tersebut adalah …",
  opsi: [
    "Jarak ke SMP adalah satu-satunya penyebab anak putus sekolah.",
    "Di kecamatan-kecamatan tersebut, makin jauh jarak ke SMP, makin tinggi angka putus sekolah.",
    "Kecamatan D memiliki jumlah anak putus sekolah paling banyak di antara keempat kecamatan.",
    "Jika jarak ke SMP di Kecamatan A bertambah menjadi 12 km, angka putus sekolahnya pasti menjadi 15%.",
    "Angka putus sekolah naik tepat 1% untuk setiap tambahan jarak 1 km."
  ],
  kunci: 1,
  bahas: "Urutan jarak (2 → 5 → 8 → 12 km) sejalan dengan urutan angka putus sekolah (3 → 6 → 10 → 15%). Pola yang didukung adalah hubungan searah di wilayah yang diamati.",
  salah: [
    "\"Satu-satunya penyebab\" tidak bisa disimpulkan dari data hubungan.",
    "",
    "Jebakan persentase vs jumlah: 15% tidak berarti jumlah anaknya paling banyak, karena jumlah siswa tiap kecamatan tidak diketahui.",
    "Ramalan pasti yang tidak didukung data.",
    "Tidak tepat: dari B ke C jarak bertambah 3 km tapi angka naik 4%, dari C ke D bertambah 4 km tapi naik 5%."]
},
{
  id: "IND-L011", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Lima kali pameran UMKM di sebuah kota digelar pada akhir pekan, dan semuanya ramai pengunjung. Dua kali pameran digelar pada hari kerja, dan keduanya sepi pengunjung.\n\nKesimpulan yang paling didukung adalah …",
  opsi: [
    "Pameran UMKM sebaiknya tidak lagi digelar di kota itu.",
    "Pengunjung pameran sebagian besar adalah pegawai kantoran.",
    "Semua acara di kota itu, apa pun jenisnya, akan ramai bila digelar pada akhir pekan.",
    "Pameran pada hari kerja sepi karena kurang promosi.",
    "Di kota itu, pameran akhir pekan cenderung ramai."
  ],
  kunci: 4,
  bahas: "Ketujuh pameran menunjukkan pola yang konsisten: akhir pekan ramai, hari kerja sepi. Kesimpulan yang tepat dibatasi pada pameran UMKM di kota itu.",
  salah: [
    "Tidak mengikuti data. Pameran akhir pekan justru ramai.",
    "Profil pengunjung tidak ada di data.",
    "Melampaui data: yang diamati hanya pameran UMKM, bukan semua acara.",
    "Menyebut sebab (promosi) yang tidak ada di data.",
    ""]
},
{
  id: "IND-L012", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Perhatikan tiga kebijakan berikut.\n(1) Pajak kendaraan dipotong bagi yang membayar tepat waktu → jumlah pembayar tepat waktu naik.\n(2) Retribusi pasar dipotong bagi pedagang yang membayar di awal bulan → pembayaran awal bulan naik.\n(3) Tagihan air didiskon bagi pelanggan yang membayar lewat aplikasi → pembayaran lewat aplikasi naik.\n\nPrinsip umum yang paling tepat menggambarkan ketiga kebijakan tersebut adalah …",
  opsi: [
    "Masyarakat cenderung menolak kebijakan yang berkaitan dengan pembayaran.",
    "Insentif yang dikaitkan dengan suatu perilaku cenderung meningkatkan perilaku tersebut.",
    "Pembayaran lewat aplikasi lebih disukai daripada pembayaran tunai.",
    "Pemerintah daerah sedang membutuhkan tambahan pendapatan.",
    "Denda lebih efektif daripada potongan harga untuk mengubah perilaku masyarakat dalam membayar."
  ],
  kunci: 1,
  bahas: "Ketiga kasus punya struktur yang sama: ada keuntungan (potongan atau diskon) yang dikaitkan dengan perilaku tertentu, lalu perilaku itu meningkat.",
  salah: [
    "Bertentangan dengan ketiga kasus.",
    "",
    "Hanya berlaku untuk kasus (3), bukan prinsip yang mencakup semuanya.",
    "Tujuan kebijakan tidak dibahas.",
    "Tidak ada data tentang denda, jadi tidak bisa dibandingkan."]
},
{
  id: "IND-L013", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Sebuah kelurahan memasang lampu jalan tenaga surya di gang-gang yang gelap. Setahun kemudian, laporan pencurian di kelurahan itu turun 40%. Lurah menyimpulkan bahwa lampu jalan menurunkan pencurian.\n\nPernyataan yang paling MEMPERKUAT kesimpulan lurah adalah …",
  opsi: [
    "Pencurian turun tajam di gang yang dipasangi lampu, tetapi hampir tidak berubah di gang lain.",
    "Pada tahun yang sama, kelurahan itu juga mengaktifkan kembali ronda malam di semua RW secara bergiliran.",
    "Lampu tenaga surya menghemat biaya listrik kelurahan.",
    "Angka pencurian di kota itu secara umum juga turun 40% pada tahun yang sama.",
    "Warga merasa lampu tenaga surya membuat lingkungan lebih indah."
  ],
  kunci: 0,
  bahas: "Kalau penurunan terpusat di tempat yang dipasangi lampu, sementara tempat lain tidak berubah, hubungan lampu dan pencurian menjadi jauh lebih meyakinkan. Ini seperti membandingkan kelompok yang diberi perlakuan dengan yang tidak.",
  salah: [
    "",
    "Malah melemahkan: ronda malam bisa menjadi penyebab lain.",
    "Hemat biaya tidak berkaitan dengan pencurian.",
    "Malah melemahkan: penurunan bisa tren umum kota, bukan karena lampu.",
    "Rasa indah tidak berkaitan dengan pencurian."]
},
{
  id: "IND-L014", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Tiga survei tahunan berturut-turut menunjukkan bahwa pengguna transportasi umum di Kota M paling banyak berusia 18–25 tahun, dan proporsi kelompok usia ini naik di setiap survei.\n\nSemua pernyataan berikut didukung oleh informasi tersebut, KECUALI …",
  opsi: [
    "Kelompok usia 18–25 tahun adalah pengguna terbanyak dalam ketiga survei.",
    "Proporsi pengguna berusia 18–25 tahun meningkat dari survei ke survei.",
    "Survei tentang pengguna transportasi umum di Kota M dilakukan lebih dari satu kali.",
    "Warga berusia di atas 50 tahun sudah sepenuhnya berhenti memakai transportasi umum di Kota M.",
    "Pada survei terakhir, kelompok usia 18–25 tahun tetap menjadi pengguna terbanyak."
  ],
  kunci: 3,
  bahas: "Naiknya proporsi satu kelompok tidak berarti kelompok lain berhenti memakai transportasi umum. Data tidak menyebut pengguna di atas 50 tahun sama sekali.",
  salah: [
    "Didukung: \"paling banyak\" di setiap survei.",
    "Didukung: proporsinya naik di setiap survei.",
    "Didukung: ada tiga survei tahunan.",
    "",
    "Didukung: setiap survei, termasuk yang terakhir, menunjukkan kelompok ini terbanyak."]
},
{
  id: "IND-L015", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Sebuah survei daring tentang kebiasaan membaca diisi oleh 2.000 anggota sebuah grup pencinta buku di media sosial. Hasilnya, 90% responden membaca lebih dari lima buku per tahun.\n\nKesimpulan yang paling tepat dari survei tersebut adalah …",
  opsi: [
    "Sebagian besar penduduk Indonesia membaca lebih dari lima buku dalam satu tahun.",
    "Minat baca masyarakat tidak perlu lagi ditingkatkan.",
    "Sebagian besar responden dari grup itu membaca lebih dari lima buku dalam satu tahun.",
    "Survei daring selalu menghasilkan data yang tidak akurat.",
    "Anggota grup itu banyak membaca karena aktif di media sosial."
  ],
  kunci: 2,
  bahas: "Respondennya anggota grup pencinta buku, kelompok yang jelas tidak mewakili masyarakat umum. Kesimpulan yang sah hanya berlaku untuk responden itu.",
  salah: [
    "Jebakan sampel tidak mewakili: pencinta buku bukan cerminan penduduk umum.",
    "Bertumpu pada generalisasi yang salah tentang penduduk Indonesia.",
    "",
    "Generalisasi berlebihan tentang metode survei.",
    "Menyebut sebab yang tidak ada di data."]
},
{
  id: "IND-L016", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Curah hujan tahunan dan jumlah kejadian banjir di sebuah kota:\n• 2022: 1.800 mm, 3 kejadian\n• 2023: 2.400 mm, 7 kejadian\n• 2024: 2.100 mm, 5 kejadian\n• 2025: 2.700 mm, 9 kejadian\n\nPernyataan yang paling sesuai dengan data tersebut adalah …",
  opsi: [
    "Banjir hanya terjadi bila curah hujan di atas 2.000 mm.",
    "Jumlah kejadian banjir naik setiap tahun.",
    "Kejadian banjir cenderung lebih banyak pada tahun yang curah hujannya lebih rendah.",
    "Tahun dengan curah hujan lebih tinggi cenderung mengalami lebih banyak kejadian banjir.",
    "Setiap tambahan 100 mm curah hujan selalu menyebabkan tepat satu tambahan kejadian banjir."
  ],
  kunci: 3,
  bahas: "Urutkan berdasarkan curah hujan: 1.800 (3), 2.100 (5), 2.400 (7), 2.700 (9). Makin tinggi curah hujan, makin banyak kejadian banjir.",
  salah: [
    "Salah: tahun 2022 curah hujannya 1.800 mm dan tetap ada 3 kejadian banjir.",
    "Salah: dari 2023 ke 2024 jumlahnya turun (7 → 5).",
    "Berlawanan dengan data: tahun dengan curah hujan lebih tinggi justru banjirnya lebih banyak.",
    "",
    "Salah: dari 1.800 ke 2.100 mm (tambah 300 mm), banjir hanya bertambah 2."]
},
{
  id: "IND-L017", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Di sebuah kantor, rapat yang agendanya ditulis dan dibagikan sehari sebelumnya selalu selesai tepat waktu. Rapat tanpa agenda tertulis sering melewati waktu.\n\nAgar rapat minggu depan selesai tepat waktu, langkah yang paling sesuai dengan pola tersebut adalah …",
  opsi: [
    "Mengundang lebih banyak peserta.",
    "Mengadakan rapat di ruangan yang lebih besar.",
    "Memulai rapat tanpa agenda agar pembahasan lebih leluasa.",
    "Membatasi setiap peserta agar hanya boleh berbicara satu kali selama rapat berlangsung.",
    "Menyusun agenda tertulis dan membagikannya sehari sebelum rapat."
  ],
  kunci: 4,
  bahas: "Ciri rapat yang tepat waktu adalah agenda tertulis yang dibagikan sehari sebelumnya. Langkah yang sesuai pola adalah menerapkan ciri itu.",
  salah: [
    "Jumlah peserta tidak dibahas.",
    "Ukuran ruangan tidak dibahas.",
    "Rapat tanpa agenda justru sering melewati waktu.",
    "Aturan bicara tidak dibahas dalam pola.",
    ""]
},
{
  id: "IND-L018", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Pemilik sebuah warung kopi memperhatikan bahwa penjualannya naik setiap kali ia memutar musik akustik. Ia menyimpulkan bahwa musik akustik menarik lebih banyak pembeli.\n\nPernyataan yang paling MELEMAHKAN kesimpulan tersebut adalah …",
  opsi: [
    "Musik akustik digemari banyak anak muda.",
    "Warung itu menjual kopi dengan harga terjangkau.",
    "Ia hanya memutar musik akustik pada malam akhir pekan, waktu yang memang paling ramai.",
    "Warung itu juga menjual aneka roti dan camilan yang dibuat sendiri oleh pemiliknya.",
    "Pemilik warung pandai bermain gitar."
  ],
  kunci: 2,
  bahas: "Kalau musik hanya diputar pada waktu yang memang paling ramai, kenaikan penjualan bisa disebabkan waktunya, bukan musiknya. Ini faktor lain yang terjadi bersamaan.",
  salah: [
    "Kalaupun relevan, cenderung mendukung kesimpulan, bukan melemahkan.",
    "Harga tidak menjelaskan mengapa penjualan naik saat musik diputar.",
    "",
    "Menu lain tidak berkaitan dengan pengaruh musik terhadap jumlah pembeli.",
    "Tidak berkaitan."]
},
{
  id: "IND-L019", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Selama lima tahun berturut-turut, sebuah kabupaten yang menambah jumlah posyandu aktif juga mencatat penurunan angka balita kurang gizi. Kabupaten tetangga yang jumlah posyandunya tetap tidak mengalami penurunan berarti.\n\nSimpulan yang paling hati-hati namun tetap didukung data adalah …",
  opsi: [
    "Posyandu adalah satu-satunya cara yang dapat menurunkan angka balita kurang gizi di kabupaten mana pun.",
    "Penambahan posyandu aktif berkaitan dengan penurunan angka balita kurang gizi di wilayah kabupaten yang diamati.",
    "Pemerintah kabupaten tetangga tidak peduli pada kesehatan balita.",
    "Angka balita kurang gizi di kabupaten itu akan menjadi nol dalam lima tahun ke depan.",
    "Balita di kabupaten tetangga kurang gizi karena tidak ada posyandu."
  ],
  kunci: 1,
  bahas: "Data menunjukkan dua hal yang bergerak bersama di wilayah yang diamati, ditambah pembanding yang mendukung. Simpulan yang hati-hati menyebutnya \"berkaitan\" dan membatasi wilayahnya.",
  salah: [
    "Kata \"satu-satunya\" melampaui data.",
    "",
    "Penilaian sikap yang tidak ada di data.",
    "Ramalan berlebihan.",
    "Salah fakta: kabupaten tetangga punya posyandu, hanya jumlahnya tetap."]
},
{
  id: "IND-L020", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Perhatikan tiga kejadian berikut.\n(1) Sebuah jalan tol baru dibuka. Dalam dua tahun, lalu lintasnya sudah sepadat jalan lama.\n(2) Lahan parkir sebuah mal ditambah dua kali lipat. Beberapa bulan kemudian, parkirnya kembali penuh.\n(3) Kapasitas server sebuah layanan daring dinaikkan. Tak lama kemudian, jumlah pengguna naik hingga server kembali sibuk.\n\nPola umum yang paling tepat dari ketiga kejadian tersebut adalah …",
  opsi: [
    "Penambahan kapasitas cenderung diikuti kenaikan pemakaian hingga kapasitas itu kembali terisi.",
    "Pembangunan infrastruktur selalu sia-sia.",
    "Fasilitas yang kapasitasnya ditambah cenderung ditinggalkan penggunanya setelah beberapa waktu.",
    "Kapasitas yang ditambah selalu terlalu kecil karena perencanaannya salah sejak awal perhitungan.",
    "Kepadatan seperti itu hanya terjadi pada fasilitas umum yang dibangun dan dimiliki oleh pemerintah."
  ],
  kunci: 0,
  bahas: "Ketiga kejadian punya pola yang sama: kapasitas bertambah, pemakaian ikut naik sampai penuh lagi. Itulah prinsip umum yang paling sesuai.",
  salah: [
    "",
    "Kata \"selalu sia-sia\" berlebihan. Fasilitasnya tetap dipakai, bahkan penuh.",
    "Berlawanan dengan data: setelah ditambah, ketiga fasilitas justru kembali penuh.",
    "Menyebut sebab (salah hitung) yang tidak ada di data.",
    "Salah: mal dan layanan daring tidak disebut milik pemerintah."]
}
]);
