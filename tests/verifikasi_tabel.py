"""Pemeriksa independen soal deret angka bentuk tabel (v1.11).

Membaca hanya yang tampil di layar (isi tabel, pilihan, kunci), lalu mencari ulang SEMUA aturan
dari tata bahasa rumus yang ditulis terpisah dari generator (lebih luas: ada bentuk (a + k) × b,
a × (b + k), a × b + a, dan pembagian). Soal lulus bila:
  1. semua aturan yang cocok dengan dua garis lengkap (per baris maupun per kolom) memberi x yang sama,
  2. nilai x itu ada tepat sekali di pilihan dan posisinya sama dengan kunci.
Pakai: python3 tests/verifikasi_tabel.py
"""
import json, os, subprocess, sys
from fractions import Fraction

GEN = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js", "gen-deret.js").replace("\\", "/")
items = json.loads(subprocess.check_output(["node", "-e", """
require('""" + GEN + """'); const G = globalThis.GEN_DERET, m = new Map();
const R = (a, n) => [...Array(n).keys()].map(i => a + i + 1), seeds = R(3e9, 30000).concat(...[1e6, 2e6, 3e6, 4e6, 5e6, 6e6, 7e6, 8e6, 9e6, 1e7].map(b => R(3e9 + b, 300)), R(3.4e9 - 1, 2001));
for (const s of seeds) { const it = G.make(s); if (it && !m.has(it.id)) m.set(it.id, { s, tabel: it.tabel, opsi: it.opsi, kunci: it.kunci, bahas: it.bahas, pola: it.pola }); }
console.log(JSON.stringify([...m.values()]));"""]))

# bentuk dasar f(a, b) tanpa konstanta; ditulis ulang di sini, tidak diimpor dari generator
DASAR = {
    "a+b": lambda a, b: a + b, "a-b": lambda a, b: a - b, "b-a": lambda a, b: b - a, "a*b": lambda a, b: a * b,
    "a2+b2": lambda a, b: a * a + b * b, "a2-b2": lambda a, b: a * a - b * b, "b2-a2": lambda a, b: b * b - a * a,
    "(a+b)2": lambda a, b: (a + b) ** 2, "(a-b)2": lambda a, b: (a - b) ** 2,
    "a2+b": lambda a, b: a * a + b, "a+b2": lambda a, b: a + b * b, "a2-b": lambda a, b: a * a - b, "b2-a": lambda a, b: b * b - a,
    "a-b2": lambda a, b: a - b * b, "b-a2": lambda a, b: b - a * a,
    "ab+a+b": lambda a, b: a * b + a + b, "ab-a-b": lambda a, b: a * b - a - b,
    "ab+a": lambda a, b: a * b + a, "ab+b": lambda a, b: a * b + b, "ab-a": lambda a, b: a * b - a, "ab-b": lambda a, b: a * b - b,
    "a3+b": lambda a, b: a ** 3 + b, "a+b3": lambda a, b: a + b ** 3, "a3-b": lambda a, b: a ** 3 - b,
    "a2b": lambda a, b: a * a * b, "ab2": lambda a, b: a * b * b,
    "a^b": lambda a, b: a ** b if 0 <= b <= 8 else None, "b^a": lambda a, b: b ** a if 0 <= a <= 8 else None,
    "-(a+b)": lambda a, b: -(a + b),
}
for p in (1, 2, 3, 4):
    for q in (1, 2, 3, 4):
        if p == q == 1: continue
        DASAR["%da+%db" % (p, q)] = (lambda p, q: lambda a, b: p * a + q * b)(p, q)
        DASAR["%da-%db" % (p, q)] = (lambda p, q: lambda a, b: p * a - q * b)(p, q)
        DASAR["%db-%da" % (q, p)] = (lambda p, q: lambda a, b: q * b - p * a)(p, q)

def angka_lain(nama):
    """Banyaknya angka di rumus yang tidak berasal dari tabel (koefisien selain 1). Pangkat 2/3 tidak dihitung."""
    if nama[0].isdigit() and ("a" in nama and "b" in nama):
        import re
        return sum(1 for c in re.findall(r"(\d)[ab]", nama) if c != "1")
    return 0

def aturan():
    """Aturan wajar: paling banyak SATU angka yang tidak ada di tabel (koefisien atau konstanta)."""
    out = []
    for n, f in DASAR.items():
        m = angka_lain(n)
        if m > 1: continue
        out.append((n, f, None))
        if m == 0:
            out.append((n + "+k", f, "+"))
            if n != "-(a+b)": out.append((n + "*k", f, "*"))
    for n, g, ks in (("(a+k)*b", lambda a, b, k: (a + k) * b, [k for k in range(-12, 13) if k]),
                     ("a*(b+k)", lambda a, b, k: a * (b + k), [k for k in range(-12, 13) if k]),
                     ("(a+b)/k", lambda a, b, k: Fraction(a + b, k), range(2, 13)),
                     ("ab/k", lambda a, b, k: Fraction(a * b, k), range(2, 13)),
                     ("(a-b)/k", lambda a, b, k: Fraction(a - b, k), range(2, 13))):
        out.append((n, (g, list(ks)), "dalam"))
    return out
