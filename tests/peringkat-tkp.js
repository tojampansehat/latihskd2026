// Daftar soal TKP beserta peringkat panjang opsi berskor 5 (1 = terpendek, 5 = terpanjang) dan panjang tiap opsi menurut skor.
const path = require('path'); global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'bank', 'core.js'));
for (const f of process.argv.slice(2)) require(path.resolve(f));
for (const it of SKD_BANK.items.filter(x => x.tes === 'TKP')) {
  const order = it.opsi.map((o, i) => [o.length, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[1]);
  const byS = [5, 4, 3, 2, 1].map(s => s + ':' + it.opsi[it.skor.indexOf(s)].length);
  console.log(it.id, 'r5=' + (order.indexOf(it.skor.indexOf(5)) + 1), byS.join(' '));
}
