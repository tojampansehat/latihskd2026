/* Ketentuan resmi SKD CPNS 2026.
   Semua angka di file ini berasal dari dokumen yang dicantumkan di SUMBER.
   Kalau ada aturan baru, cukup ubah file ini. */
window.KETENTUAN = {
  diperbarui: "7 Desember 2026",

  skd: {
    soal: { TWK: 30, TIU: 35, TKP: 45, total: 110 },
    menit: 100,
    menitTunanetra: 130,
    mulai: "2027-02-02",
    maks: { TWK: 150, TIU: 175, TKP: 225, total: 550 },
    penilaian: [
      "TWK dan TIU: jawaban benar bernilai 5, salah atau tidak dijawab bernilai 0.",
      "TKP: setiap pilihan jawaban bernilai 1 sampai 5, tidak dijawab bernilai 0.",
      "Tidak ada pengurangan nilai untuk jawaban salah, jadi jangan ada soal yang dikosongkan."
    ]
  },

  // Nilai ambang batas (passing grade) per jenis kebutuhan
  pg: {
    umum:        { label: "Umum", perTes: { TWK: 65, TIU: 80, TKP: 166 } },
    cumlaude:    { label: "Lulusan terbaik (cum laude)", total: 311, tiuMin: 85 },
    diaspora:    { label: "Diaspora", total: 311, tiuMin: 85 },
    disabilitas: { label: "Penyandang disabilitas", total: 286, tiuMin: 60 },
    papua:       { label: "Putra/Putri Papua", total: 286, tiuMin: 60 },
    olahraga:    { label: "Olahragawan berprestasi", khusus: "Ambang batasnya nilai terendah di antara pelamar olahragawan berprestasi, jadi tidak ada angka tetap." }
  },

  subMateri: {
    TWK: [
      { id: "nasionalisme", nama: "Nasionalisme", ket: "Memahami, menghayati, dan mewujudkan nilai-nilai nasionalisme." },
      { id: "integritas", nama: "Integritas", ket: "Memahami dan menerapkan nilai integritas: jujur, bertanggung jawab, konsisten." },
      { id: "bela_negara", nama: "Bela negara", ket: "Memahami dan mewujudkan nilai-nilai dasar bela negara." },
      { id: "empat_konsensus", nama: "Empat konsensus kebangsaan", ket: "Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika." },
      { id: "bahasa_indonesia", nama: "Bahasa Indonesia", ket: "Pengetahuan kebahasaan dan kemampuan memakai bahasa Indonesia." }
    ],
    TIU: [
      { id: "silogisme", nama: "Silogisme", kelompok: "Verbal", ket: "Bernalar deduktif dari premis-premis untuk menarik kesimpulan yang pasti." },
      { id: "penalaran_induktif", nama: "Penalaran induktif", kelompok: "Verbal", baru: true, ket: "Mengenali pola hubungan, tren, atau prinsip umum dari beberapa informasi terpisah." },
      { id: "analitis", nama: "Analitis", kelompok: "Verbal", ket: "Mengurai informasi kompleks dan memetakan hubungan antarvariabel." },
      { id: "berhitung", nama: "Berhitung", kelompok: "Numerik", ket: "Kemampuan hitung sederhana." },
      { id: "deret_angka", nama: "Deret angka", kelompok: "Numerik", ket: "Melihat pola hubungan angka." },
      { id: "perbandingan_kuantitatif", nama: "Perbandingan kuantitatif", kelompok: "Numerik", ket: "Menarik kesimpulan dari dua atau tiga data kuantitatif.", format: "Soal dengan tiga data (P, Q, R), termasuk kemungkinan nilainya sama, diberi label Format 2026." },
      { id: "soal_cerita", nama: "Soal cerita", kelompok: "Numerik", ket: "Analisis kuantitatif dari informasi dalam cerita." },
      { id: "serial", nama: "Serial", kelompok: "Figural", ket: "Melihat pola hubungan dalam bentuk gambar." },
      { id: "analogi_gambar", nama: "Analogi gambar", kelompok: "Figural", ket: "Bernalar lewat perbandingan dua gambar yang memiliki hubungan." },
      { id: "penalaran_matriks", nama: "Penalaran matriks", kelompok: "Figural", baru: true, ket: "Memahami pola dari berbagai sudut pandang dalam susunan matriks gambar." }
    ],
    TKP: [
      { id: "pelayanan_publik", nama: "Pelayanan publik", ket: "Memberi pelayanan terbaik kepada publik." },
      { id: "jejaring_kerja", nama: "Jejaring kerja", ket: "Membangun dan memelihara kolaborasi internal dan eksternal." },
      { id: "sosial_budaya", nama: "Sosial budaya", ket: "Membangun hubungan sosial yang positif dengan orang berlatar berbeda." },
      { id: "adaptasi_tik", nama: "Adaptasi terhadap perkembangan TIK", ket: "Menyesuaikan diri dengan perkembangan teknologi dan memakainya secara etis." },
      { id: "profesionalisme", nama: "Profesionalisme", ket: "Menampilkan keahlian, akuntabilitas, dan integritas dalam bekerja." },
      { id: "anti_radikalisme", nama: "Anti radikalisme", ket: "Berpikir dan bertindak bijak, menolak kekerasan dan pemaksaan keyakinan." }
    ]
  },

  perubahan: "Dibanding kisi-kisi 2024, penalaran induktif (TIU verbal) dan penalaran matriks (TIU figural) adalah materi baru. Analogi kata dan ketidaksamaan gambar tidak lagi tercantum.",

  // Komposisi soal per sub-materi dalam paket tryout aplikasi ini.
  // ASUMSI KAMI: aturan resmi hanya menetapkan jumlah per tes (30/35/45), bukan per sub-materi.
  komposisiTO: {
    nasionalisme: 6, integritas: 6, bela_negara: 6, empat_konsensus: 6, bahasa_indonesia: 6,
    silogisme: 4, penalaran_induktif: 4, analitis: 4,
    berhitung: 3, deret_angka: 4, perbandingan_kuantitatif: 3, soal_cerita: 4,
    serial: 3, analogi_gambar: 3, penalaran_matriks: 3,
    pelayanan_publik: 8, jejaring_kerja: 7, sosial_budaya: 8, adaptasi_tik: 7, profesionalisme: 8, anti_radikalisme: 7
  },

  skb: {
    menit: 90, menitTunanetra: 120,
    soal: "80 soal untuk jabatan yang materinya didominasi hitungan, 100 soal untuk jabatan lain.",
    penilaian: "Jawaban benar bernilai 5, salah atau tidak dijawab bernilai 0.",
    peserta: "Yang ikut SKB paling banyak 3 kali jumlah kebutuhan jabatan, diambil dari peringkat SKD tertinggi yang memenuhi ambang batas.",
    tambahan: "Di instansi pusat, SKB tambahan berbobot paling tinggi 50% dari nilai SKB; kalau ada wawancara, paling tinggi 10%."
  },

  integrasi: {
    SKD: 40, SKB: 60,
    rumus: "Nilai akhir = (total SKD ÷ 5,5) × 40% + nilai SKB × 60%",
    catatanRumus: "Bobot 40/60 ditetapkan Pasal 40 ayat (3) PermenPANRB 18/2026. Cara mengubah SKD ke skala 100 (dibagi 5,5) mengikuti rumus pada pengumuman resmi hasil CPNS 2024."
  },

  jadwal: [
    ["Pendaftaran", "27 Nov – 21 Des 2026"],
    ["Pengumuman hasil administrasi", "5 – 8 Jan 2027"],
    ["Pengumuman jadwal SKD", "27 Jan – 1 Feb 2027"],
    ["Pelaksanaan SKD", "2 – 21 Feb 2027"],
    ["Pengumuman hasil SKD", "1 – 7 Mar 2027"],
    ["Pelaksanaan SKB CAT", "30 Mar – 6 Apr 2027"],
    ["SKB tambahan", "3 – 12 Apr 2027"],
    ["Pengumuman hasil akhir", "15 – 20 Apr 2027"]
  ],

  sumber: [
    { nama: "KepmenPANRB No. 674 Tahun 2026 (mekanisme seleksi dan nilai ambang batas SKD)", url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf" },
    { nama: "PermenPANRB No. 18 Tahun 2026 (pengadaan pegawai ASN)", url: "https://data-jdih.menpan.go.id/dokumen/2026permenpanrb018.pdf" },
    { nama: "Jadwal seleksi di portal SSCASN BKN", url: "https://sscasn.bkn.go.id" },
    { nama: "Hasil akhir CPNS Kemendikbudristek TA 2024 (sumber data acuan)", url: "https://casn.kemendikdasmen.go.id/cpns/cpns2024" }
  ]
};
