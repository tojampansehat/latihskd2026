// Audit skor TKP terhadap rubrik konsensus (lihat docs/rubrik-tkp.md). Menandai pilihan yang skornya
// berlawanan dengan pola umum. Hasilnya daftar untuk ditelaah manusia, bukan vonis otomatis.
const path = require('path'), fs = require('fs'); global.window = globalThis;
const dir = path.join(__dirname, '..', 'js', 'bank'); require(path.join(dir, 'core.js'));
fs.readdirSync(dir).filter(f => f.startsWith('tkp-')).forEach(f => require(path.join(dir, f)));
const R = [
  ['R1 eskalasi biasa diberi 5', (o, s, it) => s === 5 && it.sub !== 'anti_radikalisme' && /atasan/.test(o) && /(izin|arahan|keputusan|menyerahkan|melapor|melaporkan)/.test(o) && !/(sambil|lalu|dan (meng|mem|men|me))/.test(o)],
  ['R2 pelanggaran serius: lapor resmi ≤3', (o, s, it) => it.sub === 'anti_radikalisme' && s <= 3 && /(lapor|pengaduan|aparat|berwenang|panitia|pimpinan)/.test(o) && !/(tanpa|diam-diam)/.test(o)],
  ['R3 menunggu diberi ≥4', (o, s) => s >= 4 && /(menunggu|tunggu)/.test(o) && !/(sambil|tidak menunggu)/.test(o)],
  ['R4 membiarkan/mengabaikan ≥4', (o, s) => s >= 4 && /^(membiarkan|mengabaikan|diam)/.test(o)],
  ['R5 keluar grup ≥4', (o, s) => s >= 4 && /keluar dari grup/.test(o) && !/(lapor|bukti)/.test(o)],
  ['R6 mengambil alih semua diberi 5', (o, s) => s === 5 && /(mengambil alih|semuanya sendiri|seluruhnya sendiri|semua sendiri)/.test(o)],
];
// Sudah ditelaah 6–7 Des 2026 dan dinilai sesuai konteks (misalnya melapor insiden keamanan memang prosedur, atau
// "menunggu" yang disertai tindakan sopan layak 4). Soal baru yang tertandai tetap muncul.
const DITELAAH = new Set('PEL-L53 TIK-T107 TIK-T303 PRO-L22 PRO-L30 RAD-L19 RAD-L23 RAD-T206 RAD-T303 PEL-L13 PEL-L21 PEL-L25 PEL-L29 PEL-L01 PEL-L07 PEL-T106 PEL-T202 PEL-T305 JEJ-T305 PRO-T301 PRO-T305 SOS-T107 TIK-T105 RAD-L32 RAD-L45 RAD-L46 RAD-L49 PEL-L44 PRO-L36 PRO-L49'.split(' '));
let n = 0, lewat = 0; const per = {};
for (const it of SKD_BANK.items) it.opsi.forEach((o, i) => R.forEach(([nama, f]) => { if (f(o.toLowerCase(), it.skor[i], it)) { if (DITELAAH.has(it.id)) { lewat++; return; } n++; per[nama] = (per[nama] || 0) + 1; console.log(nama, '|', it.id, '| skor', it.skor[i], '|', o, '|| skor 5:', it.opsi[it.skor.indexOf(5)]); } }));
console.log('Perlu ditelaah:', n, '| sudah ditelaah:', lewat, JSON.stringify(per), '| soal TKP:', SKD_BANK.items.length);