ATURAN = aturan()

def konstanta(nama, f, jenis, g):
    a, b, c = g
    if jenis is None:
        v = f(a, b); return [None] if v is not None and v == c else []
    if jenis == "+":
        v = f(a, b)
        if v is None: return []
        k = c - v; batas = 100 if nama.startswith("-(a+b)") else 20
        return [k] if k != 0 and abs(k) <= batas else []
    if jenis == "*":
        v = f(a, b)
        if not v or c % v: return []
        k = c // v; return [k] if 2 <= k <= 9 else []
    g_, ks = f
    return [k for k in ks if g_(a, b, k) == c]

def nilai(f, jenis, k, a, b):
    if jenis is None: return f(a, b)
    if jenis == "+": v = f(a, b); return None if v is None else v + k
    if jenis == "*": v = f(a, b); return None if v is None else v * k
    return f[0](a, b, k)

def jawaban(T):
    hasil = {}
    for kolom in (False, True):
        G = [list(r) for r in T] if not kolom else [[T[0][j], T[1][j], T[2][j]] for j in range(3)]
        lengkap = [g for g in G if "x" not in g]; gx = [g for g in G if "x" in g]
        if len(lengkap) < 2 or len(gx) != 1: continue
        gx = gx[0]; pos = gx.index("x")
        for nama, f, jenis in ATURAN:
            for k in konstanta(nama, f, jenis, lengkap[0]):
                if nilai(f, jenis, k, lengkap[1][0], lengkap[1][1]) != lengkap[1][2]: continue
                if pos == 2:
                    v = nilai(f, jenis, k, gx[0], gx[1]); sol = [v] if v is not None and v == int(v) and v >= 0 else []
                    sol = [int(v) for v in sol]
                else:
                    sol = [x for x in range(0, 401) if nilai(f, jenis, k, x if pos == 0 else gx[0], x if pos == 1 else gx[1]) == gx[2]]
                if sol: hasil.setdefault(tuple(sol), []).append(("kolom " if kolom else "baris ") + nama + ("" if k is None else " k=%s" % k))
    return hasil

masalah = []
for it in items:
    T = it["tabel"]; J = jawaban(T); kunci = it["opsi"][it["kunci"]]
    if len(it["opsi"]) != 5 or len(set(it["opsi"])) != 5: masalah.append((it["s"], "pilihan tidak 5 atau kembar", it["opsi"]))
    if len(J) != 1: masalah.append((it["s"], "aturan lain memberi jawaban berbeda", {str(k): v[:3] for k, v in J.items()}, T)); continue
    (sol,) = J.keys()
    if len(sol) != 1: masalah.append((it["s"], "x punya lebih dari satu nilai", sol, T)); continue
    if str(sol[0]) != kunci: masalah.append((it["s"], "kunci tidak sama dengan hasil pemeriksa", sol[0], kunci, T))
    if sum(1 for o in it["opsi"] if o == str(sol[0])) != 1: masalah.append((it["s"], "jawaban tidak tepat sekali di pilihan"))
    if ("x = " + str(sol[0])) not in it["bahas"] and ("adalah " + str(sol[0])) not in it["bahas"]: masalah.append((it["s"], "pembahasan tidak menyebut jawaban", it["bahas"]))

print("soal tabel unik diperiksa:", len(items), "| aturan di tata bahasa pemeriksa:", len(ATURAN))
print("masalah:", len(masalah))
for m in masalah[:15]: print(" ", m)

# uji pemeriksa sendiri: harus menangkap soal ambigu dan kunci yang sengaja digeser
bimbel = jawaban([[2, 3, 13], [4, 1, 17], [5, 2, "x"]])          # contoh soal media sosial: 2² + 3² = 13, 4² + 1² = 17
assert len(bimbel) > 1, "pemeriksa gagal menangkap tabel ambigu"
rusak = 0
for it in items[:500]:
    J = jawaban(it["tabel"]); (sol,) = J.keys()
    if str(sol[0]) != it["opsi"][(it["kunci"] + 1) % 5]: rusak += 1
assert rusak == 500, "pemeriksa gagal menangkap kunci yang digeser"
print("uji pemeriksa: tabel ambigu tertangkap (" + ", ".join(str(k[0]) for k in sorted(bimbel)) + "), 500 kunci yang digeser tertangkap")
sys.exit(1 if masalah else 0)
