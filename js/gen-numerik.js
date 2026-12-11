/* Generator soal TIU numerik: berhitung, perbandingan kuantitatif, soal cerita.
   Jawaban dihitung kode dengan aritmetika pecahan yang tepat (tanpa pembulatan),
   lalu diperiksa ulang oleh skrip Python terpisah (tests/verify_numerik.py). */
(function (root) {
  "use strict";
  function rng(seed) { var s = Math.abs(Math.floor(seed)) % 2147483647; if (s === 0) s = 7654321; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function F(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
  function fadd(a, b) { return F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
  function fsub(a, b) { return F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function fcmp(a, b) { var x = a[0] * b[1] - b[0] * a[1]; return x > 0 ? 1 : x < 0 ? -1 : 0; }
  function num(n) { var neg = n < 0, s = String(Math.abs(n)); s = s.replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (neg ? "−" : "") + s; }  // 9991 → "9.991"
  function dec(x) { var s = String(Math.round(x * 10000) / 10000).split("."); return num(+s[0]) + (s[1] ? "," + s[1] : ""); }        // 0.125 → "0,125"
  function fr(f) { var n = f[0], d = f[1]; if (d === 1) return num(n); var neg = n < 0; n = Math.abs(n); var w = Math.floor(n / d), m = n % d; return (neg ? "−" : "") + (w ? w + " " : "") + m + "/" + d; }
  function rp(n) { return "Rp" + num(n); }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* lima pilihan: kunci + empat pengecoh berbeda; null kalau pengecoh kurang */
  function opsi(r, key, cands, fixed) {
    var out = [key];
    cands.forEach(function (c) { if (c != null && c !== "" && out.indexOf(c) < 0 && out.length < 5) out.push(c); });
    if (out.length < 5) return null;
    if (fixed) return { opsi: out, kunci: 0 };
    shuffle(out, r); return { opsi: out, kunci: out.indexOf(key) };
  }

  /* Pilihan angka yang seimbang: posisi kunci di antara nilai pilihan (terkecil … terbesar) diacak merata,
     supaya kunci tidak bisa ditebak dari "pilih yang di tengah". Pengecoh utama berasal dari kesalahan
     yang umum (dengan alasannya); sisanya angka pengisi yang disebar di sekitar pengecoh lain. */
  function W(v, why) { return { v: v, why: why || "" }; }
  function fval(x) { return Array.isArray(x) ? x[0] / x[1] : x; }
  function niceStep(v) { var a = Math.abs(fval(v)) * 0.06, s = [1, 2, 5, 10, 20, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000]; for (var i = 0; i < s.length; i++) if (s[i] >= a) return s[i]; return 100000; }
  function pilih(r, key, wrongs, o) {
    o = o || {}; var fmt = o.fmt || num, isF = Array.isArray(key), kv = fval(key), min = o.min == null ? 0 : o.min;
    var step = o.step || (isF ? [1, key[1]] : niceStep(key)), used = {}, pool = [];
    used[fmt(key)] = 1;
    wrongs.forEach(function (w) { if (w == null) return; if (!(w && typeof w === "object" && !Array.isArray(w))) w = W(w); var v = w.v; if (v == null || (!isF && !Number.isInteger(v)) || fval(v) <= min || (o.max != null && fval(v) >= o.max)) return; var t = fmt(v); if (used[t]) return; used[t] = 1; pool.push({ t: t, v: fval(v), why: w.why, raw: v }); });
    var below = pool.filter(function (x) { return x.v < kv; }), above = pool.filter(function (x) { return x.v > kv; });
    var t = ri(r, 0, 4), add = function (raw) { var tt = fmt(raw); if (used[tt] || fval(raw) <= min || (o.max != null && fval(raw) >= o.max) || (!isF && !Number.isInteger(raw))) return null; used[tt] = 1; return { t: tt, v: fval(raw), why: "", raw: raw }; };
    function filler(sign) {           // angka pengisi: berangkat dari kunci atau pengecoh lain, bergeser beberapa langkah
      for (var tries = 0; tries < 60; tries++) {
        var anchors = o.jangkarKunci ? [key] : [key].concat(pool.map(function (x) { return x.raw; })), a = anchors[ri(r, 0, anchors.length - 1)], k = ri(r, 1, 4);
        var v = isF ? fadd(a, F(sign * k * step[0], step[1])) : a + sign * k * step;
        if ((sign < 0 && fval(v) < kv) || (sign > 0 && fval(v) > kv)) { var x = add(v); if (x) return x; }
      }
      return null;
    }
    var lo = below.slice(0, t), hi = above.slice(0, 4 - t);
    while (lo.length < t) { var f1 = filler(-1); if (!f1) break; lo.push(f1); }
    while (hi.length < 4 - lo.length) { var f2 = filler(1); if (!f2) return null; hi.push(f2); }
    var all = lo.concat(hi).concat([{ t: fmt(key), key: true }]);
    if (all.length !== 5) return null;
    shuffle(all, r);
    return { opsi: all.map(function (x) { return x.t; }), kunci: all.findIndex(function (x) { return x.key; }), salah: all.map(function (x) { return x.key ? "" : (x.why || ""); }) };
  }
  function near(v, steps) { return steps.map(function (s) { return v + s; }).filter(function (x) { return x > 0; }); }

  /* ================= BERHITUNG ================= */
  var FRS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [1, 8], [3, 8], [5, 8], [7, 8]];
  var DECS = [[0.125, 8], [0.25, 4], [0.375, 8], [0.5, 2], [0.75, 4], [1.25, 4], [1.5, 2], [2.5, 2], [0.2, 5], [0.4, 5], [0.6, 5], [0.8, 5], [1.2, 5], [0.05, 20]];
  var BH = [
    { id: "persen_pecahan", level: 1, make: function (r) {
        var a = pick(r, [5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 75]), X = 20 * ri(r, 3, 30), f = pick(r, FRS), Y = f[1] * ri(r, 2, 20);
        var t1 = a * X / 100, t2 = f[0] * Y / f[1], plus = r() < 0.6 || t2 > t1, ans = plus ? t1 + t2 : t1 - t2;
        return { ex: a + "% × " + num(X) + (plus ? " + " : " − ") + f[0] + "/" + f[1] + " × " + num(Y), ans: ans,
          wrong: [W(plus ? t1 - t2 : t1 + t2, "Tanda operasi terbalik."), W(a * X / 10 + (plus ? t2 : -t2), "Salah menggeser koma: " + a + "% dihitung sebagai " + a + "/10."), W(t1 + (plus ? 1 : -1) * f[1] * Y / f[0], "Pecahan terbalik: dikali " + f[1] + "/" + f[0] + ".")],
          expl: a + "% × " + num(X) + " = " + num(t1) + ", lalu " + f[0] + "/" + f[1] + " × " + num(Y) + " = " + num(t2) + ". Jadi " + num(t1) + (plus ? " + " : " − ") + num(t2) + " = " + num(ans) + ". Cara cepat: " + a + "% = " + fr(F(a, 100)) + ", jadi " + num(X) + " dibagi " + F(a, 100)[1] + " lalu dikali " + F(a, 100)[0] + "." };
      } },
    { id: "desimal_pecahan", level: 2, make: function (r) {
        var t = [], i, sum = 0, parts = [], ex = "", ops = [1, 1, -1];
        for (i = 0; i < 3; i++) { var d = pick(r, DECS), n = d[1] * ri(r, 2, 12), v = Math.round(d[0] * n * 1e6) / 1e6; t.push([d[0], n, v]); }
        t.forEach(function (x, k) { sum += ops[k] * x[2]; ex += (k ? (ops[k] > 0 ? " + " : " − ") : "") + dec(x[0]) + " × " + num(x[1]); parts.push(dec(x[0]) + " × " + num(x[1]) + " = " + num(x[2])); });
        if (sum <= 0 || !Number.isInteger(sum)) return null;
        return { ex: ex, ans: sum, wrong: [W(t[0][2] + t[1][2] + t[2][2], "Suku terakhir ikut dijumlahkan, padahal dikurangi.")],
          expl: parts.join("; ") + ". Jadi " + num(t[0][2]) + " + " + num(t[1][2]) + " − " + num(t[2][2]) + " = " + num(sum) + ". Hafalkan pecahan desimal: 0,125 = 1/8; 0,375 = 3/8; 0,75 = 3/4; 1,25 = 5/4; 0,2 = 1/5; 0,05 = 1/20." };
      } },
    { id: "akar_pangkat", level: 2, make: function (r) {
        var n = ri(r, 12, 39), m = ri(r, 2, 9), j = ri(r, 3, 15), ans = n + m * m * m - j * j;
        if (ans <= 0) return null;
        return { ex: "√" + num(n * n) + " + " + m + "³ − " + j + "²", ans: ans,
          wrong: [W(n + 3 * m - j * j, m + "³ dihitung sebagai 3 × " + m + "."), W(n + m * m * m - 2 * j, j + "² dihitung sebagai 2 × " + j + "."), W(n + m * m - j * j, m + "³ dihitung sebagai " + m + "².")],
          expl: "√" + num(n * n) + " = " + n + " (karena " + n + " × " + n + " = " + num(n * n) + "), " + m + "³ = " + num(m * m * m) + ", " + j + "² = " + num(j * j) + ". Jadi " + n + " + " + num(m * m * m) + " − " + num(j * j) + " = " + num(ans) + ". Cara menebak akar: angka satuan " + (n * n % 10) + " berasal dari bilangan bersatuan " + satuanAkar(n * n % 10) + "." };
      } },
    { id: "pecahan_campuran", level: 2, make: function (r) {
        var dens = [2, 3, 4, 5, 6, 8, 9, 10, 12], a = [ri(r, 1, 3), 0, pick(r, dens)], b = [ri(r, 0, 2), 0, pick(r, dens)], c = [0, 0, pick(r, dens)];
        [a, b, c].forEach(function (x) { x[1] = ri(r, 1, x[2] - 1); });
        var fa = F(a[0] * a[2] + a[1], a[2]), fb = F(b[0] * b[2] + b[1], b[2]), fc = F(c[1], c[2]);
        if (fa[1] !== a[2] || fb[1] !== b[2] || fc[1] !== c[2]) return null;                     // hanya pecahan yang sudah paling sederhana
        if (a[2] === b[2] && b[2] === c[2]) return null;
        var ans = fsub(fadd(fa, fb), fc); if (ans[0] <= 0) return null;
        var w1 = fadd(fadd(fa, fb), fc), w2 = F(a[1] + b[1] - c[1], a[2] + b[2] - c[2] || 1), w3 = fadd(ans, F(1, 1)), w4 = fsub(ans, F(1, ans[1]));
        var str = function (x) { return (x[0] ? x[0] + " " : "") + x[1] + "/" + x[2]; };
        var L = lcm3(fa[1], fb[1], fc[1]);
        return { ex: str(a) + " + " + str(b) + " − " + str(c), ans: ans, frac: true, wrong: [W(w1, "Pecahan terakhir ikut dijumlahkan, padahal dikurangi."), w2[1] > 0 && w2[0] > 0 ? W(w2, "Pembilang dijumlah dengan pembilang dan penyebut dengan penyebut.") : null],
          expl: "Ubah ke pecahan biasa: " + str(a) + " = " + fa[0] + "/" + fa[1] + (b[0] ? ", " + str(b) + " = " + fb[0] + "/" + fb[1] : "") + ". Samakan penyebut menjadi " + L + " (KPK " + fa[1] + ", " + fb[1] + ", " + fc[1] + "): " + fa[0] * L / fa[1] + "/" + L + " + " + fb[0] * L / fb[1] + "/" + L + " − " + fc[0] * L / fc[1] + "/" + L + " = " + (fa[0] * L / fa[1] + fb[0] * L / fb[1] - fc[0] * L / fc[1]) + "/" + L + ((fa[0] * L / fa[1] + fb[0] * L / fb[1] - fc[0] * L / fc[1]) + "/" + L !== fr(ans) ? " = " + fr(ans) : "") + "." };
      } },
    { id: "trik_kali", level: 1, make: function (r) {
        var k = ri(r, 0, 3);
        if (k === 0) { var c = pick(r, [50, 100, 200]), a = ri(r, 1, c === 50 ? 9 : 15), ans = c * c - a * a;
          return { ex: num(c - a) + " × " + num(c + a), ans: ans, wrong: [W(c * c + a * a, "Memakai p² + q², padahal p² − q²."), W(c * c - 2 * a, a + "² dihitung sebagai 2 × " + a + "."), W(c * c - a, a + "² dihitung sebagai " + a + ".")],
            expl: "Pakai (p − q)(p + q) = p² − q²: " + num(c - a) + " × " + num(c + a) + " = " + num(c) + "² − " + a + "² = " + num(c * c) + " − " + num(a * a) + " = " + num(ans) + "." }; }
        if (k === 1) { var t = ri(r, 1, 19), ans1 = (10 * t + 5) * (10 * t + 5);
          return { ex: num(10 * t + 5) + "²", ans: ans1, wrong: [W(t * t * 100 + 25, "Puluhan dikuadratkan (" + t + " × " + t + "), padahal dikali bilangan sesudahnya."), W((t * (t + 1)) * 100 + 52, "Angka belakang ditulis 52, seharusnya 25.")],
            expl: "Kuadrat bilangan berakhiran 5: ambil puluhannya (" + t + "), kalikan dengan bilangan sesudahnya (" + t + " × " + (t + 1) + " = " + t * (t + 1) + "), lalu tulis 25 di belakang: " + num(ans1) + "." }; }
        if (k === 2) { var x = ri(r, 12, 89), m = pick(r, [99, 999, 101]), ans2 = m === 101 ? x * 101 - x : x * m + x, ex2 = m === 101 ? num(x) + " × 101 − " + num(x) : num(x) + " × " + num(m) + " + " + num(x);
          return { ex: ex2, ans: ans2, wrong: [W(m === 101 ? x * 101 + x : x * m - x, "Tanda + dan − tertukar."), W(x * m, "Suku terakhir (" + x + ") terlewat.")],
            expl: "Keluarkan faktor " + x + ": " + ex2 + " = " + x + " × (" + (m === 101 ? "101 − 1" : num(m) + " + 1") + ") = " + x + " × " + num(m === 101 ? 100 : m + 1) + " = " + num(ans2) + "." }; }
        var y = 4 * ri(r, 3, 60), q = pick(r, [25, 125]), yy = q === 125 ? 8 * ri(r, 2, 40) : y, ans3 = yy * q;
        return { ex: num(yy) + " × " + q, ans: ans3, wrong: [W(ans3 * 10, "Kelebihan satu angka nol."), W(ans3 / 10, "Kekurangan satu angka nol.")],
          expl: q + " = " + (q === 25 ? "100 ÷ 4" : "1.000 ÷ 8") + ", jadi " + num(yy) + " × " + q + " = " + num(yy) + " ÷ " + (q === 25 ? 4 : 8) + " × " + (q === 25 ? "100" : "1.000") + " = " + num(yy / (q === 25 ? 4 : 8)) + " × " + (q === 25 ? "100" : "1.000") + " = " + num(ans3) + "." };
      } },
    { id: "urutan_operasi", level: 1, make: function (r) {
        var a = ri(r, 10, 90), b = ri(r, 3, 15), c = ri(r, 2, 9), e = ri(r, 2, 9), q = ri(r, 2, 12), d = e * q, ans = a + b * c - q;
        if (ans <= 0) return null;
        var lr = (a + b) * c - d, wrong = [lr % e === 0 ? W(lr / e, "Dikerjakan dari kiri ke kanan tanpa mendahulukan kali dan bagi.") : null, W((a + b) * c - q, "Penjumlahan " + a + " + " + b + " dikerjakan sebelum perkalian."), W(a + b * c - d, "Pembagian " + d + " ÷ " + e + " terlewat.")];
        return { ex: num(a) + " + " + b + " × " + c + " − " + d + " ÷ " + e, ans: ans, wrong: wrong,
          expl: "Kali dan bagi dikerjakan dulu: " + b + " × " + c + " = " + b * c + " dan " + d + " ÷ " + e + " = " + q + ". Lalu dari kiri: " + a + " + " + b * c + " − " + q + " = " + ans + "." };
      } },
    { id: "persamaan_linear", level: 2, make: function (r) {
        var x = ri(r, 2, 15), a = ri(r, 3, 7), c = ri(r, 1, a - 1), b = ri(r, 1, 20), d = (a - c) * x - b;
        if (d === 0) return null;
        var p = ri(r, 2, 5), s = ri(r, 1, 9), ans = p * x + s;
        var side = function (k, m) { return (k === 1 ? "" : k) + "x" + (m > 0 ? " + " + m : m < 0 ? " − " + (-m) : ""); };
        return { ex: side(a, -b) + " = " + side(c, d), ans: ans, tanya: p + "x + " + s,
          wrong: [W(x, "Ini nilai x, padahal yang ditanya " + p + "x + " + s + "."), W(p * x - s, "Tanda + " + s + " terbalik menjadi −."), W(p * (x + 1) + s, "Nilai x meleset satu.")],
          expl: "Pindahkan suku x ke kiri dan angka ke kanan: " + a + "x − " + (c === 1 ? "" : c) + "x = " + num(d) + " + " + b + ", jadi " + (a - c === 1 ? "" : a - c) + "x = " + (d + b) + " dan x = " + x + ". Maka " + p + "x + " + s + " = " + p + " × " + x + " + " + s + " = " + ans + "." };
      } }
  ];
  function satuanAkar(u) { return { 0: "0", 1: "1 atau 9", 4: "2 atau 8", 5: "5", 6: "4 atau 6", 9: "3 atau 7" }[u] || "?"; }
  function lcm3(a, b, c) { function l(x, y) { return x / gcd(x, y) * y; } return l(l(a, b), c); }

  function makeBH(seed) {
    var r = rng(seed * 104729 + 3), fam = BH[Math.floor(r() * BH.length)], s = fam.make(r);
    if (!s) return null;
    var key = s.frac ? fr(s.ans) : num(s.ans);
    var o = pilih(r, s.ans, s.wrong, { fmt: s.frac ? fr : num }); if (!o) return null;
    return { id: "GBH_" + fam.id + "_" + s.ex.replace(/[^0-9a-z]+/gi, "_") + (s.tanya ? "_T" + s.tanya.replace(/\W+/g, "") : ""), tes: "TIU", sub: "berhitung", level: fam.level, gen: true, pola: fam.id,
      stem: s.tanya ? "Jika persamaan berikut berlaku, nilai " + s.tanya + " adalah …" : "Hasil dari operasi berikut adalah …",
      deret: s.ex, tanya: s.tanya || null, opsi: o.opsi, kunci: o.kunci, salah: o.salah, bahas: s.expl, jawab: key };
  }

  /* ================= PERBANDINGAN KUANTITATIF ================= */
  var REL = ["P > Q", "P < Q", "P = Q", "Hubungan P dan Q tidak dapat ditentukan"];
  var FILL = ["2P = Q", "P = 2Q", "P + Q = 0", "P² = Q"];
  function exprFor(r, v) {             // ekspresi lain yang nilainya tepat v (v bilangan bulat positif)
    var c = [];
    [10, 20, 25, 40, 50, 75, 60, 15, 30, 12.5].forEach(function (a) { var X = v * 100 / a; if (Number.isInteger(X) && X <= 2000) c.push([dec(a) + "% × " + num(X), dec(a) + "% × " + num(X) + " = " + num(v)]); });
    FRS.forEach(function (f) { var Y = v * f[1] / f[0]; if (Number.isInteger(Y) && Y <= 600 && f[0] > 0) c.push([f[0] + "/" + f[1] + " × " + num(Y), f[0] + "/" + f[1] + " × " + num(Y) + " = " + num(v)]); });
    if (v <= 45) c.push(["√" + num(v * v), "√" + num(v * v) + " = " + v]);
    [[0.25, 4], [0.75, 4], [0.125, 8], [1.5, 2], [0.4, 5], [1.25, 4]].forEach(function (d) { var Z = v / d[0]; if (Number.isInteger(Z) && Z <= 1000) c.push([dec(d[0]) + " × " + num(Z), dec(d[0]) + " × " + num(Z) + " = " + num(v)]); });
    return c.length ? pick(r, c) : null;
  }
  function relOf(c) { return c > 0 ? 0 : c < 0 ? 1 : 2; }
  var PK = [
    { id: "nilai", level: 1, make: function (r) {
        var q = ri(r, 12, 90), p = r() < 0.3 ? q : q + pick(r, [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]), ep = exprFor(r, p), eq = exprFor(r, q);
        if (!ep || !eq || ep[0] === eq[0]) return null;
        var k = relOf(p - q);
        return { data: "P = " + ep[0] + "\nQ = " + eq[0], k: k, cek: { t: "nilai" }, PQ: [p, q],
          expl: ep[1] + " dan " + eq[1] + ", jadi " + REL[k] + "." };
      } },
    { id: "persamaan", level: 2, make: function (r) {
        var x = ri(r, 2, 12), y = r() < 0.25 ? x : ri(r, 2, 12), a = ri(r, 2, 5), b = ri(r, 1, 15), c = ri(r, 2, 6), d = ri(r, 1, 15);
        var k = relOf(x - y), e1 = a + "x + " + b + " = " + (a * x + b), e2 = c + "y − " + d + " = " + (c * y - d);
        if (c * y - d <= 0) return null;
        return { data: e1 + "\n" + e2 + "\nP = x\nQ = y", k: k, cek: { t: "nilai" }, PQ: [x, y],
          expl: "Dari " + e1 + " didapat x = (" + (a * x + b) + " − " + b + ") ÷ " + a + " = " + x + ". Dari " + e2 + " didapat y = (" + (c * y - d) + " + " + d + ") ÷ " + c + " = " + y + ". Jadi " + (k === 0 ? "P > Q" : k === 1 ? "P < Q" : "P = Q") + "." };
      } },
    { id: "kuadrat_vs_angka", level: 3, make: function (r) {
        var a = ri(r, 2, 12), u = r(), mode = u < 0.3 ? 0 : u < 0.6 ? 1 : u < 0.75 ? 2 : 3, q = mode === 0 ? a + ri(r, 1, 4) : mode === 1 ? -(a + ri(r, 1, 4)) : mode === 2 ? a : ri(r, -a + 1, a - 1);
        var k = q > a ? 1 : q < -a ? 0 : 3, qs = q < 0 ? "−" + (-q) : String(q);
        return { data: "x² = " + a * a + "\nP = x\nQ = " + (q < 0 ? "−" + (-q) : q), k: k, cek: { t: "kuadrat", a2: a * a, q: q },
          expl: "x² = " + a * a + " berarti x = " + a + " atau x = −" + a + ". " + (k === 1 ? "Kedua kemungkinan lebih kecil dari " + qs + ", jadi P < Q." : k === 0 ? "Kedua kemungkinan lebih besar dari " + qs + ", jadi P > Q." : "Untuk x = " + a + " dan x = −" + a + " hubungannya dengan " + qs + " berbeda, jadi hubungan P dan Q tidak dapat ditentukan.") + " Jebakan umum: lupa bahwa x bisa negatif." };
      } },
    { id: "dua_kuadrat", level: 3, make: function (r) {
        var x1 = ri(r, 1, 7), x2 = ri(r, 1, 7), y1 = ri(r, 1, 7), y2 = ri(r, 1, 7);
        if (x1 === x2 || y1 === y2) return null;
        var xs = [Math.min(x1, x2), Math.max(x1, x2)], ys = [Math.min(y1, y2), Math.max(y1, y2)];
        var k = xs[1] < ys[0] ? 1 : xs[0] > ys[1] ? 0 : 3;
        if (k === 3 && r() < 0.8) return null;   // jaga agar kunci tidak didominasi "tidak dapat ditentukan"
        var eq = function (v, s, p) { return v + "² − " + (s === 1 ? "" : s) + v + " + " + p + " = 0"; };
        return { data: eq("x", x1 + x2, x1 * x2) + "\n" + eq("y", y1 + y2, y1 * y2) + "\nP = x\nQ = y", k: k, cek: { t: "dua", sx: x1 + x2, px: x1 * x2, sy: y1 + y2, py: y1 * y2 },
          expl: "Faktorkan: (x − " + xs[0] + ")(x − " + xs[1] + ") = 0 sehingga x = " + xs[0] + " atau " + xs[1] + "; (y − " + ys[0] + ")(y − " + ys[1] + ") = 0 sehingga y = " + ys[0] + " atau " + ys[1] + ". " + (k === 1 ? "Semua nilai x lebih kecil dari semua nilai y, jadi P < Q." : k === 0 ? "Semua nilai x lebih besar dari semua nilai y, jadi P > Q." : "Ada pasangan x dan y yang hubungannya berbeda, jadi tidak dapat ditentukan.") };
      } },
    { id: "rentang", level: 3, make: function (r) {
        var S = [
          ["0 < a < 1", "a²", "a", 1, "Bilangan antara 0 dan 1 makin kecil kalau dikuadratkan. Contoh a = 0,5: a² = 0,25 < 0,5."],
          ["0 < a < 1", "1/a", "a", 0, "Untuk 0 < a < 1, 1/a selalu lebih dari 1, sedangkan a kurang dari 1. Contoh a = 0,5: 1/a = 2."],
          ["0 < a < 1", "a²", "a³", 0, "Untuk 0 < a < 1, pangkat yang lebih tinggi menghasilkan nilai lebih kecil. Contoh a = 0,5: 0,25 > 0,125."],
          ["0 < a < 1", "a", "√a", 1, "Untuk 0 < a < 1, akar membuat bilangan lebih besar. Contoh a = 0,25: √a = 0,5 > 0,25."],
          ["a > 1", "a²", "a", 0, "Untuk a > 1, kuadrat selalu lebih besar. Contoh a = 3: 9 > 3."],
          ["a > 1", "1/a", "a", 1, "Untuk a > 1, 1/a kurang dari 1 sedangkan a lebih dari 1."],
          ["a > 1", "a²", "2a", 3, "a² − 2a = a(a − 2). Untuk 1 < a < 2 hasilnya negatif, a = 2 sama, a > 2 positif. Contoh a = 1,5: 2,25 < 3; a = 3: 9 > 6. Jadi tidak dapat ditentukan."],
          ["−1 < a < 0", "a²", "a", 0, "Kuadrat bilangan negatif selalu positif, sedangkan a negatif."],
          ["−1 < a < 0", "a³", "a", 0, "Untuk −1 < a < 0, a³ lebih dekat ke nol daripada a. Contoh a = −0,5: a³ = −0,125 > −0,5."],
          ["a > 0", "a + 1/a", "2", 3, "Untuk a > 0, a + 1/a ≥ 2, dan sama dengan 2 tepat saat a = 1. Karena P bisa sama atau lebih besar dari Q, hubungannya tidak dapat ditentukan."],
          ["a < 0", "a²", "a³", 0, "Untuk a negatif, a² positif dan a³ negatif."],
          ["0 < a < 1", "a", "a³", 0, "Untuk 0 < a < 1, makin tinggi pangkatnya makin kecil nilainya. Contoh a = 0,5: a³ = 0,125 < 0,5."],
          ["0 < a < 1", "2a", "a²", 0, "2a − a² = a(2 − a), positif untuk 0 < a < 2. Contoh a = 0,5: 1 > 0,25."],
          ["0 < a < 1", "1/a", "1/a²", 1, "Untuk 0 < a < 1, 1/a² = (1/a)², dan 1/a lebih dari 1 sehingga kuadratnya lebih besar. Contoh a = 0,5: 2 < 4."],
          ["a > 1", "a³", "a²", 0, "Untuk a > 1, pangkat yang lebih tinggi menghasilkan nilai lebih besar. Contoh a = 2: 8 > 4."],
          ["a > 1", "√a", "a", 1, "Untuk a > 1, akar membuat bilangan lebih kecil. Contoh a = 4: 2 < 4."],
          ["a > 1", "a + 1", "2a", 1, "2a − (a + 1) = a − 1, positif untuk a > 1. Contoh a = 3: 4 < 6."],
          ["a > 1", "a² + 1", "2a", 0, "a² + 1 − 2a = (a − 1)², positif untuk a ≠ 1. Contoh a = 2: 5 > 4."],
          ["a > 0", "a", "1/a", 3, "Untuk a = 1 keduanya sama, a = 2 membuat P > Q, a = 0,5 membuat P < Q. Jadi tidak dapat ditentukan."],
          ["a > 0", "a²", "a", 3, "a = 0,5: a² = 0,25 < 0,5. a = 2: 4 > 2. Hubungannya berubah, jadi tidak dapat ditentukan."],
          ["a < 0", "a", "a³", 3, "a = −2: −2 > −8. a = −0,5: −0,5 < −0,125. Hubungannya berubah, jadi tidak dapat ditentukan."]
        ];
        var s = pick(r, S), swap = r() < 0.5, k = s[3];
        if (swap && k < 2) k = 1 - k;
        var P = swap ? s[2] : s[1], Q = swap ? s[1] : s[2];
        return { data: s[0] + "\nP = " + P + "\nQ = " + Q, k: k, cek: { t: "rentang", dom: s[0], P: P, Q: Q }, expl: s[4] + (swap ? " Di soal ini " + s[1] + " adalah Q dan " + s[2] + " adalah P, jadi jawabannya: " : " Maka jawabannya: ") + REL[k] + "." };   // v1.10: jelaskan bila P dan Q ditukar
      } },
    { id: "persen_naik_turun", level: 2, make: function (r) {
        var X = 1000 * ri(r, 20, 400), C = [[], [], []];   // kelompokkan pasangan menurut hasilnya: naik, turun, tetap
        [10, 20, 25, 30, 40, 50, 100].forEach(function (p1) { [10, 20, 25, 30, 40, 50].forEach(function (q1) { [true, false].forEach(function (u1) {
          if (!u1 && p1 >= 100) return; var m = u1 ? (100 + p1) * (100 - q1) : (100 - p1) * (100 + q1); C[m > 10000 ? 0 : m < 10000 ? 1 : 2].push([p1, q1, u1]); }); }); });
        var pq = pick(r, C[ri(r, 0, 2)]), up = pq[2], p = pq[0], q = pq[1];
        var akhir = up ? X * (100 + p) * (100 - q) / 10000 : X * (100 - p) * (100 + q) / 10000;
        if (!Number.isInteger(akhir)) return null;
        var k = relOf(akhir - X);
        return { data: "Harga awal sebuah barang " + rp(X) + ". Harganya " + (up ? "naik " + p + "%, lalu turun " + q + "%" : "turun " + p + "%, lalu naik " + q + "%") + ".\nP = harga akhir\nQ = harga awal", k: k, cek: { t: "nilai" }, PQ: [akhir, X],
          expl: "Persentase kedua dihitung dari harga yang sudah berubah, bukan dari harga awal. Harga akhir = " + rp(X) + " × " + dec((up ? 100 + p : 100 - p) / 100) + " × " + dec((up ? 100 - q : 100 + q) / 100) + " = " + rp(akhir) + ". Jadi " + REL[k] + "." };
      } }
  ];
  /* urutan tiga data: pilihan berupa urutan, tepat satu benar */
  function makeUrutan(r) {
    var vals = [];
    var f = pick(r, FRS.concat([[7, 20], [9, 25], [11, 40], [13, 50], [3, 16], [5, 12]]));
    var vf = f[0] / f[1];
    var pc = Math.round(vf * 100) + pick(r, [-3, -2, -1, 1, 2, 3]), dv = Math.round(vf * 1000 + pick(r, [-25, -15, -5, 5, 15, 25])) / 1000;
    if (pc <= 0 || dv <= 0) return null;
    vals = [["P", f[0] + "/" + f[1], F(f[0], f[1])], ["Q", pc + "%", F(pc, 100)], ["R", dec(dv), F(Math.round(dv * 1000), 1000)]];
    if (fcmp(vals[0][2], vals[1][2]) === 0 || fcmp(vals[0][2], vals[2][2]) === 0 || fcmp(vals[1][2], vals[2][2]) === 0) return null;
    shuffle(vals, r);
    var sorted = vals.slice().sort(function (a, b) { return fcmp(a[2], b[2]); });
    var key = sorted.map(function (v) { return v[0]; }).join(" < ");
    var perms = [["P", "Q", "R"], ["P", "R", "Q"], ["Q", "P", "R"], ["Q", "R", "P"], ["R", "P", "Q"], ["R", "Q", "P"]].map(function (p) { return p.join(" < "); });
    var o = opsi(r, key, shuffle(perms.filter(function (p) { return p !== key; }), r));
    var byName = {}; vals.forEach(function (v) { byName[v[0]] = v; });
    var desk = ["P", "Q", "R"].map(function (n) { return n + " = " + byName[n][1]; }).join("\n");
    return { id: "GPK_urutan_" + desk.replace(/\W+/g, "_"), tes: "TIU", sub: "perbandingan_kuantitatif", level: 2, gen: true, pola: "urutan",
      stem: "Diketahui:\n" + desk + "\n\nUrutan dari yang terkecil adalah …", opsi: o.opsi, kunci: o.kunci, jawab: key, cek: { t: "urutan", v: ["P", "Q", "R"].map(function (n) { return [n, byName[n][1]]; }) },
      bahas: "Ubah semua ke desimal: " + ["P", "Q", "R"].map(function (n) { var v = byName[n], d = dec(v[2][0] / v[2][1]); if (d === v[1]) return n + " = " + d; var exact = (function (q) { while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q === 1; })(v[2][1]); return n + " = " + v[1] + (exact ? " = " : " ≈ ") + d; }).join("; ") + ". Urutannya " + key + "." };
  }
  function makePK(seed) {
    var r = rng(seed * 130363 + 11);
    if (r() < 0.18) return makeUrutan(r);
    var fam = PK[Math.floor(r() * PK.length)], s = fam.make(r);
    if (!s) return null;
    var fill;
    if (s.PQ) { var P = s.PQ[0], Q = s.PQ[1], truth = { "2P = Q": 2 * P === Q, "P = 2Q": P === 2 * Q, "P + Q = 0": P + Q === 0, "P² = Q": P * P === Q };
      fill = FILL.filter(function (f) { return !truth[f]; }); s.cek.P = P; s.cek.Q = Q; }
    else fill = FILL.filter(function (f) { return f !== "P² = Q"; });   // data tidak tunggal: P² = Q bisa selalu benar (misal P = a, Q = a²), jadi tidak dipakai
    var opts = REL.concat([pick(r, fill)]);
    return { id: "GPK_" + fam.id + "_" + s.data.replace(/\W+/g, "_"), tes: "TIU", sub: "perbandingan_kuantitatif", level: fam.level, gen: true, pola: fam.id,
      stem: s.data + "\n\nHubungan yang tepat antara P dan Q adalah …", opsi: opts, kunci: s.k, jawab: REL[s.k], cek: s.cek, bahas: s.expl };
  }

  /* ================= SOAL CERITA ================= */
  var NAMA = ["Andi", "Budi", "Citra", "Dewi", "Eka", "Fajar", "Gita", "Hadi", "Intan", "Joko", "Kartika", "Lina", "Made", "Nur", "Oki", "Putri", "Rina", "Sari", "Tono", "Wulan", "Yusuf"];
  var SC = [
    { id: "diskon_bertingkat", level: 1, make: function (r) {
        var X = 10000 * ri(r, 10, 90), p = pick(r, [10, 20, 25, 30, 40, 50]), q = pick(r, [10, 20, 25]), ans = X * (100 - p) * (100 - q) / 10000;
        if (!Number.isInteger(ans)) return null;
        return { stem: "Sebuah toko memberi diskon " + p + "% untuk jaket seharga " + rp(X) + ", lalu diskon tambahan " + q + "% dari harga setelah diskon pertama. Harga yang harus dibayar adalah …",
          ans: ans, money: true, cek: { t: "diskon", X: X, p: p, q: q },
          wrong: [W(X * (100 - p - q) / 100, "Diskon dijumlah langsung menjadi " + (p + q) + "%."), W(X * (100 - p) / 100, "Hanya diskon pertama yang dihitung."), W(X * (100 - q) / 100, "Hanya diskon kedua yang dihitung.")], step: 5000,
          expl: "Setelah diskon " + p + "%: " + rp(X) + " × " + (100 - p) + "% = " + rp(X * (100 - p) / 100) + ". Setelah diskon " + q + "%: " + rp(X * (100 - p) / 100) + " × " + (100 - q) + "% = " + rp(ans) + ". Diskon bertingkat tidak sama dengan diskon " + (p + q) + "% sekaligus." };
      } },
    { id: "untung_persen", level: 2, make: function (r) {
        var n = pick(r, [20, 24, 25, 30, 40, 50]), c = 500 * ri(r, 4, 40), u = pick(r, [10, 12, 15, 20, 25, 30, 40]), jual = c * (100 + u) / 100;
        if (!Number.isInteger(jual) || jual % 100) return null;
        var nm = pick(r, NAMA);
        return { stem: nm + " membeli " + n + " buku dengan harga total " + rp(n * c) + ". Semua buku dijual dengan harga " + rp(jual) + " per buku. Persentase keuntungan " + nm + " adalah …",
          ans: u, unit: "%", cek: { t: "untung", n: n, total: n * c, jual: jual },
          wrong: [W(Math.round((jual - c) / jual * 100), "Persentase dihitung dari harga jual, padahal dari harga beli.")], step: 5,
          expl: "Harga beli per buku = " + rp(n * c) + " ÷ " + n + " = " + rp(c) + ". Untung per buku = " + rp(jual) + " − " + rp(c) + " = " + rp(jual - c) + ". Persentase untung dihitung dari harga beli: " + num(jual - c) + " ÷ " + num(c) + " × 100% = " + u + "%." };
      } },
    { id: "berpapasan", level: 2, make: function (r) {
        var v1 = 5 * ri(r, 8, 16), v2 = 5 * ri(r, 6, 14), tm = pick(r, [30, 45, 60, 75, 90, 120, 150, 180]), d = (v1 + v2) * tm / 60;
        if (!Number.isInteger(d)) return null;
        var jam = ri(r, 6, 10), mn = pick(r, [0, 15, 30]), end = jam * 60 + mn + tm;
        var hh = function (m) { return String(Math.floor(m / 60)).padStart(2, "0") + "." + String(m % 60).padStart(2, "0"); };
        var a = pick(r, NAMA), b = pick(r, NAMA.filter(function (x) { return x !== a; }));
        return { stem: "Jarak kota A dan kota B " + d + " km. Pukul " + hh(jam * 60 + mn) + ", " + a + " berangkat dari A ke B dengan kecepatan rata-rata " + v1 + " km/jam. Pada saat yang sama, " + b + " berangkat dari B ke A dengan kecepatan rata-rata " + v2 + " km/jam. Mereka berpapasan pukul …",
          ans: end, fmt: hh, cek: { t: "papasan", d: d, v1: v1, v2: v2, mulai: jam * 60 + mn }, step: 15,
          wrong: [Number.isInteger(d * 60 / v1) ? W(jam * 60 + mn + d * 60 / v1, "Hanya memakai kecepatan " + a + ".") : null, v1 !== v2 && Number.isInteger(d * 60 / Math.abs(v1 - v2)) && d * 60 / Math.abs(v1 - v2) < 600 ? W(jam * 60 + mn + d * 60 / Math.abs(v1 - v2), "Kecepatan dikurangi, padahal mereka saling mendekat sehingga dijumlah.") : null],
          expl: "Karena bergerak saling mendekat, kecepatan digabung: " + v1 + " + " + v2 + " = " + (v1 + v2) + " km/jam. Waktu = " + d + " ÷ " + (v1 + v2) + " = " + dec(tm / 60) + " jam = " + tm + " menit. Pukul " + hh(jam * 60 + mn) + " + " + tm + " menit = pukul " + hh(end) + "." };
      } },
    { id: "pekerja_tambah", level: 3, make: function (r) {
        var n = pick(r, [6, 8, 10, 12, 15, 16, 18, 20]), T = pick(r, [10, 12, 15, 18, 20, 24, 30]), s = ri(r, 2, Math.floor(T / 2)), add = ri(r, 2, 10), sisa = n * (T - s) / (n + add);
        if (!Number.isInteger(sisa)) return null;
        return { stem: "Sebuah pekerjaan dapat diselesaikan oleh " + n + " pekerja dalam " + T + " hari. Setelah dikerjakan " + s + " hari, ditambah " + add + " pekerja dengan kemampuan yang sama. Sisa pekerjaan selesai dalam … hari.",
          ans: sisa, cek: { t: "tambah", n: n, T: T, s: s, add: add },
          wrong: [W(T - s, "Tambahan pekerja tidak diperhitungkan."), W(n * T / (n + add), "Pekerja tambahan dianggap bekerja sejak hari pertama."), W(n * (T - s) / add, "Sisa pekerjaan dibagi hanya ke pekerja tambahan.")],
          expl: "Total pekerjaan = " + n + " × " + T + " = " + n * T + " hari-orang. Sudah dikerjakan " + n + " × " + s + " = " + n * s + ", sisa " + n * (T - s) + ". Dengan " + (n + add) + " pekerja: " + n * (T - s) + " ÷ " + (n + add) + " = " + sisa + " hari." };
      } },
    { id: "kerja_bersama", level: 2, make: function (r) {
        var pairs = [[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 30, 5], [12, 36, 9], [15, 30, 10], [8, 24, 6], [10, 40, 8], [18, 36, 12], [24, 40, 15], [30, 60, 20], [20, 80, 16], [28, 84, 21], [14, 35, 10]];
        var p = pick(r, pairs), a = pick(r, NAMA), b = pick(r, NAMA.filter(function (x) { return x !== a; }));
        return { stem: a + " dapat mengecat sebuah pagar sendirian dalam " + p[0] + " jam, sedangkan " + b + " dalam " + p[1] + " jam. Jika mereka bekerja bersama, pagar itu selesai dalam … jam.",
          ans: p[2], cek: { t: "bersama", a: p[0], b: p[1] },
          wrong: [W((p[0] + p[1]) / 2, "Ini rata-rata waktu, bukan waktu kerja bersama."), W(p[1] - p[0], "Ini selisih waktu."), W(p[0] + p[1], "Waktu dijumlahkan, padahal bekerja bersama lebih cepat.")],
          expl: "Dalam 1 jam, " + a + " menyelesaikan 1/" + p[0] + " bagian dan " + b + " 1/" + p[1] + " bagian. Bersama: 1/" + p[0] + " + 1/" + p[1] + " = 1/" + p[2] + " bagian per jam, jadi selesai dalam " + p[2] + " jam. Rumus cepat: (" + p[0] + " × " + p[1] + ") ÷ (" + p[0] + " + " + p[1] + ") = " + p[2] + "." };
      } },
    { id: "rata_rata", level: 2, make: function (r) {
        var n = ri(r, 9, 39), m = ri(r, 60, 85), m2 = m + pick(r, [1, 2]) * (r() < 0.75 ? 1 : -1), x = (n + 1) * m2 - n * m;
        if (x <= 0 || x > 100) return null;
        return { stem: "Nilai rata-rata ujian " + n + " siswa adalah " + m + ". Setelah nilai seorang siswa baru ditambahkan, rata-ratanya menjadi " + m2 + ". Nilai siswa baru tersebut adalah …",
          ans: x, cek: { t: "rata", n: n, m: m, m2: m2 },
          wrong: [W(n * m2 - (n - 1) * m, "Jumlah siswa awal dihitung " + (n - 1) + ", bukan " + n + "."), W(m2 + (m2 - m), "Hanya menggeser rata-rata, tanpa memakai jumlah nilai."), W(n * m2 - n * m + m2, "Jumlah nilai baru dihitung dengan " + n + " siswa, bukan " + (n + 1) + ".")].filter(function (w) { return w.v > 0 && w.v <= 100; }),
          expl: "Jumlah nilai awal = " + n + " × " + m + " = " + n * m + ". Jumlah nilai baru = " + (n + 1) + " × " + m2 + " = " + (n + 1) * m2 + ". Nilai siswa baru = " + (n + 1) * m2 + " − " + n * m + " = " + x + "." };
      } },
    { id: "perbandingan_bagi", level: 2, make: function (r) {
        var a = ri(r, 1, 5), b = ri(r, a + 1, 8), c = ri(r, b + 1, 11), k = 5000 * ri(r, 2, 30), sel = (c - a) * k, tot = (a + b + c) * k;
        if (gcd(gcd(a, b), c) !== 1) return null;
        var A = pick(r, NAMA), B = pick(r, NAMA.filter(function (x) { return x !== A; })), C = pick(r, NAMA.filter(function (x) { return x !== A && x !== B; }));
        return { stem: "Uang dibagikan kepada " + A + ", " + B + ", dan " + C + " dengan perbandingan " + a + " : " + b + " : " + c + ". Selisih uang " + C + " dan " + A + " adalah " + rp(sel) + ". Jumlah uang yang dibagikan adalah …",
          ans: tot, money: true, cek: { t: "bagi", a: a, b: b, c: c, sel: sel },
          wrong: [W(sel * (a + b + c), "Selisih dianggap sebagai satu bagian."), W((c + a) * k, "Hanya bagian " + A + " dan " + C + " yang dijumlahkan."), W(tot - b * k, "Bagian " + B + " terlewat.")], step: 5000,
          expl: "Selisih " + C + " dan " + A + " = " + c + " − " + a + " = " + (c - a) + " bagian = " + rp(sel) + ", jadi 1 bagian = " + rp(k) + ". Jumlah semua bagian = " + a + " + " + b + " + " + c + " = " + (a + b + c) + ", jadi totalnya " + (a + b + c) + " × " + rp(k) + " = " + rp(tot) + "." };
      } },
    { id: "umur", level: 3, make: function (r) {
        var B = ri(r, 4, 20), t = ri(r, 2, 8), mlt = pick(r, [2, 3, 4]), A = mlt * (B - t) + t;
        if (B - t < 1 || A > 70) return null;
        var X = pick(r, NAMA), Y = pick(r, NAMA.filter(function (v) { return v !== X; }));
        return { stem: t + " tahun yang lalu, umur " + X + " " + mlt + " kali umur " + Y + ". Sekarang jumlah umur mereka " + (A + B) + " tahun. Umur " + X + " sekarang adalah … tahun.",
          ans: A, cek: { t: "umur", t0: t, m: mlt, sum: A + B },
          wrong: [W(A - t, "Ini umur " + X + " " + t + " tahun yang lalu."), W(Number.isInteger((A + B) * mlt / (mlt + 1)) ? (A + B) * mlt / (mlt + 1) : null, "Perbandingan " + mlt + " kali dipakai untuk umur sekarang, padahal untuk " + t + " tahun lalu."), W(B, "Ini umur " + Y + ".")].filter(function (w) { return w.v != null; }),
          expl: "Misal umur " + Y + " sekarang y, maka umur " + X + " = " + (A + B) + " − y. " + t + " tahun lalu: (" + (A + B) + " − y − " + t + ") = " + mlt + "(y − " + t + "). Diselesaikan: y = " + B + ", sehingga umur " + X + " = " + (A + B) + " − " + B + " = " + A + " tahun. Cek: " + t + " tahun lalu " + (A - t) + " = " + mlt + " × " + (B - t) + "." };
      } },
    { id: "harga_awal", level: 2, make: function (r) {
        var X = 5000 * ri(r, 4, 60), p = pick(r, [10, 20, 25, 30, 40, 50]), up = r() < 0.6, Y = up ? X * (100 + p) / 100 : X * (100 - p) / 100;
        if (!Number.isInteger(Y) || Y % 500) return null;
        return { stem: "Setelah " + (up ? "naik" : "turun") + " " + p + "%, harga sebuah tas menjadi " + rp(Y) + ". Harga tas sebelum " + (up ? "naik" : "turun") + " adalah …",
          ans: X, money: true, cek: { t: "awal", Y: Y, p: p, up: up },
          wrong: [W(up ? Y * (100 - p) / 100 : Y * (100 + p) / 100, (up ? "Dikurangi " : "Ditambah ") + p + "% dari harga akhir, padahal persentasenya dari harga awal.")], step: 5000,
          expl: "Harga akhir = " + (up ? 100 + p : 100 - p) + "% dari harga awal. Jadi harga awal = " + rp(Y) + " ÷ " + dec((up ? 100 + p : 100 - p) / 100) + " = " + rp(X) + ". Jebakan: " + (up ? "mengurangi" : "menambah") + " " + p + "% dari harga akhir tidak menghasilkan harga awal." };
      } }
  ];
  /* ---------- v1.2 (seed ≥ 1e9): menyusul, campuran, bunga tunggal, himpunan, skala ---------- */
  var SC2 = [
    { id: "menyusul", level: 3, make: function (r) {
        var v1 = 5 * ri(r, 6, 12), v2 = v1 + 5 * ri(r, 2, 6), tunda = pick(r, [15, 20, 30, 40, 45, 60]), kejar = v1 * tunda / (v2 - v1);
        if (!Number.isInteger(kejar) || kejar > 240) return null;
        var jam = ri(r, 6, 9), mn = pick(r, [0, 15, 30]), mulai = jam * 60 + mn, end = mulai + tunda + kejar;
        var hh = function (m) { return String(Math.floor(m / 60)).padStart(2, "0") + "." + String(m % 60).padStart(2, "0"); };
        var a = pick(r, NAMA), b = pick(r, NAMA.filter(function (x) { return x !== a; }));
        return { stem: "Pukul " + hh(mulai) + ", " + a + " berangkat dari kota A dengan sepeda motor berkecepatan rata-rata " + v1 + " km/jam. " + tunda + " menit kemudian, " + b + " menyusul dari tempat dan arah yang sama dengan kecepatan rata-rata " + v2 + " km/jam. " + b + " menyusul " + a + " pukul …",
          ans: end, fmt: hh, cek: { t: "susul", v1: v1, v2: v2, tunda: tunda, mulai: mulai }, step: 15,
          wrong: [W(mulai + kejar, "Lupa bahwa " + b + " baru berangkat " + tunda + " menit kemudian."), Number.isInteger(v1 * tunda / (v1 + v2)) ? W(mulai + tunda + v1 * tunda / (v1 + v2), "Kecepatan dijumlahkan, padahal keduanya searah sehingga yang dipakai selisih kecepatan.") : null],
          expl: "Saat " + b + " berangkat, " + a + " sudah menempuh " + v1 + " × " + tunda + "/60 = " + dec(v1 * tunda / 60) + " km. Karena searah, jarak itu dikejar dengan selisih kecepatan " + v2 + " − " + v1 + " = " + (v2 - v1) + " km/jam, butuh " + dec(v1 * tunda / 60) + " ÷ " + (v2 - v1) + " jam = " + kejar + " menit. Pukul " + hh(mulai) + " + " + tunda + " + " + kejar + " menit = pukul " + hh(end) + "." };
      } },
    { id: "campuran", level: 2, make: function (r) {
        var a = pick(r, [2, 3, 4, 5, 6]), b = pick(r, [2, 3, 4, 5, 6]), p = 5 * ri(r, 2, 8), q = 5 * ri(r, 4, 16);
        if (p === q || a === b || (a * p + b * q) % (a + b)) return null;      // volume beda agar jebakan rata-rata biasa berlaku
        var ans = (a * p + b * q) / (a + b);
        return { stem: "Sebanyak " + a + " liter larutan gula berkadar " + p + "% dicampur dengan " + b + " liter larutan gula berkadar " + q + "%. Kadar gula campurannya adalah …",
          ans: ans, unit: "%", cek: { t: "campur", a: a, p: p, b: b, q: q }, step: 1,
          wrong: [(p + q) % 2 === 0 ? W((p + q) / 2, "Kadar dirata-rata langsung tanpa memperhitungkan banyaknya larutan.") : null, W(p + q, "Kadar dijumlahkan, padahal campuran tidak bisa lebih pekat dari larutan yang paling pekat.")],
          expl: "Gula murni: " + a + " × " + p + "% + " + b + " × " + q + "% = " + dec(a * p / 100) + " + " + dec(b * q / 100) + " = " + dec((a * p + b * q) / 100) + " liter dari " + (a + b) + " liter campuran. Kadar = " + dec((a * p + b * q) / 100) + " ÷ " + (a + b) + " = " + ans + "%." };
      } },
    { id: "bunga_tunggal", level: 2, make: function (r) {
        var X = 1000000 * ri(r, 2, 20), p = pick(r, [3, 4, 5, 6, 8, 9, 10, 12]), n = pick(r, [3, 4, 6, 8, 9, 10, 15, 18, 24]), bunga = X * p * n / 1200;
        if (!Number.isInteger(bunga / 1000)) return null;
        return { stem: "Pak " + pick(r, NAMA) + " menabung " + rp(X) + " di bank dengan bunga tunggal " + p + "% per tahun. Jumlah tabungannya setelah " + n + " bulan adalah …",
          ans: X + bunga, money: true, cek: { t: "bunga", X: X, p: p, n: n }, step: 50000,
          wrong: [W(bunga, "Itu hanya besar bunganya, belum ditambah tabungan awal."), W(X + X * p / 100, "Memakai bunga satu tahun penuh, padahal waktunya " + n + " bulan."), Number.isInteger(X * p * n / 100) ? W(X + X * p * n / 100, "Bunga " + p + "% dikali " + n + " seakan-akan per bulan, padahal bunganya per tahun.") : null],
          expl: "Bunga = " + rp(X) + " × " + p + "% × " + n + "/12 = " + rp(bunga) + ". Jumlah tabungan = " + rp(X) + " + " + rp(bunga) + " = " + rp(X + bunga) + "." };
      } },
    { id: "himpunan", level: 2, make: function (r) {
        var N = 10 * ri(r, 3, 6), c = ri(r, 3, 10), a = c + ri(r, 4, 14), b = c + ri(r, 4, 14), x = N - (a + b - c);
        if (x < 1) return null;
        return { stem: "Dari " + N + " pegawai, " + a + " orang mengikuti pelatihan komputer, " + b + " orang mengikuti pelatihan bahasa Inggris, dan " + c + " orang mengikuti keduanya. Banyak pegawai yang tidak mengikuti satu pun pelatihan adalah …",
          ans: x, unit: " orang", cek: { t: "himpunan", N: N, a: a, b: b, c: c }, step: 1,
          wrong: [N - (a + b) > 0 ? W(N - (a + b), "Lupa mengurangi " + c + " orang yang terhitung dua kali.") : null, W(x + c, "Yang mengikuti keduanya dikurangi dua kali."), W(a + b - c, "Itu banyak pegawai yang mengikuti minimal satu pelatihan.")],
          expl: "Yang mengikuti minimal satu pelatihan = " + a + " + " + b + " − " + c + " = " + (a + b - c) + " orang (" + c + " orang terhitung dua kali, jadi dikurangi sekali). Yang tidak mengikuti = " + N + " − " + (a + b - c) + " = " + x + " orang." };
      } },
    { id: "skala", level: 1, make: function (r) {
        var k = pick(r, [100000, 200000, 250000, 400000, 500000, 1000000, 1500000, 2000000]), d = pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 12, 15]) + pick(r, [0, 0, 0.5]), km = d * k / 100000;
        if (!Number.isInteger(km)) return null;
        return { stem: "Jarak dua kota pada peta berskala 1 : " + num(k) + " adalah " + dec(d) + " cm. Jarak sebenarnya kedua kota itu adalah …",
          ans: km, unit: " km", cek: { t: "skala", k: k, d: d }, step: 1,
          wrong: [Number.isInteger(km * 10) && km * 10 !== km ? W(km * 10, "Salah mengubah satuan: 1 km = 100.000 cm, bukan 10.000 cm.") : null, Number.isInteger(km / 10) ? W(km / 10, "Salah mengubah satuan: 1 km = 100.000 cm, bukan 1.000.000 cm.") : null],
          expl: "Jarak sebenarnya = " + dec(d) + " × " + num(k) + " = " + num(d * k) + " cm. Karena 1 km = 100.000 cm, hasilnya " + num(d * k) + " ÷ 100.000 = " + km + " km." };
      } }
  ];

  /* v1.13: kombinatorika dan peluang (ruang seed ≥ 3e9). Situs latihan lain memuat tipe ini; separuh seed di ruang ini
     memakai tipe baru, separuh lagi mengulang soal v2 yang sama persis (lihat makeSC). */
  function comb(n, k) { if (k < 0 || k > n) return 0; var x = 1; for (var i = 1; i <= k; i++) x = x * (n - k + i) / i; return Math.round(x); }
  function perm(n, k) { var x = 1; for (var i = 0; i < k; i++) x *= (n - i); return x; }
  var KELOMPOK = [["pegawai", "panitia kegiatan"], ["guru", "tim penyusun soal"], ["perawat", "tim vaksinasi keliling"], ["anggota karang taruna", "tim lomba"], ["staf", "tim audit internal"], ["mahasiswa magang", "kelompok proyek"]];
  var SC3 = [
    { id: "jabat_tangan", level: 2, make: function (r) {
        var n = ri(r, 6, 30), ans = comb(n, 2), konteks = pick(r, [0, 1]);
        var stem = konteks === 0 ? "Dalam sebuah rapat, " + n + " peserta saling berjabat tangan. Setiap dua orang berjabat tangan tepat satu kali. Banyak jabat tangan yang terjadi adalah …"
          : "Sebanyak " + n + " tim mengikuti kompetisi. Setiap tim bertanding tepat satu kali melawan setiap tim lainnya. Banyak pertandingan yang dilaksanakan adalah …";
        return { stem: stem, ans: ans, unit: konteks === 0 ? " kali" : " pertandingan", cek: { t: "kombinasi", n: n, k: 2 }, step: Math.max(1, Math.round(ans / 20)),
          wrong: [W(n * (n - 1), "Setiap pasangan terhitung dua kali (A dengan B dan B dengan A)."), W(n * (n + 1) / 2, "Menjumlahkan 1 sampai " + n + ", padahal seharusnya 1 sampai " + (n - 1) + "."), W(comb(n - 1, 2), "Mengurangi satu " + (konteks === 0 ? "orang" : "tim") + " tanpa alasan."), W((n - 1) * (n - 1), "Mengalikan " + (n - 1) + " dengan " + (n - 1) + "; seharusnya " + n + " × " + (n - 1) + " lalu dibagi 2."), W(n - 1, "Itu hanya banyak " + (konteks === 0 ? "jabat tangan satu orang" : "pertandingan satu tim") + ".")],
          expl: "Setiap pasangan dihitung sekali, jadi pakai kombinasi: C(" + n + ", 2) = " + n + " × " + (n - 1) + " : 2 = " + ans + ". Cara cepat: n × (n − 1) : 2." };
      } },
    { id: "kombinasi_tim", level: 2, make: function (r) {
        var g = pick(r, KELOMPOK), n = ri(r, 6, 15), k = ri(r, 2, 4), ans = comb(n, k);
        return { stem: "Dari " + n + " " + g[0] + " akan dipilih " + k + " orang untuk menjadi " + g[1] + ". Semua anggota tim memiliki tugas yang sama. Banyak cara memilih anggota tim tersebut adalah …",
          ans: ans, unit: " cara", cek: { t: "kombinasi", n: n, k: k }, step: Math.max(1, Math.round(ans / 15)),
          wrong: [W(perm(n, k), "Itu permutasi; urutan tidak penting karena tugas semua anggota sama."), W(perm(n, k) / k, "Membagi dengan " + k + ", padahal seharusnya dengan " + k + "! = " + perm(k, k) + "."), W(comb(n, k - 1), "Memilih " + (k - 1) + " orang, bukan " + k + "."), W(comb(n - 1, k), "Mengurangi satu calon tanpa alasan."), W(n * k, "Mengalikan " + n + " dengan " + k + " bukan cara menghitung kombinasi.")],
          expl: "Urutan tidak penting, jadi pakai kombinasi: C(" + n + ", " + k + ") = " + perm(n, k) + " : " + perm(k, k) + " = " + ans + ". Pembilang " + perm(n, k) + " adalah " + Array.from({ length: k }, function (_, i) { return n - i; }).join(" × ") + ", penyebut " + k + "! = " + perm(k, k) + "." + (n - k < k ? " Kiat: C(" + n + ", " + k + ") = C(" + n + ", " + (n - k) + "), jadi cukup hitung yang lebih pendek." : "") };
      } },
    { id: "permutasi_jabatan", level: 2, make: function (r) {
        var k = ri(r, 2, 3), n = k === 2 ? ri(r, 5, 16) : ri(r, 5, 12), jab = k === 2 ? "seorang ketua dan seorang sekretaris" : "seorang ketua, seorang sekretaris, dan seorang bendahara", ans = perm(n, k);
        return { stem: "Dari " + n + " calon pengurus koperasi akan dipilih " + jab + ". Tidak ada yang boleh merangkap jabatan. Banyak susunan pengurus yang mungkin adalah …",
          ans: ans, unit: " susunan", cek: { t: "permutasi", n: n, k: k }, tag: "k" + k, step: Math.max(1, Math.round(ans / 15)),
          wrong: [W(comb(n, k), "Itu kombinasi; di sini urutan penting karena jabatannya berbeda."), W(Math.pow(n, k), "Menganggap satu orang boleh merangkap jabatan."), W(perm(n - 1, k), "Mengurangi satu calon tanpa alasan."), W(Array.from({ length: k }, function (_, i) { return n - i; }).reduce(function (a, b) { return a + b; }, 0), "Menjumlahkan pilihan tiap jabatan; seharusnya dikalikan."), W(n * k, "Mengalikan banyak calon dengan banyak jabatan.")],
          expl: "Jabatan berbeda, jadi urutan penting (permutasi): P(" + n + ", " + k + ") = " + Array.from({ length: k }, function (_, i) { return n - i; }).join(" × ") + " = " + ans + "." };
      } },
    { id: "kombinasi_wajib", level: 3, make: function (r) {
        var g = pick(r, KELOMPOK), n = ri(r, 7, 15), k = ri(r, 3, 4), nama = pick(r, ["Rina", "Dodi", "Sari", "Bima", "Laras"]), ans = comb(n - 1, k - 1);
        return { stem: "Dari " + n + " " + g[0] + " akan dipilih " + k + " orang untuk menjadi " + g[1] + ". " + nama + " sudah pasti masuk tim karena menjadi penanggung jawab. Banyak cara memilih anggota tim yang lain adalah …",
          ans: ans, unit: " cara", cek: { t: "wajib", n: n, k: k }, step: Math.max(1, Math.round(ans / 12)),
          wrong: [W(comb(n, k), "Menghitung seolah " + nama + " belum pasti masuk."), W(comb(n - 1, k), "Itu banyak tim yang justru tidak memuat " + nama + "."), W(perm(n - 1, k - 1), "Itu permutasi; urutan anggota tidak penting."), W(comb(n, k - 1), nama + " masih ikut dihitung sebagai calon."), W(comb(n - 2, k - 1), "Mengeluarkan dua orang dari calon, padahal yang sudah pasti hanya " + nama + ".")],
          expl: nama + " sudah pasti masuk, jadi tinggal memilih " + (k - 1) + " orang dari " + (n - 1) + " orang lainnya: C(" + (n - 1) + ", " + (k - 1) + ") = " + ans + "." };
      } },
    { id: "peluang_satu", level: 2, make: function (r) {
        var m = ri(r, 2, 9), b = ri(r, 2, 9), h = ri(r, 1, 8), T = m + b + h, ans = F(m, T);
        if (ans[1] === 1 || F(b, T)[0] === ans[0] && F(b, T)[1] === ans[1]) return null;
        return { stem: "Sebuah kotak berisi " + m + " bola merah, " + b + " bola biru, dan " + h + " bola hijau. Satu bola diambil secara acak. Peluang terambil bola merah adalah …",
          ans: ans, fmt: fr, cek: { t: "peluang1", m: m, b: b, h: h }, step: [1, ans[1]], max: 1,
          wrong: [m < b + h ? W(F(m, b + h), "Itu perbandingan merah dengan bola lain, bukan dengan seluruh bola.") : null, W(F(b + h, T), "Itu peluang tidak terambil bola merah."), W(F(1, 3), "Ada tiga warna, tetapi jumlah bolanya tidak sama."), W(F(b, T), "Itu peluang bola biru."), W(F(h, T), "Itu peluang bola hijau."), W(F(1, T), "Itu peluang satu bola tertentu, bukan semua bola merah.")],
          expl: "Peluang = banyak bola merah : banyak seluruh bola = " + m + " : " + T + " = " + fr(ans) + "." };
      } },
    { id: "peluang_dua", level: 3, make: function (r) {
        var m = ri(r, 3, 7), b = ri(r, 3, 8), T = m + b, ans = F(comb(m, 2), comb(T, 2));
        return { stem: "Dalam sebuah kotak terdapat " + m + " berkas berwarna merah dan " + b + " berkas berwarna biru. Dua berkas diambil sekaligus secara acak. Peluang keduanya berwarna merah adalah …",
          ans: ans, fmt: fr, cek: { t: "peluang2", m: m, b: b }, step: [1, ans[1]], max: 1,
          wrong: [W(F(m * m, T * T), "Menghitung seolah berkas pertama dikembalikan sebelum mengambil yang kedua."), W(F(m, T), "Itu peluang satu berkas merah saja."), W(F(comb(m, 2), perm(T, 2)), "Pembilang memakai kombinasi tetapi penyebut memakai permutasi."), W(F(m * (m - 1), T * T), "Pengambilan kedua masih dibagi " + T + ", padahal berkas tinggal " + (T - 1) + "."), m === b ? null : W(F(comb(b, 2), comb(T, 2)), "Itu peluang keduanya biru."), W(F(comb(m, 2), comb(T, 2) - comb(m, 2)), "Penyebutnya harus semua cara mengambil dua berkas, bukan cara yang tidak merah saja.")],
          expl: "Cara mengambil dua merah = C(" + m + ", 2) = " + comb(m, 2) + ". Semua cara mengambil dua berkas = C(" + T + ", 2) = " + comb(T, 2) + ". Peluang = " + comb(m, 2) + "/" + comb(T, 2) + " = " + fr(ans) + "." };
      } },
    { id: "susunan_huruf", level: 2, make: function (r) {
        var kata = pick(r, ["KARTU", "RUMAH", "DESA", "MEJA", "BUKU", "DATA", "KOTAK", "ANGKA", "PANTAI", "KERETA", "SEPATU", "MANGGA", "SELASA"]);
        var hit = {}; kata.split("").forEach(function (c) { hit[c] = (hit[c] || 0) + 1; });
        var n = kata.length, ulang = Object.keys(hit).filter(function (c) { return hit[c] > 1; }), bagi = 1;
        ulang.forEach(function (c) { bagi *= perm(hit[c], hit[c]); });
        var ans = perm(n, n) / bagi, ket = ulang.map(function (c) { return c + " muncul " + hit[c] + " kali"; }).join(" dan ");
        return { stem: "Banyak susunan huruf berbeda yang dapat dibentuk dari semua huruf pada kata " + kata + " adalah …", tag: kata,
          ans: ans, unit: " susunan", cek: { t: "huruf", kata: kata }, step: Math.max(1, Math.round(ans / 12)),
          wrong: [bagi > 1 ? W(perm(n, n), "Huruf kembar dianggap berbeda; susunan yang sama jadi terhitung lebih dari sekali.") : W(perm(n, n) / 2, "Membagi 2 padahal tidak ada huruf kembar."),
            W(perm(n - 1, n - 1) / bagi, "Memakai (" + n + " − 1)!, padahal kata itu terdiri atas " + n + " huruf."), W(n * (n - 1), "Hanya mengalikan dua faktor pertama dari " + n + "!."),
            bagi > 1 ? W(perm(n, n) / (2 * bagi), "Membagi lebih banyak dari jumlah huruf kembar.") : W(perm(n, n) * 2, "Mengalikan 2 tanpa alasan."), W(Math.pow(2, n), "Memakai 2 pangkat " + n + "; itu banyak himpunan bagian, bukan susunan.")],
          expl: "Ada " + n + " huruf, jadi susunannya " + n + "! = " + perm(n, n) + " kalau semua huruf berbeda." + (bagi > 1 ? " Karena " + ket + ", bagi dengan " + ulang.map(function (c) { return hit[c] + "!"; }).join(" × ") + " = " + bagi + ": " + perm(n, n) + " : " + bagi + " = " + ans + "." : " Semua hurufnya berbeda, jadi jawabannya " + ans + ".") };
      } },
    { id: "melingkar", level: 2, make: function (r) {
        var n = ri(r, 4, 7), ans = perm(n - 1, n - 1);
        return { stem: "Sebanyak " + n + " orang pejabat duduk mengelilingi sebuah meja bundar. Dua susunan dianggap sama jika yang satu hanya hasil memutar yang lain. Banyak susunan duduk yang berbeda adalah …",
          ans: ans, unit: " susunan", cek: { t: "melingkar", n: n }, step: Math.max(1, Math.round(ans / 10)),
          wrong: [W(perm(n, n), "Itu susunan dalam satu baris; pada meja bundar, putaran dianggap sama."), W(ans / 2, "Membagi 2 lagi; itu hanya berlaku jika susunan bolak-balik (seperti kalung) juga dianggap sama."), W(perm(n - 2, n - 2), "Mengurangi dua orang, padahal yang ditetapkan hanya satu."), W(n * (n - 1), "Hanya mengalikan dua faktor pertama.")],
          expl: "Tetapkan satu orang sebagai patokan, lalu susun " + (n - 1) + " orang sisanya: (" + n + " − 1)! = " + (n - 1) + "! = " + ans + "." };
      } },
    { id: "berdampingan", level: 3, make: function (r) {
        var n = ri(r, 4, 7), nm = shuffle(["Andi", "Bayu", "Citra", "Dina", "Eka", "Fajar"].slice(), r).slice(0, 2), ans = 2 * perm(n - 1, n - 1);
        return { stem: "Sebanyak " + n + " orang, termasuk " + nm[0] + " dan " + nm[1] + ", akan berfoto dalam satu baris. " + nm[0] + " dan " + nm[1] + " harus selalu berdampingan. Banyak susunan foto yang mungkin adalah …",
          ans: ans, unit: " susunan", cek: { t: "dampingan", n: n }, step: Math.max(1, Math.round(ans / 10)),
          wrong: [W(perm(n - 1, n - 1), "Lupa bahwa " + nm[0] + " dan " + nm[1] + " bisa bertukar tempat (× 2)."), W(perm(n, n), "Mengabaikan syarat berdampingan."), W(perm(n, n) - ans, "Itu banyak susunan ketika keduanya tidak berdampingan."), W(2 * perm(n - 2, n - 2), "Hanya menyusun " + (n - 2) + " orang lain; kelompok " + nm[0] + "–" + nm[1] + " juga harus ikut disusun sebagai satu unit.")],
          expl: "Anggap " + nm[0] + " dan " + nm[1] + " satu kelompok. Sekarang ada " + (n - 1) + " unit yang disusun: " + (n - 1) + "! = " + perm(n - 1, n - 1) + ". Di dalam kelompok, keduanya bisa bertukar tempat: × 2. Jadi " + perm(n - 1, n - 1) + " × 2 = " + ans + "." };
      } },
    { id: "dadu_jumlah", level: 2, make: function (r) {
        var sum = ri(r, 3, 11), cnt = 0; for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) if (a + b === sum) cnt++;
        var ans = F(cnt, 36), pas = [];
        for (var a2 = 1; a2 <= 6; a2++) { var b2 = sum - a2; if (b2 >= 1 && b2 <= 6) pas.push("(" + a2 + ", " + b2 + ")"); }
        var unik = 0; for (var a3 = 1; a3 <= 6; a3++) { var b3 = sum - a3; if (b3 >= a3 && b3 <= 6) unik++; }
        return { stem: "Dua buah dadu dilempar bersamaan satu kali. Peluang muncul jumlah mata dadu " + sum + " adalah …",
          ans: ans, fmt: fr, cek: { t: "dadu", s: sum }, step: [1, ans[1]], max: 1,
          wrong: [W(F(1, 11), "Ada 11 kemungkinan jumlah (2 sampai 12), tetapi peluang tiap jumlah tidak sama."), unik !== cnt ? W(F(unik, 36), "Pasangan seperti (1, 2) dan (2, 1) harus dihitung terpisah.") : null,
            W(F(cnt, 12), "Ruang sampel dua dadu adalah 6 × 6 = 36, bukan 6 + 6."), W(F(1, 6), "Itu peluang satu mata tertentu pada satu dadu."), W(F(cnt + 1, 36), "Salah menghitung pasangan yang jumlahnya " + sum + "."), cnt > 1 ? W(F(cnt - 1, 36), "Ada pasangan yang terlewat.") : null],
          expl: "Ruang sampel = 6 × 6 = 36. Pasangan berjumlah " + sum + ": " + pas.join(", ") + ", ada " + cnt + ". Peluang = " + cnt + "/36" + (ans[1] !== 36 ? " = " + fr(ans) : "") + "." };
      } }
  ];

  /* v1.14: soal cerita dua langkah (ruang seed ≥ 5e9). Pengecoh utamanya hasil berhenti di langkah pertama
     atau langkah yang dikerjakan dengan dasar yang salah. */
  function lcm(a, b) { return a / gcd(a, b) * b; }
  var PASANGAN_V = [[20, 30], [30, 45], [30, 60], [30, 70], [40, 60], [45, 90], [50, 75], [60, 90], [60, 100]];   // kecepatan rata-rata ≤ 100 km/jam supaya wajar
  var BARANG = ["lemari arsip", "printer", "meja kerja", "proyektor", "kursi rapat", "pemindai dokumen"];
  var SC5 = [
    { id: "diskon_layanan", level: 3, make: function (r) {
        var X = 50000 * ri(r, 6, 40), p = pick(r, [10, 15, 20, 25, 30, 40]), q = pick(r, [5, 10, 15, 20]), brg = pick(r, BARANG);
        var setelah = X * (100 - p) / 100, ans = setelah * (100 + q) / 100;
        if (!Number.isInteger(ans / 100) || !Number.isInteger(setelah)) return null;
        return { stem: "Harga sebuah " + brg + " adalah " + rp(X) + ". Toko memberi diskon " + p + "%, lalu dari harga setelah diskon dikenakan biaya pengiriman dan pemasangan sebesar " + q + "%. Jumlah yang harus dibayar adalah …",
          ans: ans, money: true, cek: { t: "diskon_layanan", X: X, p: p, q: q }, step: 5000,
          wrong: [W(setelah, "Berhenti setelah diskon; biaya " + q + "% belum ditambahkan."), W(X * (100 - p + q) / 100, "Biaya " + q + "% dihitung dari harga awal (sama dengan menggabung −" + p + "% + " + q + "%), padahal seharusnya dari harga setelah diskon."),
            W(setelah * (100 - q) / 100, "Biaya " + q + "% malah dikurangkan seperti diskon kedua."), W(X * (100 + q) / 100, "Diskon " + p + "% belum dikurangkan."), W(setelah * q / 100, "Itu hanya besar biayanya.")],
          expl: "Langkah 1: harga setelah diskon = " + rp(X) + " × " + (100 - p) + "% = " + rp(setelah) + ". Langkah 2: tambah biaya " + q + "% dari harga itu: " + rp(setelah) + " × " + (100 + q) + "% = " + rp(ans) + "." };
      } },
    { id: "bagi_persen", level: 3, make: function (r) {
        var a = ri(r, 1, 5), b = ri(r, 1, 5), c = ri(r, 2, 6), sm = a + b + c, unit = 50000 * ri(r, 2, 12), T = unit * sm, p = pick(r, [10, 20, 25, 40, 50]);
        if (a === c || gcd(gcd(a, b), c) !== 1) return null;
        var bagA = unit * a, bagC = unit * c, beri = bagC * p / 100, ans = bagA + beri, nm = shuffle(NAMA.slice(), r).slice(0, 3);
        if (!Number.isInteger(beri / 1000)) return null;
        return { stem: "Uang sebesar " + rp(T) + " dibagikan kepada " + nm[0] + ", " + nm[1] + ", dan " + nm[2] + " dengan perbandingan " + a + " : " + b + " : " + c + ". Kemudian " + nm[2] + " memberikan " + p + "% dari bagiannya kepada " + nm[0] + ". Uang " + nm[0] + " sekarang adalah …",
          ans: ans, money: true, cek: { t: "bagi_persen", T: T, a: a, b: b, c: c, p: p }, step: 5000,
          wrong: [W(bagA, "Berhenti di langkah pertama; pemberian dari " + nm[2] + " belum ditambahkan."), W(bagA + T * p / 100, p + "% dihitung dari seluruh uang, bukan dari bagian " + nm[2] + "."),
            W(bagA + bagA * p / 100, p + "% dihitung dari bagian " + nm[0] + " sendiri."), W(bagC - beri, "Itu sisa uang " + nm[2] + ", bukan uang " + nm[0] + ".")],
          expl: "Langkah 1: satu bagian = " + rp(T) + " ÷ " + sm + " = " + rp(unit) + ". Bagian " + nm[0] + " = " + a + " × " + rp(unit) + " = " + rp(bagA) + ", bagian " + nm[2] + " = " + c + " × " + rp(unit) + " = " + rp(bagC) + ". Langkah 2: " + nm[2] + " memberi " + p + "% × " + rp(bagC) + " = " + rp(beri) + ". Uang " + nm[0] + " = " + rp(bagA) + " + " + rp(beri) + " = " + rp(ans) + "." };
      } },
    { id: "kecepatan_rata", level: 3, make: function (r) {
        var pv = pick(r, PASANGAN_V), balik = r() < 0.5, v1 = balik ? pv[1] : pv[0], v2 = balik ? pv[0] : pv[1], d = lcm(v1, v2) * (lcm(v1, v2) <= 150 ? ri(r, 1, 2) : 1);
        var t1 = d / v1, t2 = d / v2, ans = 2 * d / (t1 + t2);
        return { stem: "Sebuah mobil dinas menempuh jarak " + d + " km dari kota A ke kota B dengan kecepatan rata-rata " + v1 + " km/jam. Mobil itu kembali ke kota A melalui jalan yang sama dengan kecepatan rata-rata " + v2 + " km/jam. Kecepatan rata-rata mobil untuk seluruh perjalanan pergi-pulang adalah …",
          ans: ans, unit: " km/jam", cek: { t: "rata_kecepatan", d: d, v1: v1, v2: v2 }, step: 2,
          wrong: [W((v1 + v2) / 2, "Merata-rata kedua kecepatan begitu saja; waktu tempuh pergi dan pulang tidak sama, jadi bobotnya berbeda."), W(ans / 2, "Jarak yang dipakai hanya " + d + " km, padahal pergi-pulang " + (2 * d) + " km."),
            W(Math.max(v1, v2), "Memakai kecepatan yang lebih besar saja."), W(Math.min(v1, v2), "Memakai kecepatan yang lebih kecil saja; hasilnya memang di antara keduanya, tetapi bukan salah satunya.")],
          expl: "Langkah 1: waktu pergi = " + d + " ÷ " + v1 + " = " + t1 + " jam, waktu pulang = " + d + " ÷ " + v2 + " = " + t2 + " jam. Langkah 2: kecepatan rata-rata = jarak total ÷ waktu total = " + (2 * d) + " ÷ " + (t1 + t2) + " = " + ans + " km/jam. Hasilnya selalu lebih kecil daripada " + (v1 + v2) / 2 + " karena waktu lebih lama dihabiskan pada kecepatan yang lebih rendah." };
      } },
    { id: "kerja_berhenti", level: 3, make: function (r) {
        var a = pick(r, [6, 8, 9, 10, 12, 15, 18, 20]), b = pick(r, [8, 10, 12, 15, 18, 20, 24, 30]);
        if (a >= b) return null;
        var W0 = lcm(a, b), ra = W0 / a, rb = W0 / b, k = ri(r, 1, 6), sisa = W0 - k * (ra + rb);
        if (sisa <= 0 || sisa % rb) return null;
        var tB = sisa / rb, ans = k + tB, nm = shuffle(NAMA.slice(), r).slice(0, 2), ber = a * b / (a + b);
        return { stem: nm[0] + " dapat menyelesaikan penataan ulang arsip kantor sendirian dalam " + a + " hari, sedangkan " + nm[1] + " dalam " + b + " hari. Mereka bekerja bersama selama " + k + " hari, lalu " + nm[0] + " dipindahtugaskan sehingga " + nm[1] + " menyelesaikan sisanya sendirian. Lama seluruh pekerjaan itu adalah …",
          ans: ans, unit: " hari", cek: { t: "kerja_berhenti", a: a, b: b, k: k }, step: 1,
          wrong: [Number.isInteger(ber) ? W(ber, "Itu waktu kalau mereka bekerja bersama sampai selesai.") : null, W(k + b, "Lupa bahwa sebagian pekerjaan sudah selesai dalam " + k + " hari pertama."), W(tB, "Itu hanya waktu " + nm[1] + " bekerja sendirian; " + k + " hari pertama belum ditambahkan."),
            (W0 - k * ra) % rb === 0 ? W(k + (W0 - k * ra) / rb, "Selama " + k + " hari pertama hanya pekerjaan " + nm[0] + " yang dihitung.") : null],
          expl: "Anggap pekerjaan = " + W0 + " bagian (KPK " + a + " dan " + b + "). Per hari " + nm[0] + " mengerjakan " + ra + " bagian, " + nm[1] + " " + rb + " bagian. Langkah 1: " + k + " hari bersama = " + k + " × " + (ra + rb) + " = " + (k * (ra + rb)) + " bagian, sisa " + sisa + " bagian. Langkah 2: " + nm[1] + " menyelesaikan sisa dalam " + sisa + " ÷ " + rb + " = " + tB + " hari. Total = " + k + " + " + tB + " = " + ans + " hari." };
      } },
    { id: "rata_kelompok", level: 3, make: function (r) {
        var N = pick(r, [20, 24, 25, 30, 32, 36, 40]), n1 = ri(r, 6, N - 6), M = ri(r, 62, 80), d1 = ri(r, 2, 10), m1 = M + d1, n2 = N - n1;
        var jml2 = N * M - n1 * m1;
        if (jml2 % n2) return null;
        var ans = jml2 / n2, kel = pick(r, [["peserta pria", "peserta wanita"], ["peserta dari kantor pusat", "peserta dari kantor daerah"], ["peserta gelombang pertama", "peserta gelombang kedua"]]);
        if (ans < 40 || ans === M - d1) return null;    // jebakan "M − selisih" harus salah
        return { stem: "Rata-rata nilai " + N + " peserta pelatihan adalah " + M + ". Sebanyak " + n1 + " orang di antaranya adalah " + kel[0] + " dengan rata-rata nilai " + m1 + ". Rata-rata nilai " + kel[1] + " adalah …",
          ans: ans, cek: { t: "rata_kelompok", N: N, M: M, n1: n1, m1: m1 }, step: 1,
          wrong: [W(M - d1, "Menganggap selisih kedua kelompok dari rata-rata sama besar; itu hanya benar kalau jumlah orangnya sama."), jml2 % N === 0 ? W(jml2 / N, "Jumlah nilai " + kel[1] + " dibagi seluruh peserta (" + N + "), padahal seharusnya dibagi " + n2 + ".") : null,
            jml2 % n1 === 0 ? W(jml2 / n1, "Jumlah nilai " + kel[1] + " dibagi " + n1 + ", padahal banyaknya " + n2 + " orang.") : null, W(M, "Rata-rata seluruh peserta belum tentu sama dengan rata-rata tiap kelompok."), (M + m1) % 2 === 0 ? W((M + m1) / 2, "Merata-rata dua angka rata-rata yang diketahui tidak menjawab pertanyaan.") : null],
          expl: "Langkah 1: jumlah nilai seluruh peserta = " + N + " × " + M + " = " + (N * M) + ", jumlah nilai " + kel[0] + " = " + n1 + " × " + m1 + " = " + (n1 * m1) + ". Langkah 2: jumlah nilai " + kel[1] + " = " + (N * M) + " − " + (n1 * m1) + " = " + jml2 + ", dibagi " + n2 + " orang = " + ans + "." };
      } }
  ];
  function makeSC5(seed) {
    var r = rng((seed - 5e9) * 15485863 + 43), fam = SC5[Math.floor(r() * SC5.length)], s = fam.make(r);
    if (!s) return null;
    var f = s.fmt || function (v) { return s.money ? rp(v) : num(v) + (s.unit || ""); };
    var o = pilih(r, s.ans, s.wrong, { fmt: f, step: s.step || (s.money ? 5000 : 1) }); if (!o) return null;
    return { id: "GSC5_" + fam.id + "_" + s.stem.replace(/[^0-9]+/g, "_"), tes: "TIU", sub: "soal_cerita", level: fam.level, gen: true, pola: fam.id,
      stem: s.stem, opsi: o.opsi, kunci: o.kunci, salah: o.salah, jawab: f(s.ans), cek: s.cek, bahas: s.expl };
  }
  function makeSC(seed) {
    if (seed >= 5e9) return makeSC5(seed);                                 // v1.14: soal cerita dua langkah
    var v3 = seed >= 3e9;
    if (v3 && rng((seed - 3e9) * 7933 + 41)() >= 0.5) return makeSC(seed - 1.75e9);   // separuh ruang v3 = soal v2 (bagian ruang v2 yang tidak dipakai kursor latihan v2), tidak menambah tipe lain
    var v2 = seed >= 1e9, LIST = v3 ? SC3 : v2 ? SC2 : SC;
    var r = v3 ? rng((seed - 3e9) * 15485863 + 37) : v2 ? rng((seed - 1e9) * 15485863 + 31) : rng(seed * 15485863 + 29);
    var fam = LIST[Math.floor(r() * LIST.length)], s = fam.make(r);
    if (!s) return null;
    var f = s.fmt || function (v) { return s.money ? rp(v) : num(v) + (s.unit || ""); };
    var key = f(s.ans), o = pilih(r, s.ans, s.wrong, { fmt: f, step: s.step || (s.money ? 5000 : 1), max: s.max, jangkarKunci: s.max != null }); if (!o) return null;
    return { id: (LIST === SC3 ? "GSC3_" : v2 ? "GSC2_" : "GSC_") + fam.id + "_" + (s.tag ? s.tag + "_" : "") + s.stem.replace(/[^0-9]+/g, "_"), tes: "TIU", sub: "soal_cerita", level: fam.level, gen: true, pola: fam.id,
      stem: s.stem, opsi: o.opsi, kunci: o.kunci, salah: o.salah, jawab: key, cek: s.cek, bahas: s.expl };
  }

  /* ================= v1.4 (seed ≥ 1e9): tipe tambahan berhitung dan perbandingan kuantitatif =================
     Seed di bawah 1e9 tetap memakai jalur lama, jadi soal dan riwayat lama tidak berubah. Di ruang seed baru,
     separuh soal memakai tipe tambahan dan separuh lagi tipe lama, supaya tipe lama tetap terlatih. */
  var SUP = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  function faktor(n) { var f = {}, p = 2; while (n > 1) { while (n % p === 0) { f[p] = (f[p] || 0) + 1; n /= p; } p++; } return f; }
  function faktorTeks(n) { var f = faktor(n); return Object.keys(f).map(function (p) { return p + (f[p] > 1 ? SUP[f[p]] : ""); }).join(" × "); }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function daftarAngka(a) { return a.slice(0, -1).join(", ") + ", dan " + a[a.length - 1]; }
  var SIMBOL = ["⊕", "⊗", "◇", "#"];
  var RUMUS = [
    { t: "2a + b", f: function (a, b) { return 2 * a + b; } },
    { t: "a × b − a", f: function (a, b) { return a * b - a; } },
    { t: "a² − b", f: function (a, b) { return a * a - b; } },
    { t: "3a − 2b", f: function (a, b) { return 3 * a - 2 * b; } },
    { t: "a × b + a − b", f: function (a, b) { return a * b + a - b; } },
    { t: "a² + 2b", f: function (a, b) { return a * a + 2 * b; } },
    { t: "2a × b − b", f: function (a, b) { return 2 * a * b - b; } },
    { t: "(a + b) × a", f: function (a, b) { return (a + b) * a; } },
    { t: "a + 3b − 4", f: function (a, b) { return a + 3 * b - 4; } }
  ];
  function isiRumus(t, a, b) {          // "2a + b" dengan a = 3, b = 4 → "2 × 3 + 4"
    var v = function (x) { return x < 0 ? "(−" + (-x) + ")" : String(x); };
    return t.replace(/(\d)([ab])/g, "$1 × $2").replace(/\ba\b/g, v(a)).replace(/\bb\b/g, v(b));
  }
  var BH2 = [
    { id: "operasi_simbol", level: 2, make: function (r) {
        var R = pick(r, RUMUS), sym = pick(r, SIMBOL), f = R.f, x = ri(r, 1, 6), y = ri(r, 1, 6), z = ri(r, 1, 6), kiri = r() < 0.5;
        if (x === y && y === z) return null;
        var mn = function (v) { return typeof v === "number" && v < 0 ? "−" + (-v) : v; }, o = function (a, b) { return mn(a) + " " + sym + " " + mn(b); }, inner, ans, ex, wrong, langkah;
        if (kiri) {
          inner = f(x, y); ans = f(inner, z); ex = "(" + o(x, y) + ") " + sym + " " + z;
          wrong = [W(f(x, f(y, z)), "Kurung dihitung di tempat yang salah: " + o(x, "(" + o(y, z) + ")") + "."), W(f(f(y, x), z), "Urutan a dan b tertukar di dalam kurung: " + o(y, x) + " tidak sama dengan " + o(x, y) + "."), W(inner, "Baru menghitung isi kurung, operasi di luar kurung belum dikerjakan."), W(f(z, inner), "Urutan a dan b tertukar pada operasi kedua.")];
          langkah = o(x, y) + " = " + isiRumus(R.t, x, y) + " = " + num(inner) + ". Lalu " + o(inner, z) + " = " + isiRumus(R.t, inner, z) + " = " + num(ans) + ".";
        } else {
          inner = f(y, z); ans = f(x, inner); ex = x + " " + sym + " (" + o(y, z) + ")";
          wrong = [W(f(f(x, y), z), "Kurung dihitung di tempat yang salah: (" + o(x, y) + ") " + sym + " " + z + "."), W(f(x, f(z, y)), "Urutan a dan b tertukar di dalam kurung: " + o(z, y) + " tidak sama dengan " + o(y, z) + "."), W(inner, "Baru menghitung isi kurung, operasi di luar kurung belum dikerjakan."), W(f(inner, x), "Urutan a dan b tertukar pada operasi kedua.")];
          langkah = o(y, z) + " = " + isiRumus(R.t, y, z) + " = " + num(inner) + ". Lalu " + o(x, inner) + " = " + isiRumus(R.t, x, inner) + " = " + num(ans) + ".";
        }
        if (ans <= 0 || ans > 3000) return null;
        return { stem: "Didefinisikan operasi a " + sym + " b = " + R.t + " untuk setiap bilangan bulat a dan b.\nNilai dari bentuk berikut adalah …", deret: ex, ans: ans, wrong: wrong,
          expl: "Kerjakan isi kurung lebih dulu, lalu masukkan hasilnya ke rumus sebagai a atau b sesuai letaknya. " + langkah + " Jebakan: operasi ini tidak bisa dibolak-balik, jadi " + o("a", "b") + " belum tentu sama dengan " + o("b", "a") + ".",
          kode: RUMUS.indexOf(R) + "_" + SIMBOL.indexOf(sym) + "_" + (kiri ? "L" : "R") + x + y + z };
      } },
    { id: "kpk_fpb", level: 2, make: function (r) {
        var ns, ans, wrong, expl, jenis, step;
        var bagi = function (d) { return ns.filter(function (n) { return n % d === 0; }).length; };   // banyak bilangan yang habis dibagi d
        if (r() < 0.5) {
          jenis = "KPK"; ns = [ri(r, 4, 30), ri(r, 4, 30), ri(r, 4, 30)].sort(function (a, b) { return a - b; });
          if (ns[0] === ns[1] || ns[1] === ns[2]) return null;
          ans = lcm(lcm(ns[0], ns[1]), ns[2]); var fp = gcd(gcd(ns[0], ns[1]), ns[2]), kali = ns[0] * ns[1] * ns[2];
          if (ans > 1500 || ans === ns[2] || fp === 1) return null;
          wrong = [[0, 1], [0, 2], [1, 2]].map(function (ij) { var v = lcm(ns[ij[0]], ns[ij[1]]); return v !== ans ? W(v, "Hanya KPK dari " + ns[ij[0]] + " dan " + ns[ij[1]] + "; bilangan ketiga belum diperhitungkan.") : null; })
            .concat([kali !== ans && kali <= 20000 ? W(kali, "Hasil kali ketiga bilangan memang kelipatan persekutuan, tetapi belum tentu yang terkecil.") : null, W(2 * ans, "Kelipatan persekutuan, tetapi bukan yang terkecil."), W(3 * ans, "Kelipatan persekutuan, tetapi bukan yang terkecil.")]);
          for (var m = ns[2]; m < 2 * ans; m += ns[2]) if (m !== ans && bagi(m) === 2 && ns.every(function (n) { return n <= m; })) wrong.push(W(m, "Habis dibagi dua bilangan, tetapi tidak habis dibagi " + ns.filter(function (n) { return m % n; })[0] + "."));
          step = ns[2];
          expl = "Faktorkan: " + ns.map(function (n) { return n + " = " + faktorTeks(n); }).join("; ") + ". KPK = semua faktor prima yang muncul, masing-masing dengan pangkat tertinggi: " + faktorTeks(ans) + " = " + num(ans) + ". Jangan tertukar dengan FPB (faktor yang ada di semua bilangan, pangkat terendah), yaitu " + fp + ".";
        } else {
          jenis = "FPB"; var g = ri(r, 2, 15), ms = [ri(r, 2, 9), ri(r, 2, 9), ri(r, 2, 9)].sort(function (a, b) { return a - b; });
          if (ms[0] === ms[1] || ms[1] === ms[2] || gcd(gcd(ms[0], ms[1]), ms[2]) !== 1) return null;
          ns = ms.map(function (m) { return g * m; }); ans = g; wrong = [W(1, "1 memang membagi semua bilangan, tetapi bukan faktor persekutuan yang terbesar.")];
          for (var d = 2; d <= ns[2]; d++) {
            if (d === g || bagi(d) === 0) continue;
            if (bagi(d) === 3) wrong.push(W(d, "Membagi ketiga bilangan, tetapi bukan faktor persekutuan yang terbesar."));
            else if (bagi(d) === 2) wrong.push(W(d, "Hanya membagi dua bilangan; " + ns.filter(function (n) { return n % d; }).join(" dan ") + " tidak habis dibagi " + d + "."));
            else if (d === ns[0]) wrong.push(W(d, "Bilangan terkecil belum tentu habis membagi bilangan yang lain."));
            else wrong.push(W(d, "Hanya membagi " + ns.filter(function (n) { return n % d === 0; })[0] + "."));
          }
          shuffle(wrong, r); step = 1;
          expl = "Faktorkan: " + ns.map(function (n) { return n + " = " + faktorTeks(n); }).join("; ") + ". FPB = faktor prima yang ada di semua bilangan, masing-masing dengan pangkat terendah: " + (faktorTeks(g) !== String(g) ? faktorTeks(g) + " = " : "") + g + ". Cek: " + ns.map(function (n) { return n + " ÷ " + g + " = " + n / g; }).join(", ") + ", dan hasil baginya tidak punya faktor bersama lagi.";
        }
        return { stem: jenis + " dari " + daftarAngka(ns) + " adalah …", ans: ans, wrong: wrong, expl: expl, step: step, kode: jenis + "_" + ns.join("_") };
      } }
  ];
  function makeBH2(seed) {
    var r = rng((seed - 1e9) * 104723 + 41), fam = BH2[Math.floor(r() * BH2.length)], s = fam.make(r);
    if (!s) return null;
    var o = pilih(r, s.ans, s.wrong, { fmt: num, step: s.step }); if (!o) return null;
    return { id: "GBH2_" + fam.id + "_" + s.kode, tes: "TIU", sub: "berhitung", level: fam.level, gen: true, pola: fam.id,
      stem: s.stem, deret: s.deret || null, tanya: null, opsi: o.opsi, kunci: o.kunci, salah: o.salah, bahas: s.expl, jawab: num(s.ans) };
  }
  function pakaiBaru(seed) { return seed >= 1e9 && rng((seed - 1e9) * 7919 + 13)() < 0.5; }   // separuh ruang seed baru memakai tipe tambahan
  function makeBHAll(seed) { return pakaiBaru(seed) ? makeBH2(seed) : makeBH(seed); }

  function pecahanCmp(a, b, c, d) { var x = a * d - c * b; return x > 0 ? 0 : x < 0 ? 1 : 2; }   // a/b vs c/d → indeks REL
  var PK2 = [
    { id: "luas_keliling", level: 2, make: function (r) {
        var v = ri(r, 0, 3), lines, P, Q, expl, nP, nQ;
        if (v === 0) {
          var p = ri(r, 4, 20), l = ri(r, 3, 19); if (p <= l || (p + l) % 2) return null;
          var s = (p + l) / 2, LA = p * l, LB = s * s;
          lines = ["Persegi panjang A berukuran " + p + " cm × " + l + " cm.", "Persegi B kelilingnya sama dengan keliling persegi panjang A."];
          nP = "luas A"; nQ = "luas B"; P = LA; Q = LB;
          expl = "Keliling A = 2 × (" + p + " + " + l + ") = " + 2 * (p + l) + " cm, jadi sisi B = " + 2 * (p + l) + " ÷ 4 = " + s + " cm. Luas A = " + p + " × " + l + " = " + LA + " cm², luas B = " + s + "² = " + LB + " cm². Polanya: untuk keliling yang sama, persegi selalu punya luas terbesar.";
        } else if (v === 1) {
          var s1 = ri(r, 4, 15), pairs = []; for (var a = 2; a < s1; a++) if ((s1 * s1) % a === 0) pairs.push([s1 * s1 / a, a]);
          if (!pairs.length) return null; var pr = pick(r, pairs), KA = 2 * (pr[0] + pr[1]), KB = 4 * s1;
          lines = ["Persegi panjang A berukuran " + pr[0] + " cm × " + pr[1] + " cm.", "Persegi B luasnya sama dengan luas persegi panjang A."];
          nP = "keliling A"; nQ = "keliling B"; P = KA; Q = KB;
          expl = "Luas A = " + pr[0] + " × " + pr[1] + " = " + s1 * s1 + " cm², jadi sisi B = √" + s1 * s1 + " = " + s1 + " cm. Keliling A = 2 × (" + pr[0] + " + " + pr[1] + ") = " + KA + " cm, keliling B = 4 × " + s1 + " = " + KB + " cm. Polanya: untuk luas yang sama, persegi selalu punya keliling terkecil.";
        } else if (v === 2) {
          var s2 = ri(r, 3, 12), al, ti;
          if (r() < 0.3) { var fs = []; for (var a2 = 2; a2 <= 2 * s2; a2++) if ((2 * s2 * s2) % a2 === 0 && 2 * s2 * s2 / a2 <= 30) fs.push(a2); if (!fs.length) return null; al = pick(r, fs); ti = 2 * s2 * s2 / al; }
          else { al = ri(r, 4, 24); ti = ri(r, 3, 20); if ((al * ti) % 2) return null; }
          var LS = al * ti / 2, LP = s2 * s2;
          lines = ["Segitiga A memiliki alas " + al + " cm dan tinggi " + ti + " cm.", "Persegi B memiliki sisi " + s2 + " cm."];
          nP = "luas A"; nQ = "luas B"; P = LS; Q = LP;
          expl = "Luas segitiga A = ½ × " + al + " × " + ti + " = " + LS + " cm². Luas persegi B = " + s2 + "² = " + LP + " cm². Jebakan: lupa mengalikan ½ pada luas segitiga.";
        } else {
          var s3 = ri(r, 4, 20), p3 = ri(r, 4, 30), l3;
          if (r() < 0.3) { l3 = 2 * s3 - p3; } else l3 = ri(r, 3, 25);
          if (l3 < 2 || l3 >= p3) return null;
          var K1 = 4 * s3, K2 = 2 * (p3 + l3);
          lines = ["Persegi A memiliki sisi " + s3 + " cm.", "Persegi panjang B berukuran " + p3 + " cm × " + l3 + " cm."];
          nP = "keliling A"; nQ = "keliling B"; P = K1; Q = K2;
          expl = "Keliling persegi A = 4 × " + s3 + " = " + K1 + " cm. Keliling persegi panjang B = 2 × (" + p3 + " + " + l3 + ") = " + K2 + " cm. Jebakan: keliling persegi panjang dihitung p + l saja, tanpa dikali 2.";
        }
        if (r() < 0.5) { var t = P; P = Q; Q = t; t = nP; nP = nQ; nQ = t; }
        return { data: lines.join("\n") + "\nP = " + nP + "\nQ = " + nQ, k: relOf(P - Q), PQ: [P, Q], expl: expl, kode: "v" + v + "_" + lines.join("_").replace(/\D+/g, "_") + "_" + nP.replace(/\W+/g, "") };
      } },
    { id: "pecahan_dekat", level: 2, make: function (r) {
        var v = ri(r, 0, 3), a, b, c, d, expl;
        if (v === 0) { var n = ri(r, 7, 60), m = ri(r, 7, 60); if (n === m) return null; a = n; b = n + 1; c = m; d = m + 1;
          expl = "Keduanya kurang 1 dengan selisih 1/" + b + " dan 1/" + d + ". Selisih yang lebih kecil berarti lebih dekat ke 1, jadi lebih besar."; }
        else if (v === 1) { var n1 = ri(r, 7, 60), m1 = ri(r, 7, 60); if (n1 === m1) return null; a = n1 + 1; b = n1; c = m1 + 1; d = m1;
          expl = "Keduanya lebih dari 1 dengan kelebihan 1/" + b + " dan 1/" + d + ". Kelebihan yang lebih kecil berarti nilainya lebih kecil."; }
        else if (v === 2) { b = ri(r, 11, 40); d = ri(r, 11, 40); a = ri(r, Math.ceil(b / 2), b - 1); c = Math.round(a * d / b) + pick(r, [-1, 1]);
          if (b === d || c <= 0 || c >= d || gcd(a, b) !== 1 || gcd(c, d) !== 1 || a * d === b * c) return null;
          expl = "Kali silang: " + a + " × " + d + " = " + num(a * d) + " dan " + c + " × " + b + " = " + num(c * b) + "."; }
        else { var fr0 = pick(r, FRS), k1 = ri(r, 2, 9), k2 = ri(r, 2, 9); if (k1 === k2) return null; a = fr0[0] * k1; b = fr0[1] * k1; c = fr0[0] * k2; d = fr0[1] * k2;
          expl = "Sederhanakan: " + a + "/" + b + " = " + fr0[0] + "/" + fr0[1] + " dan " + c + "/" + d + " = " + fr0[0] + "/" + fr0[1] + ". Kali silang juga sama: " + a + " × " + d + " = " + c + " × " + b + " = " + num(a * d) + "."; }
        var k = pecahanCmp(a, b, c, d);
        if (v < 2) expl += " Cek kali silang: " + a + " × " + d + " = " + num(a * d) + " dan " + c + " × " + b + " = " + num(c * b) + ".";
        return { data: "P = " + a + "/" + b + "\nQ = " + c + "/" + d, k: k, PF: [[a, b], [c, d]], expl: expl, kode: a + "_" + b + "_" + c + "_" + d };
      } }
  ];
  function makePK2(seed) {
    var r = rng((seed - 1e9) * 130367 + 43), fam = PK2[Math.floor(r() * PK2.length)], s = fam.make(r);
    if (!s) return null;
    var truth;
    if (s.PF) { var A = s.PF[0], Bq = s.PF[1];            // dihitung tepat dengan bilangan bulat, tanpa desimal
      truth = { "2P = Q": 2 * A[0] * Bq[1] === Bq[0] * A[1], "P = 2Q": A[0] * Bq[1] === 2 * Bq[0] * A[1], "P + Q = 0": false, "P² = Q": A[0] * A[0] * Bq[1] === Bq[0] * A[1] * A[1] }; }
    else { var P = s.PQ[0], Q = s.PQ[1]; truth = { "2P = Q": 2 * P === Q, "P = 2Q": P === 2 * Q, "P + Q = 0": P + Q === 0, "P² = Q": P * P === Q }; }
    var fill = FILL.filter(function (f) { return !truth[f]; });
    return { id: "GPK2_" + fam.id + "_" + s.kode, tes: "TIU", sub: "perbandingan_kuantitatif", level: fam.level, gen: true, pola: fam.id,
      stem: s.data + "\n\nHubungan yang tepat antara P dan Q adalah …", opsi: REL.concat([pick(r, fill)]), kunci: s.k, jawab: REL[s.k], cek: { t: fam.id }, bahas: s.expl + " Jadi " + REL[s.k] + "." };
  }
  /* ================= v1.5 (seed ≥ 2e9): perbandingan kuantitatif tiga data =================
     Kisi-kisi 2026 menyebut "dua atau tiga data kuantitatif". Pilihan berupa urutan P, Q, R yang memperhitungkan
     kemungkinan nilainya sama, ditambah "tidak dapat ditentukan" bila nilainya bergantung pada bilangan yang belum pasti. */
  var TDD3 = "Hubungan P, Q, dan R tidak dapat ditentukan";
  function urutan3(v) {                                  // [vP, vQ, vR] → "Q < P = R" (naik, nilai sama ditulis dengan =)
    var N = ["P", "Q", "R"], idx = [0, 1, 2].sort(function (a, b) { return v[a] - v[b] || a - b; }), grup = [];
    idx.forEach(function (i) { var g = grup[grup.length - 1]; if (g && v[g[0]] === v[i]) g.push(i); else grup.push([i]); });
    return grup.map(function (g) { return g.map(function (i) { return N[i]; }).join(" = "); }).join(" < ");
  }
  var SEMUA_URUTAN = (function () {                     // 13 kemungkinan urutan lemah untuk tiga besaran
    var out = {}; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) for (var c = 0; c < 3; c++) out[urutan3([a, b, c])] = 1;
    return Object.keys(out);
  })();
  function jarakUrutan(x, y) {                          // banyak pasangan yang hubungannya berbeda
    var pos = function (s) { var o = {}; s.split(" < ").forEach(function (g, k) { g.split(" = ").forEach(function (n) { o[n] = k; }); }); return o; };
    var a = pos(x), b = pos(y), d = 0;
    [["P", "Q"], ["P", "R"], ["Q", "R"]].forEach(function (p) { if (Math.sign(a[p[0]] - a[p[1]]) !== Math.sign(b[p[0]] - b[p[1]])) d++; });
    return d;
  }
  function bentukNilai(r, v) {                           // tulis nilai bulat v dalam salah satu bentuk hitung
    var cara = shuffle([0, 1, 2, 3, 4], r);
    for (var k = 0; k < cara.length; k++) {
      var c = cara[k], t, b;
      if (c === 0) { var ps = shuffle([10, 20, 25, 30, 40, 50, 60, 75, 80, 120, 125, 150], r); for (t = 0; t < ps.length; t++) { b = v * 100 / ps[t]; if (b === Math.round(b) && b > v / 2 && b <= 600 && b !== v) return { teks: ps[t] + "% dari " + num(b), hitung: ps[t] + "% × " + num(b) + " = " + num(v) }; } }
      if (c === 1) { var fs = shuffle(FRS.filter(function (f) { return f[0] < f[1]; }), r); for (t = 0; t < fs.length; t++) { b = v * fs[t][1] / fs[t][0]; if (b === Math.round(b) && b <= 600) return { teks: fs[t][0] + "/" + fs[t][1] + " × " + num(b), hitung: num(b) + " ÷ " + fs[t][1] + (fs[t][0] > 1 ? " × " + fs[t][0] : "") + " = " + num(v) }; } }
      if (c === 2) { var ds = shuffle([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1.5, 2.5], r); for (t = 0; t < ds.length; t++) { b = Math.round(v / ds[t] * 1000) / 1000; if (b === Math.round(b) && b <= 600 && Math.abs(b * ds[t] - v) < 1e-9) return { teks: dec(ds[t]) + " × " + num(b), hitung: dec(ds[t]) + " × " + num(b) + " = " + num(v) }; } }
      if (c === 3) { var a = ri(r, 4, 15), s = a * a - v; if (s > 0 && s < 150) return { teks: a + "² − " + s, hitung: a * a + " − " + s + " = " + num(v) }; }
      if (c === 4) { var dv = ri(r, 3, 12); if (v * dv <= 999) return { teks: num(v * dv) + " ÷ " + dv, hitung: num(v * dv) + " ÷ " + dv + " = " + num(v) }; }
    }
    return null;
  }
  function nilaiTiga(r) {                                // pola nilai: semua beda tipis, dua sama, atau tiga sama
    var base = ri(r, 12, 90), u = r(), v;
    if (u < 0.15) v = [base, base, base];
    else if (u < 0.55) { var d = pick(r, [-3, -2, -1, 1, 2, 3]), sm = ri(r, 0, 2); v = [base, base, base]; v[(sm + 1) % 3] = base; v[(sm + 2) % 3] = base + d; v[sm] = base; }
    else { var ds2 = shuffle([0, pick(r, [1, 2]), pick(r, [-1, -2]) ], r); v = ds2.map(function (x) { return base + x; }); }
    return v;
  }
  var PK3 = [
    { id: "tiga_nilai", level: 2, make: function (r) {
        var v = nilaiTiga(r), f = v.map(function (x) { return bentukNilai(r, x); });
        if (f.some(function (x) { return !x; })) return null;
        var teks = f.map(function (x) { return x.teks; }); if (teks[0].split(" ")[1] === teks[1].split(" ")[1] && teks[1].split(" ")[1] === teks[2].split(" ")[1]) return null;   // jangan tiga bentuk yang sama persis
        return { lines: ["P = " + teks[0], "Q = " + teks[1], "R = " + teks[2]], v: v, kasus: null,
          expl: "Hitung satu per satu: P = " + f[0].hitung + "; Q = " + f[1].hitung + "; R = " + f[2].hitung + "." };
      } },
    { id: "tiga_bangun", level: 2, make: function (r) {
        var v = nilaiTiga(r), out = [], hit = [];
        for (var k = 0; k < 3; k++) {
          var L = v[k], opsi = [];
          var s = Math.round(Math.sqrt(L)); if (s * s === L) opsi.push(["persegi dengan sisi " + s + " cm", s + "² = " + L]);
          for (var p = 3; p <= 20; p++) if (L % p === 0 && L / p !== p && L / p >= 2 && L / p < p) opsi.push(["persegi panjang " + p + " cm × " + L / p + " cm", p + " × " + L / p + " = " + L]);
          for (var a = 3; a <= 24; a++) if ((2 * L) % a === 0 && 2 * L / a >= 3 && 2 * L / a <= 24) opsi.push(["segitiga dengan alas " + a + " cm dan tinggi " + 2 * L / a + " cm", "½ × " + a + " × " + 2 * L / a + " = " + L]);
          if (!opsi.length) return null;
          var o = pick(r, opsi); out.push(o[0]); hit.push(o[1]);
        }
        if (out[0].split(" ")[0] === out[1].split(" ")[0] && out[1].split(" ")[0] === out[2].split(" ")[0]) return null;
        return { lines: ["P = luas " + out[0], "Q = luas " + out[1], "R = luas " + out[2]], v: v, kasus: null,
          expl: "Luas P = " + hit[0] + " cm²; luas Q = " + hit[1] + " cm²; luas R = " + hit[2] + " cm²." };
      } },
    { id: "tiga_x", level: 3, make: function (r) {
        var lo = ri(r, -1, 4), hi = lo + pick(r, [3, 3, 4]), xs = []; for (var x = lo + 1; x < hi; x++) xs.push(x);
        var lin = function () { var a = pick(r, [1, 2, 3]), b = ri(r, -4, 8); return { t: (a === 1 ? "" : a) + "x" + (b > 0 ? " + " + b : b < 0 ? " − " + (-b) : ""), f: function (x) { return a * x + b; } }; };
        var kons = function () { var c = ri(r, 2, 14); return { t: String(c), f: function () { return c; } }; };
        var kuad = function () { return { t: "x²", f: function (x) { return x * x; } }; };
        var E = shuffle([lin(), lin(), pick(r, [kons(), kuad(), lin()])], r);
        if (E[0].t === E[1].t || E[0].t === E[2].t || E[1].t === E[2].t) return null;
        var kasus = xs.map(function (x) { return { x: x, v: E.map(function (e) { return e.f(x); }) }; }), urut = kasus.map(function (k) { return urutan3(k.v); });
        var beda = urut.filter(function (u, i) { return urut.indexOf(u) === i; });
        if (beda.length > 3 || (PK3_SEIMBANG && beda.length > 1 && r() < 0.45)) return null;   // v1.6: jaga agar "tidak dapat ditentukan" tidak terlalu sering jadi kunci
        var fmtx = function (x) { return x < 0 ? "−" + (-x) : String(x); };
        return { lines: ["x adalah bilangan bulat dengan " + fmtx(lo) + " < x < " + fmtx(hi) + ".", "P = " + E[0].t, "Q = " + E[1].t, "R = " + E[2].t], v: beda.length === 1 ? kasus[0].v : null, kasus: kasus, mungkin: beda,
          expl: "Nilai x yang mungkin: " + xs.map(fmtx).join(", ") + ". " + kasus.map(function (k) { return "Untuk x = " + fmtx(k.x) + ": P = " + num(k.v[0]) + ", Q = " + num(k.v[1]) + ", R = " + num(k.v[2]) + " → " + urutan3(k.v); }).join("; ") + "." };
      } }
  ];
  // Ruang seed 2e9 (v1.5) tetap seperti semula agar riwayat lama terbaca; ruang 3e9 (v1.6) memakai pengecoh seimbang.
  var PK3_SEIMBANG = false;
  function makePK3(seed) {
    var baru = seed >= 3e9; PK3_SEIMBANG = baru;
    try { return buatPK3(seed, baru); } finally { PK3_SEIMBANG = false; }
  }
  function buatPK3(seed, baru) {
    var r = baru ? rng((seed - 3e9) * 130379 + 61) : rng((seed - 2e9) * 130369 + 47), fam = PK3[Math.floor(r() * PK3.length)], s = fam.make(r);
    if (!s) return null;
    var key = s.v ? urutan3(s.v) : TDD3, pilihan;
    if (s.v && !baru) {                                   // v1.5: pengecoh = urutan yang paling dekat dengan kunci (kunci jadi "paling tengah")
      var dekat = shuffle(SEMUA_URUTAN.filter(function (u) { return u !== key; }), r).sort(function (a, b) { return jarakUrutan(a, key) - jarakUrutan(b, key); });
      pilihan = [key].concat(dekat.slice(0, 3));
    } else if (s.v) {                                     // v1.6: kunci tidak boleh selalu jadi urutan "paling tengah"; peringkatnya diacak
      var lain = SEMUA_URUTAN.filter(function (u) { return u !== key; }), target = Math.floor(r() * 4), best = null, gapB = 99;
      for (var t = 0; t < 400 && gapB > 0; t++) {
        var tiga = shuffle(lain.slice(), r).slice(0, 3), semua = tiga.concat([key]);
        if (!tiga.some(function (u) { return jarakUrutan(u, key) === 1; })) continue;      // minimal satu pengecoh yang hanya beda satu hubungan
        var sc = semua.map(function (x) { return semua.reduce(function (z, y) { return z + jarakUrutan(x, y); }, 0); });
        var rank = sc.filter(function (v) { return v < sc[3]; }).length, seri = sc.slice(0, 3).filter(function (v) { return v === sc[3]; }).length, gap = Math.abs(rank - target) + (seri ? 0.5 : 0);
        if (gap < gapB) { gapB = gap; best = tiga; }
      }
      if (!best) return null;
      pilihan = [key].concat(best);
    } else {
      var lain = shuffle(SEMUA_URUTAN.filter(function (u) { return s.mungkin.indexOf(u) < 0; }), r);
      pilihan = s.mungkin.concat(lain).slice(0, 4);
      if (pilihan.length < 4) return null;
    }
    shuffle(pilihan, r); var opsi = pilihan.concat([TDD3]), kunci = opsi.indexOf(key);
    var bahas = s.expl + " " + (s.v ? "Urutan dari yang terkecil: " + key + "." + (key.indexOf("=") >= 0 ? " Jebakan: ada nilai yang sama besar, jadi jangan dipaksa memakai tanda <." : "") + (fam.id === "tiga_x" ? " Untuk semua nilai x yang mungkin urutannya sama, jadi hubungannya bisa ditentukan." : "")
      : "Urutannya berubah bergantung pada nilai x (" + s.mungkin.join(" atau ") + "), jadi hubungannya tidak dapat ditentukan. Jebakan: memilih urutan yang benar hanya untuk satu nilai x.");
    return { id: (baru ? "GPK4_" : "GPK3_") + fam.id + "_" + s.lines.join("_").replace(/[^A-Za-z0-9]+/g, "_").slice(0, 200), tes: "TIU", sub: "perbandingan_kuantitatif", level: fam.level, gen: true, pola: fam.id,
      stem: s.lines.join("\n") + "\n\nHubungan yang tepat antara P, Q, dan R adalah …", opsi: opsi, kunci: kunci, jawab: key, cek: { t: fam.id }, bahas: bahas };
  }
  function makePKAll(seed) { return seed >= 2e9 ? makePK3(seed) : pakaiBaru(seed) ? makePK2(seed) : makePK(seed); }

  root.GEN_NUMERIK = {
    berhitung: { make: makeBHAll, v2: 1e9, families: BH.map(function (f) { return f.id; }).concat(BH2.map(function (f) { return f.id; })) },
    perbandingan_kuantitatif: { make: makePKAll, v2: 1e9, v3: 3e9, v3lama: 2e9, families: PK.map(function (f) { return f.id; }).concat(["urutan"]).concat(PK2.map(function (f) { return f.id; })).concat(PK3.map(function (f) { return f.id; })) },
    soal_cerita: { make: makeSC, v2: 1e9, v3: 3e9, v5: 5e9, families: SC.concat(SC2).concat(SC3).concat(SC5).map(function (f) { return f.id; }) }
  };
})(typeof window !== "undefined" ? window : globalThis);
