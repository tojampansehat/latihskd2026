"""Pemeriksa independen soal figural. Membaca atribut langsung dari gambar SVG yang tampil
(bentuk, isi, jumlah titik, arah panah), menyimpulkan ulang aturannya dengan semua tafsiran wajar,
lalu memastikan semua tafsiran menghasilkan satu jawaban yang sama dan hanya satu pilihan yang cocok."""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
items = json.loads(subprocess.check_output(['node', '-e', """
const path=require('path'); global.window=globalThis; require(path.join(%r,'..','js','gen-figural.js'));
const out=[]; for (const sub of ['serial','analogi_gambar','penalaran_matriks']) { const seen=new Set(); for (const s of [...Array(4000).keys()].map(i=>i+1).concat([...Array(4000).keys()].map(i=>1e9+i+1)).concat([...Array(4000).keys()].map(i=>3e9+i+1))){ const it=GEN_FIGURAL[sub].make(s); if(it&&!seen.has(it.id)){seen.add(it.id); out.push(it);} } }
process.stdout.write(JSON.stringify(out));""" % HERE]))
SIDES = {0: 0, 3: 1, 4: 2, 5: 3, 6: 4}
def parse_cells(svg):
    cells = []
    for g in re.findall(r'<g class="sel".*?(?=<g class="sel"|$)', svg, re.S):
        s = int(re.search(r'class="bs" data-s="(\d)"', g)[1])
        fill = re.search(r'class="bs"[^>]*fill="([^"]+)"', g)[1]
        isi = 0 if fill == 'none' else 1 if fill.startswith('url(') else 2
        j = len(re.findall(r'class="dt"', g)); m = re.search(r'class="ar" data-r="(\d+)"', g)
        q = re.search(r'class="mk" data-p="(\d)"', g)
        cells.append((SIDES[s], isi, j, int(m[1]) if m else None, int(q[1]) if q else None))
    return cells
def grid_pos(svg):
    """Urutan sel (baris, kolom) dari koordinat translate, termasuk kotak tanda tanya."""
    out = []
    for m in re.finditer(r'<g (class="sel" )?transform="translate\(([\d.]+) ([\d.]+)\)', svg):
        out.append(('sel' if m[1] else 'q', round(float(m[3]) / 108), round(float(m[2]) / 108)))
    return out
def parse_garis(svg):
    return [frozenset(int(e) for e in re.findall(r'class="gr" data-e="(\d)"', g)) for g in re.findall(r'<g class="sel".*?(?=<g class="sel"|<g transform|$)', svg, re.S)]
OPS = {'gabung': lambda A, B: A | B, 'beda': lambda A, B: A ^ B, 'sama': lambda A, B: A & B, 'kurang': lambda A, B: A - B, 'kurang2': lambda A, B: B - A}
def tebak_sel(g, mr, mc, jenis):
    """Semua tafsiran wajar untuk satu atribut dengan kotak kosong di (mr, mc)."""
    known = [(r_, c_, g[r_][c_]) for r_ in range(3) for c_ in range(3) if (r_, c_) != (mr, mc)]
    P = set()
    if len({v for *_, v in known}) == 1: P.add(known[0][2])
    if all(len({v for r_, _, v in known if r_ == x}) == 1 for x in range(3)): P.add([v for r_, _, v in known if r_ == mr][0])
    if all(len({v for _, c_, v in known if c_ == x}) == 1 for x in range(3)): P.add([v for _, c_, v in known if c_ == mc][0])
    full = [x for x in range(3) if x != mr][0]; S0 = set(g[full])
    if len(S0) == 3:
        def isset(vals): return len(set(vals)) == len(vals) and set(vals) <= S0
        if all(isset([v for r_, _, v in known if r_ == x]) and isset([v for _, c_, v in known if c_ == x]) for x in range(3)):
            rest = S0 - {v for r_, _, v in known if r_ == mr} - {v for _, c_, v in known if c_ == mc}
            if len(rest) == 1: P.add(rest.pop())
    if jenis != 'kat':
        md, st, lim = (360, 45, 7) if jenis == 'ang' else (None, 1, 3)
        f = (lambda v: v % md) if md else (lambda v: v)
        for dr in range(-lim, lim + 1):
            for dc in range(-lim, lim + 1):
                r0, c0, v0 = known[0]; a0 = f(v0 - (dr * r0 + dc * c0) * st)
                if all(f(a0 + (dr * r_ + dc * c_) * st) == v for r_, c_, v in known): P.add(f(a0 + (dr * mr + dc * mc) * st))
    return P
