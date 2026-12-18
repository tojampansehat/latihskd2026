"""Pemeriksa independen soal silogisme dan analitis buatan generator.
Membaca teks soal yang tampil, menerjemahkannya ke logika, lalu menguji semua model."""
import json, re, os, subprocess, itertools
HERE = os.path.dirname(os.path.abspath(__file__))
NSEED = int(os.environ.get('NSEED', 6000))   # jumlah seed per ruang; bisa dikecilkan untuk uji cepat
items = json.loads(subprocess.check_output(['node', '-e', """
const path=require('path'); global.window=globalThis; require(path.join(%r,'..','js','gen-verbal.js'));
const out=[]; for (const sub of ['silogisme','analitis']) { const seen=new Set(); const seeds=[]; for (let s=1;s<=%d;s++) seeds.push(s); if (GEN_VERBAL[sub].v2) for (let s=1;s<=%d;s++) seeds.push(GEN_VERBAL[sub].v2+s); if (GEN_VERBAL[sub].v4) for (let s=1;s<=%d;s++) seeds.push(GEN_VERBAL[sub].v4+s); if (GEN_VERBAL[sub].v3) for (let s=1;s<=%d;s++) seeds.push(GEN_VERBAL[sub].v3+s); if (GEN_VERBAL[sub].v5) for (let s=1;s<=%d;s++) seeds.push(GEN_VERBAL[sub].v5+s); for (const s of seeds){ const it=GEN_VERBAL[sub].make(s); if(it&&!seen.has(it.id)){seen.add(it.id); out.push(it);} } }
process.stdout.write(JSON.stringify(out));""" % ((HERE,) + (NSEED,) * 5)]))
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

# ---------- v1.16: alasan pengecoh silogisme (dibaca dari teks, diuji ulang dengan model sendiri) ----------
ADA = 'Premis ini menghasilkan kesimpulan yang pasti, jadi pilihan ini keliru. Lihat kunci dan pembahasannya.'
def cat_mungkin(prem, st, ind):
    return any(cat_true(st, m) and all(cat_true(p, m) for p in prem) for m in cat_models(True, ind))
def cat_neg_sama(a, b, ind):        # a benar tepat ketika b salah, di semua model
    return all(cat_true(a, m) != cat_true(b, m) for m in cat_models(False, ind))
def prop_conj(t, P):
    t = t.strip()
    for sep in [', tetapi ', ' dan ']:
        i = t.find(sep)
        while i >= 0:
            try: return [prop_lit(t[:i], P), prop_lit(t[i + len(sep):], P)]
            except ValueError: i = t.find(sep, i + 1)
    return [prop_lit(t, P)]
