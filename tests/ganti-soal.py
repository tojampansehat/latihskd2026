# Mengganti satu blok soal Q("ID", ...) utuh di file bank. Pakai: python3 tests/ganti-soal.py file ID < blok_baru
import sys, re
p, sid = sys.argv[1], sys.argv[2]; s = open(p, encoding='utf-8').read(); baru = sys.stdin.read().rstrip()
m = re.search(r'\n(\s*)Q\("' + re.escape(sid) + r'",', s)
if not m: sys.exit('tidak ketemu ' + sid)
a = m.start() + 1
n = re.search(r'\n\s*Q\("', s[m.end():]); e = s.find('\n  ]);', m.end())
b = m.end() + n.start() + 1 if n and m.end() + n.start() < e else e + 1
old = s[a:b]; ekor = ''
k = old.rfind('])')
if k >= 0: ekor = old[k + 2:].lstrip(',')          # komentar/baris kosong setelah blok lama dipertahankan
masih = b < e + 1                                     # masih ada soal sesudahnya
s = s[:a] + baru.rstrip().rstrip(',') + (',' if masih else '') + (ekor if ekor.strip() else '\n') + s[b:]
open(p, 'w', encoding='utf-8').write(s); print('diganti', sid)
