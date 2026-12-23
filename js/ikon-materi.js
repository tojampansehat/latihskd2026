/* v1.20: gambar penjelas untuk materi analogi gambar model ikon. Bukan soal: tidak ada pilihan jawaban.
   Contoh beranotasi dibuat dari ruang seed khusus materi (7,6e9 ke atas), terpisah dari latihan (7e9 + n), tryout (7e9 + dasar paket),
   dan contoh soal materi (7,5e9). tests/cek-ikon-materi.js memastikan susunannya tidak sama dengan soal latihan, tryout, atau contoh lain. */
(function (root) {
  "use strict";
  var I = root.IKON, F = root.GEN_FIGURAL;
  if (!I || !F || !F._ikon) return;
  var G = F._ikon.GERAK, POS = ["kiri atas", "kanan atas", "kiri bawah", "kanan bawah"];
  var GERAK = [["putarKanan", "Putar 90° searah jarum jam"], ["putarKiri", "Putar 90° berlawanan arah jarum jam"], ["putar180", "Putar 180°"],
    ["cerminKK", "Cermin kiri–kanan"], ["cerminAB", "Cermin atas–bawah"], ["diag1", "Cermin diagonal kiri atas–kanan bawah"], ["diag2", "Cermin diagonal kanan atas–kiri bawah"]];
  var CONTOH_SEED = 7600000206;   // dipilih lewat tests/cek-ikon-materi.js: level Menengah, bukan aturan yang dipakai dua contoh soal materi
  function svg(w, h, body, label) { return '<svg class="mfig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>"; }
  var XY = [[0, 0], [1, 0], [0, 1], [1, 1]];

  // kotak 2×2 berisi angka posisi; isi[i] = angka di posisi i (1–4); angka 1 diberi latar supaya mudah diikuti
  function kisi(x, y, s, isi, garis) {
    var c = s / 2, g = '<g transform="translate(' + x + " " + y + ')"><rect x="0" y="0" width="' + s + '" height="' + s + '" rx="6" class="bingkai"/>';
    isi.forEach(function (n, i) {
      var cx = XY[i][0] * c, cy = XY[i][1] * c;
      if (n === 1) g += '<rect x="' + (cx + 4) + '" y="' + (cy + 4) + '" width="' + (c - 8) + '" height="' + (c - 8) + '" rx="4" class="satu"/>';
      g += '<text x="' + (cx + c / 2) + '" y="' + (cy + c / 2 + s * 0.09) + '" text-anchor="middle" font-size="' + Math.round(s * 0.26) + '" font-weight="700">' + n + "</text>";
    });
    g += '<path d="M' + c + " 0V" + s + "M0 " + c + "H" + s + '" class="sekat"/>';
    if (garis) g += '<path d="' + garis + '" class="cermin"/>';
    return g + "</g>";
  }
  function panah(x, y) { return '<path d="M' + x + " " + y + "h30m-8 -7l8 7l-8 7" + '" class="panah"/>'; }

  function posisi() {
    var g = '<rect x="0" y="0" width="200" height="200" rx="8" class="bingkai"/><path d="M100 0V200M0 100H200" class="sekat"/>';
    POS.forEach(function (p, i) {
      var cx = XY[i][0] * 100 + 50, cy = XY[i][1] * 100 + 50;
      g += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="34" font-weight="700">' + (i + 1) + '</text><text x="' + cx + '" y="' + (cy + 30) + '" text-anchor="middle" font-size="13">' + p + "</text>";
    });
    return svg(200, 200, g, "Empat posisi dalam satu kotak: 1 kiri atas, 2 kanan atas, 3 kiri bawah, 4 kanan bawah");
  }

  function kelompok() {
    var baris = [["buah", ["apel", "pisang", "anggur", "pir"]], ["kendaraan", ["mobil", "kapal", "pesawat", "bus"]]], g = "";
    baris.forEach(function (b, r) {
      var y = r * 74;
      g += '<text x="0" y="' + (y + 36) + '" font-size="13" font-weight="700">' + I.K[b[0]].nama + "</text>";
      b[1].forEach(function (n, i) {
        var x = 92 + i * 62, hitam = (i + r) % 2 === 0;
        g += I.svg(b[0], n, hitam, x, y, 48) + '<text x="' + (x + 24) + '" y="' + (y + 64) + '" text-anchor="middle" font-size="11">' + (hitam ? "hitam" : "putih") + "</text>";
      });
    });
    return svg(340, 140, g, "Contoh dua kelompok. Buah: apel hitam, pisang putih, anggur hitam, pir putih. Kendaraan: mobil putih, kapal hitam, pesawat putih, bus hitam.");
  }

  function gerak() {
    return '<div class="mgerak">' + GERAK.map(function (m) {
      var sesudah = G[m[0]].map(function (src) { return src + 1; }), s = 76, c = s / 2;
      var garis = { cerminKK: "M" + c + " -6V" + (s + 6), cerminAB: "M-6 " + c + "H" + (s + 6), diag1: "M-4 -4L" + (s + 4) + " " + (s + 4), diag2: "M" + (s + 4) + " -4L-4 " + (s + 4) }[m[0]];
      return "<figure>" + svg(196, 84, kisi(2, 4, s, [1, 2, 3, 4], garis) + panah(84, 42) + kisi(118, 4, s, sesudah), m[1] + ": sebelum 1 2 3 4, sesudah " + sesudah.join(" ")) + "<figcaption>" + m[1] + "</figcaption></figure>";
    }).join("") + "</div>";
  }

  var NAMA = { putarKanan: "putaran 90° searah jarum jam", putarKiri: "putaran 90° berlawanan arah jarum jam", putar180: "putaran 180°", cerminKK: "cermin kiri–kanan",
    cerminAB: "cermin atas–bawah", diag1: "cermin pada diagonal kiri atas–kanan bawah", diag2: "cermin pada diagonal kanan atas–kiri bawah" };
  function tujuan(m, j) { return G[m].indexOf(j); }   // isi posisi j pindah ke posisi ini
  // uraian perpindahan: mulai dari ikon yang unik di gambar pertama (satu-satunya dari kelompoknya, lalu satu-satunya dari warnanya)
  function uraian(it) {
    var c = it.cek, T = c.T, A = c.A, kel = function (x) { return I.K[c.kel[x.k ^ T.k]].nama; }, w = function (x) { return (x.w ^ (T.w === "balik" ? 1 : 0)) ? "hitam" : "putih"; };
    var uk = [0, 1, 2, 3].filter(function (i) { return A.filter(function (x) { return x.k === A[i].k; }).length === 1; })[0];
    var uw = [0, 1, 2, 3].filter(function (i) { return i !== uk && A.filter(function (x) { return x.w === A[i].w; }).length === 1; })[0];
    var t = [];
    if (uk != null) t.push("Ikon " + I.K[c.kel[A[uk].k]].nama + " hanya ada satu di gambar pertama, di " + POS[uk] + ". Di gambar kedua kelompok itu ada di " + POS[tujuan(T.m, uk)] + ".");
    if (uw != null) t.push("Ikon " + (A[uw].w ? "hitam" : "putih") + " juga hanya satu, yaitu " + I.K[c.kel[A[uw].k]].nama + " di " + POS[uw] + ". Di gambar kedua posisi " + POS[tujuan(T.m, uw)] + " berisi " + kel(A[uw]) + " " + w(A[uw]) + ".");
    if (!t.length) t.push([0, 1].map(function (j) { return "Isi " + POS[j] + " pindah ke " + POS[tujuan(T.m, j)]; }).join(", ") + ".");
    return t.join(" ") + " Jadi posisinya " + NAMA[T.m] + (T.w === "balik" ? ", dan warnanya dibalik: hitam menjadi putih, putih menjadi hitam." : ", dan setiap ikon membawa warnanya.") +
      (T.k ? " Kelompoknya juga ditukar." : "") + " Cek ulang dengan dua posisi lainnya sebelum menerapkannya.";
  }
  function contohItem() { return F.analogi_gambar.make(CONTOH_SEED); }
  function contoh() {
    var it = contohItem(); if (!it || !it.cek) return "";
    var c = it.cek, K = function (P) { return P.map(function (x) { return I.K[c.kel[x.k]].nama + " " + (x.w ? "hitam" : "putih"); }); };
    var a = K(c.A), b = K(c.B), cc = K(c.C), d = K(c.opsi[it.kunci]);
    var tabel = '<div class="scroll"><table class="mtab k3"><thead><tr><th>Posisi</th><th>Gambar pertama</th><th>Gambar kedua</th></tr></thead><tbody>' +
      POS.map(function (p, i) { return "<tr><td><b>" + (i + 1) + " " + p + '</b></td><td data-k="Gambar pertama">' + a[i] + '</td><td data-k="Gambar kedua">' + b[i] + "</td></tr>"; }).join("") + "</tbody></table></div>";
    var tabel2 = '<div class="scroll"><table class="mtab k3"><thead><tr><th>Posisi</th><th>Gambar ketiga</th><th>Hasil</th></tr></thead><tbody>' +
      POS.map(function (p, i) { return "<tr><td><b>" + (i + 1) + " " + p + '</b></td><td data-k="Gambar ketiga">' + cc[i] + '</td><td data-k="Hasil">' + d[i] + "</td></tr>"; }).join("") + "</tbody></table></div>";
    return '<div class="mcontoh-ikon"><div class="figbox">' + it.svg + "</div>" +
      '<p class="mjudul">1. Catat kelompok dan warna di keempat posisi</p>' + tabel +
      "<p>" + uraian(it) + "</p>" +
      '<p class="mjudul">2. Terapkan perubahan yang sama pada gambar ketiga</p>' + tabel2 +
      '<p class="mjudul">Hasilnya</p><div class="figbox kecil">' + it.opsiSvg[it.kunci] + "</div>" +
      '<p class="small muted">Bendanya boleh apa saja. Yang harus sama hanya kelompok dan warna di keempat posisi.</p></div>';
  }
  // v1.20: soal latihan yang susunan kelompok-warnanya sama dengan contoh di materi (bendanya boleh beda) tidak dipakai di latihan,
  // supaya contoh materi tidak muncul lagi sebagai soal. Dipakai app.js (pickLatihan) dan tests/cek-gambar-materi.js.
  var SIDIK = null;
  function sidik(it) {
    var X = F._ikon, c = it.cek;
    return ["p:" + [X.kp(c.A), X.kp(c.B), X.kp(c.C)].join("|"), "a:" + [c.kel.slice().sort().join("-"), c.T.m, c.T.w, c.T.k, X.kp(c.C)].join("|")];
  }
  function contohSemua() {
    var mc = root.MATERI_CONTOH && root.MATERI_CONTOH.analogi_gambar || [];
    return mc.filter(function (c) { return c.gen >= 7e9; }).map(function (c) { return F.analogi_gambar.make(c.gen); }).concat([contohItem()]).filter(Boolean);
  }
  function mirip(it) {
    if (!it || !it.ikon || !it.cek || !it.cek.T) return false;
    if (!SIDIK) { SIDIK = {}; contohSemua().forEach(function (m) { SIDIK["id:" + m.id] = 1; sidik(m).forEach(function (k) { SIDIK[k] = 1; }); }); }
    return !!SIDIK["id:" + it.id] || sidik(it).some(function (k) { return SIDIK[k]; });
  }
  var BUAT = { "ikon-posisi": posisi, "ikon-kelompok": kelompok, "ikon-gerak": gerak, "ikon-contoh": contoh };
  root.IKON_MATERI = { buat: function (nama) { return BUAT[nama] ? BUAT[nama]() : ""; }, CONTOH_SEED: CONTOH_SEED, contohItem: contohItem, mirip: mirip, contohSemua: contohSemua };
})(typeof window !== "undefined" ? window : globalThis);
