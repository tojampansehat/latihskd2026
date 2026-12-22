// Uji isi (bukan hanya nomor ID): soal tryout tidak boleh "sama" dengan soal latihan atau soal tryout paket lain.
// Dibuat 12 Des 2026 (v1.15.2) setelah pemeriksaan menemukan soal latihan dengan skenario dan jawaban terbaik
// yang hampir sama dengan soal tryout (misalnya "warga menelepon nomor pribadi malam hari").
//  1. Skenario mirip: kalimat soal DAN jawaban terbaiknya sama-sama banyak beririsan kata.
//  2. Jawaban bocor: kunci soal tryout tertulis di KALIMAT SOAL latihan yang topiknya sama.
// Soal generator dijaga di aplikasi (js/app.js: sidikSoal dan bukanTO), bukan di sini.
// Pasangan yang sudah dibaca manusia dan dinilai berbeda dicatat di TELAAH. Pemakaian: node tests/cek-latihan-to.js
global.window = globalThis; const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..', 'js', 'bank') + '/';
require(D + 'core.js'); fs.readdirSync(D).filter(f => f !== 'core.js').forEach(f => require(D + f));
const B = SKD_BANK.items.filter(i => i.pool === 'latihan' || /^to\d$/.test(i.pool));
const norm = t => String(t == null ? '' : t).toLowerCase().replace(/[“”"'.,;:!?()…]/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set('yang dengan dalam adalah untuk dari pada atau tidak oleh sebagai kepada akan juga lebih tersebut berikut paling menurut terdapat sikap anda seorang sebuah dapat harus karena mereka telah agar saat bahwa setiap usulan sedang padahal sudah masih ingin meminta diminta beberapa banyak lalu dulu'.split(' '));
const kata = t => new Set(norm(t).split(' ').filter(w => w.length > 3 && !STOP.has(w)));
const ov = (a, b) => { const A = kata(a), C = kata(b); let n = 0; A.forEach(w => C.has(w) && n++); return n / Math.max(1, Math.min(A.size, C.size)); };
const UMUM = new Set('sila nilai dasar bela negara bangsa pancasila mencerminkan tecermin sesuai sejalan terutama menonjol'.split(' '));
const kataIsi = (x, y) => { const A = kata(x), C = kata(y); let n = 0; A.forEach(w => C.has(w) && !UMUM.has(w) && n++); return n; };
const terbaik = it => it.skor ? it.opsi[it.skor.indexOf(5)] : it.opsi[it.kunci];
const situasi = it => it.tes === 'TKP' || /Sikap Anda|Usulan Anda|Sikap ini|Kebijakan ini|Kegiatan ini|mencerminkan|tecermin|menonjol/.test(it.stem);
// Ditelaah 12 Des 2026: temanya bersinggungan, tetapi dilema atau jawaban terbaiknya berbeda.
const TELAAH = new Set([
  // v1.18: BEL-H16 (gugatan jalan tol, taat putusan) dan BEL-T405 (pemilu dan pajak) sama-sama berkunci "sadar berbangsa dan bernegara", tetapi kasusnya berbeda; pilihannya memang lima nilai dasar yang sama.
  'BEL-H16~BEL-T405',
  'RAD-L37~RAD-T602', 'JEJ-L14~JEJ-T601', 'TIK-L35~TIK-T601', 'RAD-L43~RAD-T606', 'PEL-L42~PEL-T608', 'PRO-T508~PRO-T608',
  'SOS-L15~SOS-T606', 'SOS-L30~SOS-T205', 'JEJ-L16~JEJ-T405', 'JEJ-L10~JEJ-T405', 'JEJ-L31~JEJ-T404', 'JEJ-L06~JEJ-T606',
  'PEL-L07~PEL-T508', 'RAD-L32~RAD-T102', 'PEL-L09~PEL-T208', 'PEL-L34~PEL-T208', 'PEL-T208~PEL-T507', 'PRO-L43~PRO-T608',
  'PEL-L52~PEL-T202', 'PRO-L51~PRO-T102',
  'TIK-L34~TIK-T302', 'TIK-L03~TIK-T102', 'TIK-L05~TIK-T202', 'TIK-T202~TIK-T304', 'RAD-L50~RAD-T302', 'JEJ-T104~JEJ-T204',
  'PEL-L49~PEL-T101', 'PEL-L52~PEL-T101', 'PRO-T302~PRO-T505',
  'JEJ-T101~JEJ-T305', 'SOS-L16~SOS-T202', 'EMP-L14~EMP-T601', 'EMP-L14~EMP-V301', 'EMP-T601~EMP-V301'
].map(p => p.split('~').sort().join('~')));
let gagal = 0;
for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
  const a = B[i], b = B[j]; if (a.sub !== b.sub) continue;
  const keduanyaSituasi = situasi(a) && situasi(b);
  const ta = /^to/.test(a.pool), tb = /^to/.test(b.pool); if (!ta && !tb) continue; if (ta && tb && a.pool === b.pool) continue;
  const s = ov(a.stem, b.stem), k = ov(terbaik(a), terbaik(b));
  const samaKunci = !a.skor && !b.skor && norm(terbaik(a)) === norm(terbaik(b)) && norm(terbaik(a)).length >= 6;
  const mirip = (keduanyaSituasi && ((s >= 0.5 && k >= 0.2) || (s >= 0.42 && k >= 0.3) || (s >= 0.35 && k >= 0.5) || s >= 0.55)) || (samaKunci && s >= 0.3) || (samaKunci && keduanyaSituasi && kataIsi(a.stem, b.stem) >= 2);
  if (mirip && !TELAAH.has([a.id, b.id].sort().join('~'))) { gagal++; console.log('GAGAL skenario mirip:', a.id, '(' + a.pool + ') ~', b.id, '(' + b.pool + ') | kalimat', s.toFixed(2), '| jawaban', k.toFixed(2)); }
}
const BOCOR_TELAAH = new Set(['BEL-T501']);   // "UU yang mengatur Komponen Cadangan" (mudah): UU 23/2019 dikutip di banyak soal sebagai sumber
for (const t of B.filter(i => /^to/.test(i.pool) && !i.skor)) {
  const k = norm(t.opsi[t.kunci]).replace(/^pasal /, ''); if (k.length < 4 || BOCOR_TELAAH.has(t.id)) continue;
  for (const l of B.filter(i => i.pool === 'latihan' && i.sub === t.sub))
    if (norm(l.stem).includes(k) && ov(t.stem, l.stem + ' ' + l.opsi.join(' ')) >= 0.35) { gagal++; console.log('GAGAL jawaban bocor:', t.id, '(' + t.pool + ') kuncinya tertulis di kalimat soal', l.id, '| kunci:', t.opsi[t.kunci]); }
}
console.log(gagal ? gagal + ' masalah' : 'LULUS');
process.exit(gagal ? 1 : 0);
