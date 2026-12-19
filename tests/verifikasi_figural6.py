"""Pemeriksa independen soal gambar v6 (ruang seed 6e9, sejak v1.17).

Membaca gambar SVG yang tampil (bentuk dari jumlah titik sudut poligon, isi dari warna isian, jumlah titik, sudut panah,
posisi kotak hitam dan bulatan putih dari koordinatnya), lalu:
1. menyimpulkan ulang aturan setiap unsur dengan semua tafsiran wajar yang ditulis sendiri di sini;
2. memastikan hanya kunci yang cocok dengan tafsiran mana pun (pilihan lain tidak bisa dibela);
3. memastikan tidak ada pengecoh yang bisa dicoret hanya karena mengubah unsur yang tetap di semua gambar soal;
4. memeriksa setiap alasan pengecoh: klaimnya benar menurut gambar, dan semua unsur yang berbeda dari kunci disebut.
NSEED=… mengatur jumlah seed per sub-materi (bawaan 4000)."""
import json, re, os, subprocess, math, itertools
HERE = os.path.dirname(os.path.abspath(__file__))
NSEED = int(os.environ.get('NSEED', 4000))
JS = """
const path=require('path'); global.window=globalThis; require(path.join(%r,'..','js','gen-figural.js')); require(path.join(%r,'..','js','gen-figural6.js'));
const out=[]; for (const sub of ['serial','analogi_gambar','penalaran_matriks']) for (let s=1; s<=%d; s++) { const it=GEN_FIGURAL[sub].make(6e9+s); if (it) out.push({sub, seed:s, id:it.id, level:it.level, pola:it.pola, svg:it.svg, opsiSvg:it.opsiSvg, kunci:it.kunci, salah:it.salah, bahas:it.bahas}); }
process.stdout.write(JSON.stringify(out));""" % (HERE, HERE, NSEED)
items = json.loads(subprocess.run(['node', '-e', JS], capture_output=True, check=True).stdout)

A_ = ['b', 'i', 'j', 'r', 'p', 'q']
MODA = {'r': 360, 'p': 8, 'q': 8}
SISI = {0: 0, 3: 1, 4: 2, 5: 3, 6: 4}
# koordinat delapan posisi bingkai, searah jarum jam mulai kiri atas (ditulis ulang di sini, bukan diambil dari generator)
POSXY = {(12, 12): 0, (50, 12): 1, (88, 12): 2, (88, 50): 3, (88, 88): 4, (50, 88): 5, (12, 88): 6, (12, 50): 7}

def baca_sel(g):
    """Satu sel v6 → dict unsur. Bentuk dibaca dari banyaknya titik sudut, bukan dari data-s."""
    m = re.search(r'<polygon class="bs"[^>]*points="([^"]+)"[^>]*fill="([^"]+)"', g)
    if m: sisi = len(m[1].split()); fill = m[2]
    else: fill = re.search(r'<circle class="bs"[^>]*fill="([^"]+)"', g)[1]; sisi = 0
    isi = 0 if fill == 'none' else 1 if fill.startswith('url(') else 2
    j = len(re.findall(r'class="dt"', g)) or None
    ar = re.search(r'class="ar"[^>]*transform="rotate\(([\d.]+) ', g)
    mk = re.search(r'class="mk" x="([\d.]+)" y="([\d.]+)"', g)
    mq = re.search(r'class="mq" cx="([\d.]+)" cy="([\d.]+)"', g)
    return {'b': SISI[sisi], 'i': isi, 'j': j, 'r': int(round(float(ar[1]))) % 360 if ar else None,
            'p': POSXY[(round(float(mk[1]) + 6.5), round(float(mk[2]) + 6.5))] if mk else None,
            'q': POSXY[(round(float(mq[1])), round(float(mq[2])))] if mq else None}
def sel_svg(svg):
    """Semua sel beserta posisi translate-nya, termasuk kotak tanda tanya (None)."""
    out = []
    parts = re.split(r'(?=<g (?:class="sel6" )?transform="translate)', svg)
    for p in parts:
        m = re.match(r'<g (class="sel6" )?transform="translate\(([\d.]+) ([\d.]+)\)', p)
        if not m: continue
        out.append((float(m[2]), float(m[3]), baca_sel(p) if m[1] else None))
    return out
