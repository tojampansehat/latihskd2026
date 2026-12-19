/* Soal gambar v6 (ruang seed 6e9, sejak v1.17): serial, analogi gambar, dan penalaran matriks dengan tiga level.
   Masalah versi sebelumnya (diukur v1.16): banyak pengecoh bisa dicoret sekali lihat karena mengubah unsur yang jelas
   tetap di soal, dan di sekitar 78% soal cukup memahami satu unsur untuk menemukan kunci. Di versi ini:
   - setiap pengecoh mempertahankan semua unsur yang tetap, dan nilainya adalah kesalahan yang masuk akal
     (belum dilanjutkan, arah terbalik, kelebihan satu langkah, langkah dianggap tetap, transformasi lain, dan lain-lain);
   - di level Menengah dan Sulit, setiap aturan dipenuhi oleh paling sedikit dua pilihan, jadi kunci baru tunggal
     kalau semua aturan dipahami; nilai kunci juga tidak pernah menjadi satu-satunya nilai terbanyak di unsur mana pun;
   - unsur baru: kotak hitam dan bulatan putih yang berjalan di delapan posisi bingkai, langkah yang bertambah,
     langkah bergantian, serta putar dan cermin seluruh gambar.
   Soal dari ruang seed lama tidak berubah. Pemeriksa Python terpisah (tests/verifikasi_figural.py) menyimpulkan ulang
   aturannya dari gambar dan menolak soal yang punya lebih dari satu pilihan yang bisa dibela. */
