// Uji contoh soal di ringkasan materi (js/materi-contoh.js, v1.10).
// - contoh dari generator: seed menghasilkan soal, kuncinya sama dengan yang ditulis (teks cara cepat bergantung padanya),
//   dan seed jauh dari rentang latihan/tryout (sisa bagi 1e9 minimal 4e8)
// - contoh tulisan sendiri: format lengkap, skor TKP 1–5 masing-masing sekali, dan tidak mirip soal di bank
// Pemakaian: node tests/cek-contoh.js
global.window = globalThis; const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..') + '/';
['js/gen-deret.js', 'js/gen-numerik.js', 'js/gen-verbal.js', 'js/gen-figural.js', 'js/gen-figural6.js', 'js/ikon.js', 'js/gen-ikon.js', 'js/ikon-materi.js', 'js/materi.js', 'js/materi-contoh.js', 'js/bank/core.js'].forEach(f => require(R + f));
fs.readdirSync(R + 'js/bank').filter(f => f !== 'core.js').forEach(f => require(R + 'js/bank/' + f));
const N = GEN_NUMERIK, V = GEN_VERBAL, FG = GEN_FIGURAL;
const GEN = { deret_angka: GEN_DERET, berhitung: N.berhitung, perbandingan_kuantitatif: N.perbandingan_kuantitatif, soal_cerita: N.soal_cerita, silogisme: V.silogisme, analitis: V.analitis, serial: FG.serial, analogi_gambar: FG.analogi_gambar, penalaran_matriks: FG.penalaran_matriks };
const LET = 'ABCDE'; let gagal = 0, n = 0;
// Pasangan yang sudah ditelaah manual (9 Des 2026): kata-katanya mirip, tetapi situasinya berbeda.
const TELAAH = { 'pelayanan_publik #1': 'PEL-T101', 'jejaring_kerja #1': 'JEJ-T606' };
const teksOk = x => typeof x === 'string' && x.trim().length > 0 && !/\s{2,}|\[object/.test(x);
const blokOk = x => {
  if (typeof x === 'string') return teksOk(x);
  if (Array.isArray(x)) return x.length > 0 && x.every(blokOk);
  if (!x || typeof x !== 'object') return false;
  const kunci = Object.keys(x).filter(k => k !== 'judul'); if (kunci.length !== 1) return false;
  if (x.judul != null && !teksOk(x.judul)) return false;
  const k = kunci[0], v = x[k];
  if (k === 'intinya' || k === 'catatan') return teksOk(v);
  if (k === 'urut') return Array.isArray(v) && v.length > 0 && v.every(teksOk);
  if (k === 'daftar') return Array.isArray(v) && v.length > 0 && v.every(b => teksOk(b) || (Array.isArray(b) && b.length === 2 && b.every(teksOk)));
  if (k === 'linimasa') return Array.isArray(v) && v.length > 1 && v.every(b => Array.isArray(b) && b.length === 2 && b.every(teksOk));
  if (k === 'gambar') return typeof v === 'string' && /^ikon-(posisi|kelompok|gerak|contoh)$/.test(v) && IKON_MATERI.buat(v).length > 500;   // v1.20
  if (k === 'tabel') return v && Array.isArray(v.kolom) && v.kolom.length > 1 && v.kolom.every(teksOk) && Array.isArray(v.baris) && v.baris.length > 0 && v.baris.every(r => Array.isArray(r) && r.length === v.kolom.length && r.every(teksOk));
  return false;
};
const ok = (c, m) => { if (!c) { gagal++; console.log('GAGAL:', m); } };
const kata = t => new Set(t.toLowerCase().replace(/[^a-z0-9à-ÿ ]/g, ' ').split(/\s+/).filter(w => w.length > 3));
const mirip = (a, b) => { const A = kata(a), B = kata(b); let i = 0; A.forEach(w => { if (B.has(w)) i++; }); return i / Math.max(1, Math.min(A.size, B.size)); };
// struktur ringkasan materi: setiap butir langkah/jebakan berupa daftar teks, setiap tips punya tip dan batas
// (v1.10: koma yang hilang di materi perbandingan kuantitatif sempat membuat halamannya gagal tampil)
for (const sub in MATERI) {
  const m = MATERI[sub];
  // v1.18: isi boleh berupa blok (intinya, daftar, urut, tabel, linimasa, catatan); langkah [judul, isi, contoh?, penjelasan?] atau [judul, blok, blok, ...]
  ok(m.inti && blokOk(m.inti), sub + ': inti rusak');
  if (m.kamus) ok(blokOk(m.kamus), sub + ': kamus jebakan rusak');
  (m.langkah || []).forEach((l, i) => ok(Array.isArray(l) && l.length >= 2 && typeof l[0] === 'string' && (typeof l[2] === 'string' ? blokOk(l[1]) && typeof l[3] === 'string' && l.slice(4).every(x => typeof x === 'string' || Array.isArray(x) || typeof x === 'number') : l.slice(1).every(blokOk)), sub + ': langkah #' + (i + 1) + ' rusak'));
  (m.jebakan || []).forEach((l, i) => ok(Array.isArray(l) && (l.length === 2 || l.length === 3) && typeof l[0] === 'string' && blokOk(l[1]) && (l.length === 2 || (typeof l[2] === 'string' && l[2].length > 10)), sub + ': jebakan #' + (i + 1) + ' rusak'));
  (m.tips || []).forEach((t, i) => ok(t && t.tip && t.batas, sub + ': tips #' + (i + 1) + ' rusak'));
  (m.tingkat || []).forEach((t, i) => ok(['Dasar', 'Menengah', 'Sulit'][i] === t.level && t.judul && Array.isArray(t.langkah) && t.langkah.length && t.langkah.every(l => Array.isArray(l) && l.length === 2 && l.every(x => typeof x === 'string' && x.length > 5)), sub + ': bagian level #' + (i + 1) + ' rusak'));   // v1.17
}
for (const sub in MATERI_CONTOH) {
  ok(MATERI[sub], sub + ': tidak ada di MATERI');
  MATERI_CONTOH[sub].forEach((c, k) => {
    const nm = sub + ' #' + (k + 1); n++;
    ok(c.cepat && c.batas, nm + ': cara cepat dan batasnya wajib ada');
    if (c.gen) {
      ok(GEN[sub], nm + ': tidak ada generator');
      const it = GEN[sub] && GEN[sub].make(c.gen);
      ok(it, nm + ': seed ' + c.gen + ' tidak menghasilkan soal');
      if (it) ok(LET[it.kunci] === c.kunci, nm + ': kunci generator ' + LET[it.kunci] + ', di contoh ' + c.kunci);
      ok(c.gen % 1e9 >= 4e8, nm + ': seed terlalu dekat dengan rentang latihan/tryout');
      return;
    }
    ok(Array.isArray(c.opsi) && c.opsi.length === 5 && new Set(c.opsi).size === 5, nm + ': perlu 5 pilihan berbeda');
    ok(c.stem && c.bahas && Array.isArray(c.salah) && c.salah.length === 5, nm + ': stem, bahas, dan 5 alasan wajib ada');
    if (c.skor) ok(c.skor.slice().sort().join() === '1,2,3,4,5', nm + ': skor TKP harus 1–5 masing-masing sekali');
    else ok(c.kunci >= 0 && c.kunci < 5 && c.salah[c.kunci] === '', nm + ': kunci tidak valid');
    const lain = SKD_BANK.items.filter(i => i.sub === sub).map(i => [i.id, mirip(c.stem, i.stem)]).sort((a, b) => b[1] - a[1])[0];
    ok(!lain || lain[1] < 0.55 || TELAAH[nm] === lain[0], nm + ': mirip dengan ' + (lain && lain[0]) + ' (' + (lain && lain[1].toFixed(2)) + ')');
  });
}
// Contoh dari generator tidak boleh sama dengan soal yang muncul di latihan (seed 1–20.000 tiap ruang seed, jauh di atas
// pemakaian wajar) atau di tryout/demo/diagnostik/kilat (seed dasar paket + 1–400). Sama = teks soal sama atau ID isinya sama
// (urutan pilihan dan nama tokoh bisa berbeda). v1.10: tiga contoh pertama ternyata dobel dan sudah diganti.
const BASE = [1e6, 2e6, 3e6, 4e6, 5e6, 6e6, 7e6, 8e6, 9e6, 1e7];
const idIsi = it => 'ID:' + it.id.replace(/_R\d+$/, ''), teks = it => it.svg ? null : it.stem + '#' + (it.deret || '') + (it.tabel ? JSON.stringify(it.tabel) : '');
for (const sub in MATERI_CONTOH) {
  const g = GEN[sub], cs = MATERI_CONTOH[sub].filter(c => c.gen); if (!g || !cs.length) continue;
  const target = {}; cs.forEach(c => { const it = g.make(c.gen); if (!it) return; target[idIsi(it)] = c.gen; if (teks(it)) target[teks(it)] = c.gen; });
  const ruang = new Set([0, g.v2, g.v3, g.v3lama, g.v4, g.v5].filter(x => x != null)), dobel = [];
  ruang.forEach(sp => {
    const seeds = []; for (let i = 1; i <= 20000; i++) seeds.push(sp + i); BASE.forEach(b => { for (let i = 1; i <= 400; i++) seeds.push(sp + b + i); });
    seeds.forEach(sd => { const it = g.make(sd); if (!it) return; const t = target[idIsi(it)] || (teks(it) && target[teks(it)]); if (t && t !== sd) dobel.push(t + ' = seed ' + sd); });
  });
  ok(!dobel.length, sub + ': contoh sama dengan soal latihan/tryout: ' + dobel.slice(0, 3).join(', '));
}
console.log(n + ' contoh diperiksa'); if (gagal) { console.log(gagal + ' masalah'); process.exit(1); } else console.log('LULUS');
