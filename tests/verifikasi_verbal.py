"""Pemeriksa independen soal silogisme dan analitis buatan generator.
Membaca teks soal yang tampil, menerjemahkannya ke logika, lalu menguji semua model."""
import json, re, os, subprocess, itertools
HERE = os.path.dirname(os.path.abspath(__file__))
items = json.loads(subprocess.check_output(['node', '-e', """
const path=require('path'); global.window=globalThis; require(path.join(%r,'..','js','gen-verbal.js'));
const out=[]; for (const sub of ['silogisme','analitis']) { const seen=new Set(); const seeds=[]; for (let s=1;s<=6000;s++) seeds.push(s); if (GEN_VERBAL[sub].v2) for (let s=1;s<=6000;s++) seeds.push(GEN_VERBAL[sub].v2+s); for (const s of seeds){ const it=GEN_VERBAL[sub].make(s); if(it&&!seen.has(it.id)){seen.add(it.id); out.push(it);} } }
process.stdout.write(JSON.stringify(out));""" % HERE]))
TIDAK = 'Tidak dapat ditarik kesimpulan yang pasti.'
problems = []; stats = {}
def bad(it, m): problems.append((it['id'][:60], m))

# ---------- kategoris ----------
def cat_parse(t, T, nama):
    idx = {x: i for i, x in enumerate(T)}
    for pat, k in [(r'^Semua (.+) adalah (.+)\.$', 'A'), (r'^Tidak ada (.+) yang merupakan (.+)\.$', 'E'), (r'^Sebagian (.+) adalah (.+)\.$', 'I'), (r'^Sebagian (.+) bukan (.+)\.$', 'O')]:
        m = re.match(pat, t)
        if m and m[1] in idx and m[2] in idx: return (k, idx[m[1]], idx[m[2]])
    if nama:
        m = re.match(r'^' + re.escape(nama) + r' (adalah|bukan) (.+)\.$', t)
        if m and m[2] in idx: return ('N+' if m[1] == 'adalah' else 'N-', idx[m[2]], None)
    raise ValueError('tidak terbaca: ' + t)
def cat_models(imp, ind):
    for mask in range(1, 256):
        ne = [g for g in range(8) if mask >> g & 1]
        if imp and any(not any(g >> t & 1 for g in ne) for t in range(3)): continue
        for i in (ne if ind else [None]): yield ne, i
def cat_true(st, md):
    k, x, y = st; ne, i = md
    if k == 'A': return all(not (g >> x & 1) or (g >> y & 1) for g in ne)
    if k == 'E': return all(not ((g >> x & 1) and (g >> y & 1)) for g in ne)
    if k == 'I': return any((g >> x & 1) and (g >> y & 1) for g in ne)
    if k == 'O': return any((g >> x & 1) and not (g >> y & 1) for g in ne)
    if k == 'N+': return bool(i >> x & 1)
    if k == 'N-': return not (i >> x & 1)
def cat_ent(prem, st, imp, ind):
    mods = [m for m in cat_models(imp, ind) if all(cat_true(p, m) for p in prem)]
    return bool(mods) and all(cat_true(st, m) for m in mods)

# ---------- proposisi ----------
def prop_lit(txt, P):
    t = txt.strip().rstrip('.')
    for v, (pos, neg) in enumerate(P):
        if t.lower() == pos.lower(): return ('lit', v, False)
        if t.lower() == neg.lower(): return ('lit', v, True)
    raise ValueError('klausa tidak dikenal: ' + txt)
def prop_parse(t, P):
    m = re.match(r'^Jika (.+), maka (.+)\.$', t)
    if m: return ('imp', prop_lit(m[1], P), prop_lit(m[2], P))
    for i in range(len(P)):
        for j in range(len(P)):
            for a in P[i]:
                for b in P[j]:
                    if t.lower() == (a + ' atau ' + b + '.').lower(): return ('or', prop_lit(a, P), prop_lit(b, P))
    return prop_lit(t, P)
def pv(f, m):
    if f[0] == 'lit': return bool(m >> f[1] & 1) != f[2]
    if f[0] == 'imp': return (not pv(f[1], m)) or pv(f[2], m)
    return pv(f[1], m) or pv(f[2], m)
def prop_ent(prem, f):
    mods = [m for m in range(8) if all(pv(p, m) for p in prem)]
    return bool(mods) and all(pv(f, m) for m in mods)

