"""Pemeriksa independen untuk soal numerik buatan generator.
Tidak memakai kode JS: membaca teks soal yang tampil, menghitung ulang dengan
Fraction (tanpa pembulatan), lalu membandingkan dengan kunci yang tampil."""
import json, re, math, sys, os, subprocess
from fractions import Fraction as Fr
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
items = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'ekspor-numerik.js')]))
NUM = r'\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?'

def tonum(tok):
    tok = tok.replace('.', '').replace(',', '.')
    return Fr(tok)

def parse_val(s):
    """Teks pilihan/jawaban -> Fraction. Contoh: '9.991', '2 1/4', '3/4', '−5', 'Rp150.000', '40%'."""
    s = s.strip().replace('−', '-').replace('Rp', '')
    pct = s.endswith('%'); s = s.rstrip('%')
    m = re.fullmatch(r'(-?)(\d+) (\d+)/(\d+)', s)
    if m: v = Fr(int(m[2])) + Fr(int(m[3]), int(m[4])); v = -v if m[1] else v
    elif re.fullmatch(r'-?\d+/\d+', s): v = Fr(s)
    else: v = tonum(s.lstrip('-')) * (-1 if s.startswith('-') else 1)
    return v / 100 if pct else v

def expr_eval(e, x=None):
    """Mengevaluasi ekspresi tampilan (format Indonesia) dengan Fraction."""
    e = e.replace('−', '-').replace('×', '*').replace('÷', '/')
    e = re.sub(r'(\d+) (\d+)/(\d+)', r'(\1+\2/\3)', e)                     # pecahan campuran
    e = re.sub(r'(\d)x', r'\1*x', e)
    e = re.sub(r'√(' + NUM + ')', lambda m: 'SQ(' + str(tonum(m[1])) + ')', e)
    e = e.replace('²', '**2').replace('³', '**3')
    e = re.sub(r'(' + NUM + r')%', lambda m: 'PC(' + repr(str(tonum(m[1]))) + ')', e)
    e = re.sub(r'(?<![\w.\'/])(' + NUM + r')(?![\w\'])', lambda m: 'Fr(' + repr(str(tonum(m[1]))) + ')', e)
    e = re.sub(r'(\))\s*x', r'\1*x', e); e = re.sub(r'(?<![\w)])x', 'Fr(1)*x', e)
    def SQ(v):
        v = Fr(v); r = math.isqrt(int(v))
        assert v.denominator == 1 and r * r == v, 'akar tidak bulat'
        return Fr(r)
    return eval(e, {'Fr': Fr, 'SQ': SQ, 'x': x, 'PC': lambda v: Fr(v) / 100})

def solve_linear(lhs, rhs, var='x'):
    f = lambda v: expr_eval(lhs.replace(var, 'x'), v) - expr_eval(rhs.replace(var, 'x'), v)
    a = f(Fr(1)) - f(Fr(0)); assert a != 0
    return -f(Fr(0)) / a

problems = []
def bad(it, msg): problems.append((it['id'], msg))

def simbol_eval(stem, ex):
    """Operasi buatan: baca rumus 'a ⊕ b = ...' dari soal, lalu hitung bentuknya dengan pengurai sendiri."""
    m = re.search(r'operasi a (\S) b = (.+?) untuk setiap', stem); sym, rumus = m[1], m[2]
    py = rumus.replace('−', '-').replace('×', '*').replace('²', '**2')
    py = re.sub(r'(\d)([ab])', r'\1*\2', py)
    f = lambda a, b: eval(py, {'a': Fr(a), 'b': Fr(b)})
    tok = re.findall(r'\d+|[()]|' + re.escape(sym), ex)
    assert ''.join(tok) == ex.replace(' ', ''), 'token tak terbaca'
    pos = [0]
    def atom():
        t = tok[pos[0]]; pos[0] += 1
        if t == '(':
            v = expr(); assert tok[pos[0]] == ')'; pos[0] += 1; return v
        return Fr(int(t))
    def expr():
        v = atom()
        while pos[0] < len(tok) and tok[pos[0]] == sym:
            pos[0] += 1; v = f(v, atom())
        return v
    v = expr(); assert pos[0] == len(tok); return v

