/* v1.19: pemeriksa soal analogi gambar model ikon. Aturannya disimpulkan ulang dari gambar yang tampil
   (atribut data-k dan data-w pada setiap ikon), dengan daftar aturan yang ditulis terpisah dari generator:
   perpindahan diturunkan dari koordinat (baris, kolom), bukan dari tabel generator, dan warna juga dibaca sebagai lapis
   terpisah yang boleh dipindah dan dibalik sendiri. */
global.window = global;
["gen-figural.js", "gen-figural6.js", "ikon.js", "gen-ikon.js"].forEach(function (f) { require("../js/" + f); });
var F = global.GEN_FIGURAL, I = global.IKON, masalah = [], N = +(process.argv[2] || 3000);
// perpindahan dari koordinat: sel (b,k) gambar baru diisi sel asal f(b,k)
var OPS = {
  identitas: function (b, k) { return [b, k]; },
  putarKanan: function (b, k) { return [1 - k, b]; },      // sel baru (b,k) berasal dari (1-k, b)
  putarKiri: function (b, k) { return [k, 1 - b]; },
  putar180: function (b, k) { return [1 - b, 1 - k]; },
  cerminKK: function (b, k) { return [b, 1 - k]; },
  cerminAB: function (b, k) { return [1 - b, k]; },
  diag1: function (b, k) { return [k, b]; },
  diag2: function (b, k) { return [1 - k, 1 - b]; }
};
function pindah(P, op) { var out = []; for (var b = 0; b < 2; b++) for (var k = 0; k < 2; k++) { var s = OPS[op](b, k); out.push(P[s[0] * 2 + s[1]]); } return out; }
var WR = {
  ikut: function (Q, P) { return Q.map(function (c) { return c.w; }); }, balik: function (Q) { return Q.map(function (c) { return 1 - c.w; }); },
  tetapTempat: function (Q, P) { return P.map(function (c) { return c.w; }); }, tetapTempatBalik: function (Q, P) { return P.map(function (c) { return 1 - c.w; }); },
  semuaHitam: function (Q) { return Q.map(function () { return 1; }); }, semuaPutih: function (Q) { return Q.map(function () { return 0; }); }
};
// geser satu langkah menurut urutan baca (baris: kiri atas, kanan atas, kiri bawah, kanan bawah; kolom: kiri atas, kiri bawah, kanan atas, kanan bawah)
var URUT = { baris: [[0, 0], [0, 1], [1, 0], [1, 1]], kolom: [[0, 0], [1, 0], [0, 1], [1, 1]] };
function geser(P, urut, arah) {   // isi di posisi ke-j urutan pindah ke posisi ke-(j+arah)
  var out = new Array(4);
  urut.forEach(function (bk, j) { var tuj = urut[(j + arah + 4) % 4]; out[tuj[0] * 2 + tuj[1]] = P[bk[0] * 2 + bk[1]]; });
  return out;
}
function kandidatGeser(P) {   // tafsiran gabungan: ikon membawa kelompok dan warnanya, lalu kelompok boleh ditukar, warna boleh dibalik
  var out = [];
  Object.keys(URUT).forEach(function (u) { [1, -1].forEach(function (arah) { var Q = geser(P, URUT[u], arah);
    [false, true].forEach(function (tukar) { [0, 1].forEach(function (inv) { out.push({ nama: "geser-" + u + arah + (tukar ? "+tukar" : "") + "+" + inv, Q: Q, tukar: tukar, inv: inv }); }); }); }); });
  return out;
}
function kandidat(P, kelA) {   // semua tafsiran: perpindahan × tukar kelompok × aturan warna (termasuk warna menurut kelompok)
  var out = [];
  kandidatGeser(P).forEach(function (h) { out.push({ nama: h.nama, pola: h.Q.map(function (c) { return (h.tukar ? kelA.filter(function (x) { return x !== c.k; })[0] : c.k) + ":" + (c.w ^ h.inv); }).join("|") }); });
  // kelompok digeser menurut urutan baca, warna tetap di tempat (boleh dibalik)
  kandidatGeser(P).forEach(function (h) { out.push({ nama: h.nama + "+warnaDiam", pola: h.Q.map(function (c, i) { return (h.tukar ? kelA.filter(function (x) { return x !== c.k; })[0] : c.k) + ":" + (P[i].w ^ h.inv); }).join("|") }); });
  Object.keys(OPS).forEach(function (op) {
    var Q = pindah(P, op);
    [false, true].forEach(function (tukar) {
      var ks = Q.map(function (c) { return tukar ? kelA.filter(function (x) { return x !== c.k; })[0] : c.k; });
      var ws = Object.keys(WR).map(function (n) { return [n, WR[n](Q, P)]; });
      // warna sebagai lapis terpisah: pola warna gambar asal dipindah dengan perpindahan apa pun, lalu boleh dibalik
      Object.keys(OPS).forEach(function (op2) { var W2 = pindah(P, op2); [0, 1].forEach(function (inv) { ws.push(["lapis:" + op2 + ":" + inv, W2.map(function (c) { return c.w ^ inv; })]); }); });
      kelA.forEach(function (kh) { ws.push(["hitam:" + kh, ks.map(function (k) { return k === kh ? 1 : 0; })]); });
      ws.forEach(function (w) { out.push({ nama: op + (tukar ? "+tukar" : "") + "+" + w[0], pola: ks.map(function (k, i) { return k + ":" + w[1][i]; }).join("|") }); });
    });
  });
  return out;
}
function baca(svg) {   // urutan ikon di SVG: baris demi baris
  var re = /<g class="ik" data-k="([a-z]+)" data-n="([a-z]+)" data-w="([01])"/g, m, out = [];
  while ((m = re.exec(svg))) out.push({ k: m[1], n: m[2], w: +m[3] });
  return out;
}
function pola(P) { return P.map(function (c) { return c.k + ":" + c.w; }).join("|"); }
var n = 0, posisi = [0, 0, 0, 0, 0], level = {}, jenis = {}, terpanjangKunci = 0;
for (var s = 1; s <= N; s++) {
  var it = F.analogi_gambar.make(7e9 + s); if (!it) continue; n++;
  level[it.level] = (level[it.level] || 0) + 1; jenis[it.pola] = 1; posisi[it.kunci]++;
  var g = baca(it.svg), o = it.opsiSvg.map(baca), id = it.id;
  if (g.length !== 12 || o.some(function (x) { return x.length !== 4; })) { masalah.push(id + ": jumlah ikon salah"); continue; }
  var A = g.slice(0, 4), B = g.slice(4, 8), C = g.slice(8, 12), kel = {};
  g.concat.apply(g, o).forEach(function (c) { kel[c.k] = 1; }); var kelA = Object.keys(kel);
  if (kelA.length !== 2) masalah.push(id + ": kelompok bukan dua: " + kelA);
  // ikon harus berasal dari kelompok yang ditulis
  g.concat.apply(g, o).forEach(function (c) { if (!I.K[c.k].ikon[c.n]) masalah.push(id + ": ikon " + c.n + " bukan " + c.k); });
  [A, B, C].concat(o).forEach(function (bx) { if (new Set(bx.map(function (c) { return c.n; })).size !== 4) masalah.push(id + ": ikon berulang dalam satu kotak"); });
  var nC = C.map(function (c) { return c.n; }), nA = A.map(function (c) { return c.n; });
  if (B.some(function (c) { return nA.indexOf(c.n) >= 0; })) masalah.push(id + ": gambar pertama dan kedua berbagi ikon");
  if (A.concat(B).concat.apply([], o).some(function (c) { return nC.indexOf(c.n) >= 0; })) masalah.push(id + ": ikon gambar ketiga dipakai lagi");
  var cocok = kandidat(A, kelA).filter(function (h, i, arr) { return h.pola === pola(B); }).map(function (h) { return h.nama; });
  if (!cocok.length) { masalah.push(id + ": tidak ada aturan yang cocok dengan gambar pertama → kedua"); continue; }
  var hasil = {}; kandidat(C, kelA).forEach(function (h) { if (cocok.indexOf(h.nama) >= 0) hasil[h.pola] = 1; });
  var hs = Object.keys(hasil);
  if (hs.length !== 1) masalah.push(id + ": aturan yang cocok memberi " + hs.length + " jawaban berbeda");
  var op = o.map(pola), cocokOpsi = op.map(function (p, i) { return hasil[p] ? i : -1; }).filter(function (i) { return i >= 0; });
  if (cocokOpsi.length !== 1 || cocokOpsi[0] !== it.kunci) masalah.push(id + ": pilihan yang cocok " + cocokOpsi + ", kunci " + it.kunci);
  if (new Set(op).size !== 5) masalah.push(id + ": ada pilihan kembar");
  o.forEach(function (bx) { bx.forEach(function (c, i) { if (c.n === A[i].n || c.n === B[i].n) masalah.push(id + ": ikon pilihan sama dengan gambar pertama/kedua di posisi yang sama"); }); });
  ["w", "k"].forEach(function (t) {
    var kem = function (X, Y) { return X.every(function (c, i) { return t === "w" ? c.k === Y[i].k && c.w !== Y[i].w : c.w === Y[i].w && c.k !== Y[i].k; }); };
    var pas = []; for (var a1 = 0; a1 < 5; a1++) for (var a2 = a1 + 1; a2 < 5; a2++) if (kem(o[a1], o[a2])) pas.push([a1, a2]);
    if (pas.length === 1 && pas[0].indexOf(it.kunci) >= 0) masalah.push(id + ": satu-satunya pasangan kembar (" + t + ") memuat kunci");
  });
  it.salah.forEach(function (t, i) { if ((i === it.kunci) !== (t === null) || (t !== null && t.length < 30)) masalah.push(id + ": alasan pilihan " + i); });
  if (!/^Kelompokkan dulu/.test(it.bahas)) masalah.push(id + ": pembahasan");
  var setara = (it.bahas.match(/juga bisa dibaca sebagai posisi (.*?); hasilnya/) || [, ""])[1].split(" atau ").filter(Boolean);
  it.salah.forEach(function (t) { if (t) setara.forEach(function (a) { if (t.indexOf("bukan " + a) >= 0 || t.indexOf("bukan " + a.replace("diputar ", "") + ".") >= 0) masalah.push(id + ": alasan menyalahkan tafsiran yang setara (" + a + ")"); }); });
  var T = it.cek.T, Q = pindah(C, T.m === "tetap" ? "identitas" : T.m), kunciDariT = Q.map(function (c, i) {
    var k = T.k ? kelA.filter(function (x) { return x !== c.k; })[0] : c.k, w = T.w === "ikut" ? c.w : T.w === "balik" ? 1 - c.w : C[i].w;
    return k + ":" + w; }).join("|");
  if (kunciDariT !== op[it.kunci]) masalah.push(id + ": aturan di pembahasan tidak menghasilkan kunci");
}
var nk = posisi.reduce(function (a, b) { return a + b; }, 0);
posisi.forEach(function (x, i) { if (Math.abs(x / nk - 0.2) > 0.05) masalah.push("posisi kunci " + "ABCDE"[i] + " " + (100 * x / nk).toFixed(0) + "%"); });
[1, 2, 3].forEach(function (l) { if (!level[l] || level[l] < n * 0.15) masalah.push("level " + l + " terlalu sedikit: " + (level[l] || 0)); });
console.log(n + " soal model ikon diperiksa | level " + JSON.stringify(level) + " | jenis aturan " + Object.keys(jenis).length + " | posisi kunci " + posisi.join("/"));
if (masalah.length) { console.log(masalah.slice(0, 30).join("\n")); console.log(masalah.length + " masalah"); process.exit(1); } else console.log("LULUS");