# ---------- analitis ----------
ORD = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam']; HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
def an_patterns(ctx):
    if ctx == 'tiba': return dict(pos=r'(\w+) tiba (%s)' % '|'.join(ORD), notpos=r'(\w+) tidak tiba (%s)' % '|'.join(ORD), before=r'(\w+) tiba lebih awal daripada (\w+)', just=r'(\w+) tiba tepat sebelum (\w+)', nadj=r'(\w+) dan (\w+) tidak tiba berurutan', posval=lambda w: ORD.index(w))
    if ctx == 'jadwal': return dict(pos=r'(\w+) dilaksanakan pada hari (%s)' % '|'.join(HARI), notpos=r'(\w+) tidak dilaksanakan pada hari (%s)' % '|'.join(HARI), before=r'(\w+) dilaksanakan sebelum (\w+)', just=r'(\w+) dilaksanakan sehari sebelum (\w+)', nadj=r'(\w+) dan (\w+) tidak dilaksanakan pada hari yang berurutan', posval=lambda w: HARI.index(w))
    return dict(pos=r'(\w+) berada di urutan ke-(\d) dari yang tertinggi', notpos=r'(\w+) tidak berada di urutan ke-(\d) dari yang tertinggi', before=r'(\w+) lebih tinggi daripada (\w+)', just=r'(\w+) berdiri tepat di depan (\w+)', nadj=r'(\w+) dan (\w+) tidak berdiri bersebelahan', posval=lambda w: int(w) - 1)
def an_parse(sent, ctx, names):
    pt = an_patterns(ctx); s = sent.strip().rstrip('.').rstrip('?')
    low = {n.lower(): i for i, n in enumerate(names)}
    for k in ['notpos', 'nadj', 'just', 'before', 'pos']:
        m = re.fullmatch(pt[k], s, re.I)
        if m:
            a = low[m[1].lower()]
            if k in ('pos', 'notpos'): return (k, a, pt['posval'](m[2]))
            return (k, a, low[m[2].lower()])
    raise ValueError('syarat tidak terbaca: ' + sent)
def an_holds(c, P):
    k, a, b = c
    if k == 'pos': return P[a] == b
    if k == 'notpos': return P[a] != b
    if k == 'before': return P[a] < P[b]
    if k == 'just': return P[a] + 1 == P[b]
    if k == 'nadj': return abs(P[a] - P[b]) != 1

# ---------- duduk melingkar ----------
# Arti "kanan" diturunkan dari geometri, bukan disalin dari generator: kursi k berada pada sudut 2πk/6
# (dilihat dari atas, sumbu x ke timur, y ke utara). Orang menghadap ke pusat; arah kanannya adalah arah hadap
# yang diputar 90° searah jarum jam. Tetangga kanan = kursi bersebelahan yang searah dengan vektor kanan itu.
import math as _m
def _tetangga_kanan(n):
    out = {}
    for k in range(n):
        x, y = _m.cos(2 * _m.pi * k / n), _m.sin(2 * _m.pi * k / n)
        fx, fy = -x, -y; kx, ky = fy, -fx                      # hadap ke pusat, lalu putar 90° searah jarum jam
        cands = [(k + 1) % n, (k - 1) % n]
        dot = lambda j: (_m.cos(2 * _m.pi * j / n) - x) * kx + (_m.sin(2 * _m.pi * j / n) - y) * ky
        out[k] = max(cands, key=dot); assert dot(out[k]) > 0 > dot([c for c in cands if c != out[k]][0])
    return out
KANAN6 = _tetangga_kanan(6); KIRI6 = {v: k for k, v in KANAN6.items()}
ML = dict(jauh=r'(\w+) tidak duduk bersebelahan dengan (\w+)', kanan=r'(\w+) duduk tepat di sebelah kanan (\w+)', kiri=r'(\w+) duduk tepat di sebelah kiri (\w+)', hadap=r'(\w+) duduk berhadapan dengan (\w+)', sebelah=r'(\w+) duduk bersebelahan dengan (\w+)')
def ml_parse(sent, names):
    s_ = sent.strip().rstrip('.'); low = {n.lower(): i for i, n in enumerate(names)}
    for k, pat in ML.items():
        m = re.fullmatch(pat, s_)
        if m: return (k, low[m[1].lower()], low[m[2].lower()])
    raise ValueError('syarat melingkar tak terbaca: ' + sent)
def ml_holds(c, P):                                           # P[i] = kursi orang i
    k, a, b = c
    if k == 'kanan': return P[a] == KANAN6[P[b]]
    if k == 'kiri': return P[a] == KIRI6[P[b]]
    if k == 'hadap': return P[a] == (P[b] + 3) % 6
    adj = P[a] in (KANAN6[P[b]], KIRI6[P[b]])
    return adj if k == 'sebelah' else not adj
