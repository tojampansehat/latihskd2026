// v1.20: contoh soal gambar di materi tidak boleh sama dengan soal latihan atau tryout. cek-contoh.js hanya memeriksa ruang seed lama;
// berkas ini memeriksa ruang seed soal gambar berlevel (v6, sejak v1.17) dan model ikon (v7, sejak v1.19):
// latihan = seed ruang + 1 … N, tryout = seed ruang + dasar paket + 1 … 5000 (v6); untuk model ikon (v7) soal tryout yang benar-benar terpilih.
// Sama = ID isi sama atau gambar soalnya persis sama. Untuk model ikon juga: terlalu mirip = susunan kelompok dan warna ketiga kotak
// sama (bendanya boleh beda), atau aturan dan susunan gambar ketiga sama dengan pasangan kelompok yang sama. Contoh beranotasi
// model ikon (js/ikon-materi.js) ikut diperiksa, dan contoh model ikon tidak boleh mirip satu sama lain.
// Pakai: node tests/cek-gambar-materi.js [N]   (bawaan N = 20000; 10–20 menit)
global.window = globalThis;
const path = require('path'), A = p => path.join(__dirname, '..', p);
['js/gen-figural.js', 'js/gen-figural6.js', 'js/ikon.js', 'js/gen-ikon.js', 'js/ikon-materi.js', 'js/materi-contoh.js'].forEach(f => require(A(f)));
const X = GEN_FIGURAL._ikon, N = +process.argv[2] || 20000;
const BASE = { to1: 1e6, to2: 2e6, to3: 3e6, demo: 4e6, kilat: 5e6, kilat_hitung: 6e6, diag: 7e6, to4: 8e6, to5: 9e6, to6: 1e7 };
const pola = it => [X.kp(it.cek.A), X.kp(it.cek.B), X.kp(it.cek.C)].join('|');
const aturanC = it => [it.cek.kel.slice().sort().join('-'), it.cek.T.m, it.cek.T.w, it.cek.T.k, X.kp(it.cek.C)].join('|');
let gagal = 0; const ok = (c, m) => { if (!c) { gagal++; console.log('MASALAH:', m); } };
let total = 0, t0 = Date.now();
for (const sub of ['serial', 'analogi_gambar', 'penalaran_matriks']) {
  const g = GEN_FIGURAL[sub];
  for (const ruang of [6e9, 7e9]) {
    const materi = [];
    (MATERI_CONTOH[sub] || []).filter(c => c.gen >= ruang && c.gen < ruang + 1e9).forEach(c => materi.push(['contoh soal ' + c.gen, g.make(c.gen)]));
    if (sub === 'analogi_gambar' && ruang === 7e9) materi.push(['contoh beranotasi ' + IKON_MATERI.CONTOH_SEED, IKON_MATERI.contohItem()]);
    if (!materi.length) continue;
    materi.forEach(([nm, it]) => ok(it, sub + ' ' + nm + ': soal tidak terbentuk'));
    const ikon = ruang === 7e9;
    if (ikon) for (let i = 0; i < materi.length; i++) for (let j = i + 1; j < materi.length; j++) {
      const a = materi[i][1], b = materi[j][1];
      ok(pola(a) !== pola(b) && aturanC(a) !== aturanC(b) && a.cek.T.m + a.cek.T.w + a.cek.T.k !== b.cek.T.m + b.cek.T.w + b.cek.T.k, materi[i][0] + ' terlalu mirip dengan ' + materi[j][0]);
    }
    const peta = new Map();
    materi.forEach(([nm, it]) => { peta.set('id:' + it.id, nm); peta.set('svg:' + it.svg, nm); if (ikon) { peta.set('p:' + pola(it), nm); peta.set('a:' + aturanC(it), nm); } });
    if (ikon) {
      // model ikon: soal latihan yang mirip contoh materi dilewati oleh aplikasi (IKON_MATERI.mirip di pickLatihan), jadi di sini
      // cukup dihitung; soal tryout dipilih tanpa penyaring itu, jadi ketiga soal model ikon TO 4–6 harus benar-benar berbeda.
      let lewat = 0;
      for (let i = 1; i <= N; i++) { const it = g.make(ruang + i); if (!it) continue; total++; if (IKON_MATERI.mirip(it)) lewat++; }
      materi.forEach(([nm, it]) => ok(IKON_MATERI.mirip(it), nm + ': penyaring latihan tidak mengenali contoh ini'));
      for (const p of ['to4', 'to5', 'to6']) {
        let t = ruang + BASE[p], it = null;
        for (let k = 0; k < 20000 && !it; k++) { if (g.levelV7(t + 1) !== 2) { t++; continue; } const c = g.make(++t); if (c && c.level === 2) it = c; }
        ok(it && !IKON_MATERI.mirip(it), `soal model ikon ${p} sama atau terlalu mirip dengan contoh materi`);
      }
      console.log(`${sub} model ikon: ${lewat} dari ${N} seed latihan pertama mirip contoh materi dan dilewati aplikasi`);
      continue;
    }
    const seeds = []; for (let i = 1; i <= N; i++) seeds.push(['latihan', ruang + i]);
    Object.entries(BASE).forEach(([p, b]) => { for (let i = 1; i <= 5000; i++) seeds.push([p, ruang + b + i]); });
    for (const [asal, sd] of seeds) {
      const it = g.make(sd); if (!it) continue; total++;
      const kunci = ['id:' + it.id, 'svg:' + it.svg].concat(ikon && it.cek && it.cek.T ? ['p:' + pola(it), 'a:' + aturanC(it)] : []);
      const hit = kunci.map(k => peta.get(k)).find(Boolean);
      if (hit && !materi.some(([nm, m]) => m && m.id === it.id && sd === +nm.split(' ').pop())) ok(false, `${sub} ${hit} sama atau terlalu mirip dengan soal ${asal} seed ${sd}`);
    }
    console.log(`${sub} ruang ${ruang / 1e9}e9: ${materi.length} contoh dibandingkan, ${Math.round((Date.now() - t0) / 1000)} detik berjalan`);
  }
}
console.log(`${total} soal latihan/tryout dibandingkan`);
if (gagal) { console.log(gagal + ' masalah'); process.exit(1); } else console.log('LULUS');