def tup(c): return tuple(c[a] for a in A_)
def norm(a, x): return x % MODA[a] if a in MODA else x
def sah(a, x):
    if x is None: return True
    return {'b': 0 <= x <= 4, 'i': 0 <= x <= 2, 'j': 1 <= x <= 6, 'r': x % 45 == 0, 'p': 0 <= x <= 7, 'q': 0 <= x <= 7}[a]
def langkah(a, x, y):
    """langkah bertanda dari x ke y, untuk unsur berputar dalam (−m/2, m/2]"""
    if a not in MODA: return y - x
    m = MODA[a]; d = (y - x) % m
    return d - m if d > m // 2 else d
def sama(a, x, y): return x == y if a not in MODA else (x - y) % MODA[a] == 0

# ---------- tafsiran serial ----------
def lanjut(a, vals):
    """Semua kelanjutan wajar dari satu deret nilai: tetap, langkah tetap, langkah bertambah tetap, langkah bergantian,
    langkah berlipat dua, dan berulang tiap 2/3/4 gambar."""
    P = set(); n = len(vals)
    if vals[0] is None: return {None}
    if len(set(vals)) == 1: P.add(vals[0])
    for per in (2, 3, 4):
        if n >= per + 1 and all(vals[k] == vals[k - per] for k in range(per, n)): P.add(vals[n - per])
    if a not in ('b', 'i'):
        s = [langkah(a, vals[k], vals[k + 1]) for k in range(n - 1)]
        if all(sama(a, x, s[0]) for x in s): P.add(norm(a, vals[-1] + s[0]))
        if len(s) >= 3:
            e = s[1] - s[0]
            if all(sama(a, s[k] - s[k - 1], e) for k in range(1, len(s))): P.add(norm(a, vals[-1] + s[-1] + e))
            if all(sama(a, s[k], s[k - 2]) for k in range(2, len(s))): P.add(norm(a, vals[-1] + s[-2]))
            if s[0] and all(sama(a, s[k], 2 * s[k - 1]) for k in range(1, len(s))): P.add(norm(a, vals[-1] + 2 * s[-1]))
    return {x for x in P if sah(a, x)}

# ---------- tafsiran analogi ----------
TF = {'id': (lambda r: r, lambda k: k), 'rot90': (lambda r: r + 90, lambda k: k + 2), 'rot180': (lambda r: r + 180, lambda k: k + 4),
      'rot270': (lambda r: r + 270, lambda k: k + 6), 'cerminLR': (lambda r: -r, lambda k: 2 - k), 'cerminAB': (lambda r: 180 - r, lambda k: 6 - k),
      'diag1': (lambda r: 270 - r, lambda k: 8 - k), 'diag2': (lambda r: 90 - r, lambda k: 4 - k)}
TF_NAMA = {'diputar 90° searah jarum jam': 'rot90', 'diputar 90° berlawanan arah jarum jam': 'rot270', 'diputar 180°': 'rot180',
           'dicerminkan kiri-kanan': 'cerminLR', 'dicerminkan atas-bawah': 'cerminAB'}
def tf(g, c):
    fr, fk = TF[g]; d = dict(c)
    if d['r'] is not None: d['r'] = fr(d['r']) % 360
    for a in ('p', 'q'):
        if d[a] is not None: d[a] = fk(d[a]) % 8
    return d
def tafsir_unsur(a, x, y, z):
    """jawaban untuk unsur a bila x → y dan z → ?"""
    if x is None or z is None: return {z}
    P = set()
    if a == 'i':
        if x == y: P.add(z)
        if z == x: P.add(y)
        if 0 <= z + y - x <= 2: P.add(z + y - x)
        if y == 2 - x: P.add(2 - z)
    elif a == 'b':
        if x == y: P.add(z)
        if z == x: P.add(y)
        if x > 0 and y > 0 and z > 0 and 0 < z + y - x <= 4: P.add(z + y - x)
    else:
        P.add(norm(a, z + (y - x)))
    return {v for v in P if sah(a, v)}
