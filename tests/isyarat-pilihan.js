// Menguji soal buatan generator terhadap cara menebak tanpa memahami soal.
// Pakai: node tests/isyarat-pilihan.js   (keluar dengan kode 1 bila ada yang di atas 30%; menebak acak = 20%)
// Yang diuji hanya ruang seed yang dipakai latihan dan tryout saat ini. Ruang seed lama soal gambar
// (sebelum v1.6) hanya ditampilkan sebagai pembanding, karena dipakai untuk membaca riwayat lama.
const path = require('path'); global.window = globalThis;
['gen-figural.js', 'gen-figural6.js', 'gen-numerik.js', 'gen-deret.js', 'gen-verbal.js'].forEach(f => require(path.join(__dirname, '..', 'js', f)));
const BATAS = 0.30, R = (a, n) => [...Array(n).keys()].map(i => a + i + 1);
let gagal = 0;
function lapor(nama, nilai, aktif) {
  const buruk = aktif && Object.values(nilai).some(v => v > BATAS); if (buruk) gagal++;
  console.log((buruk ? 'GAGAL ' : aktif ? 'ok    ' : '(lama)') + ' ' + nama.padEnd(42) + Object.entries(nilai).map(([k, v]) => k + ' ' + (v * 100).toFixed(0) + '%').join(' | '));
}
function strategi(items, skor) {           // skor(opsi, semua) makin besar = makin dipilih; seri dibagi rata
  let b = 0; items.forEach(it => { const s = it._o.map(x => skor(x, it._o)); const mx = Math.max(...s); const top = s.map((v, i) => v === mx ? i : -1).filter(i => i >= 0); if (top.includes(it._k)) b += 1 / top.length; });
  return b / items.length;
}
const ATR = ['b', 'i', 'j', 'r', 'p', 'q'], V = (x, a) => x[a] == null || (a === 'j' && x[a] === 0) ? null : x[a];
const sim = (x, y) => x.g ? (() => { const A = new Set(x.g), B = new Set(y.g), I = [...A].filter(k => B.has(k)).length; return I / (A.size + B.size - I); })() : ATR.filter(a => V(x, a) === V(y, a)).length;
const mirip = (x, all) => all.reduce((t, y) => t + (y === x ? 0 : sim(x, y)), 0);
// v1.17: juga "coret yang mengubah unsur tetap atau memakai bentuk/isi yang tidak ada di soal, lalu tebak" dan "suara terbanyak tiap unsur"
function selSoal(it) { const k = it.cek; return k.seq || (k.A ? [k.A, k.B, k.C] : k.M ? k.M.flat().filter(Boolean) : []); }
function coret(it) {
  const O = it._o, C = selSoal(it); if (O[0].g || !C.length) return null;
  const tetap = ATR.filter(a => C.every(x => V(x, a) === V(C[0], a)));
  let hidup = O.map((_, i) => i).filter(i => tetap.every(a => V(O[i], a) === V(C[0], a)));
  const h2 = hidup.filter(i => ['b', 'i'].every(a => C.some(x => x[a] === O[i][a]))); if (h2.includes(it._k)) hidup = h2;
  return hidup.includes(it._k) ? 1 / hidup.length : 0;
}
function suara(x, all) { return ATR.reduce((t, a) => t + all.filter(y => V(y, a) === V(x, a)).length, 0); }
function figural(sub, base, aktif, label) {
  const seen = new Set(), items = [];
  for (const s of R(base, 3000)) { const it = GEN_FIGURAL[sub].make(s); if (it && !seen.has(it.id)) { seen.add(it.id); it._o = it.cek.opsi; it._k = it.kunci; items.push(it); } }
  const c = items.map(coret).filter(x => x != null);
  lapor(sub + ' ' + label, { 'paling mirip': strategi(items, mirip), 'paling beda': strategi(items, (x, a) => -mirip(x, a)), 'suara terbanyak': strategi(items, suara), 'coret lalu tebak': c.length ? c.reduce((t, x) => t + x, 0) / c.length : 0 }, aktif);
}
['serial', 'analogi_gambar', 'penalaran_matriks'].forEach(sub => { figural(sub, 6e9, true, '(v1.17)'); figural(sub, 3e9, false, '(ruang v1.6)'); figural(sub, 0, false, '(ruang lama)'); });

