/* Generator TIU figural: serial, analogi gambar, penalaran matriks (gambar SVG).
   Setiap gambar disusun dari atribut: bentuk, isi (kosong/arsir/penuh), jumlah titik, arah panah.
   Pengecoh berbeda dari kunci pada satu atribut yang diatur pola, jadi hanya kunci yang memenuhi semua aturan.
   Pemeriksa Python terpisah (tests/verifikasi_figural.py) menyimpulkan ulang aturannya dari gambar yang
   tampil dan menolak soal yang bisa ditafsirkan dengan dua jawaban berbeda. */
(function (root) {
  "use strict";
  function rng(seed) { var s = Math.abs(Math.floor(seed)) % 2147483647; if (s === 0) s = 31337; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var BENTUK = ["lingkaran", "segitiga", "persegi", "segilima", "segienam"], SISI = [0, 3, 4, 5, 6];
  var ISI = ["kosong", "arsir", "penuh"];
  var ARAH = { 0: "atas", 45: "kanan atas", 90: "kanan", 135: "kanan bawah", 180: "bawah", 225: "kiri bawah", 270: "kiri", 315: "kiri atas" };
  var POJOK = ["kiri atas", "kanan atas", "kanan bawah", "kiri bawah"], POJOK_XY = [[6, 6], [82, 6], [82, 82], [6, 82]];   // urutan searah jarum jam
  var uid = 0;
  function mod(a, m) { return ((a % m) + m) % m; }

  /* ---------- gambar satu sel (koordinat 0–100) ---------- */
  function polyPts(n, R) {
    var pts = [], start = n === 4 ? -135 : -90;
    for (var k = 0; k < n; k++) { var t = (start + 360 * k / n) * Math.PI / 180; pts.push((50 + R * Math.cos(t)).toFixed(1) + "," + (50 + R * Math.sin(t) + (n === 3 ? 6 : 0)).toFixed(1)); }
    return pts.join(" ");
  }
  var DOTS = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[0, -1], [-1, 0.8], [1, 0.8]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1.1], [1, -1.1], [-1, 0], [1, 0], [-1, 1.1], [1, 1.1]] };
  function cellSVG(a, x, y, s) {
    var id = "fh" + (++uid), sh = "", n = SISI[a.b], fill = a.i === 0 ? "none" : a.i === 1 ? "url(#" + id + ")" : "currentColor";
    var inner = a.i === 2 ? "var(--card,#fff)" : "currentColor";
    var defs = a.i === 1 ? '<defs><pattern id="' + id + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="2.2"/></pattern></defs>' : "";
    sh = n === 0 ? '<circle class="bs" data-s="0" cx="50" cy="50" r="38" fill="' + fill + '" stroke="currentColor" stroke-width="3"/>'
      : '<polygon class="bs" data-s="' + n + '" points="' + polyPts(n, n === 3 ? 46 : 42) + '" fill="' + fill + '" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>';
    var mid = n === 3 ? 58 : 50, inside = "";
    if (a.j) { var sc = n === 3 ? 8 : 11; DOTS[a.j].forEach(function (d) { inside += '<circle class="dt" cx="' + (50 + d[0] * sc).toFixed(1) + '" cy="' + (mid + d[1] * sc).toFixed(1) + '" r="' + (n === 3 ? 3.6 : 4.6) + '" fill="' + inner + '" stroke="' + (a.i === 1 ? "var(--card,#fff)" : "none") + '" stroke-width="1.6"/>'; }); }
    if (a.r != null) { var L = n === 3 ? 11 : 17; inside += '<g class="ar" data-r="' + a.r + '" transform="rotate(' + a.r + " 50 " + mid + ')"><path d="M50 ' + (mid + L) + " L50 " + (mid - L + 3) + " M" + (50 - 7) + " " + (mid - L + 10) + " L50 " + (mid - L) + " L" + (50 + 7) + " " + (mid - L + 10) + '" fill="none" stroke="' + inner + '" stroke-width="' + (a.i === 1 ? 5 : 4) + '" stroke-linecap="round" stroke-linejoin="round"/>' + (a.i === 1 ? '<path d="M50 ' + (mid + L) + " L50 " + (mid - L + 3) + " M" + (50 - 7) + " " + (mid - L + 10) + " L50 " + (mid - L) + " L" + (50 + 7) + " " + (mid - L + 10) + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : "") + "</g>"; }
    if (a.p != null) inside += '<rect class="mk" data-p="' + a.p + '" x="' + POJOK_XY[a.p][0] + '" y="' + POJOK_XY[a.p][1] + '" width="12" height="12" rx="2" fill="currentColor"/>';
    if (a.j && a.i === 1) inside = inside.replace(/fill="currentColor" stroke="var\(--card,#fff\)"/g, 'fill="currentColor" stroke="var(--card,#fff)"');
    return '<g class="sel" transform="translate(' + x + " " + y + ") scale(" + (s / 100) + ')">' + defs + sh + inside + "</g>";
  }
  function qBox(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s / 100) + ')"><rect x="6" y="6" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 6"/><text x="50" y="66" text-anchor="middle" font-size="46" font-weight="700" fill="currentColor" font-family="Archivo,Arial,sans-serif">?</text></g>'; }
  function wrap(w, h, body, label) { return '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>"; }
  function optSVG(a) { return wrap(100, 100, cellSVG(a, 0, 0, 100), desc(a)); }
  function desc(a) { return BENTUK[a.b] + " " + ISI[a.i] + (a.j ? ", " + a.j + " titik" : "") + (a.r != null ? ", panah ke " + ARAH[a.r] : "") + (a.p != null ? ", kotak kecil di pojok " + POJOK[a.p] : ""); }
  function same(a, b) { return a.b === b.b && a.i === b.i && a.j === b.j && a.r === b.r && a.p === b.p; }
  function clone(a) { var c = { b: a.b, i: a.i, j: a.j, r: a.r }; if (a.p != null) c.p = a.p; return c; }

  /* pengecoh: kunci dengan satu atribut diubah */
  function variants(key, attrs, r, extraVals) {
    var out = [];
    attrs.forEach(function (at) {
      var vals = at === "b" ? [0, 1, 2, 3, 4] : at === "i" ? [0, 1, 2] : at === "j" ? [1, 2, 3, 4, 5, 6] : at === "p" ? [0, 1, 2, 3] : [0, 45, 90, 135, 180, 225, 270, 315];
      if (extraVals && extraVals[at]) vals = extraVals[at].concat(vals);
      vals.forEach(function (v) { if (v === key[at]) return; var c = clone(key); c[at] = v; if (!out.some(function (o) { return same(o, c); })) out.push({ a: c, at: at }); });
    });
    return out;
  }
  function chooseOpts(r, key, cand, prefer) {
    var pool = [], seen = [key];
    // utamakan pengecoh dari atribut yang diatur pola, lalu sisanya; satu per atribut dulu supaya beragam
    var byAt = {}; cand.forEach(function (c) { (byAt[c.at] = byAt[c.at] || []).push(c); });
    Object.keys(byAt).forEach(function (k) { if (prefer && prefer[k]) byAt[k].sort(function (x, y) { return prefer[k](x.a) - prefer[k](y.a); }); else shuffle(byAt[k], r); });
    var keys = shuffle(Object.keys(byAt), r), round = 0;
    while (pool.length < 4 && round < 6) { keys.forEach(function (k) { var c = byAt[k][round]; if (c && pool.length < 4 && !seen.some(function (s) { return same(s, c.a); })) { pool.push(c.a); seen.push(c.a); } }); round++; }
    if (pool.length < 4) return null;
    var all = shuffle(pool.concat([key]), r);
    return { opsi: all, kunci: all.findIndex(function (o) { return same(o, key); }) };
  }

  /* ---------- SERIAL ---------- */
  function makeSerial(r) {
    var tipe = r() < 0.5 ? "r" : "j", level = ri(r, 1, 3), seq = [], i;
    var base = { b: ri(r, 0, 4), i: ri(r, 0, 2), j: tipe === "j" ? 1 : 0, r: tipe === "r" ? pick(r, [0, 45, 90, 135, 180, 225, 270, 315]) : null };
    if (tipe === "j" && base.b === 1) base.b = 2;                    // titik banyak tidak muat di segitiga kecil: pakai bentuk lain
    var stepR = pick(r, [45, 90, -45, -90, 135]), stepJ = pick(r, [1, -1]), j0 = stepJ > 0 ? ri(r, 1, 2) : ri(r, 5, 6);
    var rules = [tipe === "r" ? "r" : "j"];
    if (level >= 2) rules.push(pick(r, ["b", "i"]));
    if (level >= 3) rules.push(rules[1] === "b" ? "i" : "b");
    var cyc = {}, per = {};
    rules.forEach(function (at) {
      if (at === "b") { per.b = pick(r, [2, 3]); cyc.b = shuffle(tipe === "j" ? [0, 2, 3, 4] : [0, 1, 2, 3, 4], r).slice(0, per.b); }
      if (at === "i") { per.i = pick(r, [2, 3]); cyc.i = shuffle([0, 1, 2], r).slice(0, per.i); }
    });
    for (i = 0; i < 5; i++) {
      var c = clone(base);
      if (tipe === "r") c.r = mod(base.r + stepR * i, 360); else c.j = j0 + stepJ * i;
      if (cyc.b) c.b = cyc.b[i % per.b];
      if (cyc.i) c.i = cyc.i[i % per.i];
      seq.push(c);
    }
    var key = seq[4], attrs = ["b", "i", tipe === "r" ? "r" : "j"];
    var prefer = { r: function (a) { return Math.abs(mod(a.r - key.r + 180, 360) - 180); }, j: function (a) { return Math.abs(a.j - key.j); } };
    var o = chooseOpts(r, key, variants(key, attrs, r, { b: cyc.b, i: cyc.i, r: [seq[3].r, mod(key.r + stepR, 360), mod(key.r - stepR * 2, 360)].filter(function (x) { return x != null && !isNaN(x); }), j: [seq[3].j] }), prefer);
    if (!o) return null;
    var w = 5 * 110 - 10, body = seq.slice(0, 4).map(function (c, k) { return cellSVG(c, k * 110, 0, 100); }).join("") + qBox(4 * 110, 0, 100);
    var ex = [];
    if (tipe === "r") ex.push("panah berputar " + Math.abs(stepR) + "° " + (stepR > 0 ? "searah" : "berlawanan arah") + " jarum jam setiap langkah");
    else ex.push("jumlah titik " + (stepJ > 0 ? "bertambah" : "berkurang") + " satu setiap langkah");
    if (cyc.b) ex.push("bentuknya bergantian " + cyc.b.map(function (b) { return BENTUK[b]; }).join(" → ") + " lalu berulang");
    else ex.push("bentuknya tetap " + BENTUK[base.b]);
    if (cyc.i) ex.push("isinya bergantian " + cyc.i.map(function (x) { return ISI[x]; }).join(" → ") + " lalu berulang");
    else ex.push("isinya tetap " + ISI[base.i]);
    return { sub: "serial", level: level, pola: "serial_" + tipe + rules.length, stem: "Gambar yang tepat untuk melanjutkan pola berikut adalah …", svg: wrap(w, 100, body, "Empat gambar berurutan dan satu tanda tanya"),
      key: key, o: o, bahas: "Perhatikan tiap unsur terpisah: " + ex.join("; ") + ". Gambar kelima: " + desc(key) + ".", cek: { t: "serial", seq: seq.slice(0, 4) } };
  }

  /* ---------- ANALOGI GAMBAR ---------- */
  function makeAnalogi(r) {
    var tipe = r() < 0.5 ? "r" : "j", level = ri(r, 1, 3);
    var A = { b: ri(r, 0, 4), i: pick(r, [0, 2]), j: tipe === "j" ? ri(r, 1, 4) : 0, r: tipe === "r" ? pick(r, [0, 45, 90, 135, 180, 225, 270, 315]) : null };
    var T = { r: tipe === "r" ? pick(r, [90, 180, -90, 45, -45]) : 0, j: tipe === "j" ? pick(r, [1, 2, -1]) : 0, b: 0, i: false };
    if (level >= 2) { if (r() < 0.5) T.i = true; else T.b = 1; }
    if (level >= 3) { T.i = true; T.b = 1; }
    if (T.b) A.b = ri(r, 1, 3);                                     // perubahan bentuk = sisi bertambah satu (segitiga → persegi → segilima → segienam)
    if (tipe === "j" && A.b === 1) A.b = T.b ? 2 : 0;
    var C = clone(A);
    if (tipe === "r") C.r = mod(A.r + pick(r, [90, 135, 180, 225, 270]), 360); else C.j = A.j + (T.j > 0 ? pick(r, [-1, 1]) : 1);
    if (r() < 0.6) { if (T.b) C.b = A.b === 1 ? 2 : A.b === 3 ? 2 : A.b + pick(r, [-1, 1]); else { C.b = pick(r, [0, 2, 3, 4].filter(function (x) { return x !== A.b; })); } }
    function apply(X) { var Y = clone(X); if (tipe === "r") Y.r = mod(X.r + T.r, 360); else Y.j = X.j + T.j; if (T.b) Y.b = X.b + 1; if (T.i) Y.i = 2 - X.i; return Y; }
    var B = apply(A), D = apply(C);
    if (tipe === "j" && (C.j < 1 || D.j < 1 || D.j > 6 || B.j < 1 || B.j > 6)) return null;
    if (tipe === "j" && B.j % A.j === 0 && B.j / A.j > 1 && C.j * B.j / A.j !== D.j) return null;   // hindari tafsiran "dikali" (misalnya 1 → 3 bisa +2 atau ×3)
    if (D.b > 4 || B.b > 4 || same(A, C)) return null;
    var cand = [];
    // pengecoh: transformasi tidak lengkap, arah putar terbalik, salin B, salin C
    if (tipe === "r") { var x1 = clone(D); x1.r = mod(C.r - T.r, 360); cand.push({ a: x1, at: "r" }); } else { var x2 = clone(D); x2.j = C.j - T.j; if (x2.j >= 1) cand.push({ a: x2, at: "j" }); }
    if (T.b) { var x3 = clone(D); x3.b = C.b; cand.push({ a: x3, at: "b" }); }
    if (T.i) { var x4 = clone(D); x4.i = C.i; cand.push({ a: x4, at: "i" }); }
    cand.push({ a: clone(B), at: "x" }, { a: clone(C), at: "y" });
    variants(D, ["b", "i", tipe === "r" ? "r" : "j"], r).forEach(function (v) { cand.push(v); });
    var opts = [D], k;
    for (k = 0; k < cand.length && opts.length < 5; k++) { var c = cand[k].a; if ((tipe === "j" ? c.j >= 1 && c.j <= 6 : true) && c.b <= 4 && !opts.some(function (o) { return same(o, c); })) opts.push(c); }
    if (opts.length < 5) return null;
    shuffle(opts, r);
    var body = cellSVG(A, 0, 0, 100) + arrow(110) + cellSVG(B, 160, 0, 100) + '<line x1="285" y1="20" x2="285" y2="80" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>' + cellSVG(C, 310, 0, 100) + arrow(420) + qBox(470, 0, 100);
    var ex = [];
    ex.push(tipe === "r" ? "panah berputar " + Math.abs(T.r) + "° " + (T.r > 0 ? "searah" : "berlawanan arah") + " jarum jam" : "jumlah titik " + (T.j > 0 ? "bertambah " + T.j : "berkurang " + (-T.j)));
    if (T.b) ex.push("jumlah sisi bentuk bertambah satu");
    if (T.i) ex.push("isi kosong menjadi penuh (atau sebaliknya)");
    return { sub: "analogi_gambar", level: level, pola: "analogi_" + tipe + (1 + (T.b ? 1 : 0) + (T.i ? 1 : 0)), stem: "Gambar pertama berubah menjadi gambar kedua. Dengan perubahan yang sama, gambar ketiga berubah menjadi …", svg: wrap(570, 100, body, "Gambar pertama, panah, gambar kedua, gambar ketiga, panah, tanda tanya"),
      key: D, o: { opsi: opts, kunci: opts.findIndex(function (o) { return same(o, D); }) }, bahas: "Dari gambar pertama ke kedua: " + ex.join("; ") + ". Terapkan perubahan yang sama pada gambar ketiga: " + desc(D) + ".", cek: { t: "analogi", A: A, B: B, C: C } };
  }
  function arrow(x) { return '<path d="M' + (x + 6) + " 50 L" + (x + 40) + " 50 M" + (x + 32) + " 42 L" + (x + 41) + " 50 L" + (x + 32) + ' 58" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'; }

  /* ---------- PENALARAN MATRIKS ---------- */
  function makeMatriks(r) {
    var tipe = r() < 0.5 ? "r" : "j", level = ri(r, 1, 3), M = [], rr, cc;
    var shapes = shuffle(tipe === "j" ? [0, 2, 3, 4] : [0, 1, 2, 3, 4], r).slice(0, 3), fills = shuffle([0, 1, 2], r);
    var ruleB = pick(r, ["latin", "row", "col"]), ruleI = level >= 2 ? pick(r, ["latin", "row", "col"]) : "const";
    if (ruleI === ruleB && ruleB !== "latin") ruleI = ruleB === "row" ? "col" : "row";
    var latinDir = pick(r, [1, 2]), latinDirI = pick(r, [1, 2]);
    var dr, dc, base, iconst = ri(r, 0, 2);
    if (tipe === "j") { dr = pick(r, [0, 1]); dc = level >= 3 ? 1 : pick(r, [1, 0]); if (!dr && !dc) dc = 1; base = 1; }
    else { dr = pick(r, [0, 45, 90]); dc = pick(r, [45, 90, -45]); base = pick(r, [0, 90, 180, 270]); }
    function val(rule, list, ro, co, dir) { return rule === "latin" ? list[mod(ro + dir * co, 3)] : rule === "row" ? list[ro] : rule === "col" ? list[co] : list[0]; }
    for (rr = 0; rr < 3; rr++) { M.push([]); for (cc = 0; cc < 3; cc++) {
      var a = { b: val(ruleB, shapes, rr, cc, latinDir), i: ruleI === "const" ? iconst : val(ruleI, fills, rr, cc, latinDirI), j: 0, r: null };
      if (tipe === "j") a.j = base + dr * rr + dc * cc; else a.r = mod(base + dr * rr + dc * cc, 360);
      M[rr].push(a); } }
    if (tipe === "j" && M[2][2].j > 6) return null;
    var key = M[2][2], present = { b: shapes, i: ruleI === "const" ? [iconst] : fills, j: [M[2][1].j, M[1][2].j, key.j + 1].filter(function (x) { return x >= 1 && x <= 6; }), r: [M[2][1].r, M[1][2].r].filter(function (x) { return x != null; }) };
    var o = chooseOpts(r, key, variants(key, ["b", "i", tipe === "r" ? "r" : "j"], r, present), { b: function (a) { return shapes.indexOf(a.b) < 0 ? 1 : 0; }, i: function (a) { return present.i.indexOf(a.i) < 0 ? 1 : 0; } });
    if (!o) return null;
    var body = "", S = 100, G = 8;
    for (rr = 0; rr < 3; rr++) for (cc = 0; cc < 3; cc++) {
      var x = cc * (S + G), y = rr * (S + G);
      body += '<rect x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '" rx="6" fill="none" stroke="currentColor" stroke-opacity=".25"/>';
      body += rr === 2 && cc === 2 ? qBox(x, y, S) : cellSVG(M[rr][cc], x, y, S);
    }
    var nm = { latin: "setiap baris dan setiap kolom memuat ketiga " , row: "sama dalam satu baris", col: "sama dalam satu kolom", "const": "sama di semua kotak" };
    var ex = ["Bentuk: " + (ruleB === "latin" ? "setiap baris dan kolom memuat " + shapes.map(function (b) { return BENTUK[b]; }).join(", ") + " masing-masing sekali" : nm[ruleB])];
    ex.push("isi: " + (ruleI === "latin" ? "setiap baris dan kolom memuat kosong, arsir, dan penuh masing-masing sekali" : nm[ruleI]));
    ex.push(tipe === "j" ? "jumlah titik " + (dc ? "bertambah " + dc + " ke kanan" : "tetap ke kanan") + (dr ? " dan bertambah " + dr + " ke bawah" : " dan tetap ke bawah") : "panah berputar " + Math.abs(dc) + "° " + (dc > 0 ? "searah" : "berlawanan arah") + " jarum jam ke kanan" + (dr ? " dan " + dr + "° ke bawah" : ", tetap ke bawah"));
    return { sub: "penalaran_matriks", level: level, pola: "matriks_" + tipe + "_" + ruleB + "_" + ruleI, stem: "Gambar yang tepat untuk mengisi tanda tanya pada susunan berikut adalah …", svg: wrap(3 * S + 2 * G, 3 * S + 2 * G, body, "Susunan 3 kali 3 gambar dengan tanda tanya di kanan bawah"),
      key: key, o: o, bahas: ex.join("; ") + ". Jadi kotak kanan bawah: " + desc(key) + ".", cek: { t: "matriks", M: M.map(function (row, i) { return row.map(function (a, j) { return i === 2 && j === 2 ? null : a; }); }) } };
  }

  /* ---------- v1.2: pergeseran posisi (kotak kecil berpindah pojok searah/berlawanan jarum jam) ---------- */
  function makeSerialV2(r) {
    var level = ri(r, 1, 3), stepP = pick(r, [1, -1, 1, -1, 2]), stepR = pick(r, [45, 90, -45, -90]), seq = [], i;
    var base = { b: ri(r, 0, 4), i: ri(r, 0, 2), j: 0, r: level === 3 ? pick(r, [0, 45, 90, 135, 180, 225, 270, 315]) : null, p: ri(r, 0, 3) };
    var cyc = {}, per = {};
    if (level === 2) { var at = pick(r, ["b", "i"]); per[at] = pick(r, [2, 3]); cyc[at] = shuffle(at === "b" ? [0, 1, 2, 3, 4] : [0, 1, 2], r).slice(0, per[at]); }
    for (i = 0; i < 5; i++) { var c = clone(base); c.p = mod(base.p + stepP * i, 4); if (base.r != null) c.r = mod(base.r + stepR * i, 360); if (cyc.b) c.b = cyc.b[i % per.b]; if (cyc.i) c.i = cyc.i[i % per.i]; seq.push(c); }
    var key = seq[4], attrs = ["p", "b", "i"].concat(base.r != null ? ["r"] : []);
    var o = chooseOpts(r, key, variants(key, attrs, r, { p: [seq[3].p, mod(key.p - stepP, 4), mod(key.p + 2, 4)], b: cyc.b, i: cyc.i, r: base.r != null ? [seq[3].r, mod(key.r - stepR * 2, 360)] : null }), { p: function (a) { return Math.min(mod(a.p - key.p, 4), mod(key.p - a.p, 4)); } });
    if (!o) return null;
    var body = seq.slice(0, 4).map(function (c, k) { return cellSVG(c, k * 110, 0, 100); }).join("") + qBox(4 * 110, 0, 100);
    var ex = ["kotak kecil berpindah " + Math.abs(stepP) + " pojok " + (stepP === 2 ? "(bolak-balik ke pojok seberang)" : stepP > 0 ? "searah jarum jam" : "berlawanan arah jarum jam") + " setiap langkah"];
    if (base.r != null) ex.push("sekaligus panah berputar " + Math.abs(stepR) + "° " + (stepR > 0 ? "searah" : "berlawanan arah") + " jarum jam");
    if (cyc.b) ex.push("bentuknya bergantian " + cyc.b.map(function (b) { return BENTUK[b]; }).join(" → ") + " lalu berulang");
    if (cyc.i) ex.push("isinya bergantian " + cyc.i.map(function (x) { return ISI[x]; }).join(" → ") + " lalu berulang");
    return { sub: "serial", level: level, pola: "serial_posisi" + (base.r != null ? "_putar" : cyc.b ? "_bentuk" : cyc.i ? "_isi" : ""), stem: "Gambar yang tepat untuk melanjutkan pola berikut adalah …", svg: wrap(5 * 110 - 10, 100, body, "Empat gambar berurutan dan satu tanda tanya"),
      key: key, o: o, bahas: "Perhatikan tiap unsur terpisah: " + ex.join("; ") + ". Gambar kelima: " + desc(key) + ".", cek: { t: "serial", seq: seq.slice(0, 4) } };
  }
  function makeAnalogiV2(r) {
    var level = ri(r, 1, 3), dP = pick(r, [1, -1, 2]), A = { b: ri(r, 0, 4), i: pick(r, [0, 2]), j: 0, r: level === 3 ? pick(r, [0, 90, 180, 270]) : null, p: ri(r, 0, 3) };
    var T = { p: dP, r: level === 3 ? pick(r, [90, -90, 180]) : 0, i: level === 2 };
    var C = clone(A); C.p = mod(A.p + pick(r, [1, 2, 3]), 4); C.b = pick(r, [0, 1, 2, 3, 4].filter(function (x) { return x !== A.b; })); if (A.r != null) C.r = mod(A.r + pick(r, [90, 180, 270]), 360);
    function apply(X) { var Y = clone(X); Y.p = mod(X.p + T.p, 4); if (Y.r != null) Y.r = mod(X.r + T.r, 360); if (T.i) Y.i = 2 - X.i; return Y; }
    var B = apply(A), D = apply(C);
    var H = [1, 0, 3, 2], V = [3, 2, 1, 0];                            // tafsiran pencerminan kiri-kanan dan atas-bawah
    if ((B.p === H[A.p] && H[C.p] !== D.p) || (B.p === V[A.p] && V[C.p] !== D.p)) return null;
    var cand = [], x1 = clone(D); x1.p = mod(C.p - T.p, 4); cand.push(x1);
    var x2 = clone(D); x2.p = C.p; cand.push(x2);
    if (T.i) { var x3 = clone(D); x3.i = C.i; cand.push(x3); }
    if (A.r != null) { var x4 = clone(D); x4.r = mod(C.r - T.r, 360); cand.push(x4); }
    cand.push(clone(B), clone(C));
    variants(D, ["p", "b", "i"].concat(A.r != null ? ["r"] : []), r).forEach(function (v) { cand.push(v.a); });
    var opts = [D];
    cand.forEach(function (c) { if (opts.length < 5 && !opts.some(function (o) { return same(o, c); })) opts.push(c); });
    if (opts.length < 5) return null;
    shuffle(opts, r);
    var body = cellSVG(A, 0, 0, 100) + arrow(110) + cellSVG(B, 160, 0, 100) + '<line x1="285" y1="20" x2="285" y2="80" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>' + cellSVG(C, 310, 0, 100) + arrow(420) + qBox(470, 0, 100);
    var ex = ["kotak kecil berpindah " + Math.abs(dP) + " pojok " + (dP === 2 ? "ke pojok seberang" : dP > 0 ? "searah jarum jam" : "berlawanan arah jarum jam")];
    if (T.r) ex.push("panah berputar " + Math.abs(T.r) + "°" + (T.r === 180 ? "" : T.r > 0 ? " searah jarum jam" : " berlawanan arah jarum jam"));
    if (T.i) ex.push("isi kosong menjadi penuh (atau sebaliknya)");
    return { sub: "analogi_gambar", level: level, pola: "analogi_posisi" + (T.r ? "_putar" : T.i ? "_isi" : ""), stem: "Gambar pertama berubah menjadi gambar kedua. Dengan perubahan yang sama, gambar ketiga berubah menjadi …", svg: wrap(570, 100, body, "Gambar pertama, panah, gambar kedua, gambar ketiga, panah, dan tanda tanya"),
      key: D, o: { opsi: opts, kunci: opts.findIndex(function (o) { return same(o, D); }) }, bahas: "Dari gambar pertama ke kedua: " + ex.join("; ") + ". Bentuknya tidak ikut berubah. Terapkan perubahan yang sama pada gambar ketiga: " + desc(D) + ".", cek: { t: "analogi", A: A, B: B, C: C } };
  }

  function wrapItem(seed, maker, prefix) {
    var r = rng(seed * 69069 + 13), s = maker(r);
    if (!s) return null;
    var opsiTxt = s.o.opsi.map(desc);
    if (new Set(opsiTxt).size !== 5) return null;
    return { id: prefix + "_" + s.pola + "_" + JSON.stringify(s.cek).replace(/[^0-9]+/g, "").slice(0, 120) + "_" + opsiTxt.join("|").replace(/[^a-z0-9]+/gi, "").slice(0, 60), tes: "TIU", sub: s.sub, level: s.level, gen: true, pola: s.pola,
      stem: s.stem, svg: s.svg, opsi: opsiTxt, opsiSvg: s.o.opsi.map(optSVG), kunci: s.o.kunci, jawab: desc(s.key), bahas: s.bahas, cek: Object.assign({ opsi: s.o.opsi }, s.cek) };
  }
  root.GEN_FIGURAL = {
    serial: { v2: 1e9, make: function (seed) { return seed >= 1e9 ? wrapItem(seed - 1e9, makeSerialV2, "GFS2") : wrapItem(seed, makeSerial, "GFS"); } },
    analogi_gambar: { v2: 1e9, make: function (seed) { return seed >= 1e9 ? wrapItem(seed - 1e9, makeAnalogiV2, "GFA2") : wrapItem(seed, makeAnalogi, "GFA"); } },
    penalaran_matriks: { make: function (seed) { return wrapItem(seed, makeMatriks, "GFM"); } },
    cellSVG: cellSVG
  };
})(typeof window !== "undefined" ? window : globalThis);
