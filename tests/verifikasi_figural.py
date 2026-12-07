"""Pemeriksa independen soal figural. Membaca atribut langsung dari gambar SVG yang tampil
(bentuk, isi, jumlah titik, arah panah), menyimpulkan ulang aturannya dengan semua tafsiran wajar,
lalu memastikan semua tafsiran menghasilkan satu jawaban yang sama dan hanya satu pilihan yang cocok."""
import json, re, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
items = json.loads(subprocess.check_output(['node', '-e', """
const path=require('path'); global.window=globalThis; require(path.join(%r,'..','js','gen-figural.js'));
const out=[]; for (const sub of ['serial','analogi_gambar','penalaran_matriks']) { const seen=new Set(); for (const s of [...Array(4000).keys()].map(i=>i+1).concat(sub==='penalaran_matriks'?[]:[...Array(4000).keys()].map(i=>1e9+i+1))){ const it=GEN_FIGURAL[sub].make(s); if(it&&!seen.has(it.id)){seen.add(it.id); out.push(it);} } }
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
def bad(it, m): problems.append((it['id'][:50], m))
for it in items:
    stats[it['pola']] = stats.get(it['pola'], 0) + 1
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
    except Exception as e:
        bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
print('diperiksa:', len(items), 'soal,', len(stats), 'pola')
print('masalah:', len(problems))
from collections import Counter
print(Counter(m.split(':')[0][:40] for _, m in problems).most_common(8))
for p in problems[:8]: print(' ', p)
