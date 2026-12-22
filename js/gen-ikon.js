/* Soal analogi gambar model ikon (ruang seed 7e9, sejak v1.19).
   Setiap kotak berisi empat ikon benda dari dua kelompok (misalnya buah dan kendaraan). Bendanya berganti di setiap
   kotak; yang berubah menurut aturan hanyalah letak kelompok, warna (hitam/putih), dan pada level Sulit kelompoknya.
   Level: 1 = posisi saja (warna ikut ikonnya), 2 = posisi dan warna (warna dibalik),
   3 = posisi, warna, dan kelompok ditukar.
   Pemeriksa jawaban tunggal: semua tafsiran dalam daftar yang lebih luas yang cocok dengan gambar pertama → kedua harus
   menghasilkan jawaban yang sama: ikon membawa kelompok dan warnanya dengan 12 susunan ulang (8 putar/cermin dan 4 geser satu
   langkah menurut urutan baca), atau kelompok dan warna dipindah sendiri-sendiri. Rinciannya di fungsi ramal. Soal yang punya dua jawaban yang bisa dibela dibuang. */
(function (root) {
  "use strict";
  var F = root.GEN_FIGURAL, I = root.IKON; if (!F || !I) return;
  function rng(seed) { var s = Math.abs(Math.floor(seed)) % 2147483647; if (s === 0) s = 31337; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var POS = ["kiri atas", "kanan atas", "kiri bawah", "kanan bawah"];          // urutan sel: baris demi baris
  // isi baru[i] = lama[GERAK[m][i]]
  var GERAK = { putarKanan: [2, 0, 3, 1], putarKiri: [1, 3, 0, 2], putar180: [3, 2, 1, 0], cerminKK: [1, 0, 3, 2], cerminAB: [2, 3, 0, 1], diag1: [0, 2, 1, 3], diag2: [3, 1, 2, 0], tetap: [0, 1, 2, 3] };
  var NAMA_GERAK = { putarKanan: "diputar 90° searah jarum jam", putarKiri: "diputar 90° berlawanan arah jarum jam", putar180: "diputar 180°",
    cerminKK: "dicerminkan kiri–kanan", cerminAB: "dicerminkan atas–bawah", diag1: "dicerminkan pada garis diagonal kiri atas–kanan bawah",
    diag2: "dicerminkan pada garis diagonal kanan atas–kiri bawah", tetap: "tidak berpindah" };
  var GERAK_SOAL = ["putarKanan", "putarKiri", "putar180", "cerminKK", "cerminAB", "diag1", "diag2"];
  // aturan warna untuk pemeriksa: pola warna boleh dipindah dengan perpindahan apa pun (lapis terpisah dari kelompok), boleh dibalik;
  // atau warna ditentukan oleh kelompok, atau semua hitam/putih. Aturan generator: ikut = warna ikut ikon, balik, diam = warna tetap di tempat.
  function terap(P, h) {
    var m2 = h.m2 || (h.w === "diam" || h.w === "diamBalik" ? "tetap" : h.m), wi = h.wi != null ? h.wi : h.w === "balik" || h.w === "diamBalik" ? 1 : 0;
    return GERAK[h.m].map(function (src, i) {
      var k = P[src].k ^ h.k, w;
      if (h.w === "k0h") w = k === 0 ? 1 : 0; else if (h.w === "k1h") w = k === 1 ? 1 : 0; else if (h.w === "semuaH") w = 1; else if (h.w === "semuaP") w = 0;
      else w = P[GERAK[m2][i]].w ^ wi;
      return { k: k, w: w };
    });
  }
  function kp(P) { return P.map(function (c) { return "" + c.k + c.w; }).join(""); }
  // tafsiran untuk pemeriksa jawaban tunggal.
  // (1) Gabungan: setiap ikon membawa kelompok dan warnanya. Susunan ulang yang dicoba: 8 putar/cermin, ditambah geser satu
  //     langkah menurut urutan baca baris (kiri atas → kanan atas → kiri bawah → kanan bawah) atau urutan baca kolom, maju
  //     atau mundur; kelompok boleh ditukar dan warna boleh dibalik.
  // (2) Berlapis: pola kelompok dan pola warna dipindah sendiri-sendiri dengan salah satu
  //     dari 8 putar/cermin (termasuk tidak berpindah); atau pola kelompok digeser menurut urutan baca sementara warna tetap
  //     di tempat. Kelompok boleh ditukar, warna boleh dibalik, atau warna mengikuti kelompok, atau semua hitam/putih.
  var D4 = Object.keys(GERAK).map(function (m) { return GERAK[m]; });
  var P12 = D4.concat([[3, 0, 1, 2], [1, 2, 3, 0], [3, 2, 0, 1], [2, 3, 1, 0]]);   // isi baru[i] = lama[susunan[i]]
  function ramal(A, B, C) {
    var out = {}, b = kp(B);
    P12.forEach(function (m) { [0, 1].forEach(function (x) { [0, 1].forEach(function (y) {
      var ap = function (P) { return m.map(function (src) { return { k: P[src].k ^ x, w: P[src].w ^ y }; }); };
      if (kp(ap(A)) === b) out[kp(ap(C))] = 1;
    }); }); });
    function lapis(a, daftar) { var o = []; daftar.forEach(function (m) { [0, 1].forEach(function (x) { if (m.every(function (src, i) { return (A[src][a] ^ x) === B[i][a]; })) o.push(m.map(function (src) { return C[src][a] ^ x; })); }); }); return o; }
    var hasilK = lapis("k", D4), hasilW = lapis("w", D4);
    // kelompok digeser menurut urutan baca sementara warna tetap di tempat (boleh dibalik)
    var kGeser = lapis("k", P12.slice(8)), wDiam = lapis("w", [GERAK.tetap]);
    kGeser.forEach(function (K) { wDiam.forEach(function (W) { out[K.map(function (k, i) { return "" + k + W[i]; }).join("")] = 1; }); });
    var kw = [function (k) { return k === 0 ? 1 : 0; }, function (k) { return k === 1 ? 1 : 0; }, function () { return 1; }, function () { return 0; }];
    kw.forEach(function (f) { if (B.every(function (c) { return f(c.k) === c.w; })) hasilK.forEach(function (K) { hasilW.push(K.map(f)); }); });
    hasilK.forEach(function (K) { hasilW.forEach(function (W) { out[K.map(function (k, i) { return "" + k + W[i]; }).join("")] = 1; }); });
    return Object.keys(out);
  }


  /* ---------- gambar ---------- */
  var XY = [[9, 9], [53, 9], [9, 53], [53, 53]];
  function kotak(P, ik, kel, x, y, s) {
    var g = '<g transform="translate(' + x + " " + y + ") scale(" + (s / 100) + ')"><rect x="2" y="2" width="96" height="96" rx="6" fill="none" stroke="currentColor" stroke-width="2.5"/>';
    P.forEach(function (c, i) { g += I.svg(kel[c.k], ik[i], c.w === 1, XY[i][0], XY[i][1], 38); });
    return g + "</g>";
  }
  function panah(x, y) { return '<path d="M' + (x + 6) + " " + y + " L" + (x + 40) + " " + y + " M" + (x + 32) + " " + (y - 8) + " L" + (x + 41) + " " + y + " L" + (x + 32) + " " + (y + 8) + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; }
  function tanya(x, y) { return '<g transform="translate(' + x + " " + y + ')"><rect x="2" y="2" width="96" height="96" rx="6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 6"/><text x="50" y="66" text-anchor="middle" font-size="46" font-weight="700" fill="currentColor">?</text></g>'; }
  function wrap(w, h, body, label) { return '<svg class="fig ikon" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>"; }
  function sel(c, kel) { return I.K[kel[c.k]].nama + " " + (c.w ? "hitam" : "putih"); }
  function desc(P, kel) { return P.map(function (c, i) { return POS[i] + ": " + sel(c, kel); }).join("; "); }
  function descIkon(P, ik, kel) { return P.map(function (c, i) { return POS[i] + " " + I.NAMA[ik[i]] + " " + (c.w ? "hitam" : "putih"); }).join(", "); }

  /* ---------- alasan pengecoh ---------- */
  var KEBALIKAN = { putarKanan: "putarKiri", putarKiri: "putarKanan" };
  function alasanGerak(mm, T, kel) {
    if (mm === "tetap") return T.w === "ikut" && !T.k ? "Posisinya belum dipindah: ini pola gambar ketiga tanpa perubahan." : "Posisi belum dipindah: hanya aturan " + (T.k && T.w !== "ikut" ? "warna dan kelompoknya" : T.k ? "kelompoknya" : "warnanya") + " yang dijalankan.";
    if (KEBALIKAN[T.m] === mm) return "Arah putarnya terbalik: dari gambar pertama ke kedua, posisi " + NAMA_GERAK[T.m] + ", bukan " + NAMA_GERAK[mm].replace("diputar ", "") + ".";
    return "Perpindahannya keliru: posisi seharusnya " + NAMA_GERAK[T.m] + ", bukan " + NAMA_GERAK[mm] + ".";
  }
  function alasanWarna(ww, T) {
    if (T.w === "balik" && ww === "ikut") return "Warnanya belum dibalik: dari gambar pertama ke kedua, ikon yang hitam menjadi putih dan yang putih menjadi hitam.";
    if (T.w === "balik" && ww === "diam") return "Warnanya keliru: warna dibalik setelah ikon berpindah, bukan ditinggal di posisi lama.";
    if (T.w === "diam" && ww === "ikut") return "Warna ikut dipindah bersama ikonnya, padahal dari gambar pertama ke kedua letak hitam dan putih tidak berubah; yang berpindah hanya kelompoknya.";
    if (T.w === "diam" && ww === "balik") return "Warnanya malah dibalik, padahal dari gambar pertama ke kedua letak hitam dan putih tidak berubah.";
    if (T.w === "ikut" && ww === "balik") return "Warnanya malah dibalik, padahal setiap ikon membawa warnanya saat berpindah.";
    return "Warna ditinggal di posisi lama, padahal setiap ikon membawa warnanya saat berpindah.";
  }
  function alasanKelompok(T, kel) {
    return T.k ? "Kelompoknya belum ditukar: dari gambar pertama ke kedua, setiap " + I.K[kel[0]].nama + " diganti " + I.K[kel[1]].nama + " dan sebaliknya."
      : "Kelompoknya malah ditukar, padahal dari gambar pertama ke kedua kelompok setiap posisi tetap.";
  }
  function contoh(P, D, kel) {
    for (var i = 0; i < 4; i++) if (P[i].k !== D[i].k || P[i].w !== D[i].w) return " Misalnya, " + POS[i] + " seharusnya " + sel(D[i], kel) + ", bukan " + sel(P[i], kel) + ".";
    return "";
  }

  /* ---------- pembuat soal ---------- */
  function polaAcak(r) {
    var n1 = r() < 0.65 ? 2 : pick(r, [1, 3]);
    var ks = shuffle([0, 1, 2, 3].map(function (i) { return i < n1 ? 1 : 0; }), r), ws;
    do { ws = [0, 1, 2, 3].map(function () { return r() < 0.5 ? 1 : 0; }); } while (ws.every(function (x) { return x === ws[0]; }));
    return ks.map(function (k, i) { return { k: k, w: ws[i] }; });
  }
  function hitung(P, k) { return P.filter(function (c) { return c.k === k; }).length; }
  function makeIkon(r) {
    var level = ri(r, 1, 3), pair = pick(r, I.PASANGAN), kel = r() < 0.5 ? [pair[0], pair[1]] : [pair[1], pair[0]];
    var T = { m: pick(r, GERAK_SOAL), k: level === 3 ? 1 : 0, w: level === 1 ? "ikut" : level === 2 ? "balik" : pick(r, ["ikut", "balik"]) };   // v1.19: aturan "warna tetap di tempat" tidak dipakai karena hampir selalu bisa ditafsirkan dua cara
    for (var ulang = 0; ulang < 400; ulang++) { var hasil = susun(r, level, kel, T); if (hasil) return hasil; }
    return null;
  }
  function susun(r, level, kel, T) {
    var A = polaAcak(r), B = terap(A, T), C = polaAcak(r), D = terap(C, T);
    var kA = kp(A), kB = kp(B), kC = kp(C), kD = kp(D);
    if (kA === kB || kC === kA || kC === kB || kD === kC || kD === kB || kD === kA) return null;
    if (B.every(function (c) { return c.w === B[0].w; }) || D.every(function (c) { return c.w === D[0].w; })) return null;
    var lap = function (P, a, x) { return P.map(function (c) { return c[a] ^ x; }).join(""); };
    if ([0, 1].some(function (x) { return lap(C, "k", 0) === lap(A, "k", x) || lap(C, "w", 0) === lap(A, "w", x); })) return null;   // jalan pintas: salin lapis gambar kedua
    var pr = ramal(A, B, C);
    if (pr.length !== 1 || pr[0] !== kD) return null;
    // perpindahan lain yang juga cocok dengan gambar pertama → kedua (hasilnya pada gambar ketiga sama; dijamin pemeriksa)
    var setara = GERAK_SOAL.filter(function (mm) { return mm !== T.m && kp(terap(A, { m: mm, k: T.k, w: T.w })) === kB; });
    function sah(mm) { return setara.indexOf(mm) >= 0; }
    // pengecoh dari kesalahan yang wajar
    var cand = [], dipakai = {}; dipakai[kD] = 1;
    dipakai[kC] = 1;   // pilihan yang sama persis dengan gambar ketiga terlalu mudah dibuang
    function tambah(P, alasan, bobot) { var k = kp(P); if (dipakai[k]) return; dipakai[k] = 1; cand.push({ P: P, k: k, alasan: alasan, bobot: bobot }); }
    if (KEBALIKAN[T.m] && !sah(KEBALIKAN[T.m])) tambah(terap(C, { m: KEBALIKAN[T.m], k: T.k, w: T.w }), alasanGerak(KEBALIKAN[T.m], T, kel), 5);
    if (T.w !== "ikut") tambah(terap(C, { m: T.m, k: T.k, w: "ikut" }), alasanWarna("ikut", T), 5);
    if (T.w === "ikut") tambah(terap(C, { m: T.m, k: T.k, w: "balik" }), alasanWarna("balik", T), 3);
    if (T.k) tambah(terap(C, { m: T.m, k: 0, w: T.w }), alasanKelompok(T, kel), 5);
    tambah(terap(C, { m: "tetap", k: T.k, w: T.w }), alasanGerak("tetap", T, kel), 3);
    ["ikut", "balik", "diam"].forEach(function (ww) { if (ww !== T.w) tambah(terap(C, { m: T.m, k: T.k, w: ww }), alasanWarna(ww, T), 3); });
    GERAK_SOAL.forEach(function (mm) { if (mm !== T.m && !sah(mm)) tambah(terap(C, { m: mm, k: T.k, w: T.w }), alasanGerak(mm, T, kel), 2); });
    tambah(B, "Ini salinan pola gambar kedua, bukan hasil perubahan dari gambar ketiga.", 0.5);
    // kembaran warna dari pengecoh perpindahan (posisi keliru dan warna juga keliru), supaya pasangan "sama kecuali warna" tidak hanya menunjuk kunci
    var wLain = T.w === "ikut" ? "balik" : "ikut";
    if (KEBALIKAN[T.m]) tambah(terap(C, { m: KEBALIKAN[T.m], k: T.k, w: wLain }), sah(KEBALIKAN[T.m]) ? alasanWarna(wLain, T) : alasanGerak(KEBALIKAN[T.m], T, kel) + " Aturan warnanya juga keliru.", 2);
    GERAK_SOAL.forEach(function (mm) { if (mm !== T.m) tambah(terap(C, { m: mm, k: T.k, w: wLain }), sah(mm) ? alasanWarna(wLain, T) : alasanGerak(mm, T, kel) + " Aturan warnanya juga keliru.", 1); });
    if (T.k) GERAK_SOAL.forEach(function (mm) { if (mm !== T.m) tambah(terap(C, { m: mm, k: 0, w: T.w }), sah(mm) ? alasanKelompok(T, kel) : alasanGerak(mm, T, kel) + " Kelompoknya juga belum ditukar.", 1); });
    if (!T.k) tambah(terap(C, { m: T.m, k: 1, w: T.w }), alasanKelompok(T, kel), 1);
    if (cand.length < 4) return null;
    var opsi = null;
    for (var coba = 0; coba < 120 && !opsi; coba++) {
      var pool = cand.slice(), dip = [];
      while (dip.length < 4 && pool.length) {
        var tot = pool.reduce(function (s, c) { return s + c.bobot; }, 0), x = r() * tot, j = 0;
        while (x > pool[j].bobot) { x -= pool[j].bobot; j++; }
        dip.push(pool.splice(j, 1)[0]);
      }
      var semua = [{ P: D, k: kD, kunci: true }].concat(dip);
      // isyarat: kunci tidak boleh menjadi satu-satunya pilihan paling "mayoritas" atau paling "minoritas"
      var skor = semua.map(function (o) {
        var s = 0;
        for (var i = 0; i < 4; i++) ["k", "w"].forEach(function (a) { var n = semua.filter(function (q) { return q.P[i][a] === o.P[i][a]; }).length; if (n >= 3) s++; });
        return s;
      });
      var maks = Math.max.apply(null, skor), min = Math.min.apply(null, skor);
      var nMaks = skor.filter(function (s) { return s === maks; }).length, nMin = skor.filter(function (s) { return s === min; }).length;
      if ((skor[0] === maks && nMaks === 1) || (skor[0] === min && nMin === 1)) continue;
      // isyarat kembar: kalau kunci punya kembaran (sama kecuali semua warna, atau sama kecuali semua kelompok), harus ada pasangan kembar lain di antara pengecoh
      var kembar = function (X, Y, t) { return X.every(function (c, i) { return t === "w" ? c.k === Y[i].k && c.w !== Y[i].w : c.w === Y[i].w && c.k !== Y[i].k; }); };
      var aman = ["w", "k"].every(function (t) {
        if (!dip.some(function (d) { return kembar(D, d.P, t); })) return true;
        for (var a1 = 0; a1 < dip.length; a1++) for (var a2 = a1 + 1; a2 < dip.length; a2++) if (kembar(dip[a1].P, dip[a2].P, t)) return true;
        return false;
      });
      if (!aman) continue;
      var samaLapis = function (a) { return dip.some(function (d) { return d.P.every(function (c, i) { return c[a] === D[i][a]; }); }); };
      if (!samaLapis("k") || !samaLapis("w")) continue;   // satu lapis saja tidak cukup untuk menemukan kunci
      opsi = shuffle(semua, r);
    }
    if (!opsi) return null;
    // ikon: gambar ketiga tidak berbagi ikon dengan kotak lain; gambar pertama dan kedua tidak berbagi ikon
    var urut = [shuffle(Object.keys(I.K[kel[0]].ikon), r), shuffle(Object.keys(I.K[kel[1]].ikon), r)];
    function ambil(P, daftar) { var c = [0, 0]; var out = P.map(function (s) { var n = daftar[s.k][c[s.k]++]; return n; }); return out.indexOf(undefined) >= 0 ? null : out; }
    var iC = ambil(C, urut); if (!iC) return null;
    var sisa = [0, 1].map(function (k) { return urut[k].filter(function (n) { return iC.indexOf(n) < 0; }); });
    var iA = ambil(A, sisa); if (!iA) return null;
    var sisaB = [0, 1].map(function (k) { return sisa[k].filter(function (n) { return iA.indexOf(n) < 0; }); });
    var iB = ambil(B, sisaB); if (!iB) return null;
    // pilihan: dahulukan ikon yang belum muncul di gambar mana pun, baru ikon gambar pertama/kedua
    function ambilOpsi(P) {
      var daftar = [0, 1].map(function (k) { var dipakaiAB = sisa[k].filter(function (n) { return iA.indexOf(n) >= 0 || iB.indexOf(n) >= 0; }); return shuffle(sisa[k].filter(function (n) { return dipakaiAB.indexOf(n) < 0; }), r).concat(shuffle(dipakaiAB, r)); });
      var out = [];
      for (var i = 0; i < 4; i++) {
        var n = daftar[P[i].k].filter(function (x) { return out.indexOf(x) < 0 && x !== iA[i] && x !== iB[i]; })[0];
        if (!n) return null; out.push(n);
      }
      return out;
    }
    var ikOpsi = opsi.map(function (o) { return ambilOpsi(o.P); });
    if (ikOpsi.some(function (x) { return !x; })) return null;
    var kunci = opsi.findIndex(function (o) { return o.kunci; });
    var body = kotak(A, iA, kel, 0, 0, 100) + panah(110, 50) + kotak(B, iB, kel, 160, 0, 100) + kotak(C, iC, kel, 0, 125, 100) + panah(110, 175) + tanya(160, 125);
    var bag = ["posisi keempat ikon " + NAMA_GERAK[T.m]];
    if (T.w === "ikut") bag.push("setiap ikon membawa warnanya");
    if (T.w === "balik") bag.push("warnanya dibalik (hitam menjadi putih, putih menjadi hitam)");
    if (T.w === "diam") bag.push("letak warna hitam dan putih tidak berubah");
    if (T.k) bag.push("kelompoknya ditukar (" + I.K[kel[0]].nama + " menjadi " + I.K[kel[1]].nama + " dan sebaliknya)");
    var aturan = bag.length === 2 ? bag.join(T.w === "diam" ? ", sedangkan " : T.w === "ikut" ? ", dan " : ", lalu ") : bag.slice(0, -1).join(", ") + ", lalu " + bag[bag.length - 1];
    var catatanSetara = setara.length ? " Perubahan gambar pertama ke kedua juga bisa dibaca sebagai posisi " + setara.map(function (mm) { return NAMA_GERAK[mm]; }).join(" atau ") + "; hasilnya pada gambar ketiga sama." : "";
    var bahas = "Kelompokkan dulu ikonnya: " + I.K[kel[0]].nama + " dan " + I.K[kel[1]].nama + ". Bendanya berganti di setiap kotak, jadi yang dilacak hanya kelompok dan warnanya. Dari gambar pertama ke kedua, " + aturan + "." + catatanSetara + " Terapkan aturan yang sama pada gambar ketiga: " + desc(D, kel) + ".";
    return { level: level, pola: "ikon_" + T.m + "_" + T.w + (T.k ? "_k" : ""), T: T, kel: kel, A: A, B: B, C: C, D: D, iA: iA, iB: iB, iC: iC, opsi: opsi, ikOpsi: ikOpsi, kunci: kunci, svg: wrap(260, 225, body, "Gambar pertama dan kedua di baris atas; gambar ketiga dan tanda tanya di baris bawah. Gambar pertama: " + descIkon(A, iA, kel) + ". Gambar kedua: " + descIkon(B, iB, kel) + ". Gambar ketiga: " + descIkon(C, iC, kel) + "."), bahas: bahas };
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function bungkus(seed) {
    var r = rng(seed * 69069 + 71), s = makeIkon(r);
    if (!s) return null;
    var opsiTxt = s.opsi.map(function (o) { return desc(o.P, s.kel); });
    var isi = [s.kel.join(), kp(s.A), kp(s.B), kp(s.C), s.iA.join(), s.iB.join(), s.iC.join(), s.ikOpsi.map(function (x) { return x.join(); }).join("/"), opsiTxt.join("|")].join("#");
    return { id: "GFI_" + s.pola + "_" + hash(isi), tes: "TIU", sub: "analogi_gambar", level: s.level, gen: true, ikon: true, pola: s.pola,
      stem: "Gambar pertama berubah menjadi gambar kedua. Dengan perubahan yang sama, gambar ketiga berubah menjadi …", svg: s.svg,
      opsi: opsiTxt, opsiSvg: s.opsi.map(function (o, i) { return wrap(100, 100, kotak(o.P, s.ikOpsi[i], s.kel, 0, 0, 100), descIkon(o.P, s.ikOpsi[i], s.kel)); }),
      kunci: s.kunci, jawab: desc(s.D, s.kel), bahas: s.bahas,
      salah: s.opsi.map(function (o) { return o.kunci ? null : o.alasan + contoh(o.P, s.D, s.kel); }),
      cek: { t: "ikon", kel: s.kel, A: s.A, B: s.B, C: s.C, opsi: s.opsi.map(function (o) { return o.P; }), T: s.T } };
  }
  var lama = F.analogi_gambar.make;
  F.analogi_gambar.v7 = 7e9;
  F.analogi_gambar.levelV7 = function (seed) { return 1 + Math.floor(rng((seed - 7e9) * 69069 + 71)() * 3); };   // level soal tanpa membuat soalnya (tarikan acak pertama)
  F.analogi_gambar.make = function (seed) { return seed >= 7e9 ? bungkus(seed - 7e9) : lama(seed); };
  F._ikon = { terap: terap, kp: kp, ramal: ramal, GERAK: GERAK, P12: P12, D4: D4 };
})(typeof window !== "undefined" ? window : globalThis);
