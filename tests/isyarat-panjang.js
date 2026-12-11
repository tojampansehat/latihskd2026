// Peluang benar bila peserta selalu memilih opsi terpanjang / terpendek (seri dibagi rata).
// 'Buang ekstrem' = coret opsi terpanjang dan terpendek, lalu tebak acak di sisanya. Tebakan acak = 20%. Dipakai untuk soal TWK/TIU tulisan tangan (bukan TKP).
// Pakai: node tests/isyarat-panjang.js file1.js file2.js ...   (tanpa argumen: semua bank)
const path = require('path'), fs = require('fs'); global.window = globalThis;
const dir = path.join(__dirname, '..', 'js', 'bank');
require(path.join(dir, 'core.js'));
const files = process.argv.length > 2 ? process.argv.slice(2).map(f => path.resolve(f))
  : fs.readdirSync(dir).filter(f => f !== 'core.js' && f.endsWith('.js')).map(f => path.join(dir, f));
files.forEach(f => require(f));
const per = {};
for (const it of SKD_BANK.items.filter(x => x.pool !== 'arsip')) {
  if (it.tes === 'TKP') continue;
  const L = it.opsi.map(o => o.length), mx = Math.max(...L), mn = Math.min(...L);
  const nmx = L.filter(x => x === mx).length, nmn = L.filter(x => x === mn).length;
  const p = per[it.sub] || (per[it.sub] = { n: 0, pj: 0, pd: 0, tg: 0 });
  p.n++;
  const tengah = L.map((x, i) => i).filter(i => L[i] !== mx && L[i] !== mn); if (tengah.includes(it.kunci)) p.tg += 1 / tengah.length; if (L[it.kunci] === mx) p.pj += 1 / nmx; if (L[it.kunci] === mn) p.pd += 1 / nmn;
}
let N = 0, PJ = 0, PD = 0, TG = 0, buruk = 0;
for (const [sub, p] of Object.entries(per)) {
  const a = 100 * p.pj / p.n, b = 100 * p.pd / p.n; N += p.n; PJ += p.pj; PD += p.pd; TG += p.tg; const c = 100 * p.tg / p.n;
  const tanda = (a > 30 || b > 30 || c > 30) ? '  <-- periksa' : ''; if (tanda) buruk++;
  console.log(sub.padEnd(28), String(p.n).padStart(4), 'soal | selalu terpanjang', a.toFixed(1).padStart(5) + '% | selalu terpendek', b.toFixed(1).padStart(5) + '% | buang ekstrem', c.toFixed(1).padStart(5) + '%' + tanda);
}
console.log('TOTAL'.padEnd(28), String(N).padStart(4), 'soal | selalu terpanjang', (100 * PJ / N).toFixed(1).padStart(5) + '% | selalu terpendek', (100 * PD / N).toFixed(1).padStart(5) + '% | buang ekstrem', (100 * TG / N).toFixed(1).padStart(5) + '%');
console.log('sub di atas 30%:', buruk);
