// Memeriksa semua file bank soal tulisan tangan + contoh deret di ringkasan materi.
// Jalankan: node tests/cek-bank.js
const fs = require('fs'), path = require('path'); global.window = globalThis;
const JS = path.join(__dirname, '..', 'js');
['ketentuan.js', 'gen-deret.js', 'materi.js', 'bank/core.js'].forEach(f => require(path.join(JS, f)));
fs.readdirSync(path.join(JS, 'bank')).filter(f => f.endsWith('.js') && f !== 'core.js').forEach(f => require(path.join(JS, 'bank', f)));
const B = SKD_BANK, K = KETENTUAN, masalah = [], peringatan = [];
B.errors.forEach(e => masalah.push('format: ' + e));
const subs = new Set([...K.subMateri.TWK, ...K.subMateri.TIU, ...K.subMateri.TKP].map(s => s.id));
const perSub = {};
for (const it of B.items) {
  if (!subs.has(it.sub)) masalah.push(it.id + ': sub-materi tidak dikenal ' + it.sub);
  if (!['latihan', 'to1', 'to2', 'to3', 'to4', 'to5', 'to6', 'diag', 'arsip'].includes(it.pool)) masalah.push(it.id + ': pool tidak dikenal');
  if (!Array.isArray(it.salah) || it.salah.length !== 5) masalah.push(it.id + ': salah harus 5 elemen');
  else if (it.tes !== 'TKP') it.salah.forEach((s, i) => { if (i === it.kunci && s) masalah.push(it.id + ': alasan untuk kunci harus kosong'); if (i !== it.kunci && !s) masalah.push(it.id + ': alasan opsi ' + 'ABCDE'[i] + ' kosong'); });
  const k = it.sub + '/' + it.pool; perSub[k] = perSub[k] || { n: 0, kunci: [0, 0, 0, 0, 0], terpanjang: 0 };
  perSub[k].n++;
  if (it.tes !== 'TKP') { perSub[k].kunci[it.kunci]++; const L = it.opsi.map(o => o.length); if (L[it.kunci] > Math.max(...L.filter((_, i) => i !== it.kunci))) perSub[k].terpanjang++; }
}
for (const [k, v] of Object.entries(perSub)) {
  if (v.terpanjang > v.n * 0.35) peringatan.push(k + ': kunci sering jadi pilihan terpanjang (' + v.terpanjang + '/' + v.n + ')');
  if (v.n >= 10 && Math.max(...v.kunci) > v.n * 0.35) peringatan.push(k + ': sebaran kunci timpang ' + v.kunci.join('/'));
}
const sum = t => K.subMateri[t].reduce((a, s) => a + (K.komposisiTO[s.id] || 0), 0);
if (sum('TWK') !== K.skd.soal.TWK || sum('TIU') !== K.skd.soal.TIU || sum('TKP') !== K.skd.soal.TKP) masalah.push('komposisi tryout tidak sama dengan jumlah soal resmi');
// v1.16: aturan "bilangan prima berurutan + c" tidak ada di GEN_DERET.predictions, jadi dihitung sendiri di sini
function prediksiPrima(t) { const isP = x => x > 1 && [...Array(Math.floor(Math.sqrt(x)) - 1).keys()].every(i => x % (i + 2)); const out = [];
  for (let c = -5; c <= 10; c++) { const q = t.map(x => x - c); if (!q.every(isP)) continue; let ok = true; for (let i = 1; i < q.length; i++) for (let y = q[i - 1] + 1; y < q[i]; y++) if (isP(y)) ok = false; if (!ok) continue; let nx = q[q.length - 1] + 1; while (!isP(nx)) nx++; out.push(nx + c); }
  return out; }
for (const L of MATERI.deret_angka.langkah) { if (Array.isArray(L[4][0])) { const J = Object.keys(GEN_DERET.tabelCocok(L[4])); if (J.join() !== String(L[5])) masalah.push('contoh materi tabel salah atau ambigu: ' + L[2] + ' → ' + J.join('/')); continue; } const P = GEN_DERET.predictions(L[4]).concat(prediksiPrima(L[4])); if (!P.length || P.some(p => p !== L[5])) masalah.push('contoh materi deret salah atau ambigu: ' + L[2]); }
console.log('Soal tulisan tangan:', B.items.length, JSON.stringify(perSub));
peringatan.forEach(p => console.log('PERINGATAN', p));
masalah.forEach(p => console.log('MASALAH', p));
console.log(masalah.length ? 'GAGAL: ' + masalah.length + ' masalah' : 'LULUS'); process.exitCode = masalah.length ? 1 : 0;