def kapital(t): return t[0].upper() + t[1:]
def cek_alasan_sil(it, prem_txt):
    stats['alasan_sil'] = stats.get('alasan_sil', 0)
    O, c, S = it['opsi'], it['cek'], it.get('salah')
    if not S or len(S) != 5: bad(it, 'alasan pengecoh tidak ada'); return
    kunci = O[it['kunci']]
    if S[it['kunci']]: bad(it, 'kunci diberi alasan salah')
    kat = c['t'] == 'kat'
    if kat: T, nama = c['terms'], c['nama']; ind = bool(nama); prem = [cat_parse(t, T, nama) for t in prem_txt]
    else: P = c['props']; prem = [prop_parse(t, P) for t in prem_txt]; mods = [m for m in range(8) if all(pv(q, m) for q in prem)]
    for i, o in enumerate(O):
        if i == it['kunci']: continue
        r = S[i]; stats['alasan_sil'] += 1
        if not r: bad(it, 'pengecoh tanpa alasan: ' + o); continue
        if o == TIDAK:
            if r != ADA or kunci == TIDAK: bad(it, 'alasan TIDAK keliru')
            continue
        m = re.match(r'^Pasti salah\. Premis justru memastikan (.+)\.$', r)
        if m:
            if kat:
                x = cat_parse(kapital(m[1]) + '.', T, nama); st = cat_parse(o, T, nama)
                if not (cat_ent(prem, x, True, ind) and not cat_mungkin(prem, st, ind) and cat_neg_sama(x, st, ind)): bad(it, 'klaim pasti salah keliru: ' + r)
            else:
                xs = prop_conj(m[1], P); f = prop_parse(o, P)
                if not all(prop_ent(prem, x) for x in xs) or any(pv(f, mm) for mm in mods): bad(it, 'klaim pasti salah keliru: ' + r)
            continue
        m = re.match(r'^Belum pasti\. Premis sama sekali tidak menyebut (.+)\.$', r)
        if m:
            if not kat or m[1] not in T or m[1] not in o or any(m[1] in t for t in prem_txt): bad(it, 'klaim tidak disebut keliru: ' + r)
            continue
        m = re.match(r'^Belum pasti\. (.*?)Premis masih memungkinkan (.+)\.$', r)
        if not m: bad(it, 'alasan tidak dikenali: ' + r); continue
        label, x = m[1].strip(), m[2]
        if kat:
            st = cat_parse(o, T, nama); xn = cat_parse(kapital(x) + '.', T, nama) if not (nama and x.startswith(nama)) else cat_parse(x + '.', T, nama)
            if cat_ent(prem, st, True, ind) or not cat_mungkin(prem, st, ind) or not cat_mungkin(prem, xn, ind) or not cat_neg_sama(xn, st, ind): bad(it, 'klaim belum pasti keliru: ' + r)
            if label:
                m2 = re.match(r'^Ini membalik "semua": semua (.+) adalah (.+), tetapi belum tentu sebaliknya\.$', label)
                m3 = nama and re.match(r'^' + re.escape(nama) + r' termasuk (.+), tetapi belum tentu semua (.+) adalah (.+)\.$', label)
                m4 = re.match(r'^Yang bukan (.+) masih bisa saja (.+)\.$', label)
                if m2:
                    y, z = T.index(m2[1]), T.index(m2[2])
                    if st != ('A', z, y) or not cat_ent(prem, ('A', y, z), True, ind): bad(it, 'label membalik semua keliru')
                elif m3:
                    y = T.index(m3[1])
                    if m3[2] != m3[1] or ('N+', y, None) not in prem or cat_ent(prem, ('A', y, T.index(m3[3])), True, ind) or st != ('N+', T.index(m3[3]), None): bad(it, 'label termasuk keliru')
                elif m4:
                    a, b = T.index(m4[1]), T.index(m4[2])
                    if ('N-', a, None) not in prem or ('A', a, b) not in prem or st != ('N-', b, None): bad(it, 'label yang bukan keliru')
                else: bad(it, 'label tidak dikenali: ' + label)
        else:
            f = prop_parse(o, P); xs = prop_conj(x, P)
            if all(pv(f, mm) for mm in mods) or not any(pv(f, mm) for mm in mods) or not any(all(pv(q, mm) for q in xs) for mm in mods): bad(it, 'klaim belum pasti keliru: ' + r)
            if f[0] == 'imp' and [f[1], ('lit', f[2][1], not f[2][2])] != xs: bad(it, 'negasi implikasi keliru: ' + r)
            if f[0] == 'lit' and xs != [('lit', f[1], not f[2])]: bad(it, 'negasi literal keliru: ' + r)
            if label:
                pos = lambda v: ('lit', v, False)
                m2 = re.match(r'^Pilihan ini membalik urutan "jika … maka …" \(dari "jika p maka ([qr])" menjadi "jika \1 maka p"\)\.$', label)
                m3 = re.match(r'^Pilihan ini hanya menambahkan "tidak" pada kedua bagian\. Yang setara dengan "jika p maka ([qr])" adalah "jika tidak \1 maka tidak p"\.$', label)
                if m2 or m3:
                    v = 1 if (m2 or m3)[1] == 'q' else 2
                    ref = ('imp', pos(0), pos(v))
                    if not prop_ent(prem, ref): bad(it, 'hubungan acuan tidak benar')
                    want = ('imp', pos(v), pos(0)) if m2 else ('imp', ('lit', 0, True), ('lit', v, True))
                    if f != want: bad(it, 'label urutan/tidak keliru: ' + o)
                    if 'p = "' + P[0][0] + '"' not in it['bahas']: bad(it, 'huruf p tidak cocok dengan pembahasan')
                elif label == 'Bagian "maka" terjadi tidak berarti bagian "jika" pasti terjadi.':
                    if not any(q[0] == 'imp' and q[1] == f and q[2] in prem for q in prem): bad(it, 'label maka-terjadi keliru')
                elif label == 'Bagian "jika" tidak terjadi tidak berarti bagian "maka" pasti tidak terjadi.':
                    if not any(q[0] == 'imp' and ('lit', q[2][1], not q[2][2]) == f and ('lit', q[1][1], not q[1][2]) in prem for q in prem): bad(it, 'label jika-tidak keliru')
                else: bad(it, 'label tidak dikenali: ' + label)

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
        S = it.get('salah') or [None] * 5; low = {n.lower(): i for i, n in enumerate(names)}
        for i, o in enumerate(O):
            if i == it['kunci']: continue
            r = S[i]; c = ml_parse(o, names); stats['alasan_an'] = stats.get('alasan_an', 0) + 1
            m = r and re.fullmatch(r'Belum pasti\. Susunan (.+) \(ditelusuri ke arah kanan\) memenuhi semua syarat, tetapi pernyataan ini salah pada susunan itu\.', r)
            if m:
                urut = [low[x.lower()] for x in m[1].split(' → ')]
                if len(urut) != 7 or urut[0] != urut[-1] or len(set(urut[:6])) != 6: bad(it, 'susunan contoh rusak'); continue
                P = [None] * 6; seat = 0
                for x in urut[:6]: P[x] = seat; seat = KANAN6[seat]      # orang berikutnya duduk di kanan orang sebelumnya
                if not all(ml_holds(k, P) for k in cons) or ml_holds(c, P): bad(it, 'contoh susunan tidak membantah: ' + o)
            elif r == 'Tidak mungkin benar. Tidak ada susunan yang memenuhi semua syarat sekaligus membuat pernyataan ini benar.':
                if any(ml_holds(c, P) for P in sols): bad(it, 'klaim tidak mungkin keliru: ' + o)
            else: bad(it, 'alasan pengecoh tidak ada/dikenali: ' + str(r))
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

