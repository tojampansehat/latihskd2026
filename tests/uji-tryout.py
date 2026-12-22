"""Uji tryout penuh dan diagnostik di browser: jumlah soal per tes, waktu, penilaian, dan tidak ada soal kembar antarpaket."""
import asyncio, subprocess, sys, time, os, json, random
from playwright.async_api import async_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); U = "http://127.0.0.1:8768/index.html"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8768", "--bind", "127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
errs, hasil = [], []
def cek(n, ok, info=""): hasil.append(("LULUS" if ok else "GAGAL", n, info))
async def st(pg): return await pg.evaluate("JSON.parse(localStorage.getItem('latihskd26.v1'))")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await (await b.new_context(viewport={"width": 1200, "height": 900}, permissions=["clipboard-read", "clipboard-write"])).new_page()
        pg.on("pageerror", lambda e: errs.append(str(e))); await pg.route("**/fonts.g*/**", lambda r: r.abort())
        await pg.goto(U); await pg.click("#fprofil button[type=submit]"); await pg.wait_for_selector("#scale")
        await pg.goto(U + "#tryout"); await pg.wait_for_selector(".g3")
        siap = await pg.locator('.g3 .chip.ok').count(); cek("6 paket tryout berstatus siap", siap == 6, str(siap))
        t0 = await pg.inner_text("#view"); cek("saran jarak tryout memakai sisa hari dan 6 paket", "Sisa 6 paket" in t0 and "hari menuju SKD" in t0, [l for l in t0.split("\n") if l.startswith("Saran")][:1])
        ids_all = {}; baru_all = []
        # diagnostik
        await pg.click('[data-act="to-mulai"][data-p="diag"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector(".nums")
        s = await st(pg); R = s["run"]; n = len(R["ids"]); menit = R["menit"]
        cek("diagnostik 32 soal, 29 menit", n == 32 and menit == 29, f"{n} soal {menit} menit")
        cek("diagnostik memakai soal dari bank latihan, bukan tryout", not any("-T" in i for i in R["ids"]), "")
        cek("diagnostik: Selesai Ujian nonaktif sebelum semua soal dijawab (seperti CAT)", await pg.locator('aside [data-act="to-selesai"][disabled]').count() == 1, "")
        await pg.evaluate("""() => { const S = JSON.parse(localStorage.getItem('latihskd26.v1')); S.run.ids.forEach((_, i) => S.run.pilih[i] = i % 5); localStorage.setItem('latihskd26.v1', JSON.stringify(S)); }""")
        await pg.reload(); await pg.wait_for_selector(".nums")
        await pg.click('aside [data-act="to-selesai"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector("text=Perkiraan kasar")
        await pg.screenshot(path="/tmp/hasil-diag.png", full_page=True)
        for p_ in ["to1", "to2", "to3", "to4", "to5", "to6"]:
            await pg.goto(U + "#tryout"); await pg.wait_for_selector(".g3")
            await pg.click(f'[data-act="to-mulai"][data-p="{p_}"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector(".nums")
            s = await st(pg); R = s["run"]; ids = R["ids"]
            tes = await pg.evaluate("ids => ids.map(id => { const it = SKD_BANK.get(id); if (it) return it.tes; const g = JSON.parse(localStorage.getItem('latihskd26.v1')).gen[id]; return g ? 'TIU' : '?'; })", ids)
            cnt = {k: tes.count(k) for k in ["TWK", "TIU", "TKP"]}
            cek(f"{p_}: 110 soal (TWK 30, TIU 35, TKP 45), 100 menit", len(ids) == 110 and cnt == {"TWK": 30, "TIU": 35, "TKP": 45} and R["menit"] == 100, f"{len(ids)} {cnt} {R['menit']}")
            cek(f"{p_}: tidak ada soal kembar di dalam paket", len(set(ids)) == 110, "")
            ids_all[p_] = set(ids)
            hand = await pg.evaluate("ids => ids.map(id => SKD_BANK.get(id)).filter(Boolean).map(it => it.pool)", ids)
            cek(f"{p_}: soal tulisan tangan semuanya dari pool {p_} (79 soal)", len(hand) == 79 and set(hand) == {p_}, f"{len(hand)} {set(hand)}")
            kosong = await pg.evaluate("""ids => { const S = JSON.parse(localStorage.getItem('latihskd26.v1')); return ids.filter(id => id.startsWith('GF6M_')).map(id => { const it = GEN_FIGURAL.penalaran_matriks.make(S.gen[id][1]); return it.cek.M.flat().indexOf(null); }); }""", ids)
            cek(f"{p_}: format kisi-kisi 2026 (matriks operasi antar-kolom, kotak kosong berpindah, PK tiga data)", any(i.startswith("GFM4_matriks_operasi") for i in ids) and any(k != 8 for k in kosong) and any(i.startswith("GPK4_") for i in ids), str(kosong))
            tab = [i for i in ids if i.startswith("GDT_")]
            cek(f"{p_}: tepat satu soal deret angka bentuk tabel (v1.11)", len(tab) == 1 and sum(1 for i in ids if i.startswith("GD")) == 4, str(tab))
            kmb = [i for i in ids if i.startswith("GSC3_")]
            cek(f"{p_}: tepat satu soal kombinatorika/peluang, soal cerita tetap 4 (v1.13)", len(kmb) == 1 and sum(1 for i in ids if i.startswith("GSC")) == 4, str(kmb))
            jb = [i for i in ids if i.startswith("GAN3_jujur_")]
            cek(f"{p_}: tepat satu teka-teki jujur–bohong, analitis tetap 4 (v1.13)", len(jb) == 1 and sum(1 for i in ids if i.startswith("GAN")) == 4, str(len(jb)))
            sc5 = [i for i in ids if i.startswith("GSC5_")]; an5 = [i for i in ids if i.startswith("GAN5_")]
            cek(f"{p_}: dua soal cerita dua langkah dan dua analitis dua dimensi (v1.14)", len(sc5) == 2 and len(an5) == 2, f"{len(sc5)} {len(an5)}")
            lv = await pg.evaluate("""ids => { const S = JSON.parse(localStorage.getItem('latihskd26.v1')), G = { deret_angka: GEN_DERET, berhitung: GEN_NUMERIK.berhitung, perbandingan_kuantitatif: GEN_NUMERIK.perbandingan_kuantitatif, soal_cerita: GEN_NUMERIK.soal_cerita, silogisme: GEN_VERBAL.silogisme, analitis: GEN_VERBAL.analitis, serial: GEN_FIGURAL.serial, analogi_gambar: GEN_FIGURAL.analogi_gambar, penalaran_matriks: GEN_FIGURAL.penalaran_matriks };
                const L = { 1: 0, 2: 0, 3: 0 }; ids.forEach(id => { let it = SKD_BANK.get(id); if (!it && S.gen[id]) it = G[S.gen[id][0]].make(S.gen[id][1]); if (it && it.tes === 'TIU') L[it.level]++; }); return L; }""", ids)
            cek(f"{p_}: TIU berisi paling banyak 4 soal level 1 (v1.14; sejak v1.17 soal gambar tryout Menengah dan Sulit)", 1 <= lv["1"] <= 4 and lv["1"] + lv["2"] + lv["3"] == 35, str(lv))
            tw = await pg.evaluate("""ids => { const L = { 1: 0, 2: 0, 3: 0 }, A = {}; ids.map(id => SKD_BANK.get(id)).filter(it => it && it.tes === 'TWK').forEach(it => { L[it.level]++; const a = (A[it.sub] = A[it.sub] || [0, 0, 0, 0]); a[it.level]++; }); return { L, rata: Object.values(A).every(a => a[1] === 1 && a[2] === 3 && a[3] === 2) }; }""", ids)
            if p_ in ("to1", "to2", "to3"):
                cek(f"{p_}: TWK 5 mudah / 15 sedang / 10 sulit, tiap aspek 1/3/2 (v1.15; tidak berubah di v1.18)", tw["L"]["1"] == 5 and tw["L"]["2"] == 15 and tw["L"]["3"] == 10 and tw["rata"], str(tw))
            else:
                hots = await pg.evaluate("""ids => { const A = {}; ids.map(id => SKD_BANK.get(id)).filter(it => it && it.tes === 'TWK').forEach(it => { const a = (A[it.sub] = A[it.sub] || { n: 0, h: 0 }); a.n++; if (it.hots) a.h++; }); return A; }""", ids)
                cek(f"{p_}: TWK 30 soal, tiap aspek 6 soal, aspek non-bahasa memuat soal kasus HOTS, paling banyak 1 soal mudah per paket (v1.18)", sum(v["n"] for v in hots.values()) == 30 and all(v["n"] == 6 for v in hots.values()) and all(hots[k]["h"] >= 1 for k in ("nasionalisme", "integritas", "bela_negara", "empat_konsensus")) and tw["L"]["1"] <= 1, str(hots) + " " + str(tw["L"]))
            fig = [i for i in ids if i[:3] in ("GFS", "GFA", "GFM", "GF6", "GFI")]
            nikon = sum(1 for i in fig if i.startswith("GFI_"))
            cek(f"{p_}: semua soal gambar dari versi berlevel v1.17 (soal operasi garis dari pembuat v1.6); paket 4–6 memuat tepat 1 soal model ikon (v1.19)", len(fig) == 9 and nikon == (1 if p_ in ("to4", "to5", "to6") else 0) and all(i[:4] in ("GF6S", "GF6A", "GF6M") or i.startswith("GFM4_matriks_operasi") or i.startswith("GFI_") for i in fig), str(sorted(i[:4] for i in fig)))
            fl = await pg.evaluate("""ids => { const S = JSON.parse(localStorage.getItem('latihskd26.v1')); const G = { serial: GEN_FIGURAL.serial, analogi_gambar: GEN_FIGURAL.analogi_gambar, penalaran_matriks: GEN_FIGURAL.penalaran_matriks }; const o = {}; ids.forEach(id => { const g = S.gen[id]; if (g && G[g[0]]) { const it = G[g[0]].make(g[1]); (o[g[0]] = o[g[0]] || []).push(it.level); } }); return o; }""", ids)
            cek(f"{p_}: soal gambar per sub-materi: tidak ada level Dasar, paling sedikit satu Sulit (v1.17)", all(len(v) == 3 and 1 not in v and 3 in v for v in fl.values()) and len(fl) == 3, str(fl))
            if p_ in ("to4", "to5", "to6"):
                baru = [i for i in ids if any(i.startswith(x) for x in ("GDH_", "GD2_", "GSC2_", "GBH2_", "GPK2_", "GAN2_"))]   # sejak v1.17 soal gambar diuji terpisah
                cek(f"{p_}: memuat tipe soal tambahan v1.2/v1.4 (di luar soal gambar)", len(baru) >= 4, f"{len(baru)} soal: " + ", ".join(sorted({i.split('_')[0] for i in baru})))
                baru_all.extend(baru)
            # jawab acak semua soal lewat keyboard pada beberapa nomor, sisanya lewat state
            await pg.evaluate("""() => { const S = JSON.parse(localStorage.getItem('latihskd26.v1')); S.run.ids.forEach((_, i) => S.run.pilih[i] = (i * 7) % 5); localStorage.setItem('latihskd26.v1', JSON.stringify(S)); }""")
            await pg.reload(); await pg.wait_for_selector(".nums")
            await pg.click('aside [data-act="to-selesai"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector("text=Per sub-materi")
            s = await st(pg); ses = s["sesi"][-1]; sk = ses["skor"]
            ok = 0 <= sk["TWK"] <= 150 and 0 <= sk["TIU"] <= 175 and 45 <= sk["TKP"] <= 225 and sk["total"] == sk["TWK"] + sk["TIU"] + sk["TKP"] and sk["TWK"] % 5 == 0 and sk["TIU"] % 5 == 0
            cek(f"{p_}: nilai dalam batas resmi dan kelipatan 5 (TWK/TIU)", ok, json.dumps(sk))
        cek("paket 4–6 memuat operasi simbol/KPK-FPB, PK bangun/pecahan, dan duduk melingkar", all(any(i.startswith(x) for i in baru_all) for x in ("GBH2_", "GPK2_", "GAN2_")), "")
        ks = sorted(ids_all); tabrak = [(a, c, len(ids_all[a] & ids_all[c])) for i, a in enumerate(ks) for c in ks[i + 1:] if ids_all[a] & ids_all[c]]
        cek("tidak ada soal yang sama antarpaket tryout (15 pasangan)", not tabrak, str(tabrak))
        # latihan tidak pernah memakai soal tryout: soal tulisan tangan diambil dari pool "latihan" saja
        lat = await pg.evaluate("() => SKD_BANK.items.filter(it => it.pool === 'latihan').map(it => it.id)")
        cek("soal tulisan tangan di latihan tidak ada yang dipakai di tryout", not (set(lat) & set().union(*ids_all.values())), f"{len(lat)} soal latihan")
        # hasil tryout: label tipe baru 2026 pada soal dan baris ringkasan
        await pg.goto(U + "#hasil"); await pg.wait_for_selector("text=Per sub-materi"); th = await pg.inner_text("#view")
        cek("hasil TO menampilkan Peluang Lolos SKD (3 lapis, persen)", "Peluang Lolos SKD" in th and "Lolos ambang batas" in th and "Masuk zona SKB 2024" in th and "Capai targetmu" in th and "%" in th, "")
        nplan = await pg.locator("ol.plan > li").count(); plan_ok = "Rencana belajar sampai tryout berikutnya" in th and "Tryout berikutnya:" in th and 1 <= nplan <= 3 and await pg.locator('ol.plan [data-act="latih"]').count() == nplan
        cek("hasil TO terbaru memuat rencana belajar (maks. 3 sub-materi, tombol Latihan, saran tryout berikutnya)", plan_ok, f"{nplan} sub-materi")
        await pg.goto(U + "#tryout"); await pg.wait_for_selector(".g3"); await pg.click('.g3 [data-act="hasil"] >> nth=0'); await pg.wait_for_selector("text=Per sub-materi")
        cek("hasil tryout lama tidak memuat rencana (rencana hanya di tryout terbaru)", await pg.locator("ol.plan").count() == 0, "")
        await pg.goto(U + "#hasil"); await pg.wait_for_selector("text=Per sub-materi")
        cek("hasil TO menandai tipe baru 2026", "Tipe baru 2026 (penalaran induktif dan penalaran matriks)" in th and await pg.locator(".qhead .chip.new").count() > 0, "")
        cek("hasil TO merangkum Format 2026 (PK tiga data) dan memberi label di pembahasan", "Format 2026 (perbandingan kuantitatif tiga data)" in th and await pg.locator(".qhead .chip.new:has-text('Format 2026')").count() >= 1, "")
        # laporan bercakupan: tryout 2 saja
        await pg.goto(U + "#laporan"); await pg.wait_for_selector("#lap-cak")
        opts = await pg.eval_on_selector_all("#lap-cak option", "os => os.map(o => [o.value, o.textContent])")
        to2 = [o for o in opts if o[1].startswith("Tryout 2")][0][0]
        await pg.select_option("#lap-cak", to2); await pg.wait_for_selector("h1:has-text('Laporan Tryout 2')")
        v = await pg.inner_text("#view"); s = await st(pg); ses2 = [x for x in s["sesi"] if x.get("paket") == "to2"][0]
        cek("laporan cakupan Tryout 2: nilai dan nomor salah", str(ses2["skor"]["total"]) in v and "Nomor yang salah" in v and "Laporan progres" not in v, "")
        await pg.click('[data-act="r-copy"]'); await pg.wait_for_timeout(400)
        clip = await pg.evaluate("navigator.clipboard.readText().catch(() => '')")
        if not clip and await pg.locator("#modal:not([hidden]) textarea").count(): clip = await pg.input_value("#modal textarea")
        cek("salin laporan cakupan hanya isi tryout itu", "Laporan Tryout 2" in clip and "Cakupan laporan" not in clip and "Cetak / simpan PDF" not in clip, clip[:80].replace("\n", " | "))
        await pg.select_option("#lap-cak", "rentang"); await pg.wait_for_selector("#lap-dari")
        await pg.fill("#lap-dari", "2020-01-01"); await pg.dispatch_event("#lap-dari", "change"); await pg.wait_for_timeout(200)
        cek("laporan rentang tanggal tanpa sesi latihan", "Tidak ada sesi latihan" in await pg.inner_text("#view"), "")
        await pg.goto(U + "#tryout"); await pg.wait_for_selector(".g3"); await pg.screenshot(path="/tmp/tryout-list.png", full_page=True)
        cek("saran berubah setelah semua paket dikerjakan", "Semua paket sudah dikerjakan" in await pg.inner_text("#view"), "")
        # v1.11.1: tahapan persiapan di beranda setelah diagnostik dan enam tryout
        await pg.goto(U + "#beranda"); await pg.reload(); await pg.wait_for_selector(".stepper")
        tb = await pg.inner_text(".tahap"); npip = await pg.locator(".pips i.on").count()
        cek("beranda: tahapan persiapan (diagnostik selesai, 6 dari 6 tryout, saran cek dari luar)", "TAHAP 1 · SELESAI" in tb.upper() and npip == 6 and "Keenam paket sudah dikerjakan" in tb and "Cek dari luar aplikasi" in tb and await pg.locator(".stepper li.now").count() == 1, f"{npip} bulatan terisi")
        cek("beranda: tidak ada ajakan tryout setelah semua paket selesai", "Kerjakan Tryout" not in await pg.inner_text("#view"), "")
        await b.close()
try: asyncio.run(main())
finally: srv.terminate()
for h in hasil: print(*h)
print("ERROR HALAMAN:", errs)
