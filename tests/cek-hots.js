// Uji soal kasus HOTS TWK (v1.18): struktur, isyarat permukaan, dan komposisi tryout 4–6.
// - setiap aspek TWK non-bahasa punya paling sedikit 30 soal latihan HOTS
// - soal ≤ 4 kalimat, selisih panjang pilihan ≤ 30 huruf, alasan pengecoh berlabel jebakan, pembahasan diawali "Kata kunci"
// - tidak menanyakan nomor pasal; pasal boleh disebut di soal, yang ditanya penerapannya
// - isyarat permukaan per aspek: kunci terpanjang ≤ 25%, tidak ada peringkat panjang kunci > 40%,
//   kata mutlak dan pola dua langkah tidak hanya muncul di pengecoh atau hanya di kunci
// - sebaran kunci latihan rata (6 per huruf) dan tidak membentuk pola berulang
// - tryout 1–3 tidak memuat soal HOTS; setiap aspek tryout 4–6 tetap 6 soal
// Pemakaian: node tests/cek-hots.js
global.window = globalThis; const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..') + '/';
const html = fs.readFileSync(R + 'index.html', 'utf8');
[...html.matchAll(/src="(js\/bank\/[^"]+)"/g)].forEach(m => require(R + m[1]));
const B = SKD_BANK, LET = 'ABCDE'; let gagal = 0;
const ok = (c, m) => { if (!c) { gagal++; console.log('GAGAL:', m); } };
const ASPEK = ['nasionalisme', 'integritas', 'bela_negara', 'empat_konsensus'];
const kal = s => s.replace(/…$/, '').split(/(?<=[.?!])\s+(?=[A-Z"(])/).filter(t => t.trim().length > 3).length;
const MUTLAK = /\b(semua|seluruh|setiap|apa pun|hanya|saja|tanpa|sama sekali|selalu|pasti)\b/i, DUA = /(, lalu |, sambil | sambil |, kemudian |, sedangkan |, serta )/i;
const hots = B.items.filter(x => x.hots && x.pool !== 'arsip');
ok(B.errors.length === 0, 'bank error: ' + JSON.stringify(B.errors));
ASPEK.forEach(sub => {
  const it = hots.filter(x => x.sub === sub), lat = it.filter(x => x.pool === 'latihan');
  ok(lat.length >= 30, sub + ': soal latihan HOTS ' + lat.length + ' (minimal 30)');
  const rk = [0, 0, 0, 0, 0], st = { mk: 0, md: 0, dk: 0, dd: 0 }; let terpanjang = 0;
  it.forEach(x => {
    const L = x.opsi.map(o => o.length), lain = L.filter((_, i) => i !== x.kunci);
    if (L[x.kunci] > Math.max(...lain)) terpanjang++;
    rk[L.filter(l => l > L[x.kunci]).length]++;
    ok(kal(x.stem) <= 4, x.id + ': soal ' + kal(x.stem) + ' kalimat (maks. 4)');
    ok(Math.max(...L) - Math.min(...L) <= 30, x.id + ': selisih panjang pilihan ' + (Math.max(...L) - Math.min(...L)));
    ok(new Set(x.opsi).size === 5 && x.salah.length === 5, x.id + ': perlu 5 pilihan berbeda dan 5 alasan');
    x.salah.forEach((s, i) => ok(i === x.kunci ? s === '' : /^[A-Z][^:]{2,40}: \S/.test(s), x.id + ': alasan ' + LET[i] + (i === x.kunci ? ' harus kosong' : ' tanpa label jebakan')));
    ok(/^Kata kunci: /.test(x.bahas), x.id + ': pembahasan harus diawali "Kata kunci:"');
    ok(!/pasal (berapa|apa)\b|terdapat (dalam|pada) pasal\b|diatur dalam pasal …$/i.test(x.stem), x.id + ': jangan menanyakan nomor pasal');
    x.opsi.forEach((o, i) => { const k = i === x.kunci; if (MUTLAK.test(o)) st[k ? 'mk' : 'md']++; if (DUA.test(o)) st[k ? 'dk' : 'dd']++; });
  });
  const n = it.length, pk = v => v / n, pd = v => v / (4 * n);
  ok(terpanjang / n <= 0.25, sub + ': kunci terpanjang ' + Math.round(100 * terpanjang / n) + '% (maks. 25%)');
  ok(Math.max(...rk) / n <= 0.40, sub + ': peringkat panjang kunci timpang ' + rk.join('/'));
  ok(Math.abs(pk(st.mk) - pd(st.md)) <= 0.15, sub + ': kata mutlak kunci ' + Math.round(100 * pk(st.mk)) + '% vs pengecoh ' + Math.round(100 * pd(st.md)) + '%');
  ok(Math.abs(pk(st.dk) - pd(st.dd)) <= 0.15, sub + ': pola dua langkah kunci ' + Math.round(100 * pk(st.dk)) + '% vs pengecoh ' + Math.round(100 * pd(st.dd)) + '%');
  const ks = [0, 0, 0, 0, 0]; lat.forEach(x => ks[x.kunci]++);
  ok(Math.max(...ks) - Math.min(...ks) <= 1, sub + ': sebaran kunci latihan ' + ks.join('/'));
  const urut = lat.map(x => LET[x.kunci]).join('');
  ok(!/(ABCDE){2}/.test(urut), sub + ': urutan kunci latihan berpola berulang (' + urut + ')');
  for (let i = 2; i < urut.length; i++) ok(!(urut[i] === urut[i - 1] && urut[i] === urut[i - 2]), sub + ': tiga kunci sama berturut-turut di ' + lat[i].id);
  console.log(sub.padEnd(16), 'HOTS', n, '| latihan', lat.length, '| kunci terpanjang', Math.round(100 * terpanjang / n) + '%', '| peringkat', rk.join('/'), '| mutlak', Math.round(100 * pk(st.mk)) + '/' + Math.round(100 * pd(st.md)) + '%', '| dua langkah', Math.round(100 * pk(st.dk)) + '/' + Math.round(100 * pd(st.dd)) + '%');
});
['to1', 'to2', 'to3'].forEach(p => ok(!B.items.some(x => x.pool === p && x.hots), p + ': tryout 1–3 tidak boleh berubah (ada soal HOTS)'));
['to4', 'to5', 'to6'].forEach(p => ASPEK.forEach(sub => {
  const it = B.items.filter(x => x.pool === p && x.sub === sub);
  ok(it.length === 6, p + '/' + sub + ': ' + it.length + ' soal (harus 6)');
  ok(it.some(x => x.hots), p + '/' + sub + ': belum ada soal HOTS');
}));
// soal HOTS tryout tidak boleh dipakai di latihan, dan id-nya unik
const ids = hots.map(x => x.id); ok(new Set(ids).size === ids.length, 'id soal HOTS kembar');
ok(hots.filter(x => /-X\d/.test(x.id)).every(x => /^to[4-6]$/.test(x.pool)), 'soal X harus berada di tryout 4–6');
console.log(hots.length + ' soal HOTS diperiksa'); if (gagal) { console.log(gagal + ' masalah'); process.exit(1); } else console.log('LULUS');
