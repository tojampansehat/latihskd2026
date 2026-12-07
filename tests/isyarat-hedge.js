// Penalaran induktif: peluang benar bila peserta selalu memilih opsi yang memuat kata "pengaman"
// (cenderung, kemungkinan, mungkin, sebagian, bila, dapat, bisa). Acak = 20%.
const path = require('path'); global.window = globalThis;
require(path.join(__dirname, '..', 'js', 'bank', 'core.js'));
['', '-to', '-2'].forEach(s => require(path.join(__dirname, '..', 'js', 'bank', 'tiu-penalaran-induktif' + s + '.js')));
const H = /\b(cenderung|kemungkinan|mungkin|sebagian|bila|dapat|bisa)\b/i; let n = 0, p = 0;
SKD_BANK.items.forEach(it => { const h = it.opsi.map(o => H.test(o)), c = h.filter(Boolean).length; if (c) { n++; if (h[it.kunci]) p += 1 / c; } });
console.log('Soal yang punya opsi berkata pengaman:', n, '| peluang benar bila selalu memilihnya:', (100 * p / n).toFixed(1) + '% (acak 20%)');