def nilai_teks(t):
    """Nilai satu besaran tiga data: bentuk hitung atau luas bangun datar, dibaca dari teks soal."""
    t = t.strip()
    m = re.fullmatch(r'luas persegi dengan sisi (\d+) cm', t)
    if m: return Fr(int(m[1])) ** 2
    m = re.fullmatch(r'luas persegi panjang (\d+) cm × (\d+) cm', t)
    if m: return Fr(int(m[1]) * int(m[2]))
    m = re.fullmatch(r'luas segitiga dengan alas (\d+) cm dan tinggi (\d+) cm', t)
    if m: return Fr(int(m[1]) * int(m[2]), 2)
    m = re.fullmatch(r'(\d+)% dari ([\d.]+)', t)
    if m: return Fr(int(m[1]), 100) * int(m[2].replace('.', ''))
    return expr_eval(t)
def urutan3(v):
    idx = sorted(range(3), key=lambda i: (v[i], i)); grup = []
    for i in idx:
        if grup and v[grup[-1][0]] == v[i]: grup[-1].append(i)
        else: grup.append([i])
    return ' < '.join(' = '.join('PQR'[i] for i in g) for g in grup)
TDD3 = 'Hubungan P, Q, dan R tidak dapat ditentukan'
def bangun(st):
    """Luas dan keliling dari kalimat bangun datar pada soal perbandingan kuantitatif."""
    L, K = {}, {}
    for nm, p_, l_ in re.findall(r'Persegi panjang (\w) berukuran (\d+) cm × (\d+) cm', st): L[nm] = Fr(int(p_) * int(l_)); K[nm] = Fr(2 * (int(p_) + int(l_)))
    for nm, a_, t_ in re.findall(r'Segitiga (\w) memiliki alas (\d+) cm dan tinggi (\d+) cm', st): L[nm] = Fr(int(a_) * int(t_), 2)
    for nm, s_ in re.findall(r'Persegi (\w) memiliki sisi (\d+) cm', st): L[nm] = Fr(int(s_)) ** 2; K[nm] = Fr(4 * int(s_))
    for nm, x in re.findall(r'Persegi (\w) kelilingnya sama dengan keliling persegi panjang (\w)', st): sisi = K[x] / 4; L[nm] = sisi ** 2; K[nm] = K[x]
    for nm, x in re.findall(r'Persegi (\w) luasnya sama dengan luas persegi panjang (\w)', st):
        r_ = math.isqrt(int(L[x])); assert r_ * r_ == L[x], 'sisi persegi tidak bulat'; L[nm] = L[x]; K[nm] = Fr(4 * r_)
    val = lambda t: (L if t.startswith('luas') else K)[t.split()[1]]
    return val(re.search(r'^P = (.+)$', st, re.M)[1]), val(re.search(r'^Q = (.+)$', st, re.M)[1])

REL = ['P > Q', 'P < Q', 'P = Q', 'Hubungan P dan Q tidak dapat ditentukan']
def rel_set(pairs):
    return {0 if p > q else 1 if p < q else 2 for p, q in pairs}
def key_from_set(S):
    return list(S)[0] if len(S) == 1 else 3
def filler_ok(f, pairs):
    """Pengisi harus salah: tidak boleh berlaku untuk semua kemungkinan."""
    t = {'2P = Q': lambda p, q: 2 * p == q, 'P = 2Q': lambda p, q: p == 2 * q, 'P + Q = 0': lambda p, q: p + q == 0, 'P² = Q': lambda p, q: p * p == q}[f]
    return not all(t(p, q) for p, q in pairs)

def F_dom(expr, a):
    e = expr.replace('²', '**2').replace('³', '**3').replace('√a', 'math.sqrt(a)')
    e = re.sub(r'(\d)a', r'\1*a', e)
    return eval(e, {'a': a, 'math': math})

