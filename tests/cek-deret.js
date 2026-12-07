require(require('path').join(__dirname,'..','js','gen-deret.js'));
const G=globalThis.GEN_DERET;
let ok=0,nul=0,fam={},ids=new Set(),dups=0,errs=[];
for(let s=1;s<=30000;s++){
  const it=G.make(s);
  if(!it){nul++;continue}
  ok++; fam[it.pola]=(fam[it.pola]||0)+1;
  if(ids.has(it.id))dups++; ids.add(it.id);
  if(it.opsi.length!==5) errs.push(['opsi',s]);
  if(new Set(it.opsi).size!==5) errs.push(['dupopsi',s,it.opsi]);
  if(it.kunci<0||it.kunci>4) errs.push(['kunci',s]);
  const ans=String(it.jawab);
  if(it.opsi[it.kunci]!==ans) errs.push(['ans',s]);
  if(!it.bahas.includes('= '+ans+'.')) errs.push(['bahas',s,it.bahas]);
}
console.log({ok,nul,unique:ids.size,dups,fam,errs:errs.length});
console.log(errs.slice(0,5));
// key position balance
let kc=[0,0,0,0,0]; for(let s=1;s<=3000;s++){const it=G.make(s); if(it) kc[it.kunci]++;} console.log('kunci',kc);
for(const s of [1,2,3,5,8,13,21,34]){const it=G.make(s); if(it) console.log(it.pola,'|',it.deret,'|',it.opsi.join(' / '),'| kunci',it.opsi[it.kunci],'|',it.bahas);}
