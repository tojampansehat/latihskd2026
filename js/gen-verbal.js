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

  /* ---- v1.16: alasan pengecoh silogisme ----
     Dihitung dengan model yang sama dengan pemeriksa kunci (anggapan baku: setiap kelompok punya anggota) dan tanpa
     memanggil r(), sehingga soal, pilihan, dan kunci dari seed mana pun tidak berubah. Setiap pengecoh dibuktikan
     "belum pasti" (ada keadaan yang memenuhi semua premis tetapi membuat pengecoh salah) atau "pasti salah". */
  var ADA_KESIMPULAN = "Premis ini menghasilkan kesimpulan yang pasti, jadi pilihan ini keliru. Lihat kunci dan pembahasannya.";
  function mungkin(prem, st, models, truth) { return models.some(function (md) { return truth(st, md) && prem.every(function (p) { return truth(p, md); }); }); }
  function tanpaTitik(s) { return s.replace(/\.$/, ""); }
  function huruf1(s, nama) { return nama && s.indexOf(nama) === 0 ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function negCat(st) { return { k: { A: "O", O: "A", E: "I", I: "E", "N+": "N-", "N-": "N+" }[st.k], x: st.x, y: st.y }; }
  function alasanKat(form, T, nama, opsi, keyTxt, mI) {
    var cands = catCandidates(form), disebut = {};
    form.p.forEach(function (p) { disebut[p.x] = 1; if (p.y != null) disebut[p.y] = 1; });
    return opsi.map(function (o) {
      if (o === keyTxt) return null;
      if (o === TIDAK) return ADA_KESIMPULAN;
      var st = cands.filter(function (c) { return catText(c, T, nama) === o; })[0];
      if (!st) return null;
      var neg = huruf1(tanpaTitik(catText(negCat(st), T, nama)), nama);
      if (!mungkin(form.p, st, mI, catTrue)) return "Pasti salah. Premis justru memastikan " + neg + ".";
      var asing = [st.x, st.y].filter(function (t) { return t != null && !disebut[t]; });
      if (asing.length) return "Belum pasti. Premis sama sekali tidak menyebut " + T[asing[0]] + ".";
      var pre = "";
      if (st.k === "A" && entails(form.p, S("A", st.y, st.x), mI, catTrue)) pre = "Ini membalik \"semua\": semua " + T[st.y] + " adalah " + T[st.x] + ", tetapi belum tentu sebaliknya. ";
      else if (st.k === "N+") form.p.forEach(function (p) { if (p.k === "A" && p.x === st.x && form.p.some(function (q) { return q.k === "N+" && q.x === p.y; })) pre = nama + " termasuk " + T[p.y] + ", tetapi belum tentu semua " + T[p.y] + " adalah " + T[p.x] + ". "; });
      else if (st.k === "N-") form.p.forEach(function (p) { if (p.k === "A" && p.y === st.x && form.p.some(function (q) { return q.k === "N-" && q.x === p.x; })) pre = "Yang bukan " + T[p.x] + " masih bisa saja " + T[p.y] + ". "; });
      return "Belum pasti. " + pre + "Premis masih memungkinkan " + neg + ".";
    });
  }
  function negLit(f) { return L(f.v, !f.neg); }
  function samaF(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function alasanProp(form, P, opsi, keyTxt) {
    var cands = propCandidates(form);
    return opsi.map(function (o) {
      if (o === keyTxt) return null;
      if (o === TIDAK) return ADA_KESIMPULAN;
      var f = cands.filter(function (c) { return psent(c, P) === o; })[0];
      if (!f) return null;
      var bisa = mungkin(form.p, f, PMODELS, ptruth), neg;
      if (f.t === "lit") neg = ptext(negLit(f), P);
      else { var nb = negLit(f.b); neg = ptext(f.a, P) + (f.a.neg !== nb.neg ? ", tetapi " : " dan ") + ptext(nb, P); }
      if (!bisa) return "Pasti salah. Premis justru memastikan " + neg + ".";
      var pre = "", R = /^HS/.test(form.id) ? IMP(L(0), L(2)) : form.id === "DS" ? null : form.p[0];   // R: hubungan "jika p maka q" yang benar (keduanya tanpa "tidak")
      if (f.t === "imp" && R) {
        var q = R.b.v === 2 ? "r" : "q";
        if (samaF(f, IMP(R.b, R.a))) pre = "Pilihan ini membalik urutan \"jika … maka …\" (dari \"jika p maka " + q + "\" menjadi \"jika " + q + " maka p\"). ";
        else if (samaF(f, IMP(negLit(R.a), negLit(R.b)))) pre = "Pilihan ini hanya menambahkan \"tidak\" pada kedua bagian. Yang setara dengan \"jika p maka " + q + "\" adalah \"jika tidak " + q + " maka tidak p\". ";
      } else if (f.t === "lit") form.p.forEach(function (g) {
        if (g.t !== "imp") return;
        if (samaF(f, g.a) && form.p.some(function (h) { return samaF(h, g.b); })) pre = "Bagian \"maka\" terjadi tidak berarti bagian \"jika\" pasti terjadi. ";
        if (samaF(f, negLit(g.b)) && form.p.some(function (h) { return samaF(h, negLit(g.a)); })) pre = "Bagian \"jika\" tidak terjadi tidak berarti bagian \"maka\" pasti tidak terjadi. ";
      });
      return "Belum pasti. " + pre + "Premis masih memungkinkan " + neg + ".";
    });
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
    return { pola: "kat_" + form.id, level: form.level, premis: givenTxt, opsi: opsi, kunci: opsi.indexOf(keyTxt), bahas: cap(fill(form.e)), cek: { t: "kat", terms: T, nama: form.ind ? nama : null }, salah: alasanKat(form, T, nama, opsi, keyTxt, mI) };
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
    return { pola: "prop_" + form.id, level: form.level, premis: given, opsi: opsi, kunci: opsi.indexOf(keyTxt), bahas: bahas, cek: { t: "prop", props: P }, salah: alasanProp(form, P, opsi, keyTxt) };
  }

  /* ---- v1.12: silogisme proposisi dengan rangkaian sebab-akibat yang masuk akal (ruang seed ≥ 2e9) ----
     Versi lama menyambung dua kejadian acak ("Jika pelatihan diadakan, maka jalan menjadi licin"), sehingga
     kalimatnya janggal walaupun logikanya benar. Seed lama tetap memakai versi lama agar riwayat tidak berubah. */
  var NS_SIL4 = 2e9;
  function PP(a, b) { return [a, b]; }
  var RANTAI = [
    [PP("hujan turun deras", "hujan tidak turun deras"), PP("sungai meluap", "sungai tidak meluap"), PP("jalan desa terendam", "jalan desa tidak terendam")],
    [PP("listrik padam", "listrik tidak padam"), PP("server kantor mati", "server kantor tidak mati"), PP("layanan daring terhenti", "layanan daring tidak terhenti")],
    [PP("anggaran disetujui", "anggaran tidak disetujui"), PP("jembatan diperbaiki", "jembatan tidak diperbaiki"), PP("distribusi hasil panen lancar", "distribusi hasil panen tidak lancar")],
    [PP("Rina berangkat sebelum pukul 06.00", "Rina tidak berangkat sebelum pukul 06.00"), PP("Rina tiba sebelum rapat dimulai", "Rina tidak tiba sebelum rapat dimulai"), PP("Rina memimpin rapat", "Rina tidak memimpin rapat")],
    [PP("harga pupuk naik", "harga pupuk tidak naik"), PP("biaya tanam meningkat", "biaya tanam tidak meningkat"), PP("harga beras naik", "harga beras tidak naik")],
    [PP("pelatihan diadakan", "pelatihan tidak diadakan"), PP("pegawai menguasai aplikasi baru", "pegawai tidak menguasai aplikasi baru"), PP("layanan menjadi lebih cepat", "layanan tidak menjadi lebih cepat")],
    [PP("stok obat cukup", "stok obat tidak cukup"), PP("puskesmas melayani semua pasien", "puskesmas tidak melayani semua pasien"), PP("warga merasa puas", "warga tidak merasa puas")],
    [PP("data diperbarui", "data tidak diperbarui"), PP("laporan dapat disusun", "laporan tidak dapat disusun"), PP("rapat evaluasi dilaksanakan", "rapat evaluasi tidak dilaksanakan")],
    [PP("Dodi lulus seleksi administrasi", "Dodi tidak lulus seleksi administrasi"), PP("Dodi mendapat kartu ujian", "Dodi tidak mendapat kartu ujian"), PP("Dodi mengikuti SKD", "Dodi tidak mengikuti SKD")],
    [PP("kemarau berlangsung panjang", "kemarau tidak berlangsung panjang"), PP("debit air waduk turun", "debit air waduk tidak turun"), PP("pasokan air bersih berkurang", "pasokan air bersih tidak berkurang")],
    [PP("jalan menjadi licin", "jalan tidak menjadi licin"), PP("pengendara mengurangi kecepatan", "pengendara tidak mengurangi kecepatan"), PP("waktu tempuh bertambah", "waktu tempuh tidak bertambah")],
    [PP("kantor buka pada hari Sabtu", "kantor tidak buka pada hari Sabtu"), PP("antrean hari Senin berkurang", "antrean hari Senin tidak berkurang"), PP("pelayanan hari Senin lebih cepat", "pelayanan hari Senin tidak lebih cepat")],
    [PP("Budi lembur", "Budi tidak lembur"), PP("laporan selesai hari ini", "laporan tidak selesai hari ini"), PP("laporan dikirim besok pagi", "laporan tidak dikirim besok pagi")],
    [PP("panen padi berhasil", "panen padi tidak berhasil"), PP("stok beras desa aman", "stok beras desa tidak aman"), PP("harga beras di desa stabil", "harga beras di desa tidak stabil")],
    [PP("sinyal internet stabil", "sinyal internet tidak stabil"), PP("ujian daring berjalan lancar", "ujian daring tidak berjalan lancar"), PP("nilai diumumkan tepat waktu", "nilai tidak diumumkan tepat waktu")],
    [PP("Sari mengikuti pelatihan", "Sari tidak mengikuti pelatihan"), PP("Sari memperoleh sertifikat", "Sari tidak memperoleh sertifikat"), PP("Sari dapat mengajukan kenaikan jabatan", "Sari tidak dapat mengajukan kenaikan jabatan")],
    [PP("sekolah menerapkan jam literasi", "sekolah tidak menerapkan jam literasi"), PP("minat baca siswa meningkat", "minat baca siswa tidak meningkat"), PP("nilai bahasa siswa membaik", "nilai bahasa siswa tidak membaik")],
    [PP("pasar dibersihkan setiap hari", "pasar tidak dibersihkan setiap hari"), PP("pasar terlihat rapi", "pasar tidak terlihat rapi"), PP("pengunjung pasar bertambah", "pengunjung pasar tidak bertambah")],
    [PP("bibit unggul tersedia", "bibit unggul tidak tersedia"), PP("hasil panen jagung meningkat", "hasil panen jagung tidak meningkat"), PP("pendapatan petani naik", "pendapatan petani tidak naik")],
    [PP("aplikasi antrean diterapkan", "aplikasi antrean tidak diterapkan"), PP("waktu tunggu pasien berkurang", "waktu tunggu pasien tidak berkurang"), PP("keluhan pasien menurun", "keluhan pasien tidak menurun")],
    [PP("dokumen persyaratan lengkap", "dokumen persyaratan tidak lengkap"), PP("berkas diverifikasi", "berkas tidak diverifikasi"), PP("izin usaha diterbitkan", "izin usaha tidak diterbitkan")],
    [PP("Fajar mengikuti bimbingan belajar", "Fajar tidak mengikuti bimbingan belajar"), PP("Fajar memahami materi TIU", "Fajar tidak memahami materi TIU"), PP("nilai TIU Fajar naik", "nilai TIU Fajar tidak naik")],
    [PP("jalur bus diperpanjang", "jalur bus tidak diperpanjang"), PP("warga beralih ke angkutan umum", "warga tidak beralih ke angkutan umum"), PP("kemacetan berkurang", "kemacetan tidak berkurang")],
    [PP("bantuan alat tangkap disalurkan", "bantuan alat tangkap tidak disalurkan"), PP("nelayan melaut lebih jauh", "nelayan tidak melaut lebih jauh"), PP("tangkapan ikan bertambah", "tangkapan ikan tidak bertambah")]
  ];
  var PILIHAN = [   // dua kemungkinan yang wajar untuk bentuk "p atau q"
    [PP("rapat diadakan secara daring", "rapat tidak diadakan secara daring"), PP("rapat diadakan di aula kantor", "rapat tidak diadakan di aula kantor")],
    [PP("Andi berangkat dengan kereta", "Andi tidak berangkat dengan kereta"), PP("Andi berangkat dengan bus", "Andi tidak berangkat dengan bus")],
    [PP("dana dipakai untuk perbaikan jalan", "dana tidak dipakai untuk perbaikan jalan"), PP("dana dipakai untuk saluran irigasi", "dana tidak dipakai untuk saluran irigasi")],
    [PP("pelatihan dilaksanakan pada bulan Mei", "pelatihan tidak dilaksanakan pada bulan Mei"), PP("pelatihan dilaksanakan pada bulan Juni", "pelatihan tidak dilaksanakan pada bulan Juni")],
    [PP("laporan dikirim melalui surel", "laporan tidak dikirim melalui surel"), PP("laporan diantar langsung ke kantor", "laporan tidak diantar langsung ke kantor")],
    [PP("Sinta melamar formasi analis kebijakan", "Sinta tidak melamar formasi analis kebijakan"), PP("Sinta melamar formasi pranata komputer", "Sinta tidak melamar formasi pranata komputer")],
    [PP("kegiatan dibiayai APBD", "kegiatan tidak dibiayai APBD"), PP("kegiatan dibiayai dana desa", "kegiatan tidak dibiayai dana desa")],
    [PP("Wulan cuti pada hari Jumat", "Wulan tidak cuti pada hari Jumat"), PP("Wulan cuti pada hari Senin", "Wulan tidak cuti pada hari Senin")]
  ];
  function makeSilogismePropV4(r) {
    var form = pick(r, PROP_FORMS), P;
    if (form.id === "DS") P = pick(r, PILIHAN).concat([["", ""]]);
    else { var ch = pick(r, RANTAI), tiga = /HS/.test(form.id); P = tiga ? ch.slice() : (r() < 0.5 ? [ch[0], ch[1], ["", ""]] : [ch[1], ch[2], ["", ""]]); }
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
    var tiga = JSON.stringify(form.p).indexOf('"v":2') >= 0;
    var bahas = form.e + " Di soal ini: p = \"" + P[0][0] + "\", q = \"" + P[1][0] + "\"" + (tiga ? ", r = \"" + P[2][0] + "\"" : "") + ".";
    return { pola: "prop_" + form.id, level: form.level, premis: given, opsi: opsi, kunci: opsi.indexOf(keyTxt), bahas: bahas, cek: { t: "prop", props: P.filter(function (x) { return x[0]; }) }, salah: alasanProp(form, P, opsi, keyTxt) };
  }
  function makeSilogismeV4(seed) {
    var r = rng(seed * 2654435761 % 2147483647 + 11), s = r() < 0.5 ? makeSilogismeKat(r) : makeSilogismePropV4(r);
    if (!s) return null;
    var stem = s.premis.map(function (p, i) { return "Premis " + (i + 1) + ": " + p; }).join("\n") + "\n\nKesimpulan yang tepat adalah …";
    return { id: "GSL_" + s.pola + "_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 160), tes: "TIU", sub: "silogisme", level: s.level, gen: true, pola: s.pola,
      stem: stem, opsi: s.opsi, kunci: s.kunci, jawab: s.opsi[s.kunci], bahas: s.bahas, salah: s.salah, cek: s.cek };
  }
  function makeSilogisme(seed) {
    if (seed >= NS_SIL4) return makeSilogismeV4(seed - NS_SIL4);
    var r = rng(seed * 2654435761 % 2147483647 + 5), s = r() < 0.55 ? makeSilogismeKat(r) : makeSilogismeProp(r);
    if (!s) return null;
    var stem = s.premis.map(function (p, i) { return "Premis " + (i + 1) + ": " + p; }).join("\n") + "\n\nKesimpulan yang tepat adalah …";
    return { id: "GSL_" + s.pola + "_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 160), tes: "TIU", sub: "silogisme", level: s.level, gen: true, pola: s.pola,
      stem: stem, opsi: s.opsi, kunci: s.kunci, jawab: s.opsi[s.kunci], bahas: s.bahas, salah: s.salah, cek: s.cek };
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
    var opsi, kunci, stem, bahas, extra = null, salah;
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
      // v1.16: alasan pengecoh tanpa memanggil r(); contoh urutan yang membantah diambil dari daftar kemungkinan
      salah = opsi.map(function (o) {
        if (o === keyT) return null;
        var c = maybe.concat(never).filter(function (x) { return ctext(x, X, N) === o; })[0]; if (!c) return null;
        var lawan = pool.filter(function (P) { return !holds(c, P); })[0];
        return pool.some(function (P) { return holds(c, P); }) ? "Belum pasti. Urutan " + order(lawan, N) + " memenuhi semua syarat, tetapi pernyataan ini salah pada urutan itu."
          : "Tidak mungkin benar. Tidak ada urutan yang memenuhi semua syarat sekaligus membuat pernyataan ini benar.";
      });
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
      stem: stem, opsi: opsi, kunci: kunci, jawab: opsi[kunci], bahas: bahas, salah: salah, cek: { t: X.id, nama: N } };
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
    var opsi, kunci, stem, bahas, pola, salah;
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
      salah = opsi.map(function (o) {   // v1.16: alasan pengecoh tanpa memanggil r()
        if (o === keyT) return null;
        var c = maybe.concat(never).filter(function (x) { return mText(x, N) === o; })[0]; if (!c) return null;
        var lawan = pool.filter(function (P) { return !mHolds(c, P); })[0];
        return pool.some(function (P) { return mHolds(c, P); }) ? "Belum pasti. Susunan " + urut(lawan, 0) + " (ditelusuri ke arah kanan) memenuhi semua syarat, tetapi pernyataan ini salah pada susunan itu."
          : "Tidak mungkin benar. Tidak ada susunan yang memenuhi semua syarat sekaligus membuat pernyataan ini benar.";
      });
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
      stem: stem, opsi: opsi, kunci: kunci, jawab: opsi[kunci], bahas: bahas, salah: salah, cek: { t: "melingkar", nama: N } };
  }

  /* ================= v1.13: JUJUR–BOHONG (ruang seed ≥ 3e9) =================
     Lima orang memberi satu pernyataan; hanya satu pelaku. Syaratnya "hanya satu yang jujur" atau "hanya satu
     yang berbohong". Semua kemungkinan pelaku diuji; soal dipakai hanya jika pelakunya tunggal. */
  var JB = [
    { id: "berkas", act: "mengambil berkas itu", intro: function (N) { return "Sebuah berkas penting hilang dari ruang arsip. Lima pegawai, yaitu " + daftar(N) + ", dimintai keterangan. Hanya satu di antara mereka yang mengambil berkas itu."; } },
    { id: "ac", act: "lupa mematikan pendingin ruangan", intro: function (N) { return "Pendingin ruangan kantor menyala sepanjang malam. Lima pegawai yang terakhir pulang, yaitu " + daftar(N) + ", dimintai keterangan. Hanya satu di antara mereka yang lupa mematikan pendingin ruangan."; } },
    { id: "juara", act: "menjadi juara pertama", intro: function (N) { return "Lima peserta lomba inovasi pelayanan publik, yaitu " + daftar(N) + ", membicarakan hasil lomba. Hanya satu di antara mereka yang menjadi juara pertama."; } },
    { id: "kunci", act: "membawa kunci ruang server", intro: function (N) { return "Kunci ruang server tidak dikembalikan ke tempatnya. Lima petugas piket, yaitu " + daftar(N) + ", dimintai keterangan. Hanya satu di antara mereka yang membawa kunci ruang server."; } }
  ];
  function daftar(N) { return N.slice(0, -1).join(", ") + ", dan " + N[N.length - 1]; }
  function jbNilai(S, c) {           // nilai benar/salah tiap pernyataan jika c pelakunya
    var v = S.map(function (st, i) {
      if (st.t === "tuduh") return c === st.x;
      if (st.t === "bukan") return c !== st.x;
      if (st.t === "saya") return c !== i;
      if (st.t === "atau") return c === st.x || c === st.y;
      return null;
    });
    S.forEach(function (st, i) { if (st.t === "bohong") v[i] = !v[st.y]; });
    return v;
  }
  function jbTeks(st, X, N) {
    if (st.t === "tuduh") return N[st.x] + " yang " + X.act + ".";
    if (st.t === "bukan") return "Bukan " + N[st.x] + " yang " + X.act + ".";
    if (st.t === "saya") return "Bukan saya yang " + X.act + ".";
    if (st.t === "atau") return "Yang " + X.act + " adalah " + N[st.x] + " atau " + N[st.y] + ".";
    return N[st.y] + " berbohong.";
  }
  /* Isyarat permukaan yang bisa dipakai menebak tanpa menguji semua kemungkinan:
     0 paling sering dituduh, 1 paling sering disebut "bukan X", 2 paling sering disebut berbohong, 3 paling sering disebut,
     4 berkata "bukan saya", 5 berkata "X berbohong", 6 menuduh orang lain, 7 paling jarang disebut.
     Nilai = bagian isyarat itu yang mengenai kunci (seri dibagi rata). */
  function jbIsyarat(S, k, pakai) {
    var ukur = [
      function (st) { return st.t === "tuduh" ? [st.x] : []; },
      function (st) { return st.t === "bukan" ? [st.x] : []; },
      function (st) { return st.t === "bohong" ? [st.y] : []; },
      function (st) { return st.t === "atau" ? [st.x, st.y] : st.t === "saya" ? [] : [st.x != null ? st.x : st.y]; },
      function (st, i) { return st.t === "saya" ? [i] : []; },
      function (st, i) { return st.t === "bohong" ? [i] : []; },
      function (st, i) { return st.t === "tuduh" ? [i] : []; }
    ];
    return Math.max.apply(null, pakai.map(function (h) {
      var sk = [0, 0, 0, 0, 0]; S.forEach(function (st, i) { ukur[h === 7 ? 3 : h](st, i).forEach(function (j) { sk[j]++; }); });
      if (h === 7) sk = sk.map(function (x) { return -x; });
      var mx = Math.max.apply(null, sk); return (h === 7 || mx > 0) && sk[k] === mx ? 1 / sk.filter(function (x) { return x === mx; }).length : 0;
    }));
  }
  // isyarat yang searah dengan logika tiap jenis soal (q, syarat)
  var JB_ISYARAT = { "0J": [1, 4, 7], "0B": [0, 3, 5], "1J": [2, 3, 4, 5], "1B": [2, 3, 5, 6] };
  function makeJujurBohong(seed) {
    var r = rng((seed - 3e9) * 40531 + 29), X = pick(r, JB), N = shuffle(ORANG.slice(), r).slice(0, 5), n = 5;
    var jujur1 = r() < 0.5, q = ri(r, 0, 1), S = null, sol = null;
    for (var tries = 0; tries < 400 && !S; tries++) {
      var T = [], nb = 0, na = 0;
      for (var i = 0; i < n; i++) {
        var u = r(), lain = [0, 1, 2, 3, 4].filter(function (k) { return k !== i; });
        if (u < 0.28) T.push({ t: "tuduh", x: pick(r, lain) });
        else if (u < 0.46) T.push({ t: "bukan", x: pick(r, lain) });
        else if (u < 0.70) T.push({ t: "saya" });
        else if (u < 0.80 && na < 1) { var xy = shuffle(lain.slice(), r).slice(0, 2).sort(); T.push({ t: "atau", x: xy[0], y: xy[1] }); na++; }
        else if (nb < 2) { T.push({ t: "bohong", y: -1 }); nb++; }
        else T.push({ t: "saya" });
      }
      var ok = true;
      T.forEach(function (st, i) {
        if (st.t !== "bohong") return;
        var cal = [0, 1, 2, 3, 4].filter(function (k) { return k !== i && T[k].t !== "bohong"; });
        if (!cal.length) ok = false; else st.y = pick(r, cal);
      });
      if (!ok) continue;
      var jenis = {}; T.forEach(function (st) { jenis[st.t] = 1; });
      if (Object.keys(jenis).length < 3) continue;                      // minimal tiga bentuk pernyataan
      if (T.filter(function (st) { return st.t === "saya"; }).length > 2) continue;
      var cocok = [];
      for (var c = 0; c < n; c++) { var v = jbNilai(T, c), b = v.filter(Boolean).length; if (jujur1 ? b === 1 : b === n - 1) cocok.push(c); }
      if (cocok.length !== 1) continue;
      var V0 = jbNilai(T, cocok[0]), kIdx = q === 0 ? cocok[0] : V0.indexOf(jujur1);
      if (r() < 2.5 * jbIsyarat(T, kIdx, JB_ISYARAT[q + (jujur1 ? "J" : "B")]) - 0.5) continue;                  // kunci jangan mudah ditunjuk satu isyarat permukaan
      S = T; sol = cocok[0];
    }
    if (!S) return null;
    var V = jbNilai(S, sol), kunciOrang = V.indexOf(jujur1);       // satu-satunya yang jujur / berbohong
    var stem = X.intro(N) + "\n\n" + S.map(function (st, i) { return "• " + N[i] + ": “" + jbTeks(st, X, N) + "”"; }).join("\n") + "\n\n" +
      "Jika diketahui hanya satu orang yang " + (jujur1 ? "berkata jujur" : "berbohong") + ", " + (q === 0 ? "siapa yang " + X.act + "?" : "siapa yang " + (jujur1 ? "berkata jujur" : "berbohong") + "?");
    var kunciNama = q === 0 ? N[sol] : N[kunciOrang];
    var opsi = shuffle(N.slice(), r), kunci = opsi.indexOf(kunciNama);
    function namaBenar(v) { return N.filter(function (_, i) { return v[i]; }); }
    function namaSalah(v) { return N.filter(function (_, i) { return !v[i]; }); }
    var uji = N.map(function (nm, c) {
      var v = jbNilai(S, c), B = namaBenar(v), Sl = namaSalah(v);
      return jujur1 ? "Jika " + nm + " yang " + X.act + ", pernyataan yang benar " + (B.length ? "ada " + B.length + " (" + B.join(", ") + ")" : "tidak ada") + "."
        : "Jika " + nm + " yang " + X.act + ", pernyataan yang salah " + (Sl.length ? "ada " + Sl.length + " (" + Sl.join(", ") + ")" : "tidak ada") + ".";
    });
    var salah = opsi.map(function (nm) {
      if (nm === kunciNama) return "";
      var i = N.indexOf(nm);
      if (q === 0) return uji[i].replace(/\.$/, "") + ", padahal seharusnya tepat satu.";
      return "Pernyataan " + nm + " " + (V[i] ? "benar" : "salah") + " karena yang " + X.act + " adalah " + N[sol] + "; yang " + (jujur1 ? "jujur" : "berbohong") + " hanya " + N[kunciOrang] + ".";
    });
    var pasangan = null;
    for (var a = 0; a < n && !pasangan; a++) for (var b2 = a + 1; b2 < n && !pasangan; b2++) {
      var A = S[a], Bq = S[b2], lawan = (A.t === "tuduh" && Bq.t === "bukan" && A.x === Bq.x) || (A.t === "bukan" && Bq.t === "tuduh" && A.x === Bq.x) ||
        (A.t === "bohong" && A.y === b2) || (Bq.t === "bohong" && Bq.y === a);
      if (lawan) pasangan = [N[a], N[b2]];
    }
    var bahas = "Uji kelima kemungkinan satu per satu:\n" + uji.map(function (u) { return "• " + u; }).join("\n") + "\nHanya jika " + N[sol] + " yang " + X.act + ", " + (jujur1 ? "tepat satu pernyataan benar, yaitu milik " + N[kunciOrang] : "tepat satu pernyataan salah, yaitu milik " + N[kunciOrang]) + ". Jadi jawabannya " + kunciNama + "." +
      (pasangan ? " Kiat: pernyataan " + pasangan[0] + " dan " + pasangan[1] + " saling bertentangan, jadi tepat satu di antaranya benar. " + (jujur1 ? "Karena hanya satu yang jujur, tiga orang lainnya pasti berbohong; mulai dari situ." : "Karena hanya satu yang berbohong, tiga orang lainnya pasti jujur; mulai dari situ.") : " Kiat: tidak ada jalan pintas di sini, jadi uji lima kemungkinan dengan cepat; cukup hitung pernyataan yang " + (jujur1 ? "benar" : "salah") + ".");
    return { id: "GAN3_jujur_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 220), tes: "TIU", sub: "analitis", level: 3, gen: true, pola: "jujur_q" + q,
      stem: stem, opsi: opsi, kunci: kunci, salah: salah, bahas: bahas };
  }

  /* ================= v1.14: ANALITIS DUA DIMENSI (ruang seed ≥ 5e9) =================
     Lima pegawai, lima kota, Senin–Jumat: setiap orang punya satu hari dan satu kota. Semua 120 × 120 pasangan
     susunan diuji. Soal dipakai bila memuat syarat hari, syarat kota, dan minimal satu syarat yang menghubungkan
     keduanya (jadi tidak bisa dipecah menjadi dua soal kecil), dengan 5–7 syarat setelah syarat berlebih dibuang. */
  var KOTA2 = ["Medan", "Makassar", "Surabaya", "Bandung", "Palembang", "Pontianak", "Manado", "Kupang", "Ambon", "Padang", "Mataram", "Jayapura"];
  var HARI2 = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  var P5 = null, P5I = null;
  function siapP5() { if (P5) return; P5 = perms(5); P5I = P5.map(function (P) { var q = []; P.forEach(function (v, i) { q[v] = i; }); return q; }); }
  function dd2Holds(c, di, ki) {
    var D = P5[di], K = P5[ki], KI = P5I[ki];
    switch (c.t) {
      case "hari": return D[c.a] === c.d;
      case "bukanhari": return D[c.a] !== c.d;
      case "kota": return K[c.a] === c.k;
      case "bukankota": return K[c.a] !== c.k;
      case "kotahari": return D[KI[c.k]] === c.d;
      case "kotabukanhari": return D[KI[c.k]] !== c.d;
      case "sebelum": return D[c.a] < D[c.b];
      case "tepat": return D[c.b] === D[c.a] + 1;
      case "kotasebelum": return D[KI[c.k]] < D[KI[c.k2]];
      case "kotatepat": return D[KI[c.k]] === D[c.a] + 1;
    }
  }
  function dd2Teks(c, N, KT) {
    switch (c.t) {
      case "hari": return N[c.a] + " bertugas pada hari " + HARI2[c.d] + ".";
      case "bukanhari": return N[c.a] + " tidak bertugas pada hari " + HARI2[c.d] + ".";
      case "kota": return N[c.a] + " bertugas ke " + KT[c.k] + ".";
      case "bukankota": return N[c.a] + " tidak bertugas ke " + KT[c.k] + ".";
      case "kotahari": return "Petugas ke " + KT[c.k] + " bertugas pada hari " + HARI2[c.d] + ".";
      case "kotabukanhari": return "Petugas ke " + KT[c.k] + " tidak bertugas pada hari " + HARI2[c.d] + ".";
      case "sebelum": return N[c.a] + " bertugas lebih awal daripada " + N[c.b] + ".";
      case "tepat": return N[c.a] + " bertugas tepat sehari sebelum " + N[c.b] + ".";
      case "kotasebelum": return "Petugas ke " + KT[c.k] + " bertugas lebih awal daripada petugas ke " + KT[c.k2] + ".";
      case "kotatepat": return "Petugas ke " + KT[c.k] + " bertugas tepat sehari setelah " + N[c.a] + ".";
    }
  }
  function dd2Bits(c) { var b = new Uint8Array(14400); for (var i = 0; i < 120; i++) for (var j = 0; j < 120; j++) if (dd2Holds(c, i, j)) b[i * 120 + j] = 1; return b; }
  function dd2Subsets(n, maks) { var out = []; (function go(st, cur) { if (cur.length) out.push(cur.slice()); if (cur.length === maks) return; for (var i = st; i < n; i++) { cur.push(i); go(i + 1, cur); cur.pop(); } })(0, []); return out.sort(function (x, y) { return x.length - y.length; }); }
  function dd2Tersirat(xb, CB, maks) {        // apakah x sudah pasti dari gabungan paling banyak `maks` syarat
    return dd2Subsets(CB.length, maks).some(function (S) { for (var t = 0; t < 14400; t++) { var ok = 1; for (var u = 0; u < S.length; u++) if (!CB[S[u]][t]) { ok = 0; break; } if (ok && !xb[t]) return false; } return true; });
  }
  function dd2Bentrok(hb, CB) {               // himpunan syarat terkecil (≤3) yang tidak bisa dipenuhi bersama hipotesis
    var SS = dd2Subsets(CB.length, 3);
    for (var z = 0; z < SS.length; z++) { var S = SS[z], ada = false; for (var t = 0; t < 14400 && !ada; t++) { if (!hb[t]) continue; var ok = 1; for (var u = 0; u < S.length; u++) if (!CB[S[u]][t]) { ok = 0; break; } if (ok) ada = true; } if (!ada) return S; }
    return null;
  }
  /* Isyarat "paling sering/paling jarang disebut di syarat": nilai = bagian isyarat terkuat yang mengenai kunci. */
  function dd2Sebutan(C) {
    var o = { p: [0, 0, 0, 0, 0], k: [0, 0, 0, 0, 0], d: [0, 0, 0, 0, 0] };
    C.forEach(function (c) { if (c.a != null) o.p[c.a]++; if (c.b != null) o.p[c.b]++; if (c.k != null) o.k[c.k]++; if (c.k2 != null) o.k[c.k2]++; if (c.d != null) o.d[c.d]++; });
    return o;
  }
  function dd2Isyarat(skor, kunci) {
    return Math.max.apply(null, [1, -1].map(function (sg) {
      var v = skor.map(function (x) { return sg * x; }), mx = Math.max.apply(null, v), top = v.filter(function (x) { return x === mx; }).length;
      return v[kunci] === mx ? 1 / top : 0;
    }));
  }
  var DD2_HARI = { hari: 1, bukanhari: 1, sebelum: 1, tepat: 1 }, DD2_KOTA = { kota: 1, bukankota: 1 }, DD2_SILANG = { kotahari: 1, kotabukanhari: 1, kotasebelum: 1, kotatepat: 1 };
  function makeDuaDimensi(seed) {
    siapP5();
    var r = rng((seed - 5e9) * 40559 + 31), N = shuffle(ORANG.slice(), r).slice(0, 5), KT = shuffle(KOTA2.slice(), r).slice(0, 5);
    var sd = Math.floor(r() * 120), sk = Math.floor(r() * 120), D = P5[sd], K = P5[sk], KI = P5I[sk];
    var q = r() < 0.6 ? 0 : 1, jenisTanya = ri(r, 0, 2);   // q0: 0 kota seseorang, 1 siapa ke kota, 2 hari petugas kota
    var tA = ri(r, 0, 4), tK = ri(r, 0, 4);
    function jawabDari(di, ki) { return jenisTanya === 0 ? P5[ki][tA] : jenisTanya === 1 ? P5I[ki][tK] : P5[di][P5I[ki][tK]]; }
    var pool = []; for (var i = 0; i < 120; i++) for (var j = 0; j < 120; j++) pool.push([i, j]);
    var C = [];
    function acak() {
      var u = r(), a = ri(r, 0, 4), b = ri(r, 0, 4), k = ri(r, 0, 4), k2 = ri(r, 0, 4), d = ri(r, 0, 4);
      if (u < 0.10) return { t: "hari", a: a, d: D[a] };
      if (u < 0.20) return D[a] === d ? null : { t: "bukanhari", a: a, d: d };
      if (u < 0.30) return { t: "kota", a: a, k: K[a] };
      if (u < 0.42) return K[a] === k ? null : { t: "bukankota", a: a, k: k };
      if (u < 0.52) return { t: "kotahari", k: k, d: D[KI[k]] };
      if (u < 0.60) return D[KI[k]] === d ? null : { t: "kotabukanhari", k: k, d: d };
      if (u < 0.72) { if (a === b) return null; return D[a] < D[b] ? { t: "sebelum", a: a, b: b } : { t: "sebelum", a: b, b: a }; }
      if (u < 0.82) { if (a === b) return null; return D[b] === D[a] + 1 ? { t: "tepat", a: a, b: b } : D[a] === D[b] + 1 ? { t: "tepat", a: b, b: a } : null; }
      if (u < 0.92) { if (k === k2) return null; return D[KI[k]] < D[KI[k2]] ? { t: "kotasebelum", k: k, k2: k2 } : { t: "kotasebelum", k: k2, k2: k }; }
      if (KI[k] === a) return null;
      return D[KI[k]] === D[a] + 1 ? { t: "kotatepat", k: k, a: a } : null;
    }
    function selesai() {
      if (C.length < 5) return false;
      if (q === 0) { var w = {}; for (var x = 0; x < pool.length; x++) { w[jawabDari(pool[x][0], pool[x][1])] = 1; if (Object.keys(w).length > 1) return false; } return true; }
      return pool.length >= 2 && pool.length <= 6;
    }
    for (var g = 0; g < 300 && C.length < 9 && !selesai(); g++) {
      var c = acak(); if (!c) continue;
      var np = pool.filter(function (P) { return dd2Holds(c, P[0], P[1]); });
      if (np.length === pool.length || (q === 1 && np.length < 2)) continue;
      C.push(c); pool = np;
    }
    if (!selesai()) return null;
    // buang syarat berlebih (yang tidak lagi mempersempit kemungkinan), lalu cek ulang syarat bentuk soal
    for (var ci = C.length - 1; ci >= 0; ci--) {
      var rest = C.filter(function (x, jj) { return jj !== ci; }), cnt = 0;
      for (var i2 = 0; i2 < 120; i2++) for (var j2 = 0; j2 < 120; j2++) if (rest.every(function (x) { return dd2Holds(x, i2, j2); })) cnt++;
      if (cnt === pool.length) C = rest;
    }
    if (C.length < 5 || C.length > 7) return null;
    if (!C.some(function (x) { return DD2_HARI[x.t]; }) || !C.some(function (x) { return DD2_KOTA[x.t]; }) || !C.some(function (x) { return DD2_SILANG[x.t]; })) return null;
    shuffle(C, r);
    var intro = "Lima pegawai, yaitu " + daftar(N) + ", ditugaskan memantau program di lima kota yang berbeda, yaitu " + daftar(KT) + ". Setiap pegawai bertugas ke satu kota pada hari yang berbeda, dari Senin sampai Jumat.";
    var stemBase = intro + "\n\n" + C.map(function (x) { return "• " + dd2Teks(x, N, KT); }).join("\n") + "\n\n";
    function tabel(P) { var D2 = P5[P[0]], K2 = P5[P[1]], o = []; for (var i3 = 0; i3 < 5; i3++) o[D2[i3]] = HARI2[D2[i3]] + ": " + N[i3] + " (" + KT[K2[i3]] + ")"; return o.join("; "); }
    var opsi, kunci, stem, bahas, salah;
    var CB = C.map(dd2Bits);
    function langgar(hip) {   // kalimat alasan: syarat-syarat paling sedikit yang bertentangan dengan pilihan ini
      var S = dd2Bentrok(dd2Bits(hip), CB);
      if (!S) return "Kalau ini benar, gabungan beberapa syarat tidak bisa dipenuhi sekaligus.";
      var tk = S.map(function (z) { return "“" + dd2Teks(C[z], N, KT).replace(/\.$/, "") + "”"; });
      return "Bertentangan dengan " + (tk.length === 1 ? "syarat " + tk[0] : "gabungan syarat " + tk.slice(0, -1).join(", ") + " dan " + tk[tk.length - 1]) + ".";
    }
    if (q === 0) {
      var ans = jawabDari(pool[0][0], pool[0][1]), daftarOpsi, teksKunci, tanya, hipo;
      if (jenisTanya === 0) { daftarOpsi = KT.slice(); teksKunci = KT[ans]; tanya = "Ke kota mana " + N[tA] + " bertugas?"; hipo = function (v) { return { t: "kota", a: tA, k: KT.indexOf(v) }; }; }
      else if (jenisTanya === 1) { daftarOpsi = N.slice(); teksKunci = N[ans]; tanya = "Siapa yang bertugas ke " + KT[tK] + "?"; hipo = function (v) { return { t: "kota", a: N.indexOf(v), k: tK }; }; }
      else { daftarOpsi = HARI2.slice(); teksKunci = HARI2[ans]; tanya = "Pada hari apa petugas ke " + KT[tK] + " bertugas?"; hipo = function (v) { return { t: "kotahari", k: tK, d: HARI2.indexOf(v) }; }; }
      if (dd2Tersirat(dd2Bits(hipo(teksKunci)), CB, 2)) return null;   // jawaban tidak boleh langsung didapat dari satu atau dua syarat
      opsi = jenisTanya === 2 ? daftarOpsi : shuffle(daftarOpsi, r); kunci = opsi.indexOf(teksKunci); stem = stemBase + tanya;
      var sb0 = dd2Sebutan(C), skor0 = opsi.map(function (v) { return jenisTanya === 0 ? sb0.k[KT.indexOf(v)] : jenisTanya === 1 ? sb0.p[N.indexOf(v)] : sb0.d[HARI2.indexOf(v)]; });
      if (jenisTanya === 2 && r() < 1.2 * dd2Isyarat(skor0, kunci) - 0.4) return null;   // hanya pertanyaan hari; jenis lain sudah di bawah batas tanpa saringan
      salah = opsi.map(function (v) { return v === teksKunci ? "" : langgar(hipo(v)); });
      bahas = "Susunan yang memenuhi semua syarat" + (pool.length > 1 ? " (ada " + pool.length + " kemungkinan, tetapi yang ditanya selalu sama), misalnya" : "") + ": " + tabel(pool[0]) + ". Jadi jawabannya " + teksKunci + ".";
    } else {
      var tipe = pick(r, ["kota", "hari", "kotahari"]), semua = [];
      for (var x1 = 0; x1 < 5; x1++) for (var x2 = 0; x2 < 5; x2++) semua.push(tipe === "kota" ? { t: "kota", a: x1, k: x2 } : tipe === "hari" ? { t: "hari", a: x1, d: x2 } : { t: "kotahari", k: x1, d: x2 });
      var diberi = C.map(function (x) { return dd2Teks(x, N, KT); });
      var pasti = semua.filter(function (x) { return pool.every(function (P) { return dd2Holds(x, P[0], P[1]); }) && diberi.indexOf(dd2Teks(x, N, KT)) < 0 && !dd2Tersirat(dd2Bits(x), CB, 2); });
      var mungkin = semua.filter(function (x) { var n1 = pool.filter(function (P) { return dd2Holds(x, P[0], P[1]); }).length; return n1 > 0 && n1 < pool.length; });
      var tidak = semua.filter(function (x) { return !pool.some(function (P) { return dd2Holds(x, P[0], P[1]); }); });
      if (!pasti.length || mungkin.length < 3 || !tidak.length) return null;
      var kc = pick(r, pasti), pil = shuffle(mungkin, r).slice(0, 3).concat(shuffle(tidak, r).slice(0, 1)).concat([kc]);
      opsi = shuffle(pil.map(function (x) { return dd2Teks(x, N, KT); }), r); kunci = opsi.indexOf(dd2Teks(kc, N, KT)); stem = stemBase + "Pernyataan berikut yang pasti benar adalah …";
      var sb1 = dd2Sebutan(C), nilai1 = function (x) { return (x.a != null ? sb1.p[x.a] : 0) + (x.k != null ? sb1.k[x.k] : 0) + (x.d != null ? sb1.d[x.d] : 0); };
      var skor1 = opsi.map(function (t) { return nilai1(pil.filter(function (y) { return dd2Teks(y, N, KT) === t; })[0]); });
      if (r() < 1.6 * dd2Isyarat(skor1, kunci) - 0.4) return null;
      if (new Set(opsi).size !== 5) return null;
      salah = opsi.map(function (t, oi) {
        if (oi === kunci) return ""; var x = pil.filter(function (y) { return dd2Teks(y, N, KT) === t; })[0];
        var ada = pool.filter(function (P) { return dd2Holds(x, P[0], P[1]); }).length;
        return ada ? "Hanya benar di " + ada + " dari " + pool.length + " susunan yang mungkin, jadi belum pasti." : "Tidak benar di susunan mana pun yang memenuhi syarat.";
      });
      bahas = "Ada " + pool.length + " susunan yang memenuhi semua syarat, misalnya " + tabel(pool[0]) + " dan " + tabel(pool[1]) + ". Hanya “" + dd2Teks(kc, N, KT).replace(/\.$/, "") + "” yang benar di semua susunan itu.";
    }
    bahas += " Kiat: buat tabel lima baris (Senin–Jumat) dengan dua kolom, nama dan kota. Isi dulu syarat yang langsung menetapkan hari atau kota, lalu syarat \"tepat sehari\", baru syarat \"lebih awal\" dan \"tidak\".";
    return { id: "GAN5_duadimensi_" + stem.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 230), tes: "TIU", sub: "analitis", level: 3, gen: true, pola: "dua_dimensi_q" + q,
      stem: stem, opsi: opsi, kunci: kunci, jawab: opsi[kunci], salah: salah, bahas: bahas, cek: { t: "dua_dimensi", nama: N, kota: KT } };
  }
  function makeAnalitisAll(seed) {
    if (seed >= 5e9) return makeDuaDimensi(seed);                           // v1.14: analitis dua dimensi
    if (seed >= 3e9) return rng((seed - 3e9) * 7927 + 23)() < 0.5 ? makeJujurBohong(seed) : makeAnalitisAll(seed - 1.75e9);   // v1.13: separuh ruang v3 teka-teki jujur–bohong, separuh lagi soal v2 yang sama persis
    return seed >= 1e9 && rng((seed - 1e9) * 7919 + 17)() < 0.5 ? makeMelingkar(seed) : makeAnalitis(seed);
  }

  root.GEN_VERBAL = {
    silogisme: { make: makeSilogisme, v4: NS_SIL4, families: CAT_FORMS.map(function (f) { return "kat_" + f.id; }).concat(PROP_FORMS.map(function (f) { return "prop_" + f.id; })) },
    analitis: { make: makeAnalitisAll, v2: 1e9, v3: 3e9, v5: 5e9, families: ["tiba_q0", "tiba_q1", "tiba_q2", "jadwal_q0", "jadwal_q1", "jadwal_q2", "tinggi_q0", "tinggi_q1", "tinggi_q2", "melingkar_q0", "melingkar_q1", "melingkar_q2", "jujur_q0", "jujur_q1", "dua_dimensi_q0", "dua_dimensi_q1"] }
  };
})(typeof window !== "undefined" ? window : globalThis);