stats = {}
for it in items:
    sub = it['sub']; stats[sub] = stats.get(sub, 0) + 1
    try:
        key_text = it['opsi'][it['kunci']]
        if sub == 'berhitung':
            if it['pola'] == 'operasi_simbol':
                ans = simbol_eval(it['stem'], it['deret'])
            elif it['pola'] == 'kpk_fpb':
                m = re.match(r'^(KPK|FPB) dari (.+) adalah …$', it['stem']); ns = [int(x) for x in re.findall(r'\d+', m[2])]
                assert len(ns) == 3
                ans = Fr(math.lcm(*ns) if m[1] == 'KPK' else math.gcd(*ns))
            elif it.get('tanya'):
                lhs, rhs = it['deret'].split('=')
                xv = solve_linear(lhs, rhs)
                ans = expr_eval(it['tanya'], xv)
            else:
                ans = expr_eval(it['deret'])
            if parse_val(key_text) != ans: bad(it, f'kunci {key_text} != {ans}')
            for i, o in enumerate(it['opsi']):
                if i != it['kunci'] and parse_val(o) == ans: bad(it, f'pengecoh {o} sama dengan jawaban')
        elif sub == 'perbandingan_kuantitatif':
            st = it['stem']
            if it['pola'] == 'urutan':
                vals = dict(re.findall(r'^([PQR]) = (.+)$', st, re.M))
                v = {k: parse_val(s) for k, s in vals.items()}
                assert len(set(v.values())) == 3
                order = ' < '.join(sorted(v, key=lambda k: v[k]))
                if order != key_text: bad(it, f'urutan {order} != {key_text}')
                if sum(1 for o in it['opsi'] if o == order) != 1: bad(it, 'urutan benar tidak tepat satu')
                continue
            pairs = None
            if it['pola'].startswith('tiga_'):
                L = dict(re.findall(r'^([PQR]) = (.+)$', st, re.M)); assert set(L) == {'P', 'Q', 'R'}
                m = re.search(r'x adalah bilangan bulat dengan (−?\d+) < x < (−?\d+)\.', st)
                if m:
                    lo, hi = (int(z.replace('−', '-')) for z in m.groups())
                    def ev(t, x):
                        py = t.replace('−', '-').replace('²', '**2'); py = re.sub(r'(\d)x', r'\1*x', py)
                        return eval(py, {'x': Fr(x)})
                    urut = {urutan3([ev(L[k], x) for k in 'PQR']) for x in range(lo + 1, hi)}
                    benar = urut.pop() if len(urut) == 1 else TDD3
                else:
                    benar = urutan3([nilai_teks(L[k]) for k in 'PQR'])
                cocok = [i for i, o in enumerate(it['opsi']) if o == benar]
                if cocok != [it['kunci']]: bad(it, 'tiga data: benar %s, kunci %s' % (benar, it['opsi'][it['kunci']]))
                if len(set(it['opsi'])) != 5 or it['opsi'][4] != TDD3: bad(it, 'pilihan tiga data tidak lengkap')
                continue
            if it['pola'] == 'luas_keliling':
                pairs = [bangun(st)]
            elif it['pola'] in ('nilai', 'pecahan_dekat'):
                P = expr_eval(re.search(r'^P = (.+)$', st, re.M)[1]); Q = expr_eval(re.search(r'^Q = (.+)$', st, re.M)[1]); pairs = [(P, Q)]
            elif it['pola'] == 'persamaan':
                ex = re.findall(r'^(.*[xy].*) = (\S+)$', st, re.M)
                xs = solve_linear(ex[0][0], ex[0][1], 'x'); ys = solve_linear(ex[1][0], ex[1][1], 'y'); pairs = [(xs, ys)]
            elif it['pola'] == 'persen_naik_turun':
                X = parse_val(re.search(r'(Rp[\d.]+)', st)[1])
                ops = re.findall(r'(naik|turun) (\d+)%', st)
                v = X
                for op, pc in ops: v = v * (100 + (1 if op == 'naik' else -1) * int(pc)) / 100
                pairs = [(v, X)]
            elif it['pola'] == 'kuadrat_vs_angka':
                a2 = int(re.search(r'x² = (\d+)', st)[1]); q = parse_val(re.search(r'^Q = (.+)$', st, re.M)[1])
                sols = [x for x in range(-200, 201) if x * x == a2]; assert len(sols) == 2
                pairs = [(Fr(x), q) for x in sols]
            elif it['pola'] == 'dua_kuadrat':
                eqs = re.findall(r'^([xy])² − (\d*)[xy] \+ (\d+) = 0$', st, re.M)
                roots = {}
                for var, s_, p_ in eqs:
                    s_ = int(s_ or 1); p_ = int(p_)
                    roots[var] = [z for z in range(-100, 101) if z * z - s_ * z + p_ == 0]
                    assert len(roots[var]) == 2, roots
                pairs = [(Fr(x), Fr(y)) for x, y in product(roots['x'], roots['y'])]
            elif it['pola'] == 'rentang':
                dom = st.split('\n')[0]; P = re.search(r'^P = (.+)$', st, re.M)[1]; Q = re.search(r'^Q = (.+)$', st, re.M)[1]
                grid = [k / 997 for k in range(-6000, 6001) if k != 0] + [1.0, 2.0, 0.5, -0.5, 3.0]
                lo, hi = {'0 < a < 1': (0, 1), 'a > 1': (1, 1e9), '−1 < a < 0': (-1, 0), 'a > 0': (0, 1e9), 'a < 0': (-1e9, 0)}[dom]
                pts = [a for a in grid if lo < a < hi]
                pairs = []
                for a in pts:
                    p, q = F_dom(P, a), F_dom(Q, a)
                    if abs(p - q) < 1e-12: p = q
                    pairs.append((p, q))
            S = rel_set(pairs); k = key_from_set(S)
            if REL[k] != key_text: bad(it, f'relasi {REL[k]} != kunci {key_text}')
            if not filler_ok(it['opsi'][4], pairs): bad(it, f'pengisi {it["opsi"][4]} ikut benar')
            if it['opsi'][:4] != REL: bad(it, 'urutan pilihan baku berubah')
        elif sub == 'soal_cerita':
            c = it['cek']; t = c['t']; st = it['stem']
            def has(*vals):
                for v in vals:
                    if v not in st: bad(it, f'angka {v} tidak ada di soal')
            def rp(n): return 'Rp' + f'{int(n):,}'.replace(',', '.')
            if t == 'diskon': ans = Fr(c['X']) * (100 - c['p']) * (100 - c['q']) / 10000; has(rp(c['X']), f"{c['p']}%", f"{c['q']}%"); exp = rp(ans)
            elif t == 'untung':
                beli = Fr(c['total'], c['n']); ans = (c['jual'] - beli) / beli * 100; has(rp(c['total']), rp(c['jual']), f"{c['n']} buku"); exp = f'{int(ans)}%'; assert ans.denominator == 1
            elif t == 'papasan':
                mins = Fr(c['d'] * 60, c['v1'] + c['v2']); assert mins.denominator == 1; e = c['mulai'] + int(mins)
                has(f"{c['d']} km", f"{c['v1']} km/jam", f"{c['v2']} km/jam", f"{c['mulai'] // 60:02d}.{c['mulai'] % 60:02d}"); exp = f'{e // 60:02d}.{e % 60:02d}'
            elif t == 'tambah':
                ans = Fr(c['n'] * (c['T'] - c['s']), c['n'] + c['add']); has(f"{c['n']} pekerja", f"{c['T']} hari", f"{c['s']} hari", f"ditambah {c['add']} pekerja"); exp = str(ans)
            elif t == 'bersama':
                ans = 1 / (Fr(1, c['a']) + Fr(1, c['b'])); has(f"{c['a']} jam", f"{c['b']} jam"); exp = str(ans)
            elif t == 'rata':
                ans = (c['n'] + 1) * c['m2'] - c['n'] * c['m']; has(f"{c['n']} siswa", f"adalah {c['m']}.", f"menjadi {c['m2']}."); exp = str(ans)
                if not 0 < ans <= 100: bad(it, 'nilai di luar 0–100')
            elif t == 'bagi':
                k = Fr(c['sel'], c['c'] - c['a']); ans = (c['a'] + c['b'] + c['c']) * k; has(f"{c['a']} : {c['b']} : {c['c']}", rp(c['sel'])); exp = rp(ans)
            elif t == 'umur':
                # (S - y - t) = m (y - t)  ->  y = (S - t + m t) / (m + 1)
                y = Fr(c['sum'] - c['t0'] + c['m'] * c['t0'], c['m'] + 1); ans = c['sum'] - y; assert y.denominator == 1 and y - c['t0'] >= 1
                has(f"{c['t0']} tahun yang lalu", f"{c['m']} kali", f"{c['sum']} tahun"); exp = str(ans)
            elif t == 'susul':
                kejar = Fr(c['v1'] * c['tunda'], c['v2'] - c['v1']); assert kejar.denominator == 1; e = c['mulai'] + c['tunda'] + int(kejar)
                has(f"{c['v1']} km/jam", f"{c['v2']} km/jam", f"{c['tunda']} menit kemudian", f"{c['mulai'] // 60:02d}.{c['mulai'] % 60:02d}"); exp = f'{e // 60:02d}.{e % 60:02d}'
            elif t == 'campur':
                ans = Fr(c['a'] * c['p'] + c['b'] * c['q'], c['a'] + c['b']); assert ans.denominator == 1
                has(f"{c['a']} liter", f"{c['p']}%", f"{c['b']} liter", f"{c['q']}%"); exp = f'{int(ans)}%'
                if not min(c['p'], c['q']) < ans < max(c['p'], c['q']): bad(it, 'kadar campuran di luar rentang')
            elif t == 'bunga':
                ans = c['X'] + Fr(c['X'] * c['p'] * c['n'], 1200); has(rp(c['X']), f"{c['p']}% per tahun", f"{c['n']} bulan"); exp = rp(ans)
            elif t == 'himpunan':
                ans = c['N'] - (c['a'] + c['b'] - c['c']); has(f"Dari {c['N']} pegawai", f"{c['a']} orang", f"{c['b']} orang", f"{c['c']} orang mengikuti keduanya"); exp = f'{ans} orang'
                if not (ans > 0 and c['c'] <= min(c['a'], c['b'])): bad(it, 'himpunan tidak masuk akal')
            elif t == 'skala':
                ans = Fr(c['d']).limit_denominator(10) * c['k'] / 100000; assert ans.denominator == 1
                ds = (str(int(c['d'])) if c['d'] == int(c['d']) else str(c['d']).replace('.', ','))
                has(f"1 : {c['k']:,}".replace(',', '.'), f"{ds} cm"); exp = f'{int(ans)} km'
            elif t == 'awal':
                ans = Fr(c['Y']) * 100 / (100 + (c['p'] if c['up'] else -c['p'])); has(rp(c['Y']), f"{c['p']}%"); exp = rp(ans)
            elif t in ('kombinasi', 'permutasi', 'wajib'):
                # dibaca ulang dari teks soal, bukan dari cek
                m1 = re.search(r'Dari (\d+) .*? dipilih (\d+) orang', st); m2 = re.search(r'(\d+) (?:peserta|tim) ', st)
                if t == 'permutasi':
                    n = int(re.search(r'Dari (\d+) calon', st)[1]); k = 3 if 'bendahara' in st else 2
                    if 'merangkap' not in st: bad(it, 'larangan rangkap jabatan tidak disebut')
                    ans = math.perm(n, k); unit = ' susunan'
                elif t == 'wajib':
                    n, k = int(m1[1]), int(m1[2])
                    if 'sudah pasti masuk' not in st: bad(it, 'syarat wajib tidak disebut')
                    ans = math.comb(n - 1, k - 1); unit = ' cara'
                elif m1:
                    n, k = int(m1[1]), int(m1[2])
                    if 'tugas yang sama' not in st: bad(it, 'tidak jelas bahwa urutan tidak penting')
                    ans = math.comb(n, k); unit = ' cara'
                else:
                    n = int(m2[1]); k = 2
                    if 'tepat satu kali' not in st: bad(it, 'tidak jelas tiap pasangan sekali')
                    ans = math.comb(n, 2); unit = ' kali' if 'peserta' in st else ' pertandingan'
                if (n, k) != (c['n'], c['k']): bad(it, 'angka soal berbeda dari data generator')
                exp = f'{ans:,}'.replace(',', '.') + unit
            elif t in ('peluang1', 'peluang2'):
                if t == 'peluang1':
                    m = re.search(r'berisi (\d+) bola merah, (\d+) bola biru, dan (\d+) bola hijau', st); r_, b_, h_ = map(int, m.groups())
                    ans = Fr(r_, r_ + b_ + h_)
                else:
                    m = re.search(r'terdapat (\d+) berkas berwarna merah dan (\d+) berkas berwarna biru', st); r_, b_ = map(int, m.groups())
                    if 'sekaligus' not in st: bad(it, 'cara pengambilan tidak jelas')
                    ans = Fr(math.comb(r_, 2), math.comb(r_ + b_, 2))
                exp = f'{ans.numerator}/{ans.denominator}'
                for o in it['opsi']:
                    v = parse_val(o)
                    if not 0 < v < 1: bad(it, f'pilihan peluang {o} di luar (0, 1)')
            elif t == 'huruf':
                kata = re.search(r'pada kata ([A-Z]+) adalah', st)[1]
                # hitung dengan mendaftar semua susunan berbeda (tanpa rumus)
                from itertools import permutations
                ans = len(set(permutations(kata))); exp = f'{ans:,}'.replace(',', '.') + ' susunan'
            elif t == 'melingkar':
                n = int(re.search(r'Sebanyak (\d+) orang', st)[1])
                if 'memutar' not in st: bad(it, 'aturan putaran tidak disebut')
                from itertools import permutations
                kanon = set()
                for p_ in permutations(range(n)):
                    i0 = p_.index(0); kanon.add(p_[i0:] + p_[:i0])
                ans = len(kanon); exp = f'{ans:,}'.replace(',', '.') + ' susunan'
            elif t == 'dampingan':
                n = int(re.search(r'Sebanyak (\d+) orang', st)[1])
                from itertools import permutations
                ans = sum(1 for p_ in permutations(range(n)) if abs(p_.index(0) - p_.index(1)) == 1); exp = f'{ans:,}'.replace(',', '.') + ' susunan'
            elif t == 'dadu':
                sm = int(re.search(r'jumlah mata dadu (\d+)', st)[1])
                ans = Fr(sum(1 for a_ in range(1, 7) for b_ in range(1, 7) if a_ + b_ == sm), 36); exp = f'{ans.numerator}/{ans.denominator}'
                for o in it['opsi']:
                    if not 0 < parse_val(o) < 1: bad(it, f'pilihan peluang {o} di luar (0, 1)')
            # v1.14: soal cerita dua langkah, dibaca ulang dari teks soal
            elif t == 'diskon_layanan':
                m = re.search(r'adalah (Rp[\d.]+)\. Toko memberi diskon (\d+)%, lalu dari harga setelah diskon dikenakan biaya .*? sebesar (\d+)%', st)
                X = parse_val(m[1]); p_, q_ = int(m[2]), int(m[3])
                if (X, p_, q_) != (c['X'], c['p'], c['q']): bad(it, 'angka soal berbeda dari data generator')
                ans = X * (100 - p_) / 100 * (100 + q_) / 100; assert ans.denominator == 1; exp = rp(ans)
            elif t == 'bagi_persen':
                m = re.search(r'Uang sebesar (Rp[\d.]+) dibagikan kepada (\w+), (\w+), dan (\w+) dengan perbandingan (\d+) : (\d+) : (\d+)\. Kemudian (\w+) memberikan (\d+)% dari bagiannya kepada (\w+)\. Uang (\w+) sekarang', st)
                T = parse_val(m[1]); nm = [m[2], m[3], m[4]]; rs = [int(m[5]), int(m[6]), int(m[7])]
                bag = {nm[i]: T * rs[i] / sum(rs) for i in range(3)}
                beri = bag[m[8]] * int(m[9]) / 100; bag[m[8]] -= beri; bag[m[10]] += beri
                ans = bag[m[11]]; assert ans.denominator == 1; exp = rp(ans)
            elif t == 'rata_kecepatan':
                m = re.search(r'jarak (\d+) km dari kota A ke kota B dengan kecepatan rata-rata (\d+) km/jam\. .*? kecepatan rata-rata (\d+) km/jam\. Kecepatan rata-rata mobil untuk seluruh perjalanan pergi-pulang', st)
                d_, v1, v2 = int(m[1]), int(m[2]), int(m[3])
                ans = Fr(2 * d_) / (Fr(d_, v1) + Fr(d_, v2)); assert ans.denominator == 1; exp = f'{int(ans)} km/jam'
            elif t == 'kerja_berhenti':
                m = re.search(r'sendirian dalam (\d+) hari, sedangkan \w+ dalam (\d+) hari\. Mereka bekerja bersama selama (\d+) hari', st)
                a_, b_, k_ = int(m[1]), int(m[2]), int(m[3])
                sisa = 1 - k_ * (Fr(1, a_) + Fr(1, b_))
                if not 0 < sisa < 1: bad(it, 'pekerjaan sudah selesai sebelum satu orang berhenti')
                ans = k_ + sisa * b_; assert ans.denominator == 1; exp = f'{int(ans)} hari'
            elif t == 'rata_kelompok':
                m = re.search(r'Rata-rata nilai (\d+) peserta pelatihan adalah (\d+)\. Sebanyak (\d+) orang di antaranya adalah .*? dengan rata-rata nilai (\d+)\.', st)
                N_, M_, n1, m1 = map(int, m.groups())
                ans = Fr(N_ * M_ - n1 * m1, N_ - n1); assert ans.denominator == 1; exp = str(int(ans))
                if not 0 <= ans <= 100: bad(it, 'rata-rata di luar 0–100')
            else: bad(it, 'tipe tidak dikenal'); continue
            if exp != key_text: bad(it, f'jawaban {exp} != kunci {key_text}')
    except Exception as ex:
        bad(it, f'gagal diperiksa: {type(ex).__name__}: {ex}')

print('diperiksa:', stats)
print('masalah:', len(problems))
from collections import Counter
print(Counter((i.split('_')[0]+'_'+i.split('_')[1], m.split(':')[0][:40]) for i, m in problems).most_common(20))
for p in problems[:12]: print(' ', p)
