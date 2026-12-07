import json, subprocess, itertools, sys, os
GEN=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','js','gen-deret.js').replace('\\','/')
items=json.loads(subprocess.check_output(['node','-e',"""
require('"""+GEN+"""');const G=globalThis.GEN_DERET;const m=new Map();
const num=x=>{x=x.trim();return /^[A-Z]$/.test(x)?x.charCodeAt(0)-64:+x};
for(const s of [...Array(30000).keys()].map(i=>i+1).concat([...Array(30000).keys()].map(i=>1e9+i+1))){const it=G.make(s); if(it&&!m.has(it.id)) m.set(it.id,{t:it.deret.split(',').map(x=>x.trim()).filter(x=>x!=='…').map(num),ans:it.jawab,pola:it.pola,dua:!!it.dua,huruf:!!it.huruf,opsi:it.opsi.map(o=>it.dua?o.split(',').map(num):num(o))});}
console.log(JSON.stringify([...m.values()]));"""]))
def preds(t):
    P=set(); n=len(t)
    # polynomial via finite differences up to degree 3
    rows=[t]
    for deg in range(1,4):
        prev=rows[-1]; d=[prev[i+1]-prev[i] for i in range(len(prev)-1)]; rows.append(d)
        if len(d)>=2 and len(set(d))==1:
            # extrapolate
            nxt=d[-1]
            for r in reversed(rows[:-1]): nxt=r[-1]+nxt
            P.add(nxt); break
    # order-1 recurrence
    for a in range(-4,5):
        for c in range(-40,41):
            if all(t[i]==a*t[i-1]+c for i in range(1,n)): P.add(a*t[-1]+c)
    # order-2 recurrence
    for a in range(-3,4):
        for b in range(-3,4):
            if b==0: continue
            for c in range(-12,13):
                if all(t[i]==a*t[i-1]+b*t[i-2]+c for i in range(2,n)): P.add(a*t[-1]+b*t[-2]+c)
    # interleaved arithmetic / geometric
    ev=t[0::2]; od=t[1::2]
    def ar(s): return len(s)>=3 and len(set(s[i+1]-s[i] for i in range(len(s)-1)))==1
    def ge(s): return len(s)>=3 and all(x!=0 for x in s) and len(set(round(s[i+1]/s[i],9) for i in range(len(s)-1)))==1
    nxt_is_even = (n%2==0)
    tgt = ev if nxt_is_even else od
    oth = od if nxt_is_even else ev
    if ar(tgt) and (ar(oth) or ge(oth)): P.add(tgt[-1]+tgt[-1]-tgt[-2])
    if ge(tgt) and (ar(oth) or ge(oth)): P.add(round(tgt[-1]*tgt[-1]/tgt[-2],9))
    # diffs periodic 2 or 3
    d=[t[i+1]-t[i] for i in range(n-1)]
    for per in (2,3):
        if len(d)>=per+2 and all(d[i]==d[i-per] for i in range(per,len(d))) and len(set(d))>1: P.add(t[-1]+d[len(d)-per])
    # diffs geometric
    if all(x!=0 for x in d) and len(d)>=3:
        rs=set(round(d[i+1]/d[i],9) for i in range(len(d)-1))
        if len(rs)==1: P.add(round(t[-1]+d[-1]*rs.pop(),9))
    # alternating +p, *q
    for addfirst in (True,False):
        p=q=None; ok=True
        for s in range(1,n):
            add=((s%2==1)==addfirst)
            if add:
                v=t[s]-t[s-1]
                if p is None: p=v
                elif v!=p: ok=False
            else:
                if t[s-1]==0: ok=False; break
                v=t[s]/t[s-1]
                if q is None: q=v
                elif abs(v-q)>1e-9: ok=False
        if ok and p not in (None,0) and q not in (None,1):
            P.add(t[-1]+p if ((n%2==1)==addfirst) else round(t[-1]*q,9))
    # bilangan prima berurutan, boleh ditambah konstanta
    PR=[q for q in range(2,200) if all(q%d for d in range(2,int(q**0.5)+1))]
    for c in range(0,10):
        u=[x-c for x in t]
        if u[0] in PR:
            k=PR.index(u[0])
            if PR[k:k+n]==u: P.add(PR[k+n]+c)
    return P
bad=[];conflict_in_opts=0
for it in items:
    if it['dua']:                       # dua suku: suku pertama harus tunggal, lalu suku kedua juga tunggal
        a,b=it['ans']; P=preds(it['t'])
        if P!={a}: bad.append(('dua-1',it,sorted(P))); continue
        P2=preds(it['t']+[a])
        if P2!={b}: bad.append(('dua-2',it,sorted(P2)))
        if sum(1 for o in it['opsi'] if o==[a,b])!=1: bad.append(('opsi',it))
        continue
    P=preds(it['t'])
    if it['huruf'] and not all(1<=x<=26 for x in it['t']+[it['ans']]): bad.append(('huruf-luar',it))
    if it['ans'] not in P: bad.append(('notfound',it))
    others=[p for p in P if abs(p-it['ans'])>1e-9]
    if others: bad.append(('ambiguous',it,sorted(others)))
    if it['opsi'].count(it['ans'])!=1: bad.append(('opsi',it))
from collections import Counter
print('per jenis:', dict(Counter(('huruf' if it['huruf'] else 'dua' if it['dua'] else 'angka') for it in items)))
print('items',len(items),'problems',len(bad))
for b in bad[:10]: print(b)
