# Alat bantu: ganti teks persis-satu-kali dalam file. Pakai: python3 tests/ganti.py file < pasangan (baris "lama" TAB "baru")
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read(); n = 0
for line in sys.stdin.read().splitlines():
    if not line.strip(): continue
    a, b = line.split('\t')
    a = '"' + a + '"'; b = '"' + b + '"'
    if s.count(a) != 1: sys.exit('tidak unik/tidak ada: ' + a)
    s = s.replace(a, b); n += 1
open(p, 'w', encoding='utf-8').write(s); print(p, 'diganti', n)
