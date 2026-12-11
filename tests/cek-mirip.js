// Mencari soal tulisan tangan yang terlalu mirip (Jaccard kata pada stem ≥ ambang) dan pilihan ganda yang kembar dalam satu soal.
// Pakai: node tests/cek-mirip.js [ambang=0.5]
const path = require('path'), fs = require('fs'); global.window = globalThis;
const dir = path.join(__dirname, '..', 'js', 'bank'); require(path.join(dir, 'core.js'));
fs.readdirSync(dir).filter(f => f !== 'core.js' && f.endsWith('.js')).forEach(f => require(path.join(dir, f)));
const TH = +(process.argv[2] || 0.5), STOP = new Set('yang dan di ke dari itu ini untuk dengan pada adalah atau anda sikap tersebut paling tepat berikut sebuah seorang dalam karena tidak akan lebih'.split(' '));
const W = it => new Set(it.stem.toLowerCase().replace(/[^a-z0-9à-ÿ\s]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w)));
const its = SKD_BANK.items.filter(it => it.pool !== 'arsip').map(it => ({ it, w: W(it) })); let n = 0;
for (let i = 0; i < its.length; i++) for (let j = i + 1; j < its.length; j++) {
  const a = its[i].w, b = its[j].w; if (!a.size || !b.size) continue;
  let inter = 0; a.forEach(x => { if (b.has(x)) inter++; }); const J = inter / (a.size + b.size - inter);
  if (J >= TH) { n++; console.log(J.toFixed(2), its[i].it.id, '|', its[j].it.id, '|', its[i].it.stem.slice(0, 60).replace(/\n/g, ' '), '||', its[j].it.stem.slice(0, 60).replace(/\n/g, ' ')); }
}
const dup = SKD_BANK.items.filter(it => new Set(it.opsi.map(o => o.trim())).size < 5);
console.log('Pasangan stem mirip (≥' + TH + '):', n, '| soal dengan pilihan kembar:', dup.length, '| total soal:', SKD_BANK.items.length);
