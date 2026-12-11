// Setiap contoh di ringkasan materi numerik dihitung ulang di sini.
const A=(c,m)=>{ if(!c){console.log('GAGAL:',m); process.exitCode=1;} else console.log('ok  ',m); };
A(27+3*4-16/8===37,'27 + 3×4 − 16÷8 = 37');
A(240/20*7===84 && 0.35*240===84,'35% × 240 = 84');
A(48*52===2496 && 50*50-4===2496,'48 × 52 = 2.496');
A(65*65===4225 && 6*7===42,'65² = 4.225');
A(37*99+37===3700,'37 × 99 + 37 = 3.700');
A(42*42===1764 && 45*45===2025 && 40*40===1600,'√1.764 = 42; 45² = 2.025');
A(27+3*4===39 && (27+3)*4===120,'jebakan urutan operasi');
A(Math.abs(1/2+1/3-5/6)<1e-12,'1/2 + 1/3 = 5/6');
A([1/8,3/8,5/8,7/8,1/5,1/20,1/25].join()===[0.125,0.375,0.625,0.875,0.2,0.05,0.04].join(),'tabel pecahan-desimal');
A([11,12,13,14,15,16,17,18,19,20].map(x=>x*x).join()==='121,144,169,196,225,256,289,324,361,400','kuadrat 11–20');
A(3/8*64===24 && 0.15*160===24,'P = 3/8 × 64 = 24, Q = 15% × 160 = 24');
A(1.5*1.5<3 && 9>6,'a² vs 2a: a=1,5 dan a=3');
A(3/8===0.375 && 0.36<0.37 && 0.37<0.375,'urutan Q < R < P');
A(Math.abs(1.1*0.9-0.99)<1e-12,'naik 10% turun 10% = 0,99');
A(200000*0.8*0.9===144000 && 200000*0.7===140000,'diskon 20% lalu 10%');
A(5000/20000*100===25,'untung 25%');
A(6*12/(6+12)===4,'kerja bersama 4 jam');
A(12*15===180 && 12*10===120 && 120/15===8,'pekerja: 8 hari');
A(130/(80+50)===1,'berpapasan 1 jam');
A(19*68-18*70===32 && 19*68===1292 && 18*70===1260,'rata-rata: 32');
A(150000/1.25===120000,'harga awal 120.000');
// v1.4: tipe tambahan
const gcd2=(a,b)=>b?gcd2(b,a%b):a, lcm2=(a,b)=>a/gcd2(a,b)*b;
A(2*3+4===10 && 2*10+2===22 && 2*4+3===11,'operasi buatan: (3 ⊕ 4) ⊕ 2 = 22; 4 ⊕ 3 = 11');
A(lcm2(lcm2(12,18),30)===180 && gcd2(gcd2(12,18),30)===6 && 4*9*5===180,'KPK 180, FPB 6 dari 12, 18, 30');
A(31*26===806 && 25*32===800 && 1/32<1/26,'31/32 > 25/26');
A(2*(12+8)===40 && 40/4===10 && 12*8===96 && 10*10===100,'keliling sama: 96 cm² < 100 cm²');
A(10*8/2===40 && 2*(12+8)===40,'jebakan ½ segitiga dan keliling ×2');
// v1.5: tiga data
A(72*25/100===18 && 24*3/4===18 && Math.abs(0.6*30-18)<1e-9,'tiga data: P = Q = R = 18');
A(2*2===2*2 && 2*2<3*2+4 && 3*3>2*3 && 3*3<3*3+4,'tiga data dengan x: x=2 P=Q<R, x=3 Q<P<R');
// v1.11: contoh deret dalam tabel di ringkasan materi
A(2*3+2===8 && 5*7+2===37 && 7*4+2===30 && 2+3+3===8 && 5+7+3!==37 && 2**3===8 && 5**7!==37,'tabel: 2 × 3 + 2 = 8, 5 × 7 + 2 = 37, x = 30');
global.window=globalThis; require('../js/gen-deret.js');
{ const J=GEN_DERET.tabelCocok([[2,3,8],[5,7,37],[7,4,'x']]); A(Object.keys(J).join()==='30','tabel materi: semua rumus sederhana memberi x = 30'); }
A(7*7+7===56 && (7+7)*4===56 && 7+49===56 && 8*7===56 && 49+7===56 && 49+2===51 && 7*2+7!==51 && 9*4!==51 && 7+4!==51 && 8*2!==51 && 121+13===134,'contoh tabel: lima rumus di baris 1, satu di baris 2, x = 134');
// v1.13: kombinatorika dan peluang di ringkasan materi dan contoh soal
const C=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-k+i)/i;return Math.round(x);};
A(C(40,2)===780 && 40*39===1560 && 40*39===2*C(40,2),'kombinasi 780, permutasi 1.560');
A(C(19,2)===171 && 19*18/2===171,'Ani pasti ikut: C(19, 2) = 171');
A(C(8,2)===28 && C(10,2)===45 && Math.abs(8/10*7/9-28/45)<1e-12,'peluang dua merah 28/45');
A(C(6,2)*C(4,1)===60 && C(6,2)+4===19 && 6*4===24 && 6*C(4,2)===36 && C(10,3)===120,'contoh tim 2 pria 1 wanita = 60; pengecoh 19, 24, 36, 120');
// teka-teki jujur–bohong (langkah materi analitis dan contoh soal): uji semua kemungkinan pelaku
function jb(n, S, cond) { const ok=[]; for(let c=0;c<n;c++){ const v=S.map((f,i)=>f[0]==='saya'?c!==i:f[0]==='bukan'?c!==f[1]:f[0]==='tuduh'?c===f[1]:f[0]==='atau'?(c===f[1]||c===f[2]):null); S.forEach((f,i)=>{ if(f[0]==='bohong') v[i]=!v[f[1]]; }); const b=v.filter(Boolean).length; if(cond==='J'?b===1:b===n-1) ok.push(c);} return ok; }
A(jb(4,[['saya'],['tuduh',2],['bohong',1],['bukan',0]],'J').join()==='0','langkah materi: hanya Rani (0) yang memenuhi');
A(jb(5,[['saya'],['tuduh',2],['bohong',1],['bukan',4],['atau',0,1]],'B').join()==='1','contoh soal: hanya Bayu (1) yang memenuhi');
// v1.14: soal cerita dua langkah dan rata-rata kelompok di ringkasan materi
A(2500000*80*110/10000===2200000 && 2500000*90/100===2250000,'diskon 20% lalu biaya 10%: Rp2.200.000; jebakan Rp2.250.000');
A(90/45+90/36===4.5 && 180/4.5===40 && (45+36)/2===40.5,'kecepatan rata-rata pergi-pulang 40 km/jam, bukan 40,5');
A((50*70-20*76)/30===66 && 70-(76-70)===64,'rata-rata kelompok 66, jebakan 64');
