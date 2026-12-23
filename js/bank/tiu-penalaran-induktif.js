/* TIU – Penalaran induktif (materi baru SKD 2026). Pool: latihan.
   Ditulis sendiri, tidak disalin dari sumber lain. */
SKD_BANK.add([
{
  id: "IND-L001", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Selama tiga bulan pengamatan di sebuah kantor pelayanan, hari Senin selalu menjadi hari dengan pengunjung terbanyak, sedangkan hari Jumat selalu menjadi hari dengan pengunjung paling sedikit. Pola ini muncul di setiap minggu yang diamati.\n\nKesimpulan yang paling didukung oleh pengamatan tersebut adalah …",
  opsi: [
    "Di kantor itu, Senin cenderung menjadi hari paling ramai.",
    "Di kantor itu, Jumat cenderung menjadi hari paling ramai.",
    "Di kantor itu, Senin cenderung ramai karena banyak urusan tertunda sejak akhir pekan.",
    "Pengunjung kantor itu cenderung datang hari Senin karena antreannya lebih pendek.",
    "Di kantor pelayanan lain di kota itu, Senin cenderung menjadi hari paling ramai."
  ],
  kunci: 0,
  bahas: "Data hanya berasal dari satu kantor selama tiga bulan. Kesimpulan yang aman adalah kecenderungan di kantor itu sendiri.",
  salah: ["",
    "Bertentangan dengan data: Jumat justru selalu paling sepi.",
    "Menambahkan sebab (urusan tertunda) yang tidak ada di data.",
    "Kata \"cenderung\" tidak menyelamatkan pilihan ini: alasan antrean lebih pendek tidak ada di data, dan justru Senin hari paling ramai.",
    "Melampaui data: yang diamati hanya satu kantor, kantor lain di kota itu tidak diamati."]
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
    "Di kota P, Q, dan R, kenaikan pesepeda cenderung diikuti pembangunan jalur terpisah.",
    "Di kota S, T, dan U, jumlah pesepeda cenderung turun karena tidak ada jalur terpisah.",
    "Kota yang membangun jalur terpisah cenderung punya pesepeda lebih banyak daripada kota lain di Indonesia.",
    "Di kota yang diamati, jalur sepeda terpisah cenderung diikuti kenaikan jumlah pesepeda."
  ],
  kunci: 4,
  bahas: "Di semua kota yang membangun jalur terpisah, pesepeda bertambah. Di kota yang tidak membangun, jumlahnya tetap. Pola yang didukung adalah kecenderungan, tanpa klaim berlebihan.",
  salah: [
    "Data tidak membahas jumlah mobil sama sekali, walaupun kalimatnya memakai kata \"cenderung\".",
    "Urutannya terbalik: jalur dibangun lebih dulu, lalu pesepeda bertambah pada tahun berikutnya.",
    "Bertentangan dengan data: jumlah pesepeda di S, T, dan U relatif tetap, bukan turun.",
    "Melampaui data: tidak ada perbandingan dengan kota lain di Indonesia.",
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
    "Kepuasan warga di keempat puskesmas terutama ditentukan oleh antrean daring.",
    "Di puskesmas yang disurvei, warga cenderung lebih memilih antrean daring daripada antrean biasa.",
    "Di puskesmas yang disurvei, kepuasan cenderung lebih tinggi bila memakai antrean daring.",
    "Puskesmas yang memakai antrean daring cenderung memiliki dokter yang lebih banyak.",
    "Di puskesmas yang disurvei, kepuasan cenderung naik setelah antrean daring diterapkan."
  ],
  kunci: 2,
  bahas: "Dua puskesmas dengan antrean daring sama-sama punya kepuasan lebih tinggi daripada dua puskesmas tanpa antrean daring. Kesimpulan yang tepat dibatasi pada puskesmas yang disurvei dan dirumuskan sebagai kecenderungan.",
  salah: [
    "Empat data hanya menunjukkan kecenderungan; tidak cukup untuk menyimpulkan antrean daring sebagai penentu utama.",
    "Survei mengukur kepuasan, bukan pilihan warga antara dua jenis antrean.",
    "",
    "Jumlah dokter tidak ada di data. Kata \"cenderung\" tidak membuatnya didukung.",
    "Data membandingkan puskesmas yang berbeda pada satu waktu, bukan keadaan sebelum dan sesudah antrean daring diterapkan."]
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
    "Pola tersebut teramati setiap kali harga cabai segar naik tajam selama lima tahun itu.",
    "Kenaikan harga cabai segar membuat pendapatan UMKM cabai kering di Kabupaten X meningkat.",
    "Bila harga cabai segar naik tajam tahun depan, permintaan cabai kering olahan kemungkinan ikut naik."
  ],
  kunci: 3,
  bahas: "Informasinya hanya tentang permintaan cabai kering olahan. Pendapatan UMKM tidak dibahas: permintaan yang naik belum tentu membuat pendapatan naik, misalnya bila harga bahan bakunya juga naik. Jadi pernyataan D tidak didukung.",
  salah: [
    "Didukung: ini isi informasinya.",
    "Didukung: dua hal itu bergerak bersama berulang kali.",
    "Didukung: informasinya menyebut pola itu muncul setiap kali harga naik tajam.",
    "",
    "Didukung: prakiraan yang dirumuskan hati-hati (\"kemungkinan\") dari pola yang berulang."]
},
{
  id: "IND-L009", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Setelah sebuah dinas meluncurkan aplikasi pengaduan daring, jumlah pengaduan warga naik dua kali lipat. Seorang pejabat menyimpulkan bahwa kualitas layanan dinas memburuk sejak aplikasi diluncurkan.\n\nPernyataan yang paling MELEMAHKAN kesimpulan pejabat tersebut adalah …",
  opsi: [
    "Pengaduan lewat aplikasi kebanyakan menyangkut layanan yang baru diubah dinas tahun ini.",
    "Sejak aplikasi diluncurkan, jumlah petugas pelayanan dinas dikurangi.",
    "Aplikasi pengaduan itu dikembangkan oleh tim teknologi informasi dinas sendiri.",
    "Warga yang mengadu lewat aplikasi umumnya berusia di bawah 40 tahun.",
    "Dulu banyak warga enggan mengadu karena harus datang ke kantor dan mengisi formulir."
  ],
  kunci: 4,
  bahas: "Opsi E memberi penjelasan lain: pengaduan bertambah karena mengadu menjadi lebih mudah, bukan karena layanan memburuk. Masalah yang dulu tidak dilaporkan kini tercatat.",
  salah: [
    "Justru memperkuat dugaan pejabat: pengaduan terkait layanan yang baru diubah bisa menandakan layanan itu memburuk.",
    "Justru bisa memperkuat kesimpulan: berkurangnya petugas dapat menurunkan kualitas layanan.",
    "Siapa pembuat aplikasi tidak menjelaskan mengapa jumlah pengaduan naik.",
    "Usia pengadu tidak menyentuh hubungan antara aplikasi dan kualitas layanan.",
    ""]
},
{
  id: "IND-L010", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Data empat kecamatan:\n• Kecamatan A: jarak rata-rata ke SMP 2 km, angka putus sekolah 3%\n• Kecamatan B: 5 km, 6%\n• Kecamatan C: 8 km, 10%\n• Kecamatan D: 12 km, 15%\n\nPola yang paling tepat dari data tersebut adalah …",
  opsi: [
    "Jarak ke SMP menjadi penyebab utama putus sekolah di keempat kecamatan itu.",
    "Di kecamatan-kecamatan tersebut, makin jauh jarak ke SMP, makin tinggi angka putus sekolah.",
    "Kecamatan D memiliki jumlah anak putus sekolah paling banyak di antara keempat kecamatan.",
    "Di kecamatan-kecamatan tersebut, makin jauh jarak ke SMP, makin rendah angka putus sekolah.",
    "Di kecamatan-kecamatan tersebut, angka putus sekolah naik dua kali lipat setiap jarak bertambah 3 km."
  ],
  kunci: 1,
  bahas: "Urutan jarak (2 → 5 → 8 → 12 km) sejalan dengan urutan angka putus sekolah (3 → 6 → 10 → 15%). Pola yang didukung adalah hubungan searah di wilayah yang diamati.",
  salah: [
    "Data hanya menunjukkan hubungan; menyebut jarak sebagai penyebab utama melampaui data.",
    "",
    "Jebakan persentase vs jumlah: 15% tidak berarti jumlah anaknya paling banyak, karena jumlah siswa tiap kecamatan tidak diketahui.",
    "Terbalik: angka putus sekolah justru makin tinggi saat jaraknya makin jauh.",
    "Hanya cocok dari A ke B (3% → 6%); dari B ke C (5 → 8 km) angkanya naik dari 6% ke 10%, bukan dua kali lipat."]
},
{
  id: "IND-L011", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Lima kali pameran UMKM di sebuah kota digelar pada akhir pekan, dan semuanya ramai pengunjung. Dua kali pameran digelar pada hari kerja, dan keduanya sepi pengunjung.\n\nKesimpulan yang paling didukung adalah …",
  opsi: [
    "Di kota itu, pameran hari kerja cenderung ramai bila promosinya gencar.",
    "Di kota itu, pengunjung pameran cenderung pegawai kantoran.",
    "Di kota itu, acara apa pun cenderung ramai bila digelar pada akhir pekan.",
    "Di kota itu, pameran akhir pekan cenderung lebih menguntungkan bagi UMKM.",
    "Di kota itu, pameran UMKM pada akhir pekan cenderung ramai pengunjung."
  ],
  kunci: 4,
  bahas: "Ketujuh pameran menunjukkan pola yang konsisten: akhir pekan ramai, hari kerja sepi. Kesimpulan yang tepat dibatasi pada pameran UMKM di kota itu.",
  salah: [
    "Promosi tidak ada di data, dan pameran hari kerja yang diamati justru sepi.",
    "Profil pengunjung tidak ada di data.",
    "Melampaui data: yang diamati hanya pameran UMKM, bukan semua acara.",
    "Data hanya tentang ramai sepinya pengunjung, bukan keuntungan UMKM.",
    ""]
},
{
  id: "IND-L012", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Perhatikan tiga kebijakan berikut.\n(1) Pajak kendaraan dipotong bagi yang membayar tepat waktu → jumlah pembayar tepat waktu naik.\n(2) Retribusi pasar dipotong bagi pedagang yang membayar di awal bulan → pembayaran awal bulan naik.\n(3) Tagihan air didiskon bagi pelanggan yang membayar lewat aplikasi → pembayaran lewat aplikasi naik.\n\nPrinsip umum yang paling tepat menggambarkan ketiga kebijakan tersebut adalah …",
  opsi: [
    "Masyarakat cenderung menolak kebijakan yang berkaitan dengan pembayaran.",
    "Insentif yang dikaitkan dengan suatu perilaku cenderung meningkatkan perilaku tersebut.",
    "Pembayaran lewat aplikasi cenderung meningkat bila diberi potongan.",
    "Masyarakat cenderung membayar tepat waktu bila tagihannya dikirim lewat aplikasi.",
    "Denda lebih efektif daripada potongan harga untuk mengubah perilaku masyarakat dalam membayar."
  ],
  kunci: 1,
  bahas: "Ketiga kasus punya struktur yang sama: ada keuntungan (potongan atau diskon) yang dikaitkan dengan perilaku tertentu, lalu perilaku itu meningkat.",
  salah: [
    "Bertentangan dengan ketiga kasus.",
    "",
    "Hanya berlaku untuk kasus (3), bukan prinsip yang mencakup ketiganya.",
    "Tidak ada data tentang pengiriman tagihan lewat aplikasi; kasus (1) dan (2) pun tidak memakai aplikasi.",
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
    "Kelompok usia 18–25 tahun selalu menjadi pengguna terbanyak dalam ketiga survei.",
    "Proporsi pengguna berusia 18–25 tahun meningkat dari survei ke survei.",
    "Survei tentang pengguna transportasi umum di Kota M dilakukan lebih dari satu kali.",
    "Proporsi pengguna berusia di atas 50 tahun turun dari survei ke survei.",
    "Pada survei terakhir, kelompok usia 18–25 tahun tetap menjadi pengguna terbanyak."
  ],
  kunci: 3,
  bahas: "Informasinya hanya tentang kelompok 18–25 tahun. Naiknya proporsi kelompok ini berarti proporsi gabungan kelompok lain turun, tetapi tidak menunjukkan kelompok di atas 50 tahun ikut turun; bisa saja yang turun kelompok lain. Jadi D tidak didukung, sedangkan pilihan lain merangkum atau menurunkan informasi itu dengan benar.",
  salah: [
    "Didukung: kelompok ini paling banyak di setiap survei.",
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
    "Di grup itu, anggota yang aktif di media sosial cenderung lebih banyak membaca.",
    "Sebagian besar responden dari grup itu membaca lebih dari lima buku dalam satu tahun.",
    "Sebagian besar responden dari grup itu membaca lebih dari lima buku sejak bergabung dengan grup.",
    "Anggota grup itu banyak membaca karena aktif di media sosial."
  ],
  kunci: 2,
  bahas: "Respondennya anggota grup pencinta buku, kelompok yang jelas tidak mewakili masyarakat umum. Kesimpulan yang sah hanya berlaku untuk responden itu.",
  salah: [
    "Jebakan sampel tidak mewakili: pencinta buku bukan cerminan penduduk umum.",
    "Survei tidak membandingkan anggota yang aktif dan yang tidak aktif.",
    "",
    "Survei tidak menanyakan sejak kapan mereka membaca sebanyak itu; kaitannya dengan bergabung ke grup tidak ada di data.",
    "Menyebut sebab yang tidak ada di data."]
},
{
  id: "IND-L016", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Curah hujan tahunan dan jumlah kejadian banjir di sebuah kota:\n• 2022: 1.800 mm, 3 kejadian\n• 2023: 2.400 mm, 7 kejadian\n• 2024: 2.100 mm, 5 kejadian\n• 2025: 2.700 mm, 9 kejadian\n\nPernyataan yang paling sesuai dengan data tersebut adalah …",
  opsi: [
    "Banjir di kota itu mulai terjadi ketika curah hujan melewati 2.000 mm.",
    "Jumlah kejadian banjir naik setiap tahun.",
    "Kejadian banjir cenderung lebih banyak pada tahun yang curah hujannya lebih rendah.",
    "Tahun dengan curah hujan lebih tinggi cenderung mengalami lebih banyak kejadian banjir.",
    "Curah hujan dan kejadian banjir sama-sama naik setiap tahun selama 2022–2025."
  ],
  kunci: 3,
  bahas: "Urutkan berdasarkan curah hujan: 1.800 (3), 2.100 (5), 2.400 (7), 2.700 (9). Makin tinggi curah hujan, makin banyak kejadian banjir.",
  salah: [
    "Salah: tahun 2022 curah hujannya 1.800 mm dan tetap ada 3 kejadian banjir.",
    "Salah: dari 2023 ke 2024 jumlahnya turun (7 → 5).",
    "Berlawanan dengan data: tahun dengan curah hujan lebih tinggi justru banjirnya lebih banyak.",
    "",
    "Pada 2024 curah hujan dan jumlah banjir sama-sama turun dibanding 2023."]
},
{
  id: "IND-L017", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 1,
  stem: "Di sebuah kantor, rapat yang agendanya ditulis dan dibagikan sehari sebelumnya selalu selesai tepat waktu. Rapat tanpa agenda tertulis sering melewati waktu.\n\nAgar rapat minggu depan selesai tepat waktu, langkah yang paling sesuai dengan pola tersebut adalah …",
  opsi: [
    "Menyusun agenda tertulis dan membagikannya setelah rapat selesai.",
    "Menyampaikan agenda secara lisan kepada peserta sehari sebelum rapat.",
    "Memulai rapat tanpa agenda agar pembahasan lebih leluasa.",
    "Membatasi setiap peserta agar hanya boleh berbicara satu kali selama rapat berlangsung.",
    "Menyusun agenda tertulis dan membagikannya sehari sebelum rapat."
  ],
  kunci: 4,
  bahas: "Ciri rapat yang tepat waktu adalah agenda tertulis yang dibagikan sehari sebelumnya. Langkah yang sesuai pola adalah menerapkan ciri itu.",
  salah: [
    "Pola menunjukkan agenda dibagikan sehari sebelumnya; agenda yang dibagikan setelah rapat tidak membantu rapat selesai tepat waktu.",
    "Ciri rapat yang tepat waktu adalah agenda tertulis; agenda yang hanya disampaikan lisan tidak termasuk pola itu.",
    "Rapat tanpa agenda justru sering melewati waktu.",
    "Aturan bicara tidak dibahas dalam pola.",
    ""]
},
{
  id: "IND-L018", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 2,
  stem: "Pemilik sebuah warung kopi memperhatikan bahwa penjualannya naik setiap kali ia memutar musik akustik. Ia menyimpulkan bahwa musik akustik menarik lebih banyak pembeli.\n\nPernyataan yang paling MELEMAHKAN kesimpulan tersebut adalah …",
  opsi: [
    "Musik akustik digemari banyak anak muda.",
    "Ia memutar musik akustik dengan volume pelan agar pembeli tetap bisa mengobrol.",
    "Ia hanya memutar musik akustik pada malam akhir pekan, waktu yang memang paling ramai.",
    "Penjualan juga naik pada hari-hari ia memutar musik akustik di siang hari yang sepi.",
    "Musik akustik yang ia putar berasal dari daftar putar yang sama setiap hari."
  ],
  kunci: 2,
  bahas: "Kalau musik hanya diputar pada waktu yang memang paling ramai, kenaikan penjualan bisa disebabkan waktunya, bukan musiknya. Ini faktor lain yang terjadi bersamaan.",
  salah: [
    "Kalaupun relevan, cenderung mendukung kesimpulan, bukan melemahkan.",
    "Volume musik tidak menjelaskan mengapa penjualan naik saat musik diputar.",
    "",
    "Justru memperkuat kesimpulan: penjualan naik walaupun waktunya biasanya sepi.",
    "Daftar putar tidak menjelaskan mengapa penjualan naik saat musik diputar."]
},
{
  id: "IND-L019", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Selama lima tahun berturut-turut, sebuah kabupaten yang menambah jumlah posyandu aktif juga mencatat penurunan angka balita kurang gizi. Kabupaten tetangga yang jumlah posyandunya tetap tidak mengalami penurunan berarti.\n\nSimpulan yang paling hati-hati namun tetap didukung data adalah …",
  opsi: [
    "Posyandu adalah satu-satunya cara yang dapat menurunkan angka balita kurang gizi di kabupaten mana pun.",
    "Penambahan posyandu aktif berkaitan dengan penurunan angka balita kurang gizi di kabupaten yang menambah posyandu itu.",
    "Penambahan posyandu aktif kemungkinan juga akan menurunkan angka kurang gizi di kabupaten tetangga.",
    "Di kabupaten yang menambah posyandu, penurunan angka kurang gizi kemungkinan mendorong warga mendirikan posyandu baru.",
    "Di kabupaten tetangga, posyandu cenderung kurang aktif dibanding kabupaten yang menambah posyandu."
  ],
  kunci: 1,
  bahas: "Data menunjukkan dua hal yang bergerak bersama di wilayah yang diamati, ditambah pembanding yang mendukung. Simpulan yang hati-hati menyebutnya \"berkaitan\" dan membatasi wilayahnya.",
  salah: [
    "Kata \"satu-satunya\" melampaui data.",
    "",
    "Data tidak mencakup akibat penambahan posyandu di kabupaten tetangga; ini ramalan untuk wilayah lain.",
    "Data hanya mencatat keduanya bergerak bersama; simpulan ini membalik arah keterkaitannya tanpa dasar.",
    "Data hanya menyebut jumlah posyandu kabupaten tetangga tetap, bukan tingkat keaktifannya."]
},
{
  id: "IND-L020", tes: "TIU", sub: "penalaran_induktif", pool: "latihan", level: 3,
  stem: "Perhatikan tiga kejadian berikut.\n(1) Sebuah jalan tol baru dibuka. Dalam dua tahun, lalu lintasnya sudah sepadat jalan lama.\n(2) Lahan parkir sebuah mal ditambah dua kali lipat. Beberapa bulan kemudian, parkirnya kembali penuh.\n(3) Kapasitas server sebuah layanan daring dinaikkan. Tak lama kemudian, jumlah pengguna naik hingga server kembali sibuk.\n\nPola umum yang paling tepat dari ketiga kejadian tersebut adalah …",
  opsi: [
    "Penambahan kapasitas cenderung diikuti kenaikan pemakaian hingga kapasitas itu kembali terisi.",
    "Fasilitas baru cenderung lebih padat daripada fasilitas lama.",
    "Fasilitas yang kapasitasnya ditambah cenderung ditinggalkan penggunanya setelah beberapa waktu.",
    "Penambahan kapasitas cenderung membuat fasilitas itu penuh lebih cepat daripada sebelum ditambah.",
    "Kepadatan itu terjadi karena jumlah penduduk kota terus bertambah."
  ],
  kunci: 0,
  bahas: "Ketiga kejadian punya pola yang sama: kapasitas bertambah, pemakaian ikut naik sampai penuh lagi. Itulah prinsip umum yang paling sesuai.",
  salah: [
    "",
    "Data hanya menyebut fasilitas itu kembali padat, bukan lebih padat daripada fasilitas lama.",
    "Berlawanan dengan data: setelah ditambah, ketiga fasilitas justru kembali penuh.",
    "Data tidak membandingkan kecepatan penuhnya sebelum dan sesudah kapasitas ditambah.",
    "Pertumbuhan penduduk tidak disebut di data dan tidak menjelaskan kasus layanan daring."]
}
]);
