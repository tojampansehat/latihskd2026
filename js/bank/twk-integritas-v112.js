/* TWK – Integritas, revisi v1.12. Ditulis sendiri untuk aplikasi ini.
   R = soal tryout lama yang pengecohnya diperketat, F = soal faktual baru di tryout, L31–L35 = soal faktual baru untuk latihan.
   Soal lama yang digantikan dipindah ke pool "arsip" (twk-arsip-v112.js). */
(function () {
  function Q(id, pool, level, stem, opsi, kunci, bahas, salah) { return { id: "INT-" + id, tes: "TWK", sub: "integritas", pool: pool, level: level, stem: stem, opsi: opsi, kunci: kunci, bahas: bahas, salah: salah }; }
  SKD_BANK.add([

  /* ---------- Tryout 1 ---------- */
  Q("R103", "to1", 2, "Lina bertugas sebagai panitia seleksi pegawai honorer. Tetangganya meminta Lina meloloskan anaknya dengan janji imbalan. Sikap Lina yang paling tepat adalah …",
    ["menolak dengan halus agar hubungan bertetangga tetap baik, tanpa perlu melaporkannya", "mengundurkan diri dari kepanitiaan agar tidak terlibat, tanpa melaporkan tawaran tersebut", "menolak imbalan tetapi memberi tahu anak itu jenis materi yang biasanya diujikan", "menolak, melaporkan tawaran itu kepada ketua panitia, dan tetap menilai secara objektif", "menerima pemberian itu sebagai hadiah biasa tetapi tetap menilai anak itu secara objektif"], 3,
    "Tawaran imbalan untuk memengaruhi hasil seleksi adalah upaya suap. Sikap yang utuh: menolak, melaporkannya agar tercatat dan bisa diantisipasi panitia, lalu tetap menilai semua peserta dengan kriteria yang sama.",
    ["Menolak itu benar, tetapi upaya suap perlu dilaporkan agar panitia waspada.", "Mundur tanpa melapor membiarkan upaya suap itu tidak tercatat.", "Memberi tahu materi ujian adalah bentuk kecurangan dan menguntungkan satu peserta.", "", "Pemberian dari pihak yang berkepentingan dengan keputusan panitia termasuk gratifikasi yang harus ditolak."]),

  Q("R106", "to1", 2, "Sikap yang paling mencerminkan nilai \"akuntabel\" dalam BerAKHLAK adalah …",
    ["membangun lingkungan kerja yang kondusif dan saling menghargai perbedaan", "terus berinovasi dan antusias menghadapi perubahan", "memberi kesempatan berbagai pihak berkontribusi dan bekerja sama secara terbuka", "terus meningkatkan kompetensi diri untuk menjawab tantangan", "jujur, cermat, dan bertanggung jawab memakai anggaran"], 4,
    "Akuntabel berarti bertanggung jawab atas kepercayaan yang diberikan: jujur, bertanggung jawab, cermat, disiplin, berintegritas, dan menggunakan kekayaan serta anggaran negara secara bertanggung jawab.",
    ["Itu panduan perilaku nilai harmonis.", "Itu panduan perilaku nilai adaptif.", "Itu panduan perilaku nilai kolaboratif.", "Itu panduan perilaku nilai kompeten.", ""]),

  Q("F105", "to1", 2, "UU No. 31 Tahun 1999 tentang Pemberantasan Tindak Pidana Korupsi telah diubah dengan …",
    ["UU No. 28 Tahun 1999", "UU No. 30 Tahun 2002", "UU No. 20 Tahun 2001", "UU No. 19 Tahun 2019", "UU No. 8 Tahun 2010"], 2,
    "UU No. 31 Tahun 1999 diubah dengan UU No. 20 Tahun 2001. Keduanya sering disebut bersama sebagai UU Pemberantasan Tindak Pidana Korupsi (UU Tipikor).",
    ["UU No. 28 Tahun 1999 mengatur penyelenggaraan negara yang bersih dan bebas dari KKN.", "UU No. 30 Tahun 2002 adalah dasar pembentukan KPK.", "", "UU No. 19 Tahun 2019 adalah perubahan kedua UU KPK, bukan perubahan UU Tipikor.", "UU No. 8 Tahun 2010 mengatur pencegahan dan pemberantasan tindak pidana pencucian uang."]),

  /* ---------- Tryout 2 ---------- */
  Q("R201", "to2", 2, "Fajar mengetahui seorang rekan kerja rutin menerima uang dari pemohon izin agar berkasnya didahulukan. Langkah Fajar yang paling tepat adalah …",
    ["menegur rekan itu secara pribadi dan menganggap masalah selesai bila ia berjanji berhenti", "melaporkannya melalui saluran pengaduan resmi instansi (whistleblowing system)", "merekam rekan itu diam-diam selama beberapa minggu sebelum memutuskan langkah", "menyampaikannya dalam rapat resmi unit agar semua pegawai ikut mengawasi", "melaporkannya langsung ke media agar ada efek jera bagi pegawai lain"], 1,
    "Menerima uang agar berkas didahulukan adalah suap. Jalur yang tepat adalah saluran pengaduan resmi: pelapor terlindungi, bukti diperiksa pihak yang berwenang, dan nama baik orang yang belum terbukti bersalah tetap terjaga.",
    ["Teguran pribadi tidak cukup untuk dugaan tindak pidana yang berulang.", "", "Mengumpulkan bukti sendiri berlama-lama menunda penanganan; pemeriksaan adalah tugas pihak berwenang.", "Membuka dugaan di rapat sebelum diperiksa bisa mencemarkan nama dan mengacaukan pemeriksaan.", "Melapor ke media sebelum lewat jalur resmi berisiko fitnah dan bisa mengganggu pemeriksaan."]),

  Q("R205", "to2", 2, "Hendra diberi tanggung jawab mengelola kas kegiatan. Seorang rekan meminjam uang kas untuk keperluan pribadi dan berjanji mengembalikannya minggu depan. Sikap Hendra yang paling tepat adalah …",
    ["meminjamkan dengan perjanjian tertulis bermeterai sebagai jaminan pengembalian", "meminjamkan setelah mendapat persetujuan seluruh anggota tim", "menolak karena uang kas hanya boleh dipakai untuk keperluan kegiatan", "meminjamkan dari bagian kas yang belum terjadwal terpakai minggu ini", "mencatatnya sebagai uang muka kegiatan agar pembukuan tetap rapi"], 2,
    "Uang kas kegiatan dipercayakan untuk tujuan tertentu. Memakainya untuk keperluan pribadi, walau sementara dan dengan jaminan, tetap penyalahgunaan.",
    ["Perjanjian tertulis tidak mengubah fakta bahwa uang itu dipakai di luar peruntukannya.", "Persetujuan tim tidak membuat penggunaan untuk pribadi menjadi sah.", "", "Uang yang belum terpakai tetap bukan untuk keperluan pribadi.", "Mencatat pinjaman pribadi sebagai uang muka kegiatan adalah pemalsuan catatan."]),

  Q("F203", "to2", 2, "Dalam nilai dasar ASN BerAKHLAK, makna nilai \"loyal\" adalah …",
    ["berdedikasi dan mengutamakan kepentingan bangsa dan negara", "bertanggung jawab atas kepercayaan yang diberikan", "terus belajar dan mengembangkan kapabilitas", "saling peduli dan menghargai perbedaan", "terus berinovasi dan antusias dalam menggerakkan serta menghadapi perubahan"], 0,
    "Makna nilai BerAKHLAK: berorientasi pelayanan (komitmen memberi pelayanan prima), akuntabel (bertanggung jawab atas kepercayaan), kompeten (terus belajar), harmonis (saling peduli dan menghargai perbedaan), loyal (berdedikasi dan mengutamakan kepentingan bangsa dan negara), adaptif (terus berinovasi), kolaboratif (kerja sama yang sinergis).",
    ["", "Itu makna akuntabel.", "Itu makna kompeten.", "Itu makna harmonis.", "Itu makna adaptif."]),

  Q("F206", "to2", 2, "Aparat pengawasan intern pemerintah yang berada di bawah dan bertanggung jawab langsung kepada Presiden adalah …",
    ["Badan Pemeriksa Keuangan (BPK)", "Badan Pengawasan Keuangan dan Pembangunan (BPKP)", "Inspektorat Jenderal kementerian", "Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah (LKPP)", "Komisi Pemberantasan Korupsi (KPK)"], 1,
    "BPKP adalah aparat pengawasan intern pemerintah yang berada di bawah dan bertanggung jawab kepada Presiden. BPK adalah pemeriksa eksternal yang bebas dan mandiri (Pasal 23E UUD).",
    ["BPK adalah lembaga negara pemeriksa eksternal yang bebas dan mandiri, bukan aparat intern di bawah Presiden.", "", "Inspektorat Jenderal juga pengawas intern, tetapi bertanggung jawab kepada menteri masing-masing.", "LKPP menyusun kebijakan pengadaan barang/jasa pemerintah, bukan aparat pengawasan intern.", "KPK adalah lembaga negara independen, bukan aparat pengawasan intern."]),

  /* ---------- Tryout 3 ---------- */
  Q("R301", "to3", 2, "Maya diminta menjadi pengawas ujian seleksi. Sepupunya, salah satu peserta, meminta bocoran soal. Tindakan Maya yang paling tepat adalah …",
    ["menolak memberi bocoran dan tetap mengawasi ruang ujian seperti biasa", "mengundurkan diri sebagai pengawas tanpa menjelaskan alasannya kepada panitia", "menolak, lalu meminta dipindahkan ke ruangan lain yang tidak diikuti sepupunya", "menegur sepupunya lalu menghapus pesan itu agar tidak menimbulkan masalah", "menolak, lalu melaporkan hubungan keluarganya dan permintaan itu kepada panitia"], 4,
    "Ada dua hal yang harus diselesaikan: permintaan bocoran dan benturan kepentingan karena sepupunya peserta. Keduanya diungkapkan kepada panitia supaya panitia yang menentukan penugasan dan mewaspadai upaya curang.",
    ["Benturan kepentingan karena hubungan keluarga tetap perlu diungkapkan.", "Mundur tanpa penjelasan membuat panitia tidak tahu ada benturan kepentingan dan upaya curang.", "Pindah ruangan baik, tetapi permintaan bocoran dan hubungan keluarga tetap perlu dilaporkan.", "Menghapus pesan menghilangkan bukti upaya curang.", ""]),

  Q("R302", "to3", 2, "Pemerintah daerah membuat aplikasi pelaporan gratifikasi daring. Manfaat utama aplikasi ini bagi pencegahan korupsi adalah …",
    ["mengalihkan kewenangan penetapan status gratifikasi kepada pemerintah daerah", "mempermudah pelaporan sehingga budaya melapor tumbuh", "memperpanjang batas waktu pelaporan gratifikasi menjadi 60 hari kerja", "membebaskan pegawai dari kewajiban melapor gratifikasi kepada KPK", "membuat gratifikasi yang sudah dilaporkan otomatis menjadi milik pelapor"], 1,
    "Aplikasi seperti ini mempermudah pegawai melapor. Aturannya tidak berubah: laporan tetap disampaikan ke KPK paling lambat 30 hari kerja, dan KPK yang menetapkan status gratifikasi.",
    ["Penetapan status gratifikasi tetap kewenangan KPK.", "", "Batas waktu dalam UU tetap 30 hari kerja sejak gratifikasi diterima.", "Kewajiban melapor ke KPK tetap berlaku, aplikasi daerah hanya mempermudah.", "Status gratifikasi ditetapkan KPK; bisa menjadi milik negara atau milik penerima."]),

  Q("R304", "to3", 2, "Citra mendapat tugas menyusun laporan kegiatan, tetapi tenggat terlalu dekat sehingga sebagian data belum lengkap. Sikap yang paling mencerminkan integritas adalah …",
    ["memperkirakan angka yang kurang dari tren bulan lalu agar laporan tampak utuh", "menunda penyerahan sampai data lengkap walaupun melewati tenggat tanpa kabar", "menyerahkan data yang ada dan menandai bagian yang belum lengkap", "menyalin data periode lalu untuk bagian yang kosong lalu memperbaikinya kemudian", "meminta rekan unit lain mengisi bagian yang kosong dengan perkiraannya"], 2,
    "Integritas berarti jujur tentang keadaan data. Menyerahkan yang ada sambil menandai kekurangannya memenuhi tenggat tanpa menyesatkan pembaca laporan.",
    ["Angka perkiraan yang disajikan seolah data asli menyesatkan pembaca laporan.", "Melewati tenggat tanpa kabar merugikan pihak yang menunggu laporan.", "", "Data periode lalu yang ditaruh sebagai data baru adalah data palsu.", "Perkiraan orang lain yang disajikan sebagai data tetap menyesatkan."]),

  Q("F306", "to3", 2, "Komisi Pemberantasan Korupsi (KPK) pertama kali dibentuk berdasarkan …",
    ["UU No. 31 Tahun 1999", "UU No. 28 Tahun 1999", "UU No. 20 Tahun 2001", "UU No. 30 Tahun 2002", "UU No. 19 Tahun 2019"], 3,
    "KPK dibentuk berdasarkan UU No. 30 Tahun 2002. UU itu kemudian diubah, antara lain dengan UU No. 19 Tahun 2019.",
    ["UU No. 31 Tahun 1999 mengatur tindak pidana korupsi dan mengamanatkan pembentukan komisi, tetapi KPK dibentuk dengan UU tersendiri.", "UU No. 28 Tahun 1999 mengatur penyelenggaraan negara yang bersih dari KKN.", "UU No. 20 Tahun 2001 mengubah UU No. 31 Tahun 1999 tentang Tipikor.", "", "UU No. 19 Tahun 2019 adalah perubahan atas UU KPK, bukan dasar pembentukannya."]),

  /* ---------- Tryout 4 ---------- */
  Q("R402", "to4", 2, "Seorang oknum di instansi lain meminta \"uang pelicin\" agar pencairan anggaran kegiatan kantor Anda dipercepat. Sikap Anda …",
    ["menolak, lalu menyerahkan keputusan membayar atau tidak kepada atasan", "menolak, mengikuti prosedur pencairan, dan membiarkan oknum itu karena berada di instansi lain", "membayar lalu mencatatnya sebagai biaya administrasi resmi", "menolak, mengikuti prosedur pencairan, dan melaporkan permintaan itu", "menolak, lalu melaporkan oknum itu lewat media sosial agar instansinya malu"], 3,
    "Uang pelicin adalah suap, dari mana pun asal uangnya. Sikap yang tepat: menolak, tetap menempuh prosedur resmi, dan melaporkan permintaan itu agar praktiknya bisa dihentikan.",
    ["Menyerahkan ke atasan membuka peluang suap tetap dibayar.", "Menolak dan mengikuti prosedur sudah tepat, tetapi permintaan uang pelicin perlu dilaporkan walaupun pelakunya di instansi lain.", "Mencatat suap sebagai biaya resmi adalah pemalsuan dokumen.", "", "Melapor lewat media sosial bukan saluran resmi dan berisiko fitnah; laporkan lewat saluran pengaduan resmi."]),

  Q("F404", "to4", 3, "Menurut Pasal 12B UU Pemberantasan Tindak Pidana Korupsi, untuk gratifikasi yang nilainya Rp10.000.000 atau lebih, pembuktian bahwa gratifikasi itu bukan suap dilakukan oleh …",
    ["penuntut umum", "Komisi Pemberantasan Korupsi", "penerima gratifikasi", "pemberi gratifikasi", "majelis hakim"], 2,
    "Pasal 12B ayat (1): gratifikasi Rp10 juta atau lebih, pembuktian bahwa itu bukan suap dilakukan oleh penerima (pembuktian terbalik). Gratifikasi di bawah Rp10 juta, pembuktian bahwa itu suap dilakukan oleh penuntut umum.",
    ["Penuntut umum membuktikan untuk gratifikasi yang nilainya kurang dari Rp10 juta.", "KPK menetapkan status gratifikasi yang dilaporkan, bukan pihak yang dibebani pembuktian dalam pasal ini.", "", "Pemberi tidak dibebani pembuktian dalam ketentuan ini.", "Hakim memutus perkara, bukan pihak yang dibebani pembuktian."]),

  /* ---------- Tryout 5 ---------- */
  Q("R504", "to5", 2, "Saat membeli perlengkapan kegiatan, pemilik toko memberi Anda kuitansi kosong yang sudah dicap untuk \"diisi sendiri\". Sikap Anda …",
    ["menerimanya lalu mengisinya persis sesuai jumlah belanja yang sebenarnya", "menolak kuitansi kosong itu, lalu membuat kuitansi sendiri dengan format kantor", "menolak dan meminta kuitansi yang diisi toko sesuai transaksi sebenarnya", "menerimanya dan mengisinya dengan harga pasar rata-rata agar wajar", "menolak, lalu mencatat belanja itu dengan nota internal yang ditandatangani atasan"], 2,
    "Kuitansi adalah bukti transaksi yang harus dibuat penjual sesuai transaksi sebenarnya. Kuitansi kosong yang diisi sendiri, walaupun dengan angka benar, membuka celah manipulasi dan tidak sah sebagai bukti.",
    ["Walau angkanya benar, kuitansi yang diisi pembeli sendiri tetap bukan bukti yang sah dan membuka celah manipulasi.", "Kuitansi yang dibuat sendiri, walaupun berformat kantor, bukan bukti dari penjual.", "", "Harga pasar rata-rata bukan harga transaksi yang sebenarnya.", "Nota internal bukan bukti pembayaran dari penjual; kuitansi yang sah tetap harus diisi toko."]),

  Q("F502", "to5", 2, "Peraturan pemerintah yang saat ini mengatur disiplin pegawai negeri sipil adalah …",
    ["PP No. 94 Tahun 2021", "PP No. 53 Tahun 2010", "PP No. 11 Tahun 2017", "PP No. 42 Tahun 2004", "PP No. 30 Tahun 1980"], 0,
    "Disiplin PNS saat ini diatur dalam PP No. 94 Tahun 2021, yang menggantikan PP No. 53 Tahun 2010.",
    ["", "PP No. 53 Tahun 2010 sudah dicabut dan diganti PP No. 94 Tahun 2021.", "PP No. 11 Tahun 2017 mengatur manajemen PNS.", "PP No. 42 Tahun 2004 mengatur pembinaan jiwa korps dan kode etik PNS.", "PP No. 30 Tahun 1980 adalah aturan disiplin lama yang sudah lama dicabut."]),

  /* ---------- Tryout 6 ---------- */
  Q("R602", "to6", 2, "Rekan Anda memakai kartu kredit kantor untuk belanja pribadi dan berjanji menggantinya bulan depan. Sikap Anda …",
    ["membiarkannya asalkan ia benar-benar mengganti sebelum tagihan jatuh tempo", "mengingatkannya, lalu membantu mengganti tagihan itu agar tidak ketahuan atasan", "mengingatkannya bahwa itu penyalahgunaan dan melapor bila tetap dilakukan", "langsung melaporkannya ke aparat penegak hukum tanpa mengingatkan lebih dulu", "menegurnya di depan rekan-rekan lain agar menjadi pelajaran bersama"], 2,
    "Memakai fasilitas kantor untuk pribadi adalah penyalahgunaan walaupun diganti. Langkah yang proporsional: mengingatkan lebih dulu, lalu melapor melalui jalur internal bila ia tetap melakukannya.",
    ["Janji mengganti tidak membuat pemakaian fasilitas kantor untuk pribadi menjadi boleh.", "Mengingatkan sudah tepat, tetapi membantu menutupi tagihan justru ikut menyembunyikan penyalahgunaan.", "", "Langkah awal yang proporsional adalah mengingatkan dan memakai jalur internal.", "Menegur di depan umum mempermalukan dan tidak menyelesaikan masalah."]),

  Q("R604", "to6", 2, "Sebagai pegawai baru, Anda mendapati pemohon layanan di unit Anda biasa memberi \"uang lelah\" kepada petugas. Senior mengatakan hal itu sudah biasa. Sikap Anda …",
    ["menerimanya lalu menyetorkannya ke kas unit untuk kegiatan bersama", "menolak secara pribadi tanpa membahas kebiasaan itu dengan siapa pun", "menerima hanya bila pemohon memberi setelah layanan selesai dan tanpa diminta", "menolak, lalu menegur para senior di depan pemohon layanan", "menolak dan mengusulkan pengumuman bahwa tidak ada pungutan di luar tarif resmi"], 4,
    "Pemberian dari pemohon layanan kepada petugas adalah gratifikasi yang berhubungan dengan jabatan. Menolak saja belum cukup bila kebiasaannya tetap berjalan; mengusulkan pengumuman layanan gratis membantu menghentikannya.",
    ["Disetor ke kas unit pun tetap gratifikasi yang dilarang.", "Menolak sendiri baik, tetapi kebiasaan di unit tetap berlanjut.", "Diberikan setelah layanan dan tanpa diminta tetap termasuk gratifikasi yang berhubungan dengan jabatan.", "Menolak sudah tepat, tetapi menegur senior di depan pemohon mempermalukan mereka; kebiasaan itu dibenahi lewat aturan dan pengumuman resmi.", ""]),

  Q("R605", "to6", 2, "Anda diminta menandatangani berita acara serah terima barang yang belum diterima karena penyedia berjanji mengirimnya minggu depan. Sikap Anda …",
    ["menunda tanda tangan sampai barang benar-benar diterima dan diperiksa", "menandatangani setelah penyedia membuat surat pernyataan akan mengirim barang", "menunda tanda tangan, lalu meminta penyedia mengirim foto barang sebagai pengganti pemeriksaan", "menandatangani dengan catatan bahwa barang akan dikirim minggu depan", "menunda tanda tangan sampai atasan memberi izin tertulis untuk menandatanganinya"], 0,
    "Berita acara serah terima menyatakan barang sudah diterima. Menandatanganinya sebelum barang datang berarti membuat dokumen yang isinya tidak benar dan bisa memicu pembayaran untuk barang yang belum ada.",
    ["", "Surat pernyataan penyedia tidak membuat berita acara yang tidak benar menjadi benar.", "Menunda sudah tepat, tetapi foto tidak dapat menggantikan pemeriksaan barang yang benar-benar diterima.", "Catatan tambahan tidak mengubah isi berita acara yang menyatakan barang sudah diterima.", "Izin atasan tidak membuat berita acara yang tidak sesuai fakta menjadi benar."]),

  Q("F606", "to6", 3, "Menurut UU No. 28 Tahun 1999, asas yang menentukan bahwa setiap kegiatan dan hasil akhir kegiatan penyelenggara negara harus dapat dipertanggungjawabkan kepada masyarakat atau rakyat disebut asas …",
    ["keterbukaan", "proporsionalitas", "profesionalitas", "akuntabilitas", "kepastian hukum"], 3,
    "Pasal 3 UU No. 28 Tahun 1999 menyebut tujuh asas umum penyelenggaraan negara: kepastian hukum, tertib penyelenggaraan negara, kepentingan umum, keterbukaan, proporsionalitas, profesionalitas, dan akuntabilitas. Pertanggungjawaban kepada rakyat adalah asas akuntabilitas.",
    ["Keterbukaan adalah hak masyarakat memperoleh informasi yang benar, jujur, dan tidak diskriminatif.", "Proporsionalitas mengutamakan keseimbangan antara hak dan kewajiban.", "Profesionalitas mengutamakan keahlian yang berlandaskan kode etik dan peraturan.", "", "Kepastian hukum mengutamakan landasan peraturan, kepatutan, dan keadilan."]),

  /* ---------- Latihan (faktual) ---------- */
  Q("L31", "latihan", 1, "\"Saling peduli dan menghargai perbedaan\" adalah makna nilai dasar BerAKHLAK …",
    ["kolaboratif", "harmonis", "loyal", "berorientasi pelayanan", "adaptif"], 1,
    "Harmonis berarti saling peduli dan menghargai perbedaan, misalnya menghargai setiap orang apa pun latar belakangnya dan membangun lingkungan kerja yang kondusif.",
    ["Kolaboratif berarti membangun kerja sama yang sinergis.", "", "Makna yang dikutip dalam soal bukan makna loyal.", "Berorientasi pelayanan berarti berkomitmen memberikan pelayanan prima demi kepuasan masyarakat.", "Adaptif berarti terus berinovasi dan antusias menghadapi perubahan."]),

  Q("L32", "latihan", 1, "Hari Antikorupsi Sedunia diperingati setiap tanggal …",
    ["9 Desember", "10 Desember", "19 Desember", "1 Oktober", "28 Oktober"], 0,
    "Hari Antikorupsi Sedunia diperingati setiap 9 Desember, merujuk pada penandatanganan Konvensi PBB Antikorupsi (UNCAC) tahun 2003.",
    ["", "10 Desember adalah Hari Hak Asasi Manusia Sedunia.", "19 Desember adalah Hari Bela Negara.", "1 Oktober adalah Hari Kesaktian Pancasila.", "28 Oktober adalah Hari Sumpah Pemuda."]),

  Q("L33", "latihan", 2, "Lembaga yang bertugas mencegah dan memberantas tindak pidana pencucian uang, antara lain dengan menganalisis laporan transaksi keuangan mencurigakan, adalah …",
    ["OJK", "Bank Indonesia", "PPATK", "BPKP", "Ditjen Pajak"], 2,
    "PPATK (Pusat Pelaporan dan Analisis Transaksi Keuangan) dibentuk untuk mencegah dan memberantas tindak pidana pencucian uang (UU No. 8 Tahun 2010), antara lain dengan menerima dan menganalisis laporan transaksi keuangan mencurigakan.",
    ["OJK mengatur dan mengawasi sektor jasa keuangan, bukan lembaga intelijen keuangan untuk pencucian uang.", "Bank Indonesia adalah bank sentral yang mengurus moneter dan sistem pembayaran.", "", "BPKP adalah pengawas intern pemerintah.", "Ditjen Pajak mengurus perpajakan."]),

  Q("L34", "latihan", 2, "Makna nilai \"kompeten\" dalam BerAKHLAK adalah …",
    ["terus belajar dan mengembangkan kapabilitas", "bertanggung jawab atas kepercayaan yang diberikan", "berkomitmen memberikan pelayanan prima demi kepuasan masyarakat", "terus berinovasi dan antusias menggerakkan serta menghadapi perubahan", "membangun kerja sama yang sinergis"], 0,
    "Kompeten berarti terus belajar dan mengembangkan kapabilitas, misalnya meningkatkan kompetensi diri, membantu orang lain belajar, dan melaksanakan tugas dengan kualitas terbaik.",
    ["", "Itu makna akuntabel.", "Itu makna berorientasi pelayanan.", "Itu makna adaptif.", "Itu makna kolaboratif."]),

  Q("L35", "latihan", 3, "Menurut peraturan disiplin PNS yang berlaku, yang termasuk jenis hukuman disiplin ringan adalah …",
    ["pemotongan tunjangan kinerja 25% selama 6 bulan", "pernyataan tidak puas secara tertulis", "penurunan jabatan setingkat lebih rendah selama 12 bulan", "pembebasan dari jabatan menjadi jabatan pelaksana selama 12 bulan", "pemberhentian dengan hormat tidak atas permintaan sendiri"], 1,
    "Hukuman disiplin ringan: teguran lisan, teguran tertulis, dan pernyataan tidak puas secara tertulis. Hukuman sedang: pemotongan tunjangan kinerja 25% selama 6, 9, atau 12 bulan. Hukuman berat: penurunan jabatan, pembebasan dari jabatan, dan pemberhentian.",
    ["Pemotongan tunjangan kinerja termasuk hukuman disiplin sedang.", "", "Penurunan jabatan termasuk hukuman disiplin berat.", "Pembebasan dari jabatan termasuk hukuman disiplin berat.", "Pemberhentian termasuk hukuman disiplin berat."])
  ]);
})();
