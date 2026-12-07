// Menerapkan tulisan ulang opsi TKP tanpa mengubah posisi skor (jawaban lama tetap bernilai sama).
// Pakai: node tests/terapkan-tkp.js file-ganti.json js/bank/tkp-….js [file lain …]
// file-ganti.json: { "PEL-L01": { "o": [opsi skor 5, 4, 3, 2, 1], "s": [alasan skor 5, 4, 3, 2, 1], "stem"?: "...", "bahas"?: "..." }, … }  (null = tidak diubah)
const fs = require('fs'), path = require('path');
global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'bank', 'core.js'));
const G = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), dipakai = {};
for (const f of process.argv.slice(3)) {
  const src = fs.readFileSync(f, 'utf8'), start = SKD_BANK.items.length;
  require(path.resolve(f));
  const items = SKD_BANK.items.slice(start); let n = 0;
  items.forEach(it => {
    const g = G[it.id]; if (!g) return;
    g.s = g.s || [null, null, null, null, null];
    if (g.o.length !== 5 || g.s.length !== 5) throw new Error(it.id + ': perlu 5 opsi dan 5 alasan');
    it.opsi = it.skor.map((sk, i) => g.o[5 - sk] == null ? it.opsi[i] : g.o[5 - sk]);   // null = opsi lama dipertahankan
    it.salah = it.skor.map((sk, i) => g.s[5 - sk] == null ? it.salah[i] : g.s[5 - sk]);
    if (g.stem) it.stem = g.stem; if (g.bahas) it.bahas = g.bahas;
    dipakai[it.id] = 1; n++;
  });
  if (!n) continue;
  const head = src.slice(0, src.indexOf('SKD_BANK.add(['));
  const prefix = (items[0].id.match(/^[A-Z]+-/) || [''])[0], S = JSON.stringify;
  let body = 'SKD_BANK.add([\n', lastPool = null;
  items.forEach((it, i) => {
    if (it.pool !== lastPool) { body += '\n  /* ---------- ' + (it.pool === 'latihan' ? 'Latihan' : 'Tryout ' + it.pool.slice(2)) + ' ---------- */\n'; lastPool = it.pool; }
    body += '  Q(' + S(it.id.slice(prefix.length)) + ', ' + S(it.pool) + ', ' + it.level + ', ' + S(it.stem) + ',\n    [' + it.opsi.map(S).join(', ') + '],\n    [' + it.skor.join(', ') + '], ' + S(it.bahas) + ',\n    [' + it.salah.map(S).join(', ') + '])' + (i < items.length - 1 ? ',' : '') + '\n';
  });
  body += '  ]);\n})();\n';
  fs.writeFileSync(f, head + body); console.log(path.basename(f), 'ditulis ulang', n, 'soal');
}
const sisa = Object.keys(G).filter(k => !dipakai[k]); if (sisa.length) { console.log('TIDAK DITEMUKAN:', sisa.join(', ')); process.exit(1); }
