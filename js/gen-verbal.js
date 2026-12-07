/* Generator TIU verbal: silogisme dan analitis.
   Silogisme: setiap pilihan diuji dengan semua model himpunan (diagram Venn 3 lingkaran) atau semua
   kombinasi benar-salah proposisi. Kunci harus pasti benar, pengecoh harus tidak pasti benar, baik dengan
   maupun tanpa anggapan bahwa setiap kelompok punya anggota. Soal yang bergantung pada anggapan itu dibuang.
   Analitis: semua kemungkinan urutan dicoba (brute force) untuk memastikan jawabannya tunggal.
   Pemeriksa Python terpisah (tests/verifikasi_verbal.py) membaca ulang teks soal. */
(function (root) {
  "use strict";
  function rng(seed) { var s = Math.abs(Math.floor(seed)) % 2147483647; if (s === 0) s = 99991; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var TIDAK = "Tidak dapat ditarik kesimpulan yang pasti.";

  /* ================= SILOGISME ================= */
  var KAT = ["peserta pelatihan", "pegawai baru", "anggota koperasi", "pelari maraton", "relawan bencana", "pemain catur", "penulis buku", "pemilik kendaraan listrik",
    "petugas lapangan", "pengurus RT", "mahasiswa magang", "pedagang pasar", "penerima beasiswa", "anggota paduan suara", "pendaki gunung", "penggemar sejarah",
    "peserta lomba", "perajin batik", "pengguna transportasi umum", "pengunjung perpustakaan", "petani kopi", "penyuluh pertanian", "anggota klub fotografi", "donatur tetap"];
  var ORANG = ["Andi", "Bima", "Citra", "Dewi", "Fajar", "Gilang", "Hana", "Indra", "Laras", "Maya", "Nanda", "Raka", "Sinta", "Tegar", "Wulan", "Yoga"];
  var PROP = [
    ["hujan turun", "hujan tidak turun"], ["jalan menjadi licin", "jalan tidak menjadi licin"], ["Rina datang tepat waktu", "Rina tidak datang tepat waktu"],
    ["rapat dimulai pukul 08.00", "rapat tidak dimulai pukul 08.00"], ["laporan selesai hari ini", "laporan tidak selesai hari ini"], ["anggaran disetujui", "anggaran tidak disetujui"],
    ["program dilaksanakan", "program tidak dilaksanakan"], ["warga merasa puas", "warga tidak merasa puas"], ["listrik padam", "listrik tidak padam"],
    ["server melambat", "server tidak melambat"], ["Dodi lulus seleksi", "Dodi tidak lulus seleksi"], ["kantor buka pada hari Sabtu", "kantor tidak buka pada hari Sabtu"],
    ["harga cabai naik", "harga cabai tidak naik"], ["panen padi gagal", "panen padi tidak gagal"], ["jembatan diperbaiki", "jembatan tidak diperbaiki"],
    ["data diperbarui", "data tidak diperbarui"], ["pelatihan diadakan", "pelatihan tidak diadakan"], ["Sari mengikuti ujian", "Sari tidak mengikuti ujian"],
    ["stok obat cukup", "stok obat tidak cukup"], ["antrean memanjang", "antrean tidak memanjang"], ["pajak dibayar tepat waktu", "pajak tidak dibayar tepat waktu"],
    ["sungai meluap", "sungai tidak meluap"], ["pasokan air lancar", "pasokan air tidak lancar"], ["Budi lembur", "Budi tidak lembur"]];

  /* ---- model himpunan: 8 daerah Venn untuk istilah 0,1,2; individu menempati satu daerah ---- */
  function catModels(withImport, nInd) {
    var out = [];
    for (var m = 1; m < 256; m++) {
      var ne = []; for (var g = 0; g < 8; g++) if (m >> g & 1) ne.push(g);
      if (withImport && [0, 1, 2].some(function (t) { return !ne.some(function (g) { return g >> t & 1; }); })) continue;
      if (!nInd) { out.push({ ne: ne, ind: [] }); continue; }
      ne.forEach(function (g) { out.push({ ne: ne, ind: [g] }); });
    }
    return out;
  }
  function catTrue(st, md) {
    var x = st.x, y = st.y;
    switch (st.k) {
      case "A": return !md.ne.some(function (g) { return (g >> x & 1) && !(g >> y & 1); });
      case "E": return !md.ne.some(function (g) { return (g >> x & 1) && (g >> y & 1); });
      case "I": return md.ne.some(function (g) { return (g >> x & 1) && (g >> y & 1); });
      case "O": return md.ne.some(function (g) { return (g >> x & 1) && !(g >> y & 1); });
      case "N+": return (md.ind[0] >> x & 1) === 1;
      case "N-": return (md.ind[0] >> x & 1) === 0;
    }
  }
  function entails(prem, st, models, truth) { var any = false; for (var i = 0; i < models.length; i++) { var md = models[i]; if (prem.every(function (p) { return truth(p, md); })) { any = true; if (!truth(st, md)) return false; } } return any; }
  function catText(st, T, nama) {
    switch (st.k) {
      case "A": return "Semua " + T[st.x] + " adalah " + T[st.y] + ".";
      case "E": return "Tidak ada " + T[st.x] + " yang merupakan " + T[st.y] + ".";
      case "I": return "Sebagian " + T[st.x] + " adalah " + T[st.y] + ".";
      case "O": return "Sebagian " + T[st.x] + " bukan " + T[st.y] + ".";
      case "N+": return nama + " adalah " + T[st.x] + ".";
      case "N-": return nama + " bukan " + T[st.x] + ".";
    }
  }
  function S(k, x, y) { return { k: k, x: x, y: y }; }
  var CAT_FORMS = [
    { id: "AA", p: [S("A", 0, 1), S("A", 1, 2)], k: S("A", 0, 2), level: 1, e: "Semua {0} termasuk {1}, dan semua {1} termasuk {2}. Jadi semua {0} pasti termasuk {2}." },
    { id: "AE", p: [S("A", 0, 1), S("E", 1, 2)], k: S("E", 0, 2), level: 1, e: "Semua {0} termasuk {1}, sedangkan {1} sama sekali terpisah dari {2}. Jadi tidak ada {0} yang merupakan {2}." },
    { id: "IA", p: [S("I", 0, 1), S("A", 1, 2)], k: S("I", 0, 2), level: 2, e: "Ada {0} yang termasuk {1}, dan semua {1} termasuk {2}. Jadi {0} yang termasuk {1} itu pasti juga {2}: sebagian {0} adalah {2}." },
    { id: "IE", p: [S("I", 0, 1), S("E", 1, 2)], k: S("O", 0, 2), level: 2, e: "Ada {0} yang termasuk {1}, dan tidak ada {1} yang merupakan {2}. Jadi {0} yang termasuk {1} itu pasti bukan {2}: sebagian {0} bukan {2}." },
    { id: "EA", p: [S("E", 0, 1), S("A", 2, 1)], k: S("E", 0, 2), level: 2, e: "Semua {2} termasuk {1}, sedangkan tidak ada {0} yang termasuk {1}. Jadi tidak ada {0} yang merupakan {2}." },
    { id: "OA", p: [S("O", 0, 1), S("A", 2, 1)], k: S("O", 0, 2), level: 3, e: "Semua {2} termasuk {1}. Ada {0} yang bukan {1}, jadi {0} itu pasti juga bukan {2}: sebagian {0} bukan {2}." },
    { id: "AIx", p: [S("A", 0, 1), S("I", 2, 1)], level: 2, e: "Semua {0} termasuk {1}, dan sebagian {2} juga termasuk {1}. Tetapi {2} yang termasuk {1} bisa saja bukan {0}. Hubungan {0} dan {2} tidak pasti." },
    { id: "AAx", p: [S("A", 0, 1), S("A", 2, 1)], level: 2, e: "{0} dan {2} sama-sama termasuk {1}, tetapi bisa saja keduanya tidak beririsan sama sekali, atau justru sama. Hubungan {0} dan {2} tidak pasti." },
    { id: "EEx", p: [S("E", 0, 1), S("E", 1, 2)], level: 2, e: "{0} dan {2} sama-sama terpisah dari {1}, tetapi itu tidak menentukan hubungan {0} dengan {2}." },
    { id: "IIx", p: [S("I", 0, 1), S("I", 1, 2)], level: 2, e: "{0} yang termasuk {1} dan {2} yang termasuk {1} bisa saja orang yang berbeda. Hubungan {0} dan {2} tidak pasti." },
    { id: "N1", p: [S("A", 0, 1), S("N+", 0)], k: S("N+", 1), ind: true, level: 1, e: "{N} termasuk {0}, dan semua {0} adalah {1}. Jadi {N} pasti {1}." },
    { id: "N2", p: [S("A", 0, 1), S("N-", 1)], k: S("N-", 0), ind: true, level: 2, e: "Semua {0} adalah {1}. {N} bukan {1}, jadi {N} tidak mungkin termasuk {0}." },
    { id: "N3", p: [S("A", 0, 1), S("E", 1, 2), S("N+", 0)], k: S("N-", 2), ind: true, level: 2, e: "{N} termasuk {0}, jadi juga termasuk {1}. Tidak ada {1} yang merupakan {2}, jadi {N} bukan {2}." },
    { id: "N4x", p: [S("A", 0, 1), S("N+", 1)], ind: true, level: 2, e: "Semua {0} adalah {1}, tetapi tidak semua {1} adalah {0}. {N} termasuk {1}, jadi belum tentu termasuk {0}." },
    { id: "N5x", p: [S("A", 0, 1), S("N-", 0)], ind: true, level: 2, e: "Yang diketahui hanya semua {0} adalah {1}. Orang yang bukan {0} bisa saja {1} atau bukan. Jadi tidak dapat dipastikan apakah {N} termasuk {1}." }
  ];
  function catCandidates(form) {
    var c = [];
    if (form.ind) { [0, 1, 2].forEach(function (t) { c.push(S("N+", t), S("N-", t)); }); c.push(S("A", 0, 2), S("A", 2, 0), S("I", 0, 2), S("E", 0, 2)); }
    else ["A", "E", "I", "O"].forEach(function (k) { c.push(S(k, 0, 2), S(k, 2, 0)); });
    return c;
  }

  function makeSilogismeKat(r) {
    var form = pick(r, CAT_FORMS), T = shuffle(KAT.slice(), r).slice(0, 3), nama = pick(r, ORANG);
    var mI = catModels(true, form.ind), mN = catModels(false, form.ind);
    var cands = catCandidates(form), givenTxt = form.p.map(function (s) { return catText(s, T, nama); });
    var entI = cands.filter(function (st) { return givenTxt.indexOf(catText(st, T, nama)) < 0 && entails(form.p, st, mI, catTrue); });
    // pengecoh hanya dari pernyataan yang tidak pasti benar walaupun setiap kelompok dianggap punya anggota
    var notEnt = cands.filter(function (st) { return !entails(form.p, st, mI, catTrue) && givenTxt.indexOf(catText(st, T, nama)) < 0; });
    var keyTxt;
    if (form.k) { if (!entails(form.p, form.k, mN, catTrue)) return null; keyTxt = catText(form.k, T, nama); }   // kunci harus pasti benar tanpa anggapan apa pun
    else { if (entI.length) return null; keyTxt = TIDAK; }
    var dist = shuffle(notEnt.map(function (st) { return catText(st, T, nama); }), r);
    if (keyTxt !== TIDAK) dist.unshift(TIDAK);
    dist = dist.filter(function (d, i) { return d !== keyTxt && dist.indexOf(d) === i; }).slice(0, 4);
    if (dist.length < 4) return null;
    var opsi = shuffle(dist.concat([keyTxt]), r);
    var fill = function (s) { return s.replace(/\{(\d)\}/g, function (_, i) { return T[+i]; }).replace(/\{N\}/g, nama); };
    return { pola: "kat_" + form.id, level: form.level, premis: givenTxt, opsi: opsi, kunci: opsi.indexOf(keyTxt), bahas: cap(fill(form.e)), cek: { t: "kat", terms: T, nama: form.ind ? nama : null } };
  }

  /* ---- proposisi ---- */
  function L(v, neg) { return { t: "lit", v: v, neg: !!neg }; }
  function IMP(a, b) { return { t: "imp", a: a, b: b }; }
  function OR(a, b) { return { t: "or", a: a, b: b }; }
  function pval(f, m) { if (f.t === "lit") return ((m >> f.v & 1) === 1) !== f.neg; if (f.t === "imp") return !pval(f.a, m) || pval(f.b, m); return pval(f.a, m) || pval(f.b, m); }
  var PMODELS = [0, 1, 2, 3, 4, 5, 6, 7].map(function (m) { return m; });
  function ptruth(f, m) { return pval(f, m); }
  function ptext(f, P, top) {
    if (f.t === "lit") return P[f.v][f.neg ? 1 : 0];
    if (f.t === "imp") return "Jika " + ptext(f.a, P) + ", maka " + ptext(f.b, P);
    return cap(ptext(f.a, P)) + " atau " + ptext(f.b, P);
  }
  function psent(f, P) { return cap(ptext(f, P)) + "."; }
  var PROP_FORMS = [
    { id: "MP", p: [IMP(L(0), L(1)), L(0)], level: 1, e: "Pola modus ponens: jika p maka q, dan p terjadi, maka q pasti terjadi." },
    { id: "MT", p: [IMP(L(0), L(1)), L(1, true)], level: 2, e: "Pola modus tollens: jika p maka q, tetapi q tidak terjadi, maka p pasti tidak terjadi." },
    { id: "HS", p: [IMP(L(0), L(1)), IMP(L(1), L(2))], level: 2, e: "Pola silogisme berantai: jika p maka q, dan jika q maka r, maka jika p maka r. Bentuk setaranya: jika tidak r, maka tidak p." },
    { id: "DS", p: [OR(L(0), L(1)), L(0, true)], level: 1, e: "Pola disjungtif: salah satu dari p atau q terjadi. Karena p tidak terjadi, q pasti terjadi." },
    { id: "HSMT", p: [IMP(L(0), L(1)), IMP(L(1), L(2)), L(2, true)], level: 3, e: "Gabungkan dulu: jika p maka r. Karena r tidak terjadi, p pasti tidak terjadi (modus tollens)." },
    { id: "ACx", p: [IMP(L(0), L(1)), L(1)], level: 2, e: "Jebakan: q terjadi tidak berarti p terjadi, karena q bisa terjadi akibat hal lain. Tidak ada kesimpulan pasti tentang p." },
    { id: "DAx", p: [IMP(L(0), L(1)), L(0, true)], level: 2, e: "Jebakan: p tidak terjadi tidak berarti q tidak terjadi, karena q bisa terjadi akibat hal lain. Tidak ada kesimpulan pasti tentang q." }
  ];
  function propCandidates(form) {
    var n = form.p.some(function (f) { return JSON.stringify(f).indexOf('"v":2') >= 0; }) ? 3 : 2, c = [];
    for (var v = 0; v < n; v++) c.push(L(v), L(v, true));
    var pairs = n === 3 ? [[0, 2], [2, 0]] : [[0, 1], [1, 0]];
    pairs.forEach(function (pq) { [false, true].forEach(function (na) { [false, true].forEach(function (nb) { c.push(IMP(L(pq[0], na), L(pq[1], nb))); }); }); });
    return c;
  }
  function makeSilogismeProp(r) {
    var form = pick(r, PROP_FORMS), P = shuffle(PROP.slice(), r).slice(0, 3);
    var given = form.p.map(function (f) { return psent(f, P); });
    var ent = [], non = [];
    propCandidates(form).forEach(function (f) { var t = psent(f, P); if (given.indexOf(t) >= 0) return; (entails(form.p, f, PMODELS, ptruth) ? ent : non).push(t); });
    var keyTxt, pref = form.id === "HS" ? /^Jika/ : /^(?!Jika)/;
    if (/x$/.test(form.id)) { keyTxt = TIDAK; if (ent.some(function (t) { return !/^Jika/.test(t); })) return null; }
    else { var ks = ent.filter(function (t) { return pref.test(t); }); if (!ks.length) return null; keyTxt = pick(r, ks); }
    var dist = shuffle(non.slice(), r);
    if (keyTxt !== TIDAK) dist.unshift(TIDAK);
    dist = dist.slice(0, 4); if (dist.length < 4) return null;
    var opsi = shuffle(dist.concat([keyTxt]), r);
    var map = { p: P[0][0], q: P[1][0], r: P[2][0] };
    var bahas = form.e + " Di soal ini: p = \"" + map.p + "\", q = \"" + map.q + "\"" + (form.p.length > 1 && JSON.stringify(form.p).indexOf('"v":2') >= 0 ? ", r = \"" + map.r + "\"" : "") + ".";
    return { pola: "prop_" + form.id, level: form.level, premis: given, opsi: opsi, kunci: opsi.indexOf(keyTxt), bahas: bahas, cek: { t: "prop", props: P } };
  }
  function makeSilogisme(seed) {
    var r = rng(seed * 2654435761 % 2147483647 + 5), s = r() < 0.55 ? makeSilogismeKat(r) : makeSilogismeProp(r);
    if (!s) return null;
    var stem = s.premis.map(function (p, i) { return "Premis " + (i + 1) + ": " + p; }).join("\n") + "\n\nKesimpulan yang tepat adalah …";
    return { id: "GSL_" + s.pola + "_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 160), tes: "TIU", sub: "silogisme", level: s.level, gen: true, pola: s.pola,
      stem: stem, opsi: s.opsi, kunci: s.kunci, jawab: s.opsi[s.kunci], bahas: s.bahas, cek: s.cek };
  }

  /* ================= ANALITIS ================= */
  var CTX = [
    { id: "tiba", nama: ["Ani", "Bayu", "Cahya", "Dimas", "Eka", "Farah"], intro: function (N) { return N.length + " pegawai — " + N.join(", ") + " — tiba di kantor pada pagi hari secara bergantian, tidak ada yang bersamaan."; },
      pos: function (k) { return "tiba " + ["pertama", "kedua", "ketiga", "keempat", "kelima", "keenam"][k]; }, before: "tiba lebih awal daripada", just: "tiba tepat sebelum", nadj: "tidak tiba berurutan", tanya: function (k) { return "Siapa yang tiba " + ["pertama", "kedua", "ketiga", "keempat", "kelima", "keenam"][k] + "?"; } },
    { id: "jadwal", nama: ["rapat", "pelatihan", "kunjungan", "evaluasi", "sosialisasi"], hari: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"], intro: function (N) { return "Lima kegiatan — " + N.join(", ") + " — dijadwalkan dari Senin sampai Jumat, satu kegiatan setiap hari."; },
      pos: function (k) { return "dilaksanakan pada hari " + ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"][k]; }, before: "dilaksanakan sebelum", just: "dilaksanakan sehari sebelum", nadj: "tidak dilaksanakan pada hari yang berurutan", benda: true, tanya: function (k) { return "Kegiatan apa yang dilaksanakan pada hari " + ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"][k] + "?"; } },
    { id: "tinggi", nama: ["Gita", "Hendra", "Intan", "Joko", "Kiki", "Lukman"], intro: function (N) { return N.length + " siswa — " + N.join(", ") + " — berbaris dari yang paling tinggi ke yang paling pendek. Tidak ada yang tingginya sama."; },
      pos: function (k) { return "berada di urutan ke-" + (k + 1) + " dari yang tertinggi"; }, before: "lebih tinggi daripada", just: "berdiri tepat di depan", nadj: "tidak berdiri bersebelahan", tanya: function (k) { return "Siapa yang berada di urutan ke-" + (k + 1) + " dari yang tertinggi?"; } }
  ];
  function perms(n) { var out = [], a = []; for (var i = 0; i < n; i++) a.push(i); (function go(k) { if (k === n) { out.push(a.slice()); return; } for (var i = k; i < n; i++) { var t = a[k]; a[k] = a[i]; a[i] = t; go(k + 1); t = a[k]; a[k] = a[i]; a[i] = t; } })(0); return out; }
  // perm[i] = posisi orang i
  function holds(c, p) {
    switch (c.t) {
      case "pos": return p[c.a] === c.k;
      case "notpos": return p[c.a] !== c.k;
      case "before": return p[c.a] < p[c.b];
      case "just": return p[c.a] + 1 === p[c.b];
      case "nadj": return Math.abs(p[c.a] - p[c.b]) !== 1;
    }
  }
  function ctext(c, X, N) {
    var a = N[c.a], b = c.b != null ? N[c.b] : null, cap1 = cap(a);
    switch (c.t) {
      case "pos": return cap1 + " " + X.pos(c.k) + ".";
      case "notpos": return cap1 + " tidak " + X.pos(c.k) + ".";
      case "before": return cap1 + " " + X.before + " " + b + ".";
      case "just": return cap1 + " " + X.just + " " + b + ".";
      case "nadj": return cap1 + " dan " + b + " " + X.nadj + ".";
    }
  }
  function makeAnalitis(seed) {
    var r = rng(seed * 40503 + 7), X = pick(r, CTX), n = X.id === "jadwal" ? 5 : pick(r, [5, 5, 6]);
    var N = shuffle(X.nama.slice(0, Math.max(n, X.nama.length)).slice(), r).slice(0, n), PS = perms(n), sol = PS[Math.floor(r() * PS.length)];
    var tanyaPos = ri(r, 0, n - 1), C = [], pool = PS.slice();
    function rand() {
      var t = pick(r, ["before", "before", "just", "nadj", "notpos", "pos"]), a = ri(r, 0, n - 1), b = ri(r, 0, n - 1);
      if (t === "pos" || t === "notpos") { var k = t === "pos" ? sol[a] : ri(r, 0, n - 1); var c0 = { t: t, a: a, k: k }; return holds(c0, sol) ? c0 : null; }
      if (a === b) return null;
      var c = { t: t, a: a, b: b }; if (!holds(c, sol)) { c = { t: t, a: b, b: a }; if (!holds(c, sol)) return null; }
      return c;
    }
    var whoAt = function (P, k) { return P.indexOf(k); };
    var q = ri(r, 0, 2);   // 0: siapa di posisi k; 1: pasti benar; 2: jika ... maka siapa di posisi k
    for (var guard = 0; guard < 200 && C.length < 7; guard++) {
      var c = rand(); if (!c) continue;
      if (c.t === "pos" && C.some(function (x) { return x.t === "pos"; })) continue;
      if (c.t === "pos" && q === 0 && c.k === tanyaPos) continue;
      var np = pool.filter(function (P) { return holds(c, P); }); if (np.length === pool.length) continue;
      C.push(c); pool = np;
      var answers = {}; pool.forEach(function (P) { answers[whoAt(P, tanyaPos)] = 1; });
      if (q === 0 && Object.keys(answers).length === 1 && C.length >= 3) break;
      if (q !== 0 && pool.length <= 4 && pool.length >= 2 && C.length >= 3) break;
    }
    // buang syarat yang tidak lagi mempersempit kemungkinan (misalnya "tidak hari Kamis" setelah "hari Senin")
    for (var ci = C.length - 1; ci >= 0; ci--) { var rest = C.filter(function (x, j) { return j !== ci; }); if (PS.filter(function (P) { return rest.every(function (x) { return holds(x, P); }); }).length === pool.length) C = rest; }
    shuffle(C, r);
    var stemBase = X.intro(N) + "\n\n" + C.map(function (c) { return "• " + ctext(c, X, N); }).join("\n") + "\n\n";
    var opsi, kunci, stem, bahas, extra = null;
    if (q === 0) {
      var ans = {}; pool.forEach(function (P) { ans[whoAt(P, tanyaPos)] = 1; }); var ks = Object.keys(ans); if (ks.length !== 1) return null;
      var key = cap(N[+ks[0]]), others = shuffle(N.filter(function (x, i) { return i !== +ks[0]; }).map(cap), r).slice(0, 4);
      if (others.length < 4) return null; opsi = shuffle(others.concat([key]), r); kunci = opsi.indexOf(key); stem = stemBase + X.tanya(tanyaPos);
      bahas = "Urutan yang memenuhi semua syarat" + (pool.length > 1 ? " (ada " + pool.length + " kemungkinan, tetapi posisi yang ditanya selalu sama)" : "") + ": " + order(pool[0], N) + ". Jadi jawabannya " + key + ". Kiat: mulai dari syarat yang paling mengikat (posisi pasti dan \"tepat sebelum\"), lalu isi sisanya.";
    } else if (q === 1) {
      if (pool.length < 2) return null;
      var all = []; for (var a = 0; a < n; a++) { for (var k = 0; k < n; k++) all.push({ t: "pos", a: a, k: k }); for (var b = 0; b < n; b++) if (a !== b) all.push({ t: "before", a: a, b: b }); }
      var given = C.map(function (c) { return ctext(c, X, N); });
      var sure = all.filter(function (c) { return pool.every(function (P) { return holds(c, P); }) && given.indexOf(ctext(c, X, N)) < 0; });
      var maybe = all.filter(function (c) { return !pool.every(function (P) { return holds(c, P); }) && pool.some(function (P) { return holds(c, P); }); });
      var never = all.filter(function (c) { return !pool.some(function (P) { return holds(c, P); }); });
      if (!sure.length || maybe.length < 3) return null;
      var keyc = pick(r, sure), keyT = ctext(keyc, X, N), d = shuffle(maybe, r).slice(0, 3).concat(shuffle(never, r).slice(0, 1)).map(function (c) { return ctext(c, X, N); });
      if (new Set(d.concat([keyT])).size !== 5) return null;
      opsi = shuffle(d.concat([keyT]), r); kunci = opsi.indexOf(keyT); stem = stemBase + "Pernyataan yang pasti benar adalah …";
      bahas = "Ada " + pool.length + " urutan yang memenuhi semua syarat, misalnya " + order(pool[0], N) + " dan " + order(pool[1], N) + ". Hanya \"" + keyT.replace(/\.$/, "") + "\" yang benar di semua kemungkinan itu. Pilihan lain hanya mungkin benar, atau tidak mungkin benar.";
    } else {
      if (pool.length < 2) return null;
      var found = null;
      for (var a2 = 0; a2 < n && !found; a2++) for (var k2 = 0; k2 < n && !found; k2++) {
        var cc = { t: "pos", a: a2, k: k2 }, sub = pool.filter(function (P) { return holds(cc, P); }); if (!sub.length || sub.length === pool.length) continue;
        for (var tp = 0; tp < n; tp++) { if (tp === k2) continue; var w = {}; sub.forEach(function (P) { w[whoAt(P, tp)] = 1; }); var wk = Object.keys(w); if (wk.length === 1 && +wk[0] !== a2 && r() < 0.5) { found = { cc: cc, tp: tp, who: +wk[0], sub: sub }; break; } }
      }
      if (!found) return null;
      var key2 = cap(N[found.who]), oth = shuffle(N.filter(function (x, i) { return i !== found.who && i !== found.cc.a; }).map(cap), r).slice(0, 4);
      if (oth.length < 4) return null;
      opsi = shuffle(oth.concat([key2]), r); kunci = opsi.indexOf(key2);
      var syarat = ctext(found.cc, X, N).replace(/\.$/, ""); if (X.benda) syarat = syarat.charAt(0).toLowerCase() + syarat.slice(1);
      stem = stemBase + "Jika " + syarat + ", " + X.tanya(found.tp).charAt(0).toLowerCase() + X.tanya(found.tp).slice(1);
      bahas = "Dengan tambahan syarat itu, urutannya menjadi " + order(found.sub[0], N) + (found.sub.length > 1 ? " (atau urutan lain yang posisi ditanyanya sama)" : "") + ". Jadi jawabannya " + key2 + ".";
      extra = found.cc;
    }
    return { id: "GAN_" + X.id + "_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 200), tes: "TIU", sub: "analitis", level: q === 0 ? 2 : 3, gen: true, pola: X.id + "_q" + q,
      stem: stem, opsi: opsi, kunci: kunci, jawab: opsi[kunci], bahas: bahas, cek: { t: X.id, nama: N } };
    function order(P, N2) { var o = []; for (var i = 0; i < P.length; i++) o[P[i]] = cap(N2[i]); return o.join(" – "); }
  }

  /* ================= v1.4 (seed ≥ 1e9): duduk melingkar =================
     Enam orang duduk mengelilingi meja bundar dan menghadap ke tengah. P[i] = nomor kursi orang i (0–5).
     Kursi berikutnya (P + 1) adalah kursi di sebelah KANAN orang itu: bila menghadap ke tengah, kanan seseorang
     berada pada arah berlawanan jarum jam jika meja dilihat dari atas. Pemeriksa independen menguji ulang aturan ini
     dengan koordinat. Soal hanya memakai hubungan antarorang, jadi semua putaran kursi dianggap sama. */
  var MLK = [
    { id: "rapat", nama: ["Ayu", "Bima", "Citra", "Dodi", "Eva", "Fikri"], intro: function (N) { return "Enam pegawai — " + N.join(", ") + " — duduk mengelilingi meja rapat bundar dengan jarak antarkursi yang sama. Semuanya duduk menghadap ke tengah meja."; } },
    { id: "diskusi", nama: ["Gilang", "Hana", "Irfan", "Jihan", "Kevin", "Laras"], intro: function (N) { return "Enam peserta — " + N.join(", ") + " — duduk melingkar dalam diskusi kelompok dengan jarak yang sama. Semuanya duduk menghadap ke tengah lingkaran."; } }
  ];
  function mHolds(c, P) {
    var n = P.length, d = (P[c.a] - P[c.b] + n) % n;
    switch (c.t) {
      case "kanan": return d === 1;
      case "kiri": return d === n - 1;
      case "hadap": return d === n / 2;
      case "sebelah": return d === 1 || d === n - 1;
      case "jauh": return d !== 1 && d !== n - 1;
    }
  }
  function mText(c, N) {
    var a = N[c.a], b = N[c.b];
    switch (c.t) {
      case "kanan": return a + " duduk tepat di sebelah kanan " + b + ".";
      case "kiri": return a + " duduk tepat di sebelah kiri " + b + ".";
      case "hadap": return a + " duduk berhadapan dengan " + b + ".";
      case "sebelah": return a + " duduk bersebelahan dengan " + b + ".";
      case "jauh": return a + " tidak duduk bersebelahan dengan " + b + ".";
    }
  }
  var MTANYA = { kanan: "duduk tepat di sebelah kanan", kiri: "duduk tepat di sebelah kiri", hadap: "duduk berhadapan dengan" };
  function mWho(P, b, rel) { var n = P.length, s = (P[b] + (rel === "kanan" ? 1 : rel === "kiri" ? n - 1 : n / 2)) % n; return P.indexOf(s); }
  function makeMelingkar(seed) {
    var r = rng((seed - 1e9) * 40507 + 19), X = pick(r, MLK), n = 6;
    var N = shuffle(X.nama.slice(), r), PS = perms(n), sol = PS[Math.floor(r() * PS.length)], pool = PS.slice(), C = [];
    var q = ri(r, 0, 2), tgt = ri(r, 0, n - 1), rel = pick(r, ["kanan", "kanan", "kiri", "hadap"]);
    var ans = function (pl) { var w = {}; pl.forEach(function (P) { w[mWho(P, tgt, rel)] = 1; }); return Object.keys(w); };
    function rand() {
      var t = pick(r, ["kanan", "kanan", "kiri", "hadap", "sebelah", "jauh"]), b = ri(r, 0, n - 1), a;
      if (t === "sebelah") a = mWho(sol, b, r() < 0.5 ? "kanan" : "kiri");
      else if (t === "jauh") { a = ri(r, 0, n - 1); if (a === b) return null; }
      else a = mWho(sol, b, t);
      var c = { t: t, a: a, b: b }; return mHolds(c, sol) ? c : null;
    }
    for (var guard = 0; guard < 300 && C.length < 7; guard++) {
      var c = rand(); if (!c) continue;
      var np = pool.filter(function (P) { return mHolds(c, P); }); if (np.length === pool.length) continue;
      C.push(c); pool = np;
      if (q === 0 && ans(pool).length === 1 && C.length >= 3) break;
      if (q !== 0 && pool.length <= 4 * n && pool.length >= 2 * n && C.length >= 3) break;
    }
    for (var ci = C.length - 1; ci >= 0; ci--) { var rest = C.filter(function (x, j) { return j !== ci; }); if (PS.filter(function (P) { return rest.every(function (x) { return mHolds(x, P); }); }).length === pool.length) C = rest; }
    if (C.length < 3) return null;
    // tidak boleh ada satu syarat yang langsung menjawab soal
    var satu = function (c) { return PS.filter(function (P) { return mHolds(c, P); }); };
    shuffle(C, r);
    var stemBase = X.intro(N) + "\n\n" + C.map(function (c) { return "• " + mText(c, N); }).join("\n") + "\n\n";
    var urut = function (P, mulai) { var o = [], s = P[mulai]; for (var i = 0; i < n; i++) o.push(N[P.indexOf((s + i) % n)]); return o.join(" → ") + " → " + N[mulai]; };
    var cara = "Gambar lingkaran enam kursi dan isi mulai dari syarat yang paling mengikat (\"tepat di sebelah\" dan \"berhadapan\"). Kanan dan kiri dihitung dari sudut pandang orang yang duduk menghadap ke tengah.";
    var opsi, kunci, stem, bahas, pola;
    if (q === 0) {
      var ks = ans(pool); if (ks.length !== 1) return null;
      if (C.some(function (c) { var w = {}; satu(c).forEach(function (P) { w[mWho(P, tgt, rel)] = 1; }); return Object.keys(w).length === 1; })) return null;
      var key = N[+ks[0]], oth = N.filter(function (x, i) { return i !== tgt && i !== +ks[0]; });
      opsi = shuffle(oth.concat([key]), r); kunci = opsi.indexOf(key); pola = "melingkar_q0";
      stem = stemBase + "Siapa yang " + MTANYA[rel] + " " + N[tgt] + "?";
      var lawan = rel === "hadap" ? null : (function () { var w = {}; pool.forEach(function (P) { w[mWho(P, tgt, rel === "kanan" ? "kiri" : "kanan")] = 1; }); var k = Object.keys(w); return k.length === 1 ? N[+k[0]] : null; })();
      bahas = "Satu susunan yang memenuhi semua syarat, ditelusuri ke arah kanan mulai dari " + N[tgt] + ": " + urut(pool[0], tgt) + (pool.length > n ? " (ada " + pool.length / n + " susunan, tetapi jawabannya selalu sama)" : "") + ". Jadi yang " + MTANYA[rel] + " " + N[tgt] + " adalah " + key + "." +
        (lawan ? " Jebakan: " + lawan + " duduk di sebelah " + (rel === "kanan" ? "kiri" : "kanan") + " " + N[tgt] + ", bukan di sebelah " + rel + "nya." : "") + " " + cara;
    } else if (q === 1) {
      if (pool.length < 2 * n) return null;
      var all = []; for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) { if (a === b) continue; all.push({ t: "kanan", a: a, b: b }); if (a < b) { all.push({ t: "hadap", a: a, b: b }); all.push({ t: "sebelah", a: a, b: b }); } }
      var setara = function (s) { return C.some(function (c) { var sc = satu(c); return sc.every(function (P) { return mHolds(s, P); }); }); };   // tersirat langsung dari satu syarat
      var sure = all.filter(function (s) { return pool.every(function (P) { return mHolds(s, P); }) && !setara(s); });
      var maybe = all.filter(function (s) { return !pool.every(function (P) { return mHolds(s, P); }) && pool.some(function (P) { return mHolds(s, P); }); });
      var never = all.filter(function (s) { return !pool.some(function (P) { return mHolds(s, P); }); });
      if (!sure.length || maybe.length < 3 || !never.length) return null;
      var keyc = pick(r, sure), keyT = mText(keyc, N), d = shuffle(maybe, r).slice(0, 3).concat(shuffle(never, r).slice(0, 1)).map(function (c) { return mText(c, N); });
      if (new Set(d.concat([keyT])).size !== 5) return null;
      opsi = shuffle(d.concat([keyT]), r); kunci = opsi.indexOf(keyT); pola = "melingkar_q1";
      stem = stemBase + "Pernyataan yang pasti benar adalah …";
      bahas = "Ada " + pool.length / n + " susunan yang memenuhi semua syarat, misalnya (ditelusuri ke arah kanan) " + urut(pool[0], 0) + " dan " + urut(pool.filter(function (P) { return urut(P, 0) !== urut(pool[0], 0); })[0], 0) + ". Hanya \"" + keyT.replace(/\.$/, "") + "\" yang benar di semua susunan itu; pilihan lain hanya mungkin benar atau tidak mungkin benar. " + cara;
    } else {
      if (pool.length < 2 * n) return null;
      var found = null, cands = [];
      for (var a2 = 0; a2 < n; a2++) for (var b2 = 0; b2 < n; b2++) if (a2 !== b2) ["kanan", "hadap"].forEach(function (t) { cands.push({ t: t, a: a2, b: b2 }); });
      shuffle(cands, r);
      for (var i = 0; i < cands.length && !found; i++) {
        var cc = cands[i], sub = pool.filter(function (P) { return mHolds(cc, P); }); if (!sub.length || sub.length === pool.length) continue;
        var w2 = {}; sub.forEach(function (P) { w2[mWho(P, tgt, rel)] = 1; }); var wk = Object.keys(w2);
        var dulu = ans(pool).length > 1;   // tanpa syarat tambahan jawabannya belum tunggal
        if (wk.length === 1 && dulu && +wk[0] !== cc.a && +wk[0] !== cc.b) found = { cc: cc, who: +wk[0], sub: sub };
      }
      if (!found) return null;
      var key2 = N[found.who], oth2 = N.filter(function (x, i) { return i !== tgt && i !== found.who; });
      opsi = shuffle(oth2.concat([key2]), r); kunci = opsi.indexOf(key2); pola = "melingkar_q2";
      stem = stemBase + "Jika " + mText(found.cc, N).replace(/\.$/, "") + ", siapa yang " + MTANYA[rel] + " " + N[tgt] + "?";
      bahas = "Dengan syarat tambahan itu, susunannya (ditelusuri ke arah kanan mulai dari " + N[tgt] + ") menjadi " + urut(found.sub[0], tgt) + (found.sub.length > n ? " (atau susunan lain yang jawabannya sama)" : "") + ". Jadi jawabannya " + key2 + ". " + cara;
    }
    return { id: "GAN2_melingkar_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 220), tes: "TIU", sub: "analitis", level: q === 0 ? 2 : 3, gen: true, pola: pola,
      stem: stem, opsi: opsi, kunci: kunci, jawab: opsi[kunci], bahas: bahas, cek: { t: "melingkar", nama: N } };
  }
  function makeAnalitisAll(seed) { return seed >= 1e9 && rng((seed - 1e9) * 7919 + 17)() < 0.5 ? makeMelingkar(seed) : makeAnalitis(seed); }

  root.GEN_VERBAL = {
    silogisme: { make: makeSilogisme, families: CAT_FORMS.map(function (f) { return "kat_" + f.id; }).concat(PROP_FORMS.map(function (f) { return "prop_" + f.id; })) },
    analitis: { make: makeAnalitisAll, v2: 1e9, families: ["tiba_q0", "tiba_q1", "tiba_q2", "jadwal_q0", "jadwal_q1", "jadwal_q2", "tinggi_q0", "tinggi_q1", "tinggi_q2", "melingkar_q0", "melingkar_q1", "melingkar_q2"] }
  };
})(typeof window !== "undefined" ? window : globalThis);
