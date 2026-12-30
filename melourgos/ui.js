'use strict';{
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg',svg=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c.filter(x=>x!=null));return e};
const clone=o=>JSON.parse(JSON.stringify(o)),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* ---------- palette ---------- */
const Q=s=>s.split(' ');
const TABS=[
['Φωνητικά','q',[[null,[['ison','ίσον'],['oligon','ολίγον'],['petasti','πεταστή'],['kentimata','κεντήμ.'],['apostrofos','απόστρ.'],['yporroi','υπορροή'],['elafron','ελαφρόν'],['chamili','χαμηλή'],['oligonKentimataAbove','1+1'],['oligonKentimataBelow','1+1'],['oligonKentimaBelow','+2'],['oligonKentimaMiddle','+2'],['oligonKentimaAbove','+3'],['oligonYpsiliRight','+4'],['oligonYpsiliLeft','+5'],['elafronApostrofos','−3'],['runningElafron','−1−1'],['oligonIsonKentimata','0+1'],['oligonApostrofosKentimata','−1+1'],['oligonElafronKentimata','−2+1']]]]],
['Σύνθετα','q',[['Με πεταστή',Q('petastiIson petastiOligon petastiKentima petastiYpsiliRight petastiYpsiliLeft petastiApostrofos petastiElafron petastiYporroi petastiRunningElafron petastiElafronApostrofos petastiChamili petastiKentimaYpsiliRight petastiKentimaYpsiliMiddle petastiDoubleYpsili petastiKentimataDoubleYpsili petastiKentimaDoubleYpsiliLeft')],['Ανάβαση',Q('oligonIson oligonKentimaYpsiliRight oligonKentimaYpsiliMiddle oligonDoubleYpsili oligonKentimataDoubleYpsili oligonKentimaDoubleYpsiliLeft oligonKentimaMiddleKentimata oligonYpsiliRightKentimata oligonYpsiliLeftKentimata oligonYpsiliLeftKentimataKentima')],['Κατάβαση',Q('oligonApostrofos oligonElafron oligonYporroi oligonRunningElafron oligonElafronApostrofos oligonChamili chamiliApostrofos chamiliElafron chamiliElafronApostrofos doubleChamili doubleChamiliApostrofos doubleChamiliElafron isonApostrofos')],['Με κεντήματα',Q('oligonYporroiKentimata oligonRunningElafronKentimata oligonElafronApostrofosKentimata oligonChamiliKentimata mix5 mix6 mix7 mix8 mix9 mix10')]]],
['Χρόνος','a',[[null,[['klasmaAbove','κλάσμα','t'],['apli','απλή','d'],['dipli','διπλή','d'],['tripli','τριπλή','d'],['tetrapli','τετραπλή','d'],['gorgonAbove','γοργόν','o'],['digorgon','δίγοργον','o'],['trigorgon','τρίγοργον','o'],['gorgonDottedLeft','παρεστ.','o'],['gorgonDottedRight','παρεστ.','o'],['digorgonDotted','παρεστ.','o'],['argon','αργόν','o'],['imidiargon','δίαργον','o'],['diargon','τρίαργον','o'],['tri','τρίηχο 3','n3'],['koronis','κορωνίς','s'],['yfenAbove','υφέν','y'],['stavros','σταυρός','s'],['leimma1','παύση','rest'],['breath','αναπνοή','rest']]]]],
['Έκφραση','a',[[null,[['vareia','βαρεία','v'],['psifiston','ψηφιστόν','x'],['antikenoma','αντικένωμα','x'],['omalon','ομαλόν','x'],['heteron','έτερον','x'],['endofonon','ενδόφωνον','x']]]]],
['Μαρτυρίες','m',[]],
['Φθορές','a',[['Διατονικές',Object.keys(FTH).map((k,i)=>[k,['Νη','Πα','Βου','Γα','Δι','Κε','Ζω','Νη΄'][i],'f'])],['Χρωματικές και εναρμόνια',[['fthoraSoftChromaticDi','μαλ. Δι','f'],['fthoraSoftChromaticKe','μαλ. Γα','f'],['fthoraHardChromaticPa','σκλ. Πα','f'],['fthoraHardChromaticDi','σκλ. Δι','f'],['fthoraEnharmonic','εναρμ.','f']]],['Χρόες',[['chroaZygos','ζυγός','f'],['chroaKliton','κλιτόν','f'],['chroaSpathi','σπάθη','f']]],['Διέσεις και υφέσεις',[2,4,6,8].map(n=>['diesis'+n,'δίεση '+n,'a']).concat([['diesisGenikiAbove','γενική','a']],[2,4,6,8].map(n=>['yfesis'+n,'ύφεση '+n,'a']),[['yfesisGenikiAbove','γενική','a']])]]],
['Ίσο','i',[]],
['Διαστολές','a',[[null,[['barlineSingle','απλή','bar'],['barlineDouble','διπλή','bar'],['br','νέα γραμμή','br']]],['Αλλαγή χρονικής αγωγής',Object.entries(TEMPI).map(([k,v])=>[k,v.split(' ')[0].toLowerCase(),'tp'])]]]];
const ATTR={t:'κλάσμα',d:'απλές',o:'γοργό',x:'έκφραση',f:'φθορά',a:'αλλοίωση',s:'σημείο',v:'βαρεία',y:'υφέν',n3:'τρίηχο'},LABEL={};for(const T of TABS)for(const[,L]of T[2])for(const q of L)if(Array.isArray(q)&&q[2])LABEL[q[0]]=q[1];LABEL.klasmaAbove='κλάσμα';
const sum=a=>a.map((v,i)=>(v<0?'−'+-v:(i?'+':v?'+':'')+v)).join('');
/* ---------- state ---------- */
const SAMPLE=()=>({id:uid(),title:'Κύριε ἐλέησον',sub:'Δοκιμαστική μελωδία',mode:'p4',tempo:'t3',set:{sg:'typo'},items:[
{k:'n',g:'petasti',ly:'Κύ'},{k:'n',g:'apostrofos',ly:'ρι'},{k:'n',g:'oligon',t:1,ly:'ε'},{k:'n',g:'oligon',ly:'ἐ'},{k:'n',g:'ison',x:'psifiston',ly:'λέ'},{k:'n',g:'apostrofos',ly:'η'},{k:'n',g:'apostrofos',t:1,ly:'σον,'},{k:'m'},
{k:'n',g:'oligonYpsiliRight',x:'psifiston',ly:'Κύ'},{k:'n',g:'apostrofos',ly:'ρι'},{k:'n',g:'apostrofos',t:1,ly:'ε'},{k:'n',g:'oligon',ly:'ἐ'},{k:'n',g:'oligonKentimataAbove',o:'gorgonAbove',ly:'λέ'},{k:'n',g:'apostrofos',ly:'η'},{k:'n',g:'yporroi',o:'gorgonAbove'},{k:'n',g:'elafron',t:1,ly:'σον.'},{k:'m'}]});
const LS='isographi1',ls={get(){try{return JSON.parse(localStorage.getItem(LS))}catch{return null}},set(v){try{localStorage.setItem(LS,JSON.stringify(v));mirror=true}catch{mirror=false;try{localStorage.removeItem(LS);localStorage.setItem(LS,JSON.stringify({...v,docs:v.docs[v.cur]?{[v.cur]:v.docs[v.cur]}:{}}))}catch{}}
  if(!libT)libT=setTimeout(libSave,350)}};
let lib=ls.get()||{docs:{},cur:null,gone:{}};if(!lib.gone)lib.gone={};
/* the scores live in the browser's database (plenty of room); localStorage keeps a quick copy for a sudden close */
const libDb=()=>new Promise((ok,no)=>{const r=indexedDB.open('melourgos',1);r.onupgradeneeded=()=>r.result.createObjectStore('lib');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const newer=(a,b)=>{const o={...b,gone:{...b.gone},docs:{...b.docs}};for(const k in a.gone||{})o.gone[k]=Math.max(o.gone[k]||0,a.gone[k]);for(const k in a.docs){const x=a.docs[k],y=o.docs[k];if(!y||(x.at||0)>=(y.at||0))o.docs[k]=x}for(const k in o.docs)if((o.gone[k]||0)>=(o.docs[k].at||0)&&o.gone[k])delete o.docs[k];if(Object.values(o.docs).some(d=>!d.sample))for(const k in o.docs)if(o.docs[k].sample)delete o.docs[k];return o};
let libT,libBad=false,mirror=true;async function libSave(){clearTimeout(libT);libT=0;const snap=JSON.parse(JSON.stringify(lib));
  try{const d=await libDb();try{await new Promise((ok,no)=>{const t=d.transaction('lib','readwrite'),S=t.objectStore('lib'),q=S.get('lib');q.onsuccess=()=>S.put(q.result?{...newer(snap,q.result),cur:snap.cur,zoom:snap.zoom}:snap,'lib');t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}libBad=false}
  catch(e){if(!libBad&&!mirror){libBad=true;toast('Προσοχή: η συσκευή δεν αποθηκεύει. Κράτα «Αντίγραφο όλων»')}}}
async function libLoad(){try{const d=await libDb();try{return await new Promise((ok,no)=>{const q=d.transaction('lib').objectStore('lib').get('lib');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}finally{d.close()}}catch{return null}}
const tried=new Set;let D,sel=-1,tab=0,paged=false,zoom=lib.zoom||4.1,undo=[],redo=[],cloud=null,saveT;
const booted=(async()=>{const B=await libLoad();if(B?.docs){const cur=lib.cur&&lib.docs[lib.cur]&&!lib.docs[lib.cur].sample?lib.cur:B.cur,z=lib.zoom||B.zoom;lib=newer(lib,{gone:{},...B});lib.cur=cur;if(z)zoom=lib.zoom=z}
  if(!lib.docs[lib.cur]){const k=Object.values(lib.docs).sort((a,b)=>(b.at||0)-(a.at||0))[0]?.id;if(k)lib.cur=k;else{const s=SAMPLE();s.sample=1;s.at=0;lib.docs[s.id]=s;lib.cur=s.id}}})();
const open=id=>{lib.cur=id;D=lib.docs[id];for(const e of D.items)if(e.iso)e.iso=e.iso.replace('α','Μ');sel=D.items.length-1;undo=[];redo=[];ls.set(lib);draw();palette()};
function persist(){D.at=Date.now();delete D.sample;ls.set(lib);clearTimeout(saveT);const id=D.id;saveT=setTimeout(()=>push(id),900)}
/* ---------- account storage: the same scores on phone and tablet ---------- */
const busy=new Map;async function push(id){if(!cloud||busy.get(id)){if(cloud)busy.set(id,2);return}busy.set(id,1);const d=lib.docs[id];
  try{if(d)await cloud.doc(id).set({json:JSON.stringify(d),at:d.at||0});else await cloud.doc(id).set({json:'',at:lib.gone[id]||Date.now()})}catch{}
  const again=busy.get(id)===2;busy.delete(id);if(again)push(id)}
(async()=>{await booted;try{const u=await window.claude?.use?.('user'),d=await window.claude?.use?.('db');if(!u||!d)return;const me=await u.id();if(!me)return;cloud=d.collection('data/users/'+me);
  cloud.onSnapshot(s=>{if(s.metadata?.fromCache)return;let ch=false,curCh=false;const seen=new Set;
    for(const q of s.docs){const v=q.data(),id=q.id;seen.add(id);const mine=lib.docs[id];if(!v.json){if(mine&&(mine.at||0)<v.at&&id!==lib.cur){delete lib.docs[id];lib.gone[id]=v.at;ch=true}continue}
      if((lib.gone[id]||0)>=v.at)continue;if(!mine||(mine.at||0)<v.at){try{lib.docs[id]=JSON.parse(v.json);ch=true;if(id===lib.cur)curCh=true}catch{}}}
    for(const id in lib.docs){const m=lib.docs[id],r=s.docs.find(q=>q.id===id);if(!m.sample&&(!seen.has(id)||(r&&(r.data().at||0)<(m.at||0)&&r.data().json)))push(id)}
    if(ch){const cur=lib.docs[lib.cur];if(cur?.sample){const o=Object.values(lib.docs).filter(x=>!x.sample).sort((a,b)=>b.at-a.at)[0];if(o){delete lib.docs[cur.id];ls.set(lib);open(o.id);return}}
      ls.set(lib);if(curCh){D=lib.docs[lib.cur];sel=Math.min(sel,D.items.length-1);undo=[];redo=[];draw()}}},()=>{})}catch{}})();
/* ---------- editing ---------- */
function edit(f){const b=JSON.stringify({...D,at:0}),s=sel;f();if(JSON.stringify({...D,at:0})===b){draw();return}undo.push([b,s]);if(undo.length>200)undo.shift();redo=[];persist();draw()}
function step(from,to){if(!from.length)return;to.push([JSON.stringify({...D,at:0}),sel]);const[j,s]=from.pop();D=lib.docs[D.id]=JSON.parse(j);sel=Math.min(s,D.items.length-1);persist();draw();palette()}
const cur=()=>D.items[sel];
function insert(it){edit(()=>{D.items.splice(sel+1,0,it);sel++})}
function target(){let i=sel;while(i>=0&&D.items[i].k!=='n')i--;return i}
const FLAG=k=>k==='n3'||'tvy'.includes(k);
const NOLY=e=>e.g==='kentimata'||e.g==='yporroi';
function tapSign(id,kind){
  if(kind==='rest'){insert({k:'rest',id});return}if(kind==='bar'||kind==='tp'){insert({k:kind,id});return}if(kind==='br'){insert({k:'br'});return}
  const i=target();if(i<0){toast('Γράψε πρώτα ένα φωνητικό σημάδι');return}
  edit(()=>{const e=D.items[i];sel=i;const v=FLAG(kind)?1:id;if(kind==='n3'&&!e.o){toast('Το 3 μπαίνει επάνω σε γοργό ή δίγοργο');return}if(e[kind]===v){delete e[kind];if(kind==='o'){delete e.gp;delete e.o2;delete e.n3}if(kind==='f')delete e.fp;if(kind==='t')delete e.tp;if(kind==='a')delete e.ap}else{e[kind]=v;if(kind==='t')delete e.d;if(kind==='d')delete e.t}})}
function tapQuantity(g){if(repl&&cur()?.k==='n'){edit(()=>{cur().g=g});setRepl(false)}else insert({k:'n',g})}
let repl=false;const setRepl=v=>{repl=v;info()};
function move(d,skip){let i=sel;do i+=d;while(skip&&i>=0&&i<D.items.length&&(D.items[i].k!=='n'||NOLY(D.items[i])));if(i<-1||i>=D.items.length){if(skip)return false;i=Math.max(-1,Math.min(i,D.items.length-1))}sel=i;draw();return true}
function setLy(v){const e=cur();if(e?.k!=='n')return;edit(()=>{if(v)e.ly=v;else delete e.ly})}
/* ---------- drawing ---------- */
const defs=svg('svg',{width:0,height:0,style:'position:absolute','aria-hidden':'true'}),have=new Set;document.body.append(defs);
function sym(k,d){if(!have.has(k)){have.add(k);const p=svg('path',{id:k,d,'fill-rule':'evenodd'});defs.append(p)}return'#'+k}
const cid=s=>'t'+[...s].map(c=>c.codePointAt(0).toString(16)).join('_');
function paint(L,p,px,live){const s=svg('svg',{class:'pg',width:p.w*px,height:p.h*px,viewBox:`0 0 ${p.w} ${p.h}`}),tan=Math.tan(L.S.slant*Math.PI/180),hits=svg('g',{}),g=svg('g',{'pointer-events':'none'});s.append(hits,g);
  for(const o of p.ops){
    if(o.t==='g'){const hd=o.i<0,sl=hd||o.r==='m'?0:tan,u=svg('use',{href:sym('g'+(HANDS[L.S.sg]?.L?L.S.sg:'')+'_'+o.id,NEUMES[o.id][3]),transform:`matrix(${o.k*(o.sx||1)} 0 ${-o.k*sl} ${o.k} ${o.x-(o.yb||0)*sl} ${o.y})`});if(L.S.bold&&!hd){u.setAttribute('stroke','currentColor');u.setAttribute('stroke-width',L.S.bold);u.setAttribute('stroke-linejoin','round')}g.append(u)}
    else if(o.t==='x'){let x=o.x;const k=o.z/1000;for(const ch of o.s){const c=GL(o.ft,ch);if(c[1])g.append(svg('use',{...(o.b?{stroke:'currentColor','stroke-width':22}:{}),href:sym(cid((bare(o.ft||'didot')?'didot':o.ft||'didot')+'/'+ch)+(FACES[o.ft]?.v||''),c[1]),transform:`matrix(${k} 0 0 ${k} ${x} ${o.y})`}));x+=c[0]*k}}
    else if(o.t==='l')g.append(svg('path',{d:`M${o.x1} ${o.y}H${o.x2}`,stroke:'currentColor','stroke-width':o.w}));
    else if(o.t==='h'&&live){const on=o.i===sel,r=svg('rect',{class:'hit'+(on?' on':''),x:o.x,y:o.y,width:o.w,height:o.h,rx:1.2,'data-i':o.i});hits.append(r);if(on)hits.append(svg('rect',{class:'caret',x:o.x+o.w-.35,y:o.y,width:.7,height:o.h}));
      if(L.S.hints&&hint(D.items,o.i))hits.append(svg('circle',{class:'warn',cx:o.x+o.w/2,cy:o.y+1.4,r:.9}))}}
  return s}
/* ---------- faces: ours are fetched when a score needs them; the user's own files stay in this browser ---------- */
const wait={};function script(src){return wait[src]??=new Promise((ok,no)=>{const x=el('script',{src,onload:ok,onerror:()=>{delete wait[src];no()}});document.head.append(x)})}
const bare=n=>!FACES[n]||!(FACES[n].L||FACES[n].src);
async function need(n){if(FACES[n]&&!bare(n))return;if(n.startsWith('u:')){await mine;const r=FACES[n];if(r?.buf){await script('opentype.min.js');useFont(n,r.buf)}return}if(FACES[n])await script('fonts/'+n+'.js')}
const needHand=n=>!HANDS[n]||HANDS[n].L?null:script('signs/'+n+'.js');
const ready=async doc=>{try{await needHand(doc.set?.sg||'')}catch{}return Promise.all(wants(doc).map(n=>need(n).catch(()=>{})))};
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('isographi',1);r.onupgradeneeded=()=>r.result.createObjectStore('fonts');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const store=async(mode,f)=>{const d=await idb();try{return await new Promise((ok,no)=>{const t=d.transaction('fonts',mode),q=f(t.objectStore('fonts'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
const mine=(async()=>{try{const[k,v]=[await store('readonly',s=>s.getAllKeys()),await store('readonly',s=>s.getAll())];k.forEach((n,i)=>FACES[n]={n:v[i].n,buf:v[i].buf,user:1})}catch{}})();
/** outlines of a letter out of the user's own file; old Greek fonts keep the letters on the places of Windows-1253 */
function useFont(n,buf){const f=opentype.parse(buf),k=1000/f.unitsPerEm,at=c=>{const g=f.charToGlyphIndex(String.fromCodePoint(c));return g>0?f.glyphs.get(g):null},ink=g=>{const b=g.getBoundingBox();return b.y2-b.y1};
  const W1253={'Ά':0xA2,'Έ':0xB8,'Ή':0xB9,'Ί':0xBA,'Ό':0xBC,'Ύ':0xBE,'Ώ':0xBF,'΄':0xB4,'·':0xB7,'«':0xAB,'»':0xBB};let off=null;
  if(!at(0x391))for(const o of[0,0xF000]){const a=at(o+0xC1),b=at(o+0x41),e=at(o+0xC5),z=at(o+0x45);if(a&&b&&e&&z&&ink(a)<ink(b)*1.09&&ink(e)<ink(z)*1.09&&ink(a)>0)off=o}
  if(!at(0x391)&&off==null)throw Object.assign(Error('no greek'),{code:'nogreek'});
  const F=FACES[n];F.src=c=>{const u=c.codePointAt(0);let g;if(off!=null&&u>0x7f){const w=W1253[c]??(u>=0x390&&u<=0x3CE?u-0x2D0:0);g=w&&at(off+w)}else g=at(u)||(off&&at(off+u));if(!g)return null;
    let d='',x=0,y=0;const r=v=>Math.round(v*k),pt=(...p)=>{const q=[];for(let i=0;i<p.length;i+=2)q.push(r(p[i])-x,-r(p[i+1])-y);x+=q[q.length-2];y+=q[q.length-1];return q.join(' ')};
    for(const c of g.path.commands){if(c.type==='M'){x=r(c.x);y=-r(c.y);d+=`M${x} ${y}`}else if(c.type==='L')d+='l'+pt(c.x,c.y);else if(c.type==='Q')d+='q'+pt(c.x1,c.y1,c.x,c.y);else if(c.type==='C')d+='c'+pt(c.x1,c.y1,c.x2,c.y2,c.x,c.y);else d+='z'}
    if(!d&&c!==' ')return null;return[Math.round((g.advanceWidth||0)*k),d]};F.m=null;F.v=F.v||'_'+Object.keys(FACES).length}
const fontIn=el('input',{type:'file',accept:'.ttf,.otf,.woff,font/ttf,font/otf',hidden:true,multiple:true});let fontKey='ft';document.body.append(fontIn);
fontIn.onchange=async()=>{const L=[...fontIn.files];fontIn.value='';let got=null,kept=true;const bad=[];
  for(const f of L){const name=f.name.replace(/\.[^.]+$/,''),n='u:'+name;try{const buf=await f.arrayBuffer();await script('opentype.min.js');const old=FACES[n];FACES[n]={n:name,buf,user:1};try{useFont(n,buf)}catch(e){if(old)FACES[n]=old;else delete FACES[n];throw e}
      const fn=opentype.parse(buf).names,nm=(fn.fontFamily||fn.windows?.fontFamily||fn.macintosh?.fontFamily)?.en;if(nm){FACES[n].n=String(nm).slice(0,60);const sb=(fn.fontSubfamily||fn.windows?.fontSubfamily||fn.macintosh?.fontSubfamily)?.en;if(sb&&!/regular|normal/i.test(sb))FACES[n].n+=' '+String(sb).slice(0,20)}
      try{await store('readwrite',s=>s.put({n:FACES[n].n,buf},n))}catch{kept=false}got=n}catch(e){bad.push(name+(e.code==='nogreek'?' (δεν έχει ελληνικά)':''))}}
  if(got)edit(()=>{(D.set??={})[fontKey]=got});faces(fontKey);toast(bad.length?'Δεν μπήκαν: '+bad.join(', '):kept?'Φυλάχτηκε μόνο σε αυτή τη συσκευή':'Μπήκε, αλλά θα χρειαστεί να τη φορτώσεις ξανά την επόμενη φορά')};
async function hands(){const cur=D.set?.sg||'',L=Object.keys(HANDS);await Promise.all(L.map(n=>Promise.resolve(needHand(n)).catch(()=>{})));const ids=['ison','oligon','petasti','apostrofos','elafron','oligonKentimataAbove','yporroi','sHD'];
  const rows=L.map(n=>{const o=el('button',{className:'o',onclick:()=>{edit(()=>{(D.set??={}).sg=n});hands()}}),N=HANDS[n].L;o.setAttribute('aria-pressed',n===cur);
    if(N){let x=0;const g=svg('g',{});for(const i of ids){g.append(svg('path',{d:N[i][3],'fill-rule':'evenodd',transform:`translate(${x} ${-(N[i][1]+N[i][2])/2})`}));x+=N[i][0]+90}const v=svg('svg',{viewBox:`0 -170 ${x-90} 340`,fill:'currentColor','aria-hidden':'true',style:'display:block;width:100%;max-width:430px'});v.append(g);o.append(v)}
    o.append(el('small',{textContent:HANDS[n].n+(N?'':' (δεν φορτώθηκε)')}));return el('div',{className:'doc'+(n===cur?' on':'')},o)});
  dialog('Γραφή σημαδιών',el('div',{},...rows),el('button',{className:'btn',textContent:'‹ Εμφάνιση',onclick:()=>$('look').click()}))}
const FKEY={ft:'Τίτλος',fl:'Λόγια',ini:'Μεγάλο αρχικό γράμμα',orn:'Κόσμημα κάτω από τον τίτλο'};
function sampleSvg(ft,s,h){const z=h*.62*FK(ft);let x=0;const g=svg('g',{});for(const ch of s){const c=GL(ft,ch);if(c[1])g.append(svg('path',{d:c[1],'fill-rule':'evenodd',transform:`matrix(${z/1000} 0 0 ${z/1000} ${x} 0)`}));x+=c[0]*z/1000}let y0=0,y1=0;for(const ch of s){const c=GL(ft,ch);if(c[1]){const b=inkBox(c[1]);y0=Math.min(y0,b[1]*z/1000);y1=Math.max(y1,b[3]*z/1000)}}
  const k=Math.min(1,h/(y1-y0||1),270/(x||1)),v=svg('svg',{width:x*k,height:(y1-y0)*k,viewBox:`0 ${y0} ${x} ${y1-y0}`,fill:'currentColor','aria-hidden':'true',style:'display:block;max-width:100%'});v.append(g);return v}
async function faces(k){fontKey=k;await mine;const cur=D.set?.[k]??DEF[k],set=v=>{edit(()=>{(D.set??={})[k]=v});faces(k)};
  const L=k==='orn'?['','1','2','3','4']:k==='ini'?['','ini1','ini2','titloi','megalo','didot',...Object.keys(FACES).filter(n=>FACES[n].user)]:Object.keys(FACES).filter(n=>!FACES[n].only);
  await Promise.all(k==='orn'?[need('orn').catch(()=>{})]:L.filter(Boolean).map(n=>need(n).catch(()=>{})));
  const rows=L.map(v=>{const F=FACES[v],o=el('button',{className:'o',onclick:()=>set(v)});o.setAttribute('aria-pressed',v===cur);
    if(!v)o.append('Χωρίς');else if(k==='orn'){if(!bare('orn'))o.append(sampleSvg('orn',v,180))}else if(bare(v))o.append(F.n+' (δεν φορτώθηκε)');else o.append(sampleSvg(v,k==='ini'?'ΑΕΚΘ':k==='ft'?(D.title||'Κύριε ἐλέησον').slice(0,26):'Κυριε ελεησον',k==='ini'?46:32),el('small',{textContent:F.n+(F.user?' · δική σου':'')}));
    const row=el('div',{className:'doc'+(v===cur?' on':'')},o);if(F?.user){const x=el('button',{className:'btn',textContent:'Αφαίρεση'});x.onclick=async()=>{if(!x.dataset.s){x.dataset.s=1;x.textContent='Σίγουρα;';return}delete FACES[v];try{await store('readwrite',s=>s.delete(v))}catch{}if(v===cur)set(DEF[k]);else{draw();faces(k)}};row.append(x)}return row});
  dialog(FKEY[k],el('div',{},...rows),k==='orn'?null:el('button',{className:'btn',textContent:'Φόρτωσε δική μου γραμματοσειρά',onclick:()=>fontIn.click()}),k==='orn'?null:el('small',{style:'color:var(--mute)',textContent:'Αρχείο .ttf ή .otf. Μένει μόνο σε αυτή τη συσκευή, δεν ανεβαίνει πουθενά. Σε άλλη συσκευή τη φορτώνεις ξανά.'}),el('button',{className:'btn',textContent:'‹ Εμφάνιση',onclick:()=>$('look').click()}))}
let first=true;
let handNow='';
function draw(){if(!D)return;const hd=D.set?.sg||'';if(hd&&HANDS[hd]&&!HANDS[hd].L&&!tried.has('/'+hd)){tried.add('/'+hd);needHand(hd).then(()=>draw(),()=>tried.delete('/'+hd))}
  const hs=setHand(hd);if(hs!==handNow){handNow=hs;palette()}const lack=wants(D).filter(n=>bare(n)&&!tried.has(n));if(lack.length){lack.forEach(n=>tried.add(n));Promise.all(lack.map(n=>need(n).catch(()=>tried.delete(n)))).then(()=>{if(lack.some(n=>!bare(n)))draw()})}const v=$('view');$('name').textContent=D.title||'Χωρίς τίτλο';$('undo').disabled=!undo.length;$('redo').disabled=!redo.length;v.classList.toggle('pages',paged);
  const top=v.scrollTop;if(paged){const L=layout(D),px=Math.min(4,(v.clientWidth-24)/L.pages[0].w);v.replaceChildren(...L.pages.map(p=>paint(L,p,px)))}
  else{const L=layout(D,{width:v.clientWidth/zoom});v.replaceChildren(paint(L,L.pages[0],zoom,true));if(!D.items.length)v.append(el('p',{id:'empty',textContent:'Άγγιξε ένα σημάδι στην παλέτα για να αρχίσεις.'}))}
  v.scrollTop=top;const on=v.querySelector('.on');if(on){const a=on.getBoundingClientRect(),b=v.getBoundingClientRect();if(a.top<b.top+8||a.bottom>b.bottom-8)v.scrollTop+=a.top-b.top-b.height*.4}
  droneSet();info();if('mi'.includes(TABS[tab][1]))palette();else marks()}
function info(){const e=cur(),I=$('info'),syl=$('syl'),st=walk(D);I.replaceChildren();const isN=e?.k==='n';syl.disabled=!isN;if(document.activeElement!==syl||syl.dataset.i!==String(sel))syl.value=isN&&e.ly||'';syl.dataset.i=sel;syl.placeholder=isN&&!e.ly&&lyrics(D)[sel]||'Συλλαβή';
  if(!e){I.append(D.items.length?'Αρχή κειμένου':'Κενή παρτιτούρα');return}
  if(isN){I.append(el('b',{textContent:noteName(st[sel].p)}));const h=(D.set?.hints??1)&&hint(D.items,sel);
    I.append(el('button',{className:'chip',textContent:repl?'Διάλεξε νέο σημάδι…':'Αλλαγή',onclick:()=>setRepl(!repl)}));
    const flip=(k,pk,label,up)=>el('button',{className:'chip',textContent:label+(up?' ↑':' ↓'),ariaLabel:label+', αλλαγή θέσης',onclick:()=>edit(()=>{e[pk]=up?'d':'u'})});
    if(e.o)I.append(flip('o','gp',LABEL[e.o]||'γοργό',gorgonUp(e,D.items.slice(sel+1).find(q=>q.k==='n'))));if(e.o&&TWO.test(e.g)){const C=[undefined,'gorgonAbove','gorgonDottedLeft','gorgonDottedRight'],N=['όχι','απλό','στιγμή αριστερά','στιγμή δεξιά'],i=Math.max(0,C.indexOf(e.o2));I.append(el('button',{className:'chip',textContent:'2ο γοργό: '+N[i],onclick:()=>edit(()=>{const v=C[(i+1)%4];if(v)e.o2=v;else delete e.o2})}))}
    if(D.set?.ini&&e.ly){const b=el('button',{className:'chip',textContent:'Μεγάλο αρχικό',onclick:()=>edit(()=>{if(e.big)delete e.big;else e.big=1})});b.setAttribute('aria-pressed',!!e.big);I.append(b)}
    if(e.t)I.append(flip('t','tp','κλάσμα',e.tp?e.tp==='u':!isPet(e)));if(e.f)I.append(flip('f','fp','φθορά',e.fp!=='d'));if(e.a)I.append(flip('a','ap',LABEL[e.a]||'αλλοίωση',e.ap!=='d'));
    const is=isonAt(D,sel,st);I.append(el('span',{textContent:'Ίσο '+is.notes.map(noteName).join(' + ')}));
    if(h)I.append(el('span',{textContent:h}))}
  else if(e.k==='m')I.append(el('b',{textContent:'Μαρτυρία '+noteName(e.p??st[sel].p)}),e.p==null&&!e.s?'αυτόματη':'με το χέρι');
  else I.append(e.k==='br'?'Νέα γραμμή':'Σημείο')}
const icon=(ids,h)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of ids){const g=NEUMES[p.id];x0=Math.min(x0,p.x);x1=Math.max(x1,p.x+g[0]);y0=Math.min(y0,p.y+g[1]);y1=Math.max(y1,p.y+g[2])}const w=Math.max(x1-x0,h[0]),t=Math.max(y1-y0,h[1]),s=svg('svg',{viewBox:`${(x0+x1-w)/2-8} ${(y0+y1-t)/2-8} ${w+16} ${t+16}`,'aria-hidden':'true'});for(const p of ids)s.append(svg('path',{d:NEUMES[p.id][3],'fill-rule':'evenodd',transform:`translate(${p.x} ${p.y})`}));return s};
const key=(ids,l,fn,h,aria,data)=>{const b=el('button',{ariaLabel:aria||l,onclick:fn},icon(ids,h),el('small',{textContent:l}));if(data)b.dataset.a=data;b.addEventListener('pointerdown',e=>{if(document.activeElement===$('syl'))$('syl').blur()});return b};
function palette(){const P=$('pal'),T=TABS[tab],keep=P.dataset.t===String(tab)?P.scrollTop:0;P.dataset.t=tab;P.replaceChildren();
  if(T[1]==='m'){const st=walk(D),m=MODES[D.mode],w=st[sel]||{p:m.p,st:{g:m.g,r:m.r}},e=cur(),put=(p,s)=>edit(()=>{const v=s?{k:'m',p,s}:{k:'m'};if(cur()?.k==='m')D.items[sel]=v;else{D.items.splice(sel+1,0,v);sel++}});
    P.append(key(buildMartyria(w.p,signAt(w.p,w.st)).parts,'αυτόματη',()=>put(),[200,200],'Αυτόματη μαρτυρία '+noteName(w.p)));P.append(el('h3',{textContent:'Με το χέρι, στο ίδιο γένος'}));
    for(let p=-3;p<=11;p++)P.append(key(buildMartyria(p,signAt(p,w.st)).parts,noteName(p),()=>put(p,signAt(p,w.st)),[200,200]));
    for(const[t,g,r]of[['Διατονικές','dia'],['Μαλακό χρωματικό','soft',4],['Σκληρό χρωματικό','hard',1],['Εναρμόνιο κατά τριφωνία','enh',3]]){if(g===w.st.g)continue;P.append(el('h3',{textContent:t}));for(let p=0;p<=8;p++){const s=signAt(p,{g,r});P.append(key(buildMartyria(p,s).parts,noteName(p),()=>put(p,s),[200,200]))}}}
  else if(T[1]==='i'){const e=cur(),v=e?.iso||'',put=n=>{const i=target();if(i<0){toast('Γράψε πρώτα ένα φωνητικό σημάδι');return}edit(()=>{const q=D.items[i];sel=i;if(q.iso===n||!n)delete q.iso;else q.iso=n});palette()};
    const kb=(c,l,on,fn)=>{const b=el('button',{ariaLabel:'Ίσο '+l,onclick:fn},el('span',{className:'iso',textContent:c}),el('small',{textContent:l}));b.setAttribute('aria-pressed',on);return b};
    P.append(kb(drone?'■':'▶',drone?'σταμάτα':'άκου',!!drone,()=>{drone?droneOff():droneOn();palette()}));
    for(const[c,p]of Object.entries(ISO_UP))P.append(kb(c,noteName(p),v[0]===c,()=>put(v[0]===c?'':c+v.slice(1))));
    P.append(kb('Μ','μαζί',v[0]==='Μ',()=>put(v[0]==='Μ'?'':'Μ'+v.slice(1))),el('h3',{textContent:'Χαμηλά'}));
    for(const[c,p]of Object.entries(ISO_LOW))P.append(kb(c,p<-3?NOTE[mod(p,7)].toLowerCase():noteName(p),v===c,()=>put(v===c?'':c)));
    P.append(el('h3',{textContent:'Διπλό: δεύτερο ίσο, χαμηλά'}));
    for(const[c,p]of Object.entries(ISO_LOW)){const on=v[1]==='.'&&v[2]===c;P.append(kb('.'+c,p<-3?NOTE[mod(p,7)].toLowerCase():noteName(p),on,()=>{if(!v){toast('Βάλε πρώτα το πρώτο ίσο');return}put(on?v[0]:v[0]+'.'+c)}))}}
  else for(const[t,L]of T[2]){if(t)P.append(el('h3',{textContent:t}));for(const q of L){if(T[1]==='q'){const[g,l]=Array.isArray(q)?q:[q,sum(STEPS[q])];P.append(key([{id:g,x:0,y:0}],l,()=>tapQuantity(g),[560,300],l+' '+sum(STEPS[g])))}
      else{const[id,l,k]=q;if(k==='br'){const b=el('button',{ariaLabel:l,onclick:()=>tapSign('',k)},el('span',{textContent:'↵',style:'font-size:24px'}),el('small',{textContent:l}));P.append(b)}else P.append(key([{id,x:0,y:0}],l,()=>tapSign(id,k),k==='x'?[600,200]:[280,220],l,k+':'+id))}}}
  P.scrollTop=keep;marks()}
function marks(){const e=D.items[target()];for(const b of $('pal').querySelectorAll('[data-a]')){const[k,id]=b.dataset.a.split(':');if(k in ATTR)b.setAttribute('aria-pressed',!!e&&(FLAG(k)?!!e[k]:e[k]===id))}}
/* ---------- ο Ισοκράτης: holds the ison of the place where the cursor is ---------- */
let drone=null;function droneOn(){try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;o.gain.value=.2;o.connect(lp);lp.connect(c.destination);c.resume?.();
  drone={c,o,v:new Map,w:c.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.55,.4,.26,.18,.11,.07,.04]))};droneSet()}catch{toast('Ο ήχος δεν είναι διαθέσιμος εδώ')}}
function droneOff(){if(!drone)return;const d=drone;drone=null;d.o.gain.setTargetAtTime(0,d.c.currentTime,.08);setTimeout(()=>d.c.close(),600)}
function droneSet(){if(!drone)return;const{c,o,v,w}=drone,st=walk(D),m=MODES[D.mode]||MODES.p4,is=isonAt(D,sel,st),g=(st[sel]?.st||m).g,t=c.currentTime,want=new Set(is.notes.map(p=>130.81*2**(moria(p,g)/72)));
  for(const[f,n]of v)if(!want.has(f)){n.g.gain.setTargetAtTime(0,t,.07);n.o.stop(t+.6);v.delete(f)}
  for(const f of want)if(!v.has(f)){const n={o:c.createOscillator(),g:c.createGain()};n.o.setPeriodicWave(w);n.o.frequency.value=f;n.g.gain.value=0;n.g.gain.setTargetAtTime(.8,t,.08);n.o.connect(n.g);n.g.connect(o);n.o.start();v.set(f,n)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&drone){droneOff();palette()}});
TABS.forEach((T,i)=>$('tabs').append(el('button',{role:'tab',textContent:T[0],onclick:()=>{tab=i;[...$('tabs').children].forEach((b,j)=>b.setAttribute('aria-selected',j===i));palette()}})));$('tabs').children[0].setAttribute('aria-selected',true);
let tT;function toast(s){$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(tT);tT=setTimeout(()=>$('toast').classList.remove('on'),2600)}
/* ---------- events ---------- */
$('view').onclick=e=>{if(paged)return;const r=e.target.closest?.('[data-i]');setRepl(false);if(r){sel=+r.dataset.i;draw()}else if(e.target.closest('svg')&&D.items.length){const y=e.offsetY/zoom,L=[...$('view').querySelectorAll('[data-i]')],f=L[0];if(f&&y<+f.getAttribute('y')){sel=-1;draw()}}};
$('undo').onclick=()=>step(undo,redo);$('redo').onclick=()=>step(redo,undo);
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('del').onclick=()=>{if(sel>=0)edit(()=>{D.items.splice(sel,1);sel--})};
const syl=$('syl');syl.onfocus=()=>document.body.classList.add('typing');syl.onblur=()=>{document.body.classList.remove('typing');draw()};
syl.oninput=()=>{const v=syl.value,m=v.match(/^(.*?)[\s\-]+(.*)$/);if(m){setLy(m[1]);if(move(1,true)){syl.value=m[2]||cur().ly||'';if(m[2])setLy(m[2]);else syl.select()}else{syl.value=cur()?.ly||'';toast('Τέλος σημαδιών')}}else setLy(v)};
syl.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(move(1,true)){syl.value=cur().ly||'';syl.select()}else syl.blur()}else if(e.key==='Backspace'&&!syl.value){e.preventDefault();if(move(-1,true))syl.value=cur().ly||''}};
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||$('dlg').open)return;const c=e.ctrlKey||e.metaKey;if(c&&e.key==='z'){e.preventDefault();e.shiftKey?step(redo,undo):step(undo,redo)}else if(e.key==='ArrowLeft')move(-1);else if(e.key==='ArrowRight')move(1);else if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();$('del').click()}});
$('pages').onclick=()=>{paged=!paged;$('pages').setAttribute('aria-pressed',paged);for(const i of['info','ly','tabs','pal'])$(i).hidden=paged;draw();$('view').scrollTop=0};
/* ---------- dialogs ---------- */
const dlg=$('dlg');function dialog(t,...c){$('dt').textContent=t;$('db').replaceChildren(...c.filter(x=>x!=null));if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
$('dx').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const field=(l,i)=>el('label',{},l,i);
$('name').onclick=()=>{const t=el('input',{value:D.title||'',maxLength:120}),s=el('input',{value:D.sub||'',maxLength:120,placeholder:'π.χ. μελωδός, βιβλίο'}),m=el('select',{},...Object.entries(MODES).map(([k,v])=>el('option',{value:k,textContent:v.n,selected:k===D.mode}))),p=el('select',{},el('option',{value:'',textContent:'Χωρίς'}),...Object.entries(TEMPI).map(([k,v])=>el('option',{value:k,textContent:v,selected:k===D.tempo})));
  const save=()=>edit(()=>{D.title=t.value.trim();D.sub=s.value.trim();D.mode=m.value;D.tempo=p.value});for(const x of[t,s,m,p])x.onchange=save;dialog('Στοιχεία παρτιτούρας',field('Τίτλος',t),field('Υπότιτλος',s),field('Αρκτική μαρτυρία και αρχικός φθόγγος',m),field('Χρονική αγωγή',p))};
$('look').onclick=()=>{const rng=(l,k,a,b,st=1)=>{const o=el('span',{textContent:''}),v=()=>(D.set?.[k]??DEF[k]),i=el('input',{type:'range',min:a,max:b,step:st,value:v()}),sh=()=>o.textContent=l+': '+i.value;sh();let b0=null;i.oninput=()=>{b0??=JSON.stringify({...D,at:0});(D.set??={})[k]=+i.value;sh();draw()};i.onchange=()=>{if(b0){undo.push([b0,sel]);redo=[];b0=null;persist();draw()}};return el('label',{},o,i)},ck=(l,k)=>{const i=el('input',{type:'checkbox',checked:!!(D.set?.[k]??DEF[k])});i.onchange=()=>edit(()=>{(D.set??={})[k]=i.checked?1:0});return el('label',{className:'ck'},i,l)};
  const z=el('input',{type:'range',min:2.4,max:8,step:.1,value:zoom});z.oninput=()=>{zoom=+z.value;lib.zoom=zoom;ls.set(lib);draw()};
  const pa=el('select',{},...['A4','A5'].map(x=>el('option',{textContent:x,selected:(D.set?.paper||'A4')===x})));pa.onchange=()=>edit(()=>{(D.set??={}).paper=pa.value});
  dialog('Εμφάνιση',field('Μεγέθυνση στην οθόνη (δεν αλλάζει το PDF)',z),rng('Μέγεθος σημαδιών','size',60,160),rng('Πάχος σημαδιών','bold',0,24),rng('Κλίση σημαδιών','slant',-12,20),rng('Μέγεθος λόγων','lyr',70,160),rng('Απόσταση σημαδιών','gap',40,260),rng('Απόσταση γραμμών','line',40,320),field('Χαρτί',pa),el('div',{className:'row'},el('button',{className:'btn',textContent:'Γραφή σημαδιών ›',onclick:hands}),...Object.entries(FKEY).map(([k,l])=>el('button',{className:'btn',textContent:l+' ›',onclick:()=>faces(k)}))),D.title?rng('Μέγεθος τίτλου','tit',50,160):null,D.set?.ini?rng('Μέγεθος αρχικού','inz',60,180):null,ck('Η συλλαβή συνεχίζει με το φωνήεν της','cont'),ck('Τόνοι και πνεύματα στα λόγια','tones'),ck('Υποδείξεις ορθογραφίας','hints'),el('button',{className:'btn',textContent:'Αρχικές ρυθμίσεις',onclick:()=>{edit(()=>{D.set={paper:D.set?.paper||'A4',sg:'typo'}});$('look').onclick()}}))};
$('text').onclick=()=>{syl.blur();const t=el('textarea',{placeholder:'Κύριε ἐλέησον…'}),prev=el('div',{style:'font:18px/1.6 "GFS Didot",Georgia,serif'}),show=()=>prev.textContent=splitText(t.value).map(x=>D.set?.tones?x:bareText(x)).join(' · ');t.oninput=show;
  dialog('Λόγια',field('Γράψε ή επικόλλησε το κείμενο. Χωρίζεται μόνο του σε συλλαβές. Με παύλα το χωρίζεις εσύ.',t),prev,el('button',{className:'btn p',textContent:'Βάλε τα κάτω από τα σημάδια',onclick:()=>{const S=splitText(t.value);if(!S.length)return;let n=0;edit(()=>{for(let i=Math.max(0,start());i<D.items.length&&n<S.length;i++){const e=D.items[i];if(e.k==='n'&&!NOLY(e)){e.ly=S[n++];sel=i}}});dlg.close();toast(n<S.length?`Μπήκαν ${n} συλλαβές, περισσεύουν ${S.length-n}`:`Μπήκαν ${n} συλλαβές`)}}),
    el('label',{className:'ck'},from,'Από το επιλεγμένο σημάδι, όχι από την αρχή'));from.checked=false};
const from=el('input',{type:'checkbox'}),start=()=>from.checked?Math.max(0,sel):0;
$('docs').onclick=()=>{const L=Object.values(lib.docs).sort((a,b)=>(b.at||0)-(a.at||0)),mk=d=>{lib.docs[d.id]=d;open(d.id);persist();dlg.close()};
  const rows=L.map(d=>{const x=el('button',{className:'btn',textContent:'Σβήσιμο'});x.onclick=()=>{if(x.dataset.s){delete lib.docs[d.id];lib.gone[d.id]=Date.now();push(d.id);if(d.id===lib.cur){const k=Object.keys(lib.docs)[0];if(k)open(k);else{const n=blank();lib.docs[n.id]=n;open(n.id)}}ls.set(lib);$('docs').onclick()}else{x.dataset.s=1;x.textContent='Σίγουρα;'}};
    return el('div',{className:'doc'},el('button',{className:'o',onclick:()=>{open(d.id);dlg.close()}},(d.id===lib.cur?'● ':'')+(d.title||'Χωρίς τίτλο'),el('small',{textContent:MODES[d.mode]?.n||''})),x)});
  const imp=el('input',{type:'file',accept:'.json,application/json',hidden:true});imp.onchange=async()=>{try{const d=JSON.parse(await imp.files[0].text());if(Array.isArray(d.docs)){restore(d.docs);return}if(!Array.isArray(d.items)||!d.items.every(valid))throw 0;mk({...tidy(d),id:uid()})}catch{toast('Το αρχείο δεν είναι παρτιτούρα της εφαρμογής')}};
  dialog('Οι παρτιτούρες μου',el('div',{className:'row'},el('button',{className:'btn p',textContent:'Νέα παρτιτούρα',onclick:()=>{mk(blank());$('name').click()}}),el('button',{className:'btn',textContent:'Αντίγραφο αυτής',onclick:()=>mk({...clone(D),id:uid(),title:(D.title||'')+' (αντίγραφο)'})})),el('div',{className:'row'},el('button',{className:'btn',textContent:'Αποθήκευση σε αρχείο',onclick:()=>save(file()+'.json',JSON.stringify({...D,sample:undefined},null,1),'application/json')}),el('button',{className:'btn',textContent:'Άνοιγμα αρχείου',onclick:()=>imp.click()}),imp,el('button',{className:'btn',textContent:'Αντίγραφο όλων',onclick:backup}),window.__install?el('button',{className:'btn p',textContent:'Εγκατάσταση στη συσκευή',onclick:()=>{window.__install.prompt();window.__install=null;dlg.close()}}):null,el('button',{className:'btn',textContent:'Εισαγωγή από PDF',onclick:()=>pdfIn.click()}),pdfIn),el('div',{},...rows),el('small',{textContent:cloud?'Οι παρτιτούρες φυλάσσονται στον λογαριασμό σου και στη συσκευή.':'Οι παρτιτούρες φυλάσσονται σε αυτή τη συσκευή.',style:'color:var(--mute)'}))};
/* ---------- import of a PDF ---------- */
const pdfIn=el('input',{type:'file',accept:'.pdf,application/pdf',hidden:true});
pdfIn.onchange=async()=>{const f=pdfIn.files[0];pdfIn.value='';if(!f)return;const line=el('p',{textContent:'Ανοίγω το PDF…',style:'margin:0'}),bar=el('progress',{max:1,value:0,style:'width:100%'});let stop=false;dialog('Εισαγωγή από PDF',line,bar);dlg.addEventListener('close',()=>stop=true,{once:true});
  let R;try{R=await importPDF(await f.arrayBuffer(),(a,b)=>{line.textContent=`Διαβάζω τη σελίδα ${a} από ${b}`;bar.value=a/b;return stop})}catch(e){console.error(e);if(!stop)dialog('Εισαγωγή από PDF',el('p',{textContent:e.name==='PasswordException'?'Το PDF είναι κλειδωμένο με κωδικό.':'Το PDF δεν διαβάστηκε. Ίσως είναι χαλασμένο.'}));return}
  if(stop||!R)return;
  if(!R.docs.length){dialog('Εισαγωγή από PDF',el('p',{style:'margin:0',textContent:R.scan||!R.chars?'Το PDF είναι σκαναρισμένο βιβλίο: οι σελίδες είναι εικόνες. Αυτά δεν διαβάζονται ακόμη.':'Δεν βρήκα σημάδια σε γραμματοσειρά που γνωρίζω. Τώρα διαβάζονται οι γραμματοσειρές BZ του papline.gr.'}),R.fonts.length?el('p',{style:'margin:0;color:var(--mute)',textContent:'Γραμματοσειρές στο PDF: '+R.fonts.slice(0,12).join(', ')}):null);return}
  const put=(L,go)=>{const now=Date.now();L.forEach((d,i)=>{const n={...clone(d.doc),id:uid(),at:now-i};if(!n.items.every(valid))n.items=n.items.filter(valid);lib.docs[n.id]=n;d.id=n.id;push(n.id)});ls.set(lib);if(go){open(L[0].id);dlg.close()}},pc=(a,b)=>b?`Έλεγχος μαρτυριών: ${a} από ${b} σωστά`:'Χωρίς μαρτυρίες για έλεγχο',tot=R.docs.reduce((s,d)=>[s[0]+d.ok,s[1]+d.all],[0,0]);
  const L=R.docs.map(d=>el('div',{className:'doc'},el('button',{className:'o',onclick:()=>put([d],true)},d.doc.title||'Χωρίς τίτλο',el('small',{textContent:`σελ. ${d.page} · ${MODES[d.doc.mode].n} · ${d.n} σημάδια · ${pc(d.ok,d.all)}`}))));
  dialog('Εισαγωγή από PDF',el('p',{style:'margin:0',textContent:`Βρήκα ${R.docs.length===1?'ένα κομμάτι':R.docs.length+' κομμάτια'}. ${pc(...tot)}.`}),R.unknown?el('p',{style:'margin:0;color:var(--mute)',textContent:`Χαρακτήρες που δεν γνωρίζω και παραλείφθηκαν: ${R.unknown}`}):null,R.docs.length>1?el('button',{className:'btn p',textContent:'Εισαγωγή όλων',onclick:()=>{put(R.docs);$('docs').onclick();toast(`Μπήκαν ${R.docs.length} παρτιτούρες`)}}):null,el('div',{},...L))};
const tidy=d=>({title:String(d.title||''),sub:String(d.sub||''),mode:MODES[d.mode]?d.mode:'p4',tempo:TEMPI[d.tempo]?d.tempo:'',set:d.set&&typeof d.set==='object'?Object.fromEntries(Object.entries(d.set).filter(([k,v])=>k in DEF&&(k==='paper'?v in PAPER:typeof DEF[k]==='string'?typeof v==='string'&&v.length<120:Number.isFinite(v)))):{},items:d.items});
function restore(L){let n=0,same=0,bad=0;for(const x of L){if(!x||!Array.isArray(x.items)||!x.items.every(valid)||typeof x.id!=='string'||!/^[a-z0-9]{4,40}$/i.test(x.id)){bad++;continue}const o=lib.docs[x.id];if(o&&(o.at||0)>=(+x.at||0)){same++;continue}lib.docs[x.id]={...tidy(x),id:x.id,at:lib.gone[x.id]?Date.now():(+x.at||1)};delete lib.gone[x.id];push(x.id);n++}
  ls.set(lib);if(n&&lib.docs[lib.cur]?.sample){const k=lib.cur,t=Object.values(lib.docs).filter(d=>!d.sample).sort((a,b)=>b.at-a.at)[0];if(t){delete lib.docs[k];lib.cur=t.id}}open(lib.cur);$('docs').onclick();toast(`Μπήκαν ${n}`+(same?`, υπήρχαν ήδη ${same}`:'')+(bad?`, δεν διαβάστηκαν ${bad}`:''))}
const backup=()=>{const L=Object.values(lib.docs).filter(d=>!d.sample);if(!L.length){toast('Δεν έχεις ακόμη παρτιτούρες');return}const t=new Date,p=v=>String(v).padStart(2,'0');save(`Μελουργός αντίγραφο ${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())}.json`,JSON.stringify({app:'melourgos',v:1,docs:L}),'application/json')};
const valid=e=>e&&(e.k==='br'||(e.k==='n'&&e.g in STEPS&&['d','o','o2','x','f','a','s'].every(k=>e[k]==null||e[k]in NEUMES)&&(e.ly==null||typeof e.ly==='string')&&(e.iso==null||isoOK(String(e.iso).replace('α','Μ'))))||(e.k==='m'&&(e.f==null||e.f in NEUMES)&&(e.s==null||'s'+e.s in NEUMES)&&(e.p==null||Number.isInteger(e.p)))||((e.k==='rest'||e.k==='bar'||e.k==='tp')&&e.id in NEUMES));
const blank=()=>({id:uid(),title:'',sub:'',mode:'p4',tempo:'',set:{sg:'typo'},items:[]}),file=()=>(D.title||'Παρτιτούρα').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'Παρτιτούρα';
let dl;const canDl=(async()=>{try{return window.claude?.use?await window.claude.use('downloads'):null}catch{return null}})().then(v=>dl=v);
async function save(name,data,type){const b=data instanceof Blob?data:new Blob([data],{type});
  if(window.claude?.use){await Promise.race([canDl,new Promise(r=>setTimeout(r,8000))]);if(!dl){toast('Η αποθήκευση αρχείου δεν είναι διαθέσιμη εδώ');return}
    try{await dl.save({filename:name,data:b});toast('Αποθηκεύτηκε')}catch(e){if(e.code!=='declined')toast(e.code==='host_unavailable'?'Άνοιξε τη σελίδα στον browser για να αποθηκεύσεις το αρχείο':'Το αρχείο δεν αποθηκεύτηκε. Δοκίμασε ξανά.')}return}
  if(/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1&&navigator.canShare){const f=new File([b],name,{type:b.type});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}}
  const u=URL.createObjectURL(b),a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000)}
$('pdf').onclick=async()=>{if(!D.items.length){toast('Η παρτιτούρα είναι κενή');return}$('pdf').disabled=true;try{await ready(D);await save(file()+'.pdf',await makePDF(D))}catch(e){console.error(e);toast('Το PDF δεν φτιάχτηκε. Δοκίμασε ξανά.')}$('pdf').disabled=false};
const vv=window.visualViewport,fit=()=>{document.documentElement.style.setProperty('--h',(vv?vv.height:innerHeight)+'px');if(vv&&vv.offsetTop)scrollTo(0,0);draw()};
booted.then(()=>{open(lib.cur);let rz;new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(draw,60)}).observe($('view'));vv?.addEventListener('resize',fit);document.body.dataset.ready=1});
for(const[t,w]of[[document,'visibilitychange'],[window,'pagehide']])t.addEventListener(w,()=>{if(libT&&(w==='pagehide'||document.hidden))libSave()});
}
