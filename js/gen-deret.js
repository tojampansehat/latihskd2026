/* Generator soal deret angka.
   Setiap soal dibuat dari aturan yang jelas, lalu diperiksa: kalau ada aturan lain
   yang juga cocok dengan suku-suku yang ditampilkan tapi memberi jawaban berbeda,
   soal itu dibuang. Jawaban dihitung kode, bukan ditulis tangan. */
(function (root) {
  "use strict";

  function rng(seed) {
    var s = Math.abs(Math.floor(seed)) % 2147483647;
    if (s === 0) s = 1234567;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function diffs(t) { var d = []; for (var i = 1; i < t.length; i++) d.push(t[i] - t[i - 1]); return d; }
  function allEq(a) { for (var i = 1; i < a.length; i++) if (a[i] !== a[0]) return false; return a.length > 0; }
  function sgn(n) { return n >= 0 ? "+" + n : "−" + (-n); }   // v1.10: tanda minus (−), bukan tanda hubung
  function list(a) { return a.join(", "); }

  var PRIMA = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
  /* ---------- keluarga pola ---------- */
  var FAM_BARU = [
    { id: "prima", level: 2, make: function (r) {
        var k = ri(r, 0, 8), c = pick(r, [0, 0, 1, 2, 3, 5]), t = PRIMA.slice(k, k + 6).map(function (p) { return p + c; }), nx = PRIMA[k + 6] + c;
        return { t: t, nx: nx, expl: (c ? "Setiap suku = bilangan prima berurutan ditambah " + c + " (" + PRIMA.slice(k, k + 6).join(", ") + "). Bilangan prima berikutnya " + PRIMA[k + 6] + ", jadi " + PRIMA[k + 6] + " + " + c + " = " + nx + "." : "Deret ini berisi bilangan prima berurutan (hanya habis dibagi 1 dan dirinya sendiri). Bilangan prima setelah " + t[5] + " adalah " + nx + ".") };
      } },
    { id: "pangkat_tiga", level: 2, make: function (r) {
        var k = ri(r, 1, 6), c = pick(r, [0, 1, 2, -1, 3, 5]), t = [];
        for (var i = 0; i < 6; i++) t.push(Math.pow(k + i, 3) + c);
        var nx = Math.pow(k + 6, 3) + c;
        return { t: t, nx: nx, expl: "Setiap suku = bilangan pangkat tiga " + (c > 0 ? "ditambah " + c : c < 0 ? "dikurangi " + (-c) : "") + ": " + k + "³" + (c > 0 ? " + " + c : c < 0 ? " − " + (-c) : "") + " = " + t[0] + ", dan seterusnya. Suku berikutnya " + (k + 6) + "³" + (c > 0 ? " + " + c : c < 0 ? " − " + (-c) : "") + " = " + nx + "." };
      } }
  ];
  var FAM = [
    { id: "aritmetika", level: 1, make: function (r) {
        var a = ri(r, 2, 60), d = pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, -3, -4, -6, -7]);
        if (d < 0) a += 80;
        var t = []; for (var i = 0; i < 6; i++) t.push(a + i * d);
        var nx = a + 6 * d;
        return { t: t, nx: nx, expl: "Selisih antarsuku selalu " + sgn(d) + ". Suku berikutnya " + t[5] + " " + (d >= 0 ? "+ " + d : "− " + (-d)) + " = " + nx + "." };
      } },
    { id: "geometri", level: 1, make: function (r) {
        var mode = pick(r, ["x2", "x2", "x3", "x4", "bagi"]), t = [], i, nx, n;
        if (mode === "bagi") { var a0 = ri(r, 1, 9) * 3 * 32; n = 6; for (i = 0; i < n; i++) t.push(a0 / Math.pow(2, i)); nx = t[n - 1] / 2;
          return { t: t, nx: nx, expl: "Setiap suku dibagi 2. Suku berikutnya " + t[n - 1] + " ÷ 2 = " + nx + "." }; }
        var q = mode === "x2" ? 2 : mode === "x3" ? 3 : 4;
        var a = q === 2 ? ri(r, 1, 15) : q === 3 ? ri(r, 1, 6) : ri(r, 1, 3); n = q === 2 ? 6 : 5;
        for (i = 0; i < n; i++) t.push(a * Math.pow(q, i));
        nx = t[n - 1] * q;
        return { t: t, nx: nx, expl: "Setiap suku dikali " + q + ". Suku berikutnya " + t[n - 1] + " × " + q + " = " + nx + "." };
      } },
    { id: "selisih_bertingkat", level: 2, make: function (r) {
        var a = ri(r, 1, 60), d0 = ri(r, 1, 12), c = ri(r, 1, 6);
        var t = [a]; for (var i = 1; i < 6; i++) t.push(t[i - 1] + d0 + (i - 1) * c);
        var dn = d0 + 5 * c, nx = t[5] + dn;
        return { t: t, nx: nx, expl: "Selisihnya " + list(diffs(t).map(sgn)) + ", yang selalu bertambah " + c + ". Selisih berikutnya " + sgn(dn) + ", jadi " + t[5] + " + " + dn + " = " + nx + "." };
      } },
    { id: "berselang", level: 3, make: function (r) {
        var a = ri(r, 1, 20), d1 = ri(r, 2, 7), b = ri(r, 20, 60), d2 = pick(r, [-5, -4, -3, -2, 3, 4, 5, 6, 8, 9, 10]);
        if (d2 === d1) d2 += 1;
        var t = []; for (var i = 0; i < 7; i++) t.push(i % 2 === 0 ? a + (i / 2) * d1 : b + ((i - 1) / 2) * d2);
        var nx = b + 3 * d2;
        return { t: t, nx: nx, expl: "Ada dua deret yang berselang. Suku ke-1, 3, 5, 7: " + list([t[0], t[2], t[4], t[6]]) + " (selisih " + sgn(d1) + "). Suku ke-2, 4, 6: " + list([t[1], t[3], t[5]]) + " (selisih " + sgn(d2) + "). Suku ke-8 ikut deret genap: " + t[5] + " " + (d2 >= 0 ? "+ " + d2 : "− " + (-d2)) + " = " + nx + "." };
      } },
    { id: "fibonacci", level: 2, make: function (r) {
        var x = ri(r, 1, 15), y = ri(r, 1, 15);
        var t = [x, y]; for (var i = 2; i < 7; i++) t.push(t[i - 1] + t[i - 2]);
        var nx = t[5] + t[6];
        return { t: t, nx: nx, expl: "Setiap suku adalah jumlah dua suku sebelumnya (mulai suku ke-3: " + t[0] + " + " + t[1] + " = " + t[2] + "). Suku berikutnya " + t[5] + " + " + t[6] + " = " + nx + "." };
      } },
    { id: "operasi_bergantian", level: 3, make: function (r) {
        var a = ri(r, 1, 12), p = ri(r, 1, 9), q = pick(r, [2, 3]), addFirst = r() < 0.5;
        var t = [a]; for (var i = 1; i < 6; i++) { var add = (i % 2 === 1) === addFirst; t.push(add ? t[i - 1] + p : t[i - 1] * q); }
        var addNext = (6 % 2 === 1) === addFirst; var nx = addNext ? t[5] + p : t[5] * q;
        var ops = addFirst ? ["+" + p, "×" + q] : ["×" + q, "+" + p];
        return { t: t, nx: nx, expl: "Operasinya bergantian: " + ops[0] + ", lalu " + ops[1] + ", berulang. Langkah berikutnya " + (addNext ? "+" + p : "×" + q) + ": " + t[5] + (addNext ? " + " + p : " × " + q) + " = " + nx + "." };
      } },
    { id: "kuadrat", level: 2, make: function (r) {
        var k = ri(r, 1, 10), c = pick(r, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
        var t = []; for (var i = 0; i < 6; i++) t.push((i + k) * (i + k) + c);
        var nx = (6 + k) * (6 + k) + c;
        return { t: t, nx: nx, expl: "Setiap suku = bilangan kuadrat " + (c > 0 ? "ditambah " + c : "dikurangi " + (-c)) + ": " + (k * k) + " " + (c > 0 ? "+ " + c : "− " + (-c)) + " = " + t[0] + ", " + ((k + 1) * (k + 1)) + " " + (c > 0 ? "+ " + c : "− " + (-c)) + " = " + t[1] + ", dan seterusnya. Berikutnya " + ((6 + k) * (6 + k)) + " " + (c > 0 ? "+ " + c : "− " + (-c)) + " = " + nx + ". (Cara lain: selisihnya bertambah 2.)" };
      } },
    { id: "kali_tambah", level: 3, make: function (r) {
        var c = pick(r, [-2, -1, 1, 2, 3]), a = ri(r, Math.max(1, 1 - c), 8);
        var t = [a]; for (var i = 1; i < 6; i++) t.push(2 * t[i - 1] + c);
        var nx = 2 * t[5] + c;
        return { t: t, nx: nx, expl: "Setiap suku = suku sebelumnya × 2 " + (c > 0 ? "+ " + c : "− " + (-c)) + ". Contoh: " + t[0] + " × 2 " + (c > 0 ? "+ " + c : "− " + (-c)) + " = " + t[1] + ". Berikutnya " + t[5] + " × 2 " + (c > 0 ? "+ " + c : "− " + (-c)) + " = " + nx + "." };
      } },
    { id: "selisih_kali", level: 3, make: function (r) {
        var a = ri(r, 1, 40), d = ri(r, 1, 6), q = 2;
        var t = [a]; for (var i = 1; i < 6; i++) t.push(t[i - 1] + d * Math.pow(q, i - 1));
        var dn = d * Math.pow(q, 5), nx = t[5] + dn;
        return { t: t, nx: nx, expl: "Selisihnya " + list(diffs(t).map(sgn)) + ", selalu dikali 2. Selisih berikutnya " + sgn(dn) + ", jadi " + t[5] + " + " + dn + " = " + nx + "." };
      } }
  ];

  /* ---------- pemeriksa ambiguitas ----------
     Mencoba berbagai aturan umum. Setiap aturan yang cocok dengan semua suku
     menghasilkan tebakan suku berikutnya. Soal hanya lolos kalau semua tebakan sama. */
  function predictions(t) {
    var P = [], n = t.length, d = diffs(t);
    if (allEq(d)) P.push(t[n - 1] + d[0]);
    var dd = diffs(d);
    if (dd.length >= 3 && allEq(dd)) P.push(t[n - 1] + d[d.length - 1] + dd[0]);
    var d3 = diffs(dd);
    if (d3.length >= 2 && allEq(d3)) P.push(t[n - 1] + d[d.length - 1] + dd[dd.length - 1] + d3[0]);
    var okR = t.every(function (x) { return x !== 0; });
    if (okR) { var rr = t[1] / t[0], ok = true; for (var i = 2; i < n; i++) if (Math.abs(t[i] / t[i - 1] - rr) > 1e-9) ok = false; if (ok) P.push(t[n - 1] * rr); }
    if (n >= 5) { // berselang
      var ev = [], od = []; for (var j = 0; j < n; j++) (j % 2 === 0 ? ev : od).push(t[j]);
      var de = diffs(ev), dO = diffs(od);
      if (de.length >= 2 && dO.length >= 2 && allEq(de) && allEq(dO)) P.push(n % 2 === 0 ? ev[ev.length - 1] + de[0] : od[od.length - 1] + dO[0]);
      if (de.length >= 2 && dO.length >= 2 && ev.every(function (x) { return x !== 0; }) && od.every(function (x) { return x !== 0; })) {
        var re = ev[1] / ev[0], ro = od[1] / od[0], g = true;
        for (var a = 2; a < ev.length; a++) if (Math.abs(ev[a] / ev[a - 1] - re) > 1e-9) g = false;
        for (var b = 2; b < od.length; b++) if (Math.abs(od[b] / od[b - 1] - ro) > 1e-9) g = false;
        if (g) P.push(n % 2 === 0 ? ev[ev.length - 1] * re : od[od.length - 1] * ro);
      }
    }
    var fib = n >= 4; for (var f = 2; f < n; f++) if (t[f] !== t[f - 1] + t[f - 2]) fib = false;
    if (fib) P.push(t[n - 1] + t[n - 2]);
    if (d[0] !== 0) { // x(n+1) = m x(n) + c
      var m = d[1] / d[0], c = t[1] - m * t[0], lin = Number.isInteger(m) && m !== 1;
      for (var k = 1; k < n; k++) if (Math.abs(t[k] - (m * t[k - 1] + c)) > 1e-9) lin = false;
      if (lin) P.push(m * t[n - 1] + c);
    }
    [true, false].forEach(function (addFirst) { // +p dan ×q bergantian
      var p = null, q = null, ok2 = true;
      for (var s = 1; s < n; s++) {
        var add = (s % 2 === 1) === addFirst;
        if (add) { var pp = t[s] - t[s - 1]; if (p === null) p = pp; else if (pp !== p) ok2 = false; }
        else { if (t[s - 1] === 0) { ok2 = false; break; } var qq = t[s] / t[s - 1]; if (q === null) q = qq; else if (Math.abs(qq - q) > 1e-9) ok2 = false; }
      }
      if (ok2 && p !== null && q !== null && Number.isInteger(q) && q >= 2 && p !== 0) P.push(((n % 2 === 1) === addFirst) ? t[n - 1] + p : t[n - 1] * q);
    });
    if (d.length >= 3 && d.every(function (x) { return x !== 0; })) { // selisih geometri
      var qr = d[1] / d[0], gd = qr !== 1;
      for (var e = 2; e < d.length; e++) if (Math.abs(d[e] / d[e - 1] - qr) > 1e-9) gd = false;
      if (gd) P.push(t[n - 1] + d[d.length - 1] * qr);
    }
    if (d.length >= 4) { var per2 = true; for (var h = 2; h < d.length; h++) if (d[h] !== d[h - 2]) per2 = false; if (per2 && !allEq(d)) P.push(t[n - 1] + d[d.length - 2]); }
    return P;
  }

  function unambiguous(t, nx) {
    var P = predictions(t);
    if (P.length === 0) return false;              // aturan kita sendiri harus terdeteksi
    for (var i = 0; i < P.length; i++) if (Math.abs(P[i] - nx) > 1e-9) return false;
    return true;
  }

  /* Pengecoh: kesalahan yang umum lebih dulu, lalu angka pengisi. Posisi kunci di antara nilai pilihan
     (terkecil … terbesar) diacak merata, supaya kunci tidak bisa ditebak dari "pilih yang di tengah". */
  function distractors(r, t, nx) {
    var d = diffs(t), n = t.length, last = t[n - 1], ld = d[d.length - 1], used = {}, pool = [];
    used[nx] = 1;
    function add(v, why) { if (Number.isInteger(v) && v >= 0 && !used[v]) { used[v] = 1; pool.push({ v: v, why: why || "" }); return true; } return false; }
    add(last + ld, "Selisih terakhir (" + sgn(ld) + ") dianggap tetap, padahal polanya berubah.");
    add(last + d[0], "Memakai selisih pertama (" + sgn(d[0]) + ") untuk suku berikutnya.");
    if (n >= 5) add(t[n - 2] + (t[n - 2] - t[n - 4]), "Melanjutkan deret suku yang salah (ganjil dan genap tertukar).");
    add(nx + (nx - last), "Langkah berikutnya diterapkan dua kali.");
    var below = pool.filter(function (x) { return x.v < nx; }), above = pool.filter(function (x) { return x.v > nx; });
    var k = Math.floor(r() * 5), lo = below.slice(0, k), hi = above.slice(0, 4 - k);
    var steps = [1, 2, 3, 4, 5, Math.abs(ld) || 1].filter(function (x) { return x > 0 && x <= Math.max(5, Math.abs(nx) / 4); });
    function filler(sign) {
      for (var tries = 0; tries < 80; tries++) {
        var anchors = [nx].concat(lo.concat(hi).map(function (x) { return x.v; })), a = anchors[Math.floor(r() * anchors.length)];
        var v = a + sign * steps[Math.floor(r() * steps.length)] * (1 + Math.floor(r() * 3));
        if ((sign < 0 ? v < nx : v > nx) && v >= 0 && !used[v]) { used[v] = 1; return { v: v, why: "" }; }
      }
      return null;
    }
    while (lo.length < k) { var f = filler(-1); if (!f) break; lo.push(f); }
    while (lo.length + hi.length < 4) { var g = filler(1); if (!g) return null; hi.push(g); }
    return lo.concat(hi);
  }

  /* ---------- deret huruf: aturan angka yang sama pada urutan alfabet (A = 1 … Z = 26) ---------- */
  function L(n) { return String.fromCharCode(64 + n); }
  function makeHuruf(r) {
    var jenis = pick(r, ["loncat", "loncat", "berselang", "bertingkat", "mundur"]), t = [], nx, ex, i;
    if (jenis === "loncat" || jenis === "mundur") {
      var d = ri(r, 2, 5) * (jenis === "mundur" ? -1 : 1), a = jenis === "mundur" ? ri(r, 22, 26) : ri(r, 1, 5);
      for (i = 0; i < 6; i++) t.push(a + i * d); nx = a + 6 * d;
      ex = "Setiap huruf " + (d > 0 ? "maju " + d : "mundur " + (-d)) + " langkah dalam alfabet (" + t.map(function (v) { return L(v) + "=" + v; }).join(", ") + "). Berikutnya " + t[5] + (d > 0 ? " + " + d : " − " + (-d)) + " = " + nx + ", yaitu " + L(nx) + ".";
    } else if (jenis === "berselang") {
      var a1 = ri(r, 1, 4), d1 = ri(r, 2, 3), b1 = ri(r, 14, 18), d2 = pick(r, [-2, -1, 1, 2]);
      if (d2 === d1) d2 = -1;
      for (i = 0; i < 7; i++) t.push(i % 2 === 0 ? a1 + (i / 2) * d1 : b1 + ((i - 1) / 2) * d2); nx = b1 + 3 * d2;
      ex = "Ada dua deret huruf yang berselang. Huruf ke-1, 3, 5, 7: " + [0, 2, 4, 6].map(function (k) { return L(t[k]); }).join(", ") + " (maju " + d1 + "). Huruf ke-2, 4, 6: " + [1, 3, 5].map(function (k) { return L(t[k]); }).join(", ") + " (" + (d2 > 0 ? "maju " + d2 : "mundur " + (-d2)) + "). Huruf berikutnya ikut deret kedua: " + L(nx) + ".";
    } else {
      var s0 = ri(r, 1, 3); t = [s0]; for (i = 1; i < 6; i++) t.push(t[i - 1] + i); nx = t[5] + 6;
      ex = "Lompatannya bertambah satu: +1, +2, +3, +4, +5 (" + t.map(function (v) { return L(v) + "=" + v; }).join(", ") + "). Lompatan berikutnya +6: " + t[5] + " + 6 = " + nx + ", yaitu " + L(nx) + ".";
    }
    return { t: t, nx: nx, expl: ex, pola: "huruf_" + jenis };
  }
  function hurufItem(r, seed) {
    var s = makeHuruf(r);
    if (s.t.concat([s.nx]).some(function (v) { return v < 1 || v > 26; })) return null;
    if (new Set(s.t).size !== s.t.length || !unambiguous(s.t, s.nx)) return null;
    var cand = [s.nx + 1, s.nx - 1, s.nx + 2, s.nx - 2, s.nx + 3, s.t[s.t.length - 1] + (s.t[s.t.length - 1] - s.t[s.t.length - 2]), s.nx - 3].filter(function (v, k, a) { return v >= 1 && v <= 26 && v !== s.nx && a.indexOf(v) === k; });
    if (cand.length < 4) return null;
    var why = function (v) { return v === s.t[s.t.length - 1] + (s.t[s.t.length - 1] - s.t[s.t.length - 2]) ? "Hanya meneruskan lompatan terakhir tanpa melihat pola seluruh deret." : "Meleset " + Math.abs(v - s.nx) + " huruf dari pola; periksa lagi nomor urut huruf."; };
    var opts = cand.slice(0, 4).map(function (v) { return { v: v, why: why(v) }; }).concat([{ v: s.nx, key: true }]);
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
    return {
      id: "GDH_" + s.t.join("_") + "_N" + s.nx, jawab: s.nx, huruf: true,
      tes: "TIU", sub: "deret_angka", level: 2, gen: true, pola: s.pola,
      stem: "Huruf yang tepat untuk melanjutkan deret berikut adalah …",
      deret: s.t.map(L).join(",  ") + ",  …",
      opsi: opts.map(function (o) { return L(o.v); }), kunci: opts.findIndex(function (o) { return o.key; }),
      salah: opts.map(function (o) { return o.key ? "" : o.why; }),
      bahas: s.expl + " Tips: hafalkan patokan E = 5, J = 10, O = 15, T = 20, Y = 25."
    };
  }
  /* ---------- dua suku berikutnya: suku terakhir disembunyikan, peserta mencari dua suku ---------- */
  function duaItem(r, fam, s) {
    var u = s.t.slice(0, s.t.length - 1), a = s.t[s.t.length - 1], b = s.nx;
    var aman5 = { aritmetika: 1, geometri: 1, kuadrat: 1, pangkat_tiga: 1, prima: 1, selisih_bertingkat: 1 };   // pola lain butuh ≥ 6 suku tampil agar tidak ada aturan lain yang cocok
    if (u.length < (aman5[fam.id] ? 5 : 6) || !unambiguous(u, a) || !unambiguous(s.t, b)) return null;
    var w = distractors(r, s.t, b); if (!w) return null;
    var wa = [a + 1, a - 1, a + 2, a - 2].filter(function (v) { return v >= 0 && u.indexOf(v) < 0; });
    var pairs = [[wa[0], b, "Suku pertama keliru, padahal suku kedua dihitung dari suku pertama."], [a, w[0].v, w[0].why || "Suku kedua tidak mengikuti pola."], [wa[1], w[1].v, "Kedua suku tidak mengikuti pola."], [a, w[1].v, w[1].why || "Suku kedua tidak mengikuti pola."]];
    var opts = pairs.map(function (p) { return { v: p[0] + ", " + p[1], why: p[2] }; }).concat([{ v: a + ", " + b, key: true }]);
    if (new Set(opts.map(function (o) { return o.v; })).size !== 5) return null;
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
    return {
      id: "GD2_" + u.join("_") + "_N" + a + "_" + b, jawab: [a, b], dua: true,
      tes: "TIU", sub: "deret_angka", level: Math.min(3, fam.level + 1), gen: true, pola: fam.id + "_dua",
      stem: "Dua bilangan yang tepat untuk melanjutkan deret berikut adalah …",
      deret: u.join(",  ") + ",  …,  …",
      opsi: opts.map(function (o) { return o.v; }), kunci: opts.findIndex(function (o) { return o.key; }),
      salah: opts.map(function (o) { return o.key ? "" : o.why; }),
      bahas: s.expl.replace(/Suku berikutnya[^.]*\./, "").trim() + " Dua suku berikutnya: " + a + " lalu " + b + "."
    };
  }

  /* Membuat satu soal dari seed. Mengembalikan null kalau seed ini menghasilkan soal ambigu. */
  /* Seed < 1e9: perilaku lama (v1.0–v1.1) dipertahankan persis, supaya riwayat dan paket tryout lama tetap sama.
     Seed ≥ 1e9: ruang seed baru (v1.2) berisi deret huruf, bilangan prima, pangkat tiga, dan dua suku berikutnya. */
  var NS2 = 1e9;
  function make(seed) {
    if (seed >= NS2) return makeV2(seed - NS2);
    var r = rng(seed * 7919 + 17), jalur = 0.5;
    var fam = FAM[Math.floor(r() * FAM.length)];
    var s = fam.make(r);
    if (!s.t.every(Number.isInteger) || !Number.isInteger(s.nx)) return null;
    if (Math.max.apply(null, s.t.concat([s.nx]).map(Math.abs)) > 5000) return null;
    if (new Set(s.t).size !== s.t.length) return null;          // tolak deret dengan suku kembar
    if (s.t.concat([s.nx]).some(function (v) { return v < 0; })) return null; // hanya bilangan cacah
    if (!unambiguous(s.t, s.nx)) return null;
    var wrong = distractors(r, s.t, s.nx); if (!wrong) return null;
    var opts = wrong.concat([{ v: s.nx, key: true }]);
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
    var kunci = opts.findIndex(function (o) { return o.key; });
    return {
      id: "GDR_" + s.t.join("_") + "_N" + s.nx, jawab: s.nx,
      tes: "TIU", sub: "deret_angka", level: fam.level, gen: true, pola: fam.id,
      stem: "Bilangan yang tepat untuk melanjutkan deret berikut adalah …",
      deret: s.t.join(",  ") + ",  …",
      opsi: opts.map(function (o) { return String(o.v); }),
      kunci: kunci,
      salah: opts.map(function (o) { return o.key ? "" : o.why; }),
      bahas: s.expl
    };
  }

  function makeV2(seed) {
    var r = rng(seed * 7919 + 29), jalur = r();
    if (jalur < 0.35) return hurufItem(r, seed);
    var semua = FAM.concat(FAM_BARU), fam = jalur < 0.6 ? FAM_BARU[Math.floor(r() * FAM_BARU.length)] : semua[Math.floor(r() * semua.length)];
    var s = fam.make(r);
    if (!s.t.every(Number.isInteger) || !Number.isInteger(s.nx)) return null;
    if (Math.max.apply(null, s.t.concat([s.nx]).map(Math.abs)) > 5000) return null;
    if (new Set(s.t).size !== s.t.length || s.t.concat([s.nx]).some(function (v) { return v < 0; })) return null;
    if (jalur >= 0.6) return s.t.length >= 6 ? duaItem(r, fam, s) : null;
    if (!unambiguous(s.t, s.nx)) return null;
    var wrong = distractors(r, s.t, s.nx); if (!wrong) return null;
    var opts = wrong.concat([{ v: s.nx, key: true }]);
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
    return { id: "GDR_" + s.t.join("_") + "_N" + s.nx, jawab: s.nx, tes: "TIU", sub: "deret_angka", level: fam.level, gen: true, pola: fam.id,
      stem: "Bilangan yang tepat untuk melanjutkan deret berikut adalah …", deret: s.t.join(",  ") + ",  …",
      opsi: opts.map(function (o) { return String(o.v); }), kunci: opts.findIndex(function (o) { return o.key; }),
      salah: opts.map(function (o) { return o.key ? "" : o.why; }), bahas: s.expl };
  }

  root.GEN_DERET = { make: make, v2: NS2, predictions: predictions, families: FAM.concat(FAM_BARU).map(function (f) { return f.id; }) };
})(typeof window !== "undefined" ? window : globalThis);
