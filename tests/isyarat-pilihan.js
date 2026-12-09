// Menguji soal buatan generator terhadap cara menebak tanpa memahami soal.
// Pakai: node tests/isyarat-pilihan.js   (keluar dengan kode 1 bila ada yang di atas 30%; menebak acak = 20%)
// Yang diuji hanya ruang seed yang dipakai latihan dan tryout saat ini. Ruang seed lama soal gambar
// (sebelum v1.6) hanya ditampilkan sebagai pembanding, karena dipakai untuk membaca riwayat lama.
const path = require('path'); global.window = globalThis;
['gen-figural.js', 'gen-numerik.js', 'gen-deret.js', 'gen-verbal.js'].forEach(f => require(path.join(__dirname, '..', 'js', f)));
const BATAS = 0.30, R = (a, n) => [...Array(n).keys()].map(i => a + i + 1);
let gagal = 0;
function lapor(nama, nilai, aktif) {
  const buruk = aktif && Object.values(nilai).some(v => v > BATAS); if (buruk) gagal++;
  console.log((buruk ? 'GAGAL ' : aktif ? 'ok    ' : '(lama)') + ' ' + nama.padEnd(42) + Object.entries(nilai).map(([k, v]) => k + ' ' + (v * 100).toFixed(0) + '%').join(' | '));
}
function strategi(items, skor) {           // skor(opsi, semua) makin besar = makin dipilih; seri dibagi rata
  let b = 0; items.forEach(it => { const s = it._o.map(x => skor(x, it._o)); const mx = Math.max(...s); const top = s.map((v, i) => v === mx ? i : -1).filter(i => i >= 0); if (top.includes(it._k)) b += 1 / top.length; });
  return b / items.length;
}
const ATR = ['b', 'i', 'j', 'r', 'p'];
const sim = (x, y) => x.g ? (() => { const A = new Set(x.g), B = new Set(y.g), I = [...A].filter(k => B.has(k)).length; return I / (A.size + B.size - I); })() : ATR.filter(a => x[a] === y[a]).length;
const mirip = (x, all) => all.reduce((t, y) => t + (y === x ? 0 : sim(x, y)), 0);
function figural(sub, base, aktif) {
  const seen = new Set(), items = [];
  for (const s of R(base, 3000)) { const it = GEN_FIGURAL[sub].make(s); if (it && !seen.has(it.id)) { seen.add(it.id); it._o = it.cek.opsi; it._k = it.kunci; items.push(it); } }
  lapor(sub + (aktif ? '' : ' (ruang lama)'), { 'paling mirip': strategi(items, mirip), 'paling beda': strategi(items, (x, a) => -mirip(x, a)) }, aktif);
}
['serial', 'analogi_gambar', 'penalaran_matriks'].forEach(sub => { figural(sub, 3e9, true); figural(sub, 0, false); });

// perbandingan kuantitatif tiga data: urutan yang paling "tengah"
const pos = s => { const o = {}; s.split(' < ').forEach((g, k) => g.split(' = ').forEach(n => o[n] = k)); return o; };
const jarak = (x, y) => { const a = pos(x), b = pos(y); return [['P', 'Q'], ['P', 'R'], ['Q', 'R']].filter(p => Math.sign(a[p[0]] - a[p[1]]) !== Math.sign(b[p[0]] - b[p[1]])).length; };
function tigaData(base, aktif) { const seen = new Set(), items = [];
  for (const s of R(base, 6000)) { const it = GEN_NUMERIK.perbandingan_kuantitatif.make(s); if (it && !seen.has(it.id) && it.kunci < 4) { seen.add(it.id); it._o = it.opsi.slice(0, 4); it._k = it.kunci; items.push(it); } }
  const tengah = strategi(items, (x, a) => -a.reduce((t, y) => t + jarak(x, y), 0));   // dikali 4/5: soal berkunci E tidak bisa ditebak dengan cara ini
  lapor('PK tiga data (kunci A–D)' + (aktif ? '' : ' (ruang lama)'), { 'paling tengah': tengah * 4 / 5, 'paling pinggir': strategi(items, (x, a) => a.reduce((t, y) => t + jarak(x, y), 0)) * 4 / 5 }, aktif); }
tigaData(GEN_NUMERIK.perbandingan_kuantitatif.v3, true); tigaData(GEN_NUMERIK.perbandingan_kuantitatif.v3lama, false);

// pilihan angka: nilai tengah dan nilai yang paling rapat dengan pilihan lain
const val = s => { const t = String(s).replace(/\./g, '').replace(',', '.').replace('−', '-').replace(/[^\d.\-\/]/g, ''); if (t.includes('/')) { const [a, b] = t.split('/'); return +a / +b; } return parseFloat(t); };
function angka(nama, gen, seeds) {
  const seen = new Set(), items = [];
  for (const s of seeds) { const it = gen(s); if (!it || seen.has(it.id)) continue; const v = it.opsi.map(val); if (v.some(isNaN)) continue; seen.add(it.id); it._o = v; it._k = it.kunci; items.push(it); }
  lapor(nama, { 'nilai tengah': strategi(items, (x, a) => -a.reduce((t, y) => t + Math.abs(x - y), 0)), 'paling rapat': strategi(items, (x, a) => -Math.min(...a.filter(y => y !== x).map(y => Math.abs(x - y)))) }, true);
}
angka('berhitung', s => GEN_NUMERIK.berhitung.make(s), R(0, 3000).concat(R(1e9, 3000)));
angka('soal cerita', s => GEN_NUMERIK.soal_cerita.make(s), R(0, 3000).concat(R(1e9, 3000)));
angka('deret angka', s => GEN_DERET.make(s), R(0, 3000).concat(R(1e9, 3000)));
angka('deret angka: tabel (v1.11)', s => GEN_DERET.make(s), R(3e9, 6000));

// pilihan kalimat: terpanjang dan terpendek
function panjang(nama, gen, seeds, filt) {
  const seen = new Set(), items = [];
  for (const s of seeds) { const it = gen(s); if (it && !seen.has(it.id) && (!filt || filt(it))) { seen.add(it.id); it._o = it.opsi.map(o => o.length); it._k = it.kunci; items.push(it); } }
  lapor(nama, { terpanjang: strategi(items, x => x), terpendek: strategi(items, x => -x) }, true);
}
panjang('silogisme', s => GEN_VERBAL.silogisme.make(s), R(0, 4000));
panjang('analitis (pasti benar)', s => GEN_VERBAL.analitis.make(s), R(0, 4000).concat(R(1e9, 4000)), it => /q1/.test(it.pola));
console.log(gagal ? '\n' + gagal + ' generator di atas ' + BATAS * 100 + '%' : '\nSemua generator aktif di bawah ' + BATAS * 100 + '% (menebak acak 20%).');
process.exit(gagal ? 1 : 0);