// perbandingan kuantitatif tiga data: urutan yang paling "tengah"
const pos = s => { const o = {}; s.split(' < ').forEach((g, k) => g.split(' = ').forEach(n => o[n] = k)); return o; };
const jarak = (x, y) => { const a = pos(x), b = pos(y); return [['P', 'Q'], ['P', 'R'], ['Q', 'R']].filter(p => Math.sign(a[p[0]] - a[p[1]]) !== Math.sign(b[p[0]] - b[p[1]])).length; };
function tigaData(base, aktif) { const seen = new Set(), items = [];
  for (const s of R(base, 6000)) { const it = GEN_NUMERIK.perbandingan_kuantitatif.make(s); if (it && !seen.has(it.id) && it.kunci < 4) { seen.add(it.id); it._o = it.opsi.slice(0, 4); it._k = it.kunci; items.push(it); } }
  const tengah = strategi(items, (x, a) => -a.reduce((t, y) => t + jarak(x, y), 0));   // dikali 4/5: soal berkunci E tidak bisa ditebak dengan cara ini
  lapor('PK tiga data (kunci A–D)' + (aktif ? '' : ' (ruang lama)'), { 'paling tengah': tengah * 4 / 5, 'paling pinggir': strategi(items, (x, a) => a.reduce((t, y) => t + jarak(x, y), 0)) * 4 / 5 }, aktif); }
tigaData(GEN_NUMERIK.perbandingan_kuantitatif.v3, true); tigaData(GEN_NUMERIK.perbandingan_kuantitatif.v3lama, false);

// pilihan angka: nilai tengah dan nilai yang paling rapat dengan pilihan lain
const val = s => { const t = String(s).replace(/\./g, '').replace(',', '.').replace('−', '-').replace(/[^\d.\-\/]/g, ''); if (t.includes('/')) { const [a, b] = t.split('/'); return +a / +b; } return parseFloat(t); };
function angka(nama, gen, seeds) {
  const seen = new Set(), items = [];
  for (const s of seeds) { const it = gen(s); if (!it || seen.has(it.id)) continue; const v = it.opsi.map(val); if (v.some(isNaN)) continue; seen.add(it.id); it._o = v; it._k = it.kunci; items.push(it); }
  lapor(nama, { 'nilai tengah': strategi(items, (x, a) => -a.reduce((t, y) => t + Math.abs(x - y), 0)), 'paling rapat': strategi(items, (x, a) => -Math.min(...a.filter(y => y !== x).map(y => Math.abs(x - y)))) }, true);
}
angka('berhitung', s => GEN_NUMERIK.berhitung.make(s), R(0, 3000).concat(R(1e9, 3000)));
angka('soal cerita', s => GEN_NUMERIK.soal_cerita.make(s), R(0, 3000).concat(R(1e9, 3000)));
angka('deret angka', s => GEN_DERET.make(s), R(0, 3000).concat(R(1e9, 3000)));
angka('deret angka: tabel (v1.11)', s => GEN_DERET.make(s), R(3e9, 6000));
angka('soal cerita: kombinatorika (v1.13)', s => { const it = GEN_NUMERIK.soal_cerita.make(s); return it && /^GSC3_/.test(it.id) ? it : null; }, R(3e9, 20000));
angka('soal cerita: dua langkah (v1.14)', s => GEN_NUMERIK.soal_cerita.make(s), R(5e9, 20000));

