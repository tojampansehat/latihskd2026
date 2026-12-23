/* TWK – Bela Negara, revisi v1.12. Ditulis sendiri untuk aplikasi ini.
   R = soal tryout lama yang pengecohnya diperketat (semua pilihan masuk akal, bukan sekadar "yang paling positif").
   F = soal faktual baru di tryout (UU, pasal, lembaga). L31–L35 = soal faktual baru untuk latihan.
   Soal lama yang digantikan dipindah ke pool "arsip" (lihat twk-arsip-v112.js) supaya riwayat lama tetap bisa dibuka. */
(function () {
  function Q(id, pool, level, stem, opsi, kunci, bahas, salah) { return { id: "BEL-" + id, tes: "TWK", sub: "bela_negara", pool: pool, level: level, stem: stem, opsi: opsi, kunci: kunci, bahas: bahas, salah: salah }; }
  SKD_BANK.add([

  /* ---------- Tryout 1 ---------- */
  Q("R102", "to1", 2, "Seorang pegawai bagian teknologi informasi menemukan celah keamanan pada sistem data kependudukan yang ia kelola. Tindakan yang paling mencerminkan bela negara adalah …",
    ["melaporkannya ke tim keamanan siber instansi dan membantu menutupnya sesuai prosedur", "mengumumkan celah itu kepada publik agar masyarakat waspada terhadap kebocoran data", "menutup sendiri celah itu malam ini tanpa mencatatnya agar tidak menimbulkan kepanikan", "menguji sejauh mana celah itu bisa ditembus supaya laporannya lengkap dan meyakinkan", "mencatat temuan itu untuk dibahas pada audit keamanan tahunan sesuai jadwal"], 0,
    "Data kependudukan adalah aset strategis negara. Bela negara di bidang siber berarti melindunginya lewat jalur resmi: melapor ke tim keamanan dan ikut menutup celah sesuai prosedur, sehingga insiden tercatat dan bisa dicegah terulang.",
    ["", "Mengumumkan celah sebelum ditutup justru memberi petunjuk kepada penyerang.", "Menutup diam-diam tanpa catatan membuat insiden tidak bisa ditelusuri dan dicegah terulang.", "Menguji sendiri tanpa izin sama dengan mengeksploitasi celah dan bisa merusak data.", "Menunggu audit tahunan membiarkan sistem rentan terlalu lama."]),

  Q("R106", "to1", 3, "Seorang guru mengajak siswanya memakai produk lokal, belajar bahasa daerah, dan memahami sejarah perjuangan bangsa. Wujud bela negara yang dilakukan guru itu adalah …",
    ["bela negara fisik, karena menyiapkan generasi muda menghadapi ancaman militer", "pengabdian sebagai Komponen Pendukung negara dari unsur tenaga pendidik", "pelatihan dasar kemiliteran yang dilaksanakan di lingkungan sekolah", "bela negara nonfisik melalui pendidikan dan penanaman nilai kebangsaan", "pembinaan Komponen Cadangan sejak usia sekolah"], 3,
    "Kegiatan guru itu menanamkan nilai dasar bela negara lewat pendidikan, jadi termasuk bela negara nonfisik (pembinaan kesadaran bela negara lingkup pendidikan).",
    ["Bela negara fisik berkaitan dengan kesiapan menghadapi ancaman militer, bukan kegiatan belajar seperti ini.", "Komponen Pendukung adalah sumber daya nasional yang disiapkan untuk mendukung komponen utama dan cadangan, bukan sebutan untuk kegiatan mengajar.", "Pelatihan dasar kemiliteran hanya untuk calon Komponen Cadangan yang lulus seleksi.", "", "Pembinaan Komponen Cadangan bukan kegiatan sekolah."]),

  Q("F104", "to1", 2, "Menurut UU No. 3 Tahun 2002 tentang Pertahanan Negara, pihak yang berwenang dan bertanggung jawab dalam pengelolaan sistem pertahanan negara adalah …",
    ["Menteri Pertahanan", "Panglima TNI", "Presiden", "Dewan Perwakilan Rakyat", "Dewan Pertahanan Nasional"], 2,
    "Pasal 13 ayat (1) UU No. 3 Tahun 2002: Presiden berwenang dan bertanggung jawab dalam pengelolaan sistem pertahanan negara, termasuk menetapkan kebijakan umum pertahanan negara.",
    ["Menteri Pertahanan memimpin kementerian dan menyelenggarakan kebijakan, tetapi kewenangan dan tanggung jawab pengelolaan sistem ada pada Presiden.", "Panglima TNI memimpin TNI, bukan pengelola sistem pertahanan negara secara keseluruhan.", "", "DPR memberi persetujuan untuk hal tertentu, misalnya pengerahan TNI, tetapi bukan pengelola sistem pertahanan.", "Dewan Pertahanan Nasional berfungsi sebagai penasihat Presiden."]),

  /* ---------- Tryout 2 ---------- */
  Q("R202", "to2", 2, "Fitri melihat temannya sering membagikan konten yang meremehkan Pancasila dan mengajak mengganti dasar negara. Sikap yang paling tepat adalah …",
    ["menegurnya secara terbuka di kolom komentar supaya pengikutnya tahu pandangan itu keliru", "melaporkan akunnya ke platform agar diblokir tanpa perlu berbicara dengannya", "membuat konten tandingan tentang Pancasila tanpa menyinggung temannya", "mengajaknya berdiskusi dengan data dan melapor ke pihak berwenang bila mengarah ke makar", "menjaga jarak darinya agar tidak ikut terpengaruh pandangan tersebut"], 3,
    "Langkah yang paling utuh adalah meluruskan lewat dialog yang menghormati orang itu, sambil tetap melapor ke pihak berwenang bila ajakannya sudah mengarah ke makar. Pilihan lain hanya menyentuh sebagian masalah.",
    ["Teguran terbuka mempermalukan dan biasanya membuat orang makin bertahan pada pandangannya.", "Memblokir akun tidak meluruskan pandangan teman itu, dan bila sudah mengarah ke makar, yang berwenang adalah aparat, bukan platform.", "Konten tandingan baik, tetapi tidak menyentuh teman yang sedang menyebarkan ajakan itu.", "", "Menjaga jarak membiarkan ajakan itu terus beredar."]),

  Q("R205", "to2", 2, "Nilai dasar bela negara \"sadar berbangsa dan bernegara\" paling tepat ditunjukkan oleh …",
    ["bangga memakai produk dalam negeri dan menjaga kelestarian lingkungan", "menaati peraturan serta norma agama, sosial, dan adat yang berlaku", "bersedia menyumbangkan tenaga ketika terjadi bencana", "menjaga kebugaran jasmani dan kecerdasan emosional", "menjadikan Pancasila pedoman dalam bersikap"], 1,
    "Kesadaran berbangsa dan bernegara antara lain diwujudkan dengan menaati peraturan serta norma agama, sosial, dan adat yang berlaku. Pilihan lain adalah indikator nilai dasar yang lain.",
    ["Bangga pada produk dalam negeri dan menjaga lingkungan adalah indikator cinta tanah air.", "", "Bersedia mengorbankan tenaga untuk sesama adalah indikator rela berkorban.", "Kebugaran dan kecerdasan emosional adalah indikator kemampuan awal bela negara.", "Menjadikan Pancasila pedoman adalah indikator setia pada Pancasila sebagai ideologi negara."]),

  Q("R206", "to2", 3, "Dalam bencana gempa, seorang pegawai dinas kesehatan yang sedang cuti segera bergabung dengan tim tanggap darurat setelah ada panggilan dari kantornya. Nilai dasar bela negara yang paling tecermin adalah …",
    ["cinta tanah air", "sadar berbangsa dan bernegara", "rela berkorban untuk bangsa dan negara", "kemampuan awal bela negara", "setia pada Pancasila sebagai ideologi negara"], 2,
    "Ia mengorbankan waktu cutinya dan tenaganya untuk keselamatan masyarakat. Itu inti nilai rela berkorban untuk bangsa dan negara.",
    ["Cinta tanah air lebih menekankan rasa memiliki, bangga, dan menjaga wilayah serta budaya.", "Sadar berbangsa dan bernegara lebih menekankan ketaatan pada hukum dan partisipasi sebagai warga.", "", "Kemampuan awal bela negara berkaitan dengan kesiapan fisik dan mental, bukan pengorbanan dalam peristiwa ini.", "Setia pada Pancasila berkaitan dengan keyakinan dan pengamalan Pancasila sebagai ideologi."]),

  Q("F204", "to2", 2, "Menurut UU No. 23 Tahun 2019, ancaman yang merupakan perpaduan antara ancaman militer dan ancaman nonmiliter disebut ancaman …",
    ["asimetris", "hibrida", "proksi", "konvensional", "multidimensi"], 1,
    "UU No. 23 Tahun 2019 membagi ancaman menjadi ancaman militer, ancaman nonmiliter, dan ancaman hibrida, yaitu gabungan keduanya.",
    ["Ancaman asimetris adalah istilah kajian strategi untuk lawan yang kekuatannya tidak seimbang, bukan kategori dalam UU ini.", "", "Perang proksi adalah istilah kajian strategi, bukan kategori ancaman dalam UU No. 23 Tahun 2019.", "Ancaman konvensional merujuk pada perang terbuka antartentara, bagian dari ancaman militer.", "Multidimensi menggambarkan dampak ancaman, bukan nama kategori ancaman dalam UU ini."]),

  /* ---------- Tryout 3 ---------- */
  Q("R303", "to3", 2, "Nilai dasar bela negara \"kemampuan awal bela negara\" paling tepat dibina melalui …",
    ["mengikuti pemilu dan menaati peraturan lalu lintas", "bangga memakai produk lokal dan menjaga kelestarian budaya Nusantara", "menyumbangkan waktu dan tenaga untuk kegiatan sosial", "menjaga kebugaran jasmani dan ketahanan mental", "mempelajari dan mengamalkan nilai-nilai Pancasila"], 3,
    "Kemampuan awal bela negara menyangkut kesiapan diri: sehat jasmani dan rohani, cerdas secara emosional, spiritual, dan intelektual, serta ulet dan tidak mudah menyerah.",
    ["Ikut pemilu dan taat aturan adalah indikator sadar berbangsa dan bernegara.", "Bangga produk lokal dan mengenal wilayah adalah indikator cinta tanah air.", "Menyumbangkan waktu dan tenaga adalah indikator rela berkorban.", "", "Mengamalkan Pancasila adalah indikator setia pada Pancasila sebagai ideologi negara."]),

  Q("R304", "to3", 3, "Di daerah perbatasan, sebagian warga lebih sering memakai mata uang negara tetangga dalam jual beli. Langkah pemerintah daerah yang paling sesuai dengan semangat bela negara adalah …",
    ["menetapkan denda daerah bagi warga yang bertransaksi dengan mata uang asing", "membuka tempat penukaran uang asing resmi agar kurs yang diterima warga lebih adil", "mempermudah akses barang, layanan perbankan, dan uang rupiah di daerah itu", "mengimbau warga beralih ke rupiah melalui pengumuman rutin di kantor desa", "menyerahkan urusan itu sepenuhnya kepada Bank Indonesia"], 2,
    "Warga memakai mata uang tetangga karena barang dan layanan dalam negeri sulit dijangkau. Kedaulatan rupiah paling efektif dijaga dengan menyelesaikan akar masalah itu, sejalan dengan kewajiban memakai rupiah di wilayah Indonesia.",
    ["Denda tidak menyelesaikan sebab warga memakai mata uang asing, dan sanksi soal kewajiban memakai rupiah sudah diatur undang-undang.", "Tempat penukaran justru memperlancar pemakaian mata uang asing dalam transaksi sehari-hari.", "", "Imbauan saja tidak mengubah keadaan bila rupiah dan barang dalam negeri tetap sulit didapat.", "Pemerintah daerah tetap punya peran dalam penyediaan akses barang dan layanan di wilayahnya."]),

  Q("F306", "to3", 2, "\"Melindungi, mengayomi, melayani masyarakat, serta menegakkan hukum.\" Menurut Pasal 30 ayat (4) UUD NRI 1945, tugas tersebut dijalankan oleh …",
    ["Tentara Nasional Indonesia sebagai alat negara", "Kepolisian Negara Republik Indonesia", "Komponen Cadangan pertahanan negara", "Satuan Polisi Pamong Praja (Satpol PP)", "Kejaksaan Republik Indonesia"], 1,
    "Pasal 30 ayat (4): Kepolisian Negara Republik Indonesia sebagai alat negara yang menjaga keamanan dan ketertiban masyarakat bertugas melindungi, mengayomi, melayani masyarakat, serta menegakkan hukum.",
    ["Tugas TNI dalam Pasal 30 ayat (3) adalah mempertahankan, melindungi, dan memelihara keutuhan serta kedaulatan negara.", "", "Komponen Cadangan disiapkan untuk memperbesar kekuatan TNI saat mobilisasi, tidak disebut dalam Pasal 30 ayat (4).", "Satpol PP menegakkan peraturan daerah, tidak diatur dalam Pasal 30 UUD.", "Kejaksaan menjalankan penuntutan, tidak diatur dalam Pasal 30 UUD."]),

  /* ---------- Tryout 4 ---------- */
  Q("F404", "to4", 2, "Kondisi dinamis bangsa Indonesia yang berisi keuletan dan ketangguhan untuk mengembangkan kekuatan nasional dalam menghadapi segala ancaman, gangguan, hambatan, dan tantangan disebut …",
    ["wawasan nusantara", "sistem pertahanan semesta", "politik luar negeri bebas aktif", "geopolitik Indonesia", "ketahanan nasional"], 4,
    "Itulah pengertian ketahanan nasional. Wawasan nusantara adalah cara pandangnya, sedangkan ketahanan nasional adalah kondisi yang hendak dicapai.",
    ["Wawasan nusantara adalah cara pandang bangsa tentang diri dan lingkungannya, bukan kondisi keuletan dan ketangguhan.", "Sistem pertahanan semesta adalah cara menyelenggarakan pertahanan, bukan kondisi dinamis bangsa.", "Politik bebas aktif adalah prinsip hubungan luar negeri.", "Geopolitik adalah ilmu atau cara pandang tentang ruang dan kekuasaan.", ""]),

  /* ---------- Tryout 5 ---------- */
  Q("R502", "to5", 2, "Seorang mahasiswa menolak mengikuti kegiatan pembinaan kesadaran bela negara di kampus karena menganggapnya kegiatan militer. Tanggapan yang paling tepat adalah …",
    ["kegiatan itu menanamkan nilai dasar bela negara, yang tidak hanya berupa kegiatan fisik", "pendapatnya dapat diterima karena keikutsertaan dalam bela negara bersifat sukarela", "kegiatan itu termasuk pelatihan Komponen Cadangan yang wajib bagi mahasiswa", "kegiatan itu termasuk wajib militer yang berlaku bagi warga berusia 18 tahun ke atas", "kegiatan itu tetap perlu diikuti karena diwajibkan oleh peraturan kampus"], 0,
    "Pembinaan kesadaran bela negara di lingkup pendidikan menanamkan nilai dasar bela negara, bukan latihan militer. Ikut serta dalam bela negara adalah hak sekaligus kewajiban warga (Pasal 27 ayat (3)); yang bersifat sukarela adalah keanggotaan Komponen Cadangan.",
    ["", "Bela negara adalah hak dan kewajiban; yang sukarela adalah menjadi anggota Komponen Cadangan.", "Komponen Cadangan diikuti secara sukarela dan melalui seleksi, bukan kewajiban mahasiswa.", "Indonesia tidak memberlakukan wajib militer umum bagi warga berusia 18 tahun.", "Alasannya bukan sekadar aturan kampus; yang perlu diluruskan adalah anggapan bahwa bela negara hanya kegiatan militer."]),

  Q("R506", "to5", 3, "Ketahanan energi dipandang sebagai bagian dari pertahanan negara. Alasan yang paling tepat adalah …",
    ["energi termasuk alat utama sistem senjata yang dikelola TNI", "ketergantungan pada energi impor membuat negara rentan saat krisis", "seluruh sumber energi nasional wajib dikuasai Kementerian Pertahanan", "pengamanan pasokan energi negara merupakan tugas utama Komponen Cadangan", "kenaikan harga energi dunia tergolong ancaman militer"], 1,
    "Energi menggerakkan ekonomi, layanan publik, dan alat pertahanan. Negara yang bergantung pada impor energi mudah ditekan pihak luar saat krisis, sehingga ketahanan energi adalah bagian dari ketahanan dan pertahanan negara.",
    ["Alat utama sistem senjata (alutsista) adalah persenjataan, bukan sumber energi.", "", "Sumber daya alam dikuasai negara untuk kemakmuran rakyat (Pasal 33), bukan khusus oleh Kementerian Pertahanan.", "Komponen Cadangan disiapkan untuk memperbesar kekuatan TNI saat mobilisasi, bukan mengamankan pasokan energi sehari-hari.", "Gejolak harga energi termasuk ancaman nonmiliter berdimensi ekonomi."]),

  Q("F504", "to5", 3, "Menurut UU No. 3 Tahun 2002, dalam menetapkan kebijakan umum pertahanan negara Presiden dibantu oleh dewan yang berfungsi sebagai penasihat, yaitu …",
    ["Dewan Pertimbangan Presiden", "Lembaga Ketahanan Nasional", "Dewan Pertahanan Nasional", "Badan Intelijen Negara", "Komisi I DPR"], 2,
    "Pasal 15 UU No. 3 Tahun 2002: dalam menetapkan kebijakan umum pertahanan negara, Presiden dibantu Dewan Pertahanan Nasional yang berfungsi sebagai penasihat Presiden.",
    ["Dewan Pertimbangan Presiden memberi pertimbangan umum kepada Presiden, bukan dewan yang ditetapkan UU Pertahanan Negara.", "Lemhannas adalah lembaga pendidikan dan pengkajian ketahanan nasional.", "", "BIN menyelenggarakan fungsi intelijen.", "Komisi I DPR adalah alat kelengkapan DPR yang mengawasi bidang pertahanan, bukan penasihat Presiden."]),

  Q("F505", "to5", 2, "Salah satu syarat warga negara untuk mendaftar sebagai calon Komponen Cadangan adalah berusia …",
    ["17 sampai 30 tahun", "18 sampai 35 tahun", "18 sampai 40 tahun", "21 sampai 35 tahun", "18 sampai 48 tahun"], 1,
    "Calon Komponen Cadangan dari unsur warga negara harus berusia paling rendah 18 tahun dan paling tinggi 35 tahun. Usia 48 tahun adalah batas akhir masa pengabdian anggota Komponen Cadangan.",
    ["Batas bawahnya 18 tahun dan batas atasnya 35 tahun.", "", "Batas atas usia pendaftaran adalah 35 tahun.", "Batas bawah usia pendaftaran adalah 18 tahun.", "Usia 48 tahun adalah batas masa pengabdian, bukan batas usia mendaftar."]),

  /* ---------- Tryout 6 ---------- */
  Q("R602", "to6", 2, "Instansi Anda mewajibkan pegawai memakai aplikasi pesan yang dikelola pemerintah untuk komunikasi dinas yang bersifat rahasia. Tujuan utama kebijakan ini adalah …",
    ["memperkuat industri aplikasi nasional dengan memakai produk dalam negeri", "menjaga keseragaman sarana komunikasi agar koordinasi antarunit lebih cepat", "memudahkan pengarsipan percakapan dinas untuk keperluan audit", "menjaga keamanan informasi negara dari penyadapan dan kebocoran", "mengurangi biaya langganan aplikasi berbayar di instansi"], 3,
    "Kata kuncinya \"komunikasi dinas yang bersifat rahasia\". Kebijakan itu terutama melindungi informasi negara dari penyadapan dan kebocoran. Manfaat lain bisa saja ada, tetapi bukan tujuan utamanya.",
    ["Mendukung produk lokal bisa menjadi manfaat tambahan, bukan alasan utama untuk komunikasi rahasia.", "Koordinasi lebih cepat bisa didapat dengan aplikasi apa pun; ini bukan alasan khusus untuk informasi rahasia.", "Pengarsipan memang penting, tetapi kebijakan ini menekankan kerahasiaan.", "", "Penghematan biaya bukan alasan yang terkait dengan sifat rahasia informasi."]),

  Q("R606", "to6", 3, "Bela negara di era digital menuntut warga memiliki literasi digital. Alasan yang paling tepat adalah …",
    ["literasi digital menjadi syarat pendaftaran Komponen Cadangan matra siber", "warga wajib melaporkan serangan siber yang dialaminya kepada TNI", "disinformasi dan serangan siber langsung menyasar warga sipil", "warga perlu mampu membalas propaganda negara lain di media sosial", "literasi digital termasuk materi pelatihan dasar kemiliteran bagi warga"], 2,
    "Disinformasi, penipuan, dan serangan siber menyasar warga sipil secara langsung. Warga yang melek digital tidak mudah dipecah belah atau dimanfaatkan, sehingga ikut menjaga ketahanan bangsa.",
    ["Tidak ada ketentuan syarat literasi digital semacam itu untuk Komponen Cadangan.", "Insiden siber dilaporkan ke lembaga yang berwenang di bidang siber, misalnya BSSN; tidak ada kewajiban warga melapor ke TNI.", "", "Literasi digital dipakai untuk mengenali dan menangkal informasi keliru, bukan untuk balas-membalas propaganda.", "Pelatihan dasar kemiliteran khusus untuk calon Komponen Cadangan, bukan program literasi digital."]),

  Q("F604", "to6", 2, "Menurut UU No. 23 Tahun 2019, pembinaan kesadaran bela negara diselenggarakan di lingkup …",
    ["pendidikan, masyarakat, dan pekerjaan", "pendidikan, militer, dan pemerintahan", "keluarga, sekolah, dan tempat ibadah", "pusat, provinsi, dan kabupaten/kota", "darat, laut, dan udara"], 0,
    "Pasal 7 ayat (2) UU No. 23 Tahun 2019: pembinaan kesadaran bela negara diselenggarakan di lingkup pendidikan, masyarakat, dan pekerjaan.",
    ["", "Lingkup militer bukan salah satu lingkup pembinaan kesadaran bela negara dalam UU ini.", "Keluarga dan tempat ibadah memang tempat menanamkan nilai, tetapi bukan pembagian lingkup dalam UU ini.", "Itu pembagian tingkat pemerintahan, bukan lingkup pembinaan kesadaran bela negara.", "Darat, laut, dan udara adalah matra pertahanan, bukan lingkup pembinaan kesadaran bela negara."]),

  Q("F605", "to6", 3, "Menurut UU No. 3 Tahun 2002, pengerahan kekuatan TNI oleh Presiden untuk menghadapi ancaman bersenjata harus mendapat persetujuan …",
    ["Menteri Pertahanan", "Dewan Perwakilan Rakyat", "Majelis Permusyawaratan Rakyat", "Dewan Pertahanan Nasional", "Mahkamah Konstitusi"], 1,
    "Pasal 14 ayat (2) UU No. 3 Tahun 2002: pengerahan kekuatan TNI untuk menghadapi ancaman bersenjata harus mendapat persetujuan DPR. Dalam keadaan memaksa, Presiden dapat langsung mengerahkan, lalu dalam 2 × 24 jam mengajukan persetujuan kepada DPR.",
    ["Menteri Pertahanan adalah pembantu Presiden, bukan pemberi persetujuan.", "", "MPR tidak memberi persetujuan pengerahan TNI.", "Dewan Pertahanan Nasional hanya berfungsi sebagai penasihat Presiden.", "Mahkamah Konstitusi tidak berwenang menyetujui pengerahan pasukan."]),

  /* ---------- Latihan (faktual) ---------- */
  Q("L31", "latihan", 2, "Menurut UU No. 23 Tahun 2019, masa pengabdian anggota Komponen Cadangan berakhir paling lambat pada usia …",
    ["35 tahun", "40 tahun", "45 tahun", "48 tahun", "58 tahun"], 3,
    "Masa pengabdian anggota Komponen Cadangan paling lama sampai usia 48 tahun. Jangan tertukar dengan batas usia mendaftar, yaitu 18–35 tahun.",
    ["35 tahun adalah batas atas usia mendaftar, bukan akhir masa pengabdian.", "Bukan 40 tahun; batasnya 48 tahun.", "Bukan 45 tahun; batasnya 48 tahun.", "", "Bukan 58 tahun; masa pengabdian Komponen Cadangan berakhir paling lambat usia 48 tahun."]),

  Q("L32", "latihan", 2, "Menurut UU No. 23 Tahun 2019, Komponen Pendukung terdiri atas …",
    ["TNI, Polri, Komponen Cadangan, serta warga terlatih yang ditetapkan Menteri Pertahanan", "warga negara, sumber daya alam, sumber daya buatan, serta sarana dan prasarana nasional", "matra darat, matra laut, dan matra udara beserta sarana dan prasarana militernya", "kementerian, lembaga, pemerintah daerah, serta badan usaha milik negara", "sumber daya manusia, anggaran pertahanan, serta industri pertahanan nasional"], 1,
    "Pasal 17 ayat (1) UU No. 23 Tahun 2019: Komponen Pendukung terdiri atas warga negara, sumber daya alam, sumber daya buatan, serta sarana dan prasarana nasional.",
    ["TNI adalah komponen utama, Polri alat negara di bidang keamanan, dan Komponen Cadangan komponen tersendiri.", "", "Matra darat, laut, dan udara adalah pembagian angkatan, bukan isi Komponen Pendukung.", "Itu unsur penyelenggara pemerintahan, bukan isi Komponen Pendukung.", "Rincian ini tidak sesuai dengan Pasal 17 ayat (1); anggaran dan industri pertahanan bukan unsur Komponen Pendukung yang disebut di sana."]),

  Q("L33", "latihan", 1, "Menurut Pasal 30 ayat (3) UUD NRI 1945, Tentara Nasional Indonesia terdiri atas …",
    ["prajurit aktif dan prajurit cadangan", "Angkatan Darat, Angkatan Laut, Angkatan Udara, dan Kepolisian", "Komponen Utama, Komponen Cadangan, dan Komponen Pendukung", "Angkatan Darat, Angkatan Laut, dan Korps Marinir", "Angkatan Darat, Angkatan Laut, dan Angkatan Udara"], 4,
    "Pasal 30 ayat (3): TNI terdiri atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara sebagai alat negara yang bertugas mempertahankan, melindungi, dan memelihara keutuhan dan kedaulatan negara.",
    ["Pembagian itu tidak disebut dalam Pasal 30 ayat (3).", "Sejak perubahan UUD, Polri terpisah dari TNI dan diatur dalam Pasal 30 ayat (4).", "Itu komponen pertahanan negara, bukan susunan TNI.", "Korps Marinir adalah bagian dari Angkatan Laut.", ""]),

  Q("L34", "latihan", 2, "Menurut UU No. 3 Tahun 2002, hakikat pertahanan negara adalah segala upaya pertahanan yang bersifat …",
    ["semesta", "sentralistik", "ofensif", "konvensional", "sektoral"], 0,
    "Pasal 2 UU No. 3 Tahun 2002: hakikat pertahanan negara adalah segala upaya pertahanan bersifat semesta, yang didasarkan pada kesadaran atas hak dan kewajiban warga negara serta keyakinan pada kekuatan sendiri.",
    ["", "Pertahanan Indonesia melibatkan seluruh warga, wilayah, dan sumber daya, bukan terpusat pada satu pihak.", "Pertahanan Indonesia tidak dirumuskan sebagai upaya menyerang.", "Pertahanan semesta tidak terbatas pada perang terbuka antartentara.", "Pertahanan semesta melibatkan semua sektor, bukan sektor tertentu saja."]),

  Q("L35", "latihan", 2, "Melalui Keputusan Presiden No. 2 Tahun 2022, tanggal 1 Maret ditetapkan sebagai Hari Penegakan Kedaulatan Negara untuk memperingati …",
    ["Pertempuran Surabaya", "Serangan Umum 1 Maret 1949 di Yogyakarta", "Agresi Militer Belanda II", "berdirinya Pemerintahan Darurat Republik Indonesia", "Konferensi Meja Bundar"], 1,
    "Keppres No. 2 Tahun 2022 menetapkan 1 Maret sebagai Hari Penegakan Kedaulatan Negara, mengenang Serangan Umum 1 Maret 1949 di Yogyakarta yang menunjukkan kepada dunia bahwa Republik Indonesia masih ada.",
    ["Pertempuran Surabaya (10 November 1945) diperingati sebagai Hari Pahlawan.", "", "Agresi Militer Belanda II terjadi 19 Desember 1948 dan justru memicu lahirnya PDRI.", "Berdirinya PDRI pada Desember 1948 diperingati sebagai Hari Bela Negara setiap 19 Desember.", "KMB berlangsung di Den Haag pada 1949 dan menghasilkan pengakuan kedaulatan."])
  ]);
})();