def preds_seq(vals, numeric, modu=None):
    P = set(); n = len(vals)
    if len(set(vals)) == 1: P.add(vals[0])
    if numeric:
        d = [(vals[i+1] - vals[i]) % modu if modu else vals[i+1] - vals[i] for i in range(n-1)]
        if len(set(d)) == 1: P.add((vals[-1] + d[0]) % modu if modu else vals[-1] + d[0])
    if vals[0] == vals[2] and vals[1] == vals[3] and vals[0] != vals[1]: P.add(vals[0])
    if len(set(vals[:3])) == 3 and vals[3] == vals[0]: P.add(vals[1])
    return P
problems = []; stats = {}

# ---------- v1.16: alasan pengecoh jebakan, diuji ulang dari gambar yang tampil ----------
IDX = {'b': 0, 'i': 1, 'j': 2, 'r': 3, 'p': 4}; MODV = {'r': 360, 'p': 4}
def md(a, v): return v % MODV[a] if a in MODV else v
KL_SERIAL = {'panahnya belum diputar dari gambar keempat': ('r', 'tetap'), 'jumlah titiknya belum diubah dari gambar keempat': ('j', 'tetap'), 'kotak kecilnya belum dipindah dari gambar keempat': ('p', 'tetap'),
    'panahnya berputar ke arah sebaliknya': ('r', 'balik'), 'jumlah titiknya berubah ke arah sebaliknya': ('j', 'balik'), 'kotak kecilnya berpindah ke arah sebaliknya': ('p', 'balik'),
    'panahnya diputar satu langkah terlalu jauh': ('r', 'lebih'), 'jumlah titiknya kelebihan satu langkah': ('j', 'lebih'), 'kotak kecilnya dipindah satu langkah terlalu jauh': ('p', 'lebih'),
    'bentuknya masih sama dengan gambar keempat, padahal bentuk berganti setiap langkah': ('b', 'salin'), 'isinya masih sama dengan gambar keempat, padahal isi berganti setiap langkah': ('i', 'salin'),
    'bentuknya tidak mengikuti urutan pergantian bentuk': ('b', 'siklus'), 'isinya tidak mengikuti urutan pergantian isi': ('i', 'siklus')}
KL_ANALOGI = {'panahnya belum diputar': ('r', 'tetap'), 'jumlah titiknya belum diubah': ('j', 'tetap'), 'kotak kecilnya belum dipindah': ('p', 'tetap'), 'bentuknya belum diubah': ('b', 'tetap'), 'isinya belum diubah': ('i', 'tetap'),
    'panahnya diputar ke arah sebaliknya': ('r', 'balik'), 'jumlah titiknya diubah ke arah sebaliknya': ('j', 'balik'), 'kotak kecilnya dipindah ke arah sebaliknya': ('p', 'balik'), 'jumlah sisi bentuknya diubah ke arah sebaliknya': ('b', 'balik')}
TEKS_OP = {'gabungan semua garis gambar pertama dan kedua': OPS['gabung'], 'garis yang ada di kedua gambar hilang, garis lainnya digabung': OPS['beda'], 'hanya garis yang ada di kedua gambar': OPS['sama'],
    'garis gambar pertama dikurangi garis yang juga ada di gambar kedua': OPS['kurang'], 'garis gambar kedua dikurangi garis yang juga ada di gambar pertama': OPS['kurang2']}
def klausa(r, kamus):
    body = r[0].lower() + r[1:]
    if not body.endswith('.'): return None
    out = []
    for k in body[:-1].split('; '):
        if k not in kamus: return None
        out.append(kamus[k])
    return out