// pilihan kalimat: terpanjang dan terpendek
function panjang(nama, gen, seeds, filt) {
  const seen = new Set(), items = [];
  for (const s of seeds) { const it = gen(s); if (it && !seen.has(it.id) && (!filt || filt(it))) { seen.add(it.id); it._o = it.opsi.map(o => o.length); it._k = it.kunci; items.push(it); } }
  lapor(nama, { terpanjang: strategi(items, x => x), terpendek: strategi(items, x => -x) }, true);
}
panjang('silogisme', s => GEN_VERBAL.silogisme.make(s), R(0, 4000));
panjang('analitis (pasti benar)', s => GEN_VERBAL.analitis.make(s), R(0, 4000).concat(R(1e9, 4000)), it => /q1/.test(it.pola));
// v1.14 analitis dua dimensi: pilihan berupa nama, kota, hari, atau pernyataan. Diuji: pilihan yang paling sering /
// paling jarang disebut di syarat, dan (untuk "pasti benar") pilihan terpanjang/terpendek. Batas 30%.
(function () {
  const H = {};
  for (const s of R(5e9, 8000)) {
    const it = GEN_VERBAL.analitis.make(s); if (!it) continue;
    const L = it.stem.split('\n').filter(l => l.startsWith('• ')).join(' '), tanya = it.stem.trim().split('\n').pop();
    const jenis = it.pola === 'dua_dimensi_q1' ? 'pasti benar' : /^Ke kota/.test(tanya) ? 'kota mana' : /^Siapa/.test(tanya) ? 'siapa' : 'hari apa';
    const sebut = o => jenis === 'pasti benar' ? o.split(/[ .]/).filter(w => w && /^[A-Z]/.test(w) && !/^(Petugas|Senin|Selasa|Rabu|Kamis|Jumat)$/.test(w)).reduce((t, w) => t + L.split(w).length - 1, 0) : L.split(o).length - 1;
    const sk = f => { const v = it.opsi.map(f), mx = Math.max(...v), top = v.map((x, j) => x === mx ? j : -1).filter(j => j >= 0); return top.includes(it.kunci) ? 1 / top.length : 0; };
    const u = { 'paling sering disebut': sk(sebut), 'paling jarang disebut': sk(o => -sebut(o)) };
    if (jenis === 'pasti benar') { u.terpanjang = sk(o => o.length); u.terpendek = sk(o => -o.length); }
    for (const k in u) { const h = (H[jenis] = H[jenis] || {}); h[k] = h[k] || [0, 0]; h[k][0] += u[k]; h[k][1]++; }
  }
  for (const j in H) { const v = {}; for (const k in H[j]) v[k] = H[j][k][0] / H[j][k][1]; lapor('analitis dua dimensi: ' + j, v, true); }
})();
// v1.13 teka-teki jujur–bohong: pilihannya lima nama, jadi yang diuji adalah isyarat dari isi pernyataan.
// Batasnya 35%, bukan 30%: beberapa isyarat sebenarnya deduksi setengah jalan yang sah. Contoh: dengan syarat
// "hanya satu yang jujur", dua orang yang sama-sama berkata "bukan saya" tidak mungkin keduanya berbohong,
// jadi pelakunya hampir pasti salah satu dari mereka. Isyarat seperti itu tidak bisa dihapus tanpa merusak logikanya.
(function () {
  const H = {}, BJ = 0.35;
  for (const s of R(3e9, 20000)) {
    const it = GEN_VERBAL.analitis.make(s); if (!it || !/^jujur/.test(it.pola)) continue;
    const L = it.stem.split('\n').filter(l => l.startsWith('• ')), N = L.map(l => l.slice(2).split(':')[0]), key = it.opsi[it.kunci];
    const tag = it.pola + (/hanya satu orang yang berkata jujur/.test(it.stem) ? ' jujur' : ' bohong');
    const sk = f => { const v = N.map((n, j) => L.reduce((t, l, i) => t + f(l.split(': ')[1], n, i === j), 0)); const mx = Math.max(...v), top = N.filter((n, j) => v[j] === mx); return top.includes(key) ? 1 / top.length : 0; };
    const uji = { 'paling dituduh': (t, n) => t.startsWith('“' + n + ' yang ') ? 1 : 0, 'disebut bukan-X': (t, n) => t.startsWith('“Bukan ' + n + ' ') ? 1 : 0,
      'disebut berbohong': (t, n) => t === '“' + n + ' berbohong.”' ? 1 : 0, 'paling sering disebut': (t, n) => t.includes(n) ? 1 : 0, 'paling jarang disebut': (t, n) => t.includes(n) ? -1 : 0,
      'berkata bukan saya': (t, n, me) => me && t.startsWith('“Bukan saya') ? 1 : 0, 'berkata X berbohong': (t, n, me) => me && / berbohong\.”$/.test(t) ? 1 : 0, 'menuduh': (t, n, me) => me && / yang /.test(t) && !/^“(Bukan|Yang) /.test(t) ? 1 : 0 };
    for (const k in uji) { const h = (H[tag] = H[tag] || {}); h[k] = h[k] || [0, 0]; h[k][0] += sk(uji[k]); h[k][1]++; }
  }
  for (const tag in H) { const v = {}; let mx = 0, nm = ''; for (const k in H[tag]) { const x = H[tag][k][0] / H[tag][k][1]; if (x > mx) { mx = x; nm = k; } }
    const buruk = mx > BJ; if (buruk) gagal++;
    console.log((buruk ? 'GAGAL ' : 'ok    ') + ' ' + ('jujur–bohong ' + tag).padEnd(42) + 'isyarat terkuat: ' + nm + ' ' + (mx * 100).toFixed(0) + '% (batas ' + BJ * 100 + '%)'); }
})();
console.log(gagal ? '\n' + gagal + ' generator di atas ' + BATAS * 100 + '%' : '\nSemua generator aktif di bawah ' + BATAS * 100 + '%, teka-teki jujur–bohong di bawah 35% (menebak acak 20%).');
process.exit(gagal ? 1 : 0);
