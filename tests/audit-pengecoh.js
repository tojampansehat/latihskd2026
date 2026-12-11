// Heuristik pengecoh lemah. (1) TWK/TIU: pengecoh yang tidak berbagi satu pun kata isi dengan stem maupun kunci,
// padahal kunci berbagi kata dengan stem -> kemungkinan "tidak nyambung" sehingga mudah dicoret.
// (2) TKP: pilihan yang terang-terangan kasar/merugikan (mudah dicoret), dihitung per soal.
// Pakai: node tests/audit-pengecoh.js [--rinci]
const path = require('path'), fs = require('fs'); global.window = globalThis;
const dir = path.join(__dirname, '..', 'js', 'bank'); require(path.join(dir, 'core.js'));
fs.readdirSync(dir).filter(f => f !== 'core.js' && f.endsWith('.js')).forEach(f => require(path.join(dir, f)));
const rinci = process.argv.includes('--rinci');
const STOP = new Set('yang dan di ke dari itu ini untuk dengan pada adalah atau tidak dalam karena akan oleh bagi sebagai secara lebih agar juga tetapi semua setiap satu dua tiga anda sikap paling tepat berikut tersebut sebuah seorang kalimat penulisan penggunaan pasal ayat uud nri 1945 menurut'.split(' '));
const W = t => new Set(t.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !STOP.has(w)).map(w => w.slice(0, 6)));
let lemah = 0, soalLemah = 0, n = 0;
const KASAR = /(mengejek|menertawakan|memarahi|membentak|mengusir|menyindir|memusuhi|membenci|mempermalukan|menghina|ikut menyebarkan|meneruskan pesan|memaki|mengancam|kasar|memukul|memalsukan|menyuap|ikut membagikan)/i;
const per = {};
for (const it of SKD_BANK.items.filter(x => x.pool !== 'arsip')) {
  if (it.tes === 'TKP') {
    const k = it.opsi.filter(o => KASAR.test(o)).length, p = per[it.sub] || (per[it.sub] = { n: 0, k1: 0, k2: 0 });
    p.n++; if (k >= 1) p.k1++; if (k >= 2) p.k2++;
    if (rinci && k >= 2) console.log('TKP', it.id, k, 'pilihan kasar |', it.opsi.filter(o => KASAR.test(o)).join(' / '));
    continue;
  }
  if (it.sub === 'bahasa_indonesia' || /^\(|^\d|^[A-Z][a-z]+ \d/.test(it.opsi[it.kunci])) continue;   // pilihan berupa kalimat contoh/angka: heuristik tidak cocok
  n++; const S = W(it.stem), K = W(it.opsi[it.kunci]); const kunciNyambung = [...K].some(w => S.has(w));
  let c = 0;
  it.opsi.forEach((o, i) => { if (i === it.kunci) return; const D = W(o); const nyambung = [...D].some(w => S.has(w) || K.has(w)); if (!nyambung && kunciNyambung) { c++; if (rinci) console.log('TWK/TIU', it.id, '|', o, '|| stem:', it.stem.slice(0, 70).replace(/\n/g, ' ')); } });
  lemah += c; if (c >= 2) soalLemah++;
}
console.log('TWK/TIU diperiksa:', n, 'soal | pengecoh "tidak nyambung":', lemah, '| soal dengan ≥2 pengecoh seperti itu:', soalLemah);
for (const [s, p] of Object.entries(per)) console.log('TKP', s.padEnd(18), p.n, 'soal | ada ≥1 pilihan kasar:', p.k1, '| ≥2:', p.k2);