def cek_alasan_fig(it, opts, stem=None, grid=None, G=None):
    S = it.get('salah') or [None] * 5; K = opts[it['kunci']]
    if S[it['kunci']]: bad(it, 'kunci diberi alasan salah')
    for n, o in enumerate(opts):
        r = S[n]
        if n == it['kunci'] or not r: continue
        stats['alasan_fig'] = stats.get('alasan_fig', 0) + 1
        beda = {a for a in IDX if o[IDX[a]] != K[IDX[a]]} if G is None else None
        if G is not None:
            m = re.fullmatch(r'Ini hasil aturan lain: (.+)\. Baris pertama dan kedua tidak mengikuti aturan itu\.', r)
            F = m and TEKS_OP.get(m[1])
            if not F or F(G[2, 0], G[2, 1]) != o or (F(G[0, 0], G[0, 1]) == G[0, 2] and F(G[1, 0], G[1, 1]) == G[1, 2]): bad(it, 'alasan operasi keliru: ' + r)
            continue
        if it['sub'] == 'serial':
            S3 = stem[3]
            if r == 'Sama persis dengan gambar keempat; polanya belum dilanjutkan.':
                if o != S3: bad(it, 'bukan salinan gambar keempat')
                continue
            ks = klausa(r, KL_SERIAL)
            if ks is None or {a for a, _ in ks} != beda or len(ks) != len(beda): bad(it, 'alasan serial tidak dikenali/tidak lengkap: ' + r); continue
            for a, jenis in ks:
                x = IDX[a]; vals = [c[x] for c in stem]
                if jenis == 'tetap': ok = o[x] == S3[x] != K[x]
                elif jenis in ('balik', 'lebih'):
                    d = {md(a, vals[k + 1] - vals[k]) for k in range(3)}
                    if len(d) != 1: ok = False
                    else:
                        d = d.pop(); ok = d != 0 and md(a, S3[x] + d) == K[x] and o[x] == (md(a, S3[x] - d) if jenis == 'balik' else md(a, K[x] + d))
                elif jenis == 'salin': ok = o[x] == S3[x] and all(vals[k] != vals[k + 1] for k in range(3))
                else: ok = o[x] in vals and o[x] not in (K[x], S3[x]) and len(set(vals)) > 1
                if not ok: bad(it, 'klaim serial keliru: %s (%s)' % (a, jenis))
        elif it['sub'] == 'analogi_gambar':
            A, B, C = stem
            if r.startswith('Sama dengan gambar kedua.'):
                if o != B: bad(it, 'bukan salinan gambar kedua')
                continue
            if r == 'Sama dengan gambar ketiga; perubahannya belum diterapkan.':
                if o != C: bad(it, 'bukan salinan gambar ketiga')
                continue
            ks = klausa(r, KL_ANALOGI)
            if ks is None or {a for a, _ in ks} != beda or len(ks) != len(beda): bad(it, 'alasan analogi tidak dikenali/tidak lengkap: ' + r); continue
            for a, jenis in ks:
                x = IDX[a]
                if jenis == 'tetap': ok = A[x] != B[x] and o[x] == C[x] != K[x]
                else:
                    t = md(a, B[x] - A[x]); ok = t != 0 and md(a, C[x] + t) == K[x] and o[x] == md(a, C[x] - t) and (a != 'b' or 0 not in (A[x], B[x], C[x], K[x], o[x]))
                if not ok: bad(it, 'klaim analogi keliru: %s (%s)' % (a, jenis))
        else:
            m = re.fullmatch(r'(Arah panahnya|Jumlah titiknya) disalin dari kotak di (kiri|kanan|atas|bawah) tanda tanya, padahal (arah panah|jumlah titik) berubah dari kotak itu ke kotak tanda tanya\.', r)
            if not m: bad(it, 'alasan matriks tidak dikenali: ' + r); continue
            a = 'r' if m[1] == 'Arah panahnya' else 'j'; x = IDX[a]
            mr, mc = [(i, j) for i in range(3) for j in range(3) if grid[i][j] is None][0]
            dr, dc = {'kiri': (0, -1), 'kanan': (0, 1), 'atas': (-1, 0), 'bawah': (1, 0)}[m[2]]
            nb = grid[mr + dr][mc + dc] if 0 <= mr + dr < 3 and 0 <= mc + dc < 3 else None
            if beda != {a} or nb is None or nb[x] != o[x] or nb[x] == K[x] or (m[3] == 'arah panah') != (a == 'r'): bad(it, 'klaim matriks keliru: ' + r)

