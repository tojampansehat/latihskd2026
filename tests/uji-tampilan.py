import asyncio, subprocess, time, sys, json
from playwright.async_api import async_playwright
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),".."); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"tangkapan"); os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
errs=[]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--no-sandbox"])
    ctx=await b.new_context(viewport={"width":1280,"height":900})
    pg=await ctx.new_page()
    pg.on("console",lambda m: errs.append(("console",m.type,m.text)) if m.type in("error","warning") else None)
    pg.on("pageerror",lambda e: errs.append(("pageerror",str(e))))
    await pg.route("**/fonts.googleapis.com/**",lambda r: r.abort()); await pg.route("**/fonts.gstatic.com/**",lambda r: r.abort())
    await pg.goto("http://127.0.0.1:8765/index.html")
    await pg.wait_for_selector("#fprofil")
    await pg.screenshot(path=f"{OUT}/01-onboarding.png",full_page=True)
    await pg.fill("#p-nama","Raka"); await pg.fill("#p-custom","445")
    await pg.click("#fprofil button[type=submit]")
    await pg.wait_for_selector("#scale text")
    t=await pg.inner_text("h1"); print("beranda h1:",t)
    await pg.screenshot(path=f"{OUT}/02-beranda.png",full_page=True)
    # latihan induktif
    await pg.goto("http://127.0.0.1:8765/index.html#latihan"); await pg.wait_for_selector(".subs")
    await pg.click('[data-act="latih"][data-sub="penalaran_induktif"]:not([data-hots])')
    for i in range(10):
      await pg.wait_for_selector('[data-act="l-pilih"]')
      await pg.click(f'[data-act="l-pilih"][data-i="{i%5}"]')
      await pg.wait_for_selector(".fb")
      if i==1: await pg.screenshot(path=f"{OUT}/03-latihan-fb.png",full_page=True)
      await pg.click('[data-act="l-next"]')
    await pg.wait_for_selector("text=Sesi selesai")
    await pg.screenshot(path=f"{OUT}/04-latihan-selesai.png",full_page=True)
    st=await pg.evaluate("JSON.parse(localStorage.getItem('latihskd26.v1'))")
    print("review queue:",len(st["review"]),"stat:",st["stat"].get("penalaran_induktif",{}).get("n"))
    # ulangi yang salah
    if await pg.locator('[data-act="l-ulang"]').count():
      await pg.click('[data-act="l-ulang"]'); await pg.wait_for_selector('[data-act="l-pilih"]'); print("ulang ok")
      await pg.click('[data-act="l-stop"]')
    # deret latihan via keyboard
    await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector(".subs")
    await pg.click('[data-act="latih"][data-sub="deret_angka"]:not([data-hots])')
    await pg.wait_for_selector(".deret, .tabel-angka")
    await pg.keyboard.press("b"); await pg.wait_for_selector(".fb"); await pg.keyboard.press("Enter")
    await pg.wait_for_selector(".deret, .tabel-angka"); print("deret soal2 qhead:", await pg.inner_text(".qhead"))
    await pg.screenshot(path=f"{OUT}/05-deret.png",full_page=True)
    # numerik
    for sub in ["berhitung","perbandingan_kuantitatif","soal_cerita"]:
      await pg.click('.nav a[data-v="latihan"]'); await pg.wait_for_selector(".subs")
      await pg.click(f'[data-act="latih"][data-sub="{sub}"]:not([data-hots])')
      for i in range(3):
        await pg.wait_for_selector('[data-act="l-pilih"]'); await pg.click('[data-act="l-pilih"][data-i="2"]'); await pg.wait_for_selector(".fb")
        if i==0: await pg.screenshot(path=f"{OUT}/15-{sub}.png",full_page=True)
        await pg.click('[data-act="l-next"]')
      await pg.click('[data-act="l-stop"]')
    print("numerik latihan ok")
    await pg.goto("http://127.0.0.1:8765/index.html#kilat"); await pg.click('[data-act="k-mulai"][data-m="hitung"]'); await pg.wait_for_selector('[data-act="k-pilih"]')
    await pg.screenshot(path=f"{OUT}/16-kilat-hitung.png",full_page=True); await pg.click('.nav a[data-v="beranda"]')
    # tryout demo
    await pg.goto("http://127.0.0.1:8765/index.html#tryout"); await pg.wait_for_selector(".g3")
    await pg.screenshot(path=f"{OUT}/06-tryout-list.png",full_page=True); print("TO1:", (await pg.inner_text(".g3 .card"))[:120].replace("\n"," | "))
    await pg.click('[data-act="to-mulai"][data-p="demo"]'); await pg.click('#modal [data-k="1"]')
    await pg.wait_for_selector(".nums")
    for i in range(10):
      await pg.click(f'[data-act="to-pilih"][data-i="{(i*3)%5}"]')
      if i<9: await pg.click('[data-act="to-simpan"]')
    await pg.screenshot(path=f"{OUT}/07-tryout-run.png",full_page=True)
    print("runbar:", await pg.inner_text("#runbar"))
    # reload mid-run keeps state
    await pg.reload(); await pg.wait_for_selector(".nums"); print("after reload cur:", await pg.inner_text(".qhead"))
    await pg.click('[data-act="to-simpan"]'); await pg.click('aside [data-act="to-selesai"]'); await pg.click('#modal [data-k="1"]')
    await pg.wait_for_selector("text=Pembahasan"); print("hasil h1:", await pg.inner_text("h1"))
    await pg.click('[data-act="h-filter"][data-f="semua"]')
    await pg.screenshot(path=f"{OUT}/08-hasil.png",full_page=True)
    # kilat
    await pg.goto("http://127.0.0.1:8765/index.html#kilat"); await pg.click('.nav a[data-v="kilat"]'); await pg.click('[data-act="k-mulai"][data-m="deret"]')
    for i in range(10):
      await pg.wait_for_selector('[data-act="k-pilih"]',timeout=5000); await pg.click('[data-act="k-pilih"][data-i="0"]'); await pg.wait_for_timeout(1600)
    await pg.wait_for_selector("text=Pembahasan"); print("kilat:", await pg.inner_text("h1"))
    # materi, laporan, ketentuan
    for h in ["materi","laporan","ketentuan"]:
      await pg.goto(f"http://127.0.0.1:8765/index.html#{h}"); await pg.wait_for_timeout(300); await pg.screenshot(path=f"{OUT}/09-{h}.png",full_page=True)
    await pg.goto("http://127.0.0.1:8765/index.html#materi"); await pg.click('[data-act="materi"][data-sub="deret_angka"]'); await pg.screenshot(path=f"{OUT}/10-materi-deret.png",full_page=True)
    await pg.goto("http://127.0.0.1:8765/index.html#beranda"); await pg.wait_for_selector("#scale text"); await pg.screenshot(path=f"{OUT}/11-beranda-after.png",full_page=True)
    # mobile + dark
    m=await b.new_context(viewport={"width":375,"height":800},color_scheme="dark"); mp=await m.new_page()
    mp.on("pageerror",lambda e: errs.append(("pageerror-m",str(e))))
    await mp.route("**/fonts.g*/**",lambda r: r.abort())
    await mp.goto("http://127.0.0.1:8765/index.html"); await mp.evaluate("s=>localStorage.setItem('latihskd26.v1',s)", json.dumps(await pg.evaluate("JSON.parse(localStorage.getItem('latihskd26.v1'))")))
    await mp.reload(); await mp.wait_for_selector("#scale text")
    await mp.screenshot(path=f"{OUT}/12-m-beranda-dark.png",full_page=True)
    sw=await mp.evaluate("document.documentElement.scrollWidth"); print("mobile scrollWidth",sw)
    await mp.goto("http://127.0.0.1:8765/index.html#laporan"); await mp.wait_for_timeout(300); await mp.screenshot(path=f"{OUT}/13-m-laporan.png",full_page=True)
    print("mobile laporan scrollWidth", await mp.evaluate("document.documentElement.scrollWidth"))
    await mp.goto("http://127.0.0.1:8765/index.html#unggah"); await mp.wait_for_selector("#u-lokal"); await mp.check("#u-lokal"); await mp.wait_for_timeout(300); await mp.screenshot(path=f"{OUT}/13b-m-unggah-dark.png",full_page=True)
    print("mobile unggah scrollWidth", await mp.evaluate("document.documentElement.scrollWidth"))
    await mp.goto("http://127.0.0.1:8765/index.html#latihan"); await mp.click('[data-act="latih"][data-sub="penalaran_induktif"]:not([data-hots])'); await mp.wait_for_selector('[data-act="l-pilih"]'); await mp.click('[data-act="l-pilih"][data-i="0"]'); await mp.screenshot(path=f"{OUT}/14-m-soal.png",full_page=True)
    print("mobile soal scrollWidth", await mp.evaluate("document.documentElement.scrollWidth"))
    await b.close()
try: asyncio.run(main())
finally: srv.terminate()
print("ERRORS:",errs)