# ---------- jujur–bohong ----------
def jb_check(it):
    """Dibaca ulang dari teks: nama, tindakan, lima pernyataan, syarat, pertanyaan. Semua kemungkinan pelaku diuji."""
    st = it['stem']; O = it['opsi']
    m = re.search(r'yaitu (.+?), (?:dimintai|membicarakan)', st); names = re.split(r', (?:dan )?', m[1])
    act = re.search(r'Hanya satu di antara mereka yang (.+?)\.', st)[1]
    lines = re.findall(r'^• (\w+): “(.+)”$', st, re.M)
    if [l[0] for l in lines] != names or len(names) != 5: raise ValueError('daftar pembicara tidak cocok')
    idx = {n: i for i, n in enumerate(names)}; S = []
    for spk, t in lines:
        if t == f'Bukan saya yang {act}.': S.append(('saya', idx[spk]))
        elif (mm := re.fullmatch(rf'Bukan (\w+) yang {re.escape(act)}\.', t)): S.append(('bukan', idx[mm[1]]))
        elif (mm := re.fullmatch(rf'Yang {re.escape(act)} adalah (\w+) atau (\w+)\.', t)): S.append(('atau', idx[mm[1]], idx[mm[2]]))
        elif (mm := re.fullmatch(rf'(\w+) yang {re.escape(act)}\.', t)): S.append(('tuduh', idx[mm[1]]))
        elif (mm := re.fullmatch(r'(\w+) berbohong\.', t)): S.append(('bohong', idx[mm[1]]))
        else: raise ValueError('pernyataan tak terbaca: ' + t)
    def nilai(c):
        v = [None] * 5
        def ev(i, depth=0):
            if depth > 5: raise ValueError('rujukan berputar')
            k = S[i]
            if k[0] == 'saya': return c != i
            if k[0] == 'bukan': return c != k[1]
            if k[0] == 'tuduh': return c == k[1]
            if k[0] == 'atau': return c in (k[1], k[2])
            return not ev(k[1], depth + 1)
        return [ev(i) for i in range(5)]
    jujur1 = 'hanya satu orang yang berkata jujur' in st
    if not jujur1 and 'hanya satu orang yang berbohong' not in st: raise ValueError('syarat tidak terbaca')
    ok = [c for c in range(5) if sum(nilai(c)) == (1 if jujur1 else 4)]
    if len(ok) != 1: bad(it, f'pelaku yang memenuhi syarat = {len(ok)}'); return
    tanya = st.strip().split('\n')[-1]
    if tanya.endswith(f'siapa yang {act}?'): jawab = names[ok[0]]
    elif tanya.endswith('siapa yang berkata jujur?') and jujur1: jawab = names[nilai(ok[0]).index(True)]
    elif tanya.endswith('siapa yang berbohong?') and not jujur1: jawab = names[nilai(ok[0]).index(False)]
    else: raise ValueError('pertanyaan tidak cocok dengan syarat')
    if sorted(O) != sorted(names): bad(it, 'pilihan bukan kelima nama')
    if O[it['kunci']] != jawab: bad(it, f'kunci {O[it["kunci"]]}, seharusnya {jawab}')

