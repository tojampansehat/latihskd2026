# Mengubah teks pilihan, alasan salah, atau pembahasan soal bank tanpa mengubah urutan pilihan dan posisi kunci.
# Pakai: python3 tests/ubah-pilihan.py berkas_ubahan.json
# Isi JSON: { "BEL-L12": { "D": ["pilihan baru", "alasan baru" atau null = alasan lama], "salahB": "alasan baru untuk B", "bahas": "pembahasan baru" }, ... }
# Setiap teks lama dicari persis satu kali di dalam blok soal itu saja; kalau tidak ketemu atau lebih dari satu, berhenti tanpa menyimpan.
import json, os, re, subprocess, sys

AKAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BANK = os.path.join(AKAR, 'js', 'bank')
ubah = json.load(open(sys.argv[1], encoding='utf-8'))

# data soal saat ini (teks persis seperti yang dibaca aplikasi) dan berkas asalnya
js = r'''
const path=require('path'),fs=require('fs'); global.window=globalThis; const dir=process.argv[1];
require(path.join(dir,'core.js')); const asal={};
fs.readdirSync(dir).filter(f=>f!=='core.js'&&f.endsWith('.js')).sort().forEach(f=>{ const s=new Set(SKD_BANK.items.map(x=>x.id)); require(path.join(dir,f)); SKD_BANK.items.forEach(x=>{ if(!s.has(x.id)) asal[x.id]=f; }); });
const out={}; for(const id of JSON.parse(process.argv[2])){ const it=SKD_BANK.items.find(x=>x.id===id); out[id]=it?{f:asal[id],opsi:it.opsi,salah:it.salah||[],bahas:it.bahas,kunci:it.kunci}:null; }
console.log(JSON.stringify(out));'''
data = json.loads(subprocess.check_output(['node', '-e', js, BANK, json.dumps(list(ubah))]))

def lit(s): return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'
AWAL = re.compile(r'\n[ \t]*(?:[A-Z]{1,4}\("[A-Z]\d+"|\{\s*\n[ \t]*id: ")')

berkas = {}
for sid, u in ubah.items():
    d = data[sid]
    if not d: sys.exit('soal tidak ada: ' + sid)
    p = os.path.join(BANK, d['f']); s = berkas.get(p) or open(p, encoding='utf-8').read()
    awalan, lokal = sid.split('-', 1)
    m = None
    for pola in (r'\b' + awalan + r'\(\s*"' + re.escape(lokal) + r'"\s*,', r'\bQ\(\s*"' + re.escape(lokal) + r'"\s*,', r'id: "' + re.escape(sid) + '"'):
        hasil = list(re.finditer(pola, s))
        if len(hasil) > 1: sys.exit('blok tidak unik: ' + sid)
        if hasil: m = hasil[0]; break
    if not m: sys.exit('blok tidak ketemu: ' + sid)
    a = s.rfind('\n', 0, m.start()) + 1
    n = AWAL.search(s, m.end()); b = n.start() + 1 if n else len(s)
    blok = s[a:b]
    pasangan = []   # (urutan, teks lama, teks baru, ke-berapa bila teks lama kembar di larik alasan)
    def alasan(i, baru):
        lama = d['salah'][i]; ke = sum(1 for j in range(i) if d['salah'][j] == lama)
        pasangan.append((100 + i, lama, baru, ke))
    for k, v in u.items():
        if k in 'ABCDE' and len(k) == 1:
            i = 'ABCDE'.index(k); baru_o, baru_s = v
            pasangan.append((200, d['opsi'][i], baru_o, 0))
            if i == d['kunci']:
                if baru_s: sys.exit(sid + ': alasan untuk kunci harus kosong')
            elif baru_s is not None:                       # null = alasan lama dipakai lagi
                alasan(i, baru_s)
        elif k.startswith('salah'):
            alasan('ABCDE'.index(k[5]), v)
        elif k == 'bahas':
            pasangan.append((300, d['bahas'], v, 0))
        else:
            sys.exit(sid + ': kunci ubahan tidak dikenal ' + k)
    # alasan diganti dari pilihan paling belakang ke depan, supaya urutan teks kembar tidak bergeser
    for _, lama, baru, ke in sorted(pasangan, key=lambda x: -x[0]):
        if lama == baru: continue
        c = blok.count(lit(lama)); kembar = sum(1 for x in d['salah'] if x == lama)
        if c != 1 and not (c == kembar and c > 1):
            sys.exit(f'{sid}: teks lama muncul {c} kali di bloknya: {lama[:60]}')
        pos = -1
        for _ in range(ke + 1): pos = blok.find(lit(lama), pos + 1)
        blok = blok[:pos] + lit(baru) + blok[pos + len(lit(lama)):]
    s = s[:a] + blok + s[b:]; berkas[p] = s

for p, s in berkas.items(): open(p, 'w', encoding='utf-8').write(s)

# periksa: hasil baca ulang sama dengan yang diminta
cek = json.loads(subprocess.check_output(['node', '-e', js, BANK, json.dumps(list(ubah))]))
for sid, u in ubah.items():
    for k, v in u.items():
        if len(k) == 1:
            i = 'ABCDE'.index(k)
            assert cek[sid]['opsi'][i] == v[0], (sid, k)
            if i != cek[sid]['kunci'] and v[1] is not None: assert cek[sid]['salah'][i] == v[1], (sid, k)
        elif k.startswith('salah'): assert cek[sid]['salah']['ABCDE'.index(k[5])] == v, (sid, k)
        elif k == 'bahas': assert cek[sid]['bahas'] == v, sid
    assert cek[sid]['kunci'] == data[sid]['kunci'], sid
print(len(ubah), 'soal diubah di', len(berkas), 'berkas')