def tafsir_analogi(A, B, C):
    per = {a: tafsir_unsur(a, A[a], B[a], C[a]) for a in A_}
    hasil = set(itertools.product(*[sorted(per[a], key=lambda v: (v is None, v)) for a in A_]))
    for g in TF:
        t = tf(g, A)
        if all(t[a] == B[a] for a in ('r', 'p', 'q')):
            d = tf(g, C)
            for b_, i_, j_ in itertools.product(per['b'], per['i'], per['j']):
                hasil.add((b_, i_, j_, d['r'], d['p'], d['q']))
    return hasil

# ---------- tafsiran matriks ----------
def tafsir_sel(a, G, mr, mc):
    rows = [[G[x][y][a] if G[x][y] is not None else '?' for y in range(3)] for x in range(3)]
    cols = [[rows[x][y] for x in range(3)] for y in range(3)]
    if all(v in (None, '?') for L in rows for v in L): return {None}
    P = set()
    for grp, idx, pos in ((rows, mr, mc), (cols, mc, mr)):
        if all(len({v for v in L if v != '?'}) == 1 for L in grp): P.add([v for v in grp[idx] if v != '?'][0])
        lain = [L for n, L in enumerate(grp) if n != idx]
        if all(len(set(L)) == 3 for L in lain) and set(lain[0]) == set(lain[1]):
            sisa = set(lain[0]) - set(grp[idx])
            if len(sisa) == 1: P.add(sisa.pop())
        if a not in ('b', 'i'):
            m = MODA.get(a)
            for t in range(-(m or 3), (m or 3) + 1):
                if a == 'r' and t % 45: continue
                ok = all(sama(a, L[y2] - L[y1], t * (y2 - y1)) for L in grp for y1 in range(3) for y2 in range(y1 + 1, 3) if L[y1] != '?' and L[y2] != '?')
                if ok:
                    L = grp[idx]; ref = [n for n in range(3) if L[n] != '?'][0]
                    P.add(norm(a, L[ref] + t * (pos - ref)))
    # aturan jumlah: sel = gabungan pergeseran baris dan kolom (f(x,y) = g(x) + h(y)), dibaca dari jajaran genjang
    if a not in ('b', 'i'):
        for x2 in range(3):
            for y2 in range(3):
                if x2 != mr and y2 != mc and rows[mr][y2] != '?' and rows[x2][mc] != '?' and rows[x2][y2] != '?':
                    if all(sama(a, rows[x][y] - rows[x][y2] - rows[x2][y] + rows[x2][y2], 0) for x in range(3) for y in range(3) if '?' not in (rows[x][y], rows[x][y2], rows[x2][y])):
                        P.add(norm(a, rows[mr][y2] + rows[x2][mc] - rows[x2][y2]))
    return {v for v in P if sah(a, v)}

# ---------- pemeriksaan alasan ----------
NAMA = {'jumlah sisi bentuk': 'b', 'panah': 'r', 'kotak hitam': 'p', 'bulatan putih': 'q', 'jumlah titik': 'j', 'bentuk': 'b', 'isi': 'i', 'bentuknya': 'b', 'isinya': 'i'}
NM = '(jumlah sisi bentuk|panah|kotak hitam|bulatan putih|jumlah titik|bentuk|isi|bentuknya|isinya)'
def unsur_dari(klausa):
    m = re.match(NM + r'\b', klausa)
    return NAMA[m[1]] if m else None

problems = []; stats = {}
def bad(it, msg):
    if len(problems) < 4000: problems.append((it['id'][:60], it['seed'], it['sub'], msg))

def cek_alasan_umum(it, O, K, cek_klausa):
    S = it['salah']
    if S[it['kunci']]: bad(it, 'kunci diberi alasan salah')
    for n, o in enumerate(O):
        if n == it['kunci']: continue
        r = S[n]; stats['alasan'] = stats.get('alasan', 0) + 1
        if not r: bad(it, 'pengecoh tanpa alasan'); continue
        beda = {a for a in A_ if o[a] != K[a]}
        body = r[0].lower() + r[1:]
        if not body.endswith('.'): bad(it, 'alasan tanpa titik'); continue
        disebut = set()
        for kl in body[:-1].split('; '):
            res = cek_klausa(kl, o)
            if res is None: bad(it, 'klausa tidak dikenali: ' + kl); continue
            if res is False: bad(it, 'klaim keliru: ' + kl); continue
            disebut |= res
        if disebut != beda: bad(it, 'alasan tidak menyebut semua perbedaan: %s vs %s · %s' % (sorted(disebut), sorted(beda), r))

