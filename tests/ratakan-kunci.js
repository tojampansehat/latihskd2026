// Meratakan posisi kunci soal tulisan tangan (A–E) tanpa mengubah isi soal.
// Urutan pilihan setiap soal diputar ulang; alasan per pilihan (salah) dan skor TKP ikut berpindah.
// Pilihan yang urutannya bermakna (angka, atau berawalan "keduanya"/"semua benar") tidak diacak.
// Pemakaian: node tests/ratakan-kunci.js js/bank/twk-nasionalisme.js [file lain …]
const fs = require('fs'), path = require('path');
global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'bank', 'core.js'));
function rng(seed) { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; }
for (const f of process.argv.slice(2)) {
  const src = fs.readFileSync(f, 'utf8');
  const start = SKD_BANK.items.length;
  require(path.resolve(f));
  const items = SKD_BANK.items.slice(start);
  if (SKD_BANK.errors.length) { console.log('format salah, berhenti:', SKD_BANK.errors); process.exit(1); }
  const r = rng(items.length * 7919 + f.length);
  const byPool = {};
  items.forEach(it => (byPool[it.pool] = byPool[it.pool] || []).push(it));
  let changed = 0;
  for (const pool of Object.values(byPool)) {
    // target posisi kunci: 0..4 berulang, diacak, untuk soal yang boleh diacak
    const ORDINAL = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'];
    const free = pool.filter(it => !/^(\d|[\d.,]+ ?:)/.test(it.opsi[0]) && !it.opsi.some(o => /^(keduanya|semua pilihan|tidak ada pilihan)/i.test(o)) && it.opsi.join() !== ORDINAL.join());
    // OFFSET (variabel lingkungan) menggeser sisa pembagian: beri nilai berbeda per sub-materi agar sisa tidak menumpuk di huruf A dalam satu paket tryout
    const OFF = +(process.env.OFFSET || 0), targets = []; for (let i = 0; i < free.length; i++) targets.push((i + OFF) % 5);
    for (let i = targets.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [targets[i], targets[j]] = [targets[j], targets[i]]; }
    free.forEach((it, k) => {
      const want = targets[k], kunciLama = it.tes === 'TKP' ? it.skor.indexOf(5) : it.kunci; // TKP: posisi pilihan berskor 5 ikut diratakan
      const idx = [0, 1, 2, 3, 4];
      for (let i = 4; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      { const cur = idx.indexOf(kunciLama); [idx[cur], idx[want]] = [idx[want], idx[cur]]; }
      const perm = o => idx.map(i => o[i]);
      it.opsi = perm(it.opsi); it.salah = perm(it.salah);
      if (it.tes === 'TKP') it.skor = perm(it.skor); else it.kunci = idx.indexOf(it.kunci);
      changed++;
    });
  }
  // tulis ulang file dengan format Q(...) yang sama
  const head = src.slice(0, src.indexOf('SKD_BANK.add(['));
  const prefix = (items[0].id.match(/^[A-Z]+-/) || [''])[0];
  const isTKP = items[0].tes === 'TKP';
  const S = JSON.stringify;
  let body = 'SKD_BANK.add([\n', lastPool = null;
  items.forEach((it, i) => {
    if (it.pool !== lastPool) { body += '\n  /* ---------- ' + (it.pool === 'latihan' ? 'Latihan' : 'Tryout ' + it.pool.slice(2)) + ' ---------- */\n'; lastPool = it.pool; }
    body += '  Q(' + S(it.id.slice(prefix.length)) + ', ' + S(it.pool) + ', ' + it.level + ', ' + S(it.stem) + ',\n    [' + it.opsi.map(S).join(', ') + '],\n    ' + (isTKP ? '[' + it.skor.join(', ') + ']' : it.kunci) + ', ' + S(it.bahas) + ',\n    [' + it.salah.map(S).join(', ') + '])' + (i < items.length - 1 ? ',' : '') + '\n';
  });
  body += '  ]);\n})();\n';
  fs.writeFileSync(f, head + body);
  const dist = [0, 0, 0, 0, 0]; items.forEach(it => { dist[it.tes === 'TKP' ? it.skor.indexOf(5) : it.kunci]++; });
  console.log(path.basename(f), 'diacak', changed, 'soal; sebaran kunci A–E', dist.join('/'));
}
