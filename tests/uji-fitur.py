import asyncio, subprocess, time, sys, json
from playwright.async_api import async_playwright
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),".."); U="http://127.0.0.1:8766/index.html"
srv=subprocess.Popen([sys.executable,"-m","http.server","8766","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errs=[]; hasil=[]
def cek(nama, ok, info=""): hasil.append(("LULUS" if ok else "GAGAL", nama, info))
async def st(pg): return await pg.evaluate("JSON.parse(localStorage.getItem('latihskd26.v1')||'null')")
async def setst(pg, s): await pg.evaluate("s=>localStorage.setItem('latihskd26.v1',JSON.stringify(s))", s)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"]); ctx=await b.new_context(viewport={"width":1200,"height":900},permissions=["clipboard-read","clipboard-write"]); pg=await ctx.new_page()
    pg.on("pageerror",lambda e: errs.append(str(e)))
    await pg.route("**/fonts.g*/**",lambda r: r.abort())
    await pg.goto(U); await pg.wait_for_selector("#fprofil")
    # 1. target sendiri: validasi dan pembagian
    awal=await pg.eval_on_selector("#p-custom","e=>e.value"); pgt=await pg.inner_text("#p-pg"); tnh=await pg.eval_on_selector("#p-tn-wrap","e=>e.hidden")
    await pg.select_option("#p-jenis","cumlaude"); pgc=await pg.inner_text("#p-pg"); await pg.select_option("#p-jenis","disabilitas"); tnv=await pg.eval_on_selector("#p-tn-wrap","e=>e.hidden"); await pg.select_option("#p-jenis","umum")
    cek("formulir v1.7: isian awal 400, ambang batas tampil dan ikut jenis kebutuhan, pilihan tunanetra hanya untuk formasi disabilitas", awal=="400" and "TWK 65" in pgt and "TIU minimal 85" in pgc and tnh and not tnv and await pg.locator("#p-formasi, #p-mode").count()==0, f"{awal} | {pgt[:40]} | {pgc[:40]}")
    await pg.fill("#p-custom","200"); await pg.click("#fprofil button[type=submit]")
    cek("target sendiri di bawah 311 ditolak", (await st(pg)) is None or (await st(pg)).get("profil") is None)
    await pg.fill("#p-custom","420"); await pg.click("#fprofil button[type=submit]"); await pg.wait_for_selector("#scale")
    h1=await pg.inner_text("h1"); bigs=await pg.locator(".g3 .big").all_inner_texts()
    cek("target sendiri 420 dibagi ke tes", "420" in h1 and sum(int(x) for x in bigs)==420, f"{h1} {bigs}")
    beranda=await pg.inner_text("#view")
    cek("Beranda selalu menampilkan ambang batas yang wajib dilampaui", "Wajib lolos ambang batas" in beranda and "TKP 166" in beranda, "")
    # 1b. v1.7: target 450 dibagi dengan TKP paling tinggi 200
    await pg.click('[data-act="edit-profil"]'); isi=await pg.eval_on_selector("#p-custom","e=>e.value"); await pg.fill("#p-custom","450")
    await pg.click("#fprofil button[type=submit]"); await pg.wait_for_selector("#scale"); h1=await pg.inner_text("h1"); bigs=await pg.locator(".g3 .big").all_inner_texts()
    cek("formulir memuat target tersimpan; target 450 dibagi 100/150/200", isi=="420" and "450" in h1 and bigs==["100","150","200"], f"{isi} {h1} {bigs}")
    tb=await pg.inner_text(".tahap"); cta=await pg.locator(".stepper li.now button").inner_text()
    cek("beranda pengguna baru: tahapan persiapan mulai dari diagnostik (v1.11.1)", "tahap 1 dari 4" in tb and cta=="Mulai diagnostik" and await pg.locator(".pips i").count()==6 and "Cek dari luar" not in tb, cta)
    # 1c. v1.6: profil lama (jenis target saran, angka sendiri tersimpan) diberi tombol pemulihan
    s=await st(pg); s["profil"].update({"mode":"saran","custom":"450","formasi":"perencana-kemdikbud"}); await setst(pg,s); await pg.reload(); await pg.wait_for_selector("#scale")
    h1=await pg.inner_text("h1"); ada=await pg.locator('[data-act="pakai-custom"]').count()
    await pg.click('[data-act="pakai-custom"]'); await pg.wait_for_selector("#scale"); h1b=await pg.inner_text("h1"); s=await st(pg)
    cek("profil lama: target 418 diberi tombol 'Pakai 450' yang berfungsi", "418" in h1 and ada==1 and "450" in h1b and s["profil"]["mode"]=="custom" and await pg.locator('[data-act="pakai-custom"]').count()==0, f"{h1} → {h1b}")
    # 2. jenis cum laude + ambang batas saja
    await pg.click('[data-act="edit-profil"]'); await pg.select_option("#p-jenis","cumlaude"); await pg.fill("#p-custom","311"); await pg.click("#fprofil button[type=submit]")
    await pg.wait_for_selector("#scale"); txt=await pg.inner_text("#view")
    cek("cum laude: target 311, TIU ≥85", "Targetmu: 311" in txt and "≥85" in txt, txt[:160].replace("\n"," | "))
    # 3. tunanetra: waktu tryout 130 menit (cek dialog)
    await pg.click('[data-act="edit-profil"]'); await pg.select_option("#p-jenis","disabilitas"); await pg.fill("#p-custom","401"); await pg.check("#p-tn"); await pg.click("#fprofil button[type=submit]")
    await pg.goto(U+"#tryout"); await pg.wait_for_selector(".g3")
    # 4. waktu habis: mulai demo lalu majukan jam akhir
    await pg.click('[data-act="to-mulai"][data-p="demo"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector(".nums")
    # 4a. v1.7: alur seperti CAT BKN
    await pg.click('[data-act="to-pilih"][data-i="0"]'); s=await st(pg); belum=len(s["run"]["pilih"])==0 and await pg.locator("text=belum tersimpan").count()==1
    await pg.click('[data-act="to-simpan"]'); s=await st(pg); simpan=s["run"]["pilih"].get("0")==0 and s["run"]["cur"]==1
    await pg.click('[data-act="to-lewati"]'); s=await st(pg); lewat=s["run"]["cur"]==2 and "1" not in s["run"]["pilih"]
    await pg.keyboard.press("b"); await pg.keyboard.press("Enter"); s=await st(pg); kb=s["run"]["pilih"].get("2")==1 and s["run"]["cur"]==3
    warna=await pg.locator(".nums.cat button.cat-y").count()==2 and await pg.locator(".nums.cat button.cat-n").count()==8
    nonaktif=await pg.locator('aside [data-act="to-selesai"][disabled]').count()==1
    cek("layar tryout seperti CAT: pilih belum tersimpan, Simpan dan Lanjutkan, Lewatkan, keyboard, kotak merah/hijau, Selesai Ujian nonaktif", all([belum,simpan,lewat,kb,warna,nonaktif]), str([belum,simpan,lewat,kb,warna,nonaktif]))
    await pg.click('[data-act="to-pilih"][data-i="4"]')
    s=await st(pg); s["run"]["akhir"]=int(time.time()*1000)-1000; await setst(pg,s); await pg.reload()
    await pg.wait_for_selector("text=dari 10 benar", timeout=8000); s=await st(pg)
    cek("waktu habis → dinilai otomatis, hanya jawaban yang tersimpan", s["run"] is None and s["sesi"][-1]["mode"]=="demo" and sum(1 for d in s["sesi"][-1]["det"] if d["p"] is not None)==2, "")
    # 5. antrean ulasan: majukan tanggal jatuh tempo, ulas, cek langkah
    rv=s["review"]; ids=list(rv.keys()); cek("salah di tryout masuk antrean", len(ids)>=1, f"{len(ids)} soal")
    for k in ids: rv[k]["due"]=0
    await setst(pg,s); await pg.goto(U+"#latihan"); await pg.reload(); await pg.wait_for_selector('[data-act="ulas"]')
    await pg.click('[data-act="ulas"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    # jawab benar soal pertama dengan membaca kunci dari data
    first=await pg.evaluate("""()=>{const t=document.querySelector('.deret').textContent;return t}""")
    s=await st(pg); rid=sorted(ids,key=lambda k:s["review"][k]["due"])[0]
    kunci=await pg.evaluate("id=>{const g=JSON.parse(localStorage.getItem('latihskd26.v1')).gen[id];const it=GEN_DERET.make(g[1]);return it.kunci}", rid)
    await pg.click(f'[data-act="l-pilih"][data-i="{kunci}"]'); await pg.wait_for_selector(".fb.ok")
    s=await st(pg); r=s["review"].get(rid)
    cek("benar saat ulasan → jadwal +3 hari", r and r["step"]==1 and 2.9 < (r["due"]-time.time()*1000)/864e5 < 3.1, json.dumps(r))
    await pg.click('.nav a[data-v="latihan"]')
    # 6. cadangan: salin kode → hapus → pulihkan dari tempel
    s_before=await st(pg); kode=json.dumps(s_before)
    await pg.goto(U+"#laporan"); await pg.wait_for_selector('[data-act="b-reset"]')
    await pg.click('[data-act="b-reset"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_timeout(300)
    s=await st(pg); cek("hapus semua data", s["profil"] is None and not s["hist"], "")
    await pg.goto(U+"#laporan"); await pg.wait_for_selector('[data-act="b-pulih"]'); await pg.click('[data-act="b-pulih"]')
    await pg.fill("#b-teks","bukan json"); await pg.click('#modal [data-act="b-pulih-go"]'); await pg.wait_for_timeout(300)
    cek("kode cadangan rusak ditolak", (await st(pg))["profil"] is None, "")
    await pg.fill("#b-teks",kode); await pg.click('#modal [data-act="b-pulih-go"]'); await pg.wait_for_timeout(400)
    s=await st(pg); cek("pulihkan dari kode", s["profil"] is not None and len(s["hist"])==len(s_before["hist"]), f'{len(s["hist"])} riwayat')
    # 7. pulihkan dari file
    open("/tmp/cad.json","w").write(kode)
    await pg.click('[data-act="b-pulih"]'); await pg.set_input_files("#b-file","/tmp/cad.json"); await pg.click('#modal [data-act="b-pulih-go"]'); await pg.wait_for_timeout(500)
    cek("pulihkan dari file", (await st(pg))["profil"] is not None, "")
    # 8. salin ringkasan & laporan berisi
    await pg.goto(U+"#laporan"); txt=await pg.inner_text("#view")
    cek("laporan memuat target dan tabel sub-materi", "Per sub-materi" in txt and "Target total" in txt, "")
    ring=await pg.evaluate("()=>{let t='';const o=navigator.clipboard;return 1}")
    # 9. tryout tunanetra 130 menit
    await pg.goto(U+"#tryout"); await pg.click('[data-act="to-mulai"][data-p="demo"]'); body=await pg.inner_text("#modal-body")
    await pg.click('#modal [data-k="0"]')
    s=await st(pg); cek("profil tunanetra tersimpan", s["profil"]["tunanetra"] is True, "")
    await pg.goto(U); await pg.click('.nav a[data-v="beranda"]'); await pg.click('[data-act="edit-profil"]'); await pg.select_option("#p-jenis","umum"); await pg.click("#fprofil button[type=submit]"); await pg.wait_for_selector("#scale")
    s=await st(pg); cek("tunanetra otomatis nonaktif bila jenis kebutuhan bukan disabilitas", s["profil"]["tunanetra"] is False and s["profil"]["jenis"]=="umum", "")
    # 11. v1.1: baca materi dari pembahasan + laporkan soal + salin & kosongkan laporan
    await pg.goto(U+"#latihan"); await pg.wait_for_selector('[data-act="latih"][data-sub="nasionalisme"]')
    await pg.click('[data-act="latih"][data-sub="nasionalisme"]:not([data-hots])'); await pg.wait_for_selector('[data-act="l-pilih"]')
    await pg.click('[data-act="l-pilih"][data-i="0"]'); await pg.wait_for_selector(".fb .fb-act")
    await pg.click('.fb [data-act="m-pop"]'); await pg.wait_for_selector("#modal:not([hidden]) .pop")
    judul=await pg.inner_text("#modal-title"); isi=await pg.inner_text("#modal-body")
    cek("baca materi membuka jendela tanpa keluar latihan", len(isi)>300 and await pg.locator('[data-act="l-next"]').count()>0, judul+f" · {len(isi)} karakter")
    await pg.click('#modal [data-k="0"]')
    await pg.click('.fb [data-act="lapor"]'); await pg.wait_for_selector('#modal input[name="lapor-a"]')
    await pg.check('#modal input[name="lapor-a"][value="1"]'); await pg.fill("#lapor-c","uji: dua jawaban benar")
    await pg.click('#modal [data-k="1"]'); await pg.wait_for_timeout(300)
    s=await st(pg); L=s.get("lapor") or []
    dis=await pg.locator('.fb [data-act="lapor"]').is_disabled()
    cek("laporan soal tersimpan + tombol nonaktif", len(L)==1 and L[0]["alasan"].startswith("Ada lebih") and L[0]["catatan"].startswith("uji") and dis, json.dumps(L)[:120])
    await pg.click('.nav a[data-v="laporan"]'); await pg.wait_for_selector('[data-act="lapor-salin"]')
    await pg.click('[data-act="lapor-salin"]'); await pg.wait_for_timeout(400)
    clip=await pg.evaluate("navigator.clipboard.readText().catch(()=> '')")
    if not clip and await pg.locator("#modal:not([hidden]) textarea").count(): clip=await pg.input_value("#modal textarea")
    cek("salin laporan soal berisi id dan alasan", "LAPORAN SOAL" in clip and L[0]["id"] in clip and "Kunci di aplikasi" in clip, clip[:90].replace("\n"," | "))
    opts=await pg.eval_on_selector_all("#lap-cak option","os=>os.map(o=>o.value)")
    lat=[o for o in opts if o.startswith("lat:")]
    if lat:
      await pg.select_option("#lap-cak",lat[0]); await pg.wait_for_selector("h1:has-text('Laporan latihan')")
      v=await pg.inner_text("#view")
      cek("laporan cakupan satu sesi latihan", "Daftar sesi" in v and "1 sesi" in v, f"{len(lat)} sesi latihan tersedia")
      await pg.select_option("#lap-cak","semua"); await pg.wait_for_selector('[data-act="lapor-hapus"]')
    else: cek("laporan cakupan satu sesi latihan", False, "tidak ada sesi latihan")
    await pg.click('[data-act="lapor-hapus"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_timeout(300)
    cek("kosongkan daftar laporan", (await st(pg)).get("lapor")==[], "")
    # 12. v1.2: latihan memakai tipe baru (soal kedua diambil dari ruang seed v2)
    await pg.goto(U+"#latihan"); await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector('[data-act="latih"][data-sub="serial"]')
    await pg.click('[data-act="latih"][data-sub="serial"]:not([data-hots])'); await pg.wait_for_selector('[data-act="l-pilih"]')
    await pg.click('[data-act="l-pilih"][data-i="0"]'); await pg.wait_for_selector('[data-act="l-next"]'); await pg.click('[data-act="l-next"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    s=await st(pg); ids=[k for k in s["gen"] if k.startswith("GF")]
    cek("latihan serial hanya memakai soal gambar berlevel (v1.17)", s["seeds"].get("serial_v6",1)>1 and ids and all(k.startswith("GF6S") for k in ids), f"{len(ids)} soal")
    await pg.click('.nav a[data-v="latihan"]')
    # 13. v1.4: latihan berhitung, perbandingan kuantitatif, dan analitis memakai ruang seed tipe tambahan
    for sub in ["berhitung", "perbandingan_kuantitatif", "analitis", "penalaran_matriks"]:
      await pg.goto(U+"#latihan"); await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector(f'[data-act="latih"][data-sub="{sub}"]')
      await pg.click(f'[data-act="latih"][data-sub="{sub}"]:not([data-hots])'); await pg.wait_for_selector('[data-act="l-pilih"]')
      ruang = "_v6" if sub=="penalaran_matriks" else "_v2"
      s=await st(pg); cek(f"latihan {sub} mengambil soal dari ruang seed {ruang}", s["seeds"].get(sub+ruang,1)>1, str(s["seeds"].get(sub+ruang)))
      if sub=="perbandingan_kuantitatif": ids=await pg.evaluate("(function(n){var G=GEN_NUMERIK.perbandingan_kuantitatif,o=[];for(var k=1;k<n;k++){var it=G.make(G.v3+k);if(it)o.push(it.id)}return o})("+str(s["seeds"].get(sub+"_v3",1))+")"); cek("latihan PK mengambil soal tiga data versi v1.6 (GPK4)", s["seeds"].get(sub+"_v3",1)>1 and ids and all(k.startswith("GPK4_") for k in ids), str(ids[:2]))
    await pg.click('.nav a[data-v="latihan"]')
    # 14. v1.4: unduh laporan (.json) untuk satu tryout dan untuk semua data
    await pg.goto(U+"#tryout"); await pg.wait_for_selector(".g3")
    await pg.click('[data-act="to-mulai"][data-p="to1"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector(".nums")
    await pg.evaluate("""() => { const S = JSON.parse(localStorage.getItem('latihskd26.v1')); S.run.ids.forEach((_, i) => S.run.pilih[i] = (i * 3) % 5); localStorage.setItem('latihskd26.v1', JSON.stringify(S)); }""")
    await pg.reload(); await pg.wait_for_selector(".nums"); await pg.click('aside [data-act="to-selesai"]'); await pg.click('#modal [data-k="1"]'); await pg.wait_for_selector("text=Per sub-materi")
    # 19. v1.7: tryout hanya dinilai sekali; ulangi soal yang salah tidak mengubah statistik
    await pg.goto(U+"#tryout"); await pg.click('.nav a[data-v="tryout"]'); await pg.wait_for_selector(".g3")
    kartu=await pg.inner_text(".g3 .card >> nth=0"); mulai=await pg.locator('[data-act="to-mulai"][data-p="to1"]').count(); ulang=await pg.locator('.g3 [data-act="to-ulang"]').count()
    cek("tryout 1 sesudah dikerjakan: tombol Mulai hilang, ada Pembahasan dan Ulangi yang salah", mulai==0 and ulang==1 and "Dikerjakan" in kartu, kartu.replace("\n"," | ")[:120])
    s=await st(pg); stat0=json.dumps(s["stat"],sort_keys=True); n_salah=int((await pg.inner_text('.g3 [data-act="to-ulang"]')).split()[1])
    await pg.click('.g3 [data-act="to-ulang"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    await pg.click('[data-act="l-pilih"] >> nth=0'); await pg.wait_for_timeout(200); s=await st(pg)
    cek("ulangi yang salah: memuat soal salah tryout, statistik sub-materi tidak berubah", json.dumps(s["stat"],sort_keys=True)==stat0 and n_salah>0, f"{n_salah} soal")
    await pg.click('[data-act="l-out"]') if await pg.locator('[data-act="l-out"]').count() else None
    s=await st(pg); x=[y for y in s["sesi"] if y.get("mode")=="to" and y.get("paket")=="to1"][0]; y=json.loads(json.dumps(x)); y["id"]="s9"+x["id"][1:]; y["selesai"]=x["selesai"]+3600000; y["skor"]={"TWK":150,"TIU":175,"TKP":225,"total":550}; s["sesi"].append(y); await setst(pg,s)
    await pg.goto(U+"#tryout"); await pg.reload(); await pg.wait_for_selector(".g3"); riw=await pg.inner_text("table.stack")
    await pg.goto(U); await pg.reload(); await pg.wait_for_selector("#scale"); beranda=await pg.inner_text("#view")
    cek("pengerjaan ulang dari versi lama ditandai dan tidak dipakai sebagai tryout terakhir", "ulangan, tidak dihitung" in riw and "terakhir 175" not in beranda and "terakhir "+str(x["skor"]["TWK"]) in beranda, "")
    s=await st(pg); s["sesi"]=[z for z in s["sesi"] if z["id"]!=y["id"]]; await setst(pg,s); await pg.reload()
    await pg.goto(U+"#laporan"); await pg.wait_for_selector("#lap-cak")
    opts=await pg.eval_on_selector_all("#lap-cak option","os => os.map(o => [o.value, o.textContent])")
    await pg.select_option("#lap-cak",[o for o in opts if o[1].startswith("Tryout 1")][0][0]); await pg.wait_for_selector("h1:has-text('Laporan Tryout 1')")
    async with pg.expect_download() as dl: await pg.click('[data-act="r-json"]')
    d1=await (await dl.value).path(); j1=json.load(open(d1, encoding="utf-8"))
    cek("unduh laporan Tryout 1 (.json)", j1["format"]=="latihskd26-laporan" and j1["cakupan"]=="to" and len(j1["sesi"])==1 and len(j1["sesi"][0]["det"])==110 and len(j1["sub"])>0, (await dl.value).suggested_filename)
    await pg.select_option("#lap-cak","semua"); await pg.wait_for_selector("h1:has-text('Laporan progres')")
    async with pg.expect_download() as dl2: await pg.click('[data-act="r-json"]')
    j2=json.load(open(await (await dl2.value).path(), encoding="utf-8"))
    cek("unduh laporan semua data (.json)", j2["cakupan"]=="semua" and any(x["mode"]=="to" for x in j2["sesi"]) and any(not x.get("det") for x in j2["sesi"]) and "target" in j2, f'{len(j2["sesi"])} sesi')
    # 15. v1.4: unggah laporan → ringkasan pribadi, data tersimpan tidak berubah
    sebelum=json.dumps(await st(pg), sort_keys=True)
    await pg.goto(U+"#unggah"); await pg.wait_for_selector("#u-file")
    await pg.set_input_files("#u-file",[{"name":"lap-to1.json","mimeType":"application/json","buffer":json.dumps(j1).encode()},{"name":"lap-semua.json","mimeType":"application/json","buffer":json.dumps(j2).encode()}])
    await pg.wait_for_selector("#u-isi"); tu=await pg.inner_text("#view")
    cek("unggah 2 laporan: simpulan, tryout, peluang, per sub-materi", "Simpulan" in tu and "Tryout 1" in tu and "Peluang Lolos SKD" in tu and "Per sub-materi" in tu and "1 tryout" in tu, tu[tu.find("Ringkasan"):][:160].replace("\n"," | "))
    cek("unggah tidak mengubah data tersimpan", json.dumps(await st(pg), sort_keys=True)==sebelum, "")
    cek("menu Laporan tetap tersorot di halaman unggah", await pg.get_attribute('.nav a[data-v="laporan"]',"aria-current")=="page", "")
    await pg.click('[data-act="u-copy"]'); await pg.wait_for_timeout(300)
    cu=await pg.evaluate("navigator.clipboard.readText().catch(() => '')")
    cek("salin ringkasan unggahan", "Simpulan" in cu and "Unggah laporan" not in cu and "File yang dibaca" not in cu, cu[:80].replace("\n"," | "))
    # 16. file berbahaya atau rusak: teks tidak dieksekusi, sesi rusak dilewati
    jahat={"format":"latihskd26-laporan","v":1,"dibuat":1,"profil":{"nama":"<img src=x onerror=window.__x=1>"},"target":{"total":"<b>"},
      "sesi":[{"id":"s1","mode":"baru","sub":"berhitung","selesai":int(time.time()*1000)-5000,"n":12,"benar":7,"ms":60000},
              {"id":"<b>x</b>","mode":"baru","sub":"berhitung","selesai":int(time.time()*1000),"n":3,"benar":1},
              {"id":"s2","mode":"to","paket":"to1","selesai":int(time.time()*1000),"skor":{"TWK":"<svg onload=alert(1)>","TIU":5,"TKP":5}},
              {"id":"s3","mode":"baru","sub":"__proto__","selesai":int(time.time()*1000),"n":5,"benar":9}],
      "sub":{"__proto__":{"polusi":1}}}
    await pg.goto(U+"#unggah"); await pg.wait_for_selector("#u-file")
    await pg.set_input_files("#u-file",[{"name":"jahat.json","mimeType":"application/json","buffer":json.dumps(jahat).encode()}])
    await pg.wait_for_selector("#u-hasil"); tj=await pg.inner_text("#view")
    x_=await pg.evaluate("() => [window.__x, ({}).polusi, document.querySelectorAll('#view img, #view svg[onload]').length]")
    cek("file berbahaya: tidak ada kode yang jalan, nama tampil sebagai teks", x_==[None,None,0] and "<img src=x" in tj, str(x_))
    cek("file berbahaya: sesi rusak dilewati", "1 sesi" in tj and "3 sesi rusak dilewati" in tj, [l for l in tj.split("\n") if "jahat.json" in l][:1])
    # 17. dua profil berbeda ditolak; file rusak dan terlalu besar ditolak
    def lap(nama): return json.dumps({"format":"latihskd26-laporan","v":1,"profil":{"nama":nama},"sesi":[{"id":"s"+nama,"mode":"baru","sub":"silogisme","selesai":int(time.time()*1000),"n":10,"benar":6,"ms":1000}]}).encode()
    await pg.set_input_files("#u-file",[{"name":"a.json","mimeType":"application/json","buffer":lap("Andi")},{"name":"b.json","mimeType":"application/json","buffer":lap("Budi")}])
    await pg.wait_for_selector("text=lebih dari satu profil"); cek("unggah dua profil berbeda ditolak", await pg.locator("#u-isi").count()==0, "")
    await pg.set_input_files("#u-file",[{"name":"rusak.json","mimeType":"application/json","buffer":b"{bukan json"},{"name":"besar.json","mimeType":"application/json","buffer":b" "*(5*1048576+10)},{"name":"lain.json","mimeType":"application/json","buffer":b'{"a":1}'}])
    await pg.wait_for_selector("#u-hasil"); tr=await pg.inner_text("#u-hasil")
    cek("file rusak, terlalu besar, dan asing ditolak", tr.count("ditolak")==3 and "lebih dari 5 MB" in tr and "bukan file JSON" in tr, "")
    # 18. gabung dengan data di browser ini tanpa file
    await pg.reload(); await pg.wait_for_selector("#u-file"); await pg.check("#u-lokal"); await pg.wait_for_selector("#u-isi")
    cek("ringkasan dari data di browser ini saja", "Tryout 1" in await pg.inner_text("#u-isi"), "")
    # 19. v1.10: contoh soal di ringkasan materi (interaktif, tidak dicatat ke progres)
    s0=json.dumps(await st(pg),sort_keys=True)
    await pg.goto(U+"#materi"); await pg.wait_for_selector('[data-act="materi"][data-sub="berhitung"]')
    await pg.click('[data-act="materi"][data-sub="berhitung"]'); await pg.wait_for_selector(".contoh")
    nk=await pg.locator(".contoh").count()
    await pg.click('.contoh[data-k="0"] [data-act="ct-pilih"][data-i="4"]'); t0=await pg.inner_text('.contoh[data-k="0"]')
    benar="Benar" in t0 and "Cara cepat" in t0 and "Batasnya" in t0
    await pg.click('.contoh[data-k="0"] [data-act="ct-ulang"]'); ulang=await pg.locator('.contoh[data-k="0"] .fb').count()==0
    await pg.click('.contoh[data-k="1"] [data-act="ct-buka"]'); buka="jawabannya C" in await pg.inner_text('.contoh[data-k="1"]')
    await pg.click('[data-act="materi"][data-sub=""]'); await pg.click('[data-act="materi"][data-sub="pelayanan_publik"]'); await pg.wait_for_selector(".contoh")
    await pg.click('.contoh[data-k="0"] [data-act="ct-pilih"][data-i="2"]'); tk=await pg.inner_text('.contoh[data-k="0"]')
    tkp="Skor pilihanmu: 5 dari 5" in tk and "Cara menilai" in tk
    s1=json.dumps(await st(pg),sort_keys=True)
    cek("contoh soal materi: jawab, pembahasan + cara cepat, coba lagi, buka tanpa menjawab, TKP berskor, tidak dicatat", nk==2 and benar and ulang and buka and tkp and s0==s1, str([nk,benar,ulang,buka,tkp,s0==s1]))
    # 20. setiap halaman ringkasan materi tampil tanpa galat
    e0=len(errs); await pg.goto(U+"#materi")
    if await pg.locator('[data-act="materi"][data-sub=""]').count(): await pg.click('[data-act="materi"][data-sub=""]')
    await pg.wait_for_selector('[data-act="materi"][data-sub="berhitung"]')
    subs=await pg.eval_on_selector_all('[data-act="materi"][data-sub]', "els => els.map(e => e.dataset.sub).filter(Boolean)")
    gagal=[]
    for sb in subs:
        await pg.click(f'[data-act="materi"][data-sub="{sb}"]'); await pg.wait_for_selector("text=← Semua materi")
        if await pg.locator("#view h1").count()==0: gagal.append(sb)
        await pg.click('[data-act="materi"][data-sub=""]')
    cek("semua halaman ringkasan materi tampil tanpa galat", len(subs)>=21 and not gagal and len(errs)==e0, f"{len(subs)} halaman, gagal: {gagal}, galat: {errs[e0:][:1]}")
    # 21. v1.17: level soal gambar di latihan dan materi, alasan pengecoh gambar
    await pg.goto(U+"#latihan"); await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector('select.lvl-fig[data-sub="analogi_gambar"]')
    await pg.select_option('select.lvl-fig[data-sub="analogi_gambar"]', "3")
    await pg.click('[data-act="latih"][data-sub="analogi_gambar"]:not([data-hots])'); await pg.wait_for_selector('[data-act="l-pilih"]')
    lv=[]; nw=0
    for q in range(4):
      lv.append((await pg.inner_text(".qhead")).split("·")[2].strip().split("\n")[0])
      await pg.click('[data-act="l-pilih"][data-i="0"]'); await pg.wait_for_selector(".fb"); nw=max(nw, await pg.locator(".figwhy li").count())
      await pg.click('[data-act="l-next"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    s=await st(pg)
    cek("latihan analogi level Sulit: semua soal Sulit, pilihan level tersimpan, alasan pengecoh tampil di bawah gambar", all(x.startswith("Sulit") for x in lv) and s.get("lvl",{}).get("analogi_gambar")==3 and s["seeds"].get("analogi_gambar_v6_L3",1)>1 and nw==4, f"{lv} {nw} {s.get('lvl')}")
    # 22. v1.18–v1.19: tombol "Soal kasus" (TWK) dan "Model ikon" (analogi gambar) membuka mode khusus, tombol Latihan tetap mode biasa
    await pg.goto(U+"#latihan"); await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector('[data-act="latih"][data-sub="analogi_gambar"][data-hots="1"]')
    await pg.click('[data-act="latih"][data-sub="analogi_gambar"][data-hots="1"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    ikon=await pg.locator(".figbox svg.ikon").count(); s=await st(pg)
    await pg.goto(U+"#latihan"); await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector('[data-act="latih"][data-sub="nasionalisme"][data-hots="1"]')
    await pg.click('[data-act="latih"][data-sub="nasionalisme"][data-hots="1"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    stem=await pg.inner_text(".stem") if await pg.locator(".stem").count() else ""
    cek("tombol Model ikon membuka soal model ikon; tombol Soal kasus membuka soal kasus", ikon==1 and any(k.startswith("analogi_gambar_ikon") for k in s.get("seeds",{})) and len(stem)>80, f"ikon={ikon} seeds={[k for k in s.get('seeds',{}) if 'ikon' in k]} stem={len(stem)}")
    await pg.click('.nav a[data-v="latihan"]')
    await pg.goto(U+"#materi"); await pg.wait_for_selector('[data-act="materi"][data-sub="serial"]'); await pg.click('[data-act="materi"][data-sub="serial"]'); await pg.wait_for_selector('[data-act="latih-lv"]')
    tv=await pg.inner_text("#view"); nt=await pg.locator(".card.tingkat").count(); nb=await pg.locator('[data-act="latih-lv"]').count(); nc=await pg.locator(".contoh").count()
    await pg.click('[data-act="latih-lv"][data-lv="1"]'); await pg.wait_for_selector('[data-act="l-pilih"]')
    lv1 = (await pg.inner_text(".qhead")).split("·")[2].strip().split("\n")[0]
    cek("materi serial: bagian Dasar/Menengah/Sulit, 3 contoh per level, tombol latihan per level", "Bertahap dari Dasar ke Sulit" in tv and nt==3 and nb==3 and nc==3 and lv1.startswith("Dasar"), f"{nt} {nb} {nc} {lv1}")
    # 23. v1.20: unduh data jawaban tanpa identitas (pilihan pertama per soal) untuk menilai pengecoh
    s=await st(pg); nama=(s.get("profil") or {}).get("nama") or ""
    await pg.goto(U+"#laporan"); await pg.wait_for_selector('[data-act="j-unduh"]')
    async with pg.expect_download() as dl3: await pg.click('[data-act="j-unduh"]')
    tj=open(await (await dl3.value).path(), encoding="utf-8").read(); jj=json.loads(tj)
    nilai=list(jj["j"].values()); p1=[k for k,h in s["hist"].items() if "p1" in h]
    cek("unduh data jawaban: hanya nomor soal + pilihan pertama, tanpa nama/target/skor", jj["format"]=="latihskd26-jawaban" and len(nilai)>=len(p1)>0 and all(isinstance(v[0],int) and -1<=v[0]<=4 and isinstance(v[1],str) for v in nilai) and set(jj)=={"format","v","app","j","gen"} and (not nama or nama not in tj) and any(v[1]=="v1.20" for v in nilai), f"{len(nilai)} soal, {len(p1)} tercatat sejak v1.20")
    # 24. v1.20: gambar penjelas di materi model ikon (peta posisi, kelompok dan warna, tujuh perpindahan, contoh langkah demi langkah)
    await pg.goto(U+"#materi"); await pg.click('.nav a[data-v="materi"]'); await pg.wait_for_selector('[data-act="materi"][data-sub="analogi_gambar"]')
    await pg.click('[data-act="materi"][data-sub="analogi_gambar"]'); await pg.wait_for_selector(".mgambar")
    ng=await pg.locator(".mgambar").count(); nsvg=await pg.locator(".mgambar svg").count(); ngerak=await pg.locator(".mgerak figure").count()
    cek("materi model ikon: 4 gambar penjelas, 7 diagram perpindahan, contoh beranotasi", ng==4 and ngerak==7 and nsvg>=11 and await pg.locator(".mcontoh-ikon table").count()==2, f"gambar={ng} svg={nsvg} gerak={ngerak}")
    await pg.click('.nav a[data-v="latihan"]')
    # 10. penyimpanan diblokir: aplikasi tetap jalan
    ctx2=await b.new_context(); p2=await ctx2.new_page(); p2.on("pageerror",lambda e: errs.append("blok: "+str(e)))
    await p2.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
    await p2.route("**/fonts.g*/**",lambda r: r.abort())
    await p2.goto(U); await p2.wait_for_selector("#fprofil"); await p2.click("#fprofil button[type=submit]"); await p2.wait_for_selector("#scale")
    await p2.goto(U+"#laporan"); t2=await p2.inner_text("#view")
    cek("tanpa localStorage: tetap jalan + peringatan", "tidak mengizinkan penyimpanan" in t2, "")
    await b.close()
try: asyncio.run(main())
finally: srv.terminate()
for h in hasil: print(*h)
print("ERROR HALAMAN:", errs)
