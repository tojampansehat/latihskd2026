/* TWK tryout, revisi v1.14. Ditulis sendiri untuk aplikasi ini.
   Tujuan: komposisi setiap aspek di setiap paket menjadi 1 mudah, 3 sedang, 2 sulit (5/15/10 per paket).
   Soal mudah yang berlebih (dan beberapa soal sedang pada sel yang kekurangan soal sulit) dipindah ke pool "arsip"
   lewat twk-arsip-v114.js. Penggantinya di sini memakai nomor V + nomor paket.
   Acuan isi: kisi-kisi TWK KepmenPANRB No. 674 Tahun 2026 (nasionalisme, integritas, bela negara, empat konsensus,
   bahasa Indonesia). Fakta dicek ke peraturan atau sumber resmi (11 Desember 2026), antara lain UU 24/2009 Pasal 33 dan 36,
   UU 3/2002 Pasal 7 dan 9, Peraturan KPK 2/2020 (LHKPN), PP 43/2018, UU 23/2019, PermenPANRB 90/2021 jo. 5/2024, KBBI, EYD.
   INT-V401 (tingkat hukuman PP 94/2021) diganti INT-V402 karena kuncinya sudah dibuka pembahasan INT-L35 di latihan.
   Q(..., kunci, pengecoh[4], alasan[4], pembahasan, posisi): kunci disisipkan di posisi itu, alasan ikut bergeser. */
