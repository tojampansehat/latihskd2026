// Uji kebocoran pengecoh TKP: seberapa jauh peserta yang TIDAK membaca situasi bisa menebak pilihan terbaik
// hanya dari kata-kata "positif/negatif" atau panjang pilihan. Acak = 3,00 per soal.
// Batas lulus (ditetapkan 7 Des 2026 setelah penulisan ulang pengecoh TKP, v1.9):
//   strategi kata kunci ≤ 3,40 · strategi panjang (peringkat mana pun) ≤ 3,40 per aspek · opsi skor 1 berkata negatif mencolok ≤ 15%
// Pemakaian: node tests/isyarat-tkp-kata.js
global.window = globalThis; const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..', 'js', 'bank') + '/';
require(D + 'core.js'); fs.readdirSync(D).filter(f => f.startsWith('tkp-')).forEach(f => require(D + f));
const T = SKD_BANK.items.filter(it => it.tes === 'TKP');
const POS = ['koordinasi', 'berkoordinasi', 'diskusi', 'berdiskusi', 'menjelaskan', 'membantu', 'menawarkan', 'solusi', 'mempelajari', 'belajar', 'segera', 'memastikan', 'mengecek', 'memeriksa', 'melaporkan', 'masukan', 'menghormati', 'mendengarkan', 'bersama', 'mencari tahu', 'mengajak', 'evaluasi', 'memperbaiki', 'sesuai prosedur', 'sesuai aturan', 'terbuka', 'tetap', 'konfirmasi', 'klarifikasi'];
const NEG = ['mengabaikan', 'membiarkan', 'menolak', 'marah', 'menunda', 'tidak peduli', 'diam', 'menyalahkan', 'menghindar', 'menghindari', 'pura-pura', 'menyerahkan sepenuhnya', 'tidak mau', 'enggan', 'menegur keras', 'mengeluh', 'membalas', 'menyebarkan', 'langsung menolak', 'cuek', 'acuh'];
const kata = o => { const t = o.toLowerCase(); return POS.filter(w => t.includes(w)).length - NEG.filter(w => t.includes(w)).length; };
function strategi(items, f) {   // rata-rata skor bila selalu memilih opsi dengan nilai f tertinggi (seri = rata-rata)
  return items.reduce((tot, it) => { const s = it.opsi.map(f), mx = Math.max(...s), top = s.map((v, i) => v === mx ? i : -1).filter(i => i >= 0); return tot + top.reduce((a, i) => a + it.skor[i], 0) / top.length; }, 0) / items.length;
}
function peringkatPanjang(items) {  // rata-rata skor bila selalu memilih opsi peringkat panjang ke-k (1 = terpendek)
  return [0, 1, 2, 3, 4].map(k => items.reduce((tot, it) => { const urut = it.opsi.map((o, i) => [o.length, i]).sort((a, b) => a[0] - b[0]); return tot + it.skor[urut[k][1]]; }, 0) / items.length);
}
let gagal = [];
const sk = strategi(T, kata), skP = strategi(T, o => kata(o) * 1000 + o.length);
console.log('TKP', T.length, 'soal | acak 3.00 | kata kunci', sk.toFixed(2), '| kata kunci + panjang', skP.toFixed(2));
if (sk > 3.4) gagal.push('strategi kata kunci ' + sk.toFixed(2));
const subs = [...new Set(T.map(t => t.sub))].sort();
subs.forEach(sub => {
  const I = T.filter(t => t.sub === sub), p = peringkatPanjang(I), maks = Math.max(...p);
  console.log(sub.padEnd(18), String(I.length).padStart(3), 'soal | panjang ke-1…5:', p.map(x => x.toFixed(2)).join(' '), '| kata kunci', strategi(I, kata).toFixed(2));
  if (maks > 3.4) gagal.push(sub + ': strategi panjang ' + maks.toFixed(2));
});
const neg1 = T.filter(it => NEG.some(w => it.opsi[it.skor.indexOf(1)].toLowerCase().includes(w))).length / T.length;
console.log('opsi skor 1 berkata negatif mencolok:', (neg1 * 100).toFixed(0) + '%');
if (neg1 > 0.15) gagal.push('opsi skor 1 berkata negatif ' + (neg1 * 100).toFixed(0) + '%');
if (gagal.length) { console.log('GAGAL:', gagal.join('; ')); process.exit(1); } else console.log('LULUS');
