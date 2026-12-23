/* Latih SKD 2026 — logika aplikasi.
   Tanpa server: semua progres tersimpan di browser pengguna (localStorage). */
(function () {
"use strict";
var K = window.KETENTUAN, A = window.ACUAN, M = window.MATERI || {}, B = window.SKD_BANK, G = window.GEN_DERET;
var KEY = "latihskd26.v1", DAY = 864e5, LET = "ABCDE", VERSI = "v1.20";
var view = document.getElementById("view"), runbar = document.getElementById("runbar");

/* ---------- utilitas ---------- */
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function fmt(n, d) { return Number(n).toLocaleString("id-ID", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function now() { return Date.now(); }
function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60; return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (r < 10 ? "0" : "") + r; }
function tgl(ts) { return new Date(ts).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }); }
function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
function shuffle(a, r) { r = r || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function chip(t, c) { return '<span class="chip ' + (c || "") + '">' + esc(t) + "</span>"; }

/* ---------- penyimpanan ---------- */
function blank() { return { v: 1, profil: null, hist: {}, stat: {}, review: {}, gen: {}, sesi: [], seeds: {}, run: null, kilat: [], lapor: [], lvl: {} }; }
var storageOK = true;
var S = (function () {
  try { var t = localStorage.getItem(KEY); if (t) { var o = JSON.parse(t); if (o && o.v === 1) return Object.assign(blank(), o); } }
  catch (e) { storageOK = false; }
  return blank();
})();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; } }

/* ---------- sub-materi dan soal ---------- */
var SUBS = {}, ORDER = [];
["TWK", "TIU", "TKP"].forEach(function (t) { K.subMateri[t].forEach(function (s) { SUBS[s.id] = Object.assign({ tes: t }, s); ORDER.push(s.id); }); });
var N = window.GEN_NUMERIK || {}, V = window.GEN_VERBAL || {}, FG = window.GEN_FIGURAL || {};
var GEN = { deret_angka: G, berhitung: N.berhitung, perbandingan_kuantitatif: N.perbandingan_kuantitatif, soal_cerita: N.soal_cerita, silogisme: V.silogisme, analitis: V.analitis, serial: FG.serial, analogi_gambar: FG.analogi_gambar, penalaran_matriks: FG.penalaran_matriks };  // sub-materi yang soalnya dibuat generator
Object.keys(GEN).forEach(function (k) { if (!GEN[k]) delete GEN[k]; });
var BASE = { to1: 1e6, to2: 2e6, to3: 3e6, demo: 4e6, kilat: 5e6, kilat_hitung: 6e6, diag: 7e6, to4: 8e6, to5: 9e6, to6: 1e7 };  // rentang seed terpisah: tidak ada soal yang tumpang tindih
var LEVEL = ["", "Dasar", "Menengah", "Sulit"];

function genItem(sub, seed) { var it = GEN[sub] && GEN[sub].make(seed); if (!it) return null; it.seed = seed; return it; }
function getItem(id) { var it = B.get(id); if (it) return it; var g = S.gen[id]; return g ? genItem(g[0], g[1]) : null; }
function bankCount(sub, pool) { return B.items.filter(function (it) { return it.sub === sub && (!pool || it.pool === pool); }).length; }

var V2_TO = { deret_angka: 1, serial: 1, analogi_gambar: 1, soal_cerita: 1, berhitung: 1, perbandingan_kuantitatif: 1, analitis: 1 };   // sub yang ikut selang-seling v2 di paket 4–6 (sejak v1.4)
var SLOT2026 = { perbandingan_kuantitatif: { ruang: "v3", pola: [/^tiga_/] },   // v1.5: format kisi-kisi 2026 di setiap paket
  deret_angka: { ruang: "v3", pola: [/^tabel_/] },                               // v1.11: satu soal deret angka bentuk tabel per paket (bukan label Format 2026)
  soal_cerita: [{ ruang: "v3", pola: [/^(jabat_tangan|kombinasi_tim|kombinasi_wajib|permutasi_jabatan|susunan_huruf|melingkar|berdampingan|peluang_satu|peluang_dua|dadu_jumlah)$/] },   // v1.13: satu soal kombinatorika/peluang per paket
    { ruang: "v5", pola: [/^(diskon_layanan|bagi_persen)$/, /^(kecepatan_rata|kerja_berhenti|rata_kelompok)$/] }],                                                   // v1.14: dua soal cerita dua langkah
  analitis: [{ ruang: "v3", pola: [/^jujur_q/] },                                  // v1.13: satu teka-teki jujur–bohong per paket
    { ruang: "v5", pola: [/^dua_dimensi_q0$/, /^dua_dimensi_q1$/] }] };            // v1.14: dua soal analitis dua dimensi
// v1.14: soal TIU level 1 disisakan paling banyak 4 per paket, digilir di sub-materi yang memang punya soal mudah;
// sisanya diganti soal level 2 dari sub-materi dan ruang seed yang sama, di nomor yang sama.
// v1.14: kalau hanya sedikit soal jenis lama yang tersisa, dahulukan jenis ini supaya tidak hilang dari tryout
var SIMPAN_LAMA = { analitis: /^melingkar_/ };
var MUDAH_MAKS = 4, MUDAH_GILIR = ["deret_angka", "berhitung", "silogisme", "serial", "analogi_gambar"];
// v1.6: soal gambar di semua paket diganti versi berpengecoh seimbang (ruang seed v4), dengan campuran jenis yang tetap
var FIG4 = { serial: [/^serial_[rj]\d/, /^serial_posisi/, /^serial_/], analogi_gambar: [/^analogi_[rj]\d/, /^analogi_posisi/, /^analogi_/], penalaran_matriks: [/^matriks_[rj]_/, /^matriks_kosong/, /^matriks_operasi/] };
var SIL4 = { silogisme: /^prop_/ };   // v1.12: silogisme jika–maka diganti versi berkalimat sebab-akibat yang wajar; bentuk logika dan nomor soal tetap
var TOGEN = null, PAKET_TO = ["to1", "to2", "to3", "to4", "to5", "to6"], TO_BARU = { to4: 1, to5: 1, to6: 1 };
function toGen() {                                    // soal generator untuk paket tryout, dihitung sekali dan selalu sama
  if (TOGEN) return TOGEN;
  TOGEN = { reserved: {} };
  ["to1", "to2", "to3", "demo", "to4", "to5", "to6"].forEach(function (p) {      // urutan ini tetap: paket lama tidak berubah saat paket baru ditambahkan
    TOGEN[p] = {};
    Object.keys(GEN).forEach(function (sub) {
      var need = p === "demo" ? (sub === "deret_angka" ? 10 : 0) : (K.komposisiTO[sub] || 0), out = [], s = BASE[p];
      var v2 = TO_BARU[p] && V2_TO[sub] && GEN[sub].v2, s2 = v2 ? v2 + BASE[p] : 0;   // paket 4–6: separuh soal dari tipe tambahan v1.2/v1.4
      while (out.length < need && s < BASE[p] + 200000) {
        var pakaiV2 = v2 && out.length % 2 === 1, it = pakaiV2 ? genItem(sub, ++s2) : genItem(sub, ++s);
        if (it && !TOGEN.reserved[it.id]) { TOGEN.reserved[it.id] = 1; out.push(it); }
      }
      if (p !== "demo" && FIG4[sub] && GEN[sub].v4) {   // v1.6: seluruh soal gambar paket ini dari versi berpengecoh seimbang
        var t4 = GEN[sub].v4 + BASE[p], ganti = [];
        FIG4[sub].slice(0, need).forEach(function (re) {
          for (var g4 = 0; g4 < 5000; g4++) { var it4 = genItem(sub, ++t4); if (it4 && re.test(it4.pola) && !TOGEN.reserved[it4.id]) { TOGEN.reserved[it4.id] = 1; ganti.push(it4); break; } }
        });
        if (ganti.length === need) out = ganti;
      }
      if (p !== "demo" && SIL4[sub] && GEN[sub].v4) {
        var t5 = GEN[sub].v4 + BASE[p];
        out = out.map(function (it) {
          if (!SIL4[sub].test(it.pola)) return it;
          for (var g5 = 0; g5 < 5000; g5++) { var it5 = genItem(sub, ++t5); if (it5 && it5.pola === it.pola && !TOGEN.reserved[it5.id]) { TOGEN.reserved[it5.id] = 1; return it5; } }
          return it;
        });
      }
      if (p !== "demo" && SLOT2026[sub]) {               // v1.5: format 2026 menggantikan soal terakhir sub-materi ini; nomor soal lain tetap
        var baru = [];
        [].concat(SLOT2026[sub]).forEach(function (sl) {   // v1.14: boleh beberapa ruang seed per sub-materi
          var t = GEN[sub][sl.ruang] + BASE[p];
          sl.pola.forEach(function (re) {
            for (var g = 0; g < 5000; g++) { var it2 = genItem(sub, ++t); if (it2 && re.test(it2.pola) && !TOGEN.reserved[it2.id]) { TOGEN.reserved[it2.id] = 1; baru.push(it2); break; } }
          });
        });
        var sisa = need - baru.length, utama = SIMPAN_LAMA[sub] ? out.filter(function (it) { return SIMPAN_LAMA[sub].test(it.pola); }).slice(0, sisa) : [];
        out = utama.concat(out.filter(function (it) { return utama.indexOf(it) < 0; })).slice(0, sisa).concat(baru);
      }
      TOGEN[p][sub] = out;
    });
  });
  PAKET_TO.forEach(function (p, pi) { kurangiMudah(p, pi); });   // v1.14: setelah semua paket tersusun, supaya pengambilan soal paket lain tidak bergeser
  PAKET_TO.forEach(function (p) { gambarV6(p); });                // v1.17: soal gambar diganti versi berlevel; diletakkan setelah kurangiMudah supaya soal lain tidak berubah
  PAKET_TO.forEach(function (p) { if (TO_BARU[p]) ikonTO(p); });  // v1.19: paket 4–6 memuat satu soal analogi gambar model ikon
  TOGEN.mirip = {};                                   // v1.15.1: sidik isi soal tryout, supaya latihan tidak memakai soal yang isinya sama walau nomor seed-nya beda
  ["to1", "to2", "to3", "demo", "to4", "to5", "to6"].forEach(function (p) { Object.keys(TOGEN[p]).forEach(function (sub) { TOGEN[p][sub].forEach(function (it) { sidikSoal(it).forEach(function (k) { TOGEN.mirip[k] = 1; }); }); }); });
  return TOGEN;
}
var SUB_ANGKA = { deret_angka: 1, berhitung: 1, perbandingan_kuantitatif: 1, soal_cerita: 1 };
function sidikSoal(it) {                              // dua sidik: isi dengan nama orang/kota disamarkan, dan (soal hitungan) pola + semua angka + kunci
  var rapi = function (t) { return String(t == null ? "" : t).replace(/\b[A-Z][a-z]+\b/g, "X").toLowerCase().replace(/\s+/g, " ").trim(); };
  var k = [it.sub + "|" + it.pola + "|" + [it.stem, it.deret, it.tanya, it.svg].map(rapi).join("|") + "|" + it.opsi.map(rapi).sort().join("¦")];
  var angka = [it.stem, it.deret, it.tanya, it.tabel ? JSON.stringify(it.tabel) : ""].join(" ").match(/\d+(?:[.,]\d+)?/g);
  if (SUB_ANGKA[it.sub] && angka) k.push(it.sub + "#" + it.pola + "#" + angka.join(",") + "#" + rapi(it.opsi[it.kunci]));
  return k;
}
// v1.17: tiga soal gambar per sub-materi per paket dari ruang seed v6: dua Menengah dan satu Sulit, dengan jenis yang berbeda
var FIG6 = {
  serial: [function (it) { return it.level === 2 && /p|q/.test(it.pola.split("_")[1]) && it.pola.split("_")[1].length >= 4; }, function (it) { return it.level === 2; }, function (it) { return it.level === 3; }],
  analogi_gambar: [function (it) { return it.level === 2; }, function (it) { return it.level === 2; }, function (it) { return it.level === 3 && /rot|cermin/.test(it.pola); }],
  // matriks Menengah: kotak kosong bukan di kanan bawah (format 2026: kotak kosong berpindah)
  penalaran_matriks: [function (it) { return it.level === 2 && /^matriks6_/.test(it.pola) && it.cek.M[2][2] !== null; }, function (it) { return it.level === 3 && /^matriks6_/.test(it.pola); }, function (it) { return /^matriks_operasi/.test(it.pola); }]
};
function gambarV6(p) {
  Object.keys(FIG6).forEach(function (sub) {
    if (!GEN[sub] || !GEN[sub].v6 || !TOGEN[p][sub]) return;
    var t = GEN[sub].v6 + BASE[p], pola = {}, baru = [];
    FIG6[sub].slice(0, TOGEN[p][sub].length).forEach(function (cocok) {
      for (var g = 0; g < 5000; g++) {
        var it = genItem(sub, ++t);
        if (it && cocok(it) && !pola[it.pola] && !TOGEN.reserved[it.id]) { TOGEN.reserved[it.id] = 1; pola[it.pola] = 1; baru.push(it); break; }
      }
    });
    if (baru.length === TOGEN[p][sub].length) TOGEN[p][sub] = baru;
  });
}
// v1.19: soal analogi gambar kedua (Menengah) di paket 4–6 diganti soal model ikon tingkat Menengah, di nomor yang sama
function ikonTO(p) {
  var sub = "analogi_gambar", L = TOGEN[p][sub];
  if (!GEN[sub] || !GEN[sub].v7 || !L || L.length < 2) return;
  var t = GEN[sub].v7 + BASE[p];
  for (var g = 0; g < 20000; g++) {
    if (GEN[sub].levelV7 && GEN[sub].levelV7(t + 1) !== 2) { t++; continue; }
    var it = genItem(sub, ++t);
    if (it && it.level === 2 && !TOGEN.reserved[it.id]) { TOGEN.reserved[it.id] = 1; L[1] = it; return; }
  }
}
function bukanTO(it) { var T = toGen(); return !T.reserved[it.id] && !sidikSoal(it).some(function (k) { return T.mirip[k]; }); }
function kurangiMudah(p, pi) {
  var tiu = Object.keys(GEN).filter(function (sub) { return SUBS[sub] && SUBS[sub].tes === "TIU"; }), simpan = {}, n = 0;
  function mudahDi(sub) { return (TOGEN[p][sub] || []).filter(function (it) { return it.level === 1 && !simpan[it.id]; }); }
  for (var k = 0; k < MUDAH_GILIR.length && n < MUDAH_MAKS; k++) { var m = mudahDi(MUDAH_GILIR[(pi + k) % MUDAH_GILIR.length]); if (m.length) { simpan[m[0].id] = 1; n++; } }
  MUDAH_GILIR.concat(tiu).forEach(function (sub) { mudahDi(sub).forEach(function (it) { if (n < MUDAH_MAKS) { simpan[it.id] = 1; n++; } }); });
  tiu.forEach(function (sub) {
    TOGEN[p][sub] = TOGEN[p][sub].map(function (it) {
      if (it.level !== 1 || simpan[it.id]) return it;
      var ruang = Math.floor(it.seed / 1e9) * 1e9, t = ruang + BASE[p] + 500000;
      var fig = FIG4[sub] ? FIG4[sub].filter(function (re) { return re.test(it.pola); })[0] : null, awalan = it.pola.split("_")[0];
      for (var g = 0; g < 20000; g++) {
        var c = genItem(sub, ++t);
        if (!c || c.level !== 2 || TOGEN.reserved[c.id]) continue;
        if (fig && !fig.test(c.pola)) continue;                                   // soal gambar: jenis slot sama (format 2026 tetap)
        if (sub === "silogisme" && c.pola.split("_")[0] !== awalan) continue;     // kategorial tetap kategorial, jika–maka tetap jika–maka
        if (sub === "deret_angka" && /^tabel_/.test(c.pola) !== /^tabel_/.test(it.pola)) continue;   // tabel diganti tabel, lainnya bukan tabel: soal tabel tetap satu per paket
        TOGEN.reserved[c.id] = 1; return c;
      }
      return it;
    });
  });
}
function paket(p) {
  var T = toGen(), blok = { TWK: [], TIU: [], TKP: [] }, kurang = {}, ada = { TWK: 0, TIU: 0, TKP: 0 };
  ORDER.forEach(function (sub) {
    var need = K.komposisiTO[sub] || 0, got = GEN[sub] ? T[p][sub].slice(0, need)
      : B.items.filter(function (it) { return it.sub === sub && it.pool === p; }).slice(0, need);
    ada[SUBS[sub].tes] += got.length; if (got.length < need) kurang[sub] = need - got.length;
    blok[SUBS[sub].tes] = blok[SUBS[sub].tes].concat(got);
  });
  var items = [];
  ["TWK", "TIU", "TKP"].forEach(function (t, k) { items = items.concat(shuffle(blok[t], rng(BASE[p] + k + 1))); });
  return { items: items, kurang: kurang, ada: ada, siap: Object.keys(kurang).length === 0 };
}

/* ---------- target tiga lapis ---------- */
var SARAN = { "pk-puskurjar": 445, "perencana-kemdikbud": 418, generik: 401 };
function acuanF(id) { return A.formasi.filter(function (f) { return f.id === id; })[0]; }
function pgOf(j) { return K.pg[j] && !K.pg[j].khusus ? K.pg[j] : K.pg.umum; }
function pgSum() { var g = K.pg.umum.perTes; return g.TWK + g.TIU + g.TKP; }
var TKP_TARGET_MAKS = 200;                            // v1.7: nilai TKP pemenang 2024 rata-rata sekitar 190; di atas 200 (4,4 per soal) hampir mustahil dan membuat semua aspek TKP jadi prioritas
function split(total) {                               // membagi total ke tiap tes mengikuti proporsi nilai tengah pemenang 2024 (85/125/190)
  var f = total / 400, twk = clamp(Math.round(85 * f / 5) * 5, 65, 150), tiu = clamp(Math.round(125 * f / 5) * 5, 80, 175), tkp = total - twk - tiu, c, d;
  if (tkp > TKP_TARGET_MAKS) {                          // kelebihan dipindah ke TWK dan TIU (perbandingan 85:125), kelipatan 5
    var W = Math.min(325, Math.ceil((total - TKP_TARGET_MAKS) / 5) * 5);
    twk = clamp(Math.round(W * 85 / 210 / 5) * 5, 65, 150); tiu = W - twk;
    if (tiu > 175) { twk = Math.min(150, twk + tiu - 175); tiu = 175; }
    tkp = total - twk - tiu;
  }
  if (tkp > 225) { c = Math.ceil((tkp - 225) / 5) * 5; d = Math.min(c, 175 - tiu); tiu += d; twk = Math.min(150, twk + c - d); tkp = total - twk - tiu; }
  if (tkp < 166) { c = Math.ceil((166 - tkp) / 5) * 5; d = Math.min(c, tiu - 80); tiu -= d; twk = Math.max(65, twk - (c - d)); tkp = total - twk - tiu; }   // v1.7: TKP dihitung ulang agar total tetap sama
  return { TWK: twk, TIU: tiu, TKP: tkp, total: twk + tiu + tkp };
}
function target() {
  var p = S.profil; if (!p) return split(SARAN.generik);
  if (p.mode === "pg") { var g = pgOf(p.jenis); return g.perTes ? { TWK: g.perTes.TWK, TIU: g.perTes.TIU, TKP: g.perTes.TKP, total: pgSum(), pg: true } : { TWK: null, TIU: g.tiuMin, TKP: null, total: g.total, pg: true }; }
  var t = split(p.mode === "custom" ? clamp(Math.round(+p.custom) || TARGET_AWAL, 311, 550) : (SARAN[p.formasi] || SARAN.generik));
  var gg = pgOf(p.jenis); if (gg.tiuMin && t.TIU < gg.tiuMin) { var d = gg.tiuMin - t.TIU; t.TIU += d; t.TKP -= d; }   // v1.7: total tetap sama dengan yang diisi
  return t;
}
function alasanSaran(f) {
  if (f === "pk-puskurjar") {
    var all = [], win = []; acuanF(f).rincian.forEach(function (r) { r.peserta.forEach(function (x) { all.push(x.skd); if (x.lulus) win.push(x.skd); }); });
    return "445 lebih tinggi dari SKD " + all.filter(function (x) { return x < 445; }).length + " dari " + all.length + " peserta SKB di 4 formasi pembanding 2024 (unit yang sama). SKD para pemenangnya " + Math.min.apply(null, win) + "–" + Math.max.apply(null, win) + ".";
  }
  if (f === "perencana-kemdikbud") { var r = acuanF(f).ringkas; return "418 setara ambang masuk SKB tertinggi (" + r.masukSKB.max + ") di formasi Perencana 2024 yang pesertanya penuh, dan masuk rentang SKD pemenang di unit pusat (401–436)."; }
  return "Dengan " + SARAN.generik + ", kamu lolos ke SKB di sekitar 75% formasi pembanding 2024: ambang masuk SKB di 3 dari 4 formasi itu ≤ " + fmt(A.generik.masukSKB.p75) + ".";
}
function lulusPG(sk, jenis) {
  var j = jenis || "umum", g = K.pg[j];
  if (g && g.khusus) return { ok: null, t: "Ambang batas khusus" };
  g = pgOf(j);
  if (g.perTes) { var gagal = ["TWK", "TIU", "TKP"].filter(function (t) { return sk[t] < g.perTes[t]; }); return { ok: !gagal.length, t: gagal.length ? "Belum lolos: " + gagal.join(", ") : "Lolos ambang batas" }; }
  var ok = sk.total >= g.total && sk.TIU >= g.tiuMin; return { ok: ok, t: ok ? "Lolos ambang batas" : "Belum lolos ambang batas" };
}

/* ---------- pencatatan jawaban dan antrean ulasan ---------- */
function record(it, p, ms) {
  var tkp = it.tes === "TKP", skor = p == null ? 0 : tkp ? it.skor[p] : (p === it.kunci ? 5 : 0), ok = tkp ? skor >= 4 : skor === 5;
  var h = S.hist[it.id] || (S.hist[it.id] = { n: 0, b: 0, sub: it.sub }); h.n++; if (ok) h.b++; h.last = now(); h.ok = ok;
  if (it.seed) S.gen[it.id] = [it.sub, it.seed];
  var st = S.stat[it.sub] || (S.stat[it.sub] = { n: 0, b: 0, ms: 0, rec: [] });
  if (h.n === 1) {                                         // v1.7: akurasi sub-materi hanya dari soal yang baru pertama kali dikerjakan
    h.p1 = p == null ? -1 : p; h.v1 = VERSI;               // v1.20: pilihan pertama dicatat untuk "Unduh data jawaban" (menilai pengecoh)
    st.n++; if (ok) st.b++; st.ms += Math.min(ms || 0, 600000); st.rec.push(tkp ? skor / 5 : (ok ? 1 : 0)); if (st.rec.length > 20) st.rec.shift();
  }
  return { ok: ok, skor: skor };
}
/* Salah → muncul lagi besok. Benar saat diulas → 3 hari, lalu 7 hari, lalu keluar dari antrean. */
function schedule(it, ok, how) {
  var r = S.review[it.id];
  if (!ok) { S.review[it.id] = { due: now() + DAY, step: 0, sub: it.sub }; return; }
  if (r && how === "ulas") { if (r.step >= 2) delete S.review[it.id]; else { r.step++; r.due = now() + [1, 3, 7][r.step] * DAY; } }
}
function dueList(sub) { var t = now(); return Object.keys(S.review).filter(function (id) { var r = S.review[id]; return r.due <= t && (!sub || r.sub === sub); }).sort(function (a, b) { return S.review[a].due - S.review[b].due; }); }
function trimSesi() {                                  // buang sesi latihan paling lama; riwayat tryout dan diagnostik selalu disimpan
  var lat = S.sesi.filter(function (x) { return !x.det; }); if (lat.length <= 300) return;
  var buang = {}; lat.slice(0, lat.length - 300).forEach(function (x) { buang[x.id] = 1; }); S.sesi = S.sesi.filter(function (x) { return !buang[x.id]; });
}