(function () {
  function Q(sub, awalan, id, pool, level, stem, kunci, pengecoh, alasan, bahas, pos) {
    var opsi = pengecoh.slice(), salah = alasan.slice();
    opsi.splice(pos, 0, kunci); salah.splice(pos, 0, "");
    return { id: awalan + "-" + id, tes: "TWK", sub: sub, pool: pool, level: level, stem: stem, opsi: opsi, kunci: pos, bahas: bahas, salah: salah };
  }
  var NAS = Q.bind(null, "nasionalisme", "NAS"), INT = Q.bind(null, "integritas", "INT"), BEL = Q.bind(null, "bela_negara", "BEL"),
      EMP = Q.bind(null, "empat_konsensus", "EMP"), BIN = Q.bind(null, "bahasa_indonesia", "BIN");
  SKD_BANK.add([

  /* ================= NASIONALISME ================= */
  NAS("V101", "to1", 3, "Rumusan ikrar yang kemudian dikenal sebagai Sumpah Pemuda dituliskan dalam Kongres Pemuda II tahun 1928 oleh …",
    "Mohammad Yamin", ["Soegondo Djojopoespito", "Mohammad Tabrani", "Wage Rudolf Supratman", "Amir Sjarifoeddin"],
    ["Ia ketua Kongres Pemuda II yang memimpin sidang, bukan penulis rumusan ikrar.", "Ia ketua Kongres Pemuda I tahun 1926.", "Ia memperdengarkan lagu Indonesia Raya dalam kongres itu.", "Ia bendahara panitia Kongres Pemuda II."],
    "Mohammad Yamin, sekretaris panitia Kongres Pemuda II, menuliskan rumusan ikrar pada secarik kertas dan menyodorkannya kepada ketua kongres, Soegondo Djojopoespito, ketika sidang berlangsung. Rumusan itu dibacakan pada penutupan kongres, 28 Oktober 1928.", 1),

  NAS("V201", "to2", 3, "Menara Kudus memadukan bentuk bangunan bercorak candi Hindu-Jawa dengan fungsi sebagai menara masjid, tanpa menghilangkan ciri kedua budaya itu. Proses pertemuan budaya seperti ini disebut …",
    "akulturasi", ["asimilasi", "amalgamasi", "segregasi", "difusi"],
    ["Asimilasi meleburkan budaya-budaya menjadi budaya baru sehingga ciri aslinya hilang.", "Amalgamasi adalah pembauran melalui perkawinan antarkelompok.", "Segregasi adalah pemisahan kelompok secara sosial atau fisik.", "Difusi hanya penyebaran unsur budaya dari satu kelompok ke kelompok lain; pemaduan yang mempertahankan ciri asli disebut akulturasi."],
    "Akulturasi terjadi ketika unsur budaya lain diterima dan diolah ke dalam budaya sendiri tanpa menghilangkan ciri budaya asal. Menara Kudus memakai bentuk bercorak candi untuk fungsi bangunan Islam, dan kedua ciri itu tetap terlihat. Dalam wawasan kebangsaan, akulturasi menunjukkan bahwa keberagaman bisa dipadukan tanpa saling meniadakan.", 3),

  NAS("V202", "to2", 2, "Menurut UU No. 24 Tahun 2009, bahasa Indonesia wajib digunakan dalam komunikasi resmi di lingkungan kerja …",
    "pemerintah dan swasta", ["pemerintah saja", "pemerintah dan badan usaha milik negara saja", "lembaga pendidikan saja", "perusahaan yang seluruh modalnya dari dalam negeri saja"],
    ["Kewajiban itu juga berlaku di lingkungan kerja swasta.", "Lingkungan kerja swasta juga termasuk, tidak hanya BUMN.", "Pasal itu mengatur lingkungan kerja pemerintah dan swasta, bukan hanya lembaga pendidikan.", "Undang-undang tidak membedakan asal modal perusahaan."],
    "Pasal 33 ayat (1) UU No. 24 Tahun 2009 berbunyi: bahasa Indonesia wajib digunakan dalam komunikasi resmi di lingkungan kerja pemerintah dan swasta.", 0),

  NAS("V301", "to3", 3, "Semangat Sumpah Pemuda mendorong organisasi pemuda kedaerahan melebur menjadi satu wadah pada akhir 1930. Wadah gabungan itu bernama …",
    "Indonesia Muda", ["Jong Java", "Perhimpunan Indonesia", "Pemuda Indonesia", "Jong Sumatranen Bond"],
    ["Jong Java adalah organisasi pemuda kedaerahan yang justru ikut melebur.", "Perhimpunan Indonesia adalah organisasi mahasiswa Indonesia di Belanda.", "Pemuda Indonesia berdiri pada 1927 dan termasuk organisasi yang kemudian melebur.", "Jong Sumatranen Bond adalah organisasi pemuda kedaerahan yang ikut melebur."],
    "Setelah Sumpah Pemuda, organisasi pemuda kedaerahan seperti Jong Java, Jong Sumatranen Bond, dan Pemuda Indonesia melebur menjadi Indonesia Muda pada akhir 1930. Peleburan ini menandai pergeseran dari perjuangan berbasis daerah ke perjuangan sebagai satu bangsa.", 0),

  NAS("V401", "to4", 3, "Sebuah gedung peninggalan masa kolonial yang telah ditetapkan sebagai cagar budaya dikenal sejak lama dengan nama berbahasa Belanda. Pemerintah kota ingin menyeragamkan semua nama gedung di kota itu menjadi berbahasa Indonesia. Sikap yang paling sesuai dengan UU No. 24 Tahun 2009 adalah …",
    "nama lama boleh dipertahankan karena gedung itu bernilai sejarah dan budaya", ["nama wajib diganti karena semua nama gedung harus berbahasa Indonesia tanpa pengecualian", "nama lama boleh dipertahankan karena gedung itu sudah lama dikenal warga", "nama wajib diganti dengan bahasa daerah setempat agar tetap bernuansa lokal", "nama boleh dipertahankan asalkan ukuran hurufnya lebih kecil daripada terjemahannya"],
    ["Pasal 36 ayat (4) justru memberi pengecualian bagi bangunan yang bernilai sejarah, budaya, adat istiadat, atau keagamaan.", "Dasar pengecualian dalam Pasal 36 ayat (4) adalah nilai sejarah, budaya, adat istiadat, atau keagamaan, bukan karena sudah lama dikenal.", "Tidak ada kewajiban mengganti dengan bahasa daerah; nama bersejarah boleh dipertahankan.", "Undang-undang tidak mengatur pengecualian berdasarkan ukuran huruf."],
    "Pasal 36 ayat (3) UU No. 24 Tahun 2009 mewajibkan bahasa Indonesia untuk nama bangunan atau gedung. Namun, ayat (4) membolehkan bahasa daerah atau bahasa asing bila bangunan itu memiliki nilai sejarah, budaya, adat istiadat, dan/atau keagamaan. Gedung cagar budaya peninggalan kolonial memenuhi pengecualian itu, jadi nama lamanya boleh dipertahankan.", 3),

  NAS("V501", "to5", 3, "Konferensi Meja Bundar (KMB) berlangsung di Den Haag pada 1949. Pengakuan kedaulatan dari Belanda sebagai hasil KMB dilaksanakan pada …",
    "27 Desember 1949", ["23 Agustus 1949", "2 November 1949", "19 Desember 1948", "17 Agustus 1950"],
    ["Itu tanggal dimulainya KMB.", "Itu tanggal penandatanganan hasil KMB; pengakuan kedaulatannya dilaksanakan kemudian.", "Itu awal Agresi Militer Belanda II.", "Itu tanggal Republik Indonesia Serikat kembali menjadi negara kesatuan."],
    "KMB berlangsung 23 Agustus–2 November 1949, dan hasilnya ditandatangani pada 2 November 1949. Pengakuan kedaulatan dari Belanda kepada Republik Indonesia Serikat dilaksanakan pada 27 Desember 1949. Pada 17 Agustus 1950, RIS kembali menjadi Negara Kesatuan Republik Indonesia.", 3),

  NAS("V601", "to6", 3, "Rapat raksasa di Lapangan Ikada, Jakarta, pada 19 September 1945 penting bagi perjalanan bangsa karena …",
    "memperlihatkan dukungan rakyat yang luas kepada pemerintahan Republik", ["menjadi tempat teks Proklamasi pertama kali dibacakan kepada rakyat", "menetapkan Undang-Undang Dasar negara secara resmi di hadapan rakyat", "menandai berdirinya Tentara Keamanan Rakyat sebagai tentara resmi negara", "menjadi sidang pertama Komite Nasional Indonesia Pusat bersama rakyat"],
    ["Proklamasi dibacakan di Jalan Pegangsaan Timur 56 pada 17 Agustus 1945.", "UUD ditetapkan PPKI pada 18 Agustus 1945.", "TKR dibentuk pada 5 Oktober 1945.", "KNIP dilantik pada 29 Agustus 1945, bukan dalam rapat di Ikada."],
    "Rapat raksasa Ikada dihadiri massa dalam jumlah sangat besar walaupun dijaga ketat tentara Jepang. Soekarno berpidato singkat, meminta rakyat percaya kepada pemerintah dan membubarkan diri dengan tertib. Peristiwa ini memperlihatkan bahwa pemerintahan Republik di bawah Soekarno–Hatta didukung luas oleh rakyat.", 1),

  /* ================= INTEGRITAS ================= */
  INT("V101", "to1", 3, "Seorang pegawai negeri memalsukan buku daftar inventaris yang khusus dipakai untuk pemeriksaan administrasi agar selisih barang tidak ketahuan. Dalam pengelompokan tindak pidana korupsi menurut UU Pemberantasan Tindak Pidana Korupsi, perbuatan ini termasuk …",
    "penggelapan dalam jabatan", ["perbuatan curang", "benturan kepentingan dalam pengadaan", "gratifikasi", "suap-menyuap"],
    ["Perbuatan curang dalam UU itu menyangkut kecurangan pemborong, pengawas proyek, atau rekanan dalam pelaksanaan pekerjaan.", "Benturan kepentingan dalam pengadaan menyangkut pegawai yang turut serta dalam pengadaan yang ia urus atau awasi.", "Gratifikasi adalah penerimaan pemberian yang berhubungan dengan jabatan.", "Suap-menyuap melibatkan pemberian atau janji kepada pegawai agar berbuat sesuatu dalam jabatannya."],
    "Memalsukan buku atau daftar yang khusus untuk pemeriksaan administrasi diatur dalam Pasal 9 UU Tipikor dan termasuk kelompok penggelapan dalam jabatan, bersama penggelapan uang atau surat berharga karena jabatan (Pasal 8) dan penggelapan atau perusakan barang bukti (Pasal 10). Tujuh kelompok korupsi dalam UU itu: kerugian keuangan negara, suap-menyuap, penggelapan dalam jabatan, pemerasan, perbuatan curang, benturan kepentingan dalam pengadaan, dan gratifikasi.", 3),

  INT("V102", "to1", 3, "Penyelenggara negara wajib menyampaikan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) secara periodik atas harta kekayaan per 31 Desember tahun laporan. Menurut Peraturan KPK yang berlaku, laporan itu disampaikan paling lambat …",
    "31 Maret tahun berikutnya", ["31 Desember tahun berjalan", "31 Januari tahun berikutnya", "30 April tahun berikutnya", "30 Juni tahun berikutnya"],
    ["Tanggal itu adalah posisi harta yang dilaporkan, bukan batas penyampaiannya.", "Batasnya lebih panjang, yaitu sampai akhir Maret.", "30 April pernah dipakai sebagai perpanjangan khusus saat pandemi 2020, bukan aturan tetap.", "Tidak ada batas penyampaian periodik pada tanggal itu."],
    "Peraturan KPK No. 7 Tahun 2016 sebagaimana diubah dengan Peraturan KPK No. 2 Tahun 2020 mengatur LHKPN periodik setiap tahun atas harta per 31 Desember, disampaikan paling lambat 31 Maret tahun berikutnya. LHKPN adalah alat pencegahan korupsi: harta yang tidak wajar bisa terlihat sejak dini.", 1),

  INT("V201", "to2", 3, "Dalam menetapkan penerima bantuan modal usaha, seorang pejabat mendahulukan pemohon dari kelompok pendukungnya, padahal data pemohon lain lebih memenuhi syarat. Menurut UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan, asas umum pemerintahan yang baik yang terutama dilanggar adalah asas …",
    "ketidakberpihakan", ["kecermatan", "keterbukaan", "pelayanan yang baik", "kepastian hukum"],
    ["Kecermatan menuntut keputusan didasarkan pada informasi dan dokumen yang lengkap. Masalah utama di sini bukan kurangnya data, tetapi perlakuan pilih kasih.", "Keterbukaan menyangkut hak masyarakat memperoleh informasi yang benar dan jujur tentang penyelenggaraan pemerintahan.", "Pelayanan yang baik menyangkut layanan yang tepat waktu, jelas prosedurnya, dan sesuai standar; masalah utama di sini adalah pilih kasih.", "Kepastian hukum menekankan dasar peraturan, kepatutan, dan keajekan dalam setiap kebijakan."],
    "Asas ketidakberpihakan mewajibkan pejabat mempertimbangkan kepentingan semua pihak secara utuh dan tidak diskriminatif saat menetapkan keputusan. Mendahulukan kelompok pendukung walaupun pemohon lain lebih memenuhi syarat adalah perlakuan pilih kasih, sehingga asas inilah yang terutama dilanggar.", 4),

  INT("V301", "to3", 3, "Menurut PP No. 43 Tahun 2018, masyarakat yang melaporkan dugaan korupsi yang merugikan keuangan negara dapat memperoleh premi sebesar dua permil dari kerugian negara yang dapat dikembalikan, dengan nilai paling banyak …",
    "Rp200 juta", ["Rp10 juta", "Rp50 juta", "Rp100 juta", "Rp500 juta"],
    ["Rp10 juta adalah batas premi untuk laporan perkara suap, bukan perkara kerugian negara.", "Angka itu tidak diatur dalam PP tersebut; batasnya lebih tinggi.", "Angka itu tidak diatur dalam PP tersebut; batasnya lebih tinggi.", "Batasnya lebih rendah dari angka ini."],
    "PP No. 43 Tahun 2018 mengatur penghargaan bagi pelapor korupsi berupa piagam dan/atau premi. Untuk perkara yang merugikan keuangan negara, premi sebesar 2‰ dari kerugian yang dapat dikembalikan, paling banyak Rp200 juta. Untuk perkara suap, 2‰ dari nilai suap atau hasil lelang barang rampasan, paling banyak Rp10 juta.", 4),

  INT("V402", "to4", 2, "Unit kerja di instansi pemerintah yang membangun zona integritas menuju WBK/WBBM melakukan perubahan pada beberapa area. Berikut termasuk area perubahan dalam pembangunan zona integritas, KECUALI …",
    "penyidikan perkara korupsi", ["manajemen perubahan", "penataan tatalaksana", "penguatan pengawasan", "peningkatan kualitas pelayanan publik"],
    ["Termasuk area perubahan zona integritas: membangun komitmen dan budaya kerja antikorupsi.", "Termasuk area perubahan zona integritas: memperbaiki prosedur kerja agar transparan dan efisien.", "Termasuk area perubahan zona integritas, misalnya pengendalian gratifikasi, penanganan pengaduan, dan whistleblowing system.", "Termasuk area perubahan zona integritas: memperbaiki standar dan mutu layanan kepada masyarakat."],
    "Pedoman zona integritas dari Kementerian PANRB (PermenPANRB No. 90 Tahun 2021, diubah dengan PermenPANRB No. 5 Tahun 2024) memuat enam area perubahan: manajemen perubahan, penataan tatalaksana, penataan sistem manajemen SDM, penguatan akuntabilitas kinerja, penguatan pengawasan, dan peningkatan kualitas pelayanan publik. Zona integritas adalah upaya pencegahan korupsi dari dalam birokrasi. Penyidikan perkara korupsi adalah kewenangan aparat penegak hukum seperti KPK, kepolisian, dan kejaksaan, bukan area perubahan unit kerja.", 1),

  INT("V501", "to5", 3, "Strategi Trisula yang dipakai KPK dalam pemberantasan korupsi terdiri atas …",
    "penindakan, pencegahan, dan pendidikan", ["penyelidikan, penyidikan, dan penuntutan", "pencegahan, pengawasan, dan pelaporan", "penindakan, pencegahan, dan pemiskinan", "pendidikan, pengawasan, dan penindakan"],
    ["Itu tahapan proses hukum di dalam penindakan, bukan tiga strategi besar KPK.", "Pengawasan dan pelaporan adalah bagian dari kerja pencegahan, bukan strategi tersendiri dalam Trisula.", "Pemiskinan koruptor bukan salah satu dari tiga strategi Trisula.", "Pengawasan bukan salah satu dari tiga strategi Trisula; yang benar pencegahan."],
    "Trisula pemberantasan korupsi KPK terdiri atas penindakan (memproses perkara korupsi), pencegahan (memperbaiki sistem agar korupsi sulit terjadi), dan pendidikan (menanamkan nilai antikorupsi serta mendorong peran serta masyarakat). Ketiganya dijalankan bersamaan karena penindakan saja tidak cukup mencegah korupsi berulang.", 0),

  INT("V601", "to6", 3, "Seorang pegawai negeri yang ditugasi mengurus dan mengawasi suatu pengadaan diam-diam ikut memiliki saham pada perusahaan pemenang pengadaan itu. Dalam pengelompokan tindak pidana korupsi menurut UU Tipikor, perbuatan ini termasuk …",
    "benturan kepentingan dalam pengadaan", ["penggelapan dalam jabatan", "gratifikasi dari pihak rekanan", "perbuatan curang oleh pemborong", "suap-menyuap antara rekanan dan pejabat"],
    ["Penggelapan dalam jabatan menyangkut penggelapan uang atau surat berharga dan pemalsuan daftar karena jabatan.", "Tidak ada pemberian yang diterima; yang terjadi adalah turut serta dalam pengadaan yang ia awasi.", "Perbuatan curang menyangkut kecurangan pemborong, pengawas proyek, atau rekanan dalam pelaksanaan pekerjaan, bukan pegawai yang ikut memiliki perusahaan pemenang.", "Tidak ada pemberian atau janji kepada pejabat agar berbuat sesuatu; ia sendiri yang turut serta dalam pengadaan itu."],
    "Pasal 12 huruf i UU Tipikor melarang pegawai negeri atau penyelenggara negara turut serta, langsung maupun tidak langsung, dalam pemborongan, pengadaan, atau persewaan yang pada saat itu ditugaskan kepadanya untuk diurus atau diawasi. Perbuatan ini termasuk kelompok benturan kepentingan dalam pengadaan.", 3),

  /* ================= BELA NEGARA ================= */
  BEL("V101", "to1", 3, "Menurut UU No. 34 Tahun 2004 tentang Tentara Nasional Indonesia, Panglima TNI diangkat dan diberhentikan oleh …",
    "Presiden setelah mendapat persetujuan DPR", ["Presiden atas usul Menteri Pertahanan tanpa persetujuan DPR", "Menteri Pertahanan setelah mendapat persetujuan Presiden", "DPR atas usul Presiden", "Presiden setelah mendapat pertimbangan MPR"],
    ["Pengangkatan Panglima memerlukan persetujuan DPR.", "Panglima diangkat oleh Presiden, bukan oleh Menteri Pertahanan.", "DPR memberi persetujuan, tetapi yang mengangkat dan memberhentikan adalah Presiden.", "Yang memberi persetujuan adalah DPR, bukan MPR."],
    "Pasal 13 ayat (2) UU No. 34 Tahun 2004: Panglima diangkat dan diberhentikan oleh Presiden setelah mendapat persetujuan DPR. Presiden mengusulkan satu orang calon, dan bila DPR tidak menyetujui, DPR memberikan alasan tertulis. Pengawasan DPR ini menjaga agar kekuatan pertahanan negara tetap berada dalam kendali sipil yang demokratis.", 4),

  BEL("V201", "to2", 3, "Dalam konsep ketahanan nasional (astagatra), aspek berikut termasuk pancagatra atau aspek sosial, KECUALI …",
    "kependudukan", ["ideologi", "politik", "ekonomi", "pertahanan dan keamanan"],
    ["Ideologi termasuk pancagatra.", "Politik termasuk pancagatra.", "Ekonomi termasuk pancagatra.", "Pertahanan dan keamanan termasuk pancagatra."],
    "Astagatra terdiri atas trigatra (aspek alamiah: geografi, kependudukan, dan sumber kekayaan alam) dan pancagatra (aspek sosial: ideologi, politik, ekonomi, sosial budaya, serta pertahanan dan keamanan). Kependudukan termasuk trigatra.", 3),

  BEL("V301", "to3", 3, "Di Zona Ekonomi Eksklusif Indonesia, yang lebarnya 200 mil laut dari garis pangkal, Indonesia memiliki …",
    "hak berdaulat untuk mengelola sumber daya alam", ["kedaulatan penuh seperti di laut teritorial", "kedaulatan penuh atas ruang udara di atasnya", "hak berdaulat hanya atas lalu lintas kapal asing", "tidak ada hak khusus karena termasuk laut lepas"],
    ["Kedaulatan penuh hanya berlaku di perairan pedalaman, perairan kepulauan, dan laut teritorial (12 mil laut).", "Di atas ZEE, pesawat negara lain tetap bebas terbang, dan kapal negara lain tetap bebas berlayar.", "Hak berdaulat di ZEE menyangkut sumber daya alam, bukan pengaturan lalu lintas kapal asing.", "ZEE bukan laut lepas; negara pantai punya hak berdaulat atas sumber daya alamnya."],
    "Menurut UNCLOS 1982 dan UU No. 5 Tahun 1983 tentang ZEEI, di zona selebar 200 mil laut dari garis pangkal Indonesia memiliki hak berdaulat untuk eksplorasi, eksploitasi, dan pengelolaan sumber daya alam, sedangkan negara lain tetap bebas berlayar dan terbang di atasnya. Kedaulatan penuh hanya berlaku sampai laut teritorial. Menjaga sumber daya di ZEE dari pencurian ikan termasuk upaya menjaga kedaulatan.", 2),

  BEL("V401", "to4", 3, "Menurut ketentuan tentang Komponen Cadangan (UU No. 23 Tahun 2019 dan peraturan pelaksananya), Komponen Cadangan dari unsur warga negara dikelompokkan berdasarkan …",
    "matra darat, matra laut, dan matra udara", ["wilayah provinsi tempat tinggal anggotanya", "bidang profesi dan keahlian anggotanya", "kelompok usia dan jenis kelamin anggotanya", "tingkat pendidikan terakhir anggotanya"],
    ["Pengelompokan Komponen Cadangan mengikuti matra TNI, bukan wilayah tempat tinggal.", "Keahlian anggota dapat dipertimbangkan dalam penempatan, tetapi pengelompokannya berdasarkan matra.", "Usia adalah salah satu syarat pendaftaran, bukan dasar pengelompokan.", "Pendidikan bukan dasar pengelompokan Komponen Cadangan."],
    "Komponen Cadangan dari unsur warga negara dikelompokkan menjadi Komponen Cadangan matra darat, matra laut, dan matra udara, mengikuti matra TNI yang akan diperkuatnya. Komponen Cadangan disiapkan untuk memperbesar dan memperkuat komponen utama, yaitu TNI, melalui mobilisasi.", 1),

  BEL("V601", "to6", 2, "Keikutsertaan warga negara sebagai anggota Komponen Cadangan merupakan wujud bela negara secara …",
    "fisik, melalui pelatihan dasar kemiliteran", ["nonfisik, melalui pendidikan kewarganegaraan", "nonfisik, melalui pengabdian sesuai profesi", "wajib militer yang berlaku bagi semua warga", "sukarela yang tidak memerlukan pelatihan"],
    ["Pendidikan kewarganegaraan adalah jalur nonfisik, sedangkan Komponen Cadangan dilatih secara militer.", "Pengabdian sesuai profesi adalah jalur lain dalam bela negara.", "Indonesia tidak memberlakukan wajib militer bagi semua warga; pendaftaran Komponen Cadangan bersifat sukarela.", "Anggota Komponen Cadangan justru wajib mengikuti pelatihan dasar kemiliteran."],
    "UU No. 3 Tahun 2002 Pasal 9 ayat (2) menyebut empat jalur keikutsertaan dalam bela negara: pendidikan kewarganegaraan, pelatihan dasar kemiliteran, pengabdian sebagai prajurit TNI, dan pengabdian sesuai profesi. Calon Komponen Cadangan mengikuti pelatihan dasar kemiliteran, jadi ini bela negara secara fisik. Pendaftarannya bersifat sukarela (UU No. 23 Tahun 2019).", 1),

  /* ================= EMPAT KONSENSUS ================= */
  EMP("V101", "to1", 3, "Menurut Pasal 20 ayat (5) UUD NRI 1945, rancangan undang-undang yang telah disetujui bersama DPR dan Presiden, tetapi tidak disahkan Presiden dalam waktu 30 hari sejak disetujui, …",
    "sah menjadi undang-undang dan wajib diundangkan", ["tidak boleh diajukan lagi dalam persidangan DPR masa itu", "dikembalikan kepada DPR untuk dibahas ulang", "diajukan ke Mahkamah Konstitusi untuk diuji", "diputuskan oleh MPR dalam sidang istimewa"],
    ["Itu akibat bagi RUU yang tidak mendapat persetujuan bersama (Pasal 20 ayat (3)), bukan RUU yang sudah disetujui.", "UUD tidak mengatur pembahasan ulang untuk RUU yang sudah disetujui bersama.", "MK menguji undang-undang yang sudah berlaku, bukan memutus RUU yang belum disahkan.", "MPR tidak berperan dalam pengesahan undang-undang."],
    "Pasal 20 ayat (5): RUU yang telah disetujui bersama tetapi tidak disahkan oleh Presiden dalam waktu 30 hari semenjak disetujui, sah menjadi undang-undang dan wajib diundangkan. Ketentuan ini mencegah Presiden menahan undang-undang yang sudah disepakati bersama DPR.", 1),

  EMP("V201", "to2", 3, "\"Ketentuan lebih lanjut mengenai Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan diatur dengan undang-undang.\" Ketentuan ini terdapat dalam UUD NRI 1945 Pasal …",
    "36C", ["35", "36", "36A", "36B"],
    ["Pasal 35 mengatur Bendera Negara Sang Merah Putih.", "Pasal 36 mengatur bahasa negara, yaitu bahasa Indonesia.", "Pasal 36A mengatur Lambang Negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.", "Pasal 36B mengatur lagu kebangsaan Indonesia Raya."],
    "Bab XV UUD NRI 1945: Pasal 35 (bendera), Pasal 36 (bahasa), Pasal 36A (lambang negara), Pasal 36B (lagu kebangsaan), dan Pasal 36C (pengaturan lebih lanjut dengan undang-undang). Undang-undang yang dimaksud adalah UU No. 24 Tahun 2009.", 4),

  EMP("V202", "to2", 3, "Menurut Pasal 7B UUD NRI 1945, usul pemberhentian Presiden yang diduga melakukan pelanggaran hukum berupa pengkhianatan terhadap negara harus melalui lembaga-lembaga berikut secara berurutan …",
    "DPR, Mahkamah Konstitusi, lalu MPR", ["DPR, MPR, lalu Mahkamah Konstitusi", "DPR, Mahkamah Agung, lalu MPR", "Mahkamah Konstitusi, DPR, lalu MPR", "MPR, Mahkamah Agung, lalu DPR"],
    ["MK memeriksa pendapat DPR lebih dahulu; MPR memutus usul pemberhentian setelah ada putusan MK.", "Yang memeriksa dan memutus pendapat DPR adalah Mahkamah Konstitusi, bukan Mahkamah Agung.", "Proses dimulai dari pendapat DPR, baru kemudian diperiksa MK.", "MPR adalah lembaga terakhir yang memutus, dan MA tidak terlibat."],
    "Pasal 7B: DPR mengajukan permintaan kepada Mahkamah Konstitusi untuk memeriksa, mengadili, dan memutus pendapat DPR bahwa Presiden melanggar hukum. Jika MK membenarkan pendapat itu, DPR meneruskan usul pemberhentian kepada MPR, yang wajib bersidang paling lambat 30 hari untuk memutusnya.", 0),

  EMP("V301", "to3", 3, "Dua lembaga negara yang kewenangannya diberikan oleh UUD NRI 1945 bersengketa tentang kewenangan masing-masing. Menurut UUD, sengketa itu diputus oleh …",
    "Mahkamah Konstitusi", ["Mahkamah Agung", "Majelis Permusyawaratan Rakyat", "Komisi Yudisial", "Dewan Perwakilan Rakyat"],
    ["MA menguji peraturan di bawah undang-undang terhadap undang-undang dan memutus perkara kasasi, bukan sengketa kewenangan lembaga negara.", "MPR tidak memiliki kewenangan mengadili.", "Komisi Yudisial mengusulkan calon hakim agung dan menjaga kehormatan hakim.", "DPR adalah lembaga legislatif, bukan lembaga peradilan."],
    "Pasal 24C ayat (1): MK berwenang mengadili pada tingkat pertama dan terakhir untuk menguji undang-undang terhadap UUD, memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD, memutus pembubaran partai politik, dan memutus perselisihan hasil pemilihan umum.", 0),

  EMP("V401", "to4", 3, "Menurut Pasal 22D UUD NRI 1945, DPD dapat mengajukan kepada DPR rancangan undang-undang yang berkaitan dengan hal berikut, KECUALI …",
    "pertahanan dan keamanan negara", ["otonomi daerah", "pembentukan, pemekaran, dan penggabungan daerah", "pengelolaan sumber daya alam", "perimbangan keuangan pusat dan daerah"],
    ["Termasuk bidang RUU yang dapat diajukan DPD.", "Termasuk bidang RUU yang dapat diajukan DPD.", "Termasuk bidang RUU yang dapat diajukan DPD.", "Termasuk bidang RUU yang dapat diajukan DPD."],
    "Pasal 22D ayat (1): DPD dapat mengajukan RUU yang berkaitan dengan otonomi daerah, hubungan pusat dan daerah, pembentukan dan pemekaran serta penggabungan daerah, pengelolaan sumber daya alam dan sumber daya ekonomi lainnya, serta perimbangan keuangan pusat dan daerah. Pertahanan dan keamanan tidak termasuk.", 3),

  EMP("V601", "to6", 3, "Konsep negara kepulauan dari Deklarasi Djuanda diakui dunia melalui Konvensi PBB tentang Hukum Laut (UNCLOS) 1982. Indonesia mengesahkan konvensi itu dengan …",
    "UU No. 17 Tahun 1985", ["UU No. 4 Prp. Tahun 1960", "UU No. 6 Tahun 1996", "UU No. 43 Tahun 2008", "UU No. 32 Tahun 2014"],
    ["UU No. 4 Prp. Tahun 1960 tentang Perairan Indonesia menuangkan Deklarasi Djuanda ke dalam hukum nasional, sebelum UNCLOS ada.", "UU No. 6 Tahun 1996 tentang Perairan Indonesia lahir setelah UNCLOS disahkan.", "UU No. 43 Tahun 2008 mengatur wilayah negara.", "UU No. 32 Tahun 2014 mengatur kelautan."],
    "Deklarasi Djuanda (13 Desember 1957) menyatakan laut di antara pulau-pulau Indonesia sebagai satu kesatuan wilayah. Konsep ini diakui dalam UNCLOS 1982 dan disahkan Indonesia melalui UU No. 17 Tahun 1985, sehingga Indonesia diakui sebagai negara kepulauan.", 3),

  /* ================= BAHASA INDONESIA ================= */
  BIN("V101", "to1", 3, "Penulisan unsur terikat yang tepat menurut EYD terdapat pada kalimat …",
    "Ia menolak paham anti-Pancasila di lingkungannya.", ["Status pegawai itu non-aktif sejak awal bulan lalu.", "Bus antar-kota itu berangkat setiap hari pukul 06.00.", "Laporan itu disusun oleh sub bagian perencanaan.", "Kegiatan pasca panen di desa itu dimulai pekan depan."],
    ["Unsur terikat non ditulis serangkai: nonaktif.", "Unsur terikat antar ditulis serangkai tanpa tanda hubung: antarkota.", "Unsur terikat sub ditulis serangkai: subbagian.", "Unsur terikat pasca ditulis serangkai: pascapanen."],
    "Unsur terikat seperti anti, non, antar, sub, dan pasca ditulis serangkai dengan kata yang mengikutinya (nonaktif, antarkota, subbagian, pascapanen). Tanda hubung hanya dipakai bila kata yang mengikutinya berhuruf awal kapital atau berupa singkatan berhuruf kapital, seperti anti-Pancasila dan non-ASN.", 1),

  BIN("V201", "to2", 3, "Kelompok kata serapan berikut yang semuanya baku adalah …",
    "standardisasi, kuitansi, teoretis", ["efektifitas, frekuensi, transportasi", "praktik, analisa, kualitas", "izin, teoritis, karier", "standarisasi, apotek, objek"],
    ["Bentuk bakunya efektivitas.", "Bentuk bakunya analisis.", "Bentuk bakunya teoretis.", "Bentuk bakunya standardisasi."],
    "Bentuk baku: standardisasi, kuitansi, teoretis, efektivitas, dan analisis. Bentuk standarisasi, kwitansi, teoritis, efektifitas, dan analisa tidak baku. Setiap pilihan yang salah hanya memuat satu kata tidak baku, jadi periksa ketiga kata satu per satu.", 3),

  BIN("V301", "to3", 3, "Kalimat berikut yang bermakna ganda adalah …",
    "Mobil pejabat baru itu diparkir di halaman depan kantor dinas.", ["Pejabat yang baru dilantik itu memarkir mobilnya di depan kantor.", "Mobil baru milik pejabat itu diparkir di depan kantor dinas.", "Pejabat itu memarkir mobil barunya di halaman depan kantor.", "Mobil milik pejabat yang baru dilantik itu diparkir di depan kantor."],
    ["Jelas: yang baru adalah pejabatnya.", "Jelas: yang baru adalah mobilnya.", "Jelas: yang baru adalah mobilnya.", "Jelas: yang baru dilantik adalah pejabatnya."],
    "Pada frasa mobil pejabat baru, kata baru bisa menerangkan mobil (mobil baru milik pejabat) atau pejabat (pejabat yang baru). Karena itu kalimatnya bermakna ganda. Kalimat lain sudah menunjukkan dengan jelas kata mana yang diterangkan.", 4),

  BIN("V401", "to4", 3, "Kata bergeming dalam kalimat \"Meskipun didesak berkali-kali, pejabat itu tetap bergeming.\" bermakna …",
    "diam, tidak berubah sikap", ["bergerak sedikit demi sedikit", "mulai goyah dan ragu-ragu", "menolak dengan nada marah", "berbicara dengan suara pelan"],
    ["Bergeming justru berarti diam, tidak bergerak. Kesalahan umum adalah mengira artinya bergerak.", "Bergeming menunjukkan keteguhan, bukan keraguan.", "Bergeming tidak mengandung makna marah.", "Bergeming tidak berkaitan dengan cara berbicara."],
    "Menurut KBBI, bergeming berarti tidak bergerak sedikit pun atau diam saja. Dalam kalimat itu, pejabat tetap pada sikapnya walaupun didesak. Kata ini sering disalahpahami seolah-olah berarti bergerak, sehingga orang menulis \"tidak bergeming\" untuk maksud diam; padahal bergeming saja sudah berarti diam.", 1),

  BIN("V402", "to4", 2, "Penulisan angka dan bilangan yang tepat terdapat pada kalimat …",
    "Gedung itu dibangun pada tahun 1950-an.", ["25 peserta belum mengumpulkan berkas pendaftaran.", "Kakek saya lahir pada abad ke 20.", "Harga buku panduan itu Rp 50.000,00.", "Tim kami menempati urutan ke 3 dalam lomba itu."],
    ["Bilangan di awal kalimat ditulis dengan huruf: Dua puluh lima peserta …", "Bilangan tingkat ditulis abad ke-20 atau abad XX.", "Lambang Rp ditulis rapat dengan angka: Rp50.000,00.", "Seharusnya urutan ke-3 atau urutan ketiga."],
    "Akhiran -an pada angka ditulis dengan tanda hubung (1950-an). Bilangan di awal kalimat ditulis dengan huruf, bilangan tingkat memakai ke- dengan tanda hubung atau angka Romawi, dan lambang mata uang ditulis tanpa spasi sebelum angka.", 3),

  BIN("V501", "to5", 3, "Bacalah paragraf berikut.\n\nSejak loket layanan kecamatan dibuka hingga pukul 19.00, jumlah keluhan warga tentang antrean turun 40%. Camat menyimpulkan bahwa perpanjangan jam layanan adalah cara paling efektif untuk mengurangi keluhan tentang antrean, sehingga kecamatan lain sebaiknya menerapkan kebijakan yang sama.\n\nAsumsi yang mendasari simpulan camat tersebut adalah …",
    "Keluhan turun terutama karena jam layanan diperpanjang.", ["Jumlah penduduk kecamatan itu bertambah pada periode yang sama.", "Kecamatan lain tidak memiliki masalah antrean.", "Jumlah petugas loket juga bertambah pada periode yang sama.", "Keluhan warga hanya menyangkut antrean di loket."],
    ["Pertambahan penduduk bukan anggapan yang dibutuhkan simpulan camat; kalaupun berpengaruh, justru akan menambah keluhan.", "Justru bertentangan dengan saran agar kecamatan lain meniru kebijakan itu.", "Itu penjelasan lain yang melemahkan simpulan, bukan asumsi yang mendasarinya.", "Simpulan camat hanya menyangkut keluhan tentang antrean, jadi tidak memerlukan anggapan bahwa warga tidak punya keluhan lain."],
    "Camat menganggap penurunan keluhan terjadi karena perpanjangan jam layanan. Kalau ternyata ada sebab lain pada periode yang sama, misalnya petugas bertambah, simpulannya runtuh. Karena itu, anggapan bahwa penurunan keluhan terutama disebabkan oleh perpanjangan jam layanan adalah asumsi yang harus benar agar simpulan itu berlaku.", 4),

  BIN("V601", "to6", 3, "Penulisan kata yang tepat terdapat pada kalimat …",
    "Masalah itu jangan dikesampingkan begitu saja.", ["Ia sedang di tugaskan ke luar daerah bulan ini.", "Rapat itu diadakan diruang utama kantor.", "Ia keluar negeri untuk mengikuti pelatihan.", "Berkas itu sudah di serahkan kemarin sore."],
    ["Di- pada kata kerja pasif ditulis serangkai: ditugaskan.", "Di sebagai kata depan ditulis terpisah: di ruang utama.", "Ke sebagai kata depan ditulis terpisah: ke luar negeri.", "Di- pada kata kerja pasif ditulis serangkai: diserahkan."],
    "Di- dan ke- yang merupakan imbuhan ditulis serangkai (ditugaskan, diserahkan, dikesampingkan), sedangkan di dan ke sebagai kata depan ditulis terpisah dari kata yang mengikutinya (di ruang, ke luar negeri). Dikesampingkan dibentuk dari frasa ke samping yang sekaligus mendapat awalan di- dan akhiran -kan, jadi seluruhnya ditulis serangkai, seperti dilipatgandakan.", 1)
  ]);
})();