# ---------- analitis dua dimensi (v1.14) ----------
HARI5 = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
def dd_parse(t, N, K):
    t = t.rstrip('.'); ni = {n: i for i, n in enumerate(N)}; ki = {k: i for i, k in enumerate(K)}; hi = {h: i for i, h in enumerate(HARI5)}
    pats = [(r'Petugas ke (\w+) tidak bertugas pada hari (\w+)', lambda m: ('kotabukanhari', ki[m[1]], hi[m[2]])),
            (r'Petugas ke (\w+) bertugas pada hari (\w+)', lambda m: ('kotahari', ki[m[1]], hi[m[2]])),
            (r'Petugas ke (\w+) bertugas lebih awal daripada petugas ke (\w+)', lambda m: ('kotasebelum', ki[m[1]], ki[m[2]])),
            (r'Petugas ke (\w+) bertugas tepat sehari setelah (\w+)', lambda m: ('kotatepat', ki[m[1]], ni[m[2]])),
            (r'(\w+) tidak bertugas pada hari (\w+)', lambda m: ('bukanhari', ni[m[1]], hi[m[2]])),
            (r'(\w+) bertugas pada hari (\w+)', lambda m: ('hari', ni[m[1]], hi[m[2]])),
            (r'(\w+) tidak bertugas ke (\w+)', lambda m: ('bukankota', ni[m[1]], ki[m[2]])),
            (r'(\w+) bertugas ke (\w+)', lambda m: ('kota', ni[m[1]], ki[m[2]])),
            (r'(\w+) bertugas lebih awal daripada (\w+)', lambda m: ('sebelum', ni[m[1]], ni[m[2]])),
            (r'(\w+) bertugas tepat sehari sebelum (\w+)', lambda m: ('tepat', ni[m[1]], ni[m[2]]))]
    for pt, f in pats:
        m = re.fullmatch(pt, t)
        if m: return f(m)
    raise ValueError('syarat tak terbaca: ' + t)
def dd_ok(c, D, Kp):           # D[orang] = hari, Kp[orang] = kota
    t = c[0]; owner = {k: i for i, k in enumerate(Kp)}
    if t == 'hari': return D[c[1]] == c[2]
    if t == 'bukanhari': return D[c[1]] != c[2]
    if t == 'kota': return Kp[c[1]] == c[2]
    if t == 'bukankota': return Kp[c[1]] != c[2]
    if t == 'kotahari': return D[owner[c[1]]] == c[2]
    if t == 'kotabukanhari': return D[owner[c[1]]] != c[2]
    if t == 'sebelum': return D[c[1]] < D[c[2]]
    if t == 'tepat': return D[c[2]] == D[c[1]] + 1
    if t == 'kotasebelum': return D[owner[c[1]]] < D[owner[c[2]]]
    if t == 'kotatepat': return D[owner[c[1]]] == D[c[2]] + 1
def dd_solve(cons):
    hari = [c for c in cons if c[0] in ('hari', 'bukanhari', 'sebelum', 'tepat')]; kota = [c for c in cons if c[0] in ('kota', 'bukankota')]
    silang = [c for c in cons if c not in hari and c not in kota]
    PD = [P for P in itertools.permutations(range(5)) if all(dd_ok(c, P, (0, 1, 2, 3, 4)) for c in hari)]
    PK = [P for P in itertools.permutations(range(5)) if all(dd_ok(c, (0, 1, 2, 3, 4), P) for c in kota)]
    return [(D, Kp) for D in PD for Kp in PK if all(dd_ok(c, D, Kp) for c in silang)]
