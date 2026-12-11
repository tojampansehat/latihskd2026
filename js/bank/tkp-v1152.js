/* TKP, revisi v1.15.2. Ditulis sendiri untuk aplikasi ini.
   Pemeriksaan isi 12 Des 2026 menemukan soal latihan yang skenario dan jawaban terbaiknya hampir sama dengan soal tryout
   (misalnya "warga menelepon nomor pribadi malam hari" ada di TO1 dan di latihan). Soal latihan itu diarsipkan dan diganti
   skenario baru di bawah; soal tryout tidak diubah, kecuali PEL-T406 (TO4) yang kembar dengan PEL-T204 (TO2).
   Posisi skor 5 sama dengan soal yang digantikan; panjang pilihan diatur agar pilihan terbaik tidak pernah yang terpanjang. */
(function () {
  function Q(awalan, sub) {
    return function (id, pool, level, stem, opsi, skor, bahas, salah) { return { id: awalan + "-" + id, tes: "TKP", sub: sub, pool: pool, level: level, stem: stem, opsi: opsi, skor: skor, bahas: bahas, salah: salah }; };
  }
  var PRO = Q("PRO", "profesionalisme"), TIK = Q("TIK", "adaptasi_tik"), PEL = Q("PEL", "pelayanan_publik"),
      SOS = Q("SOS", "sosial_budaya"), RAD = Q("RAD", "anti_radikalisme"), JEJ = Q("JEJ", "jejaring_kerja");
  SKD_BANK.add([

  /* ---------- Profesionalisme ---------- */
  PRO("L51", "latihan", 2, "Anda diminta mengisi penilaian diri untuk evaluasi kinerja tahunan, padahal dua target Anda belum tercapai. Sikap Anda …",
    ["memberi nilai tinggi karena atasan jarang memeriksa isian penilaian diri", "menilai sedikit lebih tinggi karena sebagian kendala di luar kendali Anda", "menyamakan nilai Anda dengan nilai yang biasa diisi rekan-rekan", "menilai sesuai capaian dan melampirkan bukti serta rencana perbaikan", "menilai sesuai capaian apa adanya"],
    [1, 3, 2, 5, 4], "Penilaian diri harus jujur dan dapat dibuktikan. Kekurangan yang diakui dan disertai rencana perbaikan lebih berguna daripada nilai yang dibesar-besarkan.",
    ["Tidak jujur dan mengandalkan longgarnya pengawasan.", "Kendala boleh dijelaskan, tetapi nilai tetap harus sesuai capaian.", "Penilaian diri tidak dibuat dengan meniru nilai orang lain.", "Jujur, berbukti, dan berorientasi perbaikan.", "Jujur, tetapi belum disertai bukti dan rencana perbaikan."]),

  PRO("L52", "latihan", 3, "Anda ditugasi memeriksa ulang berkas yang disusun rekan senior dan menemukan beberapa kesalahan penting. Sikap Anda …",
    ["menyampaikan temuan dan buktinya dengan santun, lalu memastikan berkas diperbaiki", "mencatat kesalahan itu di lembar pemeriksaan sesuai prosedur tanpa membicarakannya", "memperbaiki sendiri kesalahan yang kecil, lalu meloloskan sisanya karena ia jauh lebih berpengalaman di bidang itu", "meloloskan berkas itu karena sungkan menegur rekan yang lebih senior", "mengembalikan berkas kepada atasan dan meminta orang lain yang memeriksanya"],
    [5, 4, 2, 1, 3], "Pemeriksaan ada untuk menjaga mutu, siapa pun penyusunnya. Temuan disampaikan dengan bukti dan santun, lalu dipastikan diperbaiki.",
    ["Objektif, santun, dan menuntaskan perbaikan.", "Tercatat sesuai prosedur, tetapi tidak dibicarakan sehingga perbaikannya lambat.", "Sebagian kesalahan dibiarkan lolos karena segan.", "Kesalahan penting lolos hanya karena sungkan.", "Tugas pemeriksaan dilimpahkan tanpa alasan yang sah."]),

  PRO("L53", "latihan", 3, "Anda baru kembali dari pelatihan yang materinya berguna bagi seluruh unit, sementara rekan-rekan tidak ikut. Sikap Anda …",
    ["menerapkan materi itu dalam pekerjaan Anda sendiri", "mengirim bahan pelatihan ke surel unit agar dibaca rekan", "menyimpan bahan pelatihan untuk keperluan Anda pribadi", "menganggap tugas pelatihan sudah selesai setelah laporan perjalanan dinas Anda dikirim ke bagian keuangan", "menyusun ringkasan dan membagikannya dalam sesi singkat bersama rekan unit"],
    [3, 4, 2, 1, 5], "Ilmu dari pelatihan yang dibiayai kantor sebaiknya ikut meningkatkan kemampuan unit. Ringkasan dan sesi berbagi membuat materi benar-benar dipahami rekan.",
    ["Bermanfaat, tetapi hanya bagi Anda.", "Berbagi, tetapi bahan mentah jarang benar-benar dipelajari.", "Ilmu dari pelatihan kantor tidak dibagikan.", "Pelatihan diperlakukan sebagai formalitas administrasi.", "Berbagi secara aktif sehingga kemampuan unit ikut naik."]),

  PRO("L54", "latihan", 2, "Tim pemeriksa internal meminta dokumen kegiatan unit Anda, padahal sebagian dokumen belum tertata. Sikap Anda …",
    ["meminta pemeriksaan ditunda sampai semua dokumen tertata rapi", "menyerahkan hanya dokumen yang sudah rapi agar unit terlihat tertib", "membuat dokumen pengganti untuk bagian yang hilang agar berkas kegiatan tampak lengkap saat diperiksa", "menyerahkan dokumen yang ada, menjelaskan bagian yang belum lengkap, dan segera melengkapinya", "merapikan dokumen lebih dulu, lalu menyerahkannya dalam batas waktu yang diminta"],
    [3, 2, 1, 5, 4], "Pemeriksaan bertujuan memperbaiki tata kelola. Terbuka tentang kekurangan dan sigap melengkapinya menunjukkan akuntabilitas.",
    ["Menghambat pemeriksaan.", "Menyembunyikan bagian yang belum tertib.", "Memalsukan dokumen; pelanggaran berat.", "Terbuka dan bertanggung jawab.", "Rapi, tetapi bila waktunya tidak cukup, kekurangan tetap perlu dijelaskan."]),

  PRO("L55", "latihan", 2, "Anda tidak sengaja menghapus berkas kerja bersama milik tim di folder kantor. Sikap Anda …",
    ["segera memberi tahu tim dan bagian TI agar berkas dipulihkan", "mencoba memulihkan sendiri lebih dulu, lalu memberi tahu tim hasilnya", "membuat ulang berkas itu sebisanya tanpa memberi tahu siapa pun", "menyalahkan gangguan sistem bila ada yang menanyakan berkas itu", "diam saja sambil berharap ada rekan lain yang masih menyimpan salinan berkas itu di komputernya"],
    [5, 4, 3, 1, 2], "Kesalahan diakui dengan cepat agar kerugian bisa ditekan; bagian TI biasanya dapat memulihkan berkas dari cadangan.",
    ["Jujur dan cepat sehingga peluang pemulihan terbesar.", "Bertanggung jawab, tetapi penundaan bisa memperkecil peluang pemulihan.", "Berusaha, tetapi menyembunyikan kesalahan dan hasilnya bisa berbeda dari aslinya.", "Tidak jujur dan melempar kesalahan.", "Menyembunyikan kesalahan dan berharap pada kebetulan."]),

  /* ---------- Adaptasi TIK ---------- */
  TIK("L51", "latihan", 2, "Anda menerima laptop kantor yang baru dan harus mengembalikan laptop lama yang berisi data kerja. Sikap Anda …",
    ["mengembalikan laptop lama setelah memindahkan data, tanpa menghapus isinya", "memberikan laptop lama kepada rekan yang membutuhkan tanpa memeriksa isinya lebih dulu", "menyimpan laptop lama di laci meja sebagai cadangan pribadi", "memindahkan data kerja, lalu meminta bagian TI menghapus isi laptop lama secara aman", "memindahkan data kerja dan menghapus sendiri berkas di laptop lama"],
    [3, 1, 2, 5, 4], "Perangkat yang dikembalikan bisa dipakai orang lain. Menghapus berkas dengan cara biasa belum tentu menghilangkan data; penghapusan aman lewat bagian TI melindungi data warga dan kantor.",
    ["Data kerja ikut berpindah tangan bersama laptop.", "Data kerja bisa jatuh ke orang yang tidak berhak.", "Aset kantor tidak dikembalikan dan data tersimpan di luar pengawasan.", "Aman dan sesuai pengelolaan aset.", "Berhati-hati, tetapi berkas yang dihapus biasa masih bisa dipulihkan."]),

  TIK("L52", "latihan", 2, "Anda akan membagikan layar saat presentasi dalam rapat daring, sementara di komputer Anda terbuka percakapan dan dokumen yang tidak berkaitan. Sikap Anda …",
    ["membagikan seluruh layar sambil berhati-hati berpindah jendela", "membagikan seluruh layar tanpa menutup jendela lain agar cepat", "hanya membagikan jendela presentasi, bukan seluruh layar", "menutup aplikasi percakapan sebelum mulai membagikan layar", "meminta peserta tidak memperhatikan bagian layar selain presentasi"],
    [3, 1, 5, 4, 2], "Berbagi layar dapat memperlihatkan informasi pribadi atau rahasia. Membagikan satu jendela saja paling aman.",
    ["Masih berisiko salah klik dan memperlihatkan isi lain.", "Isi percakapan dan dokumen lain bisa terlihat semua peserta.", "Paling aman: hanya materi yang perlu dilihat.", "Mengurangi risiko, tetapi dokumen lain masih bisa terlihat.", "Tidak menghilangkan risiko kebocoran informasi."]),

  /* ---------- Pelayanan publik ---------- */
  PEL("L51", "latihan", 3, "Seorang warga bercerita bahwa ia dimintai uang oleh petugas di loket lain untuk layanan yang sebenarnya gratis. Sikap Anda …",
    ["menyarankan warga itu melapor sendiri ke kanal pengaduan kantor bila ia mau", "menegur rekan itu secara diam-diam agar tidak mengulanginya, tanpa mencatat keterangan warga", "menganggapnya salah paham karena rekan Anda dikenal baik", "mencatat keterangan warga, lalu melapor lewat kanal pengaduan resmi", "menyampaikan cerita warga itu kepada atasan Anda"],
    [3, 2, 1, 5, 4], "Dugaan pungutan liar ditangani lewat jalur resmi agar bisa diperiksa, dan warga tetap dilayani sesuai haknya.",
    ["Membebani warga, padahal Anda sendiri yang menerima informasinya.", "Teguran diam-diam tanpa catatan membuat dugaan itu tidak bisa diperiksa.", "Mengabaikan dugaan pelanggaran.", "Menempuh jalur resmi dengan keterangan yang tercatat.", "Melapor, tetapi tanpa catatan keterangan warga sehingga sulit diperiksa."]),

  PEL("L52", "latihan", 2, "Petugas keamanan melarang seorang warga yang memakai sandal jepit masuk ke ruang layanan, padahal ia datang untuk mengurus dokumen penting. Sikap Anda …",
    ["meminta warga itu pulang dan kembali dengan memakai sepatu", "mendukung larangan itu agar ruang layanan tetap terlihat tertib", "melayani warga itu di teras luar ruang layanan agar aturan berpakaian tetap tidak dilanggar", "meminta petugas mengizinkannya masuk, lalu mengusulkan agar aturan alas kaki ditinjau", "meminta petugas keamanan mengizinkan warga itu masuk"],
    [2, 1, 3, 5, 4], "Pelayanan publik tidak boleh membedakan warga karena penampilannya. Aturan yang menghalangi hak layanan perlu ditinjau.",
    ["Warga dirugikan karena aturan penampilan.", "Mendukung perlakuan yang diskriminatif.", "Warga tetap dibedakan perlakuannya.", "Melayani tanpa membedakan dan memperbaiki aturannya.", "Menolong warga, tetapi aturan yang bermasalah tetap berlaku."]),

  PEL("L53", "latihan", 2, "Kantor Anda belum pernah mengumumkan berapa lama dan berapa biaya setiap jenis layanan, sehingga warga sering bertanya-tanya. Usulan Anda …",
    ["setiap petugas menjelaskan perkiraan waktu dan biaya secara lisan kepada setiap warga yang datang ke loket", "hal itu tidak perlu diumumkan karena waktu layanan berbeda-beda", "unit layanan menunggu atasan menyusun ketentuannya sendiri", "memasang papan informasi waktu layanan di ruang tunggu", "menyusun standar waktu dan biaya tiap layanan, lalu mengumumkannya di kantor dan laman resmi"],
    [3, 1, 2, 4, 5], "UU No. 25 Tahun 2009 tentang Pelayanan Publik mewajibkan penyelenggara menyusun standar pelayanan, yang antara lain memuat jangka waktu penyelesaian dan biaya/tarif, dan menyampaikannya secara terbuka kepada masyarakat.",
    ["Membantu, tetapi tidak tertulis dan bisa berbeda antarpetugas.", "Bertentangan dengan kewajiban keterbukaan pelayanan.", "Pasif, padahal unit layanan paling tahu kebutuhan warga.", "Membantu, tetapi biaya belum diumumkan dan jangkauannya terbatas.", "Sesuai kewajiban menyusun standar pelayanan dan menyampaikannya secara terbuka."]),

  PEL("L54", "latihan", 2, "Beberapa warga terlewat gilirannya karena panggilan antrean dari pengeras suara tidak terdengar jelas. Sikap Anda …",
    ["menyarankan warga duduk lebih dekat ke loket agar panggilan terdengar", "melayani warga yang terlewat lebih dulu, lalu melaporkan pengeras suara yang bermasalah", "meminta warga yang terlewat mengambil nomor antrean baru", "menganggap hal itu kesalahan warga sendiri karena kurang memperhatikan panggilan antrean dari loket", "mendahulukan warga yang terlewat di loket Anda"],
    [3, 5, 2, 1, 4], "Warga tidak boleh dirugikan oleh fasilitas kantor yang bermasalah. Layani yang terlewat dan perbaiki penyebabnya.",
    ["Membantu, tetapi penyebabnya tidak diperbaiki dan warga ikut dibebani.", "Adil bagi warga dan memperbaiki penyebabnya.", "Warga menanggung kesalahan fasilitas kantor.", "Menyalahkan warga atas masalah fasilitas.", "Adil bagi warga, tetapi masalah pengeras suara akan terulang."]),

  PEL("L55", "latihan", 1, "Seorang warga meminta bukti bahwa berkasnya sudah diterima, padahal loket Anda belum biasa memberikan tanda terima. Sikap Anda …",
    ["mengatakan bahwa tanda terima tidak diperlukan karena semua berkas yang masuk pasti akan diproses", "menolak karena membuat tanda terima akan memperlambat antrean", "mencatat penyerahan berkas itu di buku loket saja", "menuliskan tanda terima sederhana untuk warga itu", "memberikan tanda terima berisi daftar berkas dan tanggal"],
    [2, 1, 3, 4, 5], "Tanda terima melindungi warga dan petugas bila ada berkas yang tercecer, sekaligus menjadi bukti waktu penyerahan.",
    ["Warga tidak memegang bukti apa pun.", "Kepentingan warga dikalahkan alasan kecepatan.", "Tercatat di kantor, tetapi warga tidak memegang bukti.", "Membantu, tetapi tanda terima tanpa rincian kurang kuat sebagai bukti.", "Lengkap sehingga benar-benar bisa menjadi bukti."]),

  PEL("L56", "latihan", 2, "Seorang warga menunjukkan bukti transfer biaya layanan resmi, tetapi pembayarannya belum tercatat di sistem. Sikap Anda …",
    ["memintanya menghubungi bank sendiri untuk memastikan transfernya", "meminta warga membayar ulang secara tunai hari itu juga agar berkasnya bisa langsung diproses", "menolak memproses berkas sampai pembayarannya muncul di sistem", "menyalin bukti transfer untuk dicek bagian keuangan sambil tetap memproses berkasnya", "mencatat bukti transfernya dan berjanji mengabari setelah dicek bagian keuangan"],
    [3, 1, 2, 5, 4], "Warga yang sudah membayar tidak boleh dirugikan oleh keterlambatan pencatatan. Bukti dicek lewat bagian keuangan, sementara layanan tetap berjalan.",
    ["Membebani warga dengan urusan pencatatan kantor.", "Warga berisiko membayar dua kali.", "Warga dirugikan oleh keterlambatan sistem.", "Melindungi warga dan tetap tertib administrasi.", "Tertib, tetapi layanan tertunda."]),

  PEL("L57", "latihan", 2, "Seorang warga datang ke kantor untuk layanan yang sebenarnya bisa diurus daring dari rumah. Antrean sedang panjang. Sikap Anda …",
    ["melayaninya, lalu menunjukkan cara daringnya untuk lain kali", "melayaninya sesuai antrean seperti warga lain", "menyarankannya pulang dan mengurus layanan itu secara daring", "memintanya menunggu sampai antrean warga lain selesai", "menegurnya di depan warga lain karena menambah panjang antrean untuk layanan yang sebenarnya bisa diurus daring"],
    [5, 4, 3, 2, 1], "Warga berhak memilih kanal layanan. Ia tetap dilayani, dan pengenalan kanal daring memudahkannya lain kali.",
    ["Melayani sekaligus mengenalkan cara yang lebih mudah.", "Melayani dengan adil, tetapi tidak membantu warga ke depannya.", "Warga yang sudah datang tidak dilayani.", "Warga diperlakukan berbeda dari antrean biasa.", "Mempermalukan warga yang berhak dilayani."]),

  PEL("V401", "to4", 2, "Anda bertugas memeriksa kelengkapan berkas di loket. Pemohon berikutnya ternyata kerabat dekat Anda. Sikap Anda …",
    ["memeriksa sendiri berkasnya dengan prosedur yang sama seperti pemohon lain", "meminta rekan di loket lain memeriksa berkas itu dan menjelaskan alasannya", "memeriksa sendiri berkasnya dengan prosedur yang sama, lalu memberi tahu atasan bahwa ia kerabat Anda", "memeriksa berkasnya lebih cepat agar kerabat Anda tidak perlu menunggu lama", "meloloskan berkasnya walaupun masih ada kekurangan karena Anda mengenal baik keluarganya"],
    [3, 5, 4, 2, 1], "Memeriksa berkas kerabat sendiri menimbulkan benturan kepentingan. Menyerahkannya kepada rekan menjaga objektivitas dan kepercayaan warga lain.",
    ["Prosedurnya sama, tetapi benturan kepentingan tetap ada dan tidak diungkapkan.", "Menghindari benturan kepentingan dengan cara yang wajar.", "Terbuka kepada atasan, tetapi benturan kepentingan tetap terjadi.", "Memberi perlakuan istimewa kepada kerabat.", "Menyalahgunakan kewenangan demi kerabat."]),

  /* ---------- Sosial budaya ---------- */
  SOS("L51", "latihan", 2, "Di unit Anda, tugas lapangan yang berat hampir selalu diberikan kepada pegawai pendatang dari luar daerah. Sikap Anda …",
    ["menyampaikan kepada atasan bahwa pembagian itu terasa tidak adil", "mengusulkan pembagian tugas lapangan bergilir berdasarkan beban kerja, bukan asal daerah", "sesekali menawarkan diri menggantikan rekan pendatang itu", "mendukung pembagian itu karena pegawai pendatang dianggap lebih kuat dan lebih terbiasa bekerja di lapangan", "diam saja karena bukan Anda yang dirugikan"],
    [4, 5, 3, 1, 2], "Membagi tugas berdasarkan asal daerah adalah perlakuan tidak adil. Pembagian bergilir berdasarkan beban kerja menghapus prasangka itu.",
    ["Menyuarakan masalah, tetapi belum memberi jalan keluar.", "Adil dan memperbaiki sistemnya.", "Peduli, tetapi pembagian yang tidak adil tetap berjalan.", "Mendukung prasangka berdasarkan asal daerah.", "Membiarkan perlakuan tidak adil."]),

  SOS("L52", "latihan", 2, "Anda bertugas di desa yang penduduk asli dan warga transmigrannya jarang berbaur; kegiatan desa pun sering diadakan terpisah. Sikap Anda …",
    ["menghadiri kegiatan kedua kelompok secara bergantian", "mengikuti kegiatan kelompok yang paling dekat dengan tempat tinggal Anda", "membiarkannya karena masing-masing kelompok sudah nyaman dengan kegiatannya sendiri", "mengajak tokoh kedua kelompok berbincang tentang kegiatan desa", "menggagas kegiatan desa yang melibatkan kedua kelompok, misalnya gotong royong"],
    [3, 2, 1, 4, 5], "Kebersamaan tumbuh lewat kegiatan yang mempertemukan kelompok yang berbeda, bukan sekadar hadir di masing-masing kelompok.",
    ["Adil, tetapi kedua kelompok tetap terpisah.", "Ikut memperkuat sekat antarkelompok.", "Membiarkan jarak sosial yang berisiko menimbulkan prasangka.", "Langkah awal yang baik, tetapi belum ada kegiatan nyata.", "Mempertemukan kedua kelompok secara langsung."]),

  SOS("L53", "latihan", 2, "Seorang rekan menolak satu tim dengan pegawai dari suku tertentu karena pernah punya pengalaman buruk dengan orang dari suku itu. Sikap Anda …",
    ["meminta ketua tim memisahkan mereka agar tidak terjadi gesekan", "mengajaknya menilai orang dari kinerjanya, bukan sukunya, dan melapor ke ketua tim bila ia tetap menolak", "mengajaknya mengenal rekan itu lebih dulu sebelum menilai", "memaklumi sikapnya karena pengalaman buruk dengan seseorang memang sulit dilupakan dan wajar bila ia berhati-hati", "setuju dengannya karena Anda juga pernah mendengar cerita serupa"],
    [3, 5, 4, 2, 1], "Menilai seseorang dari sukunya adalah prasangka. Pengalaman buruk dengan satu orang tidak bisa diberlakukan kepada seluruh kelompok.",
    ["Menghindari gesekan, tetapi prasangkanya justru dibenarkan.", "Meluruskan prasangka dan memastikan kerja tim tetap adil.", "Baik, tetapi tidak ada tindak lanjut bila penolakan berlanjut.", "Membenarkan generalisasi terhadap satu suku.", "Ikut memperkuat stereotip."]),

  /* ---------- Anti-radikalisme ---------- */
  RAD("L51", "latihan", 3, "Anda melihat seorang rekan menyimpan senjata tajam rakitan di lokernya, dan belakangan ia sering berbicara tentang “perang suci” melawan pemerintah. Sikap Anda …",
    ["menegurnya langsung secara empat mata dan memintanya segera membawa pulang senjata rakitan itu dari kantor", "menjaga jarak darinya dan berharap tidak terjadi apa-apa", "membiarkannya karena belum ada kejadian apa pun", "memberi tahu petugas keamanan kantor tentang senjata itu", "melaporkan senjata dan ucapannya kepada atasan serta petugas keamanan kantor"],
    [3, 2, 1, 4, 5], "Senjata rakitan yang disertai ajakan kekerasan adalah tanda bahaya. Laporan kepada pihak yang berwenang di kantor memungkinkan penanganan yang aman, tanpa Anda menghadapinya sendirian.",
    ["Berisiko bagi Anda dan tidak menyentuh tanda bahaya pada ucapannya.", "Menghindar dari masalah yang bisa membahayakan orang lain.", "Mengabaikan tanda bahaya yang jelas.", "Tepat, tetapi ucapan tentang kekerasan juga perlu dilaporkan.", "Melaporkan secara lengkap lewat jalur resmi."]),

  /* ---------- Jejaring kerja ---------- */
  JEJ("L51", "latihan", 3, "Sebuah organisasi dari luar negeri yang belum Anda kenal menawarkan dana dan tenaga ahli untuk program dinas Anda. Sikap Anda …",
    ["langsung menerima agar kesempatan itu tidak diambil daerah lain", "menolak tawaran itu karena kerja sama dengan pihak asing dianggap selalu berisiko bagi kepentingan daerah", "menunda menanggapi sampai ada instruksi dari pimpinan", "menelusuri legalitas dan rekam jejak organisasi itu, lalu membahasnya dengan pimpinan", "meneruskan tawaran itu kepada pimpinan untuk diputuskan"],
    [2, 1, 3, 5, 4], "Kerja sama dengan pihak luar bisa bermanfaat, tetapi legalitas, rekam jejak, dan kepentingannya perlu ditelusuri dulu, serta mengikuti ketentuan kerja sama luar negeri.",
    ["Gegabah; legalitas dan kepentingan mitra belum diketahui.", "Menutup peluang tanpa menilai.", "Pasif, padahal penelusuran awal bisa dilakukan.", "Hati-hati dan tetap membuka peluang kerja sama.", "Melibatkan pimpinan, tetapi tanpa bahan pertimbangan."]),

  JEJ("L52", "latihan", 2, "Instansi mitra mengirim permintaan kerja sama resmi, tetapi format suratnya tidak sesuai ketentuan tata naskah di instansi Anda. Sikap Anda …",
    ["memproses isinya sambil memberi tahu format yang berlaku", "memberi tahu format yang benar dan meminta surat itu dikirim ulang", "meneruskannya kepada atasan tanpa catatan apa pun", "mendiamkan surat itu sampai pihak mitra sendiri menanyakan kelanjutannya atau mengirim surat baru", "mengembalikan surat itu tanpa penjelasan"],
    [5, 4, 3, 2, 1], "Perbedaan format bukan alasan menghambat kerja sama. Isinya diproses dan mitra diberi tahu ketentuan yang berlaku.",
    ["Lancar dan membangun pemahaman bersama.", "Tertib, tetapi memperlambat proses.", "Tidak membantu atasan maupun mitra.", "Menghambat kerja sama.", "Tidak sopan dan menghambat kerja sama."]),

  JEJ("L53", "latihan", 2, "Organisasi kemasyarakatan yang sering mengkritik instansi Anda meminta data program yang termasuk informasi terbuka untuk bahan kajian. Sikap Anda …",
    ["memberikan sebagian data saja, yaitu bagian yang dinilai paling aman bagi citra instansi", "memberikan data itu lewat jalur resmi layanan informasi karena memang terbuka", "menunda pemberian data dengan alasan data program itu sedang diperbarui oleh tim di kantor", "menolak karena organisasi itu sering mengkritik", "mengarahkan mereka mengajukan permohonan ke petugas layanan informasi"],
    [3, 5, 2, 1, 4], "Informasi yang terbuka untuk publik dilayani tanpa membedakan siapa pemintanya. Kritik yang berbasis data justru membantu perbaikan.",
    ["Memilah data demi citra bertentangan dengan keterbukaan informasi.", "Sesuai keterbukaan informasi dan tidak membeda-bedakan.", "Alasan yang tidak jujur.", "Membeda-bedakan pihak yang kritis.", "Jalurnya benar, tetapi terkesan melempar bila Anda bisa langsung membantu."])
  ]);

  SKD_BANK.arsipkan(["PRO-L24", "PRO-L35", "PRO-L16", "PRO-L20", "PRO-L25", "TIK-L13", "TIK-L12", "PEL-L17", "PEL-L11", "PEL-L24", "PEL-L12", "PEL-L04", "PEL-L03", "PEL-L25",
    "SOS-L18", "SOS-L26", "SOS-L15", "RAD-L18", "JEJ-L28", "JEJ-L24", "JEJ-L15", "PEL-T406"]);
})();
