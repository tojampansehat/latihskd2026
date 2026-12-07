// Untuk soal TKP: seberapa banyak skor yang didapat bila selalu memilih pilihan terpanjang / terpendek / peringkat panjang tertentu.
// Acuan: memilih acak rata-rata mendapat 3 dari 5.
const path = require('path'); global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'bank', 'core.js'));
for (const f of process.argv.slice(2)) require(path.resolve(f));
const T = SKD_BANK.items.filter(it => it.tes === 'TKP'); if (!T.length) process.exit(0);
const byRank = [0, 0, 0, 0, 0], rank5 = [0, 0, 0, 0, 0];
for (const it of T) {
  const order = it.opsi.map((o, i) => [o.length, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[1]);
  order.forEach((i, r) => { byRank[r] += it.skor[i]; });
  rank5[order.indexOf(it.skor.indexOf(5))]++;
}
console.log('TKP', T.length, 'soal. Rata-rata skor bila selalu memilih pilihan dengan peringkat panjang ke-1 (terpendek) … ke-5 (terpanjang):', byRank.map(x => (x / T.length).toFixed(2)).join(' '), '(acak = 3.00)');
console.log('Posisi panjang pilihan berskor 5 (terpendek → terpanjang):', rank5.join(' '));
