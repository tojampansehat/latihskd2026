// Mengekspor semua soal numerik unik dari 20.000 seed per sub-materi (dipakai verifikasi_numerik.py).
const path = require('path'); global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'gen-numerik.js'));
const out = [];
for (const sub of ['berhitung', 'perbandingan_kuantitatif', 'soal_cerita']) {
  const seen = new Set();
  const seeds = [...Array(20000).keys()].map(i => i + 1).concat(GEN_NUMERIK[sub].v2 ? [...Array(20000).keys()].map(i => 1e9 + i + 1) : []).concat(GEN_NUMERIK[sub].v3 ? [...Array(20000).keys()].map(i => 2e9 + i + 1).concat([...Array(20000).keys()].map(i => 3e9 + i + 1)) : []).concat(GEN_NUMERIK[sub].v5 ? [...Array(20000).keys()].map(i => GEN_NUMERIK[sub].v5 + i + 1) : []);
  for (const s of seeds) { const it = GEN_NUMERIK[sub].make(s); if (it && !seen.has(it.id)) { seen.add(it.id); out.push(it); } }
}
process.stdout.write(JSON.stringify(out));