(function (root) {
  "use strict";
  var F = root.GEN_FIGURAL; if (!F) return;
  function rng(seed) { var s = Math.abs(Math.floor(seed)) % 2147483647; if (s === 0) s = 31337; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mod(a, m) { return ((a % m) + m) % m; }

  var SISI = [0, 3, 4, 5, 6], NB = ["lingkaran", "segitiga", "persegi", "segi lima", "segi enam"], ISI = ["kosong", "arsir", "penuh"];
  var ARAH = { 0: "atas", 45: "kanan atas", 90: "kanan", 135: "kanan bawah", 180: "bawah", 225: "kiri bawah", 270: "kiri", 315: "kiri atas" };
  var POS = ["kiri atas", "atas", "kanan atas", "kanan", "kanan bawah", "bawah", "kiri bawah", "kiri"];   // 8 posisi bingkai, searah jarum jam
  var POS_XY = [[12, 12], [50, 12], [88, 12], [88, 50], [88, 88], [50, 88], [12, 88], [12, 50]];
  var ATR = ["b", "i", "j", "r", "p", "q"];
  var uid = 0;

  /* ---------- gambar ---------- */
  function v(a, at) { var x = a[at]; return x == null || (at === "j" && x === 0) ? null : x; }
  function same(a, b) { return ATR.every(function (at) { return v(a, at) === v(b, at); }); }
  function clone(a) { var c = {}; ATR.forEach(function (at) { c[at] = v(a, at); }); return c; }
  function desc(a) {
    return NB[a.b] + " " + ISI[a.i] + (v(a, "j") ? ", " + a.j + " titik" : "") + (v(a, "r") != null ? ", panah ke " + ARAH[a.r] : "") +
      (v(a, "p") != null ? ", kotak hitam di " + POS[a.p] : "") + (v(a, "q") != null ? ", bulatan putih di " + POS[a.q] : "");
  }
  function poly(n, R, dy) {
    var pts = [], start = n === 4 ? -135 : -90;
    for (var k = 0; k < n; k++) { var t = (start + 360 * k / n) * Math.PI / 180; pts.push((50 + R * Math.cos(t)).toFixed(1) + "," + (50 + dy + R * Math.sin(t)).toFixed(1)); }
    return pts.join(" ");
  }
  var DOTS = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[0, -1], [-1, 0.8], [1, 0.8]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1.1], [1, -1.1], [-1, 0], [1, 0], [-1, 1.1], [1, 1.1]] };
  function cell(a, x, y, s) {
    var id = "f6h" + (++uid), n = SISI[a.b], fill = a.i === 0 ? "none" : a.i === 1 ? "url(#" + id + ")" : "currentColor";
    var inner = a.i === 2 ? "var(--card,#fff)" : "currentColor", dy = n === 3 ? 4 : 0, mid = 50 + dy, isi = "";
    var defs = a.i === 1 ? '<defs><pattern id="' + id + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-width="1.8"/></pattern></defs>' : "";
    var jalur = '<rect class="jl" x="12" y="12" width="76" height="76" rx="2" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="1.3" stroke-dasharray="3 3"/>';
    var sh = n === 0 ? '<circle class="bs" data-s="0" cx="50" cy="50" r="25" fill="' + fill + '" stroke="currentColor" stroke-width="2.6"/>'
      : '<polygon class="bs" data-s="' + n + '" points="' + poly(n, n === 3 ? 29 : 26, dy) + '" fill="' + fill + '" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>';
    if (v(a, "j")) { var sc = n === 3 ? 5 : 7; DOTS[a.j].forEach(function (d) { isi += '<circle class="dt" cx="' + (50 + d[0] * sc).toFixed(1) + '" cy="' + (mid + d[1] * sc).toFixed(1) + '" r="' + (n === 3 ? 2.5 : 3.1) + '" fill="' + inner + '" stroke="' + (a.i === 1 ? "var(--card,#fff)" : "none") + '" stroke-width="1.2"/>'; }); }
    if (v(a, "r") != null) {
      var L = n === 3 ? 8 : 11, dpath = "M50 " + (mid + L) + " L50 " + (mid - L + 2) + " M44 " + (mid - L + 6) + " L50 " + (mid - L) + " L56 " + (mid - L + 6);
      isi += '<g class="ar" data-r="' + a.r + '" transform="rotate(' + a.r + " 50 " + mid + ')"><path d="' + dpath + '" fill="none" stroke="' + inner + '" stroke-width="' + (a.i === 1 ? 4.4 : 3.4) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        (a.i === 1 ? '<path d="' + dpath + '" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' : "") + "</g>";
    }
    if (v(a, "p") != null) isi += '<rect class="mk" x="' + (POS_XY[a.p][0] - 6.5) + '" y="' + (POS_XY[a.p][1] - 6.5) + '" width="13" height="13" rx="2" fill="currentColor"/>';
    if (v(a, "q") != null) isi += '<circle class="mq" cx="' + POS_XY[a.q][0] + '" cy="' + POS_XY[a.q][1] + '" r="6.3" fill="var(--card,#fff)" stroke="currentColor" stroke-width="2.6"/>';
    return '<g class="sel6" transform="translate(' + x + " " + y + ") scale(" + (s / 100) + ')">' + defs + jalur + sh + isi + "</g>";
  }
  function qBox(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s / 100) + ')"><rect x="6" y="6" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 6"/><text x="50" y="66" text-anchor="middle" font-size="46" font-weight="700" fill="currentColor" font-family="Archivo,Arial,sans-serif">?</text></g>'; }
  function wrap(w, h, body, label) { return '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>"; }
  function optSVG(a) { return wrap(100, 100, cell(a, 0, 0, 100), desc(a)); }

  /* ---------- aritmetika unsur ---------- */
  function modulus(at) { return at === "r" ? 360 : 8; }
  function norm(at, x) { return at === "r" || at === "p" || at === "q" ? mod(x, modulus(at)) : x; }
  function sah(at, x) { return at === "j" ? x >= 1 && x <= 6 : at === "b" ? x >= 0 && x <= 4 : at === "i" ? x >= 0 && x <= 2 : at === "r" ? mod(x, 45) === 0 : x >= 0 && x <= 7; }
  function selisih(at, a, b) { if (at === "j" || at === "b" || at === "i") return b - a; var m = modulus(at), d = mod(b - a, m); return d > m / 2 ? d - m : d; }   // langkah bertanda, (−m/2, m/2]
  function samaL(at, a, b) { return at === "j" || at === "b" || at === "i" ? a === b : mod(a - b, modulus(at)) === 0; }

  /* semua lanjutan yang masuk akal dari deret nilai satu unsur; dipakai untuk menolak soal yang bisa dibaca dua cara */
  function ramal(at, vals) {
    var N = vals.length, out = [], kat = at === "b" || at === "i", s = [], k;
    function add(x) { x = norm(at, x); if (sah(at, x) && out.indexOf(x) < 0) out.push(x); }
    if (vals.every(function (x) { return x === vals[0]; })) add(vals[0]);
    if (!kat) {
      for (k = 1; k < N; k++) s.push(selisih(at, vals[k - 1], vals[k]));
      if (s.every(function (x) { return samaL(at, x, s[0]); })) add(vals[N - 1] + s[0]);
      if (s.length >= 3) {
        var e = s[1] - s[0];
        if (s.every(function (x, n) { return n === 0 || samaL(at, x - s[n - 1], e); })) add(vals[N - 1] + s[s.length - 1] + e);
        if (s.every(function (x, n) { return n < 2 || samaL(at, x, s[n - 2]); })) add(vals[N - 1] + s[s.length - 2]);
      }
    }
    [2, 3].forEach(function (P) {
      if (N < P + 1 || (P === 2 && N < 4)) return;
      for (var n = P; n < N; n++) if (vals[n] !== vals[n - P]) return;
      add(vals[N - P]);
    });
    return out;
  }

  /* ---------- kata-kata ---------- */
  var U = {
    r: { nama: "panah", Nama: "Panah", gerak: "diputar", jalan: "berputar" },
    p: { nama: "kotak hitam", Nama: "Kotak hitam", gerak: "dipindah", jalan: "berpindah" },
    q: { nama: "bulatan putih", Nama: "Bulatan putih", gerak: "dipindah", jalan: "berpindah" },
    j: { nama: "jumlah titik", Nama: "Jumlah titik", gerak: "diubah", jalan: "berubah" },
    b: { nama: "bentuk", Nama: "Bentuknya", gerak: "diubah", jalan: "berganti" },
    i: { nama: "isi", Nama: "Isinya", gerak: "diubah", jalan: "berganti" }
  };
  function arahPutar(d) { return d > 0 ? "searah jarum jam" : "berlawanan arah jarum jam"; }
  function kataLangkah(at, d) {
    if (at === "r") return Math.abs(d) === 180 ? "180°" : Math.abs(d) + "° " + arahPutar(d);
    if (at === "j") return (d > 0 ? "bertambah " : "berkurang ") + Math.abs(d);
    return Math.abs(d) + " posisi " + arahPutar(d);
  }
  function kataDekat(at, arah, val, kunci) {      // arah −1: gerakan kurang sedikit, +1: kelebihan sedikit; titik dibandingkan langsung jumlahnya
    if (at === "j") return "jumlah titik " + (val > kunci ? "kelebihan satu" : "kurang satu");
    if (at === "r") return "panah diputar 45° " + (arah < 0 ? "terlalu sedikit" : "terlalu jauh");
    return U[at].nama + " " + (arah < 0 ? "kurang satu posisi" : "kelebihan satu posisi");
  }
  function kalimat(d) { var t = d.join("; "); return t.charAt(0).toUpperCase() + t.slice(1) + "."; }
  function huruf1(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function daftar(L) { return L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + (L.length > 2 ? "," : "") + " dan " + L[L.length - 1]; }

  /* ---------- pemilihan pengecoh ----------
     calon: [{a, why: [..]}], aktif: unsur yang diatur pola. Syarat keras (level 2–3): setiap unsur aktif, nilai kunci dimiliki
     ≥ 2 pilihan dan ada nilai salah yang muncul paling sedikit sesering nilai kunci. Syarat lunak: peringkat kemiripan kunci acak. */
  function sim(x, y) { return ATR.filter(function (at) { return v(x, at) === v(y, at); }).length; }
  function pilih(r, key, calon, aktif, ketat) {
    var pool = [];
    calon.forEach(function (c) { if (!same(c.a, key) && !pool.some(function (p) { return same(p.a, c.a); })) pool.push(c); });
    if (pool.length < 4) return null;
    var target = Math.floor(r() * 5), best = null, bestGap = 1e9, suaraKetat = r() < 0.5;
    function syarat(all) {     // suaraKetat: nilai kunci tidak boleh menjadi satu-satunya nilai terbanyak (separuh soal saja, supaya kunci juga tidak selalu "paling beda")
      if (!ketat) return true;
      return aktif.every(function (at) {
        var cnt = {}; all.forEach(function (o) { var x = v(o.a, at); cnt[x] = (cnt[x] || 0) + 1; });
        var kv = cnt[v(key, at)], lain = Object.keys(cnt).filter(function (x) { return String(x) !== String(v(key, at)); }).map(function (x) { return cnt[x]; });
        return kv >= 2 && (!suaraKetat || lain.some(function (n) { return n >= kv; }));
      });
    }
    var target2 = target;   // kemiripan dan suara terbanyak saling berkaitan, jadi sasarannya sama
    function peringkat(sc) { var ks = sc[4]; return { rank: sc.filter(function (z) { return z > ks; }).length, seri: sc.slice(0, 4).filter(function (z) { return z === ks; }).length }; }
    for (var t = 0; t < 1500 && bestGap > 0; t++) {
      var four = shuffle(pool.slice(), r).slice(0, 4), all = four.concat([{ a: key }]);
      if (!syarat(all)) continue;
      // peringkat kunci menurut kemiripan dengan pilihan lain dan menurut "suara terbanyak tiap unsur" dibuat acak
      var sc = all.map(function (x) { return all.reduce(function (s, y) { return s + (x === y ? 0 : sim(x.a, y.a)); }, 0); });
      var cnt = {}; ATR.forEach(function (at) { cnt[at] = {}; all.forEach(function (o) { var z = v(o.a, at); cnt[at][z] = (cnt[at][z] || 0) + 1; }); });
      var su = all.map(function (o) { return ATR.reduce(function (s, at) { return s + cnt[at][v(o.a, at)]; }, 0); });
      var p1 = peringkat(sc), p2 = peringkat(su);
      var gap = Math.abs(p1.rank - target) + (p1.seri ? 0.5 : 0) + Math.abs(p2.rank - target2) + (p2.seri ? 0.5 : 0);
      if (gap < bestGap) { bestGap = gap; best = four; }
    }
    if (!best) return null;
    var o = shuffle(best.concat([{ a: key, why: null }]), r);
    return { opsi: o.map(function (x) { return x.a; }), salah: o.map(function (x) { return x.why ? kalimat(x.why) : null; }), kunci: o.findIndex(function (x) { return same(x.a, key); }) };
  }
  function gabungCalon(key, tunggal, aktif, sahFig, batas) {   // tunggal: {at: [{x, why}]} → satu dan dua unsur salah sekaligus
    var out = [];
    aktif.forEach(function (at) { (tunggal[at] || []).forEach(function (t) { var c = clone(key); c[at] = t.x; if (sahFig(c)) out.push({ a: c, why: [t.why] }); }); });
    for (var m = 0; m < aktif.length; m++) for (var n = m + 1; n < aktif.length; n++) {
      (tunggal[aktif[m]] || []).forEach(function (t1) { (tunggal[aktif[n]] || []).forEach(function (t2) {
        if (out.length > (batas || 120)) return;
        var c = clone(key); c[aktif[m]] = t1.x; c[aktif[n]] = t2.x; if (sahFig(c)) out.push({ a: c, why: [t1.why, t2.why] });
      }); });
    }
    return out;
  }
  function figSah(c) { return (c.p == null || c.q == null || c.p !== c.q) && (c.j == null || sah("j", c.j)); }

  /* ---------- SERIAL ---------- */
  function nilaiKe(at, R, k) {
    if (R.t === "tetap") return R.v;
    if (R.t === "siklus") return R.c[k % R.c.length];
    var x = R.v; for (var n = 0; n < k; n++) x += R.t === "langkah" ? R.d : R.t === "tambah" ? R.d + n * R.e : (n % 2 === 0 ? R.d : R.d2);
    return norm(at, x);
  }
  function kataAturan(at, R) {
    if (R.t === "siklus") return U[at].nama + " berganti " + R.c.map(function (c) { return at === "b" ? NB[c] : ISI[c]; }).join(" → ") + ", lalu berulang";
    if (R.t === "langkah") return U[at].nama + " " + (at === "j" ? kataLangkah(at, R.d) + " setiap langkah" : U[at].jalan + " " + kataLangkah(at, R.d) + " setiap langkah");
    if (R.t === "tambah") return U[at].nama + " " + U[at].jalan + " " + [0, 1, 2].map(function (n) { return at === "r" ? Math.abs(R.d + n * R.e) + "°" : Math.abs(R.d + n * R.e); }).join(", ") + ", … " + (at === "r" ? "" : "posisi ") + arahPutar(R.d) + " (langkahnya bertambah " + Math.abs(R.e) + (at === "r" ? "°" : "") + " setiap kali)";
    return U[at].nama + " bergantian " + (at === "j" ? "" : U[at].jalan + " ") + kataLangkah(at, R.d) + " lalu " + kataLangkah(at, R.d2);
  }
  function jebakanSerial(at, R, vals) {
    var N = vals.length - 1, x = vals[N], last = vals[N - 1], dN = selisih(at, last, x), dP = selisih(at, vals[N - 2], last), out = [];
    function add(y, why) { y = norm(at, y); if (y === x || !sah(at, y) || out.some(function (o) { return o.x === y; })) return; out.push({ x: y, why: why }); }
    var u = U[at];
    if (at === "b" || at === "i") {
      add(last, huruf1(u.Nama) + " masih sama dengan gambar terakhir, padahal " + u.nama + " berganti setiap langkah");
      R.c.forEach(function (c) { add(c, huruf1(u.Nama) + " tidak mengikuti urutan pergantian " + u.nama); });
      return out;
    }
    if (R.t !== "langkah") add(last + dP, u.nama + " dianggap " + u.jalan + " dengan langkah yang sama seperti sebelumnya, padahal langkahnya " + (R.t === "tambah" ? "bertambah setiap kali" : "bergantian"));
    add(last, u.nama + " belum " + u.gerak + " dari gambar terakhir");
    add(last - dN, u.nama + " " + u.jalan + " ke arah sebaliknya");
    if (R.t === "langkah") {
      add(x + dN, u.nama + " " + u.gerak + " dua langkah, bukan satu");
      if (at === "r" ? mod(dN, 90) === 0 : at !== "j" && mod(dN, 2) === 0) add(last + dN / 2, u.nama + " hanya " + u.gerak + " setengah langkah");
      add(last - 2 * dN, u.nama + " " + u.gerak + " dua langkah ke arah sebaliknya");
    }
    return out;
  }
  function langkahBiasa(r, at, level) {
    if (at === "r") return pick(r, level === 1 ? [45, 90, -45, -90] : [45, 90, -45, -90, 135, -135]);
    if (at === "j") return pick(r, [1, -1, 2, -2]);
    return pick(r, level === 1 ? [1, 2, -1, -2] : [1, 2, -1, -2, 3, -3]);
  }
  function makeSerial6(r) {
    var level = ri(r, 1, 3), N = level === 3 ? 5 : 4, dalam = pick(r, ["r", "r", "j"]), tanda = pick(r, ["p", "q", "pq", "pq"]);
    var gerak = [dalam].concat(tanda === "pq" ? ["p", "q"] : [tanda]), R = {}, aktif;
    if (level === 1) aktif = [pick(r, gerak)];
    else if (level === 2) aktif = gerak.length >= 2 && r() < 0.75 ? shuffle(gerak.slice(), r).slice(0, 2) : [pick(r, gerak), pick(r, ["b", "i"])];
    else { aktif = shuffle(gerak.slice(), r).slice(0, Math.min(gerak.length, ri(r, 2, 3))); if (aktif.length < 2 || r() < 0.25) aktif.push(pick(r, ["b", "i"])); }
    ATR.forEach(function (at) { R[at] = { t: "tetap", v: null }; });
    R.b = { t: "tetap", v: ri(r, 0, 4) }; R.i = { t: "tetap", v: ri(r, 0, 2) };
    gerak.forEach(function (at) { R[at] = { t: "tetap", v: at === "r" ? 45 * ri(r, 0, 7) : at === "j" ? ri(r, 1, 6) : ri(r, 0, 7) }; });
    var keras = level === 3 ? pick(r, aktif.filter(function (at) { return at !== "b" && at !== "i"; })) : null, arahP = 0;
    aktif.forEach(function (at) {
      if (at === "b" || at === "i") { R[at] = { t: "siklus", c: shuffle(at === "b" ? [0, 1, 2, 3, 4] : [0, 1, 2], r).slice(0, pick(r, [2, 3])) }; return; }
      var v0 = R[at].v;
      if (at === keras) {
        if (at !== "j" && r() < 0.5) { var d0 = pick(r, at === "r" ? [45, -45] : [1, -1]); R[at] = { t: "tambah", v: v0, d: d0, e: d0 }; }
        else {
          var ps = pick(r, at === "r" ? [[90, -45], [-90, 45], [135, -45], [-135, 45], [45, -90], [-45, 90]] : at === "j" ? [[2, -1], [-2, 1], [3, -1], [-3, 1]] : [[3, -1], [-3, 1], [2, -1], [-2, 1], [1, -3], [-1, 3]]);
          R[at] = { t: "selang", v: v0, d: ps[0], d2: ps[1] };
        }
      } else {
        var d = langkahBiasa(r, at, level);
        if ((at === "p" || at === "q") && arahP && r() < 0.7) d = -Math.sign(arahP) * Math.abs(d);   // dua tanda: sering berlawanan arah
        if (at === "p" || at === "q") arahP = d;
        R[at] = { t: "langkah", v: v0, d: d };
      }
    });
    var figs = [];
    for (var k = 0; k <= N; k++) { var f = {}; ATR.forEach(function (at) { f[at] = nilaiKe(at, R[at], k); }); figs.push(f); }
    if (!figs.every(figSah)) return null;
    for (var a = 0; a < ATR.length; a++) {        // setiap unsur hanya punya satu lanjutan yang masuk akal
      var at = ATR[a], vals = figs.slice(0, N).map(function (f) { return f[at]; });
      if (vals[0] == null) continue;
      var pr = ramal(at, vals); if (pr.length !== 1 || pr[0] !== figs[N][at]) return null;
    }
    var key = figs[N], tunggal = {};
    aktif.forEach(function (at) { tunggal[at] = jebakanSerial(at, R[at], figs.map(function (f) { return f[at]; })); });
    var calon = gabungCalon(key, tunggal, aktif, figSah);
    if (R.p.t !== "tetap" && R.q.t !== "tetap" && R.p.t === "langkah" && R.q.t === "langkah" && R.p.d !== R.q.d) {
      var tk = clone(key); tk.p = norm("p", figs[N - 1].p + R.q.d); tk.q = norm("q", figs[N - 1].q + R.p.d);
      if (figSah(tk)) calon.push({ a: tk, why: ["aturan gerak kotak hitam dan bulatan putih tertukar"] });
    }
    var o = pilih(r, key, level === 1 ? calon.filter(function (c) { return c.why.length === 1; }) : calon, aktif, level >= 2);
    if (!o) return null;
    var w = 108, body = figs.slice(0, N).map(function (f, n) { return cell(f, n * w, 0, 100); }).join("") + qBox(N * w, 0, 100);
    var tetap = ["b", "i"].filter(function (at) { return R[at].t === "tetap"; }).map(function (at) { return U[at].nama; })
      .concat(gerak.filter(function (at) { return R[at].t === "tetap"; }).map(function (at) { return "posisi " + U[at].nama; }));
    tetap = tetap.map(function (t) { return t.replace("posisi panah", "arah panah").replace("posisi jumlah titik", "jumlah titik"); });
    var bahas = "Lacak tiap unsur sendiri-sendiri: " + aktif.map(function (at) { return kataAturan(at, R[at]); }).join("; ") + (tetap.length ? "; " + daftar(tetap) + " tetap" : "") + ". Gambar berikutnya: " + desc(key) + ".";
    return { sub: "serial", level: level, pola: "serial6_" + aktif.map(function (at) { return at + R[at].t.charAt(0); }).join(""), stem: "Gambar yang tepat untuk melanjutkan pola berikut adalah …",
      svg: wrap(N * w + 100, 100, body, N + " gambar berurutan, lalu tanda tanya: " + figs.slice(0, N).map(desc).join("; ")),
      opsi: o.opsi, kunci: o.kunci, salah: o.salah, key: key, bahas: bahas, cek: { t: "serial6", seq: figs.slice(0, N) } };
  }

  /* ---------- ANALOGI ---------- */
  // transformasi seluruh gambar pada panah (derajat) dan posisi bingkai (0–7)
  var TF = {
    rot90: { nama: "diputar 90° searah jarum jam", r: function (x) { return x + 90; }, k: function (x) { return x + 2; } },
    rot270: { nama: "diputar 90° berlawanan arah jarum jam", r: function (x) { return x + 270; }, k: function (x) { return x + 6; } },
    rot180: { nama: "diputar 180°", r: function (x) { return x + 180; }, k: function (x) { return x + 4; } },
    cerminLR: { nama: "dicerminkan kiri-kanan", r: function (x) { return 360 - x; }, k: function (x) { return 2 - x; } },
    cerminAB: { nama: "dicerminkan atas-bawah", r: function (x) { return 180 - x; }, k: function (x) { return 6 - x; } },
    diag1: { nama: "dicerminkan pada diagonal kiri atas–kanan bawah", r: function (x) { return 270 - x; }, k: function (x) { return 8 - x; } },
    diag2: { nama: "dicerminkan pada diagonal kanan atas–kiri bawah", r: function (x) { return 90 - x; }, k: function (x) { return 4 - x; } }
  };
  // bentuk yang tampak sama setelah transformasi (gambar bentuk tidak ikut diputar)
  var SIMETRI = { rot90: [0, 2], rot270: [0, 2], rot180: [0, 2, 4], cerminLR: [0, 1, 2, 3, 4], cerminAB: [0, 2, 4], diag1: [0, 2], diag2: [0, 2] };
  function terapkanTF(g, f) {
    var c = clone(f);
    if (c.r != null) c.r = mod(TF[g].r(c.r), 360);
    if (c.p != null) c.p = mod(TF[g].k(c.p), 8);
    if (c.q != null) c.q = mod(TF[g].k(c.q), 8);
    return c;
  }
  function tfCocok(g, A, B) { var t = terapkanTF(g, A); return ["r", "p", "q"].every(function (at) { return v(t, at) === v(B, at); }); }
  /* semua jawaban yang bisa dibela: per unsur (selisih, pemetaan isi, tukar kosong–penuh) dan per transformasi seluruh gambar */
  function ramalAnalogi(A, B, C) {
    var per = {};
    ATR.forEach(function (at) {
      var a = v(A, at), b = v(B, at), c = v(C, at), out = [];
      function add(x) { if (x != null && !sah(at, x)) return; if (out.indexOf(x) < 0) out.push(x); }
      if (a == null || c == null) { add(c); per[at] = out; return; }
      if (at === "i") { if (a === b) add(c); if (c === a) add(b); if (c + b - a >= 0 && c + b - a <= 2) add(c + b - a); if (b === 2 - a) add(2 - c); }
      else if (at === "b") { if (a === b) add(c); if (c === a) add(b); if (a > 0 && b > 0 && c > 0) add(c + b - a); }
      else add(norm(at, c + selisih(at, a, b)));
      per[at] = out;
    });
    var hasil = [];
    function kombinasi(dasar, unsur) {
      var acc = [dasar];
      unsur.forEach(function (at) { var n = []; acc.forEach(function (x) { per[at].forEach(function (val) { var y = clone(x); y[at] = val; n.push(y); }); }); acc = n; });
      acc.forEach(function (x) { if (!hasil.some(function (h) { return same(h, x); })) hasil.push(x); });
    }
    kombinasi(clone(C), ATR);
    Object.keys(TF).forEach(function (g) { if (tfCocok(g, A, B)) kombinasi(terapkanTF(g, C), ["b", "i", "j"]); });
    return hasil;
  }
  function makeAnalogi6(r) {
    var level = ri(r, 1, 3), utuh = level === 3 && r() < 0.6, dalam = utuh ? "r" : pick(r, ["r", "r", "j"]), tanda = pick(r, ["p", "q", "pq"]);
    var unsur = [dalam].concat(tanda === "pq" ? ["p", "q"] : [tanda]), A = {}, C = {}, T = {}, aktif, g = null;
    ATR.forEach(function (at) { A[at] = null; C[at] = null; });
    function acak(at) { return at === "r" ? 45 * ri(r, 0, 7) : at === "j" ? ri(r, 1, 6) : at === "b" ? ri(r, 0, 4) : at === "i" ? ri(r, 0, 2) : ri(r, 0, 7); }
    if (utuh) {
      g = pick(r, ["rot90", "rot270", "rot180", "cerminLR", "cerminAB", "cerminLR", "cerminAB"]);
      A.b = pick(r, SIMETRI[g]); C.b = pick(r, SIMETRI[g]); A.i = pick(r, [0, 2]); C.i = pick(r, [0, 2]);
      unsur.forEach(function (at) { A[at] = acak(at); C[at] = acak(at); });
      // cermin: tafsiran "geser per unsur" hanya sejalan dengan cermin bila gambar ketiga = gambar pertama diputar 180°;
      // tanpa itu soal cermin selalu punya dua jawaban yang bisa dibela, sehingga ditolak pemeriksa
      if (/^cermin/.test(g)) unsur.forEach(function (at) { C[at] = norm(at, A[at] + (at === "r" ? 180 : 4)); });
      aktif = unsur.slice();
      if (r() < 0.4) { T.i = { t: "isi" }; aktif.push("i"); C.i = A.i; }
    } else {
      A.b = ri(r, 0, 4); C.b = ri(r, 0, 4); A.i = ri(r, 0, 2); C.i = ri(r, 0, 2);
      unsur.forEach(function (at) { A[at] = acak(at); C[at] = acak(at); });
      var bisa = level === 1 ? unsur.slice() : unsur.concat(["b", "i"]);   // level 1: hanya unsur yang bisa diberi empat pengecoh masuk akal
      aktif = shuffle(bisa.slice(), r).slice(0, level === 1 ? 1 : level === 2 ? 2 : 3);
      aktif.forEach(function (at) {
        if (at === "r") T.r = { t: "ubah", d: pick(r, level === 1 ? [90, -90, 180] : [45, -45, 90, -90, 135, -135, 180]) };
        else if (at === "p" || at === "q") T[at] = { t: "ubah", d: pick(r, level === 1 ? [1, -1, 2, -2] : [1, -1, 2, -2, 3, -3]) };
        else if (at === "j") T.j = { t: "ubah", d: pick(r, [1, -1, 2, -2, 3]) };
        else if (at === "b") { T.b = { t: "ubah", d: pick(r, [1, -1]) }; A.b = ri(r, 1, 4); C.b = ri(r, 1, 4); }
        else { T.i = { t: "isi" }; C.i = A.i; }
      });
    }
    if (same(A, C)) return null;
    var B = clone(A), D;
    if (g) { B = terapkanTF(g, A); D = terapkanTF(g, C); } else D = clone(C);
    Object.keys(T).forEach(function (at) {
      if (T[at].t === "isi") { var bi = pick(r, [0, 1, 2].filter(function (x) { return x !== A.i && (!g || x !== 1); })); B.i = bi; D.i = bi; return; }
      B[at] = norm(at, A[at] + T[at].d); D[at] = norm(at, C[at] + T[at].d);
    });
    if (![A, B, C, D].every(function (f) { return figSah(f) && sah("b", f.b) && (!T.b || f.b > 0); })) return null;
    if (aktif.some(function (at) { return v(C, at) === v(D, at) || v(A, at) === v(B, at); })) return null;
    var tafsir = ramalAnalogi(A, B, C);
    if (tafsir.length !== 1 || !same(tafsir[0], D)) return null;    // semua tafsiran wajar harus memberi jawaban yang sama
    var tunggal = {}, calon = [];
    aktif.forEach(function (at) {
      var out = [], x = v(D, at);
      function add(y, why) {
        if (y == null || !sah(at, y) || y === x || out.some(function (o) { return o.x === y; })) return;
        if ((at === "b" || at === "i") && [A[at], B[at], C[at]].indexOf(y) < 0) return;   // bentuk/isi yang tidak muncul di soal terlalu mudah dicoret
        out.push({ x: y, why: why });
      }
      if (at === "i") {
        add(v(C, "i"), "isinya belum diubah seperti dari gambar pertama ke kedua");
        [0, 2, 1].forEach(function (y) { if (!g || y !== 1) add(y, "isinya berubah menjadi " + ISI[y] + ", padahal dari gambar pertama ke kedua menjadi " + ISI[B.i]); });
      } else if (g) {
        add(v(C, at), U[at].nama + " belum ikut " + TF[g].nama.split(" ")[0]);
      } else {
        var d = T[at].d;
        var nm2 = at === "b" ? "jumlah sisi bentuk" : U[at].nama, gk2 = at === "b" ? "berubah" : U[at].gerak;
        add(v(C, at), U[at].nama + " belum " + U[at].gerak + " seperti dari gambar pertama ke kedua");
        add(norm(at, v(C, at) - d), nm2 + " " + gk2 + " ke arah sebaliknya");
        add(norm(at, v(C, at) + 2 * d), nm2 + " " + gk2 + " dua kali lipat");
        add(v(B, at), U[at].nama + " disalin dari gambar kedua, padahal perubahannya diterapkan pada gambar ketiga");
        if (at !== "b") { var kecil = at === "r" ? 45 : 1, sg = d > 0 ? 1 : -1;
          add(norm(at, x - kecil * sg), kataDekat(at, -1, norm(at, x - kecil * sg), x));
          add(norm(at, x + kecil * sg), kataDekat(at, 1, norm(at, x + kecil * sg), x)); }
      }
      tunggal[at] = out;
    });
    if (g) {
      ["rot90", "rot270", "rot180", "cerminLR", "cerminAB"].forEach(function (h) {     // pencerminan diagonal tidak dipakai sebagai pengecoh: jarang dikenal
        if (h === g || tfCocok(h, A, B)) return;
        var c = terapkanTF(h, C); ["i", "b", "j"].forEach(function (at) { c[at] = D[at]; });
        if (figSah(c)) calon.push({ a: c, why: ["ini hasil gambar ketiga yang " + TF[h].nama + ", padahal gambar pertama ke kedua " + TF[g].nama] });
        if (C.p != null || C.q != null) {      // campuran: panah memakai transformasi lain, tanda di bingkai benar (atau sebaliknya)
          var m1 = clone(D); m1.r = c.r; if (figSah(m1) && c.r !== D.r) calon.push({ a: m1, why: ["panahnya " + TF[h].nama + ", padahal seluruh gambar " + TF[g].nama] });
          var m2 = clone(c); m2.r = D.r; if (figSah(m2) && !same(m2, D)) calon.push({ a: m2, why: [(C.p != null && C.q != null ? "kotak hitam dan bulatan putih" : C.p != null ? "kotak hitam" : "bulatan putih") + " " + TF[h].nama + ", padahal seluruh gambar " + TF[g].nama] });
        }
      });
      var sebagian = clone(D); sebagian.r = C.r; if (figSah(sebagian)) calon.push({ a: sebagian, why: ["panahnya belum ikut " + TF[g].nama.split(" ")[0] + ", padahal seluruh gambar berubah, termasuk panah"] });
      var sebagian2 = clone(D); ["p", "q"].forEach(function (at) { if (C[at] != null) sebagian2[at] = C[at]; }); if (figSah(sebagian2)) calon.push({ a: sebagian2, why: ["hanya panah yang " + TF[g].nama.split(" ")[0] + ", padahal " + (C.p != null && C.q != null ? "kotak hitam dan bulatan putih" : C.p != null ? "kotak hitam" : "bulatan putih") + " juga harus ikut"] });
      if (T.i) calon = calon.concat(calon.map(function (c) { var y = clone(c.a); y.i = C.i; return { a: y, why: c.why.concat([tunggal.i[0] ? tunggal.i[0].why : "isinya belum diubah"]) }; }));
      tunggal.r = []; tunggal.p = []; tunggal.q = [];
    }
    calon = calon.concat(gabungCalon(D, tunggal, aktif, figSah));
    calon = calon.filter(function (c) { return !tafsir.some(function (x) { return same(x, c.a); }); });   // pilihan yang bisa dibela dengan tafsiran lain dibuang
    var o = pilih(r, D, level === 1 ? calon.filter(function (c) { return c.why.length === 1; }) : calon, g ? [] : aktif, level >= 2 && !g);
    if (!o) return null;
    var w = 100, body = cell(A, 0, 0, w) + '<path d="M112 50 h26 m-9 -8 l9 8 l-9 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + cell(B, 150, 0, w) +
      '<line x1="268" y1="12" x2="268" y2="88" stroke="currentColor" stroke-width="2" stroke-dasharray="4 5"/>' + cell(C, 286, 0, w) + '<path d="M398 50 h26 m-9 -8 l9 8 l-9 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + qBox(436, 0, w);
    var ubah = g ? ["seluruh gambar " + TF[g].nama + " (" + daftar(["panah"].concat(A.p != null ? ["kotak hitam"] : [], A.q != null ? ["bulatan putih"] : [])) + " ikut berpindah)"] : [];
    Object.keys(T).forEach(function (at) {
      if (T[at].t === "isi") ubah.push("isi berubah dari " + ISI[A.i] + " menjadi " + ISI[B.i]);
      else if (at === "b") ubah.push("jumlah sisi bentuk " + (T.b.d > 0 ? "bertambah" : "berkurang") + " satu");
      else ubah.push(U[at].nama + " " + (at === "j" ? kataLangkah(at, T[at].d) : U[at].jalan + " " + kataLangkah(at, T[at].d)));
    });
    var bahas = "Dari gambar pertama ke kedua: " + ubah.join("; ") + "; unsur lain tetap. Terapkan perubahan yang sama pada gambar ketiga: " + desc(D) + ".";
    return { sub: "analogi_gambar", level: level, pola: "analogi6_" + (g ? g + (T.i ? "_i" : "") : aktif.slice().sort().join("")), stem: "Gambar pertama berubah menjadi gambar kedua. Dengan perubahan yang sama, gambar ketiga berubah menjadi …",
      svg: wrap(536, 100, body, "Gambar pertama: " + desc(A) + ". Gambar kedua: " + desc(B) + ". Gambar ketiga: " + desc(C) + ". Gambar keempat: tanda tanya."),
      opsi: o.opsi, kunci: o.kunci, salah: o.salah, key: D, bahas: bahas, cek: { t: "analogi6", A: A, B: B, C: C } };
  }

  /* ---------- MATRIKS ---------- */
  function ramalSel(at, M, mr, mc) {   // semua nilai sel kosong yang masuk akal untuk satu unsur
    var out = [], kat = at === "b" || at === "i";
    function g(x, y) { return M[x][y] == null ? undefined : v(M[x][y], at); }
    function add(z) { if (z === null) { if (out.indexOf(null) < 0) out.push(null); return; } z = norm(at, z); if (sah(at, z) && out.indexOf(z) < 0) out.push(z); }
    var rows = [0, 1, 2].map(function (x) { return [0, 1, 2].map(function (y) { return g(x, y); }); });
    var cols = [0, 1, 2].map(function (y) { return [0, 1, 2].map(function (x) { return g(x, y); }); });
    if (rows.every(function (L) { return L.every(function (z) { return z == null; }); })) return [null];
    [[rows, mr], [cols, mc]].forEach(function (z) {
      var grp = z[0], idx = z[1];
      if (grp.every(function (L) { var k = L.filter(function (w) { return w !== undefined; }); return k.every(function (w) { return w === k[0]; }); })) add(grp[idx].filter(function (w) { return w !== undefined; })[0]);
      var lain = grp.filter(function (L, n) { return n !== idx; });
      if (lain.every(function (L) { return new Set(L).size === 3; }) && lain[0].slice().sort().join() === lain[1].slice().sort().join()) {
        var sisa = lain[0].filter(function (w) { return grp[idx].indexOf(w) < 0; });
        if (sisa.length === 1) add(sisa[0]);
      }
    });
    if (!kat) {
      var langkah = at === "r" ? [-135, -90, -45, 0, 45, 90, 135, 180] : at === "j" ? [-2, -1, 0, 1, 2] : [-3, -2, -1, 0, 1, 2, 3, 4];
      [[rows, mr, mc], [cols, mc, mr]].forEach(function (z) {      // setiap baris (atau kolom) maju dengan langkah yang sama; awal tiap baris bebas
        var grp = z[0], idx = z[1], pos = z[2];
        langkah.forEach(function (t) {
          var cocok = grp.every(function (L) { for (var a = 0; a < 3; a++) for (var b = a + 1; b < 3; b++) if (L[a] !== undefined && L[b] !== undefined && !samaL(at, L[b] - L[a], t * (b - a))) return false; return true; });
          if (!cocok) return;
          var L = grp[idx], ref = [0, 1, 2].filter(function (n) { return L[n] !== undefined; })[0];
          add(L[ref] + t * (pos - ref));
        });
      });
    }
    return out;
  }
  function makeMatriks6(r, seed) {
    var level = ri(r, 1, 3);
    if (level >= 2 && r() < 0.15) {                 // operasi garis antar-kolom: memakai pembuat v1.6 yang sudah seimbang
      for (var k = 0; k < 80; k++) { var it = F.penalaran_matriks.make(3e9 + 2e8 + (seed % 2.5e7) * 97 + k); if (it && /^matriks_operasi/.test(it.pola)) return { jadi: it }; }   // tetap di ruang seed v1.6 (< 6e9)
      return null;
    }
    var dalam = pick(r, ["r", "r", "j"]), tanda = pick(r, ["p", "q", "none", "none"]), unsur = [dalam].concat(tanda === "none" ? [] : [tanda]);
    var semua = ["b", "i"].concat(unsur), nA = level === 1 ? 1 : level === 2 ? 2 : pick(r, [2, 3]);
    if (level === 1) semua = semua.filter(function (at) { return at !== "b" && at !== "i"; }).concat(["b", "i"]);
    var aktif = level === 1 ? [pick(r, unsur)] : level === 3 && nA === 2 ? [pick(r, unsur)].concat(shuffle(semua.slice(), r).slice(0, 2)).filter(function (x, n, L) { return L.indexOf(x) === n; }).slice(0, 2) : shuffle(semua.slice(), r).slice(0, nA);
    var R = {}, dua = level === 3 && nA === 2;
    var mr = level === 1 ? 2 : ri(r, 0, 2), mc = level === 1 ? 2 : ri(r, 0, 2);
    semua.forEach(function (at) {
      var v0 = at === "r" ? 45 * ri(r, 0, 7) : at === "j" ? ri(r, 1, 6) : at === "b" ? ri(r, 0, 4) : at === "i" ? ri(r, 0, 2) : ri(r, 0, 7);
      if (aktif.indexOf(at) < 0) { R[at] = { t: "tetap", v: v0 }; return; }
      if (at === "b" || at === "i") {
        var S = shuffle(at === "b" ? [0, 1, 2, 3, 4] : [0, 1, 2], r).slice(0, 3), jenis = pick(r, ["latin", "latin", "latin", "baris", "kolom"]), sh = pick(r, [1, 2]);
        R[at] = { t: jenis, S: S, sh: sh }; return;
      }
      // maju: setiap baris (atau kolom) berubah dengan langkah yang sama dari kiri ke kanan; awal tiap baris berbeda,
      // jadi menyalin kotak tetangga tidak pernah menghasilkan jawaban. Level 3: awal tiap baris ikut bergeser teratur.
      var opsiL = at === "r" ? [45, 90, -45, -90] : at === "j" ? [1, -1] : [1, 2, -1, -2];
      var d = pick(r, opsiL), arah = pick(r, ["baris", "kolom"]), a3 = [v0], u = 0;
      if (dua || (level === 3 && r() < 0.4)) { u = pick(r, opsiL.concat(at === "j" ? [2, -2] : [])); dua = false; a3 = [v0, norm(at, v0 + u), norm(at, v0 + 2 * u)]; }
      else { var pil = at === "r" ? [0, 45, 90, 135, 180, 225, 270, 315] : at === "j" ? [1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6, 7]; a3 = shuffle(pil.slice(), r).slice(0, 3); }
      if (new Set(a3).size < 3) return;
      R[at] = { t: "maju", arah: arah, d: d, a: a3, u: u };
    });
    if (semua.some(function (at) { return !R[at]; })) return null;
    function nilai(at, x, y) {
      var Q = R[at];
      if (Q.t === "tetap") return Q.v;
      if (Q.t === "latin") return Q.S[mod(y + Q.sh * x, 3)];
      if (Q.t === "baris") return Q.S[x];
      if (Q.t === "kolom") return Q.S[y];
      return Q.arah === "baris" ? norm(at, Q.a[x] + Q.d * y) : norm(at, Q.a[y] + Q.d * x);
    }
    var M = [], x, y;
    for (x = 0; x < 3; x++) { M.push([]); for (y = 0; y < 3; y++) { var f = {}; ATR.forEach(function (at) { f[at] = R[at] ? nilai(at, x, y) : null; }); M[x].push(f); } }
    var key = M[mr][mc];
    if (!M.every(function (L) { return L.every(figSah); })) return null;
    var Mk = M.map(function (L, xx) { return L.map(function (f, yy) { return xx === mr && yy === mc ? null : f; }); });
    for (var a = 0; a < semua.length; a++) { var pr = ramalSel(semua[a], Mk, mr, mc); if (pr.length !== 1 || pr[0] !== key[semua[a]]) return null; }
    var tunggal = {}, LET = [[0, -1, "kiri"], [0, 1, "kanan"], [-1, 0, "atas"], [1, 0, "bawah"]];
    aktif.forEach(function (at) {
      var out = [], kx = key[at], Q = R[at];
      function add(z, why) { z = norm(at, z); if (!sah(at, z) || z === kx || out.some(function (o) { return o.x === z; })) return; out.push({ x: z, why: why }); }
      LET.forEach(function (L) { var xx = mr + L[0], yy = mc + L[1]; if (xx < 0 || xx > 2 || yy < 0 || yy > 2) return; var z = M[xx][yy][at];
        if (Q.t === "maju" || Q.t === "tetap") add(z, U[at].nama + " disalin dari kotak di " + L[2] + " tanda tanya, padahal " + U[at].nama + " berubah dari kotak itu ke kotak tanda tanya");
        else if (Q.t === "latin") add(z, (at === "b" ? "bentuk" : "isi") + " ini sudah ada di " + (L[0] === 0 ? "baris" : "kolom") + " yang sama, padahal setiap " + (at === "b" ? "bentuk" : "isi") + " muncul sekali di tiap baris dan kolom");
        else if (Q.t === "baris" && L[0] !== 0) add(z, (at === "b" ? "bentuk" : "isi") + " ini milik baris lain, padahal " + (at === "b" ? "bentuk" : "isi") + " sama di sepanjang satu baris");
        else if (Q.t === "kolom" && L[1] !== 0) add(z, (at === "b" ? "bentuk" : "isi") + " ini milik kolom lain, padahal " + (at === "b" ? "bentuk" : "isi") + " sama di sepanjang satu kolom"); });
      if (Q.t === "maju") {
        var bar = Q.arah === "baris", pos = bar ? mc : mr;
        if (pos > 0) add((bar ? M[mr][mc - 1] : M[mr - 1][mc])[at] - Q.d, U[at].nama + " berubah ke arah sebaliknya dari kotak di " + (bar ? "kiri" : "atas") + " tanda tanya");
        else add((bar ? M[mr][mc + 1] : M[mr + 1][mc])[at] + Q.d, U[at].nama + " berubah ke arah sebaliknya dari kotak di " + (bar ? "kanan" : "bawah") + " tanda tanya");
        add(kx + Q.d, U[at].nama + " " + U[at].gerak + " satu langkah terlalu jauh");
        var kecil = at === "r" ? 45 : 1, sg = Q.d > 0 ? 1 : -1;
        add(kx - kecil * sg, kataDekat(at, -1, kx - kecil * sg, kx));
        add(kx + kecil * sg, kataDekat(at, 1, kx + kecil * sg, kx));
      }
      tunggal[at] = out;
    });
    var calon = gabungCalon(key, tunggal, aktif, figSah);
    var o = pilih(r, key, level === 1 ? calon.filter(function (c) { return c.why.length === 1; }) : calon, aktif, level >= 2);
    if (!o) return null;
    var cs = 96, gap = 8, body = "";
    for (x = 0; x < 3; x++) for (y = 0; y < 3; y++) body += x === mr && y === mc ? qBox(y * (cs + gap), x * (cs + gap), cs) : cell(M[x][y], y * (cs + gap), x * (cs + gap), cs);
    var ket = aktif.map(function (at) {
      var Q = R[at], nm = at === "b" ? "bentuk" : at === "i" ? "isi" : U[at].nama;
      if (Q.t === "latin") return nm + ": " + Q.S.map(function (c) { return at === "b" ? NB[c] : ISI[c]; }).join(", ") + " masing-masing muncul sekali di setiap baris dan kolom";
      if (Q.t === "baris") return nm + " sama di sepanjang tiap baris";
      if (Q.t === "kolom") return nm + " sama di sepanjang tiap kolom";
      var arahK = Q.arah === "baris" ? "dari kiri ke kanan di setiap baris" : "dari atas ke bawah di setiap kolom";
      var bag = [(at === "j" ? nm + " " + kataLangkah(at, Q.d) : nm + " " + U[at].jalan + " " + kataLangkah(at, Q.d)) + " " + arahK];
      bag.push(Q.u ? nm + " di awal setiap " + (Q.arah === "baris" ? "baris" : "kolom") + " " + (at === "j" ? "" : U[at].gerak + " ") + kataLangkah(at, Q.u) + " dibanding " + (Q.arah === "baris" ? "baris di atasnya" : "kolom di kirinya")
        : "setiap " + (Q.arah === "baris" ? "baris" : "kolom") + " punya awal sendiri");
      return bag.join(", dan ");
    });
    var bahas = "Periksa baris dan kolom per unsur: " + ket.join("; ") + "; unsur lain tetap. Kotak tanda tanya: " + desc(key) + ".";
    return { sub: "penalaran_matriks", level: level, pola: "matriks6_" + aktif.map(function (at) { return at + R[at].t.charAt(0) + (R[at].t === "maju" ? R[at].arah.charAt(0) + (R[at].u ? "2" : "") : ""); }).join(""),
      stem: "Gambar yang tepat untuk mengisi tanda tanya pada susunan berikut adalah …",
      svg: wrap(3 * cs + 2 * gap, 3 * cs + 2 * gap, body, "Susunan 3 × 3 gambar dengan satu tanda tanya di baris " + (mr + 1) + " kolom " + (mc + 1) + ". " + M.map(function (L, xx) { return "Baris " + (xx + 1) + ": " + L.map(function (f, yy) { return xx === mr && yy === mc ? "tanda tanya" : desc(f); }).join("; "); }).join(". ")),
      opsi: o.opsi, kunci: o.kunci, salah: o.salah, key: key, bahas: bahas, cek: { t: "matriks6", M: Mk } };
  }

  /* ---------- pembungkus ---------- */
  function bungkus(seed, maker, prefix) {
    var r = rng(seed * 48271 + 11), s = maker(r, seed);
    if (!s) return null;
    if (s.jadi) return s.jadi;
    var opsiTxt = s.opsi.map(desc);
    if (new Set(opsiTxt).size !== 5) return null;
    return { id: prefix + "_" + s.pola + "_" + JSON.stringify(s.cek).replace(/[^0-9]+/g, "").slice(0, 120) + "_" + opsiTxt.join("|").replace(/[^a-z0-9]+/gi, "").slice(0, 60), tes: "TIU", sub: s.sub, level: s.level, gen: true, pola: s.pola,
      stem: s.stem, svg: s.svg, opsi: opsiTxt, opsiSvg: s.opsi.map(optSVG), kunci: s.kunci, jawab: desc(s.key), bahas: s.bahas, salah: s.salah, cek: Object.assign({ opsi: s.opsi }, s.cek) };
  }
  var BARU = { serial: [makeSerial6, "GF6S"], analogi_gambar: [makeAnalogi6, "GF6A"], penalaran_matriks: [makeMatriks6, "GF6M"] };
  Object.keys(BARU).forEach(function (sub) {
    var lama = F[sub].make;
    F[sub].v6 = 6e9;
    F[sub].make = function (seed) { return seed >= 6e9 ? bungkus(seed - 6e9, BARU[sub][0], BARU[sub][1]) : lama(seed); };
  });
  F._v6 = { ramal: ramal, ramalAnalogi: ramalAnalogi, ramalSel: ramalSel, desc: desc, same: same };
})(typeof window !== "undefined" ? window : globalThis);