DD_CEK_LEBIH = [0]
def dd_check(it):
    st = it['stem']; O = it['opsi']
    N = re.split(r', (?:dan )?', re.search(r'Lima pegawai, yaitu (.+?), ditugaskan', st)[1]); K = re.split(r', (?:dan )?', re.search(r'kota yang berbeda, yaitu (.+?)\. Setiap', st)[1])
    if len(N) != 5 or len(K) != 5 or len(set(N)) != 5 or len(set(K)) != 5: raise ValueError('daftar nama/kota rusak')
    cons = [dd_parse(x, N, K) for x in re.findall(r'^• (.+)$', st, re.M)]
    if not 5 <= len(cons) <= 7: bad(it, f'jumlah syarat {len(cons)}')
    sols = dd_solve(cons)
    if not sols: bad(it, 'tidak ada susunan'); return
    if DD_CEK_LEBIH[0] < 300:     # syarat berlebih dibuang: menghapus satu syarat mana pun harus menambah kemungkinan
        DD_CEK_LEBIH[0] += 1
        for i in range(len(cons)):
            if len(dd_solve(cons[:i] + cons[i + 1:])) == len(sols): bad(it, 'ada syarat berlebih: %s' % (cons[i],)); break
    tanya = st.strip().split('\n')[-1]
    if (m := re.fullmatch(r'Ke kota mana (\w+) bertugas\?', tanya)): jw = {K[Kp[N.index(m[1])]] for D, Kp in sols}
    elif (m := re.fullmatch(r'Siapa yang bertugas ke (\w+)\?', tanya)): jw = {N[Kp.index(K.index(m[1]))] for D, Kp in sols}
    elif (m := re.fullmatch(r'Pada hari apa petugas ke (\w+) bertugas\?', tanya)): jw = {HARI5[D[Kp.index(K.index(m[1]))]] for D, Kp in sols}
    elif tanya == 'Pernyataan berikut yang pasti benar adalah …':
        good = [o for o in O if all(dd_ok(dd_parse(o, N, K), D, Kp) for D, Kp in sols)]
        if good != [O[it['kunci']]]: bad(it, 'pasti benar: %s' % good)
        return
    else: raise ValueError('pertanyaan tak terbaca: ' + tanya)
    if len(jw) != 1: bad(it, 'jawaban tidak tunggal: %s' % jw)
    elif jw.pop() != O[it['kunci']]: bad(it, 'kunci salah')

for it in items:
    stats[it['pola']] = stats.get(it['pola'], 0) + 1
    if it['pola'].startswith('dua_dimensi'):
        try:
            if len(set(it['opsi'])) != 5: bad(it, 'pilihan kembar')
            dd_check(it)
        except Exception as e: bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
        continue
    if it['pola'].startswith('jujur'):
        try: jb_check(it)
        except Exception as e: bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
        continue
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
            cek_alasan_sil(it, prem_txt)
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
                S = it.get('salah') or [None] * 5
                for i, o in enumerate(O):
                    if i == it['kunci']: continue
                    r = S[i]; cc = an_parse(o, ctx, names); stats['alasan_an'] = stats.get('alasan_an', 0) + 1
                    m = r and re.fullmatch(r'Belum pasti\. Urutan (.+) memenuhi semua syarat, tetapi pernyataan ini salah pada urutan itu\.', r)
                    if m:
                        urut = [low[x.lower()] for x in m[1].split(' – ')]
                        if sorted(urut) != list(range(n)): bad(it, 'urutan contoh rusak'); continue
                        P = [urut.index(x) for x in range(n)]
                        if not all(an_holds(k, P) for k in cons) or an_holds(cc, P): bad(it, 'contoh urutan tidak membantah: ' + o)
                    elif r == 'Tidak mungkin benar. Tidak ada urutan yang memenuhi semua syarat sekaligus membuat pernyataan ini benar.':
                        if any(an_holds(cc, P) for P in sols): bad(it, 'klaim tidak mungkin keliru: ' + o)
                    else: bad(it, 'alasan pengecoh tidak ada/dikenali: ' + str(r))
            else:
                mm = re.search(r'tiba (%s)\?$' % '|'.join(ORD), last) or re.search(r'hari (%s)\?$' % '|'.join(HARI), last) or re.search(r'urutan ke-(\d) dari yang tertinggi\?$', last)
                pos = an_patterns(ctx)['posval'](mm[1])
                who = {P.index(pos) for P in sols}
                if len(who) != 1: bad(it, 'jawaban tidak tunggal')
                elif names[who.pop()].lower() != O[it['kunci']].lower(): bad(it, 'kunci salah')
    except Exception as e:
        bad(it, 'gagal diperiksa: %s %s' % (type(e).__name__, e))
print('diperiksa:', len(items), 'soal,', len([k for k in stats if not k.startswith('alasan_')]), 'pola')
print('alasan pengecoh diperiksa: silogisme', stats.get('alasan_sil', 0), '| analitis pasti benar', stats.get('alasan_an', 0))
print('masalah:', len(problems))
for p in problems[:15]: print(' ', p)