def periksa_serial(it):
    sel = sel_svg(it['svg']); seq = [c for *_, c in sel if c is not None]
    O = [baca_sel(s) for s in it['opsiSvg']]; K = O[it['kunci']]; N = len(seq)
    pred = {a: lanjut(a, [c[a] for c in seq]) for a in A_}
    cocok = [n for n, o in enumerate(O) if all(o[a] in pred[a] for a in A_)]
    if cocok != [it['kunci']]: bad(it, 'pilihan yang bisa dibela: %s, kunci %s' % (cocok, it['kunci']))
    if any(len(pred[a]) != 1 for a in A_): bad(it, 'ada unsur dengan lebih dari satu kelanjutan wajar')
    tetap = [a for a in A_ if len({c[a] for c in seq}) == 1]
    if any(o[a] != seq[0][a] for o in O for a in tetap): bad(it, 'ada pilihan yang mengubah unsur tetap')
    last, prev = seq[-1], seq[-2]
    def kl(t, o):
        if t == 'aturan gerak kotak hitam dan bulatan putih tertukar':
            dp, dq = langkah('p', last['p'], K['p']), langkah('q', last['q'], K['q'])
            return {'p', 'q'} if o['p'] == norm('p', last['p'] + dq) and o['q'] == norm('q', last['q'] + dp) and dp != dq else False
        a = unsur_dari(t)
        if a is None: return None
        x, y, dN = o[a], K[a], langkah(a, last[a], K[a]) if a not in ('b', 'i') else None
        if re.search(r'masih sama dengan gambar terakhir, padahal (bentuk|isi) berganti setiap langkah$', t):
            return {a} if x == last[a] and all(seq[k][a] != seq[k + 1][a] for k in range(N - 1)) else False
        if re.search(r'tidak mengikuti urutan pergantian (bentuk|isi)$', t):
            return {a} if x in {c[a] for c in seq} and x not in (y, last[a]) else False
        if t.endswith('dengan langkah yang sama seperti sebelumnya, padahal langkahnya bertambah setiap kali') or t.endswith('dengan langkah yang sama seperti sebelumnya, padahal langkahnya bergantian'):
            s = [langkah(a, seq[k][a], seq[k + 1][a]) for k in range(N - 1)] + [dN]
            ok = x == norm(a, last[a] + s[-2]) and len({v % MODA.get(a, 10 ** 6) for v in s}) > 1
            if 'bertambah' in t: ok = ok and all(sama(a, s[k + 1] - s[k], s[1] - s[0]) for k in range(len(s) - 1))
            else: ok = ok and all(sama(a, s[k], s[k - 2]) for k in range(2, len(s)))
            return {a} if ok else False
        if re.search(r'belum (diputar|dipindah|diubah) dari gambar terakhir$', t): return {a} if x == last[a] != y else False
        if re.search(r'(berputar|berpindah|berubah) ke arah sebaliknya$', t): return {a} if x == norm(a, last[a] - dN) and dN else False
        if re.search(r'(diputar|dipindah|diubah) dua langkah, bukan satu$', t): return {a} if x == norm(a, y + dN) and dN else False
        if re.search(r'hanya (diputar|dipindah|diubah) setengah langkah$', t): return {a} if dN % 2 == 0 and x == norm(a, last[a] + dN // 2) else False
        if re.search(r'(diputar|dipindah|diubah) dua langkah ke arah sebaliknya$', t): return {a} if x == norm(a, last[a] - 2 * dN) else False
        return None
    cek_alasan_umum(it, O, K, kl)

def kata_dekat(a, t, x, y, arah_gerak):
    """klaim 'kurang/kelebihan sedikit': arah_gerak = tanda langkah aturan"""
    kecil = 45 if a == 'r' else 1
    if a == 'j':
        if t == 'jumlah titik kelebihan satu': return x == y + 1
        if t == 'jumlah titik kurang satu': return x == y - 1
        return None
    if a == 'r':
        if t == 'panah diputar 45° terlalu sedikit': return x == norm(a, y - kecil * arah_gerak)
        if t == 'panah diputar 45° terlalu jauh': return x == norm(a, y + kecil * arah_gerak)
        return None
    if t.endswith('kurang satu posisi'): return x == norm(a, y - arah_gerak)
    if t.endswith('kelebihan satu posisi'): return x == norm(a, y + arah_gerak)
    return None

def periksa_analogi(it):
    sel = sel_svg(it['svg']); cells = [c for *_, c in sel if c is not None]
    A, B, C = cells; O = [baca_sel(s) for s in it['opsiSvg']]; K = O[it['kunci']]
    T = tafsir_analogi(A, B, C)
    cocok = [n for n, o in enumerate(O) if tup(o) in T]
    if cocok != [it['kunci']]: bad(it, 'pilihan yang bisa dibela: %s, kunci %s' % (cocok, it['kunci']))
    if len(T) != 1: bad(it, 'perubahan bisa ditafsirkan dengan jawaban berbeda: %d tafsiran' % len(T))
    tetap = [a for a in A_ if A[a] == B[a]]
    if any(o[a] != C[a] for o in O for a in tetap if not any(tf(g, A)[a] == B[a] and tf(g, A) != A for g in TF if g != 'id' and a in ('r', 'p', 'q'))):
        bad(it, 'ada pilihan yang mengubah unsur yang tetap dari gambar pertama ke kedua')
    for o in O:
        for a in ('b', 'i'):
            if o[a] not in (A[a], B[a], C[a], K[a]): bad(it, 'bentuk/isi pilihan tidak muncul di soal')
    gs = [g for g in TF if g != 'id' and all(tf(g, A)[a] == B[a] for a in ('r', 'p', 'q')) and any(tf(g, A)[a] != A[a] for a in ('r', 'p', 'q'))]
    def kl(t, o):
        m = re.fullmatch(r'ini hasil gambar ketiga yang (.+), padahal gambar pertama ke kedua (.+)', t)
        if m:
            h, g = TF_NAMA.get(m[1]), TF_NAMA.get(m[2])
            if not h or not g or g not in gs or h in gs: return False
            d = tf(h, C); return {a for a in ('r', 'p', 'q') if o[a] != K[a]} if all(o[a] == d[a] for a in ('r', 'p', 'q')) else False
        m = re.fullmatch(r'panahnya (.+), padahal seluruh gambar (.+)', t)
        if m and not m[1].startswith('belum ikut'):
            h, g = TF_NAMA.get(m[1]), TF_NAMA.get(m[2])
            if not h or g not in gs or h in gs: return False
            return {'r'} if o['r'] == tf(h, C)['r'] and o['r'] != K['r'] else False
        m = re.fullmatch(r'(kotak hitam dan bulatan putih|kotak hitam|bulatan putih) (.+), padahal seluruh gambar (.+)', t)
        if m and m[2] in TF_NAMA:
            h, g = TF_NAMA[m[2]], TF_NAMA.get(m[3]); ds = {'p', 'q'} & {a for a in ('p', 'q') if C[a] is not None}
            if g not in gs or h in gs: return False
            d = tf(h, C); return {a for a in ds if o[a] != K[a]} if all(o[a] == d[a] for a in ds) else False
        m = re.fullmatch(r'panahnya belum ikut (diputar|dicerminkan), padahal seluruh gambar berubah, termasuk panah', t)
        if m: return {'r'} if gs and o['r'] == C['r'] != K['r'] else False
        m = re.fullmatch(r'hanya panah yang (diputar|dicerminkan), padahal (kotak hitam dan bulatan putih|kotak hitam|bulatan putih) juga harus ikut', t)
        if m:
            ds = {a for a in ('p', 'q') if C[a] is not None}
            return {a for a in ds if o[a] != K[a]} if gs and all(o[a] == C[a] for a in ds) else False
        if t == 'isinya belum diubah seperti dari gambar pertama ke kedua': return {'i'} if o['i'] == C['i'] != K['i'] and A['i'] != B['i'] else False
        m = re.fullmatch(r'isinya berubah menjadi (\w+), padahal dari gambar pertama ke kedua menjadi (\w+)', t)
        if m: return {'i'} if ['kosong', 'arsir', 'penuh'].index(m[1]) == o['i'] and ['kosong', 'arsir', 'penuh'].index(m[2]) == B['i'] else False
        a = unsur_dari(t)
        if a is None: return None
        x, y = o[a], K[a]
        d = langkah(a, A[a], B[a]) if A[a] is not None else 0
        if re.search(r'belum (diputar|dipindah|diubah) seperti dari gambar pertama ke kedua$', t): return {a} if x == C[a] != y and A[a] != B[a] else False
        if re.search(r'(diputar|dipindah|diubah|berubah) ke arah sebaliknya$', t): return {a} if d and x == norm(a, C[a] - d) else False
        if re.search(r'(diputar|dipindah|diubah|berubah) dua kali lipat$', t): return {a} if d and x == norm(a, C[a] + 2 * d) else False
        if re.search(r'disalin dari gambar kedua, padahal perubahannya diterapkan pada gambar ketiga$', t): return {a} if x == B[a] != y else False
        dk = kata_dekat(a, t, x, y, 1 if d > 0 else -1)
        if dk is None: return None
        return {a} if dk else False
    cek_alasan_umum(it, O, K, kl)

def periksa_matriks(it):
    sel = sel_svg(it['svg']); O = [baca_sel(s) for s in it['opsiSvg']]; K = O[it['kunci']]
    step = 104
    G = [[None] * 3 for _ in range(3)]; mr = mc = None
    for x, y, c in sel:
        rr, cc = round(y / step), round(x / step)
        if c is None: mr, mc = rr, cc
        G[rr][cc] = c
    pred = {a: tafsir_sel(a, G, mr, mc) for a in A_}
    cocok = [n for n, o in enumerate(O) if all(o[a] in pred[a] for a in A_)]
    if cocok != [it['kunci']]: bad(it, 'pilihan yang bisa dibela: %s, kunci %s' % (cocok, it['kunci']))
    if any(len(pred[a]) != 1 for a in A_): bad(it, 'ada unsur dengan lebih dari satu isian wajar')
    known = [G[x][y] for x in range(3) for y in range(3) if G[x][y] is not None]
    tetap = [a for a in A_ if len({c[a] for c in known}) == 1]
    if any(o[a] != known[0][a] for o in O for a in tetap): bad(it, 'ada pilihan yang mengubah unsur tetap')
    TET = {'kiri': (0, -1), 'kanan': (0, 1), 'atas': (-1, 0), 'bawah': (1, 0)}
    def poros(a):
        """semua langkah maju unsur a: per baris (setiap baris berlangkah sama) dan per kolom"""
        hasil = []
        for nama, get in (('baris', lambda x, y: G[x][y]), ('kolom', lambda x, y: G[y][x])):
            for t in ([v for v in range(-180, 181, 45)] if a == 'r' else range(-4, 5)):
                if t == 0: continue
                ok = True
                for L in range(3):
                    vals = [(k, (K if (nama == 'baris' and (L, k) == (mr, mc)) or (nama == 'kolom' and (k, L) == (mr, mc)) else get(L, k))[a]) for k in range(3)]
                    if not all(sama(a, vals[k + 1][1] - vals[k][1], t) for k in range(2)): ok = False; break
                if ok: hasil.append(t)
        return hasil
    def kl(t, o):
        m = re.fullmatch(NM + r' disalin dari kotak di (kiri|kanan|atas|bawah) tanda tanya, padahal \1 berubah dari kotak itu ke kotak tanda tanya', t)
        if m:
            a = NAMA[m[1]]; dr, dc = TET[m[2]]; nb = G[mr + dr][mc + dc] if 0 <= mr + dr < 3 and 0 <= mc + dc < 3 else None
            return {a} if nb is not None and o[a] == nb[a] != K[a] else False
        m = re.fullmatch(r'(bentuk|isi) ini sudah ada di (baris|kolom) yang sama, padahal setiap \1 muncul sekali di tiap baris dan kolom', t)
        if m:
            a = NAMA[m[1]]; L = [G[mr][y] for y in range(3) if G[mr][y]] if m[2] == 'baris' else [G[x][mc] for x in range(3) if G[x][mc]]
            return {a} if o[a] in [c[a] for c in L] and o[a] != K[a] and pred[a] == {K[a]} else False
        m = re.fullmatch(r'(bentuk|isi) ini milik (baris|kolom) lain, padahal \1 sama di sepanjang satu \2', t)
        if m:
            a = NAMA[m[1]]
            L = [G[mr][y] for y in range(3) if G[mr][y]] if m[2] == 'baris' else [G[x][mc] for x in range(3) if G[x][mc]]
            return {a} if all(c[a] == K[a] for c in L) and o[a] != K[a] and o[a] in [c[a] for c in known] else False
        m = re.fullmatch(NM + r' berubah ke arah sebaliknya dari kotak di (kiri|kanan|atas|bawah) tanda tanya', t)
        if m:
            a = NAMA[m[1]]; dr, dc = TET[m[2]]; nb = G[mr + dr][mc + dc] if 0 <= mr + dr < 3 and 0 <= mc + dc < 3 else None
            return {a} if nb is not None and o[a] == norm(a, 2 * nb[a] - K[a]) and o[a] != K[a] else False
        m = re.fullmatch(NM + r' (diputar|dipindah|diubah) satu langkah terlalu jauh', t)
        if m:
            a = NAMA[m[1]]
            return {a} if any(o[a] == norm(a, K[a] + d) for d in poros(a)) else False
        a = unsur_dari(t)
        if a is None: return None
        ds = poros(a)
        if not ds: return False
        dk = [kata_dekat(a, t, o[a], K[a], 1 if d > 0 else -1) for d in ds]
        if None in dk: return None
        return {a} if any(dk) else False
    cek_alasan_umum(it, O, K, kl)

OPS = {'gabung': lambda A, B: A | B, 'beda': lambda A, B: A ^ B, 'sama': lambda A, B: A & B, 'kurang': lambda A, B: A - B, 'kurang2': lambda A, B: B - A}
def periksa_operasi(it):
    """soal operasi garis (dibuat oleh pembuat v1.6): semua operasi, dibaca per baris atau per kolom"""
    def garis(s): return frozenset(int(e) for e in re.findall(r'class="gr" data-e="(\d)"', s))
    parts = re.split(r'(?=<g (?:class="sel" )?transform="translate)', it['svg'])
    G = [[None] * 3 for _ in range(3)]
    xs = []
    for p in parts:
        m = re.match(r'<g (class="sel" )?transform="translate\(([\d.]+) ([\d.]+)\)', p)
        if m: xs.append((float(m[2]), float(m[3]), garis(p) if m[1] else None))
    stp = sorted({x for x, _, _ in xs})[1]
    for x, y, g in xs: G[round(y / stp)][round(x / stp)] = g
    O = [garis(s) for s in it['opsiSvg']]
    jaw = set()
    for f in OPS.values():
        if all(f(G[k][0], G[k][1]) == G[k][2] for k in range(2)) and G[2][0] is not None: jaw.add(f(G[2][0], G[2][1]))
        if all(f(G[0][k], G[1][k]) == G[2][k] for k in range(2)) and G[0][2] is not None: jaw.add(f(G[0][2], G[1][2]))
    cocok = [n for n, o in enumerate(O) if o in jaw]
    if cocok != [it['kunci']]: bad(it, 'operasi: pilihan yang bisa dibela %s' % cocok)

for it in items:
    stats[it['sub']] = stats.get(it['sub'], 0) + 1
    if 'class="gr"' in it['svg']: periksa_operasi(it); stats['operasi'] = stats.get('operasi', 0) + 1; continue
    {'serial': periksa_serial, 'analogi_gambar': periksa_analogi, 'penalaran_matriks': periksa_matriks}[it['sub']](it)

print('diperiksa:', len(items), 'soal', {k: v for k, v in stats.items() if k != 'alasan'}, '| alasan pengecoh:', stats.get('alasan', 0))
from collections import Counter
print('jenis masalah:', Counter(re.sub(r'[:,].*', '', p[3]) for p in problems).most_common(12))
for p in problems[:15]: print(p)
print('masalah:', len(problems))