/* ---------- dialog dan notifikasi (alert/confirm tidak dipakai) ---------- */
var modal = document.getElementById("modal"), modalActs = [];
function dialog(title, body, acts) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = body;
  modalActs = acts && acts.length ? acts : [{ label: "Tutup" }];
  document.getElementById("modal-act").innerHTML = modalActs.map(function (a, i) { return '<button class="btn ' + (a.cls || "alt") + '" data-act="modal" data-k="' + i + '">' + esc(a.label) + "</button>"; }).join("");
  modal.hidden = false; var b = modal.querySelector(".modal-act .btn:last-child"); if (b) b.focus();
}
function closeModal() { modal.hidden = true; }
function toast(msg) { var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
function copyText(text) {
  function manual() { dialog("Salin manual", '<p>Tekan lama atau pilih semua teks di bawah, lalu salin.</p><textarea readonly>' + esc(text) + "</textarea>"); }
  try { navigator.clipboard.writeText(text).then(function () { toast("Tersalin ke papan klip"); }, manual); } catch (e) { manual(); }
}
function unduh(nama, isi, tipe) {
  try { var u = URL.createObjectURL(new Blob([isi], { type: tipe })), a = document.createElement("a"); a.href = u; a.download = nama; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1500); } catch (e) { }
  toast("Kalau file tidak terunduh, pakai tombol Salin");
}

