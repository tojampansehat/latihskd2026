// Menampilkan soal yang kuncinya pilihan terpanjang (isyarat tebakan), beserta panjang tiap pilihan.
const path = require('path'); global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'bank', 'core.js'));
for (const f of process.argv.slice(2)) require(path.resolve(f));
let n = 0, t = 0, s = 0;
for (const it of SKD_BANK.items) {
  const L = it.opsi.map(o => o.length), key = it.tes === 'TKP' ? it.skor.indexOf(5) : it.kunci;
  t++; if (L[key] === Math.min(...L)) s++;
  if (L[key] > Math.max(...L.filter((_, i) => i !== key))) { n++; console.log(it.id, 'kunci', L[key], '| lain', L.filter((_, i) => i !== key).join(' '), '|', it.opsi[key].slice(0, 70)); }
}
console.log('kunci paling panjang sendiri:', n, '/', t, '; kunci terpendek:', s, '/', t);
