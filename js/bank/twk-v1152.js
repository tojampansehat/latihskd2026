/* TWK latihan, revisi v1.15.2. Ditulis sendiri untuk aplikasi ini.
   Empat soal latihan diganti karena skenario atau jawabannya hampir sama dengan soal tryout:
   EMP-L04 (jadwal piket hari raya → sila pertama, mirip EMP-T404), EMP-L08 (menerima hasil rapat warga → sila keempat, mirip EMP-T502),
   BEL-L24 (relawan bencana → rela berkorban, mirip BEL-R206), BEL-L28 (ronda → rakyat sebagai kekuatan pendukung, sama dengan kunci BEL-T201).
   Posisi kunci sama dengan soal yang digantikan. */
(function () {
  function Q(sub, awalan) {
    return function (id, pool, level, stem, opsi, kunci, bahas, salah) { return { id: awalan + "-" + id, tes: "TWK", sub: sub, pool: pool, level: level, stem: stem, opsi: opsi, kunci: kunci, bahas: bahas, salah: salah }; };
  }
  var EMP = Q("empat_konsensus", "EMP"), BEL = Q("bela_negara", "BEL"), SILA = ["pertama", "kedua", "ketiga", "keempat", "kelima"];
  SKD_BANK.add([
  EMP("L36", "latihan", 2, "Sebuah sekolah menyediakan guru agama sesuai agama yang dianut setiap siswa, sehingga semua siswa mendapat pelajaran agamanya masing-masing. Kebijakan ini paling sejalan dengan sila …",
    SILA.slice(), 0,
    "Menjamin setiap siswa belajar agama yang dianutnya mencerminkan sila pertama, Ketuhanan Yang Maha Esa, yang memuat penghormatan atas kebebasan beragama. Hal ini juga sejalan dengan UU No. 20 Tahun 2003 tentang Sistem Pendidikan Nasional, yang memberi peserta didik hak mendapat pendidikan agama sesuai agama yang dianutnya.",
    ["", "Sila kedua menekankan kemanusiaan yang adil dan beradab; inti kebijakan ini adalah hak atas pendidikan agama.", "Sila ketiga menekankan persatuan.", "Sila keempat menekankan musyawarah dan perwakilan.", "Sila kelima menekankan keadilan sosial; inti kebijakan ini adalah kebebasan beragama."]),

  EMP("L37", "latihan", 2, "Sebelum menetapkan pembagian tugas proyek, seorang kepala seksi mengajak seluruh anggota timnya bermusyawarah dan tidak memaksakan usulannya sendiri. Sikap ini terutama mencerminkan sila …",
    SILA.slice(), 3,
    "Mengambil keputusan bersama melalui musyawarah dan tidak memaksakan kehendak mencerminkan sila keempat, kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.",
    ["Sila pertama berkaitan dengan ketuhanan dan kehidupan beragama.", "Sila kedua berkaitan dengan kemanusiaan.", "Sila ketiga berkaitan dengan persatuan; kaitannya ada, tetapi inti sikap ini adalah musyawarah.", "", "Sila kelima berkaitan dengan keadilan sosial."]),

  BEL("L36", "latihan", 2, "Seorang pegawai menolak ajakan bergabung dengan organisasi yang ingin menggantikan dasar falsafah bangsa dengan paham lain, walaupun organisasi itu menjanjikan banyak kemudahan. Nilai dasar bela negara yang paling menonjol dalam sikap ini adalah …",
    ["rela berkorban untuk bangsa dan negara", "sadar berbangsa dan bernegara melalui ketaatan hukum", "cinta tanah air", "setia pada Pancasila sebagai ideologi negara", "kemampuan awal bela negara"], 3,
    "UU No. 23 Tahun 2019 menyebut lima nilai dasar bela negara: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila sebagai ideologi negara, rela berkorban untuk bangsa dan negara, serta kemampuan awal bela negara. Menolak upaya mengganti dasar negara paling mencerminkan kesetiaan pada Pancasila.",
    ["Kasus ini tidak menyangkut pengorbanan kepentingan pribadi.", "Kasus ini bukan soal menaati hukum, melainkan menolak penggantian dasar negara.", "Cinta tanah air lebih luas; inti kasus ini adalah kesetiaan pada ideologi negara.", "", "Kemampuan awal bela negara berkaitan dengan kesiapan fisik dan mental."]),

  BEL("L37", "latihan", 2, "Kelompok nelayan di sebuah desa pesisir rutin melaporkan kapal asing yang menangkap ikan secara ilegal kepada petugas pengawas perikanan. Kegiatan ini paling tepat dipandang sebagai …",
    ["tugas TNI Angkatan Laut yang diambil alih oleh nelayan setempat", "partisipasi warga membantu aparat menjaga sumber daya laut Indonesia", "bentuk main hakim sendiri para nelayan terhadap kapal asing", "upaya nelayan melindungi wilayah tangkap dan hasil tangkapannya sendiri", "ancaman nonmiliter terhadap keamanan laut"], 1,
    "Nelayan yang melaporkan pencurian ikan membantu aparat menjaga sumber daya laut Indonesia. Penindakan tetap menjadi tugas petugas yang berwenang.",
    ["Tugas aparat tidak diambil alih; nelayan hanya memberi informasi kepada petugas.", "", "Nelayan hanya melapor; penindakan tetap dilakukan petugas.", "Laporan itu menjaga sumber daya laut negara, bukan hanya kepentingan nelayan sendiri.", "Yang menjadi ancaman adalah pencurian ikannya, bukan laporan nelayan."])
  ]);
  SKD_BANK.arsipkan(["EMP-L04", "EMP-L08", "BEL-L24", "BEL-L28"]);
})();