/* ---------- tampilan soal ---------- */
function tabelHTML(T) { return '<table class="tabel-angka" aria-label="Tabel angka, x adalah angka yang dicari">' + T.map(function (r) { return "<tr>" + r.map(function (v) { return v === "x" ? '<td class="x">x</td>' : "<td>" + esc(String(v)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>"; }
function tabelTeks(T) { return T.map(function (r) { return r.join("  "); }).join(" / "); }
function stemHTML(it) { return '<div class="stem">' + esc(it.stem) + "</div>" + (it.deret ? '<div class="deret">' + esc(it.deret) + "</div>" : "") + (it.tabel ? tabelHTML(it.tabel) : "") + (it.svg ? '<div class="figbox">' + it.svg + "</div>" : ""); }   // svg dibuat generator aplikasi sendiri, bukan masukan pengguna
function optsHTML(it, o) {   // o: { pilih, reveal, act }
  var fig = !!it.opsiSvg;
  return '<ul class="opts' + (fig ? " figs" : "") + (it.ikon ? " ikon" : "") + '">' + it.opsi.map(function (t, i) {
    var cls = "opt" + (o.pilih === i ? " sel" : ""), pts = "", why = "";
    if (o.reveal) {
      if (it.tes === "TKP") { pts = '<span class="pts" title="skor pilihan ini">' + it.skor[i] + "</span>"; if (it.skor[i] === 5) cls += " right"; else if (o.pilih === i && it.skor[i] <= 3) cls += " wrong"; }
      else if (i === it.kunci) cls += " right"; else if (o.pilih === i) cls += " wrong";
      if (it.salah && it.salah[i]) why = '<span class="why">' + esc(it.salah[i]) + "</span>";
    }
    var live = o.act && !o.reveal;
    if (fig) return '<li><button class="' + cls + ' fig"' + (live ? ' data-act="' + o.act + '" data-i="' + i + '"' : " disabled") + ' aria-pressed="' + (o.pilih === i) + '"><span class="bub" aria-hidden="true">' + LET[i] + "</span>" + it.opsiSvg[i] + '<span class="sr">Pilihan ' + LET[i] + ": " + esc(t) + "</span>" + (o.reveal && !it.ikon ? '<span class="why">' + esc(t) + "</span>" : "") + "</button></li>";   // v1.19: deskripsi model ikon terlalu panjang; alasannya ada di bawah
    return '<li><button class="' + cls + '"' + (live ? ' data-act="' + o.act + '" data-i="' + i + '"' : " disabled") + ' aria-pressed="' + (o.pilih === i) + '"><span class="bub" aria-hidden="true">' + LET[i] + '</span><span><span class="sr">Pilihan ' + LET[i] + ": </span>" + esc(t) + why + "</span>" + pts + "</button></li>";
  }).join("") + "</ul>" + (fig && o.reveal && it.salah ? figWhy(it) : "");
}
function figWhy(it) {   // v1.16: alasan pengecoh gambar terlalu panjang untuk kotak kecil, jadi ditulis di bawah susunan pilihan
  var L = it.opsi.map(function (t, i) { return it.salah[i] ? "<li><b>" + LET[i] + ".</b> " + esc(it.salah[i]) + "</li>" : ""; }).join("");
  return L ? '<ul class="figwhy" aria-label="Kenapa pilihan ini salah">' + L + "</ul>" : "";
}
function fbHTML(it, p) {
  var h;
  if (it.tes === "TKP") { var sk = p == null ? 0 : it.skor[p]; h = '<div class="fb ' + (sk >= 4 ? "ok" : "no") + '"><h3>' + (p == null ? "Tidak dijawab (skor 0)" : "Skor pilihanmu: " + sk + " dari 5") + "</h3>"; }
  else { var ok = p === it.kunci; h = '<div class="fb ' + (ok ? "ok" : "no") + '"><h3>' + (ok ? "Benar" : (p == null ? "Tidak dijawab" : "Belum tepat") + " — jawabannya " + LET[it.kunci]) + "</h3>"; }
  return h + "<p>" + esc(it.bahas) + "</p>" + fbAksi(it) + "</div>";
}
var FORMAT2026 = { urutan: 1, tiga_nilai: 1, tiga_bangun: 1, tiga_x: 1 };       // perbandingan kuantitatif tiga data (kisi-kisi 2026: "dua atau tiga data")
function chipBaru(it) { return SUBS[it.sub] && SUBS[it.sub].baru ? chip("Tipe baru 2026", "new") + " " : FORMAT2026[it.pola] ? chip("Format 2026", "new") + " " : ""; }
function chipSub(s) { return s.baru ? chip("baru 2026", "new") + " " : s.format ? chip("format 2026", "new") + " " : ""; }
function fbAksi(it) {                                   // tombol di bawah pembahasan: baca materi (jendela) dan laporkan soal
  var sudah = (S.lapor || []).some(function (x) { return x.id === it.id; });
  return '<div class="fb-act noprint">' + (M[it.sub] ? '<button class="btn ghost sm" data-act="m-pop" data-sub="' + it.sub + '">Baca materi ' + esc(SUBS[it.sub].nama.toLowerCase()) + "</button>" : "") +
    '<button class="btn ghost sm" data-act="lapor" data-id="' + esc(it.id) + '"' + (sudah ? " disabled" : "") + ">" + (sudah ? "Sudah dilaporkan" : "Laporkan soal") + "</button></div>";
}
var ALASAN_LAPOR = ["Kunci jawaban salah", "Ada lebih dari satu jawaban benar", "Pembahasan tidak jelas", "Salah ketik atau gambar rusak", "Lainnya"];
function laporDialog(id) {
  var it = getItem(id); if (!it) return;
  dialog("Laporkan soal", '<p class="small muted">Soal ' + esc(id) + " · " + esc(SUBS[it.sub].nama) + '</p><p class="small">' + esc(it.stem.slice(0, 140)) + (it.stem.length > 140 ? "…" : "") + "</p>" +
    '<fieldset class="lapor"><legend class="f">Masalahnya</legend>' + ALASAN_LAPOR.map(function (a, i) { return '<label><input type="radio" name="lapor-a" value="' + i + '"' + (i ? "" : " checked") + "> " + esc(a) + "</label>"; }).join("") + "</fieldset>" +
    '<label class="f" for="lapor-c">Catatan (opsional)</label><textarea id="lapor-c" maxlength="500" placeholder="Misalnya: menurut saya jawabannya C karena …"></textarea>' +
    '<p class="small muted">Laporan disimpan di perangkat ini. Kumpulkan dan kirim lewat menu Laporan → Salin laporan soal.</p>',
    [{ label: "Batal" }, { label: "Simpan laporan", cls: "red", fn: function () {
      var r = document.querySelector('input[name="lapor-a"]:checked'), c = document.getElementById("lapor-c");
      S.lapor = S.lapor || []; S.lapor.push({ id: id, sub: it.sub, alasan: ALASAN_LAPOR[r ? +r.value : 4], catatan: (c ? c.value : "").trim().slice(0, 500), ts: now() });
      save(); toast("Laporan disimpan. Terima kasih."); document.querySelectorAll('[data-act="lapor"][data-id="' + id.replace(/"/g, "") + '"]').forEach(function (b) { b.disabled = true; b.textContent = "Sudah dilaporkan"; });
    } }]);
}
function laporTeks() {
  var L = ["LAPORAN SOAL — Latihan SKD 2026 (" + VERSI + ")", "Jumlah: " + S.lapor.length, ""];
  S.lapor.forEach(function (x, i) { var it = getItem(x.id); L.push((i + 1) + ". " + x.id + " · " + (SUBS[x.sub] ? SUBS[x.sub].nama : x.sub) + " · " + tgl(x.ts), "   Masalah: " + x.alasan + (x.catatan ? " — " + x.catatan : ""), "   Soal: " + (it ? (it.stem.replace(/\s+/g, " ") + (it.deret ? " " + it.deret : "") + (it.tabel ? " Tabel: " + tabelTeks(it.tabel) : "")).slice(0, 200) : "(tidak ditemukan)"), "   Kunci di aplikasi: " + (it ? (it.tes === "TKP" ? "skor 5 = " + LET[it.skor.indexOf(5)] : LET[it.kunci]) : "-"), ""); });
  return L.join("\n");
}

/* ---------- skala nilai (gambar utama beranda) ---------- */
/* v1.7: seperti SKD sungguhan, setiap paket tryout hanya dinilai sekali. Pengerjaan berikutnya (dari versi lama) tidak dihitung. */
function resmiTO(list) {
  var seen = {}; return (list || S.sesi).filter(function (s) { return s.mode === "to"; }).slice().sort(function (a, b) { return a.selesai - b.selesai; })
    .filter(function (s) { if (seen[s.paket]) return false; seen[s.paket] = 1; return true; });
}
function ulanganTO(s, list) { return s.mode === "to" && resmiTO(list).indexOf(s) < 0; }
function resmiPaket(p) { return resmiTO().filter(function (s) { return s.paket === p; })[0] || null; }
function lastTO() { var r = resmiTO(); return r.length ? r[r.length - 1] : null; }
function soalSalah(s) {                                   // TWK/TIU: salah atau kosong; TKP: skor di bawah 4 atau kosong
  return s.det.map(function (d) { return { d: d, it: getItem(d.id) }; }).filter(function (x) { return x.it && (x.d.p == null || (x.it.tes === "TKP" ? x.d.s < 4 : x.d.s < 5)); }).map(function (x) { return x.it; });
}
function drawScale() {
  var svg = document.getElementById("scale"); if (!svg) return;
  var W = svg.clientWidth || 640, lo = 200, hi = 550, L = 16, R = 16, g = A.generik.masukSKB, t = target(), last = lastTO(), pg = pgSum();
  function X(v) { return L + (clamp(v, lo, hi) - lo) / (hi - lo) * (W - L - R); }
  function lab(x, y, s, fill, w) { var an = x < 90 ? "start" : x > W - 90 ? "end" : "middle"; return '<text x="' + x + '" y="' + y + '" text-anchor="' + an + '" fill="' + fill + '" font-size="13" font-weight="' + (w || 500) + '">' + esc(s) + "</text>"; }
  var h = '<rect x="' + X(g.p25) + '" y="50" width="' + (X(g.p90) - X(g.p25)) + '" height="36" rx="4" fill="var(--shade)" stroke="var(--mute)" stroke-dasharray="4 3"/>';
  h += '<line x1="' + X(g.p50) + '" x2="' + X(g.p50) + '" y1="50" y2="86" stroke="var(--mute)"/>';
  h += lab((X(g.p25) + X(g.p90)) / 2, 18, "Zona masuk SKB 2024: " + fmt(g.p25) + "–" + fmt(Math.round(g.p90)), "var(--mute)");
  h += '<line x1="' + X(lo) + '" x2="' + X(hi) + '" y1="68" y2="68" stroke="var(--ink)" stroke-width="2"/>';
  for (var v = lo; v <= hi; v += 50) { h += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="63" y2="73" stroke="var(--ink)"/>'; if (W >= 520 || v % 100 === 0 || v === hi) h += lab(X(v), 104, String(v), "var(--mute)"); }
  h += '<line x1="' + X(pg) + '" x2="' + X(pg) + '" y1="44" y2="92" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 3"/>' + lab(X(pg), 126, "Jumlah ambang batas " + pg, "var(--ink)", 600);
  if (t) { var x = X(t.total); h += '<path d="M' + x + ' 57 L' + (x + 11) + ' 68 L' + x + ' 79 L' + (x - 11) + ' 68Z" fill="var(--ljk)"/>' + lab(x, 40, "Target " + t.total, "var(--ljk)", 700); }
  if (last) { var y = X(last.skor.total); h += '<circle cx="' + y + '" cy="68" r="7" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>' + lab(y, 146, "Tryout terakhir " + last.skor.total, "var(--ink)", 600); }
  svg.innerHTML = h;
}
var scaleRO = new ResizeObserver(function () { drawScale(); });

/* ---------- BERANDA ---------- */
function pgTotal(j) { var g = K.pg[j] || K.pg.umum; return g.perTes ? g.perTes.TWK + g.perTes.TIU + g.perTes.TKP : g.total || 250; }
function pgTeks(j) {                                     // v1.7: ambang batas ditampilkan sejak awal
  var g = K.pg[j] || K.pg.umum;
  if (g.khusus) return g.khusus;
  if (g.perTes) return "TWK " + g.perTes.TWK + " · TIU " + g.perTes.TIU + " · TKP " + g.perTes.TKP + ". Ketiganya wajib tercapai. Kurang satu saja berarti gugur, berapa pun totalnya.";
  return "Total minimal " + g.total + " dan TIU minimal " + g.tiuMin + ". Keduanya wajib tercapai.";
}
var TARGET_AWAL = 400, KET_TARGET = "Kalau kamu tahu rata-rata nilai SKD peserta yang lolos ke SKB di formasi tujuanmu pada CPNS sebelumnya, isi angka itu. Biasanya angkanya ada di pengumuman hasil SKD instansi tersebut. Kalau belum tahu, biarkan 400: nilai ini sudah di atas nilai minimal masuk SKB di lebih dari separuh formasi Kemendikbudristek pada CPNS 2024.";
function profilForm() {                                  // v1.7: formasi acuan dan jenis target dihapus; cukup satu angka target
  var p = S.profil || { nama: "", jenis: "umum", tunanetra: false }, awal = S.profil ? target().total : TARGET_AWAL;
  return '<form class="card" id="fprofil"><h2>' + (S.profil ? "Ubah profil dan target" : "Atur targetmu dulu") + '</h2><p class="muted">Dipakai untuk menghitung target per tes, menyusun rencana belajar, dan menilai hasil tryout. Bisa diubah kapan saja.</p>' +
    '<div class="g2"><div><label class="f" for="p-nama">Nama panggilan (untuk laporan, boleh kosong)</label><input type="text" id="p-nama" maxlength="40" value="' + esc(p.nama) + '"></div>' +
    '<div><label class="f" for="p-jenis">Jenis kebutuhan</label><select id="p-jenis">' + Object.keys(K.pg).map(function (k) { return '<option value="' + k + '"' + (p.jenis === k ? " selected" : "") + ">" + esc(K.pg[k].label) + "</option>"; }).join("") + "</select></div>" +
    '<div><label class="f" for="p-custom">Target total SKD (311–550)</label><input type="number" id="p-custom" min="311" max="550" step="1" inputmode="numeric" value="' + awal + '" aria-describedby="p-custom-ket"><div class="small muted" id="p-custom-ket">' + esc(KET_TARGET) + "</div></div>" +
    '<div id="p-tn-wrap"' + (p.jenis === "disabilitas" ? "" : " hidden") + '><label class="check"><input type="checkbox" id="p-tn"' + (p.tunanetra ? " checked" : "") + "><span>Pelamar disabilitas sensorik netra (waktu tryout " + K.skd.menitTunanetra + ' menit)</span></label><div class="small muted">Sesuai KepmenPANRB 674/2026. Catatan: soal gambar di aplikasi ini belum bisa dibaca pembaca layar.</div></div></div>' +
    '<p class="note" id="p-pg" style="margin-top:14px"><b>Ambang batas (passing grade) SKD 2026, ' + esc((K.pg[p.jenis] || K.pg.umum).label) + ":</b> " + esc(pgTeks(p.jenis)) + "</p>" +
    '<div class="btns" style="margin-top:16px"><button class="btn red" type="submit">Simpan target</button>' + (S.profil ? '<button class="btn ghost" type="button" data-act="go" data-h="beranda">Batal</button>' : "") + "</div></form>";
}
var editProfil = false;
function hariKeSKD() { var d = K.skd.mulai.split("-"), a = new Date(+d[0], +d[1] - 1, +d[2]), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / DAY); }
function saranJarakTO() {             // jarak antarpaket disesuaikan dengan sisa hari dan paket yang belum dikerjakan
  var sudah = {}; S.sesi.forEach(function (x) { if (x.mode === "to") sudah[x.paket] = 1; });
  var sisa = PAKET_TO.filter(function (p) { return !sudah[p]; }).length, hari = hariKeSKD();
  var ulang = "";                                         // v1.7: paket tidak bisa diulang lagi, jadi peringatan mengulang tidak perlu
  if (!sisa) return "Semua paket sudah dikerjakan. Pakai sisa waktu untuk mengulang soal yang salah dan latihan di sub-materi prioritas.";
  if (hari <= 2) return "Jelang hari tes, utamakan istirahat dan ulasan soal yang salah.";
  var jarak = Math.floor((hari - 2) / sisa);
  if (jarak < 2) return "Sisa " + sisa + " paket dan " + hari + " hari menuju SKD. Waktunya tidak cukup untuk semua paket dengan jeda yang wajar; pilih beberapa paket dan pakai hari di antaranya untuk membahas kesalahan.";
  return "Sisa " + sisa + " paket dan " + hari + " hari menuju SKD: kerjakan satu paket kira-kira tiap " + jarak + " hari, pakai hari di antaranya untuk membahas kesalahan, dan sisakan dua hari terakhir untuk istirahat.";
}
/* ---------- v1.11.1: tahapan persiapan di beranda ---------- */
function jadwalTO() {                     // paket berikutnya dan kapan dikerjakan, mengikuti jarak di saranJarakTO
  var r = resmiTO(), sudah = {}; r.forEach(function (x) { sudah[x.paket] = 1; });
  var sisa = PAKET_TO.filter(function (p) { return !sudah[p]; }), hari = hariKeSKD(), diag = S.sesi.some(function (x) { return x.mode === "diag"; });
  var o = { n: r.length, total: PAKET_TO.length, paket: sisa[0] || null, due: false, kapan: null, istirahat: hari <= 2 };
  if (!sisa.length || o.istirahat) return o;
  if (!r.length) { o.due = diag; return o; }                       // tryout pertama: setelah diagnostik
  var jarak = Math.max(2, Math.floor((hari - 2) / sisa.length)), k = new Date(r[r.length - 1].selesai + jarak * DAY); k.setHours(0, 0, 0, 0);
  o.kapan = +k; o.due = now() >= o.kapan; o.jarak = jarak;
  return o;
}
function namaPaket(p) { return "Tryout " + (PAKET_TO.indexOf(p) + 1); }
function tglPendek(ts) { return new Date(ts).toLocaleDateString("id-ID", { day: "numeric", month: "short" }); }
function tahapanHTML() {
  var hari = hariKeSKD(); if (hari < 0) return "";
  var dg = S.sesi.filter(function (x) { return x.mode === "diag"; }).pop(), J = jadwalTO(), due = dueList().length;
  var minggu = sesiLat().filter(function (x) { return x.mode === "baru" && x.selesai > now() - 7 * DAY; }).length;
  var pr = prioritas().slice(0, 2).map(function (w) { return SUBS[w.sub].nama; });
  var kini = !dg ? 0 : J.due ? 2 : due ? 3 : 1;
  var T = [
    { judul: "Petakan kemampuan", done: !!dg,
      st: dg ? "Diagnostik selesai " + tglPendek(dg.selesai) + ". Hasilnya dipakai untuk menentukan prioritas." : "Diagnostik singkat: 32 soal, 29 menit, untuk tahu sub-materi mana yang didahulukan.",
      btn: ["Mulai diagnostik", "go", "tryout"] },
    { judul: "Latihan prioritas", done: false,
      st: (pr.length ? "Fokus: " + pr.join(" dan ") + ". " : "") + (minggu ? minggu + " sesi latihan dalam 7 hari terakhir." : "Belum ada sesi latihan minggu ini."),
      btn: ["Latihan sekarang", "go", "latihan"] },
    { judul: "Tryout berkala", done: J.n >= J.total, pips: true,
      st: J.n >= J.total ? "Keenam paket sudah dikerjakan. Pakai sisa waktu untuk ulasan dan latihan prioritas."
        : J.istirahat ? "Dua hari terakhir: tidak perlu tryout baru, cukup istirahat dan ulasan ringan."
        : J.due ? namaPaket(J.paket) + " sudah waktunya dikerjakan" + (J.jarak ? " (jadwalmu satu paket tiap " + J.jarak + " hari)." : ", setelah diagnostik selesai.")
        : J.kapan ? namaPaket(J.paket) + " dijadwalkan sekitar " + tglPendek(J.kapan) + ". Sampai saat itu, latihan dan ulas kesalahan."
        : namaPaket(J.paket) + " dikerjakan setelah diagnostik.",
      btn: ["Mulai " + (J.paket ? namaPaket(J.paket) : "tryout"), "go", "tryout"] },
    { judul: "Ulas kesalahan", done: false,
      st: due ? due + " soal yang dulu salah sudah jatuh tempo. Soal muncul lagi 1, 3, lalu 7 hari setelah salah." : "Tidak ada yang jatuh tempo. Soal yang salah akan muncul lagi 1, 3, lalu 7 hari kemudian.",
      btn: ["Ulas " + due + " soal", "ulas", ""] }
  ];
  var h = '<div class="sec tahap"><div class="tahap-head"><h2>Tahapan persiapan</h2><span class="chip new">Sekarang: tahap ' + (kini + 1) + " dari 4</span></div>" +
    '<div class="card"><ol class="stepper">' + T.map(function (t, i) {
      var kls = (t.done ? "done" : "") + (i === kini ? " now" : ""), pip = "";
      if (t.pips) pip = '<div class="pips" aria-label="' + J.n + " dari " + J.total + ' tryout selesai">' + PAKET_TO.map(function (p, k) { return '<i class="' + (k < J.n ? "on" : p === J.paket && J.due ? "next" : "") + '">' + (k + 1) + "</i>"; }).join("") + "</div>";
      return '<li class="' + kls.trim() + '"><span class="bul" aria-hidden="true">' + (t.done ? "✓" : i + 1) + '</span><div class="isi"><div class="lbl">Tahap ' + (i + 1) + (i === kini ? " · sekarang" : t.done ? " · selesai" : "") + "</div><h3>" + esc(t.judul) + "</h3>" + pip +
        '<p class="st">' + esc(t.st) + "</p>" + (i === kini ? '<button class="btn red sm" data-act="' + t.btn[1] + '" data-h="' + t.btn[2] + '">' + esc(t.btn[0]) + "</button>" : "") + "</div></li>";
    }).join("") + "</ol>" +
    '<p class="tahap-kaki">Ulangi tahap 2 sampai 4 sampai hari H. Dua hari terakhir sebelum SKD dipakai untuk istirahat dan ulasan ringan, bukan materi baru.</p>';
  if (J.n >= 2) h += '<div class="tahap-luar"><b>Cek dari luar aplikasi.</b> Nilai tryout di sini belum dikalibrasi dengan SKD sungguhan. Kerjakan minimal satu tryout dari sumber lain sebagai pembanding, misalnya simulasi CAT BKN atau tryout gratis bimbel. Kalau nilaimu di sana jauh lebih rendah, angka yang lebih rendah itulah yang dipakai sebagai patokan. Untuk TWK, baca juga naskah UUD 1945 hasil amendemen dan sejarah perumusan Pancasila, karena bank soal di sini terbatas.</div>';
  return h + "</div></div>";
}
function vBeranda() {
  if (!S.profil || editProfil) return '<h1>Latihan SKD CPNS 2026</h1><p class="muted" style="max-width:62ch">Latihan per sub-materi, tryout, dan laporan progres sesuai kisi-kisi KepmenPANRB 674/2026. Gratis, tanpa akun.</p>' + profilForm();
  var t = target(), p = S.profil, due = dueList().length, last = lastTO();
  var hari = hariKeSKD();
  var tl = function (x) { return x == null ? "—" : x; };
  var h = '<div class="qhead" style="margin-bottom:4px"><span>' + (p.nama ? "Halo, " + esc(p.nama) + " · " : "") + (hari > 0 ? "SKD mulai " + hari + " hari lagi (jadwal 2–21 Feb 2027)" : "Jadwal SKD: 2–21 Feb 2027") + "</span>" + chip("Bank soal lengkap · " + VERSI, "new") + "</div>";
  h += "<h1>Targetmu: " + t.total + ' <span class="muted" style="font-size:.5em;font-weight:600">dari 550</span></h1>';
  h += '<p class="note red"><b>Wajib lolos ambang batas (passing grade) ' + esc((K.pg[p.jenis] || K.pg.umum).label) + ":</b> " + esc(pgTeks(p.jenis)) + " Targetmu di atas ambang batas karena yang ikut SKB hanya peserta dengan nilai SKD tertinggi (3 × jumlah kursi).</p>";
  var cu = Math.round(+p.custom);
  if (p.mode !== "custom" && cu >= 311 && cu <= 550 && cu !== t.total)          // v1.6: sebelumnya angka sendiri tersimpan tetapi diabaikan bila jenis target tidak diubah
    h += '<p class="note">Kamu pernah mengisi target sendiri <b>' + cu + "</b>, tetapi yang dipakai " + t.total + " karena jenis target masih “" + (p.mode === "pg" ? "Ambang batas saja" : "Saran dari data CPNS 2024") + '”. <button class="btn ghost" data-act="pakai-custom">Pakai ' + cu + "</button></p>";
  h += '<div class="card"><div class="scale"><svg id="scale" role="img" aria-label="Skala nilai SKD dengan ambang batas, zona masuk SKB 2024, target, dan skor tryout terakhir"></svg></div>' +
    '<div class="legend"><span><i style="background:var(--ljk)"></i>Target</span><span><i style="background:var(--shade);border:1px dashed var(--mute)"></i>Zona ambang masuk SKB 2024 (garis tengah = median)</span><span><i style="background:var(--ink)"></i>Tryout terakhir</span></div>' +
    '<div class="g3" style="margin-top:16px">' + ["TWK", "TIU", "TKP"].map(function (k) { var g = pgOf(p.jenis).perTes; return '<div><div class="muted small">' + k + " · maks " + K.skd.maks[k] + '</div><div class="big">' + tl(t[k]) + '</div><div class="small muted">ambang ' + (g ? g[k] : (k === "TIU" ? "≥" + pgOf(p.jenis).tiuMin : "total " + pgOf(p.jenis).total)) + (last ? " · terakhir " + last.skor[k] : "") + "</div></div>"; }).join("") + "</div>" +
    '<p class="note" style="margin-top:14px">' + (p.mode === "saran" ? esc(alasanSaran(p.formasi)) : p.mode === "pg" ? "Target = ambang batas. Lolos ambang batas belum berarti masuk SKB: yang ikut SKB hanya 3 × jumlah kursi dengan SKD tertinggi." : "Target dibagi ke tiap tes mengikuti pola nilai pemenang CPNS 2024. Target TKP paling tinggi " + TKP_TARGET_MAKS + " (rata-rata 4,4 per soal); kelebihannya dipindah ke TWK dan TIU.") +
    ' <button class="btn ghost" data-act="edit-profil">Ubah target</button></p></div>';

  var next = [];
  if (S.run) next.push(['<b>Lanjutkan tryout</b> yang sedang berjalan', "go", "tryout"]);
  var jt = jadwalTO();                                        // v1.11.1: tryout berkala ikut diingatkan di beranda
  if (!S.run && jt.due && jt.paket) next.push(["Kerjakan <b>" + namaPaket(jt.paket) + "</b>: " + (jt.jarak ? "sudah " + Math.floor((now() - lastTO().selesai) / DAY) + " hari sejak tryout terakhir, jadwalmu tiap " + jt.jarak + " hari" : "tryout pertama, setelah diagnostik"), "go", "tryout"]);
  if (due) next.push(["<b>Ulas " + due + " soal</b> yang dulu salah dan sudah jatuh tempo", "ulas", ""]);
  var weak = prioritas().slice(0, 2);
  weak.forEach(function (w) { next.push(["Latihan <b>" + esc(SUBS[w.sub].nama) + "</b>: " + w.alasan, "latih", w.sub]); });
  if (!S.sesi.some(function (x) { return x.mode === "diag"; })) next.unshift(["Kerjakan <b>diagnostik singkat</b> untuk memetakan sub-materi yang perlu didahulukan", "go", "tryout"]);
  if (!S.hist || !Object.keys(S.hist).length) { next.push(["Baca ringkasan <b>penalaran induktif</b>, materi baru SKD 2026", "materi", "penalaran_induktif"]); next.push(["Coba <b>latihan kilat</b>: 10 soal deret atau hitung cepat, 50 detik per soal", "go", "kilat"]); }
  h += tahapanHTML();
  h += '<div class="sec"><h2>Langkah berikutnya</h2><ul class="subs">' + next.map(function (n) { return '<li><span>' + n[0] + '</span><span class="act"><button class="btn alt" data-act="' + n[1] + '" data-h="' + n[2] + '" data-sub="' + n[2] + '">Buka</button></span></li>'; }).join("") + "</ul></div>";

  h += '<div class="sec g2 top-al"><div class="card"><h3>Isi bank soal versi ini</h3>' + bankRingkas() + '</div><div class="card"><h3>Data pembanding CPNS 2024</h3>' + acuanHTML(p.formasi) + "</div></div>";
  return h;
}
function bankRingkas() {
  var tulis = B.items.length, gen = ORDER.filter(function (s) { return GEN[s]; }).length,
    tulisTO = B.items.filter(function (it) { return /^to\d$/.test(it.pool); }).length;
  return "<p>Semua " + ORDER.length + " sub-materi sudah punya soal latihan dan ringkasan materi.</p><ul><li>" + tulis + " soal tulisan tangan untuk TWK, TKP, dan penalaran induktif (termasuk " + tulisTO + " soal tryout yang tidak muncul di latihan).</li><li>" + gen + " sub-materi TIU dibuat otomatis dan tidak habis; setiap jawabannya dicek program terpisah.</li></ul>" +
    '<p class="muted small">' + PAKET_TO.length + ' paket tryout siap dikerjakan, masing-masing 110 soal. Semua paket memuat format kisi-kisi 2026 (matriks operasi antar-kolom, kotak kosong berpindah, perbandingan kuantitatif tiga data).</p>';
}
function bankRingkasLama() {
  var ada = ORDER.filter(function (s) { return GEN[s] || bankCount(s, "latihan"); });
  return "<p>" + ada.length + " dari " + ORDER.length + " sub-materi sudah punya soal latihan:</p><ul>" + ada.map(function (s) { return "<li>" + esc(SUBS[s].nama) + " — " + (GEN[s] ? "dibuat otomatis, tidak habis" : bankCount(s, "latihan") + " soal") + "</li>"; }).join("") +
    '</ul><p class="muted small">Soal yang dibuat otomatis dihitung dan diperiksa ulang oleh program terpisah. Sub-materi lain dan paket tryout lengkap ditambahkan bertahap; setiap soal dicek dulu sebelum masuk.</p>';
}
function acuanHTML(fid) {
  var f = acuanF(fid);
  if (!f) { var g = A.generik; return '<p class="small">' + esc(g.dasar) + '</p><dl class="kv small"><dt>Ambang masuk SKB (median)</dt><dd>' + fmt(g.masukSKB.p50) + "</dd><dt>SKD pemenang (median)</dt><dd>" + fmt(g.pemenang.skd.p50) + "</dd><dt>Pemenang yang SKD-nya tertinggi</dt><dd>" + g.pemenangSKDTertinggi.ya + " dari " + g.pemenangSKDTertinggi.dari + " formasi</dd></dl>" + '<p class="muted small">Artinya sekitar separuh pemenang bukan peringkat 1 SKD. SKB berbobot 60% di nilai akhir.</p>'; }
  var h = '<p class="small"><b>' + esc(f.nama) + "</b><br>" + esc(f.dasar) + "</p>";
  if (f.rincian) {
    h += '<table class="small stack"><thead><tr><th>Formasi 2024</th><th class="n">Kursi</th><th class="n">SKD pemenang</th><th class="n">SKD peserta SKB</th></tr></thead><tbody>' + f.rincian.map(function (r) {
      var w = r.peserta.filter(function (x) { return x.lulus; }).map(function (x) { return x.skd; }), all = r.peserta.map(function (x) { return x.skd; });
      return "<tr><td>" + esc(r.formasi) + '</td><td class="n">' + r.kursi + '</td><td class="n">' + w.join(", ") + '</td><td class="n">' + Math.min.apply(null, all) + "–" + Math.max.apply(null, all) + "</td></tr>";
    }).join("") + "</tbody></table>";
  } else if (f.ringkas) {
    var r = f.ringkas; h += '<dl class="kv small"><dt>Ambang masuk SKB (median)</dt><dd>' + fmt(r.masukSKB.p50) + " (rentang " + r.masukSKB.min + "–" + r.masukSKB.max + ")</dd><dt>SKD pemenang (median)</dt><dd>" + fmt(r.pemenang.skd.p50) + "</dd><dt>SKB pemenang (median)</dt><dd>" + fmt(r.pemenang.skb.p50) + "</dd></dl>";
    if (f.catatan) h += '<p class="muted small">' + esc(f.catatan) + "</p>";
  }
  return h;
}

/* ---------- prioritas belajar (dipakai beranda dan laporan) ---------- */
function needOf(tes) { var t = target(); if (tes === "TKP") return (t.TKP || K.pg.umum.perTes.TKP) / 225; return (t[tes] || K.pg.umum.perTes[tes]) / K.skd.maks[tes]; }
function statusSub(sub) {
  var st = S.stat[sub], tes = SUBS[sub].tes, need = needOf(tes);
  if (!st || st.n < 10) return { k: "", t: st ? "Data belum cukup (" + st.n + " jawaban)" : "Belum dicoba", gap: null };
  var a = avg(st.rec), gap = need - a;
  return { k: gap <= 0 ? "ok" : gap <= .1 ? "" : "warn", t: gap <= 0 ? "Sesuai target" : gap <= .1 ? "Mendekati target" : "Prioritas", gap: gap, a: a };
}
function bawahPG(tes, ses) {                              // apakah tes ini di bawah ambang batas pada tryout ses
  if (!ses) return false; var g = pgOf(ses.jenis);
  if (g.perTes) return ses.skor[tes] < g.perTes[tes];
  return tes === "TIU" && !!g.tiuMin && ses.skor.TIU < g.tiuMin;
}
function capaianTeks(sub) {                               // v1.7: capaian ditulis bersama jumlah datanya, bukan persen tunggal
  var st = S.stat[sub], a = avg(st.rec), n = st.rec.length, need = needOf(SUBS[sub].tes);
  if (SUBS[sub].tes === "TKP") return "rata-rata " + (a * 5).toFixed(1).replace(".", ",") + " per soal dari " + n + " jawaban terakhir, butuh sekitar " + (need * 5).toFixed(1).replace(".", ",");
  return "benar " + Math.round(a * 100) + "% dari " + n + " jawaban terakhir, butuh sekitar " + Math.round(need * 100) + "%";
}
function urutanBelajar() {                                // v1.7: tes di bawah ambang batas didahulukan, lalu selisih poin terhadap target
  var last = lastTO(), out = [];
  ORDER.forEach(function (s) {
    if (!(GEN[s] || bankCount(s, "latihan"))) return;
    var st = statusSub(s), tes = SUBS[s].tes, b = bawahPG(tes, last), k = K.komposisiTO[s] || 0, r = S.stat[s] ? S.stat[s].rec : [];
    if (st.gap != null) { if (st.gap > 0) out.push({ sub: s, poin: st.gap * k * 5, bawah: b, st: st }); }
    else if (r.length >= 3) {                              // data 3–9 jawaban: perkiraan sementara, bobotnya dikecilkan sesuai jumlah data
      var a = avg(r), g = needOf(tes) - a;
      out.push(g > 0 ? { sub: s, poin: g * k * 5 * r.length / 10, bawah: b, st: { gap: g, a: a, sementara: true } } : { sub: s, poin: -1, bawah: b, st: st });
    } else out.push({ sub: s, poin: -1, bawah: b, st: st });
  });
  out.sort(function (a, b) { return (b.bawah - a.bawah) || (b.poin - a.poin); });
  var depan = [], sudah = {};                              // bila beberapa tes di bawah ambang batas, ambil dulu satu sub-materi terberat dari tiap tes itu
  out.forEach(function (x) { var t = SUBS[x.sub].tes; if (x.bawah && !sudah[t]) { sudah[t] = 1; depan.push(x); } });
  return depan.concat(out.filter(function (x) { return depan.indexOf(x) < 0; }));
}
function gabungKata(a) { return a.length < 2 ? a.join("") : a.length === 2 ? a.join(" dan ") : a.slice(0, -1).join(", ") + ", dan " + a[a.length - 1]; }
function prioritas() {
  return urutanBelajar().map(function (x) {
    var tes = SUBS[x.sub].tes;
    return { sub: x.sub, skor: x.poin, bawah: x.bawah, alasan: x.st.gap != null ? capaianTeks(x.sub) + (x.st.sementara ? " (data masih sedikit)" : "") + (x.bawah ? "; " + tes + " di tryout terakhir masih di bawah ambang batas" : "") : (S.stat[x.sub] ? "kerjakan minimal 10 soal supaya kelihatan polanya" : "belum pernah dicoba") + (x.bawah ? "; " + tes + " di tryout terakhir masih di bawah ambang batas" : "") };
  });
}
function rencanaHTML(s) {                                 // v1.7: rencana belajar sampai tryout berikutnya
  var urut = urutanBelajar(), top = urut.filter(function (x) { return x.poin > 0 || x.bawah; }).slice(0, 3), salah = {}, di = {};
  soalSalah(s).forEach(function (it) { salah[it.sub] = (salah[it.sub] || 0) + 1; });
  s.det.forEach(function (d) { var it = getItem(d.id); if (!it) return; var o = di[it.sub] || (di[it.sub] = { n: 0, s: 0 }); o.n++; o.s += d.s; });
  var aman = ORDER.filter(function (k) { var st = statusSub(k); return st.gap != null && st.gap <= 0; }), kurang = urut.filter(function (x) { return x.poin < 0 && !x.bawah; }).length;
  var pgGagal = ["TWK", "TIU", "TKP"].filter(function (t) { return bawahPG(t, s); });
  var h = '<div class="sec card rencana"><h2 style="margin-top:0">Rencana belajar sampai tryout berikutnya</h2>' +
    '<p class="small muted">Disusun dari tryout ini dan hasil latihanmu (hanya percobaan pertama). ' + (pgGagal.length ? "<b>" + gabungKata(pgGagal) + " masih di bawah ambang batas</b>, jadi sub-materinya didahulukan. " : "") + "Urutan berikutnya menurut selisih poin terhadap target per tes.</p>";
  if (top.length) h += '<ol class="plan">' + top.map(function (x) {
    var k = x.sub, o = di[k], tes = SUBS[k].tes, ini = o ? (tes === "TKP" ? "skor " + o.s + " dari " + o.n * 5 : o.s / 5 + " dari " + o.n + " benar") : "tidak ada di tryout ini";
    return '<li><div><b>' + esc(SUBS[k].nama) + '</b> <span class="muted small">' + tes + "</span>" + (x.bawah ? " " + chip("ambang batas", "warn") : "") + '<div class="small">Tryout ini: ' + ini + " · " + (x.st.gap != null ? "gabungan: " + capaianTeks(k) + (x.st.a != null && S.stat[k].rec.length < 15 ? " (data masih sedikit)" : "") + " · selisih sekitar " + Math.round(x.poin) + " poin" : "data latihan belum cukup, kerjakan minimal 10 soal") + "</div></div>" +
      '<div class="btns">' + (M[k] ? '<button class="btn ghost" data-act="materi" data-sub="' + k + '">Materi</button>' : "") + '<button class="btn alt" data-act="latih" data-sub="' + k + '">Latihan</button>' + (salah[k] ? '<button class="btn red" data-act="to-ulang" data-id="' + s.id + '" data-sub="' + k + '">Ulangi ' + salah[k] + " yang salah</button>" : "") + "</div></li>";
  }).join("") + "</ol>";
  else h += "<p>Semua sub-materi yang datanya cukup sudah sesuai target. Pertahankan dengan latihan campuran dan tryout berikutnya.</p>";
  if (aman.length) h += '<p class="small"><b>Sudah sesuai target:</b> ' + aman.map(function (k) { return esc(SUBS[k].nama); }).join(", ") + ".</p>";
  if (kurang) h += '<p class="small muted">' + kurang + " sub-materi belum punya cukup data (minimal 10 jawaban). Latihan di sub-materi itu membuat rencana ini lebih tepat.</p>";
  return h + '<p class="small"><b>Tryout berikutnya:</b> ' + esc(saranJarakTO()) + "</p></div>";
}

/* ---------- LATIHAN per sub-materi ---------- */
var LS = null, latihN = 10;
function pickLatihan(sub, n, hots) {   // v1.18: hots = hanya soal kasus HOTS; v1.19: untuk analogi gambar, hots = hanya model ikon
  var out = [], used = {}, ulang = 0, ikon = !!(hots && GEN[sub] && GEN[sub].v7);
  dueList(sub).slice(0, Math.ceil(n / 2)).forEach(function (id) { var it = getItem(id); if (it && (!hots || (ikon ? it.ikon : it.hots))) { out.push({ it: it, rev: true }); used[id] = 1; } });
  var need = n - out.length, fresh = [];
  if (GEN[sub]) {
    // ruang seed: lama, v2 (tipe tambahan v1.2/v1.4/v1.5), v3 (tiga data; sejak v1.6 menunjuk ke ruang berpengecoh seimbang); soal baru diambil bergiliran dari tiap ruang
    var lv = GEN[sub].v6 ? (S.lvl || {})[sub] || 0 : 0;            // v1.17: soal gambar bisa dipilih levelnya
    var T = toGen(), ruang = ikon ? [["_ikon" + (lv ? "_L" + lv : ""), GEN[sub].v7]] : GEN[sub].v6 ? [["_v6" + (lv ? "_L" + lv : ""), GEN[sub].v6]] : GEN[sub].v4 ? [["_v4", GEN[sub].v4]]   // soal gambar: versi berlevel (v1.17), sebelumnya versi berpengecoh seimbang (v1.6)
      : [["", 0], ["_v2", GEN[sub].v2], ["_v3", GEN[sub].v3], ["_v5", GEN[sub].v5]].filter(function (x, i) { return i === 0 || x[1]; });   // v1.14: ruang v5 (soal cerita dua langkah, analitis dua dimensi)
    var sd = ruang.map(function (x) { return S.seeds[sub + x[0]] || 1; }), coba = 0;
    while (fresh.length < need && coba++ < (lv ? 60000 : 20000)) {
      var k = fresh.length % ruang.length;
      if (ikon && lv && GEN[sub].levelV7 && GEN[sub].levelV7(ruang[k][1] + sd[k]) !== lv) { sd[k]++; continue; }   // v1.19: lewati seed yang levelnya lain tanpa membuat soalnya
      var it = genItem(sub, ruang[k][1] + sd[k]); sd[k]++;
      if (it && !S.hist[it.id] && bukanTO(it) && !used[it.id] && (!lv || it.level === lv) && !(window.IKON_MATERI && IKON_MATERI.mirip(it))) { fresh.push(it); used[it.id] = 1; }   // v1.20: contoh materi model ikon tidak muncul lagi di latihan
    }
    ruang.forEach(function (x, k) { S.seeds[sub + x[0]] = sd[k]; });
  } else {
    var pool = B.items.filter(function (x) { return x.sub === sub && x.pool === "latihan" && !used[x.id] && (!hots || x.hots); });
    fresh = shuffle(pool.filter(function (x) { return !S.hist[x.id]; })).slice(0, need);
    if (fresh.length < need) { var seen = pool.filter(function (x) { return S.hist[x.id] && fresh.indexOf(x) < 0; }).sort(function (a, b) { return S.hist[a.id].last - S.hist[b.id].last; }).slice(0, need - fresh.length); ulang = seen.length; fresh = fresh.concat(seen); }
  }
  fresh.sort(function (a, b) { return a.level - b.level; });
  return { items: out.concat(fresh.map(function (it) { return { it: it, rev: false, rep: !!S.hist[it.id] }; })), ulang: ulang };
}
function startLatihan(mode, sub, list, hots) {
  var pk = list ? { items: list, ulang: 0 } : mode === "ulas" ? { items: dueList().slice(0, 20).map(getItem).filter(Boolean).map(function (it) { return { it: it, rev: true }; }), ulang: 0 } : pickLatihan(sub, latihN, hots);
  if (!pk.items.length) { toast("Belum ada soal untuk dikerjakan di sini"); return; }
  LS = { mode: mode, sub: sub, items: pk.items, ulang: pk.ulang, i: 0, ans: [], t0: now(), mulai: now() };
  save(); if (location.hash !== "#latihan") location.hash = "#latihan"; else render(true);
}
function jawabLatihan(p) {
  var cur = LS.items[LS.i]; if (LS.ans[LS.i]) return;
  var ms = now() - LS.t0, r = record(cur.it, p, ms);
  schedule(cur.it, r.ok, cur.rev ? "ulas" : LS.mode === "ulang" ? "ulang" : "baru");
  LS.ans[LS.i] = { p: p, ms: ms, ok: r.ok, skor: r.skor }; save(); render();
  var fb = view.querySelector(".fb"); if (fb) fb.scrollIntoView({ block: "nearest" });
}
function sesiLatihan(ans, n, b) {            // catatan satu sesi latihan; untuk sub-materi TKP juga total skornya (1–5 per soal)
  var x = { id: "s" + now(), mode: LS.mode, sub: LS.sub, mulai: LS.mulai, selesai: now(), n: n, benar: b, ms: ans.reduce(function (t, a) { return t + (a ? a.ms : 0); }, 0) };
  if (LS.sub && SUBS[LS.sub] && SUBS[LS.sub].tes === "TKP") x.skor = ans.reduce(function (t, a) { return t + (a ? a.skor : 0); }, 0);
  return x;
}
function nextLatihan() {
  if (!LS.ans[LS.i]) return;
  LS.i++; LS.t0 = now();
  if (LS.i >= LS.items.length) {
    var n = LS.ans.length, b = LS.ans.filter(function (a) { return a.ok; }).length;
    S.sesi.push(sesiLatihan(LS.ans, n, b)); trimSesi(); save();
  }
  render(true);
}
function vLatihan() {
  if (LS) return LS.i < LS.items.length ? latihSoal() : latihSelesai();
  var due = dueList(), nextDue = Object.keys(S.review).map(function (id) { return S.review[id].due; }).sort()[0];
  var h = '<h1>Latihan per sub-materi</h1><p class="muted" style="max-width:66ch">Pembahasan muncul langsung setelah kamu menjawab, lengkap dengan alasan kenapa pilihan lain salah. Soal yang salah masuk antrean ulasan dan muncul lagi besok, lalu 3 dan 7 hari kemudian sampai kamu konsisten benar.</p>';
  h += '<div class="card"><div class="btns"><button class="btn red" data-act="ulas"' + (due.length ? "" : " disabled") + ">Ulas " + due.length + " soal jatuh tempo</button>" +
    '<label class="small muted" for="latih-n">Soal per sesi</label><select id="latih-n" style="width:auto">' + [5, 10, 20].map(function (x) { return "<option" + (x === latihN ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select></div>" +
    '<p class="small muted" style="margin:10px 0 0">' + (Object.keys(S.review).length ? "Total di antrean ulasan: " + Object.keys(S.review).length + " soal" + (!due.length && nextDue ? ". Yang berikutnya jatuh tempo " + tgl(nextDue) + "." : ".") : "Antrean ulasan masih kosong.") + "</p></div>";
  ["TWK", "TIU", "TKP"].forEach(function (tes) {
    h += '<div class="sec"><h2>' + tes + '</h2><ul class="subs">' + K.subMateri[tes].map(function (s) {
      var n = GEN[s.id] ? "∞" : bankCount(s.id, "latihan"), st = S.stat[s.id], stt = statusSub(s.id), dq = dueList(s.id).length;
      var meta = (s.kelompok ? s.kelompok + " · " : "") + (n === "∞" ? "soal dibuat otomatis" : n ? n + " soal" + (bankHots(s.id) ? ", " + B.items.filter(function (x) { return x.sub === s.id && x.pool === "latihan" && x.hots; }).length + " di antaranya soal kasus" : "") : "soal sedang disusun") + (st ? " · " + st.n + " jawaban · akurasi " + Math.round(avg(st.rec) * 100) + "%" : "") + (dq ? " · " + dq + " perlu diulas" : "");
      return "<li><div><b>" + esc(s.nama) + "</b> " + chipSub(s) + (st ? chip(stt.t, stt.k) : "") + '<div class="meta">' + esc(meta) + '</div></div><div class="act">' + (M[s.id] ? '<button class="btn ghost" data-act="materi" data-sub="' + s.id + '">Materi</button>' : "") + (GEN[s.id] && GEN[s.id].v6 ? pilihLevel(s.id) : "") + (bankHots(s.id) ? '<button class="btn ghost" data-act="latih" data-sub="' + s.id + '" data-hots="1" title="Hanya soal kasus HOTS">Soal kasus</button>' : "") + (GEN[s.id] && GEN[s.id].v7 ? '<button class="btn ghost" data-act="latih" data-sub="' + s.id + '" data-hots="1" title="Analogi dengan ikon benda dari dua kelompok">Model ikon</button>' : "") + '<button class="btn alt" data-act="latih" data-sub="' + s.id + '"' + (n ? "" : " disabled") + ">Latihan</button></div></li>";
    }).join("") + "</ul></div>";
  });
  return h;
}
function bankHots(sub) { return B.items.some(function (x) { return x.sub === sub && x.pool === "latihan" && x.hots; }); }   // v1.18
function pilihLevel(sub) {   // v1.17: level soal gambar untuk latihan; disimpan per sub-materi
  var lv = (S.lvl || {})[sub] || 0;
  return '<select class="lvl-fig" data-sub="' + sub + '" aria-label="Level latihan ' + esc(SUBS[sub].nama.toLowerCase()) + '" style="width:auto">' + ["Semua level", "Dasar", "Menengah", "Sulit"].map(function (t, k) { return '<option value="' + k + '"' + (k === lv ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select>";
}
function latihSoal() {
  var cur = LS.items[LS.i], it = cur.it, a = LS.ans[LS.i], sub = SUBS[it.sub];
  var h = '<div class="qhead"><span><b>' + esc(sub.nama) + "</b> · soal " + (LS.i + 1) + " dari " + LS.items.length + " · " + LEVEL[it.level || 1] + "</span><span>" + chipBaru(it) + (cur.rev ? chip("ulasan", "warn") + " " : "") + (cur.rep ? chip("pernah dikerjakan") + " " : "") + (a ? mmss(a.ms) : '<span data-clock="up">0:00</span>') + ' <span class="muted">· rata-rata SKD ±55 detik</span></span></div>';
  if (LS.i === 0 && LS.ulang) h += '<p class="note red">Soal baru di sub-materi ini sudah habis kamu kerjakan, jadi ' + LS.ulang + " soal di sesi ini adalah pengulangan.</p>";
  h += '<div class="card">' + stemHTML(it) + optsHTML(it, { pilih: a ? a.p : null, reveal: !!a, act: "l-pilih" }) + (a ? fbHTML(it, a.p) : "") +
    '<div class="qnav"><button class="btn ghost" data-act="l-stop">Akhiri sesi</button>' + (a ? '<button class="btn" data-act="l-next">' + (LS.i + 1 < LS.items.length ? "Soal berikutnya" : "Lihat ringkasan") + "</button>" : '<span class="small muted">Tekan A–E di papan ketik untuk memilih</span>') + "</div></div>";
  return h;
}
function latihSelesai() {
  var n = LS.ans.length, b = LS.ans.filter(function (a) { return a.ok; }).length, wrong = LS.items.filter(function (x, i) { return LS.ans[i] && !LS.ans[i].ok; });
  var tkp = LS.items[0] && LS.items[0].it.tes === "TKP";
  var h = "<h1>Sesi selesai</h1><div class=\"card\"><div class=\"big\">" + b + " / " + n + '</div><p class="muted">' + (tkp ? "jawaban berskor 4–5" : "jawaban benar") + " · rata-rata " + Math.round(avg(LS.ans.map(function (a) { return a.ms; })) / 1000) + " detik per soal</p>";
  if (wrong.length) h += "<h3>Masuk antrean ulasan</h3><ul>" + wrong.map(function (x) { return "<li>" + esc((x.it.deret || (x.it.tabel ? "Tabel: " + tabelTeks(x.it.tabel) : "") || x.it.stem).slice(0, 110)) + "…</li>"; }).join("") + "</ul>";
  h += '<div class="btns" style="margin-top:14px">' + (wrong.length ? '<button class="btn red" data-act="l-ulang">Ulangi ' + wrong.length + " yang salah sekarang</button>" : "") + (LS.sub ? '<button class="btn alt" data-act="latih" data-sub="' + LS.sub + '">Latihan lagi</button>' : "") + '<button class="btn ghost" data-act="l-out">Kembali ke daftar</button></div>' +
    '<p class="small muted" style="margin-top:12px">Mengulang sekarang membantu mengingat, tapi tidak menggeser jadwal ulasan. Jadwal baru bergeser kalau kamu benar saat ulasan jatuh tempo.</p></div>';
  return h;
}

/* ---------- TRYOUT ---------- */
var RUNITEMS = null, hasilId = null;
function runItems() { if (!RUNITEMS || RUNITEMS.key !== S.run.mulai) { RUNITEMS = S.run.ids.map(getItem); RUNITEMS.key = S.run.mulai; } return RUNITEMS; }
/* Diagnostik: 2 soal per sub-materi TWK dan TKP, 1 per sub-materi TIU, diambil dari soal latihan yang belum pernah dikerjakan */
var DIAG_PLAN = { TWK: 2, TIU: 1, TKP: 2 };
function diagItems() {
  var T = toGen(), out = [];
  ORDER.forEach(function (sub) {
    var n = DIAG_PLAN[SUBS[sub].tes], got = [];
    if (GEN[sub]) { var key = "diag_" + sub, s0 = S.seeds[key] || 1; while (got.length < n && s0 < 200000) { var it = genItem(sub, (GEN[sub].v6 || GEN[sub].v4 || 0) + BASE.diag + s0); s0++; if (it && bukanTO(it) && !S.hist[it.id]) got.push(it); } S.seeds[key] = s0; }
    else { var pool = B.items.filter(function (x) { return x.sub === sub && x.pool === "latihan" && !S.hist[x.id]; }); if (pool.length < n) pool = B.items.filter(function (x) { return x.sub === sub && x.pool === "latihan"; }); got = shuffle(pool.slice()).slice(0, n); }
    out = out.concat(got);
  });
  return out;
}
function menitUntuk(n, tn) { return Math.max(1, Math.round(n * (tn ? K.skd.menitTunanetra : K.skd.menit) / K.skd.soal.total)); }
function startTO(p) {
  if (/^to\d$/.test(p) && resmiPaket(p)) { toast("Tryout " + p.slice(2) + " sudah dikerjakan. Baca pembahasannya dan ulangi soal yang salah."); return; }
  var tn = !!(S.profil && S.profil.tunanetra), items = p === "demo" ? toGen().demo.deret_angka : p === "diag" ? diagItems() : paket(p).items;
  var menit = p === "demo" ? 9 : p === "diag" ? menitUntuk(items.length, tn) : (tn ? K.skd.menitTunanetra : K.skd.menit);
  items.forEach(function (it) { if (it.seed) S.gen[it.id] = [it.sub, it.seed]; });
  S.run = { p: p, ids: items.map(function (it) { return it.id; }), pilih: {}, ragu: {}, sel: null, t: {}, cur: 0, mulai: now(), akhir: now() + menit * 60000, menit: menit, enter: now() };
  save(); if (location.hash !== "#tryout") location.hash = "#tryout"; else render(true);
}
function toGoto(i) { var R = S.run; R.sel = null; R.t[R.cur] = (R.t[R.cur] || 0) + (now() - R.enter); R.enter = now(); R.cur = clamp(i, 0, R.ids.length - 1); save(); render(); window.scrollTo(0, 0); }
function finishTO(batal) {
  var R = S.run; if (!R) return;
  if (batal) { S.run = null; save(); closeModal(); route(); return; }
  R.t[R.cur] = (R.t[R.cur] || 0) + (now() - R.enter);
  var items = runItems(), sk = { TWK: 0, TIU: 0, TKP: 0 }, det = [];
  items.forEach(function (it, i) { var p = R.pilih[i] == null ? null : R.pilih[i], r = record(it, p, R.t[i] || 0); schedule(it, r.ok, "baru"); sk[it.tes] += r.skor; det.push({ id: it.id, p: p, s: r.skor, ms: R.t[i] || 0, r: R.ragu[i] ? 1 : 0 }); });
  sk.total = sk.TWK + sk.TIU + sk.TKP;
  var ses = { versi: VERSI, id: "s" + now(), mode: R.p === "demo" ? "demo" : R.p === "diag" ? "diag" : "to", paket: R.p, mulai: R.mulai, selesai: now(), n: items.length, skor: sk, det: det, jenis: S.profil ? S.profil.jenis : "umum", target: target().total };
  S.sesi.push(ses); S.run = null; RUNITEMS = null; trimSesi(); save(); closeModal(); hasilId = ses.id; location.hash = "#hasil";
}
function askFinish() {                                   // v1.7: seperti CAT BKN, Selesai Ujian baru aktif setelah semua soal dijawab
  var R = S.run, n = R.ids.length, ans = Object.keys(R.pilih).length;
  if (ans < n) { toast("Selesai Ujian aktif setelah semua soal dijawab. Masih " + (n - ans) + " soal belum dijawab."); return; }
  dialog("Selesai ujian?", "<p>Semua " + n + " soal sudah dijawab. Setelah selesai, jawaban tidak bisa diubah lagi.</p>",
    [{ label: "Tidak (saya ingin melanjutkan menjawab soal)" }, { label: "Ya (saya sudah selesai menjawab soal)", cls: "red", fn: function () { finishTO(false); } }]);
}
function vTryout() {
  if (S.run) return toSoal();
  var h = '<h1>Tryout SKD</h1><p class="muted" style="max-width:66ch">Format sama dengan SKD 2026: ' + K.skd.soal.total + " soal (TWK " + K.skd.soal.TWK + ", TIU " + K.skd.soal.TIU + ", TKP " + K.skd.soal.TKP + "), " + K.skd.menit + " menit (" + K.skd.menitTunanetra + " menit untuk pelamar disabilitas sensorik netra), dinilai dengan aturan resmi. Setiap paket memakai soal yang berbeda dan tidak dipakai di menu Latihan.</p><p class='note' style='max-width:66ch'>Seperti SKD sungguhan, <b>setiap paket hanya dinilai sekali</b>. Layar ujiannya mengikuti CAT BKN. Setelah selesai, pelajari pembahasannya dan ulangi soal yang salah.</p>";
  h += '<p class="small muted" style="max-width:70ch">Saran: ' + esc(saranJarakTO()) + ' Semua paket memuat format kisi-kisi 2026: matriks operasi antar-kolom, kotak kosong yang berpindah, dan perbandingan kuantitatif tiga data. Paket 4–6 juga memuat tipe tambahan versi 1.2 dan 1.4.</p><p class="note" style="max-width:70ch"><b>Sejak versi 1.14,</b> bagian TIU setiap paket hanya memuat 4 soal mudah; sisanya soal sedang dan sulit, termasuk soal cerita dua langkah dan analitis dua dimensi. <b>Sejak versi 1.15,</b> bagian TWK setiap paket berisi 5 soal mudah, 15 sedang, dan 10 sulit (1, 3, dan 2 per aspek). Paket yang dikerjakan sebelum versi itu lebih mudah, jadi nilainya tidak sepenuhnya sebanding dengan paket yang dikerjakan sesudahnya. <b>Sejak versi 1.18,</b> TWK Tryout 4–6 memuat lebih banyak soal kasus: pasal atau peristiwa sejarah disebut di soal, lalu yang ditanya penerapannya. Karena itu, soal mudahnya hampir tidak ada. Tryout 1–3 tidak berubah, jadi nilai TWK-nya tidak sepenuhnya sebanding dengan Tryout 4–6. <b>Sejak versi 1.19,</b> TIU Tryout 4–6 juga memuat 1 soal analogi gambar model ikon (empat ikon benda dari dua kelompok) sebagai pengganti satu soal analogi gambar biasa yang setingkat. <b>Sejak versi 1.20,</b> pengecoh yang terlalu mudah dicoret di beberapa soal TWK dan penalaran induktif Tryout 4–6 diganti. Kunci jawabannya tetap di huruf yang sama, tetapi soal itu kini lebih sulit ditebak, jadi nilai Tryout 4–6 yang dikerjakan sebelum versi 1.20 tidak sepenuhnya sebanding.</p>';
  h += '<div class="g3">' + PAKET_TO.map(function (p, k) {
    var pk = paket(p), rs = resmiPaket(p), nSalah = rs ? soalSalah(rs).length : 0;
    return '<div class="card"><h3>Tryout ' + (k + 1) + " " + (pk.siap ? chip("siap", "ok") : chip("sedang disusun", "warn")) + "</h3>" + (k >= 3 ? '<p class="small" style="margin:-4px 0 8px">' + chip("TWK lebih banyak soal kasus", "new") + " " + chip("1 soal gambar model ikon", "new") + "</p>" : "") + ["TWK", "TIU", "TKP"].map(function (t) { return '<div class="meter"><span class="small">' + t + '</span><div class="bar' + (pk.ada[t] === K.skd.soal[t] ? " ok" : "") + '"><span style="width:' + pct(pk.ada[t], K.skd.soal[t]) + '%"></span></div><span class="small n">' + pk.ada[t] + "/" + K.skd.soal[t] + "</span></div>"; }).join("") +
      (rs ? '<p class="small" style="margin:12px 0 0">Dikerjakan ' + tgl(rs.selesai) + " · nilai <b>" + rs.skor.total + '</b></p><div class="btns" style="margin-top:8px"><button class="btn alt" data-act="hasil" data-id="' + rs.id + '">Pembahasan</button>' + (nSalah ? '<button class="btn red" data-act="to-ulang" data-id="' + rs.id + '">Ulangi ' + nSalah + " yang salah</button>" : "") + "</div></div>"
        : '<div class="btns" style="margin-top:12px"><button class="btn red" data-act="to-mulai" data-p="' + p + '"' + (pk.siap ? "" : " disabled") + ">Mulai</button></div></div>");
  }).join("") + "</div>";
  var nd = ORDER.reduce(function (x, k) { return x + DIAG_PLAN[SUBS[k].tes]; }, 0), md = menitUntuk(nd, S.profil && S.profil.tunanetra);
  h = h.replace('<div class="g3">', '<div class="card" style="margin-bottom:18px"><h3>Diagnostik singkat ' + chip("mulai dari sini", "new") + '</h3><p>' + nd + " soal dalam " + md + " menit: 2 soal untuk setiap sub-materi TWK dan TKP, 1 soal untuk setiap sub-materi TIU. Hasilnya memetakan sub-materi yang perlu didahulukan. Soalnya diambil dari bank latihan yang belum pernah kamu kerjakan, jadi tidak mengurangi soal tryout.</p><button class=\"btn red\" data-act=\"to-mulai\" data-p=\"diag\">Mulai diagnostik</button></div><div class=\"g3\">");
  h += '<div class="card sec"><h3>Demo singkat</h3><p>10 soal deret angka dalam 9 menit untuk mencoba layar ujian seperti CAT BKN: Simpan dan Lanjutkan, Lewatkan soal ini, kotak nomor merah/hijau, waktu berjalan, penilaian, dan pembahasan. Boleh diulang.</p><button class="btn alt" data-act="to-mulai" data-p="demo">Mulai demo 10 soal</button></div>';
  var hist = S.sesi.filter(function (s) { return s.mode === "to" || s.mode === "demo" || s.mode === "diag"; }).slice().reverse();
  if (hist.length) h += '<div class="sec"><h2>Riwayat</h2><table class="stack"><thead><tr><th>Tanggal</th><th>Paket</th><th class="n">TWK</th><th class="n">TIU</th><th class="n">TKP</th><th class="n">Total</th><th>Status</th><th></th></tr></thead><tbody>' + hist.map(function (s) {
    var l = s.mode === "to" ? (ulanganTO(s) ? { t: "ulangan, tidak dihitung" } : lulusPG(s.skor, s.jenis)) : { t: s.mode === "diag" ? "pemetaan" : "demo" };
    return "<tr><td>" + tgl(s.selesai) + "</td><td>" + (s.mode === "demo" ? "Demo deret" : s.mode === "diag" ? "Diagnostik (" + s.n + " soal)" : "Tryout " + s.paket.slice(2)) + '</td><td class="n">' + s.skor.TWK + '</td><td class="n">' + s.skor.TIU + '</td><td class="n">' + s.skor.TKP + '</td><td class="n"><b>' + s.skor.total + "</b></td><td>" + esc(l.t) + '</td><td><button class="btn ghost" data-act="hasil" data-id="' + s.id + '">Pembahasan</button></td></tr>';
  }).join("") + "</tbody></table></div>";
  return h;
}
function toSoal() {                                      // v1.7: tata letak dan alur mengikuti CAT BKN (Simpan dan Lanjutkan, Lewatkan, kotak merah/hijau)
  var R = S.run, items = runItems(), i = R.cur, it = items[i];
  if (!it) return '<p>Soal tryout tidak ditemukan. <button class="btn" data-act="to-batal">Batalkan tryout</button></p>';
  var n = items.length, ans = Object.keys(R.pilih).length, simpan = R.pilih[i] == null ? null : R.pilih[i], sel = R.sel != null ? R.sel : simpan;
  var nums = '<div class="nums cat">' + items.map(function (x, k) { var p = R.pilih[k]; return '<button data-act="to-go" data-i="' + k + '" class="' + (p != null ? "cat-y" : "cat-n") + (k === i ? " cur" : "") + '" aria-label="Soal ' + (k + 1) + (p != null ? ", dijawab " + LET[p] : ", belum dijawab") + '">' + (k + 1) + (p != null ? '<span class="hj">' + LET[p] + "</span>" : "") + "</button>"; }).join("") + "</div>";
  var info = '<div class="catinfo"><div><span>Jumlah soal</span><b>' + n + '</b></div><div><span>Sudah dijawab</span><b>' + ans + '</b></div><div><span>Belum dijawab</span><b>' + (n - ans) + "</b></div></div>";
  return '<div class="to-layout"><div class="card"><div class="qhead"><span><b>Soal nomor ' + (i + 1) + "</b> · " + it.tes + " · " + esc(SUBS[it.sub].nama) + " " + chipBaru(it) + "</span>" + (simpan != null ? chip("tersimpan: " + LET[simpan], "ok") : "") + "</div>" +
    stemHTML(it) + optsHTML(it, { pilih: sel, reveal: false, act: "to-pilih" }) +
    (R.sel != null && R.sel !== simpan ? '<p class="note">Pilihan ' + LET[R.sel] + " belum tersimpan. Tekan <b>Simpan dan Lanjutkan</b>; kalau pindah soal tanpa menyimpan, pilihan ini hilang.</p>" : "") +
    '<div class="qnav"><button class="btn red" data-act="to-simpan">Simpan dan Lanjutkan</button><button class="btn alt" data-act="to-lewati">Lewatkan soal ini</button></div></div>' +
    '<aside class="side card">' + info + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="margin:0">Navigasi soal</h3><button class="btn ghost" data-act="to-nav">' + (R.navOff ? "On" : "Off") + "</button></div>" +
    (R.navOff ? "" : nums + '<p class="small muted" style="margin-top:10px">Merah = belum dijawab · hijau = sudah dijawab. Pintasan: A–E memilih, Enter menyimpan, ← → pindah soal.</p>') +
    '<button class="btn red" style="width:100%;margin-top:10px" data-act="to-selesai"' + (ans < n ? " disabled" : "") + ">Selesai Ujian</button>" + (ans < n ? '<p class="small muted">Aktif setelah semua soal dijawab. Bila waktu habis, jawaban yang tersimpan dinilai otomatis.</p>' : "") + "</aside></div>";
}
function updateRunbar() {
  if (!S.run) { runbar.hidden = true; return; }
  var R = S.run, left = R.akhir - now(), ans = Object.keys(R.pilih).length, onTO = location.hash === "#tryout";
  if (left <= 0) { finishTO(false); toast("Waktu habis, jawaban dinilai otomatis"); return; }
  runbar.hidden = false;
  var html = '<span class="clock' + (left < 5 * 60000 ? " low" : "") + '" aria-label="Sisa waktu">' + mmss(left) + "</span><span>" + (R.p === "demo" ? "Demo" : R.p === "diag" ? "Diagnostik" : "Tryout " + R.p.slice(2)) + " · terjawab " + ans + "/" + R.ids.length + '</span><span class="sp"></span>' + (onTO ? '<button class="btn" data-act="to-selesai"' + (ans < R.ids.length ? " disabled" : "") + ">Selesai Ujian</button>" : '<button class="btn" data-act="go" data-h="tryout">Kembali ke tryout</button>');
  if (runbar._h !== html) { runbar.innerHTML = html; runbar._h = html; }
}

/* ---------- HASIL tryout + pembahasan ---------- */
var hasilFilter = "salah";
function vHasil() {
  var s = S.sesi.filter(function (x) { return x.id === hasilId; })[0];
  if (!s) { for (var i = S.sesi.length - 1; i >= 0; i--) if (S.sesi[i].det) { s = S.sesi[i]; break; } }
  if (!s) return '<h1>Hasil</h1><p>Belum ada tryout yang selesai.</p><button class="btn" data-act="go" data-h="tryout">Ke tryout</button>';
  hasilId = s.id;
  var demo = s.mode === "demo", items = s.det.map(function (d) { return getItem(d.id); }), t = { total: s.target }, tg = target();
  var h = '<div class="qhead"><span>' + (demo ? "Demo deret angka" : s.mode === "diag" ? "Diagnostik" : "Tryout " + s.paket.slice(2)) + " · " + tgl(s.selesai) + " · " + mmss(s.selesai - s.mulai) + ' dipakai</span><button class="btn ghost noprint" data-act="go" data-h="tryout">Kembali</button></div>';
  if (s.mode === "diag") {
    var agg = { TWK: [0, 0], TIU: [0, 0], TKP: [0, 0] };
    s.det.forEach(function (d, i) { var it = items[i]; if (!it) return; agg[it.tes][0] += d.s; agg[it.tes][1] += 5; });
    var est = {}; ["TWK", "TIU", "TKP"].forEach(function (k) { est[k] = agg[k][1] ? Math.round(agg[k][0] / agg[k][1] * K.skd.maks[k]) : 0; });
    est.total = est.TWK + est.TIU + est.TKP;
    h += '<h1>Perkiraan kasar: ' + est.total + ' <span class="muted" style="font-size:.5em;font-weight:600">dari 550</span></h1><p class="note red">Diagnostik hanya ' + s.det.length + " soal, jadi angka ini perkiraan kasar dengan ketidakpastian besar. Pakai untuk menentukan urutan belajar, bukan untuk menilai peluang lulus.</p>";
    h += '<div class="card">' + ["TWK", "TIU", "TKP"].map(function (k) { return '<div class="meter"><b>' + k + '</b><div class="bar"><span style="width:' + pct(est[k], K.skd.maks[k]) + '%"></span></div><span class="small"><b>±' + est[k] + "</b>/" + K.skd.maks[k] + (tg[k] ? " · target " + tg[k] : "") + "</span></div>"; }).join("") + "</div>";
    var rug = {}; s.det.forEach(function (d, i) { var it = items[i]; if (!it) return; var o = rug[it.sub] || (rug[it.sub] = { hilang: 0, maks: 0 }); o.hilang += 5 - d.s; o.maks += 5; });
    var lemah = ORDER.filter(function (k) { return rug[k] && rug[k].hilang > (SUBS[k].tes === "TKP" ? 2 : 0); }).sort(function (a, b2) { return rug[b2].hilang / rug[b2].maks - rug[a].hilang / rug[a].maks; }).slice(0, 6);
    if (lemah.length) h += '<div class="sec"><h2>Mulai dari sini</h2><p class="muted small">Enam sub-materi dengan nilai paling banyak hilang di diagnostik ini.</p><ul class="subs">' + lemah.map(function (k) { return "<li><span><b>" + esc(SUBS[k].nama) + '</b> <span class="muted small">' + SUBS[k].tes + '</span></span><span class="act">' + (M[k] ? '<button class="btn ghost" data-act="materi" data-sub="' + k + '">Materi</button>' : "") + '<button class="btn alt" data-act="latih" data-sub="' + k + '">Latihan</button></span></li>'; }).join("") + "</ul></div>";
  } else if (demo) {
    var b = s.det.filter(function (d) { return d.s === 5; }).length;
    h += '<h1>' + b + ' dari 10 benar</h1><p class="muted">Nilai ' + s.skor.TIU + " (5 per jawaban benar). Demo hanya berisi deret angka, jadi tidak dibandingkan dengan ambang batas.</p>";
  } else {
    var l = lulusPG(s.skor, s.jenis), ulg = ulanganTO(s), nS = soalSalah(s).length;
    if (ulg) h += '<p class="note red">Ini pengerjaan ulang paket yang sama dari versi lama aplikasi. Nilainya tidak dihitung di laporan dan perkiraan peluang karena soalnya sudah pernah dilihat.</p>';
    h += '<h1>' + s.skor.total + ' <span class="muted" style="font-size:.5em;font-weight:600">dari 550</span></h1><p>' + chip(l.t, l.ok ? "ok" : l.ok === false ? "warn" : "") + " " + (t.total ? (s.skor.total >= t.total ? chip("mencapai target " + t.total, "ok") : chip("kurang " + (t.total - s.skor.total) + " dari target " + t.total)) : "") + "</p>";
    var pg = pgOf(s.jenis).perTes;
    h += '<div class="card">' + ["TWK", "TIU", "TKP"].map(function (k) { return '<div class="meter"><b>' + k + '</b><div class="bar ' + (pg && s.skor[k] < pg[k] ? "red" : "") + '"><span style="width:' + pct(s.skor[k], K.skd.maks[k]) + '%"></span></div><span class="small"><b>' + s.skor[k] + "</b>/" + K.skd.maks[k] + (pg ? " · ambang " + pg[k] : "") + (tg[k] ? " · target " + tg[k] : "") + "</span></div>"; }).join("") +
      '<p class="note">' + posisi(s.skor.total) + "</p>" + (nS ? '<div class="btns noprint"><button class="btn red" data-act="to-ulang" data-id="' + s.id + '">Ulangi ' + nS + " soal yang salah</button></div>" : "") + "</div>" + (!ulg && s === lastTO() ? rencanaHTML(s) : "") + (ulg ? "" : peluangHTML(s));
  }
  var bySub = {}; s.det.forEach(function (d, i) { var it = items[i]; if (!it) return; var o = bySub[it.sub] || (bySub[it.sub] = { n: 0, s: 0, ms: 0, tes: it.tes }); o.n++; o.s += d.s; o.ms += d.ms; });
  h += '<div class="sec"><h2>Per sub-materi</h2><table class="stack"><thead><tr><th>Sub-materi</th><th class="n">Hasil</th><th class="n">Waktu rata-rata</th></tr></thead><tbody>' + ORDER.filter(function (k) { return bySub[k]; }).map(function (k) {
    var o = bySub[k]; return "<tr><td>" + esc(SUBS[k].nama) + (SUBS[k].baru ? " " + chip("baru 2026", "new") : "") + '</td><td class="n">' + (o.tes === "TKP" ? "skor " + o.s + "/" + o.n * 5 : o.s / 5 + "/" + o.n + " benar") + '</td><td class="n">' + Math.round(o.ms / o.n / 1000) + " detik</td></tr>";
  }).join("") + "</tbody></table>" + (function () {
    var nb = 0, bb = 0, nf = 0, bf = 0; ORDER.forEach(function (k) { if (SUBS[k].baru && bySub[k]) { nb += bySub[k].n; bb += bySub[k].s / 5; } });
    s.det.forEach(function (d, i) { var it = items[i]; if (it && !SUBS[it.sub].baru && FORMAT2026[it.pola]) { nf++; if (d.s === 5) bf++; } });
    return (nb ? '<p class="note">Tipe baru 2026 (penalaran induktif dan penalaran matriks): <b>' + bb + " dari " + nb + " benar</b>. Tipe ini belum pernah keluar di SKD sebelumnya, jadi beri perhatian khusus bila hasilnya lebih rendah dari sub-materi lain.</p>" : "") +
      (nf ? '<p class="note">Format 2026 (perbandingan kuantitatif tiga data): <b>' + bf + " dari " + nf + " benar</b>. Ingat: nilai yang sama ditulis dengan tanda =, dan kalau ada x, uji semua nilai x yang mungkin.</p>" : "");
  })() + "</div>";
  var cnt = { salah: 0, ragu: 0, semua: s.det.length }; s.det.forEach(function (d) { if (d.s < (items[s.det.indexOf(d)] && items[s.det.indexOf(d)].tes === "TKP" ? 4 : 5)) cnt.salah++; if (d.r) cnt.ragu++; });
  h += '<div class="sec"><h2>Pembahasan</h2><div class="btns noprint" role="group" aria-label="Saring pembahasan">' + [["salah", "Salah / skor ≤ 3"], ["ragu", "Ragu-ragu"], ["semua", "Semua"]].filter(function (f) { return f[0] !== "ragu" || cnt.ragu; }).map(function (f) { return '<button class="btn ' + (hasilFilter === f[0] ? "" : "alt") + '" data-act="h-filter" data-f="' + f[0] + '">' + f[1] + " (" + cnt[f[0]] + ")</button>"; }).join("") + "</div>";
  var shown = 0;
  s.det.forEach(function (d, i) {
    var it = items[i]; if (!it) return; var bad = it.tes === "TKP" ? d.s <= 3 : d.s < 5;
    if (hasilFilter === "salah" && !bad) return; if (hasilFilter === "ragu" && !d.r) return; shown++;
    h += '<div class="card"><div class="qhead"><span><b>Soal ' + (i + 1) + "</b> · " + it.tes + " · " + esc(SUBS[it.sub].nama) + "</span><span>" + chipBaru(it) + (d.r ? chip("ragu", "warn") + " " : "") + Math.round(d.ms / 1000) + " detik</span></div>" + stemHTML(it) + optsHTML(it, { pilih: d.p, reveal: true }) + fbHTML(it, d.p) + "</div>";
  });
  if (!shown) h += '<p class="muted">Tidak ada soal di saringan ini.</p>';
  return h + '<p class="small muted">Soal yang salah (dan TKP berskor 3 ke bawah) sudah masuk antrean ulasan di menu Latihan.</p></div>';
}
/* ---------- Peluang Lolos SKD ----------
   Nilai TO berubah-ubah karena faktor kebetulan. Kesalahan ukur per tes diperkirakan dari jawabannya sendiri:
   TWK/TIU: 5·√(n·p·(1−p)); TKP: √45 · simpangan baku skor per soal. Peluang = Φ((nilai − batas)/kesalahan ukur),
   dengan anggapan tingkat kesulitan TO setara SKD sungguhan (belum dikalibrasi). */
function Phi(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - q : q; }
function seTO(x) {
  var se = {}, n = { TWK: 30, TIU: 35 };
  ["TWK", "TIU"].forEach(function (k) { var p = clamp(x.skor[k] / (5 * n[k]), 0.1, 0.9); se[k] = 5 * Math.sqrt(n[k] * p * (1 - p)); });
  var tk = (x.det || []).filter(function (d) { var it = getItem(d.id); return it && it.tes === "TKP"; }).map(function (d) { return d.s; });
  var m = avg(tk), sd = tk.length > 1 ? Math.sqrt(tk.reduce(function (a, v) { return a + (v - m) * (v - m); }, 0) / (tk.length - 1)) : 1;
  se.TKP = Math.max(3, Math.sqrt(45) * sd); se.total = Math.sqrt(se.TWK * se.TWK + se.TIU * se.TIU + se.TKP * se.TKP);
  return se;
}
function fmtPeluang(p) { return p < 0.01 ? "<1%" : p > 0.99 ? ">99%" : Math.round(p * 100) + "%"; }
function peluangSKD(x, tgt) {                            // simulasi: nilai sebenarnya ~ Normal(nilai TO, kesalahan ukur) per tes; lolos lapis 2–3 juga harus lolos ambang batas
  var se = seTO(x), g = pgOf(x.jenis), z = A.generik.masukSKB, t = tgt || target(), r = rng(97531), N = 4000, c = { pg: 0, zona: 0, tgt: 0 }, low = { TWK: 0, TIU: 0, TKP: 0 };
  function nrm() { var u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  for (var i = 0; i < N; i++) {
    var v = { TWK: x.skor.TWK + se.TWK * nrm(), TIU: x.skor.TIU + se.TIU * nrm(), TKP: x.skor.TKP + se.TKP * nrm() }, tot = v.TWK + v.TIU + v.TKP, ok;
    if (g.perTes) { ok = true; ["TWK", "TIU", "TKP"].forEach(function (k) { if (v[k] < g.perTes[k]) { ok = false; low[k]++; } }); }
    else ok = g.khusus ? true : tot >= g.total && v.TIU >= g.tiuMin;
    if (ok) { c.pg++; if (tot >= z.p25) c.zona++; if (t.total && tot >= t.total) c.tgt++; }
  }
  var rawan = Object.keys(low).sort(function (a, b) { return low[b] - low[a]; })[0], rows = [];
  if (!g.khusus) rows.push(["Lolos ambang batas", g.perTes ? "TWK ≥" + g.perTes.TWK + ", TIU ≥" + g.perTes.TIU + ", TKP ≥" + g.perTes.TKP : "total ≥" + g.total + ", TIU ≥" + g.tiuMin, c.pg / N, g.perTes && low[rawan] / N > 0.1 ? "paling rawan: " + rawan : ""]);
  rows.push(["Masuk zona SKB 2024", "lolos ambang batas dan total ≥" + fmt(z.p25), c.zona / N, ""]);
  if (t.total && !t.pg) rows.push(["Capai targetmu", "lolos ambang batas dan total ≥" + t.total, c.tgt / N, ""]);
  return { rows: rows, se: se, zona: z.p25 };
}
function peluangHTML(x, ctx) {                           // ctx (opsional): { target, sesi } untuk data dari file unggahan
  var P = peluangSKD(x, ctx && ctx.target), se = P.se, thr = Math.round(P.zona), b = [];
  [[-40, -20], [-20, 0], [0, 20], [20, 40]].forEach(function (r) { b.push([thr + r[0], thr + r[1] - 1, Phi(r[0] / se.total), Phi((r[1] - 1) / se.total)]); });
  var sebelum = resmiTO(ctx ? ctx.sesi : S.sesi).filter(function (y) { return y.selesai < x.selesai; }).pop(), beda = "";
  if (sebelum) {
    var d = x.skor.total - sebelum.skor.total, sd = Math.sqrt(se.total * se.total + Math.pow(seTO(sebelum).total, 2));
    beda = '<p class="small">Dibanding ' + namaSesi(sebelum) + " (" + sebelum.skor.total + "): <b>" + (d >= 0 ? "+" : "") + d + "</b> — " + (Math.abs(d) < sd ? "masih dalam batas kebetulan (±" + Math.round(sd) + "), belum bisa disebut naik atau turun." : d > 0 ? "kemungkinan kemajuan nyata." : "kemungkinan penurunan nyata; periksa sub-materi yang turun.") + esc(catatanHots(sebelum, x)) + "</p>";
  }
  return '<div class="card peluang"><h2 style="margin-top:0">Perkiraan Peluang Lolos SKD</h2><table class="stack"><thead><tr><th>Lapis</th><th>Syarat</th><th class="n">Peluang</th></tr></thead><tbody>' +
    P.rows.map(function (r) { return "<tr><td><b>" + esc(r[0]) + "</b></td><td>" + esc(r[1]) + (r[3] ? ' <span class="muted small">(' + esc(r[3]) + ")</span>" : "") + '</td><td class="n"><b>' + fmtPeluang(r[2]) + "</b></td></tr>"; }).join("") + "</tbody></table>" +
    '<p class="small" style="margin-top:12px"><b>Tabel peluang total nilai mencapai ' + thr + " (zona SKB 2024)</b>, bila ambang batas tiap tes terpenuhi</p><table class=\"small\"><tbody>" + b.map(function (r) { return "<tr><td>Nilai " + r[0] + "–" + r[1] + '</td><td class="n">' + fmtPeluang(r[2]) + " – " + fmtPeluang(r[3]) + "</td></tr>"; }).join("") + "<tr><td>Nilai ≥" + (thr + 40) + '</td><td class="n">' + fmtPeluang(Phi(40 / se.total)) + " ke atas</td></tr></tbody></table>" + beda +
    '<p class="small muted">Nilai satu tryout bisa meleset sekitar ±' + Math.round(se.total) + " poin karena faktor kebetulan. Peluang dihitung dari nilai tryout ini dengan anggapan tingkat kesulitannya setara SKD sungguhan; anggapan ini belum diuji, jadi baca sebagai perkiraan. Lolos SKD resmi berarti memenuhi ambang batas <b>dan</b> masuk peringkat 3× jumlah formasi.</p></div>";
}
function posisi(total) {
  var g = A.generik.masukSKB;
  var t = total >= g.p90 ? "di atas ambang masuk SKB pada 90% formasi" : total >= g.p75 ? "di atas ambang masuk SKB pada 75% formasi" : total >= g.p50 ? "di atas ambang masuk SKB pada separuh formasi" : total >= g.p25 ? "di atas ambang masuk SKB pada seperempat formasi" : "di bawah ambang masuk SKB pada sebagian besar formasi";
  return "Dibanding data CPNS 2024 (336 formasi Kemendikbudristek), skor " + total + " berada " + t + ". Ingat: soal tryout ini bukan soal BKN, jadi angka ini perkiraan kasar.";
}

/* ---------- KILAT: permainan kecepatan deret ---------- */
var KS = null, KILAT_N = 10, KILAT_DET = 50;
var GAME = { deret: { judul: "Kilat Deret", sub: "deret_angka", base: "kilat", ket: "deret angka" }, hitung: { judul: "Kilat Hitung", sub: "berhitung", base: "kilat_hitung", ket: "berhitung: pecahan, persen, akar, trik perkalian" } };
function startKilat(mode) {
  var g = GAME[mode] || GAME.deret, T = toGen(), out = [], key = "kilat_" + mode, s = S.seeds[key] || (mode === "deret" && S.seeds.kilat) || 1;
  while (out.length < KILAT_N) { var it = genItem(g.sub, BASE[g.base] + s); s++; if (it && bukanTO(it)) out.push(it); }
  S.seeds[key] = s; save();
  KS = { mode: mode, items: out, i: 0, ans: [], t0: now(), lock: false }; render(true);
}
function bestOf(mode, skipLast) { var L = S.kilat.filter(function (k) { return (k.mode || "deret") === mode; }); if (skipLast) L = L.slice(0, -1); return L.reduce(function (m, k) { return Math.max(m, k.poin); }, 0); }
function jawabKilat(p) {
  if (!KS || KS.lock || KS.i >= KS.items.length) return;
  var it = KS.items[KS.i], ms = now() - KS.t0, ok = p === it.kunci, sisa = Math.max(0, KILAT_DET - ms / 1000);
  KS.ans.push({ p: p, ms: ms, ok: ok, poin: ok ? 100 + Math.round(sisa * 2) : 0 }); KS.lock = true; render();
  setTimeout(function () { KS.lock = false; KS.i++; KS.t0 = now(); if (KS.i >= KS.items.length) { var tot = KS.ans.reduce(function (x, a) { return x + a.poin; }, 0); S.kilat.push({ mode: KS.mode, ts: now(), poin: tot, benar: KS.ans.filter(function (a) { return a.ok; }).length, rata: Math.round(avg(KS.ans.map(function (a) { return a.ms; })) / 1000) }); if (S.kilat.length > 100) S.kilat.shift(); save(); } render(); }, ok ? 650 : 1500);
}
function vKilat() {
  var done = KS && KS.i >= KS.items.length, best = KS ? bestOf(KS.mode, done) : 0;
  if (!KS) return '<h1>Latihan kilat</h1><p class="muted" style="max-width:62ch">' + KILAT_N + " soal, " + KILAT_DET + " detik per soal. Benar = 100 poin + bonus 2 poin untuk setiap detik yang tersisa. Melatih kecepatan dalam waktu SKD (rata-rata sekitar 55 detik per soal). Hasil permainan tidak dihitung ke statistik latihan.</p>" +
    '<div class="g2">' + Object.keys(GAME).map(function (m) { var g = GAME[m], n = S.kilat.filter(function (k) { return (k.mode || "deret") === m; }).length;
      return '<div class="card"><h2>' + g.judul + '</h2><p class="muted small">' + esc(g.ket) + '</p><div class="g2"><div><div class="muted small">Rekor</div><div class="big">' + bestOf(m) + '</div></div><div><div class="muted small">Dimainkan</div><div class="big">' + n + "×</div></div></div>" + '<div class="btns" style="margin-top:16px"><button class="btn red" data-act="k-mulai" data-m="' + m + '">Mulai</button><button class="btn ghost" data-act="materi" data-sub="' + g.sub + '">Cara cepat</button></div></div>'; }).join("") + "</div>";
  if (KS.i >= KS.items.length) {
    var tot = KS.ans.reduce(function (x, a) { return x + a.poin; }, 0), b = KS.ans.filter(function (a) { return a.ok; }).length;
    return '<h1>' + tot + ' poin</h1><p>' + (tot >= best && tot > 0 ? chip("rekor baru", "ok") + " " : "") + b + " dari " + KILAT_N + " benar · rata-rata " + Math.round(avg(KS.ans.map(function (a) { return a.ms; })) / 1000) + ' detik per soal</p><div class="btns"><button class="btn red" data-act="k-mulai" data-m="' + KS.mode + '">Main lagi</button><button class="btn ghost" data-act="k-out">Selesai</button></div>' +
      '<div class="sec"><h2>Pembahasan</h2>' + KS.items.map(function (it, i) { var a = KS.ans[i]; return '<div class="card"><div class="qhead"><span><b>Soal ' + (i + 1) + "</b> · " + Math.round(a.ms / 1000) + " detik</span>" + chip(a.ok ? "+" + a.poin : a.p == null ? "waktu habis" : "salah", a.ok ? "ok" : "warn") + "</div>" + stemHTML(it) + optsHTML(it, { pilih: a.p, reveal: true }) + fbHTML(it, a.p) + "</div>"; }).join("") + "</div>";
  }
  var it = KS.items[KS.i], a = KS.ans[KS.i], skor = KS.ans.reduce(function (x, y) { return x + y.poin; }, 0);
  return '<div class="kilat-top"><h2 style="margin:0">' + GAME[KS.mode].judul + " · soal " + (KS.i + 1) + " / " + KILAT_N + "</h2><span class=\"big\" style=\"font-size:28px\">" + skor + ' poin</span></div><div class="tbar"><span id="kbar" style="width:' + (a ? 0 : 100) + '%"></span></div>' +
    '<div class="card">' + stemHTML(it) + optsHTML(it, { pilih: a ? a.p : null, reveal: !!a, act: "k-pilih" }) + "</div>";
}

/* ---------- MATERI ---------- */
var materiSel = null;
/* contoh soal di ringkasan materi (v1.10): coba dulu, lalu buka pembahasan; tidak dicatat ke progres */
var MC = window.MATERI_CONTOH || {}, CT = {};
function contohItem(sub, k) {
  var c = (MC[sub] || [])[k]; if (!c) return null;
  if (c.gen) { var it = GEN[sub] ? genItem(sub, c.gen) : null; if (!it) return null; it.salah = it.salah || null; return it; }
  var tkp = !!c.skor;
  return { id: "CONTOH-" + sub + "-" + k, tes: tkp ? "TKP" : "TIU", sub: sub, stem: c.stem, opsi: c.opsi, kunci: tkp ? c.skor.indexOf(5) : c.kunci, skor: c.skor, salah: c.salah, bahas: c.bahas };
}
function contohCard(sub, k) {
  var c = MC[sub][k], it = contohItem(sub, k); if (!it) return "";
  var st = CT[sub + ":" + k] || {}, rev = !!st.rev, p = st.p == null ? null : st.p, h;
  h = '<div class="card contoh" data-sub="' + sub + '" data-k="' + k + '"><p class="muted small" style="margin:0 0 6px">Contoh ' + (k + 1) + (c.judul ? " · " + esc(c.judul) : "") + "</p>" + stemHTML(it) + optsHTML(it, { pilih: p, reveal: rev, act: "ct-pilih" });
  if (!rev) return h + '<div class="btns noprint"><button class="btn ghost sm" data-act="ct-buka">Lihat pembahasan tanpa menjawab</button></div></div>';
  if (it.tes === "TKP") h += '<div class="fb ' + (p != null && it.skor[p] >= 4 ? "ok" : "no") + '"><h3>' + (p == null ? "Pembahasan" : "Skor pilihanmu: " + it.skor[p] + " dari 5") + "</h3>";
  else h += '<div class="fb ' + (p === it.kunci ? "ok" : "no") + '"><h3>' + (p == null ? "Pembahasan — jawabannya " + LET[it.kunci] : p === it.kunci ? "Benar" : "Belum tepat — jawabannya " + LET[it.kunci]) + "</h3>";
  h += "<p>" + esc(it.bahas) + "</p>";
  if (c.cepat) h += '<div class="cepat"><p><b>' + (it.tes === "TKP" ? "Cara menilai" : "Cara cepat") + ":</b> " + esc(c.cepat) + "</p>" + (c.batas ? '<p class="muted small">Batasnya: ' + esc(c.batas) + "</p>" : "") + "</div>";
  return h + '<div class="btns noprint"><button class="btn ghost sm" data-act="ct-ulang">Coba lagi</button></div></div></div>';
}
function contohHTML(sub) {
  if (!MC[sub] || !MC[sub].length) return "";
  return '<div class="sec"><h2>Contoh soal</h2><p class="muted small" style="max-width:66ch">Coba jawab dulu, lalu baca pembahasan dan cara cepatnya. Jawaban di sini tidak dicatat ke progres.</p>' + MC[sub].map(function (c, k) { return contohCard(sub, k); }).join("") + "</div>";
}
function vMateri() {
  if (materiSel && M[materiSel]) return materiPage(materiSel);
  var h = '<h1>Ringkasan materi</h1><p class="muted" style="max-width:66ch">Ringkasan, contoh soal, dan cara cepat per sub-materi. Setiap sub-materi TIU dan TKP punya contoh soal yang bisa dicoba tanpa dicatat ke progres. Contoh angka dan kunci contoh soal diuji otomatis, dan setiap cara cepat ditulis bersama batasnya supaya tidak menyesatkan.</p>';
  ["TWK", "TIU", "TKP"].forEach(function (tes) {
    h += '<div class="sec"><h2>' + tes + '</h2><ul class="subs">' + K.subMateri[tes].map(function (s) { return "<li><div><b>" + esc(s.nama) + "</b> " + chipSub(s) + '<div class="meta">' + esc(s.ket) + '</div></div><div class="act">' + (M[s.id] ? '<button class="btn alt" data-act="materi" data-sub="' + s.id + '">Baca</button>' : '<span class="small muted">menyusul</span>') + "</div></li>"; }).join("") + "</ul></div>";
  });
  return h;
}
function isiMateri(x) {                                   // v1.18: isi materi berupa paragraf, daftar, tabel, atau linimasa
  if (x == null || x === "") return "";
  if (typeof x === "string") return "<p>" + esc(x) + "</p>";
  if (Array.isArray(x)) return x.map(isiMateri).join("");
  var j = x.judul ? '<p class="mjudul">' + esc(x.judul) + "</p>" : "";
  if (x.intinya) return '<p class="intinya"><b>Intinya:</b> ' + esc(x.intinya) + "</p>";
  if (x.daftar || x.urut) {
    var tag = x.urut ? "ol" : "ul";
    return j + "<" + tag + ' class="mlist">' + (x.daftar || x.urut).map(function (b) { return "<li>" + (Array.isArray(b) ? "<b>" + esc(b[0]) + "</b> " + esc(b[1]) : esc(b)) + "</li>"; }).join("") + "</" + tag + ">";
  }
  if (x.tabel) return j + '<div class="scroll"><table class="mtab' + (x.tabel.kolom.length > 2 ? " k3" : "") + '"><thead><tr>' + x.tabel.kolom.map(function (k) { return "<th>" + esc(k) + "</th>"; }).join("") + "</tr></thead><tbody>" +
    x.tabel.baris.map(function (r) { return "<tr>" + r.map(function (c, i) { return i ? '<td data-k="' + esc(x.tabel.kolom[i]) + '">' + esc(c) + "</td>" : "<td><b>" + esc(c) + "</b></td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  if (x.linimasa) return j + '<ol class="linimasa">' + x.linimasa.map(function (b) { return '<li><span class="lt">' + esc(b[0]) + '</span><span class="le">' + esc(b[1]) + "</span></li>"; }).join("") + "</ol>";
  if (x.catatan) return '<p class="note">' + esc(x.catatan) + "</p>";
  if (x.gambar) return j + '<div class="mgambar">' + (window.IKON_MATERI ? IKON_MATERI.buat(x.gambar) : "") + "</div>";   // v1.20: gambar penjelas buatan aplikasi sendiri (js/ikon-materi.js)
  return "";
}
function materiPage(id, pop) {
  var m = M[id], s = SUBS[id];
  var h = (pop ? "" : '<button class="btn ghost noprint" data-act="materi" data-sub="">← Semua materi</button><h1>' + esc(m.judul) + "</h1>") + (m.baru ? '<p>' + chip("baru 2026", "new") + " " + esc(m.baru) + "</p>" : m.format ? '<p>' + chip("format 2026", "new") + " " + esc(m.format) + "</p>" : "") + (typeof m.inti === "string" ? '<p style="max-width:70ch">' + esc(m.inti) + "</p>" : '<div class="minti">' + isiMateri(m.inti) + "</div>");
  if (m.bentuk) h += '<div class="sec"><h2>Bentuk soal yang mungkin keluar</h2><ul>' + m.bentuk.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" + (m.bentukCatatan ? '<p class="note">' + esc(m.bentukCatatan) + "</p>" : "") + "</div>";
  else if (m.bentukCatatan) h += '<p class="note">' + esc(m.bentukCatatan) + "</p>";
  h += '<div class="sec"><h2>' + esc(m.judulLangkah || "Langkah mengerjakan") + '</h2><ol class="steps">' + m.langkah.map(function (l) { var contoh = typeof l[2] === "string"; return "<li><h3>" + esc(l[0]) + "</h3>" + isiMateri(contoh ? l[1] : l.slice(1)) + (contoh && l[2] ? '<div class="ex">' + esc(l[2]) + '</div><p class="muted">' + esc(l[3]) + "</p>" : "") + "</li>"; }).join("") + "</ol>" + (m.hafalan ? '<p class="note" style="margin-top:14px">' + esc(m.hafalan) + "</p>" : "") + "</div>";
  if (m.tingkat) h += '<div class="sec"><h2>Bertahap dari Dasar ke Sulit</h2><p class="muted small" style="max-width:66ch">Level di sini sama dengan level soal latihan dan tryout. Kuasai satu level dulu sebelum pindah ke level berikutnya.</p>' +   // v1.17
    m.tingkat.map(function (t) { return '<div class="card tingkat"><h3 style="margin-top:0">' + chip(t.level, t.level === "Sulit" ? "warn" : t.level === "Menengah" ? "new" : "") + " " + esc(t.judul) + '</h3><ol class="steps">' + t.langkah.map(function (l) { return "<li><h3>" + esc(l[0]) + "</h3><p>" + esc(l[1]) + "</p></li>"; }).join("") + "</ol></div>"; }).join("") + "</div>";
  if (m.varian) h += '<div class="sec"><h2>' + esc(m.varian.judul) + "</h2>" + (m.varian.pengantar ? '<p class="muted small" style="max-width:66ch">' + esc(m.varian.pengantar) + "</p>" : "") +   // v1.19: varian soal (model ikon)
    '<div class="card tingkat"><ol class="steps">' + m.varian.langkah.map(function (l) { return "<li><h3>" + esc(l[0]) + "</h3>" + isiMateri(l.slice(1)) + "</li>"; }).join("") + "</ol></div>" +
    (m.varian.jebakan ? '<h3 style="margin:18px 0 8px">Jebakan model ikon</h3><ul class="jebak">' + m.varian.jebakan.map(function (j) { return "<li><b>" + esc(j[0]) + "</b>" + isiMateri(j[1]) + (j[2] ? '<p class="hindari"><b>Cara menghindari:</b> ' + esc(j[2]) + "</p>" : "") + "</li>"; }).join("") + "</ul>" : "") + "</div>";
  if (!pop) h += contohHTML(id);
  if (m.jebakan) h += '<div class="sec"><h2>' + esc(m.jebakanJudul || "Jebakan yang sering muncul") + "</h2>" + (m.jebakanPengantar ? '<p class="muted small" style="max-width:66ch">' + esc(m.jebakanPengantar) + "</p>" : "") + '<ul class="jebak">' + m.jebakan.map(function (j) { return "<li><b>" + esc(j[0]) + "</b>" + isiMateri(j[1]) + (j[2] ? '<p class="hindari"><b>Cara menghindari:</b> ' + esc(j[2]) + "</p>" : "") + "</li>"; }).join("") + "</ul></div>";   // v1.18
  if (m.kamus) h += '<div class="sec"><h2>Kamus jebakan</h2><p class="muted small" style="max-width:66ch">Label yang dipakai di awal alasan pilihan salah. Bila jawabanmu salah, cocokkan labelnya dengan baris di sini.</p>' + isiMateri(m.kamus) + "</div>";   // v1.18
  if (m.tips) h += '<div class="sec"><h2>Cara cepat dan batasnya</h2>' + m.tips.map(function (t) { return '<div class="card"><p style="margin:0 0 4px"><b>' + esc(t.tip) + '</b></p><p class="muted small" style="margin:0">Batasnya: ' + esc(t.batas) + "</p></div>"; }).join("") + "</div>";
  if (!pop && GEN[id] && GEN[id].v6) return h + '<div class="btns sec">' + ["Dasar", "Menengah", "Sulit"].map(function (t, k) { return '<button class="btn ' + (k ? "alt" : "red") + '" data-act="latih-lv" data-sub="' + id + '" data-lv="' + (k + 1) + '">Latihan ' + t.toLowerCase() + "</button>"; }).join("") + (GEN[id].v7 ? '<button class="btn alt" data-act="latih" data-sub="' + id + '" data-hots="1">Latihan model ikon</button>' : "") + "</div>";
  return pop ? h : h + '<div class="btns sec"><button class="btn red" data-act="latih" data-sub="' + id + '">Latihan ' + esc(s.nama.toLowerCase()) + "</button></div>";
}

/* ---------- LAPORAN ---------- */
var LAPC = "semua", LAPD = "", LAPS = "";                // cakupan laporan: semua | to:<id> | lat:<id> | rentang (dari LAPD sampai LAPS)
var MODE_LAT = { baru: 1, ulas: 1, ulang: 1 };
function sesiLat() { return S.sesi.filter(function (x) { return MODE_LAT[x.mode]; }); }
function adaHots(x) { return !!(x && x.det && x.det.some(function (d) { return /^(NAS|INT|BEL|EMP)-X\d/.test(d.id); })); }   // v1.18: paket TWK berisi soal kasus HOTS
function adaIkon(x) { return !!(x && x.det && x.det.some(function (d) { return /^GFI_/.test(d.id); })); }   // v1.19: paket TIU berisi soal model ikon
function catatanHots(a, b) {
  if (adaHots(a) === adaHots(b)) return "";
  return " TWK di " + namaSesi(adaHots(a) ? a : b) + " memuat lebih banyak soal kasus (versi 1.18), jadi selisih nilai TWK sebagian disebabkan bentuk soalnya." + (adaIkon(a) !== adaIkon(b) ? " Paket itu juga memuat 1 soal analogi gambar model ikon di TIU (versi 1.19)." : "");
}
function namaSesi(x) { return x.mode === "diag" ? "Diagnostik" : x.mode === "demo" ? "Demo" : "Tryout " + x.paket.slice(2); }
function cakupanBar() {
  var tos = S.sesi.filter(function (x) { return x.det && x.mode !== "demo"; }), lat = sesiLat();
  var o = [["semua", "Semua data (ringkasan progres)"]];
  tos.forEach(function (x) { o.push(["to:" + x.id, namaSesi(x) + " · " + tgl(x.selesai) + " · nilai " + x.skor.total]); });
  lat.map(function (x, i) { return ["lat:" + x.id, "Latihan #" + (i + 1) + " · " + (SUBS[x.sub] ? SUBS[x.sub].nama : "ulasan campuran") + " · " + tgl(x.selesai) + " · " + x.benar + "/" + x.n]; }).reverse().slice(0, 60).forEach(function (a) { o.push(a); });
  o.push(["rentang", "Latihan dalam rentang tanggal …"]);
  var h = '<div class="card noprint cakupan"><label class="f" for="lap-cak">Cakupan laporan</label><select id="lap-cak">' + o.map(function (a) { return '<option value="' + esc(a[0]) + '"' + (a[0] === LAPC ? " selected" : "") + ">" + esc(a[1]) + "</option>"; }).join("") + "</select>";
  if (LAPC === "rentang") h += '<div class="g2" style="margin-top:10px"><div><label class="f" for="lap-dari">Dari</label><input type="date" id="lap-dari" value="' + esc(LAPD) + '"></div><div><label class="f" for="lap-sampai">Sampai</label><input type="date" id="lap-sampai" value="' + esc(LAPS) + '"></div></div>';
  return h + '<p class="small muted" style="margin:8px 0 0">Pilih dulu cakupannya, lalu tekan Cetak, Salin, atau Unduh laporan. Yang tercetak hanya isi di bawah ini.</p>' +
    '<p class="small" style="margin:8px 0 0">Kumpulkan file laporan (.json) dari waktu ke waktu, lalu lihat simpulan progresmu di <button class="btn sm alt" data-act="go" data-h="unggah">Unggah laporan</button></p></div>';
}
function kepalaLaporan(judul) {
  var p = S.profil || {};
  return '<div class="qhead"><span>Dibuat ' + tgl(now()) + '</span><span class="btns noprint"><button class="btn alt" data-act="r-print">Cetak / simpan PDF</button><button class="btn alt" data-act="r-copy">Salin ringkasan</button><button class="btn alt" data-act="r-json">Unduh laporan (.json)</button></span></div><h1>' + esc(judul) + (p.nama ? " — " + esc(p.nama) : "") + "</h1>";
}
function cakupanSesi() { var id = LAPC.slice(LAPC.indexOf(":") + 1); return S.sesi.filter(function (x) { return x.id === id; })[0]; }
function latDalamRentang() {
  var a = LAPD ? new Date(LAPD + "T00:00:00").getTime() : 0, b = LAPS ? new Date(LAPS + "T23:59:59").getTime() : Infinity;
  return sesiLat().filter(function (x) { return x.selesai >= a && x.selesai <= b; });
}
function vLaporan() {
  var bar = cakupanBar();
  if (LAPC.indexOf("to:") === 0 && cakupanSesi()) return bar + laporanTO(cakupanSesi());
  if (LAPC.indexOf("lat:") === 0 && cakupanSesi()) return bar + laporanLat([cakupanSesi()], "Laporan latihan");
  if (LAPC === "rentang") return bar + laporanLat(latDalamRentang(), "Laporan latihan " + (LAPD ? tgl(new Date(LAPD + "T00:00:00").getTime()) : "awal") + " – " + (LAPS ? tgl(new Date(LAPS + "T00:00:00").getTime()) : "sekarang"));
  LAPC = "semua"; return cakupanBar() + laporanSemua();
}
function rekapSub(det) {
  var o = {}; det.forEach(function (d) { var it = getItem(d.id); if (!it) return; var x = o[it.sub] || (o[it.sub] = { n: 0, s: 0, ms: 0, salah: [] }); x.n++; x.s += d.s; x.ms += d.ms; if (it.tes === "TKP" ? d.s <= 3 : d.s < 5) x.salah.push(d); });
  return o;
}
function laporanTO(x) {
  var h = kepalaLaporan("Laporan " + namaSesi(x)), t = target(), pg = pgOf(x.jenis).perTes, nomor = {};
  x.det.forEach(function (d, i) { nomor[d.id] = i + 1; });
  h += '<p class="muted">' + tgl(x.selesai) + " · " + x.n + " soal · waktu dipakai " + mmss(x.selesai - x.mulai) + "</p>";
  if (x.mode === "to") {
    var l = lulusPG(x.skor, x.jenis), sebelum = resmiTO().filter(function (y) { return y.selesai < x.selesai; }).pop();
    h += '<div class="g3"><div class="card"><div class="muted small">Nilai total</div><div class="big">' + x.skor.total + '</div><div class="small muted">' + esc(l.t) + (sebelum ? " · " + (x.skor.total >= sebelum.skor.total ? "+" : "") + (x.skor.total - sebelum.skor.total) + " dari tryout sebelumnya" : "") + "</div></div>" +
      ["TWK", "TIU", "TKP"].map(function (k) { return '<div class="card"><div class="muted small">' + k + '</div><div class="big">' + x.skor[k] + '</div><div class="small muted">ambang ' + (pg ? pg[k] : "-") + (t[k] ? " · target " + t[k] : "") + "</div></div>"; }).join("") + "</div>";
    h += '<p class="note">' + posisi(x.skor.total) + "</p>" + peluangHTML(x);
  }
  var r = rekapSub(x.det);
  h += '<div class="sec"><h2>Per sub-materi</h2><table class="stack"><thead><tr><th>Sub-materi</th><th class="n">Hasil</th><th class="n">Detik/soal</th><th>Nomor yang salah / skor ≤ 3</th></tr></thead><tbody>' + ORDER.filter(function (k) { return r[k]; }).map(function (k) {
    var o = r[k], tkp = SUBS[k].tes === "TKP";
    return "<tr><td>" + SUBS[k].tes + " · " + esc(SUBS[k].nama) + (SUBS[k].baru ? " " + chip("baru 2026", "new") : "") + '</td><td class="n">' + (tkp ? "skor " + o.s + "/" + o.n * 5 : o.s / 5 + "/" + o.n) + '</td><td class="n">' + Math.round(o.ms / o.n / 1000) + "</td><td>" + (o.salah.length ? o.salah.map(function (d) { return nomor[d.id]; }).join(", ") : "—") + "</td></tr>";
  }).join("") + "</tbody></table></div>";
  return h;
}
function laporanLat(list, judul) {
  var h = kepalaLaporan(judul);
  if (!list.length) return h + '<p class="muted">Tidak ada sesi latihan dalam cakupan ini.</p>';
  var per = {}, N = 0, B = 0, MS = 0;
  list.forEach(function (x) { var k = x.sub || "_campur", o = per[k] || (per[k] = { n: 0, b: 0, ms: 0, sesi: 0 }); o.n += x.n; o.b += x.benar; o.ms += x.ms || 0; o.sesi++; N += x.n; B += x.benar; MS += x.ms || 0; });
  h += '<p class="muted">' + list.length + " sesi · " + N + " soal · " + B + " benar (" + pct(B, N) + "%) · rata-rata " + Math.round(MS / Math.max(1, N) / 1000) + " detik per soal</p>";
  h += '<div class="sec"><h2>Per sub-materi</h2><table class="stack"><thead><tr><th>Sub-materi</th><th class="n">Sesi</th><th class="n">Soal</th><th class="n">Benar*</th><th class="n">Detik/soal</th></tr></thead><tbody>' + ORDER.concat(["_campur"]).filter(function (k) { return per[k]; }).map(function (k) {
    var o = per[k]; return "<tr><td>" + (SUBS[k] ? SUBS[k].tes + " · " + esc(SUBS[k].nama) + (SUBS[k].baru ? " " + chip("baru 2026", "new") : "") : "Ulasan campuran") + '</td><td class="n">' + o.sesi + '</td><td class="n">' + o.n + '</td><td class="n">' + o.b + " (" + pct(o.b, o.n) + '%)</td><td class="n">' + Math.round(o.ms / Math.max(1, o.n) / 1000) + "</td></tr>";
  }).join("") + '</tbody></table><p class="small muted">* Untuk TKP, "benar" berarti memilih jawaban berskor 4 atau 5.</p></div>';
  h += '<div class="sec"><h2>Daftar sesi</h2><table class="stack"><thead><tr><th>Tanggal</th><th>Sub-materi</th><th class="n">Hasil</th></tr></thead><tbody>' + list.map(function (x) { return "<tr><td>" + tgl(x.selesai) + "</td><td>" + (SUBS[x.sub] ? esc(SUBS[x.sub].nama) : "Ulasan campuran") + (x.mode === "ulas" ? " (ulasan)" : x.mode === "ulang" ? " (ulang yang salah)" : "") + '</td><td class="n">' + x.benar + "/" + x.n + "</td></tr>"; }).join("") + "</tbody></table></div>";
  return h;
}
function laporanSemua() {
  var p = S.profil || {}, t = target(), tos = resmiTO(), totalJ = ORDER.reduce(function (x, k) { return x + (S.stat[k] ? S.stat[k].n : 0); }, 0);
  var h = '<div class="qhead"><span>Dibuat ' + tgl(now()) + '</span><span class="btns noprint"><button class="btn alt" data-act="r-print">Cetak / simpan PDF</button><button class="btn alt" data-act="r-copy">Salin ringkasan</button><button class="btn alt" data-act="r-json">Unduh laporan (.json)</button></span></div>';
  h += "<h1>Laporan progres" + (p.nama ? " — " + esc(p.nama) : "") + "</h1>";
  h += '<div class="g3"><div class="card"><div class="muted small">Target total</div><div class="big">' + t.total + '</div><div class="small muted">TWK ' + (t.TWK || "—") + " · TIU " + t.TIU + " · TKP " + (t.TKP || "—") + '</div></div><div class="card"><div class="muted small">Tryout terakhir</div><div class="big">' + (tos.length ? tos[tos.length - 1].skor.total : "—") + '</div><div class="small muted">' + (tos.length ? lulusPG(tos[tos.length - 1].skor, tos[tos.length - 1].jenis).t : "belum ada") + '</div></div><div class="card"><div class="muted small">Soal dikerjakan</div><div class="big">' + totalJ + '</div><div class="small muted">' + Object.keys(S.review).length + " di antrean ulasan</div></div></div>";
  var pr = prioritas().filter(function (x) { return x.skor > 0; }).slice(0, 3);
  h += '<div class="sec"><h2>Fokus minggu ini</h2>' + (pr.length ? "<ol>" + pr.map(function (x) { return "<li><b>" + esc(SUBS[x.sub].nama) + "</b>: " + esc(x.alasan) + ".</li>"; }).join("") + "</ol>" : '<p class="muted">Belum ada sub-materi yang tertinggal dari target, atau datanya belum cukup (minimal 10 jawaban per sub-materi).</p>') + "</div>";
  h += '<div class="sec"><h2>Per sub-materi</h2><table class="stack"><thead><tr><th>Sub-materi</th><th class="n">Jawaban</th><th class="n">Akurasi 20 terakhir</th><th class="n">Detik/soal</th><th>Status</th></tr></thead><tbody>' + ORDER.map(function (k) {
    var st = S.stat[k], ss = statusSub(k), tkp = SUBS[k].tes === "TKP";
    return "<tr><td>" + SUBS[k].tes + " · " + esc(SUBS[k].nama) + '</td><td class="n">' + (st ? st.n : 0) + '</td><td class="n">' + (st ? (tkp ? fmt(avg(st.rec) * 5, 1) + " / 5" : Math.round(avg(st.rec) * 100) + "%") : "—") + '</td><td class="n">' + (st ? Math.round(st.ms / st.n / 1000) : "—") + "</td><td>" + chip(ss.t, ss.k) + "</td></tr>";
  }).join("") + '</tbody></table><p class="small muted">Status membandingkan akurasimu dengan akurasi yang dibutuhkan target per tes (misal TIU ' + t.TIU + "/175 ≈ " + Math.round(t.TIU / 1.75) + "% benar). Patokan ini buatan aplikasi, bukan aturan resmi. Rata-rata waktu SKD sekitar 55 detik per soal.</p></div>";
  if (tos.length) h += '<div class="sec"><h2>Riwayat tryout</h2><table class="stack"><thead><tr><th>Tanggal</th><th>Paket</th><th class="n">TWK</th><th class="n">TIU</th><th class="n">TKP</th><th class="n">Total</th></tr></thead><tbody>' + tos.map(function (s) { return "<tr><td>" + tgl(s.selesai) + "</td><td>Tryout " + s.paket.slice(2) + '</td><td class="n">' + s.skor.TWK + '</td><td class="n">' + s.skor.TIU + '</td><td class="n">' + s.skor.TKP + '</td><td class="n"><b>' + s.skor.total + "</b></td></tr>"; }).join("") + "</tbody></table></div>";
  var nl = (S.lapor || []).length;
  h += '<div class="sec card noprint"><h2>Laporan soal</h2>' + (nl ? '<p>' + nl + ' soal kamu tandai bermasalah. Salin daftarnya lalu kirim ke pengelola aplikasi (misalnya lewat GitHub Issues atau pesan langsung) supaya bisa diperiksa dan diperbaiki.</p><ul class="small">' + S.lapor.slice(-5).reverse().map(function (x) { return '<li>' + esc(x.id) + ' — ' + esc(x.alasan) + '</li>'; }).join('') + '</ul><div class="btns"><button class="btn" data-act="lapor-salin">Salin laporan soal</button><button class="btn alt" data-act="lapor-hapus">Kosongkan daftar</button></div>' : '<p class="muted">Belum ada. Jika menemukan kunci yang keliru atau pembahasan yang membingungkan, tekan <b>Laporkan soal</b> di bawah pembahasannya.</p>') + '</div>';
  var nj = Object.keys(dataJawaban().j).length;
  h += '<div class="sec card noprint"><h2>Bantu menguji soal</h2><p>Pengecoh yang baik dipilih sebagian peserta. Pengecoh yang tidak pernah dipilih siapa pun perlu diganti, dan itu hanya bisa diketahui dari jawaban orang sungguhan. Kirim file ini ke pengelola aplikasi bila kamu bersedia.</p><p class="small muted">Isinya hanya nomor soal dan pilihan jawaban pertamamu (' + nj + ' soal). Tidak ada nama, target, skor, atau catatan waktu.</p><div class="btns"><button class="btn" data-act="j-unduh"' + (nj ? "" : " disabled") + '>Unduh data jawaban</button></div></div>';
  h += '<div class="sec card noprint"><h2>Cadangan data</h2><p>Progres hanya tersimpan di browser ini. Simpan cadangan supaya bisa dipindah ke perangkat lain atau dipulihkan kalau riwayat browser terhapus.</p><div class="btns"><button class="btn" data-act="b-unduh">Unduh cadangan</button><button class="btn alt" data-act="b-salin">Salin kode cadangan</button><button class="btn alt" data-act="b-pulih">Pulihkan</button><button class="btn ghost" data-act="b-reset">Hapus semua data</button></div>' + (storageOK ? "" : '<p class="note red">Browser ini tidak mengizinkan penyimpanan, jadi progres hilang saat halaman ditutup. Pakai cadangan.</p>') + "</div>";
  return h;
}
/* v1.20: data jawaban tanpa identitas untuk menilai pengecoh. Isinya hanya nomor soal, pilihan pertama (-1 = kosong),
   dan versi aplikasi saat soal itu pertama dikerjakan; soal buatan generator disertai seed-nya supaya bisa dibuat ulang. */
function dataJawaban() {
  var j = {}, gen = {};
  resmiTO().forEach(function (s) { (s.det || []).forEach(function (d) { if (!own(j, d.id)) j[d.id] = [d.p == null ? -1 : d.p, s.versi || ""]; }); });
  Object.keys(S.hist).forEach(function (id) { var h = S.hist[id]; if (h && h.p1 != null) j[id] = [h.p1, h.v1 || ""]; });
  Object.keys(j).forEach(function (id) { if (S.gen[id]) gen[id] = S.gen[id]; });
  return { format: "latihskd26-jawaban", v: 1, app: VERSI, j: j, gen: gen };
}
function ringkasTeks() {
  if (LAPC !== "semua") {                                // laporan bercakupan: salin persis yang tampil, tanpa tombol dan pilihan cakupan
    var v = document.getElementById("view"); if (!v) return "";
    var c = v.cloneNode(true); c.querySelectorAll(".noprint").forEach(function (n) { n.remove(); });
    c.style.cssText = "position:absolute;left:-10000px;top:0;width:800px"; document.body.appendChild(c);
    var t = c.innerText.replace(/\t/g, " | ").replace(/\n{3,}/g, "\n\n").trim(); c.remove(); return t;
  }
  var t = target(), tos = resmiTO(), L = [];
  L.push("LAPORAN LATIHAN SKD 2026" + (S.profil && S.profil.nama ? " — " + S.profil.nama : ""), "Tanggal: " + tgl(now()), "Target: " + t.total + " (TWK " + (t.TWK || "-") + ", TIU " + t.TIU + ", TKP " + (t.TKP || "-") + ")", "");
  if (tos.length) { L.push("Tryout:"); tos.forEach(function (s) { L.push("- " + tgl(s.selesai) + " Tryout " + s.paket.slice(2) + ": " + s.skor.total + " (TWK " + s.skor.TWK + ", TIU " + s.skor.TIU + ", TKP " + s.skor.TKP + ") " + lulusPG(s.skor, s.jenis).t); }); L.push(""); }
  L.push("Per sub-materi:");
  ORDER.forEach(function (k) { var st = S.stat[k]; if (!st) return; L.push("- " + SUBS[k].nama + ": " + st.n + " jawaban, akurasi " + (SUBS[k].tes === "TKP" ? fmt(avg(st.rec) * 5, 1) + "/5" : Math.round(avg(st.rec) * 100) + "%") + ", " + Math.round(st.ms / st.n / 1000) + " detik/soal — " + statusSub(k).t); });
  var pr = prioritas().filter(function (x) { return x.skor > 0; }).slice(0, 3);
  if (pr.length) { L.push("", "Fokus:"); pr.forEach(function (x) { L.push("- " + SUBS[x.sub].nama + ": " + x.alasan); }); }
  return L.join("\n");
}

/* ---------- UNDUH DAN UNGGAH LAPORAN (ringkasan pribadi) ----------
   Unduh: sesi dalam cakupan laporan disimpan sebagai .json. Unggah: satu atau beberapa file laporan atau cadangan
   dibaca di browser ini saja, digabung (sesi yang sama dihitung sekali), lalu diringkas. Data tersimpan tidak berubah.
   Isi file dianggap tidak tepercaya: hanya kolom yang dikenal yang diambil, angkanya dibatasi, teks ditampilkan lewat esc(). */
function laporanData() {
  var list = LAPC.indexOf("to:") === 0 || LAPC.indexOf("lat:") === 0 ? [cakupanSesi()].filter(Boolean) : LAPC === "rentang" ? latDalamRentang() : S.sesi.filter(function (x) { return x.mode !== "demo"; });
  var sub = {}; list.forEach(function (x) { (x.det || []).forEach(function (d) { var g = S.gen[d.id]; if (g) sub[d.id] = g[0]; }); });
  var p = S.profil || {};
  return { format: "latihskd26-laporan", v: 1, app: VERSI, dibuat: now(), cakupan: LAPC === "semua" || LAPC === "rentang" ? LAPC : LAPC.split(":")[0], profil: { nama: p.nama || "", jenis: p.jenis || "umum" }, target: target(), sesi: list, sub: sub };
}
var UP = null, UP_GABUNG = false, BATAS_FILE = 5 * 1048576, BATAS_JUMLAH = 40;
var PREFIX_SUB = [["GD", "deret_angka"], ["GFS", "serial"], ["GFA", "analogi_gambar"], ["GFM", "penalaran_matriks"], ["GAN", "analitis"], ["GSL", "silogisme"], ["GBH", "berhitung"], ["GPK", "perbandingan_kuantitatif"], ["GSC", "soal_cerita"]];
function own(o, k) { return o != null && typeof o === "object" && Object.prototype.hasOwnProperty.call(o, k); }
function subDari(id, peta) {                                 // sub-materi sebuah soal: bank tulisan tangan, peta dari file, lalu awalan id
  var it = B.get(id); if (it) return it.sub;
  if (own(peta, id) && typeof peta[id] === "string" && own(SUBS, peta[id])) return peta[id];
  for (var i = 0; i < PREFIX_SUB.length; i++) if (id.indexOf(PREFIX_SUB[i][0]) === 0) return PREFIX_SUB[i][1];
  return null;
}
function angka(v, a, b) { v = +v; return isFinite(v) && v >= a && v <= b ? v : null; }
function bersihSesi(s, peta) {
  if (!s || typeof s !== "object") return null;
  var id = typeof s.id === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(s.id) ? s.id : null, mode = ["to", "diag", "baru", "ulas", "ulang"].indexOf(s.mode) >= 0 ? s.mode : null;
  var sel = angka(s.selesai, Date.UTC(2025, 0, 1), now() + 2 * DAY); if (!id || !mode || sel == null) return null;
  var o = { id: id, mode: mode, selesai: sel, mulai: angka(s.mulai, 0, sel) || sel };
  if (mode === "to" || mode === "diag") {
    if (mode === "to" && (typeof s.paket !== "string" || !/^to[1-9]$/.test(s.paket))) return null;
    var sk = s.skor || {}, tw = angka(sk.TWK, 0, 150), ti = angka(sk.TIU, 0, 175), tk = angka(sk.TKP, 0, 225);
    if (tw == null || ti == null || tk == null) return null;
    o.paket = mode === "to" ? s.paket : "diag"; o.skor = { TWK: tw, TIU: ti, TKP: tk, total: tw + ti + tk };
    o.jenis = typeof s.jenis === "string" && own(K.pg, s.jenis) ? s.jenis : "umum";
    o.det = (Array.isArray(s.det) ? s.det : []).slice(0, 200).map(function (d) {
      if (!d || typeof d.id !== "string" || d.id.length > 320 || !/^[A-Za-z0-9_.\-]+$/.test(d.id)) return null;
      var sc = angka(d.s, 0, 5); if (sc == null) return null;
      return { id: d.id, s: sc, ms: angka(d.ms, 0, 36e5) || 0, sub: subDari(d.id, peta) };
    }).filter(Boolean);
    o.n = o.det.length || angka(s.n, 1, 200) || 0;
  } else {
    var n = angka(s.n, 1, 500), b = angka(s.benar, 0, 500); if (n == null || b == null || b > n || Math.round(n) !== n || Math.round(b) !== b) return null;
    o.sub = typeof s.sub === "string" && own(SUBS, s.sub) ? s.sub : null; o.n = n; o.benar = b; o.ms = angka(s.ms, 0, 864e5) || 0;
    if (o.sub && SUBS[o.sub].tes === "TKP") { var sk2 = angka(s.skor, n, 5 * n); if (sk2 != null) o.skor = sk2; }
  }
  return o;
}
function bacaFileLaporan(nama, teks) {
  var o; try { o = JSON.parse(teks); } catch (e) { return { nama: nama, err: "bukan file JSON" }; }
  if (!o || typeof o !== "object") return { nama: nama, err: "isinya tidak dikenali" };
  var jenis = o.format === "latihskd26-laporan" && o.v === 1 ? "laporan" : o.v === 1 && own(o, "hist") && Array.isArray(o.sesi) ? "cadangan" : null;
  if (!jenis || !Array.isArray(o.sesi)) return { nama: nama, err: "bukan file laporan atau cadangan Latih SKD" };
  var peta = jenis === "laporan" && o.sub && typeof o.sub === "object" ? o.sub : Object.create(null);
  if (jenis === "cadangan" && o.gen && typeof o.gen === "object") Object.keys(o.gen).slice(0, 20000).forEach(function (k) { var g = o.gen[k]; if (Array.isArray(g) && typeof g[0] === "string") peta[k] = g[0]; });
  var sesi = o.sesi.slice(0, 5000).map(function (s) { return bersihSesi(s, peta); }).filter(Boolean);
  var pr = o.profil, namaP = pr && typeof pr.nama === "string" ? pr.nama.trim().slice(0, 60) : "";
  var tg = jenis === "laporan" && o.target && typeof o.target === "object" ? { TWK: angka(o.target.TWK, 0, 150), TIU: angka(o.target.TIU, 0, 175), TKP: angka(o.target.TKP, 0, 225), total: angka(o.target.total, 0, 550) } : null;
  return { nama: nama, jenis: jenis, sesi: sesi, dibuang: o.sesi.length - sesi.length, profil: namaP, target: tg && tg.total ? tg : null, dibuat: angka(o.dibuat, 0, now() + 2 * DAY) };
}
function bacaUnggahan(files) {
  var list = [].slice.call(files || []), hasil = [], sisa = list.length;
  if (!sisa) { toast("Pilih minimal satu file"); return; }
  if (list.length > BATAS_JUMLAH) { toast("Paling banyak " + BATAS_JUMLAH + " file sekali unggah"); return; }
  list.forEach(function (f, i) {
    if (f.size > BATAS_FILE) { hasil[i] = { nama: f.name, err: "lebih dari 5 MB" }; if (!--sisa) selesai(); return; }
    var r = new FileReader();
    r.onload = function () { hasil[i] = bacaFileLaporan(f.name, String(r.result)); if (!--sisa) selesai(); };
    r.onerror = function () { hasil[i] = { nama: f.name, err: "tidak bisa dibaca" }; if (!--sisa) selesai(); };
    r.readAsText(f);
  });
  function selesai() { UP = { files: hasil }; render(false); var el = document.getElementById("u-hasil"); if (el) el.scrollIntoView({ block: "start" }); }
}
function gabungUnggahan(files, ikutLokal) {
  var ok = files.filter(function (f) { return !f.err; }), peta = Object.create(null), sesi = [], nama = Object.create(null), tgt = null;
  if (ikutLokal) ok = ok.concat([{ nama: "data di browser ini", sesi: S.sesi.map(function (s) { var g = {}; (s.det || []).forEach(function (d) { if (S.gen[d.id]) g[d.id] = S.gen[d.id][0]; }); return bersihSesi(s, g); }).filter(Boolean), profil: S.profil && S.profil.nama ? S.profil.nama.trim() : "" }]);
  ok.forEach(function (f) { if (f.profil) nama[f.profil.toLowerCase()] = f.profil; f.sesi.forEach(function (s) { if (!peta[s.id]) { peta[s.id] = 1; sesi.push(s); } }); if (f.target && (!tgt || (f.dibuat || 0) > (tgt.t || 0))) tgt = { v: f.target, t: f.dibuat || 0 }; });
  sesi.sort(function (a, b) { return a.selesai - b.selesai; });
  return { sesi: sesi, nama: Object.keys(nama).map(function (k) { return nama[k]; }), target: tgt ? tgt.v : null, nFile: ok.length };
}
function ringkasUnggahan(G) {
  var t = G.target || target(), sesi = G.sesi, tos = resmiTO(sesi), tanpaSkor = 0;
  var per = {}; ORDER.forEach(function (k) { per[k] = { ev: [] }; });                 // kejadian per sub-materi: {t, n, b}
  sesi.forEach(function (x) {
    if (x.det) { var g = {}; x.det.forEach(function (d) { if (!d.sub || !per[d.sub]) return; var tkp = SUBS[d.sub].tes === "TKP", o = g[d.sub] || (g[d.sub] = { t: x.selesai, n: 0, b: 0, ms: 0 }); o.n++; o.b += tkp ? d.s / 5 : (d.s === 5 ? 1 : 0); o.ms += d.ms; }); Object.keys(g).forEach(function (k) { per[k].ev.push(g[k]); }); }
    else if (x.sub && per[x.sub]) {
      if (SUBS[x.sub].tes !== "TKP") per[x.sub].ev.push({ t: x.selesai, n: x.n, b: x.benar, ms: x.ms });
      else if (x.skor != null) per[x.sub].ev.push({ t: x.selesai, n: x.n, b: x.skor / 5, ms: x.ms });
      else tanpaSkor++;                                   // sesi TKP sebelum v1.4 belum mencatat skor 1–5
    }
  });
  var butuh = { TWK: t.TWK ? t.TWK / 150 : null, TIU: t.TIU ? t.TIU / 175 : null, TKP: t.TKP ? t.TKP / 225 : null };
  ORDER.forEach(function (k) {
    var o = per[k], N = 0, Bn = 0, MS = 0; o.ev.sort(function (a, b) { return a.t - b.t; }); o.ev.forEach(function (e) { N += e.n; Bn += e.b; MS += e.ms; });
    o.n = N; o.acc = N ? Bn / N : null; o.dps = N ? MS / N / 1000 : null; o.butuh = butuh[SUBS[k].tes];
    var c = 0, a = { n: 0, b: 0 }, z = { n: 0, b: 0 }; o.ev.forEach(function (e) { var k = c + e.n / 2 <= N / 2 ? a : z; k.n += e.n; k.b += e.b; c += e.n; });   // paruh awal dan akhir menurut waktu
    o.tren = a.n >= 10 && z.n >= 10 ? z.b / z.n - a.b / a.n : null; o.awal = a; o.akhir = z;
  });
  // tryout: percobaan pertama tiap paket dipakai untuk melihat perkembangan; paket ulangan ditandai
  var dilihat = {}, pertama = tos.filter(function (x) { var u = !dilihat[x.paket]; dilihat[x.paket] = 1; x._ulang = !u; return u; });
  var hari = {}; sesi.forEach(function (x) { hari[new Date(x.selesai).toDateString()] = 1; });
  return { t: t, sesi: sesi, tos: tos, pertama: pertama, per: per, hariAktif: Object.keys(hari).length, awal: sesi.length ? sesi[0].selesai : null, akhir: sesi.length ? sesi[sesi.length - 1].selesai : null,
    nSoal: sesi.reduce(function (s, x) { return s + (x.det ? x.det.length : x.n || 0); }, 0), nLat: sesi.filter(function (x) { return !x.det; }).length, tanpaSkor: tanpaSkor };
}
function simpulanUnggahan(R) {
  var L = [], pr = ORDER.filter(function (k) { var o = R.per[k]; return o.n >= 10 && o.butuh != null; }).map(function (k) { var o = R.per[k]; return { k: k, gap: o.butuh - o.acc, o: o }; });
  if (R.tos.length) {
    var x = R.tos[R.tos.length - 1], l = lulusPG(x.skor, x.jenis);
    L.push("Tryout terakhir (" + namaSesi(x) + ", " + tgl(x.selesai) + "): nilai " + x.skor.total + " — " + l.t.toLowerCase() + (x._ulang ? ". Paket ini pernah dikerjakan, jadi nilainya cenderung lebih tinggi dari kemampuan sebenarnya" : "") + ".");
    if (R.pertama.length >= 2) {
      var a = R.pertama[0], b = R.pertama[R.pertama.length - 1], d = b.skor.total - a.skor.total, sd = Math.sqrt(Math.pow(seTO(a).total, 2) + Math.pow(seTO(b).total, 2));
      L.push("Dari " + namaSesi(a) + " (" + a.skor.total + ") ke " + namaSesi(b) + " (" + b.skor.total + "): " + (d >= 0 ? "+" : "") + d + ". " + (Math.abs(d) < sd ? "Selisih ini masih dalam batas kebetulan (±" + Math.round(sd) + "), jadi belum bisa disebut naik atau turun." : d > 0 ? "Selisihnya lebih besar dari batas kebetulan (±" + Math.round(sd) + "), jadi kemungkinan kemajuan nyata." : "Selisihnya lebih besar dari batas kebetulan (±" + Math.round(sd) + "), jadi kemungkinan penurunan nyata. Cek kurang tidur, waktu, atau sub-materi yang jarang dilatih.") + " Tingkat kesulitan antarpaket belum disetarakan, jadi bandingkan juga per sub-materi di bawah." + catatanHots(a, b));
    } else L.push("Baru ada satu paket tryout. Kerjakan paket lain untuk melihat perkembangan; mengulang paket yang sama tidak bisa dipakai mengukur kemajuan.");
  } else L.push("Belum ada tryout dalam data ini. Tanpa tryout, perkiraan nilai SKD belum bisa dibuat; ringkasan di bawah hanya dari latihan.");
  var lemah = pr.filter(function (x) { return x.gap > 0.05; }).sort(function (a, b) { return b.gap - a.gap; }).slice(0, 3);
  if (lemah.length) L.push("Paling perlu didahulukan: " + lemah.map(function (x) { return SUBS[x.k].nama + " (" + nilaiSub(x.k, x.o.acc) + ", butuh sekitar " + nilaiSub(x.k, x.o.butuh) + ")"; }).join("; ") + ".");
  else if (pr.length) L.push("Tidak ada sub-materi dengan data cukup yang tertinggal jauh dari kebutuhan targetmu.");
  var naik = ORDER.filter(function (k) { return R.per[k].tren != null && R.per[k].tren >= 0.1; }), turun = ORDER.filter(function (k) { return R.per[k].tren != null && R.per[k].tren <= -0.1; });
  var ket = function (k) { var o = R.per[k]; return SUBS[k].nama + " (" + nilaiSub(k, o.awal.b / o.awal.n) + " → " + nilaiSub(k, o.akhir.b / o.akhir.n) + ")"; };
  if (naik.length) L.push("Membaik dari paruh awal ke paruh akhir jawabanmu: " + naik.map(ket).join(", ") + ".");
  if (turun.length) L.push("Menurun dari paruh awal ke paruh akhir jawabanmu: " + turun.map(ket).join(", ") + ". Ulangi ringkasan materinya dan cek jebakan yang sering muncul.");
  var nT = 0, msT = 0; ORDER.forEach(function (k) { var o = R.per[k]; if (o.n) { nT += o.n; msT += o.dps * o.n; } });
  if (nT >= 30) { var dps = msT / nT; L.push("Rata-rata " + Math.round(dps) + " detik per soal. " + (dps > 60 ? "Lebih lambat dari tempo SKD (sekitar 55 detik per soal); latihan kilat dan batas waktu per sesi bisa membantu." : "Masih dalam tempo SKD (sekitar 55 detik per soal).")); }
  var kosong = ORDER.filter(function (k) { return !R.per[k].n; });
  if (kosong.length) L.push("Belum ada data untuk " + kosong.length + " sub-materi: " + kosong.map(function (k) { return SUBS[k].nama; }).join(", ") + ".");
  return L;
}
function nilaiSub(k, v) { return SUBS[k].tes === "TKP" ? fmt(v * 5, 1) + "/5" : Math.round(v * 100) + "%"; }
function vUnggah() {
  var h = '<button class="btn ghost noprint" data-act="go" data-h="laporan">← Laporan</button><h1 class="noprint">Unggah laporan</h1>' +
    '<div class="card noprint"><p style="margin-top:0">Pilih file laporan (.json) yang pernah kamu unduh dari menu Laporan, atau file cadangan. Boleh beberapa file sekaligus; sesi yang sama hanya dihitung sekali.</p>' +
    '<p class="small muted">File dibaca di browser ini saja dan tidak dikirim ke mana pun. Data latihanmu di sini tidak berubah. Ringkasan ini untuk satu orang, jadi pilih file milikmu sendiri.</p>' +
    '<label class="f" for="u-file">File laporan atau cadangan</label><input type="file" id="u-file" accept=".json,application/json" multiple>' +
    '<label class="check" style="margin-top:10px"><input type="checkbox" id="u-lokal"' + (UP_GABUNG ? " checked" : "") + '><span>Gabungkan juga dengan data di browser ini</span></label></div>';
  if (!UP) return h;
  var bad = UP.files.filter(function (f) { return f.err; }), good = UP.files.filter(function (f) { return !f.err; });
  h += '<div id="u-hasil" class="sec"><div class="card noprint"><h3 style="margin-top:0">File yang dibaca</h3>' + (UP.files.length ? "" : '<p class="small muted">Belum ada file yang dipilih. Ringkasan di bawah memakai data di browser ini saja.</p>') + '<ul class="small">' + UP.files.map(function (f) {
    return "<li>" + esc(f.nama) + " — " + (f.err ? '<span style="color:var(--red)">ditolak: ' + esc(f.err) + "</span>" : esc(f.jenis) + ", " + f.sesi.length + " sesi" + (f.dibuang ? " (" + f.dibuang + " sesi rusak dilewati)" : "") + (f.profil ? ", profil " + esc(f.profil) : "")) + "</li>";
  }).join("") + "</ul></div>";
  if (!good.length && !UP_GABUNG) return h + '<p class="note red">Tidak ada file yang bisa dibaca. Pakai file .json dari tombol <b>Unduh laporan</b> atau <b>Unduh cadangan</b> di menu Laporan.</p></div>';
  var G = gabungUnggahan(UP.files, UP_GABUNG);
  if (G.nama.length > 1) return h + '<p class="note red">File berasal dari lebih dari satu profil: ' + G.nama.map(esc).join(", ") + ". Ringkasan ini dibuat untuk satu orang, jadi unggah ulang hanya file milik satu orang.</p></div>";
  if (!G.sesi.length) return h + '<p class="note red">File terbaca, tetapi tidak ada sesi latihan atau tryout di dalamnya.</p></div>';
  var R = ringkasUnggahan(G), t = R.t;
  h += '<div class="qhead"><span>Dibuat ' + tgl(now()) + ' dari ' + G.nFile + " sumber</span><span class=\"btns noprint\"><button class=\"btn alt\" data-act=\"r-print\">Cetak / simpan PDF</button><button class=\"btn alt\" data-act=\"u-copy\">Salin ringkasan</button></span></div>";
  h += '<div id="u-isi"><h2>Ringkasan progres' + (G.nama[0] ? " — " + esc(G.nama[0]) : "") + "</h2>";
  h += '<p class="muted">' + tgl(R.awal) + " – " + tgl(R.akhir) + " · " + R.hariAktif + " hari aktif · " + R.tos.length + " tryout · " + R.nLat + " sesi latihan · " + R.nSoal + " soal · target " + t.total + "</p>";
  h += '<div class="card"><h3 style="margin-top:0">Simpulan</h3><ol>' + simpulanUnggahan(R).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></div>";
  if (R.tos.length) {
    var akhir = R.tos[R.tos.length - 1];
    h += '<div class="sec"><h2>Tryout</h2><table class="stack"><thead><tr><th>Tanggal</th><th>Paket</th><th class="n">TWK</th><th class="n">TIU</th><th class="n">TKP</th><th class="n">Total</th><th>Status</th></tr></thead><tbody>' + R.tos.map(function (x) {
      return "<tr><td>" + tgl(x.selesai) + "</td><td>" + esc(namaSesi(x)) + (x._ulang ? ' <span class="muted small">(ulangan)</span>' : "") + '</td><td class="n">' + x.skor.TWK + '</td><td class="n">' + x.skor.TIU + '</td><td class="n">' + x.skor.TKP + '</td><td class="n"><b>' + x.skor.total + "</b></td><td>" + esc(lulusPG(x.skor, x.jenis).t) + "</td></tr>";
    }).join("") + "</tbody></table></div>";
    h += '<div class="sec">' + peluangHTML(akhir, { target: t, sesi: R.tos }) + "</div>";
  }
  h += '<div class="sec"><h2>Per sub-materi</h2><table class="stack"><thead><tr><th>Sub-materi</th><th class="n">Jawaban</th><th class="n">Akurasi*</th><th class="n">Butuh</th><th>Awal → akhir</th><th class="n">Detik/soal</th></tr></thead><tbody>' + ORDER.filter(function (k) { return R.per[k].n; }).map(function (k) {
    var o = R.per[k];
    var f = function (v) { return v == null ? "—" : nilaiSub(k, v); };
    return "<tr><td>" + SUBS[k].tes + " · " + esc(SUBS[k].nama) + '</td><td class="n">' + o.n + '</td><td class="n">' + f(o.acc) + '</td><td class="n">' + f(o.butuh) + "</td><td>" + (o.tren != null ? f(o.awal.b / o.awal.n) + " → " + f(o.akhir.b / o.akhir.n) : '<span class="muted">data belum cukup</span>') + '</td><td class="n">' + (o.n ? Math.round(o.dps) : "—") + "</td></tr>";
  }).join("") + '</tbody></table><p class="small muted">* TWK dan TIU: persen jawaban benar. TKP: rata-rata skor per soal (1–5), sama seperti penilaian resmi. "Butuh" adalah nilai yang kira-kira diperlukan untuk target tiap tes (patokan aplikasi, bukan aturan resmi). "Awal → akhir" membandingkan paruh pertama dan paruh kedua jawabanmu, minimal 10 jawaban di tiap paruh.' + (R.tanpaSkor ? " " + R.tanpaSkor + " sesi latihan TKP dari versi sebelum 1.4 belum mencatat skor 1–5, jadi tidak ikut dihitung." : "") + "</p></div>";
  return h + "</div></div>";
}

/* ---------- KETENTUAN ---------- */
function vKetentuan() {
  var g = K.pg;
  var h = "<h1>Ketentuan SKD 2026</h1><p class=\"muted\">Diperbarui " + esc(K.diperbarui) + ". Semua angka di aplikasi mengikuti halaman ini.</p>";
  h += '<div class="card"><table><thead><tr><th>Tes</th><th class="n">Soal</th><th class="n">Nilai maks</th><th class="n">Ambang batas umum</th></tr></thead><tbody>' + ["TWK", "TIU", "TKP"].map(function (k) { return "<tr><td>" + k + '</td><td class="n">' + K.skd.soal[k] + '</td><td class="n">' + K.skd.maks[k] + '</td><td class="n">' + g.umum.perTes[k] + "</td></tr>"; }).join("") + '<tr><td><b>Total</b></td><td class="n"><b>' + K.skd.soal.total + '</b></td><td class="n"><b>' + K.skd.maks.total + '</b></td><td class="n">tiap tes harus lolos</td></tr></tbody></table>' +
    "<p style=\"margin-top:12px\">Waktu " + K.skd.menit + " menit, atau " + K.skd.menitTunanetra + " menit untuk pelamar disabilitas sensorik netra yang melamar formasi disabilitas.</p><ul>" + K.skd.penilaian.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
  h += '<div class="sec"><h2>Ambang batas khusus</h2><ul class="subs">' + Object.keys(g).filter(function (k) { return k !== "umum"; }).map(function (k) { var x = g[k]; return "<li><b>" + esc(x.label) + "</b><span>" + (x.khusus ? esc(x.khusus) : "Total ≥ " + x.total + " dan TIU ≥ " + x.tiuMin) + "</span></li>"; }).join("") + "</ul></div>";
  h += '<div class="sec"><h2>Materi</h2><p class="note red">' + esc(K.perubahan) + "</p>" + ["TWK", "TIU", "TKP"].map(function (t) { return "<h3>" + t + "</h3><ul>" + K.subMateri[t].map(function (s) { return "<li><b>" + esc(s.nama) + "</b>" + (s.kelompok ? " (" + s.kelompok + ")" : "") + (s.baru ? " " + chip("baru", "new") : s.format ? " " + chip("format 2026", "new") : "") + " — " + esc(s.ket) + (s.format ? " " + esc(s.format) : "") + "</li>"; }).join("") + "</ul>"; }).join("") + "</div>";
  h += '<div class="sec g2"><div class="card"><h3>SKB dan nilai akhir</h3><ul><li>' + esc(K.skb.peserta) + "</li><li>SKB CAT " + K.skb.menit + " menit (" + K.skb.menitTunanetra + " untuk tunanetra). " + esc(K.skb.soal) + " " + esc(K.skb.penilaian) + "</li><li>" + esc(K.skb.tambahan) + "</li><li><b>" + esc(K.integrasi.rumus) + "</b>. " + esc(K.integrasi.catatanRumus) + '</li></ul></div><div class="card"><h3>Jadwal</h3><table><tbody>' + K.jadwal.map(function (j) { return "<tr><td>" + esc(j[0]) + '</td><td class="n">' + esc(j[1]) + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
  h += '<div class="sec card"><h3>Asumsi aplikasi (bukan aturan resmi)</h3><ul><li>Aturan resmi hanya menetapkan jumlah soal per tes. Komposisi per sub-materi di tryout ini: ' + ORDER.map(function (k) { return esc(SUBS[k].nama) + " " + K.komposisiTO[k]; }).join(", ") + ".</li><li>Target saran dihitung dari hasil akhir CPNS 2024 Kemendikbudristek dan dibagi ke tiap tes mengikuti proporsi nilai tengah pemenang (TWK 85, TIU 125, TKP 190).</li><li>Soal latihan dan tryout ditulis untuk aplikasi ini. Tingkat kesulitannya perkiraan, bukan soal BKN.</li></ul></div>";
  h += '<div class="sec"><h3>Sumber</h3><ul>' + K.sumber.map(function (s) { return '<li><a href="' + esc(s.url) + '" rel="noopener">' + esc(s.nama) + "</a></li>"; }).join("") + "</ul></div>";
  return h;
}

/* ---------- router ---------- */
var VIEWS = { beranda: vBeranda, latihan: vLatihan, tryout: vTryout, hasil: vHasil, kilat: vKilat, materi: vMateri, laporan: vLaporan, unggah: vUnggah, ketentuan: vKetentuan };
function cur() { var h = location.hash.slice(1); return VIEWS[h] ? h : "beranda"; }
function render(top) {
  var c = cur(); view.innerHTML = VIEWS[c]();
  var navKey = c === "hasil" ? "tryout" : c === "unggah" ? "laporan" : c;
  document.querySelectorAll(".nav a").forEach(function (a) { if (a.dataset.v === navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  view.querySelectorAll("table.stack").forEach(function (tb) {   // label sel untuk tampilan tumpuk di ponsel
    var hd = tb.tHead ? [].map.call(tb.tHead.rows[0].cells, function (c) { return c.textContent; }) : [];
    [].forEach.call(tb.tBodies[0] ? tb.tBodies[0].rows : [], function (r) { [].forEach.call(r.cells, function (c, i) { c.setAttribute("data-l", hd[i] || ""); }); });
  });
  var sc = document.getElementById("scale"); if (sc) { scaleRO.disconnect(); scaleRO.observe(sc); drawScale(); }
  updateRunbar(); if (top) window.scrollTo(0, 0);
}
function route() { closeModal(); render(true); }
window.addEventListener("hashchange", route);

/* ---------- aksi ---------- */
var ACT = {
  go: function (el) { editProfil = false; var h = "#" + el.dataset.h; if (location.hash === h) render(true); else location.hash = h; },
  modal: function (el) { var a = modalActs[+el.dataset.k]; closeModal(); if (a && a.fn) a.fn(); },
  "edit-profil": function () { editProfil = true; render(true); },
  "pakai-custom": function () { S.profil.mode = "custom"; save(); toast("Target disimpan: total " + target().total); render(true); },
  latih: function (el) { startLatihan("baru", el.dataset.sub, null, el.dataset.hots === "1"); },
  "latih-lv": function (el) { S.lvl = S.lvl || {}; S.lvl[el.dataset.sub] = +el.dataset.lv; save(); startLatihan("baru", el.dataset.sub); },
  ulas: function () { startLatihan("ulas", null); },
  "ct-pilih": function (el) { var c = el.closest(".contoh"), key = c.dataset.sub + ":" + c.dataset.k; CT[key] = { p: +el.dataset.i, rev: true }; c.outerHTML = contohCard(c.dataset.sub, +c.dataset.k); },
  "ct-buka": function (el) { var c = el.closest(".contoh"); CT[c.dataset.sub + ":" + c.dataset.k] = { p: null, rev: true }; c.outerHTML = contohCard(c.dataset.sub, +c.dataset.k); },
  "ct-ulang": function (el) { var c = el.closest(".contoh"), sub = c.dataset.sub, k = +c.dataset.k; delete CT[sub + ":" + k]; c.outerHTML = contohCard(sub, k); var n = document.querySelector('.contoh[data-sub="' + sub + '"][data-k="' + k + '"]'); if (n) n.scrollIntoView({ block: "nearest" }); },
  "m-pop": function (el) { var id = el.dataset.sub; if (M[id]) dialog(M[id].judul, '<div class="pop">' + materiPage(id, true) + "</div>"); },
  lapor: function (el) { laporDialog(el.dataset.id); },
  "lapor-salin": function () { if ((S.lapor || []).length) copyText(laporTeks()); },
  "lapor-hapus": function () { dialog("Kosongkan daftar laporan?", "<p>Daftar laporan soal di perangkat ini akan dihapus. Pastikan sudah disalin dan dikirim.</p>", [{ label: "Batal" }, { label: "Kosongkan", cls: "red", fn: function () { S.lapor = []; save(); render(false); } }]); },
  materi: function (el) { materiSel = el.dataset.sub || null; if (location.hash !== "#materi") location.hash = "#materi"; else render(true); },
  "l-pilih": function (el) { jawabLatihan(+el.dataset.i); },
  "l-next": nextLatihan,
  "l-stop": function () { LS.items = LS.items.slice(0, LS.ans.length); if (!LS.ans.length) { LS = null; render(true); return; } LS.i = LS.ans.length - 1; nextLatihan(); },
  "l-ulang": function () { var w = LS.items.filter(function (x, i) { return LS.ans[i] && !LS.ans[i].ok; }).map(function (x) { return { it: x.it, rev: false }; }); startLatihan("ulang", LS.sub, w); },
  "l-out": function () { LS = null; render(true); },
  "to-mulai": function (el) {
    var p = el.dataset.p, demo = p === "demo", tn = S.profil && S.profil.tunanetra;
    var diag = p === "diag", nd = ORDER.reduce(function (x, k) { return x + DIAG_PLAN[SUBS[k].tes]; }, 0);
    var cat = "<li>Jawaban baru tersimpan setelah kamu menekan <b>Simpan dan Lanjutkan</b>. <b>Lewatkan soal ini</b> untuk pindah tanpa menjawab. Kotak nomor merah = belum dijawab, hijau = sudah.</li><li><b>Selesai Ujian</b> aktif setelah semua soal dijawab. Bila waktu habis, jawaban yang tersimpan dinilai otomatis.</li><li>Salah atau kosong bernilai 0, tidak ada pengurangan nilai. Pembahasan muncul setelah selesai.</li>";
    var isi = demo ? "<p>Demo untuk mencoba layar ujian seperti CAT BKN. Boleh diulang.</p><ul><li>10 soal deret angka, 9 menit.</li>" + cat + "</ul>"
      : diag ? "<ul><li>" + nd + " soal, " + menitUntuk(nd, tn) + " menit. Waktu tetap berjalan walau aplikasi ditutup.</li>" + cat + "</ul>"
      : '<p class="note red"><b>Hanya kesempatan pertama yang dinilai.</b> Hasilnya dipakai di laporan progres dan perkiraan peluang. Setelah selesai, kamu bisa membaca pembahasan dan mengulang soal yang salah, tetapi paket ini tidak bisa dikerjakan ulang dari awal.</p><ul><li>' + K.skd.soal.total + " soal, " + (tn ? K.skd.menitTunanetra : K.skd.menit) + " menit, sekali duduk. Waktu tetap berjalan walau aplikasi ditutup.</li>" + cat + "<li>Kerjakan seperti di ruang ujian: tanpa catatan, kalkulator, atau membuka aplikasi lain.</li></ul>";
    dialog(demo ? "Mulai demo tryout?" : diag ? "Mulai diagnostik?" : "Tryout " + p.slice(2) + ": kerjakan seperti ujian sungguhan", isi,
      [{ label: "Nanti dulu" }, { label: demo || diag ? "Mulai" : "Mulai Ujian", cls: "red", fn: function () { startTO(p); } }]);
  },
  "to-pilih": function (el) { var R = S.run; R.sel = +el.dataset.i; save(); render(); },
  "to-simpan": function () { var R = S.run; if (R.sel == null && R.pilih[R.cur] == null) { toast("Pilih jawaban dulu, atau tekan Lewatkan soal ini"); return; } if (R.sel != null) R.pilih[R.cur] = R.sel; toGoto((R.cur + 1) % R.ids.length); },
  "to-lewati": function () { var R = S.run; toGoto((R.cur + 1) % R.ids.length); },
  "to-nav": function () { var R = S.run; R.navOff = !R.navOff; save(); render(); },
  "to-ulang": function (el) { var x = S.sesi.filter(function (y) { return y.id === el.dataset.id; })[0], sub = el.dataset.sub || null; if (!x) return; startLatihan("ulang", sub, soalSalah(x).filter(function (it) { return !sub || it.sub === sub; }).map(function (it) { return { it: it, rev: false }; })); },
  "to-go": function (el) { toGoto(+el.dataset.i); },
  "to-selesai": askFinish,
  "to-batal": function () { finishTO(true); },
  hasil: function (el) { hasilId = el.dataset.id; hasilFilter = "salah"; location.hash = "#hasil"; },
  "h-filter": function (el) { hasilFilter = el.dataset.f; render(); },
  "k-mulai": function (el) { startKilat(el.dataset.m || "deret"); },
  "k-pilih": function (el) { jawabKilat(+el.dataset.i); },
  "k-out": function () { KS = null; render(true); },
  "r-print": function () { try { window.print(); } catch (e) { } toast("Kalau jendela cetak tidak muncul, buka aplikasi dari alamat GitHub Pages atau pakai Salin ringkasan"); },
  "r-copy": function () { copyText(ringkasTeks()); },
  "r-json": function () { var d = laporanData(), nm = d.cakupan === "semua" ? "semua" : d.cakupan === "rentang" ? "latihan-rentang" : d.cakupan === "to" ? (d.sesi[0] ? namaSesi(d.sesi[0]).toLowerCase().replace(/\s+/g, "") : "tryout") : "latihan"; unduh("laporan-latih-skd-" + nm + "-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(d), "application/json"); },
  "u-copy": function () { var v = document.getElementById("u-isi"); if (!v) return; var c = v.cloneNode(true); c.querySelectorAll(".noprint").forEach(function (n) { n.remove(); }); c.style.cssText = "position:absolute;left:-10000px;top:0;width:800px"; document.body.appendChild(c); var t = c.innerText.replace(/\t/g, " | ").replace(/\n{3,}/g, "\n\n").trim(); c.remove(); copyText(t); },
  "j-unduh": function () { unduh("jawaban-latih-skd-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(dataJawaban()), "application/json"); },
  "b-unduh": function () { unduh("cadangan-latih-skd-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(S), "application/json"); },
  "b-salin": function () { copyText(JSON.stringify(S)); },
  "b-pulih": function () {
    dialog("Pulihkan dari cadangan", '<p>Pilih file cadangan (.json) atau tempel kode cadangan. Data di browser ini akan diganti.</p><input type="file" id="b-file" accept=".json,application/json"><p class="small muted" style="margin:10px 0 4px">atau tempel kode:</p><textarea id="b-teks"></textarea>',
      [{ label: "Batal" }, { label: "Pulihkan", cls: "red", fn: function () { } }]);
    var go = modalActs[1]; go.fn = null;
    var btn = modal.querySelector('[data-k="1"]'); btn.dataset.act = "b-pulih-go";
  },
  "b-pulih-go": function () {
    var f = document.getElementById("b-file"), tx = document.getElementById("b-teks").value.trim();
    function apply(text) { try { var o = JSON.parse(text); if (!o || o.v !== 1 || !o.hist) throw 0; S = Object.assign(blank(), o); save(); closeModal(); toast("Data dipulihkan"); render(true); } catch (e) { toast("Kode cadangan tidak dikenali"); } }
    if (f && f.files && f.files[0]) { var r = new FileReader(); r.onload = function () { apply(r.result); }; r.readAsText(f.files[0]); } else if (tx) apply(tx); else toast("Pilih file atau tempel kode dulu");
  },
  "b-reset": function () { dialog("Hapus semua data?", "<p>Semua progres, riwayat tryout, dan target di browser ini akan dihapus dan tidak bisa dikembalikan, kecuali kamu punya cadangan.</p>", [{ label: "Batal" }, { label: "Hapus", cls: "red", fn: function () { S = blank(); LS = null; KS = null; save(); render(true); toast("Data dihapus"); } }]); }
};
document.addEventListener("click", function (e) {
  var el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
  if (el.type === "checkbox") return;
  var f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(el, e); }
});
document.addEventListener("change", function (e) {
  if (e.target.id === "latih-n") latihN = +e.target.value;
  if (e.target.classList && e.target.classList.contains("lvl-fig")) { S.lvl = S.lvl || {}; S.lvl[e.target.dataset.sub] = +e.target.value; save(); }
  if (e.target.id === "lap-cak") { LAPC = e.target.value; render(false); }
  if (e.target.id === "lap-dari") { LAPD = e.target.value; render(false); }
  if (e.target.id === "lap-sampai") { LAPS = e.target.value; render(false); }
  if (e.target.id === "u-file") bacaUnggahan(e.target.files);
  if (e.target.id === "u-lokal") { UP_GABUNG = e.target.checked; if (UP) render(false); else if (UP_GABUNG) { UP = { files: [] }; render(false); } }
});
document.addEventListener("change", function (e) {        // v1.7: ambang batas dan pilihan tunanetra mengikuti jenis kebutuhan
  if (e.target.id !== "p-jenis") return;
  var j = e.target.value, pgEl = document.getElementById("p-pg"), tn = document.getElementById("p-tn-wrap"), c = document.getElementById("p-custom");
  if (pgEl) pgEl.innerHTML = "<b>Ambang batas (passing grade) SKD 2026, " + esc(K.pg[j].label) + ":</b> " + esc(pgTeks(j));
  if (tn) tn.hidden = j !== "disabilitas";
});
document.addEventListener("submit", function (e) {
  if (e.target.id !== "fprofil") return; e.preventDefault();
  var v = function (id) { return document.getElementById(id).value; };
  var jenis = v("p-jenis"), custom = String(Math.round(+v("p-custom"))), lo = 311;
  if (!(+custom >= lo && +custom <= 550)) { toast("Isi target total antara " + lo + " dan 550"); document.getElementById("p-custom").focus(); return; }
  S.profil = { nama: v("p-nama").trim(), jenis: jenis, mode: "custom", custom: custom, tunanetra: jenis === "disabilitas" && document.getElementById("p-tn").checked };
  editProfil = false; save(); toast("Target disimpan: total " + target().total); render(true);
});
modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
document.querySelector(".nav").addEventListener("click", function (e) {   // menu selalu membuka halaman awal tiap bagian
  var a = e.target.closest("a"); if (!a) return; var v = a.dataset.v;
  if (v === "materi") materiSel = null;
  if (v === "latihan" && LS) {   // menu Latihan selalu kembali ke daftar; jawaban yang sudah masuk tetap tersimpan
    var done = LS.ans.filter(Boolean);
    if (LS.i < LS.items.length && done.length) { S.sesi.push(sesiLatihan(done, done.length, done.filter(function (a) { return a.ok; }).length)); trimSesi(); save(); }
    LS = null;
  }
  if (v === "kilat" && KS && KS.i >= KS.items.length) KS = null;
  if (v === "beranda") editProfil = false;
  if (location.hash === "#" + v) { e.preventDefault(); render(true); }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.hidden) { closeModal(); return; }
  if (!modal.hidden || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  var k = e.key.toUpperCase(), idx = LET.indexOf(k); if (idx < 0 && /^[1-5]$/.test(e.key)) idx = +e.key - 1; if (k.length !== 1 && !/^[1-5]$/.test(e.key)) idx = -1;
  var c = cur();
  if (c === "tryout" && S.run) {
    if (idx >= 0) { S.run.sel = idx; save(); render(); }
    else if (e.key === "Enter") { e.preventDefault(); ACT["to-simpan"](); }
    else if (e.key === "ArrowRight") toGoto(S.run.cur + 1); else if (e.key === "ArrowLeft") toGoto(S.run.cur - 1);
  } else if (c === "latihan" && LS && LS.i < LS.items.length) {
    if (idx >= 0 && !LS.ans[LS.i]) jawabLatihan(idx); else if ((e.key === "Enter" || e.key === "ArrowRight") && LS.ans[LS.i]) { e.preventDefault(); nextLatihan(); }
  } else if (c === "kilat" && KS && KS.i < KS.items.length && idx >= 0) jawabKilat(idx);
});

/* ---------- detak satu detik: jam latihan, tryout, kilat ---------- */
setInterval(function () {
  updateRunbar();
  var c = cur();
  if (c === "latihan" && LS) { var el = view.querySelector('[data-clock="up"]'); if (el) el.textContent = mmss(now() - LS.t0); }
  if (c === "kilat" && KS && KS.i < KS.items.length && !KS.lock) {
    var left = KILAT_DET * 1000 - (now() - KS.t0), bar = document.getElementById("kbar");
    if (bar) bar.style.width = clamp(left / (KILAT_DET * 10), 0, 100) + "%";
    if (left <= 0) jawabKilat(null);
  }
}, 1000);

if (B.errors.length && window.console) console.warn("Soal tidak valid dilewati:", B.errors);
render(true);
})();
