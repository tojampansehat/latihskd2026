/* TIU – Penalaran induktif untuk paket tryout (4 soal per paket). Ditulis sendiri untuk aplikasi ini. */
(function () {
  function Q(id, pool, level, stem, opsi, kunci, bahas, salah) { return { id: "IND-" + id, tes: "TIU", sub: "penalaran_induktif", pool: pool, level: level, stem: stem, opsi: opsi, kunci: kunci, bahas: bahas, salah: salah }; }
  SKD_BANK.add([

  /* ---------- Tryout 1 ---------- */
  Q("T101", "to1", 2, "Di tiga kelurahan yang memasang tempat sampah terpilah dan rutin mengadakan penyuluhan, volume sampah yang dibuang ke TPA turun. Di dua kelurahan yang hanya memasang tempat sampah terpilah tanpa penyuluhan, volumenya hampir tidak berubah.\n\nKesimpulan yang paling didukung adalah …",
    ["Penyuluhan tampaknya ikut menurunkan sampah ke TPA di kelurahan itu.", "Semua kelurahan di Indonesia perlu penyuluhan setiap minggu.", "Penyuluhan saja sudah cukup tanpa tempat sampah terpilah.", "Tempat sampah terpilah tidak berguna sama sekali untuk mengurangi sampah ke TPA.", "Volume sampah turun karena jumlah penduduk berkurang."],
    0, "Perbedaan hasil terjadi pada kelurahan yang berbeda hanya dalam hal penyuluhan. Kesimpulan yang aman: penyuluhan tampaknya berperan, di kelurahan yang diamati.",
    ["", "Melampaui data: hanya lima kelurahan yang diamati.", "Tidak ada kelurahan yang hanya mendapat penyuluhan tanpa tempat sampah.", "Data tidak menguji kelurahan tanpa tempat sampah terpilah, jadi tidak bisa disimpulkan tidak berguna.", "Jumlah penduduk tidak disebut dalam data."]),
  Q("T102", "to1", 2, "Sebuah toko daring mencatat bahwa produk dengan foto lebih dari lima buah terjual lebih banyak daripada produk dengan satu foto. Pemilik toko menyimpulkan bahwa menambah foto akan meningkatkan penjualan.\n\nInformasi berikut yang paling MELEMAHKAN kesimpulan itu adalah …",
    ["Toko itu menjual produk pakaian dan sepatu.", "Produk berfoto banyak umumnya juga diiklankan lebih gencar.", "Penjualan produk dengan banyak foto terus naik sejak awal tahun lalu hingga sekarang.", "Foto produk diambil dengan kamera yang sama.", "Pembeli lebih suka melihat produk dari beberapa sisi."],
    1, "Bila produk berfoto banyak juga diiklankan lebih gencar, penjualan tinggi bisa disebabkan iklan, bukan jumlah foto. Ini penjelasan lain yang melemahkan.",
    ["Jenis produk tidak menyentuh klaim.", "", "Tidak membedakan peran foto dari faktor lain.", "Tidak berkaitan dengan hubungan foto dan penjualan.", "Justru mendukung kesimpulan."]),
  Q("T103", "to1", 3, "Perhatikan tiga pengamatan.\n(1) Setelah biaya parkir di pusat kota dinaikkan, jumlah mobil yang masuk pusat kota berkurang.\n(2) Setelah tarif air untuk pemakaian di atas batas tertentu dinaikkan, pemakaian air rumah tangga menurun.\n(3) Setelah cukai minuman manis diberlakukan di sebuah negara, penjualan minuman manis turun.\n\nPrinsip umum yang paling sesuai dengan ketiga pengamatan itu adalah …",
    ["Masyarakat tidak peduli pada perubahan harga.", "Penurunan pemakaian kemungkinan terjadi karena pasokan berkurang.", "Kenaikan biaya cenderung menurunkan pemakaian.", "Semua kebijakan pajak pasti berhasil.", "Pemerintah selalu menaikkan harga untuk menambah pendapatan."],
    2, "Ketiga kasus menunjukkan pola yang sama: biaya naik, pemakaian turun.",
    ["Bertentangan dengan ketiga pengamatan.", "Tidak ada data tentang pasokan; kata \"kemungkinan\" tidak menolong.", "", "\"Semua\" dan \"pasti\" melampaui data.", "Tujuan kenaikan tidak dibahas, dan \"selalu\" berlebihan."]),
  Q("T104", "to1", 2, "Jumlah peserta pelatihan daring sebuah dinas:\n• Maret: 120 orang\n• April: 180 orang\n• Mei: 240 orang\n• Juni: 300 orang\n\nBila pola ini berlanjut, perkiraan yang paling masuk akal untuk bulan Juli adalah …",
    ["300 orang", "330 orang", "360 orang", "420 orang", "600 orang"],
    2, "Peserta bertambah 60 orang setiap bulan, jadi Juli diperkirakan 300 + 60 = 360 orang.",
    ["Mengabaikan kenaikan yang konsisten.", "Kenaikannya 60, bukan 30.", "", "Kenaikan 120 tidak sesuai pola.", "Pola bukan kelipatan dua."]),

  /* ---------- Tryout 2 ---------- */
  Q("T201", "to2", 2, "Di sebuah kantor, pegawai yang mengikuti program olahraga rutin selama enam bulan tercatat lebih jarang izin sakit. Pimpinan menyimpulkan bahwa program olahraga mengurangi izin sakit.\n\nInformasi yang paling MEMPERKUAT kesimpulan itu adalah …",
    ["Program olahraga diadakan setiap Jumat pagi.", "Izin sakit peserta turun dibanding sebelum mereka ikut program.", "Program olahraga juga diadakan di kantor lain.", "Sebagian pegawai tidak ikut karena sibuk.", "Pegawai yang ikut program adalah pegawai yang memang jarang sakit sejak sebelum program dimulai."],
    1, "Membandingkan pegawai yang sama sebelum dan sesudah program menyingkirkan penjelasan bahwa mereka memang sudah sehat sejak awal.",
    ["Jadwal tidak menyentuh hubungan sebab akibat.", "", "Tidak ada data hasil dari kantor lain.", "Tidak memperkuat hubungan program dan izin sakit.", "Justru melemahkan: pesertanya sudah sehat sejak awal."]),
  Q("T202", "to2", 3, "Data penjualan es krim dan jumlah kasus sengatan matahari di sebuah kota sama-sama naik pada bulan-bulan musim kemarau.\n\nPernyataan yang paling tepat berdasarkan data tersebut adalah …",
    ["Makan es krim menyebabkan sengatan matahari.", "Sengatan matahari membuat orang membeli es krim.", "Keduanya kemungkinan sama-sama dipengaruhi cuaca panas.", "Membatasi penjualan es krim kemungkinan menurunkan kasus sengatan matahari.", "Kedua data itu pasti tidak berkaitan sama sekali."],
    2, "Dua hal yang naik bersamaan belum tentu saling menyebabkan. Di sini, cuaca panas adalah penjelasan bersama yang paling masuk akal.",
    ["Mengira hubungan bersamaan sebagai sebab akibat.", "Arah sebab akibat tidak didukung data.", "", "Membatasi es krim tidak mengubah cuaca panas yang menjadi faktor bersama.", "\"Pasti tidak berkaitan\" juga berlebihan; keduanya berkaitan lewat faktor yang sama."]),
  Q("T203", "to2", 2, "Lima kali rapat mingguan yang dimulai tepat waktu selesai sebelum pukul 11.00. Tiga kali rapat yang dimulai terlambat lebih dari 15 menit selesai setelah pukul 12.00.\n\nKesimpulan yang paling didukung adalah …",
    ["Pimpinan rapat selalu datang terlambat.", "Rapat yang terlambat dimulai pasti selesai setelah pukul 12.00.", "Rapat yang dimulai tepat waktu cenderung selesai lebih awal dari rapat lain.", "Rapat sebaiknya ditiadakan karena memakan waktu.", "Rapat di kantor itu cenderung terlalu panjang."],
    2, "Dari delapan rapat yang diamati, ada kecenderungan rapat yang tepat waktu selesai lebih awal. Kesimpulannya dibatasi pada kantor itu dan bersifat kecenderungan.",
    ["Tidak ada data tentang pimpinan rapat.", "\"Pasti\" berlebihan untuk delapan pengamatan.", "", "Saran yang tidak didukung data.", "Tidak sesuai: rapat tepat waktu selesai sebelum 11.00."]),
  Q("T204", "to2", 3, "Sebuah survei di satu kampus menunjukkan 80% mahasiswa lebih suka kuliah tatap muka daripada daring. Berikut ini adalah kesimpulan yang tidak didukung data tersebut, KECUALI …",
    ["Sebagian besar mahasiswa yang disurvei di kampus itu lebih suka tatap muka.", "Kampus itu sebaiknya menghapus kuliah daring mulai semester depan untuk semua mata kuliah.", "Kuliah daring tidak efektif.", "Dosen di kampus itu kemungkinan juga lebih suka kuliah tatap muka.", "Mayoritas mahasiswa Indonesia lebih suka kuliah tatap muka."],
    0, "Hanya kesimpulan tentang mahasiswa yang disurvei di kampus itu yang tetap berada dalam batas data.",
    ["", "Saran kebijakan tidak langsung didukung data preferensi.", "Survei mengukur preferensi, bukan efektivitas.", "Dosen tidak disurvei.", "Melampaui data: hanya satu kampus."]),

  /* ---------- Tryout 3 ---------- */
  Q("T301", "to3", 2, "Tiga posyandu yang kadernya rutin mengunjungi rumah balita yang tidak datang mencatat cakupan penimbangan di atas 90%. Dua posyandu yang tidak melakukan kunjungan rumah mencatat cakupan sekitar 60%.\n\nKesimpulan yang paling didukung adalah …",
    ["Kunjungan rumah tampaknya membantu menaikkan cakupan di posyandu itu.", "Semua posyandu di Indonesia memiliki cakupan di atas 90%.", "Cakupan penimbangan di posyandu mana pun hanya ditentukan oleh ada tidaknya kunjungan rumah.", "Balita di dua posyandu terakhir lebih sehat.", "Kader posyandu tanpa kunjungan rumah tidak bekerja."],
    0, "Perbedaan cakupan sejalan dengan ada tidaknya kunjungan rumah. Kesimpulan aman: kunjungan rumah tampaknya membantu, di posyandu yang diamati.",
    ["", "Melampaui data.", "\"Hanya\" berlebihan; faktor lain mungkin berperan.", "Data tidak menyebut kesehatan balita.", "Menilai kinerja kader tanpa data."]),
  Q("T302", "to3", 3, "Sebuah kota memasang kamera tilang elektronik di persimpangan A. Setahun kemudian, pelanggaran lampu merah di persimpangan A turun 40%. Wali kota menyimpulkan kamera itu efektif mengurangi pelanggaran.\n\nInformasi yang paling MELEMAHKAN kesimpulan wali kota adalah …",
    ["Warga mendukung pemasangan kamera.", "Pelanggaran di persimpangan lain yang tanpa kamera juga turun sekitar 40%.", "Kamera dipasang dengan anggaran daerah.", "Kamera itu juga merekam pelat nomor kendaraan.", "Pelanggaran di persimpangan A sebelumnya termasuk yang tertinggi."],
    1, "Bila persimpangan tanpa kamera juga turun sama besar, penurunan di A mungkin disebabkan faktor lain yang berlaku di seluruh kota.",
    ["Dukungan warga tidak menguji efektivitas.", "", "Sumber anggaran tidak berkaitan.", "Tidak menyentuh hubungan kamera dan pelanggaran.", "Tidak melemahkan; justru menjelaskan alasan pemilihan lokasi."]),
  Q("T303", "to3", 2, "Persentase warga yang membayar pajak kendaraan tepat waktu di sebuah provinsi:\n• 2022: 62%\n• 2023: 66%\n• 2024: 71%\n• 2025: 75%\n\nPernyataan yang paling sesuai dengan data itu adalah …",
    ["Kenaikan terbesar terjadi dari 2022 ke 2023.", "Semua warga akan membayar tepat waktu pada 2030.", "Pajak kendaraan di provinsi itu turun setiap tahun.", "Kepatuhan membayar pajak kendaraan cenderung naik.", "Jumlah kendaraan di provinsi itu cenderung bertambah."],
    3, "Persentasenya naik setiap tahun (62, 66, 71, 75), jadi kepatuhan cenderung meningkat.",
    ["Kenaikan terbesar 5 poin (2023 ke 2024), bukan 4 poin.", "Ramalan pasti yang melampaui data.", "Data tidak menyebut besar pajak.", "", "Data berupa persentase kepatuhan, bukan jumlah kendaraan."]),
  Q("T304", "to3", 3, "Pengamatan di tiga desa: di Desa P dan Q, petani yang memakai benih unggul dan pupuk sesuai anjuran mendapat panen lebih tinggi. Di Desa R, petani yang memakai benih unggul tetapi pupuk tidak sesuai anjuran mendapat panen biasa saja.\n\nKesimpulan yang paling tepat adalah …",
    ["Semua desa sebaiknya berhenti memakai benih unggul.", "Pupuk tidak berpengaruh terhadap hasil panen.", "Panen tinggi tampaknya perlu benih unggul dan pupuk sesuai anjuran.", "Petani Desa R kurang rajin merawat tanaman dibandingkan petani di dua desa lainnya.", "Benih unggul saja sudah menjamin panen tinggi."],
    2, "Desa R memakai benih unggul tetapi tanpa pupuk sesuai anjuran dan hasilnya biasa saja. Jadi benih unggul tampaknya perlu disertai pemupukan yang tepat.",
    ["Bertentangan dengan hasil Desa P dan Q.", "Justru perbedaan pupuk sejalan dengan perbedaan hasil.", "", "Tidak ada data tentang kerajinan petani.", "Desa R membantah pernyataan ini."])
  ]);
})();
