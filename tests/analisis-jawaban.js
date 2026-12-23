// Analisis pengecoh dari data jawaban orang sungguhan (tombol "Unduh data jawaban" di menu Laporan, sejak v1.20).
// Pakai: node tests/analisis-jawaban.js file1.json file2.json ... [--sejak v1.20] [--min 10]
//   Satu file per orang. --sejak: hanya jawaban yang dikerjakan pada versi itu atau sesudahnya (teks pengecoh bisa berubah antarversi).
//   --min: jumlah jawaban minimal per soal sebelum soal itu dinilai (bawaan 10).
// Yang ditandai, untuk ditelaah manusia (bukan vonis otomatis):
//   - pengecoh yang dipilih kurang dari 5% penjawab  → pengecoh tidak berfungsi, kandidat diganti
//   - ada pengecoh yang dipilih lebih banyak daripada kunci → periksa kunci dan pembahasan
//   - lebih dari 90% menjawab benar → soal terlalu mudah untuk levelnya
const path = require('path'), fs = require('fs'); global.window = globalThis;
const dir = path.join(__dirname, '..', 'js', 'bank');
require(path.join(dir, 'core.js'));
fs.readdirSync(dir).filter(f => f !== 'core.js' && f.endsWith('.js')).forEach(f => require(path.join(dir, f)));
const arg = process.argv.slice(2), files = [], opsi = { sejak: null, min: 10 };
for (let i = 0; i < arg.length; i++) { if (arg[i] === '--sejak') opsi.sejak = arg[++i]; else if (arg[i] === '--min') opsi.min = +arg[++i]; else files.push(arg[i]); }
if (!files.length) { console.log('Pakai: node tests/analisis-jawaban.js file1.json [file2.json ...] [--sejak v1.20] [--min 10]'); process.exit(0); }
const versi = v => (String(v || '').match(/\d+/g) || []).map(Number), banding = (a, b) => { for (let i = 0; i < 3; i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };
const batas = opsi.sejak ? versi(opsi.sejak) : null, item = new Map(SKD_BANK.items.map(x => [x.id, x])), per = {}, gen = {};
let orang = 0, dilewati = 0;
for (const f of files) {
  let o; try { o = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.log('dilewati (bukan JSON):', f); continue; }
  if (!o || o.format !== 'latihskd26-jawaban' || o.v !== 1 || typeof o.j !== 'object') { console.log('dilewati (bukan file data jawaban):', f); continue; }
  orang++;
  for (const [id, r] of Object.entries(o.j)) {
    if (!Array.isArray(r) || !Number.isInteger(r[0]) || r[0] < -1 || r[0] > 4) continue;
    if (batas && banding(versi(r[1]), batas) < 0) { dilewati++; continue; }
    const it = item.get(id);
    if (it) { const p = per[id] || (per[id] = [0, 0, 0, 0, 0, 0]); p[r[0] < 0 ? 5 : r[0]]++; continue; }
    const g = o.gen && Array.isArray(o.gen[id]) ? o.gen[id][0] : null;      // soal generator: ringkas per sub-materi saja
    if (typeof g === 'string') { const s = gen[g] || (gen[g] = { n: 0 }); s.n++; }
  }
}
console.log(`${orang} file dibaca` + (batas ? `, ${dilewati} jawaban sebelum ${opsi.sejak} dilewati` : '') + `. Soal dinilai bila dijawab minimal ${opsi.min} orang.\n`);
const L = 'ABCDE', baris = [];
let nilai = 0, mati = 0, kunciKalah = 0, mudah = 0;
for (const [id, c] of Object.entries(per)) {
  const it = item.get(id), n = c.slice(0, 5).reduce((a, b) => a + b, 0) + c[5];
  if (n < opsi.min) continue; nilai++;
  const pct = c.map(x => Math.round(100 * x / n)), tanda = [];
  if (it.tes === 'TKP') {
    const rata = c.slice(0, 5).reduce((a, x, i) => a + x * it.skor[i], 0) / Math.max(1, n - c[5]);
    it.skor.forEach((s, i) => { if (s === 1 && c[i] / n < 0.05) { tanda.push(`opsi skor 1 (${L[i]}) hampir tidak dipilih`); mati++; } });
    baris.push(`${id} TKP n=${n} rata-rata skor ${rata.toFixed(2)} | ${L.split('').map((h, i) => `${h}(${it.skor[i]}) ${pct[i]}%`).join(' ')}${c[5] ? ` kosong ${pct[5]}%` : ''}${tanda.length ? '  <-- ' + tanda.join('; ') : ''}`);
    continue;
  }
  const benar = c[it.kunci] / n;
  for (let i = 0; i < 5; i++) if (i !== it.kunci && c[i] / n < 0.05) { tanda.push(`pengecoh ${L[i]} <5%`); mati++; }
  if (c.slice(0, 5).some((x, i) => i !== it.kunci && x > c[it.kunci])) { tanda.push('ada pengecoh yang lebih sering dipilih daripada kunci: periksa kunci'); kunciKalah++; }
  if (benar > 0.9) { tanda.push('>90% benar: terlalu mudah'); mudah++; }
  baris.push(`${id} L${it.level} n=${n} benar ${Math.round(100 * benar)}% | ${L.split('').map((h, i) => `${h}${i === it.kunci ? '*' : ''} ${pct[i]}%`).join(' ')}${c[5] ? ` kosong ${pct[5]}%` : ''}${tanda.length ? '  <-- ' + tanda.join('; ') : ''}`);
}
baris.sort().forEach(b => console.log(b));
console.log(`\nRingkasan: ${nilai} soal dinilai | pengecoh tidak berfungsi: ${mati} | kunci kalah oleh pengecoh: ${kunciKalah} | terlalu mudah: ${mudah}`);
if (Object.keys(gen).length) console.log('Soal generator (tidak dinilai per pengecoh):', Object.entries(gen).map(([k, v]) => `${k} ${v.n}`).join(', '));
