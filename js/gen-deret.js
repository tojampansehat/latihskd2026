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


  /* ---------- v1.11: deret angka dalam tabel 3 × 3 (ruang seed ≥ 3e9) ----------
     Di setiap baris (atau setiap kolom) berlaku aturan yang sama: angka ketiga = f(angka pertama, angka kedua).
     Dua baris lengkap tidak pernah cukup kalau semua rumus dibolehkan (rumus linear dengan dua konstanta
     selalu bisa dicocokkan), jadi soal hanya diterima kalau SEMUA aturan wajar di pustaka CEK
     (paling banyak satu konstanta, dibaca per baris maupun per kolom) yang cocok dengan dua garis lengkap
     memberi nilai x yang sama. Aturan yang hanya cocok di baris pertama dipakai sebagai pengecoh. */
  var NS3 = 3e9, SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function sup(v) { return String(v).split("").map(function (c) { return SUP[c] || c; }).join(""); }
  function pw(b, e) { var r = 1; for (var i = 0; i < e; i++) r *= b; return r; }
  // e(A, B): rumus dengan A dan B berupa teks (nama sel atau angka); p: perlu kurung bila dikali konstanta
  var BASIS = [
    { id: "jumlah", g: function (a, b) { return a + b; }, e: function (A, B) { return A + " + " + B; }, p: 1 },
    { id: "selisih", g: function (a, b) { return a - b; }, e: function (A, B) { return A + " − " + B; }, p: 1 },
    { id: "selisih_balik", g: function (a, b) { return b - a; }, e: function (A, B) { return B + " − " + A; }, p: 1 },
    { id: "kali", g: function (a, b) { return a * b; }, e: function (A, B) { return A + " × " + B; } },
    { id: "kuadrat_dijumlah", g: function (a, b) { return a * a + b * b; }, e: function (A, B) { return A + "² + " + B + "²"; }, p: 1 },
    { id: "kuadrat_dikurang", g: function (a, b) { return a * a - b * b; }, e: function (A, B) { return A + "² − " + B + "²"; }, p: 1 },
    { id: "kuadrat_dikurang_balik", g: function (a, b) { return b * b - a * a; }, e: function (A, B) { return B + "² − " + A + "²"; }, p: 1 },
    { id: "jumlah_dikuadrat", g: function (a, b) { return (a + b) * (a + b); }, e: function (A, B) { return "(" + A + " + " + B + ")²"; } },
    { id: "selisih_dikuadrat", g: function (a, b) { return (a - b) * (a - b); }, e: function (A, B) { return "(" + A + " − " + B + ")²"; } },
    { id: "kuadrat_tambah", g: function (a, b) { return a * a + b; }, e: function (A, B) { return A + "² + " + B; }, p: 1 },
    { id: "tambah_kuadrat", g: function (a, b) { return a + b * b; }, e: function (A, B) { return A + " + " + B + "²"; }, p: 1 },
    { id: "kuadrat_kurang", g: function (a, b) { return a * a - b; }, e: function (A, B) { return A + "² − " + B; }, p: 1 },
    { id: "kuadrat_kurang_balik", g: function (a, b) { return b * b - a; }, e: function (A, B) { return B + "² − " + A; }, p: 1 },
    { id: "kali_tambah_jumlah", g: function (a, b) { return a * b + a + b; }, e: function (A, B) { return A + " × " + B + " + " + A + " + " + B; }, p: 1 },
    { id: "kali_kurang_jumlah", g: function (a, b) { return a * b - a - b; }, e: function (A, B) { return A + " × " + B + " − " + A + " − " + B; }, p: 1 },
    { id: "kubik_tambah", g: function (a, b) { return a * a * a + b; }, e: function (A, B) { return A + "³ + " + B; }, p: 1 },
    { id: "tambah_kubik", g: function (a, b) { return a + b * b * b; }, e: function (A, B) { return A + " + " + B + "³"; }, p: 1 },
    { id: "kubik_kurang", g: function (a, b) { return a * a * a - b; }, e: function (A, B) { return A + "³ − " + B; }, p: 1 },
    { id: "kurang_kuadrat", g: function (a, b) { return a - b * b; }, e: function (A, B) { return A + " − " + B + "²"; }, p: 1 },
    { id: "kurang_kuadrat_balik", g: function (a, b) { return b - a * a; }, e: function (A, B) { return B + " − " + A + "²"; }, p: 1 },
    { id: "kali_tambah_a", g: function (a, b) { return a * b + a; }, e: function (A, B) { return A + " × " + B + " + " + A; }, p: 1 },
    { id: "kali_tambah_b", g: function (a, b) { return a * b + b; }, e: function (A, B) { return A + " × " + B + " + " + B; }, p: 1 },
    { id: "kali_kurang_a", g: function (a, b) { return a * b - a; }, e: function (A, B) { return A + " × " + B + " − " + A; }, p: 1 },
    { id: "kali_kurang_b", g: function (a, b) { return a * b - b; }, e: function (A, B) { return A + " × " + B + " − " + B; }, p: 1 },
    { id: "kuadrat_kali", g: function (a, b) { return a * a * b; }, e: function (A, B) { return A + "² × " + B; } },
    { id: "kali_kuadrat", g: function (a, b) { return a * b * b; }, e: function (A, B) { return A + " × " + B + "²"; } },
    { id: "pangkat", g: function (a, b) { return b >= 0 && b <= 8 ? pw(a, b) : NaN; }, e: function (A, B) { return /^\d+$/.test(B) ? A + sup(B) : A + " pangkat " + B; } },
    { id: "pangkat_balik", g: function (a, b) { return a >= 0 && a <= 8 ? pw(b, a) : NaN; }, e: function (A, B) { return /^\d+$/.test(A) ? B + sup(A) : B + " pangkat " + A; } },
    { id: "jumlah_tetap", g: function (a, b) { return -(a + b); }, tetap: 1 }
  ];
  // Aturan wajar = paling banyak SATU angka yang tidak ada di tabel (koefisien atau konstanta). Pangkat 2 dan 3 tidak dihitung.
  // Bentuk dengan koefisien (2 × a + b, a − 3 × b, …) sudah memakai jatahnya, jadi tidak boleh ditambah konstanta lagi (n: 1).
  [2, 3, 4].forEach(function (c) {
    [["%a_tambah_b", function (a, b) { return c * a + b; }, function (A, B) { return c + " × " + A + " + " + B; }],
     ["a_tambah_%b", function (a, b) { return a + c * b; }, function (A, B) { return A + " + " + c + " × " + B; }],
     ["%a_kurang_b", function (a, b) { return c * a - b; }, function (A, B) { return c + " × " + A + " − " + B; }],
     ["a_kurang_%b", function (a, b) { return a - c * b; }, function (A, B) { return A + " − " + c + " × " + B; }],
     ["%b_kurang_a", function (a, b) { return c * b - a; }, function (A, B) { return c + " × " + B + " − " + A; }],
     ["b_kurang_%a", function (a, b) { return b - c * a; }, function (A, B) { return B + " − " + c + " × " + A; }]
    ].forEach(function (x) { BASIS.push({ id: x[0].replace("%", c), n: 1, g: x[1], e: x[2], p: 1 }); });
  });
  // konstanta di dalam rumus: (a + k) × b, a × (b + k), dan pembagian yang hasilnya bulat
  var KD = [-12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], KB = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  function tk(k) { return k > 0 ? " + " + k : " − " + (-k); }
  BASIS.push(
    { id: "tambah_lalu_kali", dalam: KD, f: function (a, b, k) { return (a + k) * b; }, e: function (A, B, k) { return "(" + A + tk(k) + ") × " + B; } },
    { id: "kali_lalu_tambah", dalam: KD, f: function (a, b, k) { return a * (b + k); }, e: function (A, B, k) { return A + " × (" + B + tk(k) + ")"; } },
    { id: "jumlah_bagi", dalam: KB, f: function (a, b, k) { return (a + b) / k; }, e: function (A, B, k) { return "(" + A + " + " + B + ") : " + k; } },
    { id: "selisih_bagi", dalam: KB, f: function (a, b, k) { return (a - b) / k; }, e: function (A, B, k) { return "(" + A + " − " + B + ") : " + k; } },
    { id: "kali_bagi", dalam: KB, f: function (a, b, k) { return a * b / k; }, e: function (A, B, k) { return A + " × " + B + " : " + k; } });
  var BAS = {}; BASIS.forEach(function (x) { BAS[x.id] = x; });
  // aturan = basis + operasi konstanta: "" (tanpa konstanta), "+" (ditambah k), "x" (dikali k)
  function nilai(at, a, b) { if (at.b.dalam) return at.b.f(a, b, at.k); var v = at.b.g(a, b); return at.op === "+" ? v + at.k : at.op === "x" ? v * at.k : v; }
  function cocokK(b, op, a, bb, c) {           // konstanta yang membuat satu garis cocok, atau null
    if (b.dalam) { for (var i = 0; i < b.dalam.length; i++) if (b.f(a, bb, b.dalam[i]) === c) return b.dalam[i]; return null; }
    var v = b.g(a, bb); if (!isFinite(v)) return null;
    if (op === "") return v === c ? 0 : null;
    if (op === "+") { var k = c - v; return k !== 0 && Math.abs(k) <= (b.tetap ? 100 : 20) ? k : null; }
    if (v === 0 || c % v !== 0) return null; var m = c / v; return m >= 2 && m <= 9 ? m : null;
  }
  // semua aturan pustaka CEK yang cocok dengan dua garis lengkap
  function aturanCocok(g1, g2) {
    var out = [];
    BASIS.forEach(function (b) {
      (b.tetap ? ["+"] : b.n || b.dalam ? [""] : ["", "+", "x"]).forEach(function (op) {
        var k = cocokK(b, op, g1[0], g1[1], g1[2]); if (k === null) return;
        var at = { b: b, op: op, k: k }; if (nilai(at, g2[0], g2[1]) === g2[2]) out.push(at);
      });
    });
    return out;
  }
  // nilai x untuk satu garis berisi x (posisi 0, 1, atau 2) menurut satu aturan; daftar semua solusi 0..400
  function solusiX(at, gar) {
    var pos = gar.indexOf("x");
    if (pos === 2) { var v = nilai(at, gar[0], gar[1]); return Number.isInteger(v) && v >= 0 ? [v] : []; }
    var sol = [];
    for (var x = 0; x <= 400; x++) { var a = pos === 0 ? x : gar[0], b = pos === 1 ? x : gar[1]; if (nilai(at, a, b) === gar[2]) sol.push(x); }
    return sol;
  }
  function garis(M, kolom) { return kolom ? [0, 1, 2].map(function (j) { return [M[0][j], M[1][j], M[2][j]]; }) : M.map(function (r) { return r.slice(); }); }
  // semua nilai x yang dihasilkan aturan wajar mana pun (per baris dan per kolom)
  function jawabanMungkin(M) {
    var hasil = {};
    [false, true].forEach(function (kolom) {
      var G = garis(M, kolom), lengkap = G.filter(function (g) { return g.indexOf("x") < 0; }), gx = G.filter(function (g) { return g.indexOf("x") >= 0; })[0];
      if (lengkap.length < 2) return;
      aturanCocok(lengkap[0], lengkap[1]).forEach(function (at) {
        var s = solusiX(at, gx); if (s.length === 0) return;
        hasil[s.join("|")] = (hasil[s.join("|")] || []).concat([{ at: at, kolom: kolom }]);
      });
    });
    return hasil;
  }
  function rumus(at, A, B) {                 // teks rumus dengan konstanta
    if (at.b.dalam) return at.b.e(A, B, at.k);
    var e = at.b.e(A, B);
    if (at.op === "+") return e + (at.k > 0 ? " + " + at.k : " − " + (-at.k));
    if (at.op === "x") return (at.b.p ? "(" + e + ")" : e) + " × " + at.k;
    return e;
  }
  var GEN_TABEL = [   // aturan yang dipakai membuat soal: [basis, op, pilihan k, level, rentang a, rentang b]
    ["jumlah", "+", [1, 2, 3, 4, 5, 6, 7, 8, 9, -1, -2, -3], 1, [1, 15], [1, 15]],
    ["kali", "+", [1, 2, 3, 4, 5, 6, 7, -1, -2, -3, -4], 1, [2, 9], [2, 9]],
    ["kali", "", [0], 1, [2, 12], [2, 9]],
    ["jumlah", "x", [2, 3, 4, 5], 1, [1, 12], [1, 12]],
    ["2a_tambah_b", "", [0], 1, [2, 15], [1, 15]],
    ["tambah_lalu_kali", "", [1, 2, 3, -1, -2], 2, [2, 9], [2, 9]],
    ["jumlah_tetap", "+", [20, 24, 25, 30, 36, 40, 45, 50], 1, [2, 14], [2, 14]],
    ["kuadrat_dijumlah", "", [0], 2, [1, 9], [1, 9]],
    ["kuadrat_dikurang", "", [0], 2, [2, 12], [1, 9], 1],
    ["jumlah_dikuadrat", "", [0], 2, [1, 8], [1, 8]],
    ["kuadrat_tambah", "", [0], 2, [2, 11], [1, 15]],
    ["tambah_kuadrat", "", [0], 2, [1, 15], [2, 11]],
    ["kuadrat_kurang", "", [0], 2, [3, 11], [1, 15]],
    ["kali_tambah_jumlah", "", [0], 2, [2, 9], [2, 9]],
    ["selisih", "x", [2, 3, 4, 5], 2, [5, 20], [1, 12], 1],
    ["kali", "x", [2, 3], 2, [2, 9], [2, 9]],
    ["kubik_tambah", "", [0], 3, [1, 6], [1, 20]],
    ["pangkat", "", [0], 3, [2, 7], [2, 3]],
    ["kuadrat_kali", "", [0], 3, [2, 7], [2, 6]]
  ];
  function teksAturan(at, kolom) {
    var L = kolom ? ["atas", "tengah", "bawah"] : ["kiri", "tengah", "kanan"], gar = kolom ? "kolom" : "baris";
    if (at.b.tetap) return "Jumlah ketiga angka di setiap " + gar + " selalu " + at.k + ".";
    return "Di setiap " + gar + ", angka " + L[2] + " = " + rumus(at, "angka " + L[0], "angka " + L[1]) + ".";
  }
  function hitungGaris(at, g) {               // "2² + 3² = 13" atau "2 + 3 + 13 = 18"
    var t = g.map(function (v) { return String(v); });
    if (at.b.tetap) return t.join(" + ") + " = " + at.k;
    return rumus(at, t[0], t[1]) + " = " + t[2];
  }
  function makeTabel(seed) {
    var r = rng(seed * 7919 + 41), pil = GEN_TABEL[Math.floor(r() * GEN_TABEL.length)];
    var at = { b: BAS[pil[0]], op: pil[1], k: pick(r, pil[2]) }, level = pil[3], kolom = r() < 0.35, M = [], i;
    for (i = 0; i < 3; i++) {
      var a = ri(r, pil[4][0], pil[4][1]), b = ri(r, pil[5][0], pil[5][1]);
      if (pil[6] && a < b) { var tk = a; a = b; b = tk; }           // aturan selisih: angka pertama lebih besar
      var c = nilai(at, a, b);
      if (!Number.isInteger(c) || c < 1 || c > 400) return null;
      M.push([a, b, c]);
    }
    var semua = M[0].concat(M[1], M[2]);
    if (new Set(M.map(function (g) { return g[0] + "," + g[1]; })).size < 3) return null;
    if (new Set([M[0][0], M[1][0], M[2][0]]).size < 2 || new Set([M[0][1], M[1][1], M[2][1]]).size < 2) return null;
    if (new Set(semua).size < 7) return null;                      // terlalu banyak angka kembar
    var posisi = r() < 0.75 ? 2 : (r() < 0.5 ? 0 : 1), key = M[2][posisi];
    if (posisi < 2 && !at.b.tetap) level = Math.min(3, level + 1);   // mencari angka di dalam rumus lebih sulit, kecuali jumlah tetap
    var T = M.map(function (g) { return g.slice(); }); T[2][posisi] = "x";
    if (kolom) T = garis(T, true);                                  // aturan per kolom: tabel ditransposisi
    var mung = jawabanMungkin(T), kunciMung = Object.keys(mung);
    if (kunciMung.length !== 1 || kunciMung[0] !== String(key)) return null;   // ada aturan wajar lain dengan jawaban berbeda
    // pengecoh: aturan yang hanya cocok di garis pertama, salah arah, lalu angka pengisi
    var G = garis(T, kolom), gx = G[2], used = {}, pool = [];
    used[key] = 1;
    function add(v, why) { if (Number.isInteger(v) && v >= 1 && v <= 999 && !used[v]) { used[v] = 1; pool.push({ v: v, why: why }); } }
    var nama = kolom ? "kolom" : "baris", LB = kolom ? ["atas", "tengah", "bawah"] : ["kiri", "tengah", "kanan"];
    GEN_TABEL.forEach(function (q) {
      var b = BAS[q[0]], k = cocokK(b, q[1], G[0][0], G[0][1], G[0][2]); if (k === null || q[2].indexOf(k) < 0) return;   // hanya konstanta yang wajar
      var at2 = { b: b, op: q[1], k: k }; if (nilai(at2, G[1][0], G[1][1]) === G[1][2]) return;
      var s = solusiX(at2, gx); if (s.length !== 1) return;
      add(s[0], "Aturan " + (b.tetap ? "\"jumlah setiap " + nama + " = " + k + "\"" : "\"" + LB[2] + " = " + rumus(at2, LB[0], LB[1]) + "\"") + " cocok di " + nama + " pertama, tetapi tidak di " + nama + " kedua.");
    });
    var lain = garis(T, !kolom)[2];
    if (lain.indexOf("x") >= 0) { var s2 = solusiX(at, lain); if (s2.length === 1) add(s2[0], "Aturannya dipakai ke arah " + (kolom ? "baris" : "kolom") + ", padahal polanya berjalan per " + nama + "."); }
    if (at.op === "+") add(nilai({ b: at.b, op: "+", k: -at.k }, gx[0], gx[1]), "Konstantanya " + (at.k > 0 ? "dikurangkan, padahal ditambahkan." : "ditambahkan, padahal dikurangkan."));
    var below = pool.filter(function (x) { return x.v < key; }), above = pool.filter(function (x) { return x.v > key; });
    var nb = Math.floor(r() * 5), lo = below.slice(0, nb), hi = above.slice(0, 4 - nb);
    var steps = [1, 2, 3, 4, 5, 6, 8, 10].filter(function (x) { return x <= Math.max(5, key / 4); });
    function filler(sign) {
      for (var tries = 0; tries < 80; tries++) {
        var anchors = [key].concat(lo.concat(hi).map(function (x) { return x.v; })), a0 = anchors[Math.floor(r() * anchors.length)];
        var v = a0 + sign * steps[Math.floor(r() * steps.length)] * (1 + Math.floor(r() * 2));
        if ((sign < 0 ? v < key : v > key) && v >= 1 && !used[v]) { used[v] = 1; return { v: v, why: "" }; }
      }
      return null;
    }
    while (lo.length < nb) { var f = filler(-1); if (!f) break; lo.push(f); }
    while (lo.length + hi.length < 4) { var h = filler(1); if (!h) return null; hi.push(h); }
    lo.concat(hi).forEach(function (o) {         // alasan untuk angka pengisi: tunjukkan hitungan yang tidak cocok
      if (o.why) return;
      var g = gx.map(function (v) { return v === "x" ? o.v : v; });
      if (at.b.tetap) o.why = "Kalau x = " + o.v + ", jumlah " + nama + " 3 menjadi " + (g[0] + g[1] + g[2]) + ", bukan " + at.k + ".";
      else if (posisi === 2) o.why = "Menurut aturannya, " + rumus(at, String(gx[0]), String(gx[1])) + " = " + key + ", bukan " + o.v + ".";
      else o.why = "Kalau x = " + o.v + ", " + rumus(at, String(g[0]), String(g[1])) + " = " + nilai(at, g[0], g[1]) + ", bukan " + gx[2] + ".";
    });
    var opts = lo.concat(hi).concat([{ v: key, key: true }]);
    for (i = opts.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
    var ex = teksAturan(at, kolom) + " " + [0, 1].map(function (n) { return nama.charAt(0).toUpperCase() + nama.slice(1) + " " + (n + 1) + ": " + hitungGaris(at, G[n]) + "."; }).join(" ");
    var lengkap = gx.map(function (v) { return v === "x" ? key : v; });
    ex += " " + nama.charAt(0).toUpperCase() + nama.slice(1) + " 3: " + hitungGaris(at, gx).replace(/= x$/, "= x") + (posisi === 2 ? ", jadi x = " + key + "." : ". Nilai x yang membuatnya benar adalah " + key + ", karena " + hitungGaris(at, lengkap) + ".");
    if (!at.b.tetap && posisi === 2) ex = ex.replace(/= x, jadi x = (\d+)\.$/, "= " + key + ". Jadi x = " + key + ".");
    return {
      id: "GDT_" + T.map(function (g) { return g.join("_"); }).join("_") + "_N" + key, jawab: key, tabel: T,
      tes: "TIU", sub: "deret_angka", level: level, gen: true,
      pola: "tabel_" + pil[0] + (pil[1] === "x" ? "_kali" : pil[1] === "+" ? "_tambah" : "") + "_" + (kolom ? "kolom" : "baris") + "_" + ["kiri", "tengah", "akhir"][posisi],
      stem: "Bilangan yang tepat untuk menggantikan x pada tabel berikut adalah …",
      opsi: opts.map(function (o) { return String(o.v); }), kunci: opts.findIndex(function (o) { return o.key; }),
      salah: opts.map(function (o) { return o.key ? "" : o.why; }), bahas: ex
    };
  }

  /* Membuat satu soal dari seed. Mengembalikan null kalau seed ini menghasilkan soal ambigu. */
  /* Seed < 1e9: perilaku lama (v1.0–v1.1) dipertahankan persis, supaya riwayat dan paket tryout lama tetap sama.
     Seed ≥ 1e9: ruang seed baru (v1.2) berisi deret huruf, bilangan prima, pangkat tiga, dan dua suku berikutnya. */
  var NS2 = 1e9;
  function make(seed) {
    if (seed >= NS3) return makeTabel(seed - NS3);   // v1.11: tabel angka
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

  root.GEN_DERET = { make: make, v2: NS2, v3: NS3, tabelCocok: jawabanMungkin, predictions: predictions, families: FAM.concat(FAM_BARU).map(function (f) { return f.id; }) };
})(typeof window !== "undefined" ? window : globalThis);
