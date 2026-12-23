/* Ringkasan materi dan cara cepat. Setiap contoh angka di sini diuji otomatis
   (lihat tests/) supaya jawabannya pasti benar. */
/* v1.18: kamus label jebakan yang dipakai di awal alasan pilihan salah pada soal kasus TWK (dipakai keempat aspek TWK) */
var KAMUS_JEBAKAN_TWK = { tabel: { kolom: ["Label di alasan", "Artinya", "Cara mengecek"], baris: [
  ["Setengah jalan", "Sebagian langkahnya benar, tetapi inti masalah di soal belum selesai.", "Apakah seluruh persoalan di soal terjawab?"],
  ["Berlebihan", "Melebihi yang perlu: melarang total, menghukum di luar aturan, menolak semua.", "Apakah tindakannya sebanding dengan masalahnya?"],
  ["Pelaku keliru", "Keputusan diserahkan kepada pihak yang tidak berwenang.", "Siapa yang berwenang menurut aturan?"],
  ["Niat baik, cara keliru", "Tujuannya baik, tetapi caranya melanggar aturan atau merugikan.", "Nilai tujuan dan caranya sekaligus."],
  ["Menawar aturan", "Mencari alasan agar aturan boleh dilanggar, misalnya nilainya kecil atau sudah diizinkan atasan.", "Apakah aturannya memuat pengecualian itu?"],
  ["Aturan yang berdekatan / tertukar", "Memakai pasal, lembaga, atau ketentuan yang mirip, tetapi bukan untuk kasus itu.", "Cocokkan kata kunci kasus dengan isi aturannya."],
  ["Aturan disalahpahami / terlewat", "Salah membaca isi aturan, atau lupa satu ketentuannya.", "Baca ulang bunyi aturannya sampai akhir."],
  ["Menjawab hal lain / menjawab dasarnya", "Isinya benar, tetapi tidak menjawab pertanyaan di soal.", "Sambungkan pilihan itu ke kalimat pertanyaannya."],
  ["Menunda masalah / terlambat", "Penyelesaian ditunda, atau dilakukan setelah keadaan memburuk.", "Apakah ada alasan sah untuk menunggu?"],
  ["Mengobati gejala", "Yang ditangani akibatnya, bukan penyebabnya.", "Apa penyebab masalah di soal?"],
  ["Pasif / menghindar", "Diam, menunggu pihak lain, atau keluar dari masalah.", "Apakah ada yang bisa dilakukan sesuai perannya?"],
  ["Seremonial", "Upacara, spanduk, lomba, atau imbauan tanpa menyelesaikan masalah.", "Apakah keadaan berubah setelah kegiatan itu?"],
  ["Cakupan terlalu sempit", "Hanya sebagian pihak, bidang, atau wilayah yang tersentuh.", "Siapa yang tertinggal?"],
  ["Mengutamakan kelompok", "Alasannya asal suku, agama, daerah, marga, atau pilihan politik.", "Apakah ukurannya kemampuan, kebutuhan, atau aturan?"],
  ["Konteks zaman tertukar", "Meniru cara dalam peristiwa sejarah, atau memakai aturan lama untuk masa kini.", "Pisahkan semangatnya dari caranya."],
  ["Nilai yang tertukar", "Menyebut nilai atau prinsip yang memang ada, tetapi bukan yang paling menonjol.", "Apa yang dipertahankan atau diperjuangkan tokohnya?"],
  ["Salah saluran", "Memakai media sosial atau jalur tidak resmi, padahal ada saluran resmi.", "Saluran mana yang menindaklanjuti dan melindungi?"],
  ["Menyelesaikan sendiri", "Mengambil alih penyelidikan atau penindakan yang menjadi tugas pihak berwenang.", "Apakah itu wewenang orang dalam kasus?"],
  ["Terselubung", "Tampak patuh, tetapi tujuannya tetap sama: diskriminasi, manipulasi, pungutan, atau paksaan terselubung.", "Apa akibat nyatanya bagi orang yang dirugikan?"]
] } };
window.MATERI = {
  penalaran_induktif: {
    judul: "Penalaran induktif",
    baru: "Materi baru di kisi-kisi SKD 2026. Analogi kata tidak lagi tercantum.",
    inti: "Penalaran induktif menarik kesimpulan umum dari beberapa contoh atau data. Kesimpulannya bersifat \"kemungkinan besar benar\", bukan pasti. Soalnya menguji apakah kamu bisa menemukan pola yang sama di semua data, lalu merumuskan kesimpulan yang tidak melampaui data itu.",
    bentuk: [
      "Kesimpulan yang paling didukung oleh data atau pengamatan.",
      "Pernyataan yang paling memperkuat atau paling melemahkan suatu kesimpulan.",
      "Prinsip umum dari beberapa kasus, lalu penerapannya pada kasus baru.",
      "Tren dari tabel atau deret data.",
      "Pernyataan yang TIDAK didukung data (soal \"KECUALI\")."
    ],
    bentukCatatan: "Daftar ini perkiraan kami dari definisi resmi di KepmenPANRB 674/2026. BKN belum merilis contoh soal resmi untuk sub-materi ini.",
    langkah: [
      ["Cari kesamaan", "Apa yang sama di semua contoh yang hasilnya serupa, dan apa yang berbeda di contoh yang hasilnya lain?"],
      ["Batasi kesimpulan", "Kesimpulan hanya berlaku untuk wilayah, waktu, dan kelompok yang diamati. \"Di kota itu\" lebih aman daripada \"di Indonesia\"."],
      ["Coret yang melampaui data", "Buang pilihan yang menyebut sebab yang tidak ada di data, menilai sikap orang, atau meramal dengan pasti."],
      ["Untuk soal memperkuat/melemahkan", "Melemahkan: cari penjelasan lain (faktor yang terjadi bersamaan, sampel yang tidak mewakili, tren umum). Memperkuat: cari yang menyingkirkan penjelasan lain atau menunjukkan hubungan langsung."]
    ],
    jebakan: [
      ["Berjalan bersama belum tentu sebab-akibat", "Dua hal yang naik bersamaan bisa sama-sama dipengaruhi faktor ketiga."],
      ["Sampel tidak mewakili", "Survei di grup pencinta buku tidak menggambarkan minat baca semua orang."],
      ["Persentase bukan jumlah", "15% di kecamatan kecil bisa lebih sedikit orangnya daripada 6% di kecamatan besar."],
      ["Benar di dunia nyata, tapi tidak ada di data", "Pilihan seperti ini tetap salah, karena soal menanyakan apa yang didukung data."]
    ],
    tips: [
      { tip: "Waspadai kata mutlak: semua, pasti, satu-satunya, selalu (untuk masa depan).", batas: "Berlaku untuk soal \"kesimpulan yang paling didukung\". Di soal KECUALI atau \"TIDAK dapat ditarik\", jawabannya justru sering pilihan berkata mutlak, karena yang dicari kesimpulan yang berlebihan. Di soal memperkuat/melemahkan, kata seperti \"hanya\" atau \"hampir semua\" bisa muncul di jawaban benar, karena isinya fakta tambahan, bukan kesimpulan. \"Semua kota yang diamati\" juga bisa benar kalau datanya memang mencakup semua kota itu." },
      { tip: "Pilihan yang paling \"sederhana dan hati-hati\" sering yang paling didukung.", batas: "Tetap cek: pilihan yang terlalu lemah atau tidak menyentuh pertanyaan juga salah." },
      { tip: "Pada soal KECUALI, cari satu pilihan yang menambahkan hal baru di luar data.", batas: "Biasanya empat pilihan lain hanya menyusun ulang isi data." }
    ]
  },

  nasionalisme: {
    judul: "Nasionalisme",
    judulLangkah: "Pokok materi",
    inti: [
      { intinya: "Nasionalisme Pancasila adalah cinta tanah air yang tidak merendahkan bangsa lain dan tidak mengutamakan suku, agama, atau daerah sendiri di atas kepentingan bangsa." },
      "Soal TWK menguji pengetahuan sejarah dan simbol negara, serta penerapan sikap ini dalam kasus sehari-hari. Banyak soal kasus memakai pengecoh yang terdengar benar, jadi pelajari juga bagian jebakan di bawah."
    ],
    langkah: [
      ["Istilah yang sering dipertukarkan", { tabel: { kolom: ["Istilah", "Artinya"], baris: [
        ["Patriotisme", "Rela berkorban untuk bangsa."],
        ["Chauvinisme (KBBI: sauvinisme)", "Cinta bangsa berlebihan sampai merendahkan bangsa lain. Prinsip \"benar atau salah, negaraku tetap dibela\" termasuk chauvinistik."],
        ["Primordialisme", "Keterikatan berlebihan pada suku, agama, atau daerah asal."],
        ["Etnosentrisme", "Menilai budaya kelompok lain dengan ukuran budaya sendiri, sehingga budaya lain dianggap lebih rendah."],
        ["Xenosentrisme", "Mengagungkan budaya bangsa lain dan memandang rendah budaya bangsa sendiri."],
        ["Kosmopolitanisme", "Memandang diri sebagai warga dunia sehingga kurang memperhatikan kepentingan bangsa sendiri."]
      ] } }],
      ["Tonggak pergerakan nasional", { linimasa: [
        ["20 Mei 1908", "Budi Utomo berdiri, didirikan pelajar STOVIA dan digerakkan Soetomo atas gagasan Wahidin Sudirohusodo. Kini diperingati sebagai Hari Kebangkitan Nasional."],
        ["1912", "Indische Partij berdiri, dipimpin Tiga Serangkai."],
        ["1915", "Tri Koro Dharmo berdiri, kemudian berganti nama menjadi Jong Java."],
        ["1925", "Perhimpunan Indonesia (mahasiswa di Belanda) mengeluarkan Manifesto Politik."],
        ["1926", "Kongres Pemuda I, diketuai Mohammad Tabrani."],
        ["28 Oktober 1928", "Kongres Pemuda II, diketuai Soegondo Djojopoespito. Rumusan ikrarnya ditulis Mohammad Yamin, dan lagu Indonesia Raya pertama kali diperdengarkan."]
      ] }, { daftar: [
        ["Sarekat Dagang Islam:", "didirikan Haji Samanhudi untuk memperjuangkan kepentingan pedagang bumiputra."],
        ["Ikrar ketiga Sumpah Pemuda:", "\"menjunjung bahasa persatuan\", bukan \"mengaku berbahasa satu\". Menjunjung berarti mengutamakan, bukan menghapus bahasa daerah."]
      ] }],
      ["Sekitar Proklamasi dan mempertahankan kemerdekaan", { linimasa: [
        ["16 Agustus 1945", "Peristiwa Rengasdengklok: golongan muda mendesak proklamasi segera tanpa menunggu Jepang. Malam harinya, naskah Proklamasi dirumuskan di rumah Laksamana Maeda, Jakarta."],
        ["17 Agustus 1945", "Proklamasi di Jalan Pegangsaan Timur 56. Naskahnya diketik Sayuti Melik, dan Bendera Pusaka dijahit Fatmawati."],
        ["19 September 1945", "Rapat raksasa di Lapangan Ikada menunjukkan dukungan rakyat kepada pemerintah Republik. Soekarno berpidato singkat, lalu massa bubar dengan tertib."],
        ["22 Oktober 1945", "Resolusi Jihad yang dipelopori KH Hasyim Asy'ari menyerukan umat Islam ikut mempertahankan kemerdekaan. Tanggal ini kini diperingati sebagai Hari Santri."],
        ["10 November 1945", "Pertempuran Surabaya, diperingati sebagai Hari Pahlawan."],
        ["1946", "Perjanjian Linggarjati: Belanda mengakui secara de facto wilayah RI atas Jawa, Sumatra, dan Madura."],
        ["1948", "Perjanjian Renville mempersempit wilayah RI."],
        ["27 Desember 1949", "Pengakuan kedaulatan sebagai hasil Konferensi Meja Bundar (KMB) di Den Haag."],
        ["1955", "Konferensi Asia Afrika di Bandung menggalang solidaritas bangsa-bangsa yang memperjuangkan kemerdekaan."]
      ] }],
      ["Simbol negara dan bahasa (UU No. 24 Tahun 2009)", { judul: "Bendera Negara", daftar: [
        "Ukurannya lebar 2/3 dari panjang (2 : 3).",
        "Dikibarkan setengah tiang sebagai tanda berkabung.",
        "Dilarang dikibarkan bila rusak, robek, luntur, kusut, atau kusam.",
        "Dilarang dipakai untuk reklame atau iklan komersial, dan dilarang ditulisi atau ditempeli tanda apa pun."
      ] }, { judul: "Bahasa Indonesia wajib dipakai untuk", daftar: [
        "Komunikasi resmi di lingkungan kerja pemerintah dan swasta.",
        "Forum yang bersifat nasional, dan forum internasional yang diselenggarakan di Indonesia.",
        "Nama gedung, jalan, dan lembaga milik warga negara atau badan hukum Indonesia.",
        "Informasi tentang produk barang atau jasa yang beredar di Indonesia. Informasi itu boleh dilengkapi bahasa daerah atau bahasa asing."
      ] }],
      ["Aturan lain yang sering dipakai di soal kasus", { daftar: [
        ["UU No. 40 Tahun 2008:", "melarang tindakan yang membedakan, membatasi, atau mengecualikan orang karena ras dan etnis sehingga haknya di bidang sipil, politik, ekonomi, sosial, dan budaya berkurang."],
        ["Pasal 32 ayat (2) UUD NRI 1945:", "negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional."]
      ] }],
      ["Konsep yang sering muncul", { daftar: [
        ["Trisakti (Soekarno):", "berdaulat dalam politik, berdikari dalam ekonomi, berkepribadian dalam kebudayaan. Berdikari berarti memperkuat kemampuan sendiri, bukan menutup diri."],
        ["Akulturasi:", "perpaduan dua budaya tanpa menghilangkan ciri masing-masing, misalnya Menara Kudus."],
        ["Nasionalisme dan internasionalisme:", "dalam pidato 1 Juni 1945, Soekarno menegaskan internasionalisme hanya tumbuh subur bila berakar pada nasionalisme. Nasionalisme Pancasila terbuka terhadap dunia."],
        ["Mengakui kesalahan bangsa sendiri:", "nasionalisme Pancasila tidak membela kesalahan demi gengsi."]
      ] }],
      ["Cara membaca soal kasus", { urut: [
        "Sambungkan setiap pilihan ke kalimat soal. Pilihan yang tidak menjawab pertanyaannya, walaupun isinya benar, bukan jawaban.",
        "Cari frasa penentu di soal, misalnya \"rekam jejak setara\", \"tanpa menghilangkan ciri aslinya\", atau \"diduga\". Frasa itu biasanya menunjuk jawabannya.",
        "Buang pilihan yang merendahkan pihak lain atau menutup diri, lalu buang pilihan yang memuja asing atau mengutamakan kelompok.",
        "Dari sisa pilihan, pilih yang menyelesaikan masalah dengan cara yang sah dan menjaga persatuan, bukan yang hanya menunda atau sekadar seremonial."
      ] }]
    ],
    jebakanJudul: "Jebakan di soal kasus dan cara menghindarinya",
    jebakanPengantar: "Jebakan yang paling sering muncul di aspek ini. Label di awal alasan pilihan salah pada soal latihan memakai nama-nama di kamus jebakan di bawahnya.",
    kamus: KAMUS_JEBAKAN_TWK,
    jebakan: [
      ["Berlebihan", "Terdengar sangat nasionalis, tetapi merendahkan bangsa lain, menolak semua yang asing, atau melarang secara total. Contoh: membela atlet yang terbukti curang demi nama bangsa.", "Tanyakan apakah pilihan itu merendahkan pihak lain atau menutup diri. Nasionalisme Pancasila tegas, tetapi tetap terbuka dan mau mengakui kesalahan."],
      ["Memuja asing", "Menganggap yang asing pasti lebih baik, atau menunggu pengakuan dari luar negeri baru menghargai budaya sendiri.", "Cari kata seperti \"pasti lebih ahli\" atau \"setelah diakui dunia\". Ukurannya mutu dan rekam jejak yang dinilai sama, bukan asal usul."],
      ["Mengutamakan kelompok", "Alasan pilihannya adalah suku, marga, agama, atau daerah. Termasuk versi halusnya: memilih kelompok lain supaya terlihat adil.", "Bila alasan pilihan adalah asal kelompok, ke arah mana pun, hampir pasti salah. Ukuran yang benar adalah program, kemampuan, atau kebutuhan."],
      ["Diskriminasi terselubung", "Syarat yang tampak netral, tetapi tujuannya tetap menyaring kelompok tertentu, misalnya syarat bahasa daerah yang tidak dibutuhkan pekerjaan.", "Tanyakan apakah syarat itu benar-benar dibutuhkan. Kalau tidak, syarat itu hanya cara lain untuk membedakan perlakuan."],
      ["Konteks zaman tertukar", "Meniru cara dalam peristiwa sejarah, bukan semangatnya. Contoh: meniru keanggotaan Budi Utomo yang awalnya terbatas, atau memaksakan kehendak dengan alasan meneladani golongan muda.", "Pisahkan semangat yang diteladani dari cara yang bergantung pada zamannya. Kata kunci sejarah di soal biasanya menunjuk semangatnya."],
      ["Niat baik, cara keliru", "Tujuannya baik, tetapi caranya melanggar aturan atau merugikan, misalnya membeli produk lokal di bawah standar dengan uang negara.", "Nilai tujuan dan caranya sekaligus. Jawaban terbaik memenuhi keduanya."],
      ["Pasif atau seremonial", "Diam, menghindar, menunggu pihak lain, atau hanya membuat upacara, spanduk, dan lomba tanpa menyelesaikan masalahnya.", "Pilih tindakan yang menjawab penyebab masalah. Peringatan dan kampanye baik, tetapi jarang menjadi jawaban soal kasus."],
      ["Setengah jalan", "Sebagian sudah benar, tetapi masalah intinya dibiarkan. Contoh: pemilihan tetap dilanjutkan, tetapi alasan penolakan yang diskriminatif tidak diluruskan.", "Periksa apakah pilihan itu menyelesaikan seluruh persoalan di soal, bukan hanya sebagian."]
    ],
    tips: [
      { tip: "Dalam soal kasus, coret dulu pilihan yang jelas melanggar aturan atau merendahkan pihak lain.", batas: "Di soal yang sulit, semua pilihan bisa terdengar baik. Setelah itu, bandingkan mana yang menyelesaikan masalah dengan cara yang sah, bukan mana yang kalimatnya paling panjang." },
      { tip: "Kalau soal menyebut peristiwa sejarah, cari semangat yang ditanyakan, lalu terapkan pada kasus sekarang.", batas: "Pilihan yang meniru bentuk peristiwanya secara harfiah hampir selalu jebakan." }
    ]
  },
  integritas: {
    judul: "Integritas",
    judulLangkah: "Pokok materi",
    inti: [
      { intinya: "Integritas adalah keselarasan antara nilai, ucapan, dan perbuatan, termasuk saat tidak diawasi." },
      "Soal TWK integritas banyak berbentuk kasus: gratifikasi, konflik kepentingan, kejujuran data, penyalahgunaan fasilitas, dan pelaporan pelanggaran. Pengecohnya sering berupa cara yang tampak jujur, tetapi melewati aturan."
    ],
    langkah: [
      ["Gratifikasi", { daftar: [
        "Pemberian dalam arti luas (uang, barang, diskon, tiket, fasilitas). Yang bermasalah adalah yang berhubungan dengan jabatan.",
        "Gratifikasi yang berhubungan dengan jabatan dan berlawanan dengan kewajiban atau tugas wajib ditolak (Peraturan KPK No. 2 Tahun 2019 sebagaimana telah diubah dengan Peraturan KPK No. 1 Tahun 2026). Penolakan itu boleh dilaporkan, tetapi tidak wajib.",
        "Bila tidak bisa ditolak atau sudah telanjur diterima, wajib dilaporkan kepada KPK paling lambat 30 hari kerja sejak diterima (Pasal 12C UU No. 20 Tahun 2001), bisa juga lewat Unit Pengendalian Gratifikasi (UPG) di instansi. Bila dilaporkan tepat waktu, tidak dianggap suap.",
        "KPK yang menetapkan statusnya: menjadi milik penerima atau milik negara.",
        "PNS juga dilarang menerima hadiah yang berhubungan dengan jabatan atau pekerjaannya (PP No. 94 Tahun 2021).",
        "Diskon, hadiah undian, atau suvenir yang berlaku umum dan tidak terkait kedinasan tidak wajib dilaporkan."
      ] }, { tabel: { kolom: ["Nilai gratifikasi", "Siapa yang membuktikan (Pasal 12B)"], baris: [
        ["Rp10 juta atau lebih", "Penerima harus membuktikan bahwa pemberian itu bukan suap."],
        ["Di bawah Rp10 juta", "Penuntut umum yang membuktikan."]
      ] } }, { catatan: "Angka Rp10 juta mengatur siapa yang membuktikan, bukan batas boleh menerima. Suap ada kesepakatan imbalan; gratifikasi tidak harus ada." }],
      ["Konflik kepentingan", { daftar: [
        "Keadaan ketika kepentingan pribadi bisa memengaruhi keputusan jabatan, misalnya keluarga ikut lelang, seleksi, atau banding.",
        "Pasal 42 UU No. 30 Tahun 2014: pejabat yang berpotensi memiliki konflik kepentingan dilarang menetapkan atau melakukan keputusan.",
        "Sikap yang benar: memberi tahu atasan dan tidak ikut memutuskan. Larangan berlaku karena potensinya, bukan karena niatnya."
      ] }],
      ["KKN", { tabel: { kolom: ["Istilah", "Artinya"], baris: [
        ["Korupsi", "Menyalahgunakan wewenang atau keuangan negara."],
        ["Kolusi", "Persekongkolan yang melawan hukum."],
        ["Nepotisme", "Penyelenggara negara secara melawan hukum menguntungkan keluarga atau kroninya. Keluarga pejabat yang ikut seleksi terbuka tanpa campur tangan pejabat itu bukan nepotisme."]
      ] } }],
      ["Nilai dasar ASN (BerAKHLAK)", { tabel: { kolom: ["Nilai", "Maknanya"], baris: [
        ["Berorientasi pelayanan", "Komitmen memberi pelayanan prima demi kepuasan masyarakat."],
        ["Akuntabel", "Bertanggung jawab atas kepercayaan yang diberikan."],
        ["Kompeten", "Terus belajar dan mengembangkan kapabilitas."],
        ["Harmonis", "Saling peduli dan menghargai perbedaan."],
        ["Loyal", "Berdedikasi dan mengutamakan kepentingan bangsa dan negara, termasuk menjaga nama baik instansi. Menjaga nama baik tidak berarti menutupi pelanggaran."],
        ["Adaptif", "Terus berinovasi dan antusias menghadapi perubahan."],
        ["Kolaboratif", "Membangun kerja sama yang sinergis."]
      ] } }, { judul: "Sembilan nilai antikorupsi KPK", daftar: ["Jujur, peduli, mandiri, disiplin, tanggung jawab, kerja keras, sederhana, berani, adil."] }],
      ["Lembaga pengawas dan antikorupsi", { tabel: { kolom: ["Lembaga", "Peran"], baris: [
        ["KPK", "Dibentuk dengan UU No. 30 Tahun 2002. Menerima LHKPN, menetapkan status gratifikasi yang dilaporkan, dan memakai strategi Trisula: penindakan, pencegahan, pendidikan."],
        ["BPK", "Pasal 23E UUD: memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri. Opini WTP menilai kewajaran laporan keuangan, bukan jaminan bebas korupsi."],
        ["BPKP", "Pengawas intern pemerintah yang bertanggung jawab langsung kepada Presiden."],
        ["Ombudsman RI", "Mengawasi pelayanan publik dan menerima laporan maladministrasi, misalnya penundaan berlarut."],
        ["LPSK", "Melindungi saksi dan korban, termasuk pelapor."],
        ["PPATK", "Menganalisis transaksi keuangan mencurigakan untuk mencegah pencucian uang."]
      ] } }],
      ["Aturan yang sering ditanyakan", { daftar: [
        ["LHKPN:", "memuat seluruh harta beserta asal usulnya, bukan hanya yang dari jabatan. LHKPN periodik atas harta per 31 Desember disampaikan paling lambat 31 Maret tahun berikutnya."],
        ["PP No. 94 Tahun 2021 (disiplin PNS):", "hukuman ringan berupa teguran lisan, teguran tertulis, atau pernyataan tidak puas secara tertulis. Pejabat yang berwenang wajib menjatuhkan hukuman disiplin kepada PNS yang melanggar."],
        ["PP No. 43 Tahun 2018:", "pelapor korupsi bisa mendapat premi 2‰ dari kerugian negara yang dikembalikan, paling banyak Rp200 juta."],
        ["UU No. 28 Tahun 1999:", "asas umum penyelenggaraan negara, antara lain kepastian hukum, keterbukaan, proporsionalitas, profesionalitas, dan akuntabilitas. Akuntabilitas menuntut kegiatan dan hasil akhirnya dapat dipertanggungjawabkan."],
        ["Hari Antikorupsi Sedunia:", "9 Desember."]
      ] }],
      ["Zona integritas dan pakta integritas", { judul: "Enam area perubahan menuju WBK/WBBM", daftar: [
        "Manajemen perubahan", "Penataan tatalaksana", "Penataan sistem manajemen SDM", "Penguatan akuntabilitas", "Penguatan pengawasan", "Peningkatan kualitas pelayanan publik"
      ] }, { judul: "Pakta integritas", daftar: ["Janji tertulis untuk bekerja sesuai aturan dan tidak melakukan KKN.", "Supaya tidak sekadar formalitas, janji itu perlu disertai pengawasan, keteladanan, dan sanksi."] }],
      ["Cara membaca soal kasus", { urut: [
        "Tentukan dulu jenis masalahnya: gratifikasi, konflik kepentingan, data palsu, fasilitas negara, atau pelanggaran orang lain.",
        "Cari frasa penentu, misalnya \"bisa menolak tanpa kesulitan\", \"berpotensi\", \"sedang mengikuti tender\", atau \"tidak memenuhi kriteria\".",
        "Coret pilihan yang menawar aturan (\"nilainya kecil\", \"untuk kantor\", \"sudah diizinkan atasan\").",
        "Dari sisa pilihan, pilih yang jujur, lewat saluran resmi, dan tuntas. Membantu orang dengan cara yang sah lebih baik daripada sekadar menolak."
      ] }]
    ],
    jebakanJudul: "Jebakan di soal kasus dan cara menghindarinya",
    jebakanPengantar: "Jebakan yang paling sering muncul di aspek ini. Label di awal alasan pilihan salah pada soal latihan memakai nama-nama di kamus jebakan di bawahnya.",
    kamus: KAMUS_JEBAKAN_TWK,
    jebakan: [
      ["Menawar aturan", "\"Sekali ini saja\", \"nilainya kecil\", \"uangnya untuk kantor\", \"biayanya saya tanggung\", atau \"rekan lain juga begitu\".", "Pelanggaran tetap pelanggaran. Pilihan yang mencari alasan agar aturan boleh dilanggar hampir selalu salah."],
      ["Pelaku keliru", "Menyerahkan keputusan kepada pihak yang tidak berwenang: atasan menetapkan status gratifikasi, kepala desa memberi izin, atau jajak pendapat menggantikan aturan.", "Ingat siapa yang berwenang: status gratifikasi oleh KPK, maladministrasi ke Ombudsman, perlindungan pelapor oleh LPSK."],
      ["Setengah jalan", "Sebagian benar, tetapi tidak tuntas. Contoh: menerima lalu melapor padahal masih bisa menolak, atau mengungkapkan hubungan keluarga tetapi tetap ikut memutuskan.", "Periksa apakah semua kewajiban terpenuhi: menolak bila bisa, melapor bila sudah diterima, dan menarik diri dari keputusan bila ada konflik kepentingan."],
      ["Salah saluran", "Mengunggah ke media sosial atau menegur sendiri, padahal ada saluran resmi seperti sistem pelaporan pelanggaran.", "Saluran resmi menindaklanjuti laporan dan melindungi pelapor. Unggahan dan teguran pribadi tidak menjamin keduanya."],
      ["Menyelesaikan sendiri", "Menyelidiki sendiri, menyimpan barang, atau meminta pelaku menyetor uang tanpa proses resmi.", "Tugas pegawai biasa adalah melapor dengan fakta yang ada. Penyelidikan dan penindakan adalah tugas pihak berwenang."],
      ["Manipulasi terselubung", "Data tidak dipalsukan terang-terangan, tetapi dipilih-pilih: membuang responden yang memberi nilai buruk, mengulang survei di tempat yang biasanya puas, atau memotret ulang kegiatan.", "Tanyakan apakah hasilnya masih menggambarkan kenyataan. Kalau tidak, itu tetap manipulasi."],
      ["Terlambat", "Melapor setelah diperiksa, menunggu nilai kerugian besar, atau menunda sampai keadaan membaik.", "Kewajiban melapor dihitung sejak mengetahui atau menerima, bukan sejak ketahuan."],
      ["Berlebihan", "Membentak, mempermalukan di depan umum, atau menolak hal yang sebenarnya boleh, misalnya diskon yang berlaku umum.", "Tegas tidak sama dengan kasar. Bedakan juga pemberian yang berhubungan dengan jabatan dari yang berlaku umum."]
    ],
    tips: [
      { tip: "Pilihan terbaik biasanya jujur, sesuai prosedur, dan tidak mempermalukan orang lain.", batas: "Kalau ada dua pilihan yang sama-sama jujur, pilih yang juga menyelesaikan masalahnya (melapor, memperbaiki data, membantu dengan cara sah), bukan sekadar menghindar." },
      { tip: "Untuk gratifikasi, tanyakan dua hal: apakah pemberiannya berhubungan dengan jabatan, dan apakah masih bisa ditolak.", batas: "Melapor ke KPK adalah jalan keluar bila sudah telanjur diterima, bukan alasan untuk menerima ketika menolak masih mudah." }
    ]
  },
  bela_negara: {
    judul: "Bela negara",
    judulLangkah: "Pokok materi",
    inti: [
      { intinya: "Bela negara adalah hak dan kewajiban setiap warga negara, dan tidak terbatas pada kegiatan militer." },
      "Pegawai negeri membela negara terutama lewat pengabdian sesuai profesi. Soal kasus sering menguji cara menghadapi ancaman nonmiliter, seperti hoaks, serangan siber, narkoba, dan kerusakan lingkungan."
    ],
    langkah: [
      ["Dasar hukum", { daftar: [
        ["Pasal 27 ayat (3):", "setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."],
        ["Pasal 30 ayat (1):", "setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan."],
        ["Pasal 30 ayat (2):", "sistem pertahanan dan keamanan rakyat semesta, dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung."]
      ] }],
      ["Lima nilai dasar bela negara (UU No. 23 Tahun 2019)", { tabel: { kolom: ["Nilai", "Kata kunci di soal"], baris: [
        ["Cinta tanah air", "Bangga dan peduli pada tanah air, menjaga lingkungan dan budaya."],
        ["Sadar berbangsa dan bernegara", "Menaati aturan, menyalurkan pendapat lewat mekanisme resmi, ikut pemilu, membayar pajak."],
        ["Setia pada Pancasila sebagai ideologi negara", "Mempertahankan Pancasila dari ideologi lain."],
        ["Rela berkorban untuk bangsa dan negara", "Mendahulukan kepentingan bangsa di atas kepentingan pribadi."],
        ["Kemampuan awal bela negara", "Kesiapan fisik dan mental, disiplin, dan kesiapsiagaan."]
      ] } }],
      ["Jalur keikutsertaan", { daftar: [
        "UU No. 3 Tahun 2002 Pasal 9 ayat (2): pendidikan kewarganegaraan; pelatihan dasar kemiliteran secara wajib; pengabdian sebagai prajurit TNI secara sukarela atau wajib; pengabdian sesuai profesi.",
        "Warga negara menjadi anggota Komponen Cadangan secara sukarela (UU No. 23 Tahun 2019).",
        "Untuk menggolongkan jalur bela negara, lihat tindakannya, bukan status orangnya."
      ] }],
      ["Jenis ancaman", { tabel: { kolom: ["Jenis", "Contoh"], baris: [
        ["Militer", "Memakai kekuatan bersenjata: agresi, pelanggaran wilayah, pemberontakan bersenjata, sabotase, spionase, aksi teror bersenjata. Pelakunya bisa dari dalam negeri."],
        ["Nonmiliter", "Tidak memakai kekuatan bersenjata, misalnya di bidang ideologi, ekonomi, dan sosial budaya: narkoba, hoaks, serangan siber, wabah penyakit, kerusakan lingkungan."],
        ["Hibrida", "Gabungan ancaman militer dan nonmiliter (disebut dalam UU No. 23 Tahun 2019)."]
      ] } }, { catatan: "Ancaman digolongkan menurut bentuknya, bukan asal pelakunya." }],
      ["Pertahanan negara (UU No. 3 Tahun 2002 dan UU TNI)", { daftar: [
        "Presiden berwenang dan bertanggung jawab atas pengelolaan sistem pertahanan, dibantu Dewan Pertahanan Nasional sebagai penasihat.",
        "Pengerahan kekuatan TNI untuk menghadapi ancaman bersenjata harus mendapat persetujuan DPR. Dalam keadaan memaksa, Presiden dapat langsung mengerahkannya, lalu dalam 2 × 24 jam harus mengajukan persetujuan kepada DPR (UU No. 3 Tahun 2002 Pasal 14; UU TNI menyebutnya melaporkan). Bila DPR tidak menyetujui, pengerahan harus dihentikan.",
        "Menghadapi ancaman militer: TNI komponen utama, didukung komponen cadangan dan komponen pendukung.",
        "Menghadapi ancaman nonmiliter: lembaga pemerintah di luar bidang pertahanan menjadi unsur utama, sesuai bentuk ancamannya.",
        "Tugas TNI juga meliputi operasi militer selain perang, misalnya membantu menanggulangi akibat bencana alam.",
        "Panglima TNI diangkat dan diberhentikan Presiden setelah mendapat persetujuan DPR (UU No. 34 Tahun 2004)."
      ] }],
      ["TNI dan Polri dalam UUD", { daftar: [
        ["Pasal 10:", "Presiden memegang kekuasaan tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara."],
        ["Pasal 30 ayat (3):", "TNI terdiri atas ketiga angkatan itu."],
        ["Pasal 30 ayat (4):", "Polri menjaga keamanan dan ketertiban masyarakat, melindungi, mengayomi, melayani masyarakat, serta menegakkan hukum."]
      ] }],
      ["Komponen Cadangan dan Komponen Pendukung (UU No. 23 Tahun 2019)", { daftar: [
        "Komponen Cadangan disiapkan untuk dikerahkan melalui mobilisasi. Calon dari unsur warga negara berusia 18–35 tahun, dikelompokkan dalam matra darat, laut, dan udara.",
        "Komponen Pendukung terdiri atas warga negara, sumber daya alam, sumber daya buatan, serta sarana dan prasarana nasional.",
        "Pembinaan kesadaran bela negara diselenggarakan di lingkup pendidikan, masyarakat, dan pekerjaan. Di tempat kerja, wujudnya antara lain disiplin, pelayanan yang baik, dan menjaga keamanan data."
      ] }],
      ["Wawasan nusantara dan ketahanan nasional", { daftar: [
        ["Wawasan nusantara:", "cara pandang yang melihat seluruh wilayah sebagai satu kesatuan politik, ekonomi, sosial budaya, serta pertahanan dan keamanan. Gangguan di satu daerah adalah gangguan bagi seluruh bangsa."],
        ["Ketahanan nasional:", "kondisi dinamis berisi keuletan dan ketangguhan bangsa menghadapi ancaman, gangguan, hambatan, dan tantangan. Karena aspek-aspeknya saling berkaitan, penanganannya perlu terpadu."],
        ["Astagatra:", "trigatra (geografi, kekayaan alam, kependudukan) dan pancagatra (ideologi, politik, ekonomi, sosial budaya, pertahanan dan keamanan)."],
        ["ZEE:", "sampai 200 mil laut dari garis pangkal. Indonesia punya hak berdaulat atas sumber daya alamnya, bukan kedaulatan penuh."]
      ] }],
      ["Peristiwa dan peringatan", { linimasa: [
        ["24 Maret 1946", "Bandung Lautan Api: pejuang dan rakyat membakar sebagian kota agar tidak dimanfaatkan Sekutu dan NICA."],
        ["19 Desember 1948", "Agresi Militer Belanda II: Yogyakarta diduduki, Soekarno dan Hatta ditawan. Tanggal ini kini diperingati sebagai Hari Bela Negara."],
        ["22 Desember 1948", "Sjafruddin Prawiranegara membentuk PDRI di Halaban, Sumatra Tengah (kini Sumatra Barat), sehingga Republik tetap memiliki pemerintahan."],
        ["1948–1949", "Jenderal Soedirman memimpin perang gerilya walaupun sakit dan harus ditandu."],
        ["1 Maret 1949", "Serangan Umum di Yogyakarta membuktikan Republik masih ada. Diperingati sebagai Hari Penegakan Kedaulatan Negara (Keppres No. 2 Tahun 2022)."],
        ["2002", "Mahkamah Internasional memutus Sipadan dan Ligitan milik Malaysia. Alasannya pengelolaan nyata (effectivités) yang dilakukan Inggris sebagai penguasa kolonial, lalu dilanjutkan Malaysia, misalnya perlindungan penyu dan pembangunan mercusuar."]
      ] }],
      ["Cara membaca soal kasus", { urut: [
        "Tentukan jenis ancamannya dan siapa yang berwenang menanganinya.",
        "Cari frasa penentu, misalnya \"dinyatakan aman oleh petugas\", \"dikecualikan\", \"sukarela\", atau \"dalam keadaan memaksa\".",
        "Coret pilihan main hakim sendiri dan pilihan yang membalas atau memanaskan keadaan.",
        "Dari sisa pilihan, pilih peran warga yang tepat: mendukung, melapor, dan bertindak sesuai keahliannya, bukan mengambil alih tugas aparat."
      ] }]
    ],
    jebakanJudul: "Jebakan di soal kasus dan cara menghindarinya",
    jebakanPengantar: "Jebakan yang paling sering muncul di aspek ini. Label di awal alasan pilihan salah pada soal latihan memakai nama-nama di kamus jebakan di bawahnya.",
    kamus: KAMUS_JEBAKAN_TWK,
    jebakan: [
      ["Bela negara dianggap selalu fisik", "Mengira bela negara hanya untuk yang terlatih secara militer, atau hanya lewat Komponen Cadangan.", "Membayar pajak, menangkal hoaks, menjaga data, mendidik anak, dan bekerja profesional juga bela negara."],
      ["Niat baik, cara keliru", "Meneruskan pesan \"lebih baik waspada\" yang sudah dibantah petugas, mengembalikan patok batas sendiri, atau memindahkan benda mencurigakan.", "Tanyakan siapa yang berwenang. Peran warga biasanya menyebarkan informasi resmi dan melapor, bukan bertindak sendiri."],
      ["Berlebihan", "Menyerukan perang, meretas balik, membentuk pasukan bersenjata sendiri, atau menolak semua yang asing.", "Kedaulatan dibela lewat jalur resmi. Membalas di luar hukum justru melemahkan posisi Indonesia."],
      ["Nilai yang tertukar", "Satu sikap bisa mengandung beberapa nilai. Pilihan salah sering menyebut nilai yang memang ada dalam kasus, tetapi bukan yang paling menonjol.", "Cari pusat kasusnya: apa yang dipertahankan atau diperjuangkan tokohnya. Itulah nilai yang paling menonjol, bukan sekadar akibat sampingan dari tindakannya."],
      ["Konteks zaman tertukar", "Meniru cara dalam peristiwa perang di masa damai, misalnya membakar atau merusak sebagai bentuk perlawanan.", "Ambil semangatnya, misalnya rela berkorban atau menjaga kesinambungan pemerintahan, lalu terapkan dengan cara yang sesuai zaman."],
      ["Setengah jalan", "Simbol tanpa pengelolaan, enkripsi tanpa memperhatikan lokasi data, atau melapor tanpa menyampaikan informasi resmi kepada warga yang panik.", "Periksa apakah tujuan utamanya tercapai, bukan hanya sebagian langkah yang terlihat baik."],
      ["Pasif", "Menganggap urusan negara hanya tugas pemerintah, atau menunggu bantuan tanpa berbuat apa pun.", "Warga tetap punya peran sebagai kekuatan pendukung, sesuai kemampuan dan keahliannya."]
    ],
    tips: [
      { tip: "Cocokkan kata kunci di soal dengan nilai dasarnya: \"mendahulukan kepentingan bangsa\" = rela berkorban; \"menaati aturan dan putusan\" = sadar berbangsa dan bernegara; \"mempertahankan Pancasila dari ideologi lain\" = setia pada Pancasila.", batas: "Satu sikap bisa mencerminkan beberapa nilai. Pilih nilai yang paling menonjol menurut kasusnya." }
    ]
  },
  empat_konsensus: {
    judul: "Empat konsensus kebangsaan",
    judulLangkah: "Pokok materi",
    inti: [
      { intinya: "Empat konsensus dasar berbangsa dan bernegara adalah Pancasila, UUD NRI 1945, Negara Kesatuan Republik Indonesia, dan Bhinneka Tunggal Ika." },
      "Soal menguji sejarah perumusan, isi pasal penting, dan penerapannya. Di soal kasus, isi pasal sering sudah disebut di soal; yang diuji adalah cara menerapkannya, termasuk membedakannya dari pasal yang mirip."
    ],
    langkah: [
      ["Perumusan Pancasila", { linimasa: [
        ["29 Mei 1945", "Sidang BPUPKI I: usulan Mohammad Yamin."],
        ["31 Mei 1945", "Usulan Soepomo."],
        ["1 Juni 1945", "Pidato Soekarno yang memakai istilah Pancasila. Kini diperingati sebagai Hari Lahir Pancasila."],
        ["22 Juni 1945", "Panitia Sembilan menghasilkan Piagam Jakarta."],
        ["18 Agustus 1945", "PPKI mengesahkan UUD. Tujuh kata dalam Piagam Jakarta dihapus demi persatuan bangsa yang majemuk, dan sila pertama menjadi Ketuhanan Yang Maha Esa."]
      ] }],
      ["Lambang dan semboyan", { daftar: [
        "Lambang sila: bintang (1), rantai (2), pohon beringin (3), kepala banteng (4), padi dan kapas (5).",
        "Bulu Garuda: sayap 17, ekor 8, pangkal ekor 19, leher 45.",
        "Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular. Artinya berbeda-beda tetapi tetap satu: keberagaman dijaga, bukan diseragamkan."
      ] }],
      ["Kedudukan Pancasila", { tabel: { kolom: ["Kedudukan", "Artinya"], baris: [
        ["Dasar negara", "Sumber dari segala sumber hukum negara."],
        ["Pandangan hidup", "Pedoman bersikap dan bertingkah laku."],
        ["Ideologi terbuka", "Nilai dasarnya tetap, penerapannya mengikuti zaman."]
      ] } }, { catatan: "Pasal-pasal UUD menjabarkan pokok-pokok pikiran dalam Pembukaan, dan Pancasila tercantum dalam Pembukaan." }],
      ["Tujuan negara (alinea keempat Pembukaan)", { daftar: [
        "Melindungi segenap bangsa dan seluruh tumpah darah Indonesia.",
        "Memajukan kesejahteraan umum.",
        "Mencerdaskan kehidupan bangsa.",
        "Ikut melaksanakan ketertiban dunia."
      ] }],
      ["Perjalanan konstitusi", { linimasa: [
        ["18 Agustus 1945", "UUD 1945 disahkan PPKI."],
        ["1949–1950", "Konstitusi RIS. Negara-negara bagian segera bergabung kembali menjadi negara kesatuan."],
        ["1950–1959", "UUDS 1950 dengan sistem parlementer. Kabinet sering jatuh: tujuh kabinet dalam waktu kurang dari sepuluh tahun."],
        ["5 Juli 1959", "Dekrit Presiden: kembali ke UUD 1945."],
        ["1960", "Presiden Soekarno membubarkan DPR hasil Pemilu 1955."],
        ["1999–2002", "Empat kali perubahan UUD (1999, 2000, 2001, 2002). Pembukaan tidak diubah, masa jabatan Presiden dibatasi dua periode, dan MPR tidak lagi menjadi lembaga tertinggi negara."],
        ["23 Juli 2001", "Maklumat Presiden Abdurrahman Wahid membekukan DPR dan MPR. Pada perubahan ketiga (November 2001), Pasal 7C ditambahkan: Presiden tidak dapat membekukan dan/atau membubarkan DPR."]
      ] }, { judul: "Kesepakatan dasar MPR saat mengubah UUD", daftar: [
        "Tidak mengubah Pembukaan.", "Tetap mempertahankan NKRI.", "Mempertegas sistem presidensial.", "Memasukkan hal normatif dari Penjelasan ke pasal-pasal.", "Mengubah dengan cara adendum."
      ] }],
      ["Pasal pokok tentang negara", { tabel: { kolom: ["Pasal", "Isinya"], baris: [
        ["Pasal 1 ayat (1)", "Negara kesatuan yang berbentuk republik."],
        ["Pasal 1 ayat (2)", "Kedaulatan di tangan rakyat dan dilaksanakan menurut UUD."],
        ["Pasal 1 ayat (3)", "Indonesia adalah negara hukum."],
        ["Pasal 18 ayat (5)", "Otonomi seluas-luasnya, kecuali urusan yang oleh undang-undang ditentukan sebagai urusan Pemerintah Pusat."],
        ["Pasal 18B", "Ayat (1): satuan pemerintahan daerah yang bersifat khusus atau istimewa diakui dan diatur dengan undang-undang. Ayat (2): masyarakat hukum adat."],
        ["Pasal 26", "Ayat (1): siapa warga negara. Ayat (2): penduduk adalah WNI dan orang asing yang bertempat tinggal di Indonesia."],
        ["Pasal 37", "Usul perubahan pasal diajukan sekurang-kurangnya 1/3 anggota MPR. Ayat (5): bentuk NKRI tidak dapat diubah."]
      ] } }],
      ["Pasal tentang lembaga negara", { tabel: { kolom: ["Pasal", "Isinya"], baris: [
        ["Pasal 6A", "Presiden dan Wakil Presiden dipilih satu pasangan secara langsung oleh rakyat."],
        ["Pasal 7", "Masa jabatan lima tahun, dapat dipilih kembali satu kali."],
        ["Pasal 7B", "Usul pemberhentian Presiden melalui DPR, lalu MK, lalu MPR."],
        ["Pasal 7C", "Presiden tidak dapat membekukan atau membubarkan DPR."],
        ["Pasal 11", "Menyatakan perang dan membuat perjanjian dengan persetujuan DPR."],
        ["Pasal 17 ayat (2)", "Menteri diangkat dan diberhentikan oleh Presiden."],
        ["Pasal 20 ayat (5)", "RUU yang disetujui bersama tetapi tidak disahkan Presiden dalam 30 hari tetap sah."],
        ["Pasal 22", "Perppu harus mendapat persetujuan DPR pada persidangan berikutnya. Bila tidak disetujui, harus dicabut."],
        ["Pasal 22E", "Pemilu lima tahun sekali, diselenggarakan komisi pemilihan umum yang nasional, tetap, dan mandiri."],
        ["Pasal 23 ayat (3)", "Bila DPR tidak menyetujui RAPBN, pemerintah menjalankan APBN tahun lalu."],
        ["Pasal 23A", "Pajak dan pungutan lain yang memaksa diatur dengan undang-undang."]
      ] } }],
      ["Pasal tentang hak asasi dan kesejahteraan", { tabel: { kolom: ["Pasal", "Isinya"], baris: [
        ["Pasal 28D ayat (2)", "Hak bekerja serta mendapat imbalan dan perlakuan yang adil dan layak."],
        ["Pasal 28E ayat (3)", "Kebebasan berserikat, berkumpul, dan mengeluarkan pendapat."],
        ["Pasal 28G ayat (1)", "Perlindungan diri pribadi, kehormatan, dan rasa aman."],
        ["Pasal 28H", "Ayat (1): hak hidup sejahtera, bertempat tinggal, lingkungan hidup yang baik dan sehat, serta pelayanan kesehatan. Ayat (2): kemudahan dan perlakuan khusus untuk mencapai persamaan. Ayat (4): hak milik tidak boleh diambil alih sewenang-wenang."],
        ["Pasal 28I", "Ayat (1): hak yang tidak dapat dikurangi dalam keadaan apa pun, antara lain hak hidup dan hak untuk tidak dituntut atas dasar hukum yang berlaku surut. MK pernah membolehkan pengecualian untuk pelanggaran HAM berat (Putusan 065/PUU-II/2004), tetapi menolak pemberlakuan surut aturan terorisme untuk kasus bom Bali (Putusan 013/PUU-I/2003). Ayat (2): bebas dari perlakuan diskriminatif."],
        ["Pasal 28J", "Ayat (1): wajib menghormati hak asasi orang lain. Ayat (2): kebebasan dibatasi undang-undang dan hak orang lain."],
        ["Pasal 29 ayat (2)", "Kemerdekaan memeluk agama dan beribadah."],
        ["Pasal 31", "Ayat (2): wajib mengikuti pendidikan dasar, pemerintah wajib membiayainya. Ayat (4): anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD."],
        ["Pasal 33 ayat (3)", "Bumi, air, dan kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat."],
        ["Pasal 34 ayat (1)", "Fakir miskin dan anak-anak terlantar dipelihara oleh negara."],
        ["Pasal 36A dan 36C", "Lambang negara Garuda Pancasila; ketentuan lebih lanjut diatur undang-undang."]
      ] } }],
      ["Lembaga negara dan wewenangnya", { tabel: { kolom: ["Lembaga", "Wewenang utama"], baris: [
        ["MPR", "Mengubah dan menetapkan UUD. Bukan lagi lembaga tertinggi negara."],
        ["DPR", "Fungsi legislasi, anggaran, dan pengawasan. Hak interpelasi meminta keterangan; hak angket menyelidiki dugaan pelanggaran undang-undang."],
        ["DPD", "Anggotanya dipilih dari tiap provinsi. Dapat mengajukan RUU tentang otonomi daerah, hubungan pusat-daerah, pembentukan dan pemekaran daerah, sumber daya alam, serta perimbangan keuangan pusat-daerah. Tidak termasuk pertahanan."],
        ["MK", "Menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran partai politik, dan perselisihan hasil pemilu. Putusannya final."],
        ["MA", "Menguji peraturan di bawah UU terhadap UU, termasuk perda."],
        ["Komisi Yudisial", "Mengusulkan pengangkatan hakim agung dan menjaga perilaku hakim."],
        ["Bawaslu", "Mengawasi pemilu serta menangani pelanggaran dan sengketa dalam proses pemilu. Perselisihan hasil pemilu diputus MK."]
      ] } }, { catatan: "Hierarki menurut UU No. 12 Tahun 2011: UUD NRI 1945, TAP MPR, UU/Perppu, PP, Perpres, Perda provinsi, Perda kabupaten/kota." }],
      ["Otonomi daerah dan wilayah", { daftar: [
        "UU No. 23 Tahun 2014: urusan yang tetap dipegang pusat adalah politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.",
        "Deklarasi Djuanda, 13 Desember 1957: laut di antara pulau-pulau adalah bagian wilayah Indonesia, padahal sebelumnya banyak yang berstatus laut bebas.",
        "Konsep negara kepulauan diakui lewat UNCLOS 1982, yang disahkan Indonesia dengan UU No. 17 Tahun 1985. Kapal asing tetap memiliki hak lintas sesuai aturan."
      ] }],
      ["Cara membaca soal kasus", { urut: [
        "Baca pasal yang disebut di soal, lalu tanyakan apa yang diminta: dasarnya, akibatnya, atau langkah yang sesuai.",
        "Waspadai pasal yang berdekatan: Pasal 20 ayat (5) dengan Pasal 22, Pasal 27 ayat (1) dengan Pasal 28H ayat (2), Pasal 28I ayat (1) dengan Pasal 28J ayat (2), MK dengan Bawaslu atau MA.",
        "Untuk soal sila, cari inti kasusnya: ibadah (1), martabat manusia (2), persatuan (3), musyawarah dan perwakilan (4), keadilan sosial (5).",
        "Pilih jawaban yang menjalankan aturan secara utuh. Pilihan yang hanya memenuhi sebagian syarat biasanya jebakan."
      ] }]
    ],
    jebakanJudul: "Jebakan di soal kasus dan cara menghindarinya",
    jebakanPengantar: "Jebakan yang paling sering muncul di aspek ini. Label di awal alasan pilihan salah pada soal latihan memakai nama-nama di kamus jebakan di bawahnya.",
    kamus: KAMUS_JEBAKAN_TWK,
    jebakan: [
      ["Aturan yang berdekatan", "Pilihan memakai pasal atau lembaga yang mirip. Contoh: \"sah setelah 30 hari\" (Pasal 20 ayat (5)) dipakai untuk Perppu, atau Bawaslu untuk sengketa hasil pemilu.", "Hafalkan pasangan yang sering dipertukarkan, lalu cocokkan dengan kata kunci di soal: proses atau hasil, RUU atau Perppu, dapat dibatasi atau tidak dapat dikurangi."],
      ["Aturan yang disalahpahami", "Memakai pasal dengan makna yang keliru. Contoh: \"dikuasai negara\" diartikan negara bebas memanfaatkan apa saja, atau otonomi diartikan boleh menolak kebijakan nasional.", "Baca ulang kalimat pasalnya sampai akhir, termasuk kata \"kecuali\" dan \"untuk sebesar-besar kemakmuran rakyat\"."],
      ["Menjawab dasarnya", "Pilihan menyebut dasar atau alasan umum yang benar, tetapi tidak menjawab pertanyaan. Contoh: \"kepentingan umum lebih utama\" tanpa ganti kerugian.", "Sambungkan pilihan ke pertanyaan. Dasar yang benar belum tentu langkah yang benar."],
      ["Pelaku keliru", "Lembaga yang tidak berwenang: MA menguji undang-undang, MK menentukan APBN, DPRD menunda tahapan pemilu.", "Ingat pembagian wewenang lembaga negara di tabel di atas."],
      ["Menawar aturan", "Aturan dilanggar dengan syarat tambahan: \"asalkan disetujui DPR\", \"asalkan ada kuitansi\", \"bila mayoritas setuju\".", "Syarat tambahan tidak bisa mengesampingkan pasal UUD, apalagi hak yang tidak dapat dikurangi."],
      ["Konteks zaman tertukar", "Memakai keadaan sebelum perubahan UUD untuk masa kini: MPR lembaga tertinggi, Presiden boleh membubarkan DPR, laut antarpulau sebagai laut bebas.", "Perhatikan kata \"sebelum\" dan \"sekarang\" di soal. Jawabannya mengikuti aturan yang berlaku kini."],
      ["Menyeragamkan atau memecah", "Atas nama persatuan, keberagaman dihapus (semua budaya dilebur menjadi satu yang seragam), atau konflik diselesaikan dengan memisahkan kelompok.", "Bhinneka Tunggal Ika menjaga keberagaman dalam persatuan. Penyelesaian yang tepat merekatkan, bukan menyeragamkan atau memisahkan."],
      ["Diskriminasi terselubung", "Diterima, tetapi dipisahkan, dibatasi, atau disuruh belajar dari rumah.", "Hak bebas dari diskriminasi berarti diperlakukan sama, bukan sekadar tidak ditolak."]
    ],
    tips: [
      { tip: "Kaitkan kasus dengan kata kunci sila: ibadah (1), martabat manusia (2), persatuan (3), musyawarah dan perwakilan (4), pemerataan (5).", batas: "Kata kunci membantu, tetapi baca seluruh kasus. Musyawarah demi persatuan tetap sila keempat bila intinya cara mengambil keputusan." },
      { tip: "Tanggal yang berdekatan sering dijadikan pengecoh: 1 Juni (pidato Soekarno), 22 Juni (Piagam Jakarta), dan 18 Agustus (pengesahan).", batas: "Hubungkan setiap tanggal dengan peristiwanya, bukan hanya angkanya." }
    ]
  },
  bahasa_indonesia: {
    judul: "Bahasa Indonesia",
    judulLangkah: "Pokok materi",
    inti: [
      { intinya: "Soal bahasa Indonesia di TWK menguji ejaan (EYD Edisi V), kata baku (KBBI), kalimat efektif, dan pemahaman paragraf." }
    ],
    hafalan: "Kata baku yang sering keluar: aktivitas, analisis, apotek, risiko, praktik, jadwal, izin, objek, nasihat, karier, ekstrem, hakikat, imbau, kerja sama, Idulfitri, kacamata.",
    langkah: [
      ["Kata depan dan awalan", { tabel: { kolom: ["Bentuk", "Cara menulis", "Contoh"], baris: [
        ["Kata depan di, ke, dari", "Terpisah", "di lemari, ke luar kota"],
        ["Awalan di-", "Serangkai", "disimpan"],
        ["keluar / ke luar", "Keluar (lawan masuk) serangkai; ke luar (menunjukkan tempat) terpisah", "ia keluar dari ruangan; pergi ke luar kota"]
      ] } }],
      ["Partikel dan unsur terikat", { daftar: [
        ["Pun:", "ditulis terpisah (apa pun, siapa pun), kecuali kata hubung padu: walaupun, meskipun, adapun, bagaimanapun."],
        ["Per (tiap):", "ditulis terpisah: per kilogram."],
        ["Unsur terikat:", "ditulis serangkai (antardaerah, pascasarjana), tetapi memakai tanda hubung bila diikuti huruf kapital (non-Indonesia)."]
      ] }],
      ["Huruf kapital", { daftar: [
        "Nama geografi yang diikuti nama diri: Danau Toba.",
        "Jabatan yang diikuti nama orang, instansi, atau tempat: Gubernur Jawa Tengah.",
        "Jabatan yang tidak diikuti nama ditulis dengan huruf kecil: \"siapa gubernur yang baru?\""
      ] }],
      ["Tanda koma", { daftar: [
        "Dipakai sebelum tetapi, melainkan, dan sedangkan.",
        "Dipakai sesudah anak kalimat yang mendahului induk kalimat: \"Kalau hujan, …\".",
        "Tidak dipakai bila anak kalimat berada di belakang induk kalimat."
      ] }],
      ["Kalimat efektif", { daftar: [
        "Harus bersubjek: \"Rapat itu membahas …\", bukan \"Dalam rapat itu membahas …\".",
        "Hindari kata berlebihan: para hadirin, sangat … sekali, agar supaya, demi untuk, mundur ke belakang, membahas tentang."
      ] }],
      ["Ide pokok", { tabel: { kolom: ["Jenis paragraf", "Letak kalimat utama"], baris: [
        ["Deduktif", "Di awal paragraf."],
        ["Induktif", "Di akhir paragraf, sering diawali \"jadi\" atau \"karena itu\"."]
      ] } }, { catatan: "Kalimat lain dalam paragraf berisi rincian, contoh, atau akibat." }],
      ["Angka dan bilangan", { daftar: [
        "Bilangan di awal kalimat ditulis dengan huruf: \"Tiga puluh pegawai hadir\".",
        "Bilangan yang dapat ditulis dengan satu atau dua kata ditulis dengan huruf, kecuali dalam perincian.",
        "Tahun berakhiran -an memakai tanda hubung: 1990-an.",
        "Bilangan tingkat: abad ke-21 atau abad XXI.",
        "Uang: Rp25.000,00, tanpa spasi dan tanpa titik sesudah Rp."
      ] }],
      ["Nama, gelar, akronim, dan judul", { daftar: [
        ["Gelar:", "dipisah koma dari nama: Rina Hartati, S.E., M.M."],
        ["Akronim nama diri", "dari gabungan suku kata ditulis dengan huruf awal kapital: Basarnas, Kemenkeu."],
        ["Judul karangan:", "setiap kata diawali huruf kapital, kecuali kata tugas seperti di, ke, dari, dan, yang, untuk yang tidak di awal judul."],
        ["Kata ganti untuk Tuhan:", "-Nya dengan tanda hubung."],
        ["Se- sebelum huruf kapital", "memakai tanda hubung: se-Sumatra."]
      ] }],
      ["Gabungan kata berimbuhan", { tabel: { kolom: ["Keadaan", "Cara menulis", "Contoh"], baris: [
        ["Mendapat awalan dan akhiran sekaligus", "Serangkai", "dilipatgandakan, pertanggungjawaban"],
        ["Hanya awalan atau hanya akhiran", "Tetap terpisah", "bertanggung jawab, garis bawahi"]
      ] } }],
      ["Kata serapan dan makna kata", { daftar: [
        "Pola serapan baku: -isasi (standardisasi, organisasi), -is dari -ic/-ical (teoretis, praktis, sistematis).",
        ["Bergeming", "berarti diam atau tidak bergerak."],
        ["Acuh", "berarti peduli; acuh tak acuh berarti tidak peduli."],
        ["Absen", "berarti tidak hadir."]
      ] }],
      ["Kalimat ambigu, rancu, dan majemuk", { daftar: [
        ["Ambigu:", "\"Adik kepala sekolah yang pandai itu juara lomba\" (siapa yang pandai?). Perbaiki dengan menyusun ulang: \"Kepala sekolah itu punya adik yang pandai dan juara lomba.\""],
        ["Rancu (kontaminasi):", "\"saling pukul-memukul\" berasal dari gabungan \"saling memukul\" dan \"pukul-memukul\"."],
        ["Majemuk bertingkat:", "memakai konjungsi seperti bahwa, karena, jika, dan ketika."],
        ["Daripada:", "hanya untuk membandingkan."],
        ["Kalimat tanya tidak langsung:", "diakhiri titik, bukan tanda tanya."]
      ] }],
      ["Simpulan dan pernyataan yang didukung paragraf", { daftar: [
        "Pilih simpulan yang tidak melampaui isi paragraf.",
        "Waspadai pilihan yang menyebut satu penyebab utama (\"terutama karena …\") padahal paragraf hanya menunjukkan dua hal terjadi bersamaan.",
        "Waspadai pilihan yang menambah angka atau kelompok yang tidak disebut.",
        "Pernyataan yang melemahkan biasanya memberi penjelasan lain atas data yang sama."
      ] }]
    ],
    jebakan: [
      ["Pilihan yang hampir sama", "Soal ejaan sering membuat lima kalimat yang hanya berbeda satu tanda atau satu spasi.", "Bandingkan bagian yang berbeda saja, lalu nilai bagian itu."],
      ["Rincian dikira ide pokok", "Rincian yang menarik belum tentu ide pokok.", "Ide pokok mencakup isi seluruh paragraf. Uji dengan bertanya: apakah kalimat lain menjelaskan kalimat ini?"]
    ],
    tips: [
      { tip: "Untuk soal ejaan, cari dulu bagian yang berbeda antarpilihan, lalu nilai bagian itu saja.", batas: "Kadang satu pilihan memuat dua kesalahan sekaligus. Pastikan pilihan yang kamu pilih benar di semua bagian." }
    ]
  },
  pelayanan_publik: {
    judul: "Pelayanan publik",
    judulLangkah: "Prinsip menjawab",
    inti: [
      { intinya: "Soal pelayanan publik menguji sikap saat melayani warga: ramah, cepat, adil, dan tetap taat aturan." },
      "Pilihan terbaik biasanya menyelesaikan masalah warga sambil menjaga prosedur."
    ],
    langkah: [
      ["Cara skor 1–5 bekerja", ["Setiap pilihan punya skor 1 sampai 5. Tidak ada jawaban bernilai 0, kecuali soal dikosongkan.", { tabel: { kolom: ["Skor", "Ciri pilihan"], baris: [
        ["5", "Proaktif, sesuai aturan, dan menuntaskan masalah."],
        ["4", "Benar, tetapi kurang tuntas atau kurang proaktif."],
        ["3", "Netral atau pasif."],
        ["2", "Menghindar, menunda, atau melempar tanggung jawab."],
        ["1", "Melanggar aturan, emosional, atau merugikan orang lain."]
      ] } }, { catatan: "BKN tidak membuka kunci skor TKP. Patokan ini disusun dari kesepakatan umum beberapa bimbel dan contoh soal yang dipublikasikan." }]],
      ["Kapan melapor ke atasan", { tabel: { kolom: ["Keadaan", "Pilihan dengan skor tertinggi"], baris: [
        ["Urusan masih dalam wewenangmu", "Menyelesaikan sendiri dengan cara yang sah (5). Minta izin atau menunggu keputusan atasan sekitar 3–4."],
        ["Pelanggaran serius: ajakan kekerasan, konten anti-Pancasila, korupsi, kebocoran data", "Melapor lewat jalur resmi (5). Menegur secara pribadi sekitar 4."],
        ["Menghindar, misalnya keluar dari grup tanpa berbuat apa-apa", "Sekitar 2–3."]
      ] } }],
      ["Warga didahulukan, aturan tetap dijaga", "Cari jalan keluar yang sah, misalnya tenggat untuk melengkapi berkas. Jangan melanggar aturan karena kasihan, dan jangan menolak tanpa membantu."],
      ["Perlakuan sama bagi semua", "Kenalan pejabat, kerabat, atau imbalan tidak boleh mengubah urutan atau persyaratan."],
      ["Kelompok rentan mendapat kemudahan", "Lansia, penyandang disabilitas, dan ibu dengan bayi dibantu dan didampingi sesuai ketentuan."],
      ["Keluhan adalah masukan", { urut: ["Tanggapi dengan tenang.", "Minta maaf bila perlu.", "Perbaiki masalahnya.", "Usulkan perbaikan sistem. Usulan yang memperbaiki sistem lebih bernilai daripada membantu satu kasus."] }]
    ],
    jebakan: [
      ["Ramah tetapi tidak menyelesaikan", "Meminta warga bersabar itu sopan, tetapi skornya kalah dari pilihan yang memberi penjelasan dan solusi.", "Tanyakan apakah masalah warga selesai setelah tindakan itu."],
      ["Terlalu cepat melempar ke atasan", "Menyerahkan ke atasan tanpa usaha sendiri biasanya bukan skor tertinggi.", "Kalau masih dalam wewenangmu, selesaikan dulu dengan cara yang sah."]
    ],
    tips: [
      { tip: "Bandingkan dua pilihan terbaik: mana yang menuntaskan masalah warga dan memperbaiki sumbernya?", batas: "Jangan memilih hanya karena kalimatnya paling panjang. Di aplikasi ini panjang kalimat sengaja dibuat tidak menunjukkan skor." }
    ]
  },
  jejaring_kerja: {
    judul: "Jejaring kerja",
    judulLangkah: "Prinsip menjawab",
    inti: [
      { intinya: "Soal jejaring kerja menguji kemampuan membangun dan memelihara kerja sama dengan rekan, unit lain, instansi lain, dan masyarakat." }
    ],
    langkah: [
      ["Cara skor 1–5 bekerja", ["Setiap pilihan punya skor 1 sampai 5. Tidak ada jawaban bernilai 0, kecuali soal dikosongkan.", { tabel: { kolom: ["Skor", "Ciri pilihan"], baris: [
        ["5", "Proaktif, sesuai aturan, dan menuntaskan masalah."],
        ["4", "Benar, tetapi kurang tuntas atau kurang proaktif."],
        ["3", "Netral atau pasif."],
        ["2", "Menghindar, menunda, atau melempar tanggung jawab."],
        ["1", "Melanggar aturan, emosional, atau merugikan orang lain."]
      ] } }, { catatan: "BKN tidak membuka kunci skor TKP. Patokan ini disusun dari kesepakatan umum beberapa bimbel dan contoh soal yang dipublikasikan." }]],
      ["Kapan melapor ke atasan", { tabel: { kolom: ["Keadaan", "Pilihan dengan skor tertinggi"], baris: [
        ["Urusan masih dalam wewenangmu", "Menyelesaikan sendiri dengan cara yang sah (5). Minta izin atau menunggu keputusan atasan sekitar 3–4."],
        ["Pelanggaran serius: ajakan kekerasan, konten anti-Pancasila, korupsi, kebocoran data", "Melapor lewat jalur resmi (5). Menegur secara pribadi sekitar 4."],
        ["Menghindar, misalnya keluar dari grup tanpa berbuat apa-apa", "Sekitar 2–3."]
      ] } }],
      ["Komunikasi langsung lebih dulu", "Saat koordinasi macet, tanyakan kendalanya langsung dengan sopan sebelum menempuh jalur formal atau melapor."],
      ["Libatkan sejak awal", "Mitra, unit lain, dan masyarakat dilibatkan sejak perencanaan, bukan hanya saat pelaksanaan."],
      ["Hubungan dipelihara", "Jejaring dijaga dengan komunikasi berkala dan menghargai kontribusi mitra, bukan hanya dihubungi saat butuh."],
      ["Kerja sama tetap sesuai aturan", "Data rahasia, dana mitra, dan kesepakatan diatur lewat jalur resmi."]
    ],
    jebakan: [
      ["Bekerja sendiri karena lebih cepat", "Tampak efisien, tetapi kehilangan dukungan dan sinergi.", "Pilih yang mempertemukan pihak-pihak terkait, selama tetap sesuai aturan."]
    ],
    tips: [
      { tip: "Pilihan yang mempertemukan pihak-pihak terkait biasanya lebih tinggi daripada yang menyelesaikan masalah sepihak.", batas: "Tetap perhatikan aturan. Kerja sama yang melanggar kerahasiaan atau pengelolaan dana bukan skor tinggi." }
    ]
  },
  sosial_budaya: {
    judul: "Sosial budaya",
    judulLangkah: "Prinsip menjawab",
    inti: [
      { intinya: "Soal sosial budaya menguji kemampuan bergaul dan bekerja dengan orang yang berbeda suku, agama, bahasa, generasi, gender, dan kemampuan fisik." }
    ],
    langkah: [
      ["Cara skor 1–5 bekerja", ["Setiap pilihan punya skor 1 sampai 5. Tidak ada jawaban bernilai 0, kecuali soal dikosongkan.", { tabel: { kolom: ["Skor", "Ciri pilihan"], baris: [
        ["5", "Proaktif, sesuai aturan, dan menuntaskan masalah."],
        ["4", "Benar, tetapi kurang tuntas atau kurang proaktif."],
        ["3", "Netral atau pasif."],
        ["2", "Menghindar, menunda, atau melempar tanggung jawab."],
        ["1", "Melanggar aturan, emosional, atau merugikan orang lain."]
      ] } }, { catatan: "BKN tidak membuka kunci skor TKP. Patokan ini disusun dari kesepakatan umum beberapa bimbel dan contoh soal yang dipublikasikan." }]],
      ["Kapan melapor ke atasan", { tabel: { kolom: ["Keadaan", "Pilihan dengan skor tertinggi"], baris: [
        ["Urusan masih dalam wewenangmu", "Menyelesaikan sendiri dengan cara yang sah (5). Minta izin atau menunggu keputusan atasan sekitar 3–4."],
        ["Pelanggaran serius: ajakan kekerasan, konten anti-Pancasila, korupsi, kebocoran data", "Melapor lewat jalur resmi (5). Menegur secara pribadi sekitar 4."],
        ["Menghindar, misalnya keluar dari grup tanpa berbuat apa-apa", "Sekitar 2–3."]
      ] } }],
      ["Terbuka dan menyesuaikan diri", "Pelajari adat dan bahasa setempat. Hadiri undangan dengan menghormati tata caranya."],
      ["Inklusif", "Kegiatan dan fasilitas dirancang agar semua orang bisa ikut, termasuk penyandang disabilitas dan kelompok yang jarang didengar."],
      ["Tegur dengan santun", "Lelucon atau istilah yang merendahkan kelompok lain diingatkan dengan santun, tidak dibiarkan dan tidak dibalas."],
      ["Musyawarah untuk perselisihan", "Perselisihan antarkelompok diselesaikan lewat musyawarah yang difasilitasi, bukan keputusan sepihak atau suara terbanyak."]
    ],
    jebakan: [
      ["Netral yang terlalu aman", "Acara \"umum agar tidak menyinggung\" sering kalah dari acara yang justru merangkul keberagaman.", "Pilih yang melibatkan semua kelompok, bukan yang menghindari perbedaan."]
    ],
    tips: [
      { tip: "Cari pilihan yang menghormati budaya setempat sekaligus tetap menjalankan tugas.", batas: "Menghormati adat tidak berarti melanggar aturan atau hak kelompok lain." }
    ]
  },
  adaptasi_tik: {
    judul: "Adaptasi teknologi informasi dan komunikasi",
    judulLangkah: "Prinsip menjawab",
    inti: [
      { intinya: "Soal adaptasi TIK menguji kesediaan belajar teknologi baru dan memakainya secara aman serta etis, termasuk melindungi data pribadi warga." }
    ],
    langkah: [
      ["Cara skor 1–5 bekerja", ["Setiap pilihan punya skor 1 sampai 5. Tidak ada jawaban bernilai 0, kecuali soal dikosongkan.", { tabel: { kolom: ["Skor", "Ciri pilihan"], baris: [
        ["5", "Proaktif, sesuai aturan, dan menuntaskan masalah."],
        ["4", "Benar, tetapi kurang tuntas atau kurang proaktif."],
        ["3", "Netral atau pasif."],
        ["2", "Menghindar, menunda, atau melempar tanggung jawab."],
        ["1", "Melanggar aturan, emosional, atau merugikan orang lain."]
      ] } }, { catatan: "BKN tidak membuka kunci skor TKP. Patokan ini disusun dari kesepakatan umum beberapa bimbel dan contoh soal yang dipublikasikan." }]],
      ["Kapan melapor ke atasan", { tabel: { kolom: ["Keadaan", "Pilihan dengan skor tertinggi"], baris: [
        ["Urusan masih dalam wewenangmu", "Menyelesaikan sendiri dengan cara yang sah (5). Minta izin atau menunggu keputusan atasan sekitar 3–4."],
        ["Pelanggaran serius: ajakan kekerasan, konten anti-Pancasila, korupsi, kebocoran data", "Melapor lewat jalur resmi (5). Menegur secara pribadi sekitar 4."],
        ["Menghindar, misalnya keluar dari grup tanpa berbuat apa-apa", "Sekitar 2–3."]
      ] } }],
      ["Mau belajar", "Teknologi baru dipelajari, bukan ditolak atau diserahkan ke orang lain. Bantu rekan yang tertinggal."],
      ["Keamanan dan data pribadi", { daftar: [
        "Jangan mengeklik tautan mencurigakan.",
        "Verifikasi permintaan lewat saluran yang dikenal.",
        "Pakai kata sandi yang kuat dan berbeda untuk setiap akun.",
        "Laporkan insiden dan celah keamanan."
      ] }],
      ["Etika digital", { daftar: [
        "Periksa sumber sebelum menyebarkan informasi.",
        "Jangan mengunggah data warga.",
        "Pakai perangkat lunak yang legal."
      ] }],
      ["Digital yang inklusif", "Layanan digital tidak boleh meninggalkan warga yang belum punya akses."]
    ],
    jebakan: [
      ["Menghapus tanpa melapor", "Menghapus surel pengelabuan melindungi diri sendiri, tetapi melaporkannya juga melindungi rekan lain.", "Setelah mengamankan diri, laporkan kepada tim keamanan TI."]
    ],
    tips: [
      { tip: "Bila ada pilihan yang memanfaatkan teknologi dan pilihan yang menjaga keamanan, cari yang melakukan keduanya.", batas: "Kecepatan tidak membenarkan pengabaian keamanan data." }
    ]
  },
  profesionalisme: {
    judul: "Profesionalisme",
    judulLangkah: "Prinsip menjawab",
    inti: [
      { intinya: "Soal profesionalisme menguji tanggung jawab, disiplin, kejujuran, kemampuan mengelola prioritas, dan kesediaan mengembangkan diri." }
    ],
    langkah: [
      ["Cara skor 1–5 bekerja", ["Setiap pilihan punya skor 1 sampai 5. Tidak ada jawaban bernilai 0, kecuali soal dikosongkan.", { tabel: { kolom: ["Skor", "Ciri pilihan"], baris: [
        ["5", "Proaktif, sesuai aturan, dan menuntaskan masalah."],
        ["4", "Benar, tetapi kurang tuntas atau kurang proaktif."],
        ["3", "Netral atau pasif."],
        ["2", "Menghindar, menunda, atau melempar tanggung jawab."],
        ["1", "Melanggar aturan, emosional, atau merugikan orang lain."]
      ] } }, { catatan: "BKN tidak membuka kunci skor TKP. Patokan ini disusun dari kesepakatan umum beberapa bimbel dan contoh soal yang dipublikasikan." }]],
      ["Kapan melapor ke atasan", { tabel: { kolom: ["Keadaan", "Pilihan dengan skor tertinggi"], baris: [
        ["Urusan masih dalam wewenangmu", "Menyelesaikan sendiri dengan cara yang sah (5). Minta izin atau menunggu keputusan atasan sekitar 3–4."],
        ["Pelanggaran serius: ajakan kekerasan, konten anti-Pancasila, korupsi, kebocoran data", "Melapor lewat jalur resmi (5). Menegur secara pribadi sekitar 4."],
        ["Menghindar, misalnya keluar dari grup tanpa berbuat apa-apa", "Sekitar 2–3."]
      ] } }],
      ["Kelola prioritas dan komunikasikan", "Saat tugas bertabrakan atau beban berlebih, susun prioritas, lalu bicarakan dengan atasan."],
      ["Akui kesalahan dan perbaiki", "Kesalahan sendiri disampaikan cepat dan diperbaiki, termasuk mencegah agar tidak terulang."],
      ["Inovasi lewat jalur resmi", "Cara kerja yang lebih baik diusulkan dengan data, bukan diterapkan diam-diam."],
      ["Bertindak dalam batas wewenang", "Berani memutuskan dalam kewenangan dan tetap melapor; tidak melampaui wewenang."]
    ],
    jebakan: [
      ["Lembur sebagai solusi semua masalah", "Komitmen itu baik, tetapi biasanya kalah dari pilihan yang mengatur prioritas dan mencari solusi.", "Pilih yang menyelesaikan penyebab beban kerja, bukan hanya menambah jam kerja."]
    ],
    tips: [
      { tip: "Pilihan yang jujur, tuntas, dan sesuai prosedur biasanya tertinggi.", batas: "Patuh pada atasan tidak berarti menjalankan perintah yang melanggar aturan." }
    ]
  },
  anti_radikalisme: {
    judul: "Anti radikalisme",
    judulLangkah: "Prinsip menjawab",
    inti: [
      { intinya: "Soal anti radikalisme menguji sikap terhadap paham yang memaksakan keyakinan, membenarkan kekerasan, atau menolak Pancasila dan NKRI." },
      "Ketaatan beragama dan sikap kritis lewat jalur sah bukan radikalisme."
    ],
    langkah: [
      ["Cara skor 1–5 bekerja", ["Setiap pilihan punya skor 1 sampai 5. Tidak ada jawaban bernilai 0, kecuali soal dikosongkan.", { tabel: { kolom: ["Skor", "Ciri pilihan"], baris: [
        ["5", "Proaktif, sesuai aturan, dan menuntaskan masalah."],
        ["4", "Benar, tetapi kurang tuntas atau kurang proaktif."],
        ["3", "Netral atau pasif."],
        ["2", "Menghindar, menunda, atau melempar tanggung jawab."],
        ["1", "Melanggar aturan, emosional, atau merugikan orang lain."]
      ] } }, { catatan: "BKN tidak membuka kunci skor TKP. Patokan ini disusun dari kesepakatan umum beberapa bimbel dan contoh soal yang dipublikasikan." }]],
      ["Kapan melapor ke atasan", { tabel: { kolom: ["Keadaan", "Pilihan dengan skor tertinggi"], baris: [
        ["Urusan masih dalam wewenangmu", "Menyelesaikan sendiri dengan cara yang sah (5). Minta izin atau menunggu keputusan atasan sekitar 3–4."],
        ["Pelanggaran serius: ajakan kekerasan, konten anti-Pancasila, korupsi, kebocoran data", "Melapor lewat jalur resmi (5). Menegur secara pribadi sekitar 4."],
        ["Menghindar, misalnya keluar dari grup tanpa berbuat apa-apa", "Sekitar 2–3."]
      ] } }],
      ["Kenali cirinya", { daftar: ["Intoleran.", "Memaksakan keyakinan.", "Menganggap kelompok lain musuh.", "Membenarkan kekerasan.", "Menolak dasar negara."] }],
      ["Rangkul dan berdialog", "Orang yang mulai terpapar didekati dengan baik, dengan melibatkan keluarga dan tokoh moderat."],
      ["Laporkan yang berbahaya", "Ajakan kekerasan, perekrutan, pendanaan, dan konten berbahaya dilaporkan ke platform atau aparat dengan bukti."],
      ["Moderasi beragama", "Taat beragama sekaligus menghormati keyakinan lain, menolak kekerasan, dan menerima konsensus kebangsaan."]
    ],
    jebakan: [
      ["Membalas provokasi", "Membalas hinaan atau menyebarkan konten berbahaya, walaupun untuk membantah, justru memperluas penyebarannya.", "Laporkan kontennya, jangan ikut menyebarkannya."],
      ["Mengucilkan", "Menjauhi orang yang mulai terpapar bisa memperparah rasa terasing yang dimanfaatkan kelompok radikal.", "Rangkul dan ajak berdialog, sambil melibatkan keluarga dan tokoh moderat."]
    ],
    tips: [
      { tip: "Bedakan sikap kritis atau taat beragama dari radikalisme.", batas: "Melaporkan rekan hanya karena berbeda pendapat bukan pencegahan radikalisme." }
    ]
  },
  silogisme: {
    judul: "Silogisme",
    inti: "Silogisme menguji penalaran deduktif: dari premis yang dianggap benar, tarik kesimpulan yang pasti benar. Pakai hanya isi premis. Pengetahuan umum di luar premis tidak boleh ikut dipakai, walaupun premisnya terdengar aneh.",
    langkah: [
      ["Semua A adalah B, semua B adalah C", "Kesimpulannya: semua A adalah C.", "Semua relawan adalah anggota koperasi. Semua anggota koperasi adalah donatur.", "Jadi semua relawan adalah donatur."],
      ["Semua A adalah B, tidak ada B yang C", "Kesimpulannya: tidak ada A yang merupakan C.", "Semua pelari adalah pegawai baru. Tidak ada pegawai baru yang merupakan pengurus RT.", "Jadi tidak ada pelari yang merupakan pengurus RT."],
      ["Sebagian A adalah B, semua B adalah C", "Kesimpulannya: sebagian A adalah C. Kalau premis kedua \"tidak ada B yang C\", kesimpulannya sebagian A bukan C.", "Sebagian penulis adalah guru. Semua guru adalah sarjana.", "Jadi sebagian penulis adalah sarjana."],
      ["Modus ponens dan modus tollens", "Jika p maka q. Kalau p terjadi, q pasti terjadi. Kalau q tidak terjadi, p pasti tidak terjadi.", "Jika hujan turun, jalan licin. Jalan tidak licin.", "Jadi hujan tidak turun."],
      ["Silogisme berantai", "Jika p maka q dan jika q maka r, maka jika p maka r. Bentuk setaranya: jika tidak r, maka tidak p.", "Jika anggaran disetujui, program dilaksanakan. Jika program dilaksanakan, warga puas.", "Jadi jika anggaran disetujui, warga puas."],
      ["Disjungsi (atau)", "Salah satu dari p atau q pasti terjadi. Kalau p tidak terjadi, q pasti terjadi.", "Budi lembur atau laporan tidak selesai. Budi tidak lembur.", "Jadi laporan tidak selesai."]
    ],
    hafalan: "\"Jika p maka q\" setara dengan \"jika tidak q maka tidak p\" (kontraposisi). Tidak setara dengan \"jika q maka p\" atau \"jika tidak p maka tidak q\". Dalam soal kategoris, setiap kelompok yang disebut dianggap punya anggota.",
    jebakan: [
      ["Membalik arah (q terjadi, lalu menyimpulkan p)", "Jika hujan, jalan licin. Jalan licin. Belum tentu hujan, karena jalan bisa licin karena hal lain. Tidak dapat disimpulkan."],
      ["Menyangkal syarat (p tidak terjadi, lalu menyimpulkan q tidak terjadi)", "Jika hujan, jalan licin. Tidak hujan. Belum tentu jalan tidak licin. Tidak dapat disimpulkan."],
      ["\"Sebagian\" dibaca \"tidak semua\"", "Dalam logika, \"sebagian A adalah B\" berarti paling sedikit satu A adalah B. Itu tidak menutup kemungkinan semua A adalah B. Jadi dari \"sebagian A adalah B\" tidak bisa disimpulkan \"sebagian A bukan B\"."],
      ["Dua premis \"sebagian\", atau dua premis yang sama-sama berakhir \"adalah B\"", "Sebagian A adalah B dan sebagian B adalah C: anggota B yang dimaksud bisa berbeda, jadi tidak ada kesimpulan pasti. Begitu juga \"semua A adalah B\" dan \"semua C adalah B\": A dan C sama-sama di dalam B, tetapi belum tentu beririsan."]
    ],
    tips: [
      { tip: "Gambar lingkaran untuk setiap kelompok, lalu cari gambar yang membuat pilihan salah.", batas: "Untuk premis \"sebagian\", satu gambar saja bisa menyesatkan. Coba dua atau tiga kemungkinan gambar sebelum memilih." },
      { tip: "Pilihan \"tidak dapat ditarik kesimpulan\" benar hanya kalau tidak ada pilihan lain yang pasti benar.", batas: "Jangan memilihnya hanya karena soalnya terasa sulit. Cek dulu pola-pola sah di atas." }
    ]
  },

  analitis: {
    judul: "Analitis",
    inti: "Soal analitis memberi beberapa syarat tentang urutan, posisi, atau jadwal, lalu meminta kamu menentukan susunan yang memenuhi semuanya. Kuncinya menulis slot posisi dan mengisinya dari syarat yang paling mengikat. Jenis lain yang sering muncul di latihan adalah teka-teki jujur–bohong: siapa pelakunya jika hanya satu orang yang jujur (atau berbohong).",
    langkah: [
      ["Tulis slot posisi", "Buat kotak 1 sampai 5 (atau Senin sampai Jumat) di kertas buram.", "", ""],
      ["Isi syarat yang pasti dulu", "Posisi tertentu (\"tiba kedua\") dan pasangan yang menempel (\"tepat sebelum\") paling banyak mengurangi kemungkinan.", "Ani tiba kedua. Bayu tiba tepat sebelum Cahya. Dimas tidak tiba keempat. (4 orang)", "Ani di posisi 2. Bayu–Cahya harus berdampingan, jadi hanya bisa di posisi 3–4. Sisa posisi 1 untuk Dimas: Dimas – Ani – Bayu – Cahya."],
      ["Ubah \"lebih awal/lebih tinggi\" menjadi rantai", "A sebelum B dan B sebelum C berarti A … B … C, tetapi jaraknya belum tentu berdekatan.", "", ""],
      ["Untuk soal \"pasti benar\", cari contoh yang membantah", "Sebuah pilihan pasti benar hanya kalau benar di semua susunan yang mungkin. Satu susunan yang membantah sudah cukup untuk mencoretnya.", "", ""],
      ["Duduk melingkar: letakkan satu orang dulu", "Meja bundar bisa diputar tanpa mengubah siapa di sebelah siapa. Jadi taruh satu orang di kursi mana saja, lalu isi yang lain relatif terhadapnya.", "", ""],
      ["Dua dimensi (orang, kota, hari): pakai satu tabel", "Buat lima baris Senin–Jumat dengan dua kolom, nama dan kota. Syarat \"petugas ke X\" menunjuk kolom kota, bukan nama. Isi dulu syarat yang menetapkan hari atau kota, lalu \"tepat sehari\", baru \"lebih awal\" dan \"tidak\".", "Rani bertugas hari Rabu. Petugas ke Ambon bertugas tepat sehari setelah Rani. Sofi bertugas ke Ambon.", "Rani di baris Rabu, jadi petugas ke Ambon di baris Kamis. Sofi ke Ambon, berarti Sofi bertugas hari Kamis. Tiga syarat ini sudah mengisi dua baris."],
      ["Teka-teki jujur–bohong: uji setiap kemungkinan", [{"urut": ["Anggap satu orang sebagai pelaku, lalu tandai tiap pernyataan benar atau salah.", "Kemungkinan yang jumlah benar/salahnya sesuai syarat adalah jawabannya."]}, "Lebih cepat lagi: cari dua pernyataan yang saling bertentangan, karena tepat satu di antaranya benar."], "Hanya satu yang jujur. Rani: “Bukan saya yang memecahkan gelas.” Sofi: “Tono yang memecahkan gelas.” Tono: “Sofi berbohong.” Umar: “Bukan Rani yang memecahkan gelas.”", "Sofi dan Tono saling bertentangan, jadi satu-satunya orang jujur ada di antara mereka. Berarti Rani dan Umar berbohong. Rani berbohong artinya Rani pelakunya, dan Umar yang berbohong juga menunjuk Rani. Cek: hanya pernyataan Tono yang benar."],
      ["Kanan dan kiri saat menghadap ke tengah", "Bayangkan kamu duduk di kursi orang itu dan menghadap ke tengah. Pada gambar meja dari atas, kanannya berada pada arah berlawanan jarum jam.", "Enam orang. A duduk tepat di sebelah kanan B. C duduk berhadapan dengan B.", "Gambar enam kursi dan taruh B di kursi paling bawah. B menghadap ke atas, jadi kanannya kursi kanan bawah: A di sana. C di kursi paling atas, berhadapan dengan B."]
    ],
    jebakan: [
      ["Kanan dan kiri dilihat dari kertas", "Kanan seseorang dihitung dari arah hadapnya. Orang di kursi paling atas gambar menghadap ke bawah, jadi kanannya ada di sisi kiri kertas."],
      ["\"Bersebelahan\" dianggap \"tepat di sebelah kanan\"", "Bersebelahan bisa di kanan atau di kiri. Hanya \"tepat di sebelah kanan\" atau \"kiri\" yang menentukan sisinya."],
      ["\"Lebih awal\" dianggap \"tepat sebelum\"", "A tiba lebih awal daripada B tidak berarti A tepat sebelum B. Bisa ada orang lain di antaranya."],
      ["Berhenti di satu susunan", "Kalau masih ada susunan lain yang memenuhi syarat, pernyataan yang benar di susunanmu belum tentu pasti benar."],
      ["\"Petugas ke X\" dibaca sebagai nama orang", "Petugas ke Medan bisa siapa saja. Syarat itu hanya menempelkan kota ke hari atau ke urutan, sampai ada syarat lain yang menyebut siapa yang bertugas ke Medan."],
      ["\"Y berbohong\" dibaca sebagai tuduhan", "Pernyataan itu tidak berarti Y pelakunya. Artinya pernyataan Y salah, sehingga si pembicara dan Y selalu berlawanan: tepat satu di antara mereka yang jujur."]
    ],
    tips: [
      { tip: "Kerjakan pertanyaan \"jika …\" dengan menambahkan syarat itu ke slot, lalu ulangi pengisian.", batas: "Syarat tambahan hanya berlaku untuk pertanyaan itu, bukan untuk soal lain yang memakai cerita yang sama." },
      { tip: "Uji pilihan jawaban satu per satu kalau syaratnya sulit disusun.", batas: "Untuk soal \"siapa di posisi …\", cara ini lambat kalau semua nama harus dicoba. Pakai hanya bila buntu." }
    ]
  },

  serial: {
    judul: "Serial gambar",
    inti: "Soal serial menampilkan beberapa gambar berurutan, lalu meminta gambar berikutnya. Setiap gambar biasanya terdiri dari beberapa unsur (bentuk, isi, jumlah titik, arah panah, benda kecil di tepi bingkai) yang masing-masing berubah dengan aturannya sendiri.",
    tingkat: [
      { level: "Dasar", judul: "Satu unsur berubah dengan langkah tetap", langkah: [
        ["Kenali delapan posisi bingkai", "Benda kecil (kotak hitam atau bulatan putih) berjalan di delapan posisi: empat pojok dan empat tengah sisi. Satu langkah berarti pindah ke posisi sebelahnya. Dari kiri atas, satu langkah searah jarum jam sampai di atas, dua langkah sampai di kanan atas."],
        ["Hitung langkahnya, lalu pastikan", "Hitung perubahan dari gambar pertama ke kedua, lalu cek bahwa langkah yang sama berlaku untuk pasangan gambar berikutnya. Panah: berapa derajat dan ke arah mana. Benda kecil: berapa posisi dan ke arah mana."],
        ["Lanjutkan satu langkah dari gambar terakhir", "Jawaban adalah gambar terakhir ditambah satu langkah. Pengecoh yang biasa muncul: belum dipindah, arah terbalik, dua langkah, dan setengah langkah."]
      ] },
      { level: "Menengah", judul: "Dua unsur berubah sekaligus", langkah: [
        ["Lacak satu unsur sampai selesai", "Tuntaskan satu unsur dulu, misalnya panah: +45° searah jarum jam. Baru pindah ke unsur berikutnya, misalnya kotak hitam: 3 posisi berlawanan arah jarum jam. Dua unsur sering bergerak ke arah yang berlawanan."],
        ["Jangan berhenti setelah satu unsur cocok", "Di soal Menengah, setiap aturan dipenuhi oleh dua pilihan atau lebih. Satu unsur yang cocok baru menyisakan sekitar separuh pilihan."],
        ["Bentuk atau isi yang berganti", "Kalau bentuk atau isi berganti, tentukan panjang ulangannya: berganti dua bentuk (A, B, A, B) atau tiga bentuk (A, B, C, A). Gambar berikutnya mengikuti urutan itu."]
      ] },
      { level: "Sulit", judul: "Langkah yang tidak tetap", langkah: [
        ["Langkah bertambah", "Tulis besar langkahnya satu per satu. Contoh: panah berputar 45°, 90°, 135°, 180°, jadi langkah berikutnya 225°. Benda kecil yang berpindah 1, 2, 3, 4 posisi berikutnya berpindah 5 posisi. Dengan delapan posisi, 5 posisi searah jarum jam sama dengan 3 posisi berlawanan arah jarum jam."],
        ["Langkah bergantian", "Kalau langkahnya bergantian, misalnya maju 3 lalu mundur 1, langkah berikutnya mengikuti giliran, bukan mengulang langkah terakhir."],
        ["Pakai semua gambar", "Soal Sulit memberi lima gambar. Pastikan polanya cocok di semua pasangan, bukan hanya di dua gambar terakhir."]
      ] }
    ],
    langkah: [
      ["Pisahkan unsurnya", "Jangan melihat gambar secara utuh. Amati satu unsur dulu, misalnya arah panah, dari gambar pertama sampai terakhir.", "", ""],
      ["Cari aturan tiap unsur", "Aturan yang paling sering muncul: berputar dengan sudut tetap (45° atau 90°), bertambah atau berkurang satu, berselang-seling dua bentuk, atau berulang tiap tiga gambar.", "", ""],
      ["Gabungkan dan coret pilihan", "Tentukan nilai setiap unsur untuk gambar berikutnya, lalu coret pilihan yang salah satu unsurnya tidak cocok.", "", ""]
    ],
    jebakan: [
      ["Hanya memperhatikan satu unsur", "Pengecoh biasanya hanya berbeda pada satu unsur. Kalau satu unsur cocok, periksa unsur lainnya juga."],
      ["Salah arah putar", "Bedakan searah jarum jam dan berlawanan arah jarum jam. Pilihan dengan arah putar terbalik hampir selalu ada."],
      ["Satu langkah terlalu jauh", "Pengecoh kadang menampilkan gambar keenam, bukan kelima. Lanjutkan dari gambar keempat, satu langkah saja."],
      ["Benda kecil yang berpindah posisi", "Kalau ada kotak atau bulatan kecil di tepi bingkai, ikuti perpindahannya terpisah dari bentuk utama: kiri atas → atas → kanan atas → kanan → kanan bawah adalah searah jarum jam. Bisa terjadi bersamaan dengan panah yang berputar."],
      ["Menganggap langkahnya tetap", "Kalau langkahnya bertambah atau bergantian, pengecoh yang paling menjebak adalah gambar yang mengulang langkah terakhir."],
      ["Aturan dua benda tertukar", "Kalau kotak hitam dan bulatan putih sama-sama bergerak, pengecoh bisa memakai langkah kotak untuk bulatan dan sebaliknya. Catat langkah masing-masing."]
    ],
    tips: [
      { tip: "Mulai dari unsur yang paling mudah dicek (bentuk atau isi), lalu coret pilihan yang tidak cocok sebelum menghitung putaran.", batas: "Cara ini hanya mempercepat kalau pilihannya memang berbeda di unsur itu. Di soal yang disusun baik, semua pilihan sudah sama di unsur yang tetap, jadi yang membedakan justru unsur yang berubah." },
      { tip: "Ubah arah panah menjadi derajat: atas 0°, kanan 90°, bawah 180°, kiri 270°. Searah jarum jam berarti derajatnya bertambah, dan 360° kembali ke 0°.", batas: "Putaran 180° memberi arah yang sama, searah atau berlawanan arah jarum jam. Untuk putaran 45°, ingat juga arah miring: kanan atas 45°, kanan bawah 135°, kiri bawah 225°, kiri atas 315°." }
    ]
  },

  analogi_gambar: {
    judul: "Analogi gambar",
    inti: "Gambar pertama berubah menjadi gambar kedua dengan beberapa perubahan. Perubahan yang sama diterapkan pada gambar ketiga untuk mendapatkan jawaban.",
    tingkat: [
      { level: "Dasar", judul: "Satu perubahan", langkah: [
        ["Catat satu perubahan dengan angka", "Misalnya: panah diputar 90° searah jarum jam, kotak hitam pindah 1 posisi searah jarum jam, atau titik bertambah 2. Unsur lain yang sama di gambar pertama dan kedua juga tetap di jawaban."],
        ["Terapkan pada gambar ketiga", "Mulailah dari posisi atau arah di gambar ketiga. Pengecoh yang paling sering adalah menyalin posisi dari gambar kedua."]
      ] },
      { level: "Menengah", judul: "Dua perubahan", langkah: [
        ["Tulis keduanya", "Contoh: \"sisi −1, kosong → penuh\". Bentuk berubah lewat jumlah sisi (segi lima menjadi persegi berarti berkurang satu), bukan disalin dari gambar kedua."],
        ["Cek pengecoh setengah jadi", "Pengecoh biasanya sudah menerapkan satu perubahan tetapi lupa yang lain. Pastikan jawaban memuat semua perubahan."]
      ] },
      { level: "Sulit", judul: "Seluruh gambar diputar atau dicerminkan", langkah: [
        ["Kenali tandanya", "Panah, kotak hitam, dan bulatan putih semuanya berpindah bersama secara konsisten. Itu tanda seluruh gambar diputar atau dicerminkan, bukan tiap benda bergerak sendiri."],
        ["Bedakan putar dan cermin", "Putar 90° searah jarum jam: atas → kanan → bawah → kiri, dan pojok kiri atas → pojok kanan atas. Putar 180°: setiap benda pindah ke seberangnya (kiri atas ↔ kanan bawah). Cermin kiri-kanan: kiri ↔ kanan, sedangkan atas dan bawah tetap. Cermin atas-bawah: atas ↔ bawah, sedangkan kiri dan kanan tetap."],
        ["Uji dengan benda yang tidak simetris", "Panah mendatar memberi hasil yang sama, baik diputar 180° maupun dicerminkan kiri-kanan: keduanya jadi menghadap ke arah sebaliknya. Pakai benda lain, misalnya kotak di pojok kiri atas (diputar 180° pindah ke kanan bawah, dicerminkan kiri-kanan pindah ke kanan atas), untuk memutuskan mana yang benar."]
      ] }
    ],
    langkah: [
      ["Catat perubahan dari gambar pertama ke kedua", "Untuk setiap unsur: berubah atau tidak? Kalau berubah, bagaimana: berputar berapa derajat, bertambah berapa titik, sisi bertambah, isi berganti?", "", ""],
      ["Terapkan perubahan yang sama", "Mulai dari gambar ketiga, bukan dari gambar kedua. Unsur yang tidak berubah di pasangan pertama juga tidak berubah di pasangan kedua.", "", ""]
    ],
    jebakan: [
      ["Menyalin gambar kedua", "Jawaban bukan gambar kedua. Perubahannya diterapkan pada gambar ketiga."],
      ["Perubahan tidak lengkap", "Pengecoh sering hanya menerapkan sebagian perubahan, misalnya panah sudah diputar tetapi isinya lupa diganti."],
      ["Geser atau cermin?", "Perpindahan kotak kecil dari kiri atas ke kanan atas bisa dibaca sebagai geser dua posisi searah jarum jam atau dicerminkan kiri-kanan. Soal di aplikasi ini dipilih supaya semua tafsiran wajar memberi jawaban yang sama.", "Lihat benda lainnya: kalau panah juga tercermin, aturannya cermin."],
      ["Putar 180° disangka cermin", "Pengecoh soal Sulit sering berupa gambar ketiga yang diputar 180°, padahal aturannya cermin, atau sebaliknya. Cek satu benda yang hasilnya berbeda pada kedua cara."],
      ["Hanya sebagian benda yang diubah", "Kalau seluruh gambar diputar, panah dan benda kecil di bingkai ikut berputar. Pengecoh bisa memutar panah saja."]
    ],
    varian: {
      judul: "Model ikon: empat benda dari dua kelompok",
      pengantar: "Varian ini beredar di media sosial sebagai \"model terbaru\", tetapi belum bisa dipastikan muncul di SKD. Bentuknya tetap analogi gambar: gambar pertama berubah menjadi gambar kedua, lalu perubahan yang sama diterapkan pada gambar ketiga. Bedanya, setiap kotak berisi empat ikon benda nyata. Di aplikasi ini, varian ini ada di tombol \"Model ikon\" dan muncul satu soal di setiap Tryout 4–6.",
      langkah: [
        ["Kelompokkan ikonnya dulu", { daftar: [
          "Setiap kotak memuat ikon dari dua kelompok, misalnya buah dan kendaraan, hewan dan tumbuhan, pakaian dan makanan, atau bangun datar dan cuaca/langit.",
          "Bendanya berganti di setiap kotak: apel bisa menjadi anggur, mobil menjadi pesawat. Jangan melacak bendanya. Yang dilacak adalah kelompok dan warnanya.",
          "Tulis singkat isi keempat posisi, misalnya \"B-h\" untuk buah hitam dan \"K-p\" untuk kendaraan putih (putih berarti hanya garis tepi)."] },
          { judul: "Empat posisi dalam satu kotak", gambar: "ikon-posisi" },
          { judul: "Contoh dua kelompok: bendanya berganti, yang dicatat kelompok dan warnanya", gambar: "ikon-kelompok" }],
        ["Cari perpindahan posisinya", { tabel: { kolom: ["Perpindahan", "Cara mengeceknya"], baris: [
          ["Putar 90° searah jarum jam", "Isi kiri atas pindah ke kanan atas, kanan atas ke kanan bawah, kanan bawah ke kiri bawah, kiri bawah ke kiri atas."],
          ["Putar 90° berlawanan arah", "Isi kiri atas pindah ke kiri bawah, kiri bawah ke kanan bawah, kanan bawah ke kanan atas, kanan atas ke kiri atas."],
          ["Putar 180°", "Setiap isi pindah ke pojok seberangnya: kiri atas ↔ kanan bawah, kanan atas ↔ kiri bawah."],
          ["Cermin kiri–kanan", "Kolom kiri dan kanan bertukar; baris tidak berubah."],
          ["Cermin atas–bawah", "Baris atas dan bawah bertukar; kolom tidak berubah."],
          ["Cermin diagonal", "Dua pojok pada satu diagonal tetap di tempatnya, dua pojok lainnya bertukar."]] } },
          { judul: "Ketujuh perpindahan. Angka menunjukkan isi posisi semula; ikuti kotak yang diarsir (isi kiri atas). Garis putus-putus adalah garis cermin.", gambar: "ikon-gerak" },
          { catatan: "Karena kelompoknya hanya dua, beberapa perpindahan bisa menghasilkan susunan kelompok yang sama. Pakai warna untuk memastikan perpindahan mana yang benar." }],
        ["Cek aturan warnanya", { daftar: [
          ["Ikut ikonnya:", "warna hitam atau putih terbawa saat ikon berpindah. Ini aturan level Dasar."],
          ["Dibalik:", "setelah berpindah, yang hitam menjadi putih dan yang putih menjadi hitam."]] }, { catatan: "Kalau letak hitam dan putih tidak berubah sementara kelompoknya berpindah, perpindahannya hampir selalu bisa dibaca dengan dua cara. Soal seperti itu tidak dipakai di aplikasi ini." }],
        ["Level Sulit: cek apakah kelompoknya ditukar", { intinya: "Kalau tidak ada perpindahan yang cocok dengan kelompok dan warna sekaligus, coba tukar kelompoknya: setiap buah diganti kendaraan dan setiap kendaraan diganti buah, lalu cek lagi perpindahannya." }],
        ["Terapkan pada gambar ketiga", { urut: [
          "Tulis isi keempat posisi gambar ketiga.",
          "Jalankan perpindahannya, lalu aturan warna, lalu tukar kelompok bila ada.",
          "Cari pilihan yang kelompok dan warnanya sama di keempat posisi. Bendanya boleh apa saja."] }],
        ["Contoh langkah demi langkah", { gambar: "ikon-contoh" }]
      ],
      jebakan: [
        ["Melacak bendanya", "Mencari apel di gambar kedua tidak ada gunanya karena bendanya selalu berganti.", "Tulis kelompok dan warna di keempat posisi, lalu abaikan nama bendanya."],
        ["Menjalankan separuh aturan", "Pengecoh yang paling sering: posisi sudah dipindah tetapi warnanya belum dibalik, atau sudah dicerminkan tetapi kelompoknya belum ditukar.", "Sebelum memilih, cek ulang tiga hal: posisi, warna, dan kelompok."],
        ["Arah putar terbalik", "Putar searah dan berlawanan arah jarum jam biasanya sama-sama ada di pilihan.", "Ikuti satu pojok saja: isi kiri atas pindah ke mana?"],
        ["Dua aturan sama-sama cocok", { daftar: [
          "Dengan dua kelompok saja, perubahan gambar pertama ke kedua kadang bisa dijelaskan dengan dua cara, misalnya putar 90° atau cermin diagonal.",
          "Kalau kedua cara itu memberi jawaban berbeda, soalnya cacat. Salah satu contoh model ini yang beredar di media sosial punya masalah seperti itu.",
          "Warna juga bisa dibaca sebagai pola tersendiri yang berpindah dengan caranya sendiri, terpisah dari kelompok.", "Soal di aplikasi ini sudah diperiksa dengan semua tafsiran itu: setiap aturan yang cocok dengan gambar pertama → kedua memberi jawaban yang sama."] }, "Di ujian, mulai dari aturan yang paling sederhana (satu perpindahan), lalu pastikan warnanya ikut cocok."],
        ["Kelompok yang bisa diperdebatkan", "Jamur bukan tumbuhan, dan tomat bisa dianggap buah atau sayur. Soal yang baik menghindari benda seperti itu.", "Kalau ragu pada satu benda, putuskan dari posisi dan warna ikon lain yang kelompoknya jelas."]
      ]
    },
    tips: [
      { tip: "Tulis perubahannya singkat, misalnya \"+90°, kosong→penuh\".", batas: "Kalau perubahan jumlah bisa dibaca dua cara (misalnya 2 → 4 bisa +2 atau ×2), soal yang baik tidak akan membuat dua cara itu memberi jawaban berbeda. Aplikasi ini membuang soal seperti itu." }
    ]
  },

  penalaran_matriks: {
    judul: "Penalaran matriks",
    baru: "Materi baru di SKD 2026.",
    inti: "Susunan 3 × 3 gambar dengan satu kotak kosong. Pola bisa berjalan per baris, per kolom, atau keduanya. Setiap unsur (bentuk, isi, jumlah, arah) bisa punya aturan sendiri.",
    langkah: [
      ["Cek baris dulu, lalu kolom", "Untuk setiap unsur, tanyakan: sama dalam satu baris? sama dalam satu kolom? atau setiap baris memuat ketiga variasinya masing-masing sekali?", "", ""],
      ["Aturan \"masing-masing sekali\"", "Kalau baris pertama berisi lingkaran, persegi, segi lima, dan baris kedua juga memuat ketiganya dalam urutan lain, baris ketiga pasti juga memuat ketiganya. Kotak kosong diisi bentuk yang belum muncul di baris itu.", "", ""],
      ["Aturan bertambah", "Jumlah titik atau putaran panah bisa bertambah tetap ke kanan dan ke bawah. Hitung selisih ke kanan dan ke bawah dari kotak yang lengkap.", "", ""],
      ["Kotak kosong bisa di mana saja", "Tanda tanya tidak selalu di kanan bawah. Ambil aturannya dari baris dan kolom yang lengkap, lalu terapkan ke kotak kosong dari dua arah: baris dan kolomnya.", "", ""],
      ["Operasi antar-kolom (gambar garis)", ["Gambar ketiga tiap baris bisa hasil operasi gambar pertama dan kedua:", {"daftar": ["Digabung semua.", "Garis yang sama hilang, sisanya digabung.", "Hanya garis yang sama yang tersisa.", "Gambar pertama dikurangi garis yang ada di gambar kedua."]}, "Uji keempatnya pada baris 1 dan 2, lalu pakai yang cocok untuk baris 3."], "", ""]
    ],
    tingkat: [
      { level: "Dasar", judul: "Satu unsur maju di setiap baris", langkah: [
        ["Setiap baris punya awal sendiri", "Panah bisa berputar dengan langkah yang sama dari kiri ke kanan di setiap baris, tetapi tiap baris dimulai dari arah berbeda. Hitung langkahnya dari baris yang lengkap, lalu lanjutkan dari kotak di sebelah tanda tanya."],
        ["Jangan menyalin kotak tetangga", "Kotak di atas atau di kiri tanda tanya hampir tidak pernah sama dengan jawabannya. Yang sama di setiap baris adalah besar langkahnya, bukan isinya."]
      ] },
      { level: "Menengah", judul: "Dua aturan, arah bisa berbeda", langkah: [
        ["Satu unsur per baris, satu per kolom", "Contoh: bentuk mengikuti aturan \"masing-masing sekali\", sedangkan panah berputar dari atas ke bawah di setiap kolom. Kerjakan per unsur dan tulis arah bacanya."],
        ["Tanda tanya di tengah atau di awal", "Kalau tanda tanya di awal baris, mundurlah satu langkah dari kotak di sebelahnya. Kalau di tengah, cek dari dua sisi."]
      ] },
      { level: "Sulit", judul: "Awal baris ikut bergeser", langkah: [
        ["Dua pergeseran sekaligus", "Di dalam baris ada langkah tetap, dan awal setiap baris juga bergeser tetap dari baris di atasnya. Cara paling aman: baca dari arah yang lengkap (baris atau kolom yang berisi tiga kotak), lalu cek dari arah lainnya."],
        ["Tiga unsur", "Kalau tiga unsur berubah, coret pilihan per unsur. Setiap aturan biasanya dipenuhi dua pilihan, jadi jawabannya baru tunggal setelah semua aturan dicek."],
        ["Operasi garis", "Soal garis termasuk Menengah atau Sulit. Uji operasinya di dua baris, karena satu baris bisa cocok dengan lebih dari satu operasi."]
      ] }
    ],
    bentukCatatan: "BKN belum merilis contoh soal resmi penalaran matriks. Pola di aplikasi ini mengikuti bentuk umum tes matriks (seperti tes penalaran Raven) yang sesuai definisi resmi: memahami pola dari berbagai sudut pandang dalam susunan matriks.",
    jebakan: [
      ["Hanya melihat baris terakhir", "Dua gambar di baris terakhir tidak cukup untuk menentukan aturan. Ambil aturannya dari baris dan kolom yang lengkap."],
      ["Langsung menggabungkan semua garis", "Pada soal operasi antar-kolom, pengecoh paling umum adalah gabungan semua garis. Cek dulu di baris 1: apakah garis yang ada di kedua gambar tetap muncul, atau justru hilang?"],
      ["Menyalin kotak tetangga", "Pengecoh sering berupa salinan kotak di kiri atau di atas tanda tanya. Kalau unsurnya berubah dari kotak ke kotak, salinan pasti salah."],
      ["Lupa pergeseran antarbaris", "Di soal Sulit, menyamakan dengan baris pertama tanpa menambah pergeseran baris memberi jawaban yang salah."]
    ],
    tips: [
      { tip: "Kerjakan per unsur dan coret pilihan setiap kali satu unsur sudah pasti.", batas: "Kalau setelah semua unsur dicek masih tersisa dua pilihan, kemungkinan ada unsur yang belum kamu perhatikan (misalnya isi arsir)." }
    ]
  },

  berhitung: {
    judul: "Berhitung",
    inti: "Soal berhitung menguji ketelitian dan kecepatan hitung tanpa kalkulator: urutan operasi, pecahan, desimal, persen, akar, dan pangkat. Kuncinya bukan menghitung lebih cepat, tetapi memilih jalan hitung yang lebih pendek.",
    langkah: [
      ["Kerjakan kali dan bagi dulu", "Setelah itu tambah dan kurang dari kiri ke kanan.", "27 + 3 × 4 − 16 ÷ 8", "3 × 4 = 12 dan 16 ÷ 8 = 2, lalu 27 + 12 − 2 = 37."],
      ["Ubah persen ke pecahan", "Persen sering lebih mudah dihitung sebagai pecahan sederhana.", "35% × 240", "35% = 7/20, jadi 240 ÷ 20 × 7 = 12 × 7 = 84."],
      ["Pakai selisih kuadrat", "Dua bilangan yang berjarak sama dari angka bulat: (p − q)(p + q) = p² − q².", "48 × 52", "48 × 52 = 50² − 2² = 2.500 − 4 = 2.496."],
      ["Kuadrat bilangan berakhiran 5", "Kalikan bilangan di depan angka 5 dengan bilangan sesudahnya, lalu tulis 25 di belakang. Cara ini berlaku untuk semua bilangan berakhiran 5.", "65² dan 115²", "6 × 7 = 42, jadi 65² = 4.225. 11 × 12 = 132, jadi 115² = 13.225."],
      ["Kuadrat dekat angka bulat", "Pakai (a + b)² = a² + 2ab + b² atau (a − b)² = a² − 2ab + b², dengan a angka bulat terdekat (50, 100, dan seterusnya).", "53² dan 97²", "53² = 2.500 + 2 × 50 × 3 + 9 = 2.809. 97² = 10.000 − 2 × 100 × 3 + 9 = 9.409."],
      ["Kali 5, 25, atau 125: bagi dulu", "5 = 10 ÷ 2, 25 = 100 ÷ 4, dan 125 = 1.000 ÷ 8. Bagi bilangan lainnya dengan 2, 4, atau 8, lalu kalikan 10, 100, atau 1.000. Kalau tidak habis dibagi, hasil baginya desimal dan cara ini tetap berlaku.", "36 × 25, 16 × 125, dan 37 × 25", "36 ÷ 4 = 9, jadi 36 × 25 = 900. 16 ÷ 8 = 2, jadi 16 × 125 = 2.000. 37 ÷ 4 = 9,25, jadi 37 × 25 = 925."],
      ["Keluarkan faktor yang sama", "Kalau satu bilangan muncul di dua suku, kelompokkan.", "37 × 99 + 37", "37 × (99 + 1) = 37 × 100 = 3.700."],
      ["Operasi buatan (simbol): ikuti rumusnya", "Ganti a dan b sesuai letaknya, dan kerjakan isi kurung lebih dulu.", "a ⊕ b = 2a + b. Hitung (3 ⊕ 4) ⊕ 2.", "3 ⊕ 4 = 2 × 3 + 4 = 10. Lalu 10 ⊕ 2 = 2 × 10 + 2 = 22."],
      ["KPK dan FPB lewat faktor prima", "KPK: semua faktor prima yang muncul, pangkat tertinggi. FPB: faktor prima yang ada di semua bilangan, pangkat terendah.", "12, 18, dan 30", "12 = 2² × 3, 18 = 2 × 3², 30 = 2 × 3 × 5. KPK = 2² × 3² × 5 = 180. FPB = 2 × 3 = 6."],
      ["Tebak akar dari angka satuan", ["Hanya untuk bilangan kuadrat sempurna. Tentukan dulu puluhannya dari kuadrat terdekat, lalu satuannya dari angka terakhir:", {"tabel": {"kolom": ["Angka terakhir bilangan", "Angka satuan akarnya"], "baris": [["1", "1 atau 9"], ["4", "2 atau 8"], ["9", "3 atau 7"], ["6", "4 atau 6"], ["5", "5"], ["0", "0"]]}}, "Bilangan yang berakhiran 2, 3, 7, atau 8 pasti bukan bilangan kuadrat."], "√1.764", "40² = 1.600 dan 50² = 2.500, jadi akarnya 40-an. Angka terakhir 4 berasal dari 2 atau 8, jadi 42 atau 48. 45² = 2.025 lebih besar dari 1.764, jadi 42. Cek: 42² = 1.764."]
    ],
    hafalan: "Pecahan, desimal, persen: 1/8 = 0,125 = 12,5% · 3/8 = 0,375 · 5/8 = 0,625 · 7/8 = 0,875 · 1/5 = 0,2 · 1/20 = 0,05 · 1/25 = 0,04 · 1/3 ≈ 0,333 · 1/6 ≈ 0,167. Kuadrat 11–20: 121, 144, 169, 196, 225, 256, 289, 324, 361, 400.",
    jebakan: [
      ["Mengerjakan dari kiri tanpa mendahulukan kali dan bagi", "27 + 3 × 4 dihitung (27 + 3) × 4 = 120. Yang benar 27 + 12 = 39."],
      ["Menjumlahkan pembilang dengan pembilang, penyebut dengan penyebut", "1/2 + 1/3 bukan 2/5. Samakan penyebut dulu: 3/6 + 2/6 = 5/6."],
      ["Menukar a dan b pada operasi buatan", "Kalau a ⊕ b = 2a + b, maka 3 ⊕ 4 = 10, tetapi 4 ⊕ 3 = 11. Operasi buatan belum tentu bisa dibolak-balik."],
      ["KPK tertukar dengan FPB", "KPK tidak pernah lebih kecil dari bilangan terbesar, dan FPB tidak pernah lebih besar dari bilangan terkecil. Cek ini dulu sebelum memilih."],
      ["Berhenti di nilai x", "Kalau yang ditanya 5x + 7, hitung x dulu lalu masukkan. Nilai x sendiri sering ada di pilihan sebagai pengecoh."]
    ],
    tips: [
      { tip: "Cek angka satuan untuk mencoret pilihan.", batas: "Hanya untuk penjumlahan, pengurangan, dan perkalian bilangan bulat yang hasil akhirnya positif. Kalau hasilnya negatif, cara ini menyesatkan: 23 − 47 = −24, padahal hitungan satuan 3 − 7 memberi 6. Kalau ada pembagian atau desimal, atau dua pilihan bersatuan sama, tetap hitung." },
      { tip: "a% dari b sama dengan b% dari a. Contoh: 16% × 25 = 25% × 16 = 16 ÷ 4 = 4.", batas: "Selalu berlaku, karena keduanya sama dengan a × b ÷ 100. Pakai urutan yang persennya lebih mudah, misalnya 25% atau 50%." },
      { tip: "Perkirakan dulu hasilnya untuk mencoret pilihan yang jauh.", batas: "Kalau pilihan saling berdekatan, perkiraan tidak cukup untuk memilih." }
    ]
  },

  perbandingan_kuantitatif: {
    judul: "Perbandingan kuantitatif",
    format: "Kisi-kisi 2026 menyebut dua atau tiga data kuantitatif. Soal tiga data (P, Q, R) diberi label Format 2026.",
    inti: "Soal ini meminta kamu membandingkan dua atau tiga besaran. Kalau nilainya bisa dihitung pasti, hitung saja. Kalau ada variabel dengan beberapa kemungkinan nilai, periksa semua kemungkinan sebelum memilih.",
    langkah: [
      ["Hitung kalau nilainya pasti", "Sederhanakan P dan Q menjadi angka, lalu bandingkan.", "P = 3/8 × 64, Q = 15% × 160", "P = 24 dan Q = 24, jadi P = Q."],
      ["Ingat akar negatif", "Variabel berpangkat genap punya dua kemungkinan nilai.", "x² = 16, P = x, Q = 4", "x bisa 4 (P = Q) atau −4 (P < Q). Hubungannya berbeda, jadi tidak dapat ditentukan."],
      ["Uji beberapa angka untuk rentang", "Coba angka di dalam rentang, termasuk angka istimewa seperti 1 dan 2.", "a > 1, P = a², Q = 2a", "a = 1,5: 2,25 < 3. a = 3: 9 > 6. Hubungannya berubah, jadi tidak dapat ditentukan."],
      ["Pecahan yang sangat dekat: kali silang", "Untuk a/b dan c/d, bandingkan a × d dengan c × b.", "P = 31/32, Q = 25/26", "31 × 26 = 806 dan 25 × 32 = 800, jadi P > Q. Cara cepat: keduanya kurang dari 1 sebesar 1/32 dan 1/26. Kekurangan yang lebih kecil berarti nilainya lebih besar."],
      ["Luas dan keliling", "Untuk keliling yang sama, persegi punya luas terbesar. Untuk luas yang sama, persegi punya keliling terkecil.", "Persegi panjang 12 cm × 8 cm dan persegi yang kelilingnya sama", "Kelilingnya 2 × (12 + 8) = 40 cm, jadi sisi persegi 10 cm. Luas 96 cm² dibanding 100 cm²: persegi lebih luas."],
      ["Samakan bentuk untuk mengurutkan", "Ubah pecahan dan persen ke desimal, lalu bandingkan digit demi digit.", "P = 3/8, Q = 36%, R = 0,37", "P = 0,375, Q = 0,36, R = 0,37. Urutan dari terkecil: Q < R < P."],
      ["Tiga data: hitung, urutkan, lalu cek yang sama", "Hitung P, Q, dan R satu per satu, lalu tulis urutannya dari yang terkecil. Kalau ada dua nilai sama, tulis dengan tanda =.", "P = 25% dari 72, Q = 3/4 × 24, R = 0,6 × 30", "P = 18, Q = 18, R = 18, jadi P = Q = R. Pilihan P < Q < R salah walaupun urutan hurufnya sama."],
      ["Tiga data dengan x: uji semua nilai x", "Kalau x hanya boleh beberapa bilangan bulat, hitung P, Q, R untuk setiap nilai x. Hubungannya bisa ditentukan hanya kalau urutannya sama untuk semua x.", "x bulat, 1 < x < 5; P = x², Q = 2x, R = 3x + 4", "x = 2: P = Q < R. x = 3: Q < P < R. Urutannya berubah, jadi tidak dapat ditentukan."],
    ],
    jebakan: [
      ["Menguji satu angka saja", "Satu contoh hanya membuktikan satu kemungkinan. Untuk memilih \"P > Q\", hubungan itu harus berlaku untuk semua nilai yang mungkin."],
      ["Memaksa tanda < pada nilai yang sama", "Di soal tiga data, nilai yang sama sengaja dibuat. Kalau P = 18 dan R = 18, pilihan yang menulis P < R salah."],
      ["Memilih urutan yang benar untuk satu nilai x saja", "Kalau urutannya berubah untuk nilai x lain, jawabannya \"tidak dapat ditentukan\"."],
      ["Naik lalu turun dengan persen yang sama", "Naik 10% lalu turun 10% tidak kembali ke harga awal: 1,1 × 0,9 = 0,99, jadi 1% lebih rendah."],
      ["Lupa ½ pada luas segitiga", "Luas segitiga = ½ × alas × tinggi. Alas 10 cm dan tinggi 8 cm memberi 40 cm², bukan 80 cm²."],
      ["Keliling persegi panjang tanpa dikali 2", "Keliling = 2 × (p + l). Persegi panjang 12 cm × 8 cm kelilingnya 40 cm, bukan 20 cm."]
    ],
    tips: [
      { tip: "\"Tidak dapat ditentukan\" benar kalau ada dua kemungkinan yang memberi hubungan berbeda.", batas: "Kalau P dan Q bisa dihitung menjadi satu angka pasti, jawabannya tidak pernah \"tidak dapat ditentukan\"." },
      { tip: "Untuk rentang 0 < a < 1, pangkat yang lebih tinggi memberi nilai lebih kecil, dan akar memberi nilai lebih besar.", batas: "Hanya untuk bilangan antara 0 dan 1. Untuk a > 1 berlaku kebalikannya." },
      { tip: "Untuk variabel dengan rentang, uji angka yang memenuhi syarat soal: 0, 1, −1, pecahan seperti ½, dan bilangan besar.", batas: "Uji angka hanya bisa membuktikan \"tidak dapat ditentukan\" (dua angka memberi hubungan berbeda). Kalau semua angka uji memberi hubungan yang sama, itu belum bukti. Pastikan lewat P − Q, misalnya a² − 2a = a(a − 2): tandanya berubah di a = 2." },
      { tip: "Naik p% lalu turun p% (atau turun dulu lalu naik) selalu berakhir lebih rendah p² ÷ 100 persen. Naik 20% lalu turun 20%: 1,2 × 0,8 = 0,96, jadi turun 4%.", batas: "Hanya kalau kedua persentasenya sama dan dihitung bertingkat. Kalau berbeda, kalikan faktornya: naik 20% lalu turun 10% = 1,2 × 0,9 = 1,08, jadi naik 8%." }
    ]
  },

  soal_cerita: {
    judul: "Soal cerita",
    inti: "Soal cerita menguji kemampuan menerjemahkan cerita menjadi hitungan. Sebagian besar soal SKD memakai beberapa pola yang berulang: diskon, untung-rugi, kecepatan, pekerjaan, rata-rata, perbandingan, dan umur. Situs latihan juga sering memuat kombinatorika dan peluang, jadi pola itu ikut dibahas di sini.",
    langkah: [
      ["Diskon bertingkat dikalikan, bukan dijumlah", "Diskon kedua dihitung dari harga setelah diskon pertama.", "Rp200.000, diskon 20% lalu 10%", "200.000 × 0,8 × 0,9 = Rp144.000, bukan Rp140.000 (diskon 30% sekaligus)."],
      ["Untung dan rugi dihitung dari harga beli", "Persentase untung = untung ÷ harga beli × 100%.", "Beli Rp20.000, jual Rp25.000", "Untung Rp5.000. 5.000 ÷ 20.000 × 100% = 25%."],
      ["Kerja bersama dua orang", "Waktu bersama = (a × b) ÷ (a + b).", "A 6 jam, B 12 jam", "(6 × 12) ÷ (6 + 12) = 72 ÷ 18 = 4 jam."],
      ["Jumlah pekerja × hari tetap", "Hitung total pekerjaan dalam satuan orang-hari.", "12 orang 15 hari; setelah 5 hari ditambah 3 orang", "Total 180 orang-hari, sisa 12 × 10 = 120. Dengan 15 orang: 120 ÷ 15 = 8 hari."],
      ["Berpapasan: kecepatan dijumlah", "Dua kendaraan yang saling mendekat memperpendek jarak dengan kecepatan gabungan. Kalau searah (menyusul), kecepatannya dikurangi.", "Jarak 130 km, 80 km/jam dan 50 km/jam", "130 ÷ (80 + 50) = 1 jam."],
      ["Rata-rata: kerjakan dengan jumlah", "Ubah rata-rata menjadi jumlah dulu.", "18 siswa rata-rata 70, ditambah 1 siswa menjadi 68", "19 × 68 − 18 × 70 = 1.292 − 1.260 = 32."],
      ["Harga awal dari harga akhir: bagi", "Kalau harga naik p%, harga akhir = harga awal × (100 + p)%.", "Setelah naik 25% menjadi Rp150.000", "150.000 ÷ 1,25 = Rp120.000, bukan 150.000 − 25%."],
      ["Kombinasi atau permutasi: apakah urutan penting?", ["Tukar dua orang yang terpilih, lalu lihat hasilnya.", {"tabel": {"kolom": ["Setelah ditukar", "Pakai", "Cara menghitung"], "baris": [["Tetap sama (tim dengan tugas sama)", "Kombinasi", "Kalikan k angka menurun dari n, lalu bagi k!"], ["Berbeda (ketua dan wakil)", "Permutasi", "Kalikan saja, tanpa dibagi"]]}}], "Dari 40 orang dipilih 2 orang untuk tim; lalu dari 40 orang dipilih ketua dan wakil", "Tim: 40 × 39 ÷ 2 = 780. Ketua dan wakil: 40 × 39 = 1.560. Hasil permutasi selalu k! kali hasil kombinasi."],
      ["Syarat khusus: urus dulu bagian yang sudah pasti", "Kalau satu orang pasti ikut, pilih sisanya dari orang lain. Duduk melingkar: tetapkan satu orang, jadi (n − 1)!. Dua orang harus berdampingan: anggap satu unit, susun, lalu kalikan 2.", "Dari 20 orang dipilih 3 orang, dan Ani pasti ikut", "Tinggal memilih 2 dari 19 orang: 19 × 18 ÷ 2 = 171."],
      ["Soal dua langkah: tulis hasil antaranya", "Banyak pengecoh adalah hasil berhenti di langkah pertama. Tulis hasil langkah 1, lalu tanyakan dasar langkah 2: harga awal, harga setelah diskon, atau bagian orang tertentu?", "Rp2.500.000, diskon 20%, lalu biaya pemasangan 10% dari harga setelah diskon", "Langkah 1: 2.500.000 × 0,8 = 2.000.000. Langkah 2: 2.000.000 × 1,1 = Rp2.200.000. Rp2.250.000 (−20% + 10% = −10% sekaligus) adalah jebakan."],
      ["Kecepatan rata-rata = jarak total ÷ waktu total", "Jangan merata-rata dua kecepatan begitu saja. Hitung dulu waktu setiap bagian perjalanan.", "90 km pergi dengan 45 km/jam, pulang lewat jalan yang sama dengan 36 km/jam", "Waktu: 2 jam + 2,5 jam = 4,5 jam. Rata-rata = 180 ÷ 4,5 = 40 km/jam, bukan (45 + 36) ÷ 2 = 40,5."],
      ["Peluang = yang diminta ÷ semua kemungkinan", "Hitung keduanya dengan cara yang sama. Dua dadu punya 6 × 6 = 36 kemungkinan, karena (1, 2) dan (2, 1) dihitung terpisah.", "Kotak berisi 8 bola merah dan 2 bola putih, diambil 2 sekaligus. Peluang keduanya merah?", "Cara dua merah: 8 × 7 ÷ 2 = 28. Semua cara: 10 × 9 ÷ 2 = 45. Peluangnya 28/45."]
    ],
    jebakan: [
      ["Persen dari angka yang salah", "Untung dihitung dari harga beli, harga awal didapat dengan membagi. Baca dulu \"dari apa\" persentasenya."],
      ["Satuan waktu", "1,5 jam = 90 menit, bukan 150 menit. Ubah ke menit sebelum menjumlahkan jam."],
      ["Menyusul vs berpapasan", "Searah (menyusul): pakai selisih kecepatan, dan hitung dulu jarak yang sudah ditempuh orang pertama. Berlawanan arah (berpapasan): kecepatan dijumlahkan."],
      ["Campuran larutan", "Kadar campuran = total zat murni ÷ total volume. Merata-rata kadar langsung hanya benar kalau volumenya sama."],
      ["Bunga tunggal per tahun", "Bunga n bulan = tabungan × persen × n/12. Jawaban yang diminta biasanya jumlah tabungan (awal + bunga), bukan bunganya saja."],
      ["Himpunan", "Yang ikut keduanya terhitung dua kali, jadi kurangi sekali: A + B − keduanya. Sisanya dari total adalah yang tidak ikut keduanya."],
      ["Skala peta", "1 km = 100.000 cm. Kalikan jarak di peta dengan angka skala, lalu bagi 100.000 untuk mendapat kilometer."],
      ["Rata-rata kelompok", "Kalau rata-rata 50 peserta 70 dan 20 di antaranya rata-ratanya 76, sisanya bukan 64 (70 − 6). Selisih hanya seimbang kalau jumlah orangnya sama. Hitung lewat jumlah: (50 × 70 − 20 × 76) ÷ 30 = 66."],
      ["Kombinasi dan permutasi tertukar", "Pilihan jawaban hampir selalu memuat keduanya. Tim dengan tugas sama: urutan tidak penting, jadi dibagi k!. Jabatan berbeda: urutan penting, jadi tidak dibagi."],
      ["Pengambilan kedua tanpa dikembalikan", "Kalau diambil sekaligus atau tidak dikembalikan, isi kotak berkurang. 8/10 × 8/10 hanya benar kalau bola pertama dikembalikan; yang benar 8/10 × 7/9 = 28/45."]
    ],
    tips: [
      { tip: "Masukkan pilihan jawaban ke soal (uji balik).", batas: "Paling efektif untuk soal umur dan persamaan. Untuk soal yang banyak langkahnya, menghitung langsung biasanya lebih cepat." },
      { tip: "Tulis angka dalam ribuan untuk soal uang (200.000 → 200).", batas: "Jangan lupa mengembalikan satuannya di akhir. Pilihan jawaban sering berbeda tiga angka nol." },
      { tip: "Diskon a% lalu b% sama dengan diskon total a + b − (a × b ÷ 100) persen. Diskon 20% lalu 10%: 30 − 2 = 28%, jadi Rp200.000 menjadi Rp144.000.", batas: "Hanya untuk dua diskon bertingkat. Kalau ada tambahan biaya atau pajak, pakai faktor pengali: × 0,8 × 1,1." },
      { tip: "Kecepatan rata-rata pergi-pulang = 2 × v₁ × v₂ ÷ (v₁ + v₂). Contoh: 2 × 45 × 36 ÷ 81 = 40 km/jam.", batas: "Hanya kalau jarak pergi dan pulang sama. Kalau yang sama adalah lamanya (1 jam dengan 45 km/jam lalu 1 jam dengan 36 km/jam), rata-ratanya (45 + 36) ÷ 2 = 40,5 km/jam." },
      { tip: "Kerja bersama tiga orang atau lebih: jumlahkan bagian pekerjaan per jam. A 6 jam, B 12 jam, C 4 jam: 1/6 + 1/12 + 1/4 = 1/2 pekerjaan per jam, jadi selesai dalam 2 jam.", batas: "Rumus (a × b) ÷ (a + b) hanya untuk dua orang. Kalau ada yang berhenti di tengah jalan, hitung dulu bagian yang sudah selesai." },
      { tip: "Selisih umur dua orang tidak pernah berubah. Ayah 36 tahun dan anak 12 tahun: 12 tahun lagi menjadi 48 dan 24, selisihnya tetap 24.", batas: "Yang tetap hanya selisihnya. Perbandingannya berubah: 3 : 1 sekarang, 2 : 1 dua belas tahun lagi." },
      { tip: "Memilih k dari n sama banyaknya dengan memilih n − k yang tidak ikut. Memilih 8 dari 10 orang = memilih 2 yang tidak ikut: 10 × 9 ÷ 2 = 45.", batas: "Hanya untuk kombinasi (urutan tidak penting). Untuk jabatan yang berbeda, cara ini tidak berlaku." }
    ]
  },

  deret_angka: {
    judul: "Deret angka",
    inti: "Soal deret menguji kemampuan melihat pola hubungan angka. Kuncinya memeriksa pola dengan urutan yang paling cepat dulu, dan selalu mencocokkan pola sampai suku terakhir, bukan hanya dua atau tiga suku pertama.",
    langkah: [
      ["Hitung selisih", "Kalau selisihnya tetap, itu deret aritmetika.", "7, 11, 15, 19, 23, …", "Selisih selalu +4, jadi 23 + 4 = 27.", [7, 11, 15, 19, 23], 27],
      ["Angka melonjak? Cek rasio", "Kalau angkanya berlipat, cek apakah selalu dikali (atau dibagi) bilangan yang sama.", "3, 6, 12, 24, 48, …", "Selalu ×2, jadi 48 × 2 = 96.", [3, 6, 12, 24, 48], 96],
      ["Selisih berubah? Cek selisih tingkat dua", "Hitung selisih dari selisihnya. Kalau tetap, lanjutkan polanya.", "2, 5, 10, 17, 26, …", "Selisih 3, 5, 7, 9 (bertambah 2), jadi selisih berikutnya 11: 26 + 11 = 37.", [2, 5, 10, 17, 26], 37],
      ["Naik-turun? Pisahkan ganjil dan genap", "Suku ke-1, 3, 5, … dan suku ke-2, 4, 6, … bisa jadi dua deret yang berbeda.", "4, 30, 7, 27, 10, 24, …", "Suku ganjil 4, 7, 10 (+3) dan suku genap 30, 27, 24 (−3). Suku ke-7 ikut deret ganjil: 10 + 3 = 13.", [4, 30, 7, 27, 10, 24], 13],
      ["Cek jumlah dua suku sebelumnya", "Setiap suku bisa jadi hasil penjumlahan dua suku sebelumnya.", "2, 3, 5, 8, 13, …", "5 = 2 + 3, 8 = 3 + 5, dan seterusnya, jadi 8 + 13 = 21.", [2, 3, 5, 8, 13], 21],
      ["Cek pola gabungan", "Kalau angkanya kira-kira berlipat tapi tidak pas, coba ×2 lalu ditambah atau dikurangi.", "3, 7, 15, 31, 63, …", "Setiap suku × 2 + 1, jadi 63 × 2 + 1 = 127.", [3, 7, 15, 31, 63], 127],
      ["Dua operasi bergantian", "Kalau selisih dan rasio sama-sama tidak tetap, cek apakah dua operasi dipakai bergiliran.", "3, 6, 10, 20, 24, 48, …", "×2, +4, ×2, +4, ×2, jadi berikutnya +4: 48 + 4 = 52.", [3, 6, 10, 20, 24, 48], 52],
      ["Selisihnya berlipat", "Selisihnya bisa membentuk deret kali, bukan deret tambah.", "2, 3, 5, 9, 17, …", "Selisih 1, 2, 4, 8 (selalu ×2), jadi selisih berikutnya 16: 17 + 16 = 33.", [2, 3, 5, 9, 17], 33],
      ["Dekat bilangan kubik atau kuadrat", "Kalau angkanya naik cepat dan dekat dengan 8, 27, 64, 125, cek kubik ditambah atau dikurangi angka tetap.", "0, 7, 26, 63, 124, …", "1³ − 1, 2³ − 1, 3³ − 1, 4³ − 1, 5³ − 1, jadi 6³ − 1 = 215.", [0, 7, 26, 63, 124], 215],
      ["Bilangan prima ditambah angka tetap", "Kalau selisihnya kecil tetapi tidak teratur (misalnya 2, 4, 2, 4, 6), kurangi setiap suku dengan angka yang sama dan cek apakah hasilnya bilangan prima berurutan.", "12, 14, 18, 20, 24, 30, …", "Setiap suku dikurangi 1 menjadi 11, 13, 17, 19, 23, 29: bilangan prima berurutan. Prima berikutnya 31, jadi 31 + 1 = 32. Menebak selisih bergantian 2, 4 akan meleset.", [12, 14, 18, 20, 24, 30], 32],
      ["Deret dalam tabel", ["Angka bisa disusun dalam tabel 3 × 3. Biasanya angka ketiga di setiap baris (atau setiap kolom) dihitung dari dua angka lainnya dengan rumus yang sama.", {"urut": ["Uji rumus yang paling umum lebih dulu: dijumlah, dikali, dikuadratkan, lalu ditambah atau dikurangi satu angka tetap.", "Pastikan rumusnya cocok di semua baris yang lengkap.", "Kalau tidak ketemu per baris, coba per kolom."]}], "Baris 1: 2, 3, 8 · Baris 2: 5, 7, 37 · Baris 3: 7, 4, x", "Baris 1 cocok dengan banyak rumus (2 + 3 + 3, 2 × 3 + 2, 2³). Baris 2 menyaring: hanya 5 × 7 + 2 = 37 yang tetap cocok. Jadi x = 7 × 4 + 2 = 30.", [[2, 3, 8], [5, 7, 37], [7, 4, "x"]], 30]
    ],
    hafalan: "Kenali bilangan kuadrat (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144), kubik (1, 8, 27, 64, 125, 216, 343, 512, 729, 1000), dan bilangan prima (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37). Deret seperti 2, 5, 10, 17, 26 adalah kuadrat + 1. Untuk deret huruf, ubah huruf ke nomor urutnya; patokan cepat: E = 5, J = 10, O = 15, T = 20, Y = 25.",
    jebakan: [
      ["Pola cocok di awal saja", "Pola yang benar untuk tiga suku pertama belum tentu benar sampai akhir. Cek semua suku."],
      ["Salah menentukan suku berikutnya ikut deret mana", "Pada deret berselang, hitung dulu posisi suku yang ditanya: ganjil atau genap."],
      ["Soal dua suku: suku kedua dihitung dari suku pertama", "Pada soal \"…, …\", cari suku pertama dulu, lalu lanjutkan pola dari suku itu. Pilihan yang suku pertamanya salah otomatis gugur."],
      ["Deret huruf dihitung dalam angka", "Jangan menebak dari bentuk huruf. Tulis nomor urutnya (A = 1), cari polanya seperti deret angka, lalu ubah kembali ke huruf."],
      ["Tabel: rumus hanya dicek di satu baris", "Satu baris hampir selalu cocok dengan beberapa rumus. Pastikan rumusnya juga cocok di baris lengkap yang lain sebelum menghitung x; pilihan jawaban sering berisi hasil rumus yang hanya cocok di baris pertama."]
    ],
    bentukCatatan: "Kisi-kisi resmi hanya menyebut deret angka sebagai \"melihat pola hubungan angka\" tanpa merinci bentuknya. Soal tabel angka banyak beredar di latihan bimbel, jadi ikut dilatih di sini. Aplikasi ini hanya memakai tabel yang jawabannya tunggal: semua rumus sederhana (paling banyak satu angka tambahan) yang cocok dengan baris dan kolom lengkap memberi x yang sama.",
    tips: [
      { tip: "Rata-rata waktu di SKD sekitar 55 detik per soal (100 menit untuk 110 soal).", batas: "Kalau setelah sekitar 40 detik polanya belum terlihat, pilih jawaban yang paling masuk akal, simpan, lalu lanjut. Bisa juga tekan Lewatkan soal ini dan kembali lewat kotak merah. CAT BKN tidak punya tanda ragu-ragu, dan Selesai Ujian baru aktif setelah semua soal dijawab." },
      { tip: "Jangan pernah mengosongkan jawaban.", batas: "SKD tidak mengurangi nilai untuk jawaban salah, jadi menebak tetap lebih baik daripada kosong." }
    ]
  }
};