def bad(it, m): problems.append((it['id'][:50], m))
for it in items:
    stats[it['pola']] = stats.get(it['pola'], 0) + 1
    if it['pola'].startswith('matriks_operasi'):
        try:
            opts = [parse_garis(s_)[0] for s_ in it['opsiSvg']]
            if len(set(opts)) != 5: bad(it, 'gambar pilihan kembar'); continue
            if opts != [frozenset(a['g']) for a in it['cek']['opsi']]: bad(it, 'gambar pilihan tidak sesuai atributnya'); continue
            pos = grid_pos(it['svg']); cells = parse_garis(it['svg'])
            if [k for k, *_ in pos].count('q') != 1 or len(cells) != 8: bad(it, 'susunan sel tidak terbaca'); continue
            G = {}; ci = 0
            for k, r_, c_ in pos:
                if k == 'sel': G[(r_, c_)] = cells[ci]; ci += 1
            if [(r_, c_) for k, r_, c_ in pos if k == 'q'] != [(2, 2)]: bad(it, 'tanda tanya bukan di kanan bawah'); continue
            jaw = set()
            for F in OPS.values():                        # semua operasi, dibaca per baris maupun per kolom
                if F(G[0, 0], G[0, 1]) == G[0, 2] and F(G[1, 0], G[1, 1]) == G[1, 2]: jaw.add(F(G[2, 0], G[2, 1]))
                if F(G[0, 0], G[1, 0]) == G[2, 0] and F(G[0, 1], G[1, 1]) == G[2, 1]: jaw.add(F(G[0, 2], G[1, 2]))
            if len(jaw) != 1: bad(it, 'tafsiran operasi ganda/tidak ada: %d' % len(jaw)); continue
            ans = jaw.pop(); match = [i for i, o in enumerate(opts) if o == ans]
            if match != [it['kunci']]: bad(it, 'kunci %s, cocok %s' % (it['kunci'], match))
            cek_alasan_fig(it, opts, G=G)
        except Exception as e: bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
        continue
    try:
        opts = [parse_cells(s)[0] for s in it['opsiSvg']]
        if len(set(opts)) != 5: bad(it, 'gambar pilihan kembar'); continue
        cek_opts = [(a['b'], a['i'], a['j'], a['r'], a.get('p')) for a in it['cek']['opsi']]
        if opts != cek_opts: bad(it, 'gambar pilihan tidak sesuai atributnya'); continue
        stem = parse_cells(it['svg'])
        if '>?</text>' not in it['svg']: bad(it, 'tanda tanya hilang')
        names = ['b', 'i', 'j', 'r', 'p']
        pred = {}
        if it['sub'] == 'serial':
            if len(stem) != 4: bad(it, 'jumlah gambar deret %d' % len(stem)); continue
            for k, nm in enumerate(names):
                vals = [c[k] for c in stem]
                if nm in ('r', 'p') and vals[0] is None: pred[nm] = {None}; continue
                pred[nm] = preds_seq(vals, nm in ('j', 'r', 'p'), 360 if nm == 'r' else 4 if nm == 'p' else None)
        elif it['sub'] == 'analogi_gambar':
            A, B, C = stem
            for k, nm in enumerate(names):
                a, b, c = A[k], B[k], C[k]; P = set()
                if a is None: pred[nm] = {None}; continue
                if a == b: P.add(c)
                if nm == 'j': P.add(c + b - a)
                if nm == 'j' and a >= 1 and b % a == 0 and b // a > 1: P.add(c * b // a)
                if nm == 'r': P.add((c + b - a) % 360)
                if nm == 'p':                                  # geser pojok, atau dicerminkan kiri-kanan / atas-bawah
                    P.add((c + b - a) % 4)
                    for M in ([1, 0, 3, 2], [3, 2, 1, 0]):
                        if b == M[a]: P.add(M[c])
                if nm == 'b' and a > 0 and b > 0 and c > 0: P.add(c + b - a)
                if nm == 'i' and b == 2 - a: P.add(2 - c)
                pred[nm] = P
        elif it['pola'].startswith('matriks_kosong'):
            pos = grid_pos(it['svg'])
            if len(stem) != 8 or [k for k, *_ in pos].count('q') != 1: bad(it, 'susunan sel tidak terbaca'); continue
            G = [[None] * 3 for _ in range(3)]; ci = 0
            for k, r_, c_ in pos:
                if k == 'sel': G[r_][c_] = stem[ci]; ci += 1
                else: mr, mc = r_, c_
            for k, nm in enumerate(names):
                g = [[None if cell is None else cell[k] for cell in row] for row in G]
                if nm in ('r', 'p') and g[0 if mr else 1][0] is None: pred[nm] = {None}; continue
                pred[nm] = tebak_sel(g, mr, mc, 'kat' if nm in ('b', 'i') else 'ang' if nm == 'r' else 'num')
        else:
            if len(stem) != 8: bad(it, 'jumlah sel matriks %d' % len(stem)); continue
            grid = [stem[0:3], stem[3:6], stem[6:8] + [None]]
            for k, nm in enumerate(names):
                g = [[None if cell is None else cell[k] for cell in row] for row in grid]
                if g[0][0] is None and nm in ('r', 'p'): pred[nm] = {None}; continue
                known = [(r_, c_, g[r_][c_]) for r_ in range(3) for c_ in range(3) if not (r_ == 2 and c_ == 2)]
                P = set()
                if len({v for _, _, v in known}) == 1: P.add(g[0][0])
                if all(len({g[r_][c_] for c_ in range(3) if not (r_ == 2 and c_ == 2)}) == 1 for r_ in range(3)): P.add(g[2][0])
                if all(len({g[r_][c_] for r_ in range(3) if not (r_ == 2 and c_ == 2)}) == 1 for c_ in range(3)): P.add(g[0][2])
                S0 = set(g[0])
                if len(S0) == 3 and set(g[1]) == S0 and all(len({g[0][c_], g[1][c_]}) == 2 for c_ in range(3)) and g[2][0] != g[2][1]:
                    rest = S0 - {g[2][0], g[2][1]}
                    if len(rest) == 1 and len({g[0][2], g[1][2]} | rest) == 3: P.add(rest.pop())
                if nm in ('j', 'r'):
                    md = 360 if nm == 'r' else None
                    f = (lambda x: x % md) if md else (lambda x: x)
                    dc = f(g[0][1] - g[0][0]); dr = f(g[1][0] - g[0][0])
                    if all(f(g[r_][c_] - (g[0][0] + r_ * dr + c_ * dc)) == 0 for r_, c_, _ in known): P.add(f(g[0][0] + 2 * dr + 2 * dc))
                pred[nm] = P
        if any(len(v) != 1 for v in pred.values()):
            bad(it, 'tafsiran ganda/tidak terbaca: ' + str({k: v for k, v in pred.items() if len(v) != 1})); continue
        ans = tuple(list(pred[n])[0] for n in names)
        match = [i for i, o in enumerate(opts) if o == ans]
        if match != [it['kunci']]: bad(it, 'kunci %s, cocok %s, jawaban %s' % (it['kunci'], match, ans))
        if it['sub'] == 'penalaran_matriks':
            gd = G if it['pola'].startswith('matriks_kosong') else [stem[0:3], stem[3:6], stem[6:8] + [None]]
            cek_alasan_fig(it, opts, grid=gd)
        else: cek_alasan_fig(it, opts, stem=stem)
    except Exception as e:
        bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
print('diperiksa:', len(items), 'soal,', len([k for k in stats if k != 'alasan_fig']), 'pola; alasan pengecoh jebakan diperiksa:', stats.get('alasan_fig', 0))
print('masalah:', len(problems))
from collections import Counter
print(Counter(m.split(':')[0][:40] for _, m in problems).most_common(8))
for p in problems[:8]: print(' ', p)