def ml_check(it):
    names = it['cek']['nama']; st = it['stem']; O = it['opsi']
    intro = st.split('\n')[0]
    if not all(n in intro for n in names) or 'menghadap ke tengah' not in intro: bad(it, 'pembuka tidak memuat nama atau arah duduk')
    cons = [ml_parse(x, names) for x in re.findall(r'^• (.+)$', st, re.M)]
    sols = [P for P in itertools.permutations(range(6)) if all(ml_holds(c, P) for c in cons)]
    if not sols: bad(it, 'tidak ada susunan'); return
    last = st.strip().split('\n')[-1]
    m = re.match(r'^Jika (.+?), (siapa .+)$', last)
    if m: sols = [P for P in sols if ml_holds(ml_parse(m[1], names), P)]; last = m[2][0].upper() + m[2][1:]
    if 'pasti benar' in last:
        good = [o for o in O if all(ml_holds(ml_parse(o, names), P) for P in sols)]
        if good != [O[it['kunci']]]: bad(it, 'pasti benar: %s' % good)
        return
    mm = re.fullmatch(r'Siapa yang duduk (tepat di sebelah kanan|tepat di sebelah kiri|berhadapan dengan) (\w+)\?', last)
    low = {n.lower(): i for i, n in enumerate(names)}; t = low[mm[2].lower()]
    who = set()
    for P in sols:
        seat = KANAN6[P[t]] if 'kanan' in mm[1] else KIRI6[P[t]] if 'kiri' in mm[1] else (P[t] + 3) % 6
        who.add(P.index(seat))
    if len(who) != 1: bad(it, 'jawaban tidak tunggal')
    elif names[who.pop()] != O[it['kunci']]: bad(it, 'kunci salah')
    if names[t] in O: bad(it, 'orang yang ditanya ikut jadi pilihan')

for it in items:
    stats[it['pola']] = stats.get(it['pola'], 0) + 1
    if it['pola'].startswith('melingkar'):
        try:
            if len(set(it['opsi'])) != 5: bad(it, 'pilihan kembar')
            ml_check(it)
        except Exception as e: bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
        continue
    try:
        O = it['opsi']; c = it['cek']
        if len(set(O)) != 5: bad(it, 'pilihan kembar'); continue
        if it['sub'] == 'silogisme':
            prem_txt = re.findall(r'^Premis \d: (.+)$', it['stem'], re.M)
            if c['t'] == 'kat':
                T, nama = c['terms'], c['nama']; ind = bool(nama)
                prem = [cat_parse(t, T, nama) for t in prem_txt]
                correct = []
                for o in O:
                    if o == TIDAK: continue
                    st = cat_parse(o, T, nama)
                    if cat_ent(prem, st, True, ind): correct.append(o)
                    if cat_ent(prem, st, False, ind) != cat_ent(prem, st, True, ind): bad(it, 'pilihan bergantung pada anggapan kelompok tidak kosong: ' + o)
            else:
                P = c['props']; prem = [prop_parse(t, P) for t in prem_txt]
                correct = [o for o in O if o != TIDAK and prop_ent(prem, prop_parse(o, P))]
            if not correct and TIDAK in O: correct = [TIDAK]
            if len(correct) != 1: bad(it, 'jumlah jawaban benar = %d %s' % (len(correct), correct))
            elif correct[0] != O[it['kunci']]: bad(it, 'kunci %s, seharusnya %s' % (O[it['kunci']], correct[0]))
        else:
            names, ctx = c['nama'], c['t']; n = len(names)
            cons = [an_parse(x, ctx, names) for x in re.findall(r'^• (.+)$', it['stem'], re.M)]
            last = it['stem'].strip().split('\n')[-1]
            sols = [P for P in itertools.permutations(range(n)) if all(an_holds(k, P) for k in cons)]
            if not sols: bad(it, 'tidak ada solusi'); continue
            low = {x.lower(): i for i, x in enumerate(names)}
            m = re.match(r'^Jika (.+?), (siapa|kegiatan apa) (.+)\?$', last)
            if m: sols = [P for P in sols if an_holds(an_parse(m[1], ctx, names), P)]; last = (m[2] + ' ' + m[3] + '?')
            if 'pasti benar' in last:
                good = [o for o in O if all(an_holds(an_parse(o, ctx, names), P) for P in sols)]
                if good != [O[it['kunci']]]: bad(it, 'pasti benar: %s' % good)
            else:
                mm = re.search(r'tiba (%s)\?$' % '|'.join(ORD), last) or re.search(r'hari (%s)\?$' % '|'.join(HARI), last) or re.search(r'urutan ke-(\d) dari yang tertinggi\?$', last)
                pos = an_patterns(ctx)['posval'](mm[1])
                who = {P.index(pos) for P in sols}
                if len(who) != 1: bad(it, 'jawaban tidak tunggal')
                elif names[who.pop()].lower() != O[it['kunci']].lower(): bad(it, 'kunci salah')
    except Exception as e:
        bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
print('diperiksa:', len(items), 'soal,', len(stats), 'pola')
print('masalah:', len(problems))
for p in problems[:15]: print(' ', p)
