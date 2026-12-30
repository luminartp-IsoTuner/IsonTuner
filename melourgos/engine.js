'use strict';
/* ---------- music data ---------- */
const NOTE=['Νη','Πα','Βου','Γα','Δι','Κε','Ζω'],LK=['L_ni','L_pa','L_vou','L_ga','L_di','L_ke','L_zo'];
const mod=(a,n)=>((a%n)+n)%n;
const noteName=p=>{const n=NOTE[mod(p,7)];return p<0?n.toLowerCase():p>=6?n+'΄':n};
// how many steps every quantity sign moves; compound signs have one number per note
const STEPS={ison:[0],oligon:[1],petasti:[1],kentimata:[1],apostrofos:[-1],yporroi:[-1,-1],elafron:[-2],chamili:[-4],
oligonIson:[0],petastiIson:[0],oligonKentimata:[1,1],oligonKentimataAbove:[1,1],oligonKentimataBelow:[1,1],
oligonKentimaBelow:[2],oligonKentimaMiddle:[2],petastiOligon:[2],oligonKentimaAbove:[3],petastiKentima:[3],oligonYpsiliRight:[4],petastiYpsiliRight:[4],oligonYpsiliLeft:[5],petastiYpsiliLeft:[5],
oligonKentimaYpsiliRight:[6],petastiKentimaYpsiliRight:[6],oligonKentimaYpsiliMiddle:[7],petastiKentimaYpsiliMiddle:[7],oligonDoubleYpsili:[8],petastiDoubleYpsili:[8],oligonKentimataDoubleYpsili:[9],petastiKentimataDoubleYpsili:[9],oligonKentimaDoubleYpsiliLeft:[10],petastiKentimaDoubleYpsiliLeft:[10],
oligonKentimaMiddleKentimata:[2,1],oligonYpsiliRightKentimata:[4,1],oligonYpsiliLeftKentimata:[5,1],oligonYpsiliLeftKentimataKentima:[6,1],
oligonApostrofos:[-1],petastiApostrofos:[-1],runningElafron:[-1,-1],oligonRunningElafron:[-1,-1],petastiRunningElafron:[-1,-1],oligonYporroi:[-1,-1],petastiYporroi:[-1,-1],
oligonElafron:[-2],petastiElafron:[-2],elafronApostrofos:[-3],oligonElafronApostrofos:[-3],petastiElafronApostrofos:[-3],oligonChamili:[-4],petastiChamili:[-4],chamiliApostrofos:[-5],chamiliElafron:[-6],chamiliElafronApostrofos:[-7],doubleChamili:[-8],doubleChamiliApostrofos:[-9],doubleChamiliElafron:[-10],
oligonIsonKentimata:[0,1],isonApostrofos:[0,-1],oligonApostrofosKentimata:[-1,1],oligonYporroiKentimata:[-1,-1,1],oligonRunningElafronKentimata:[-1,-1,1],oligonElafronKentimata:[-2,1],oligonElafronApostrofosKentimata:[-3,1],oligonChamiliKentimata:[-4,1],
mix5:[-5,1],mix6:[-6,1],mix7:[-7,1],mix8:[-8,1],mix9:[-9,1],mix10:[-10,1]};
const MODES={
m1:{n:'Πρώτος, Πα',p:1,g:'dia'},m1k:{n:'Πρώτος, Κε',p:5,g:'dia'},m2:{n:'Δεύτερος, Δι',p:4,g:'soft',r:4},m2v:{n:'Δεύτερος, Βου',p:2,g:'soft',r:2},m3:{n:'Τρίτος, Γα',p:3,g:'enhd'},
m4:{n:'Τέταρτος, Βου',p:2,g:'dia'},m4pa:{n:'Τέταρτος, Πα',p:1,g:'dia'},m4p:{n:'Τέταρτος, Δι',p:4,g:'dia'},leg:{n:'Λέγετος, Βου',p:2,g:'dia'},
p1:{n:'Πλ. του πρώτου, Πα',p:1,g:'dia'},p2:{n:'Πλ. του δευτέρου, Πα',p:1,g:'hard',r:1},p2v:{n:'Πλ. του δευτέρου, Βου',p:2,g:'soft',r:2},vg:{n:'Βαρύς, Γα',p:3,g:'enhd'},vz:{n:'Βαρύς, Ζω',p:-1,g:'dia'},p4:{n:'Πλ. του τετάρτου, Νη',p:0,g:'dia'}};
const TEMPI={t1:'Βραδεία',t2:'Μέση',t3:'Μέτρια',t4:'Ταχεία',t5:'Χύμα',t6:'Αργόν και γοργόν',t7:'Χύμα παρεστιγμένο'};
const DIA=['D','A','Z','D','A','L','N','DD','AD','L','N','A','L','N','DD'];   // from low Δι to high Δι
const FTH={fthoraDiatonicNiLow:0,fthoraDiatonicPa:1,fthoraDiatonicVou:2,fthoraDiatonicGa:3,fthoraDiatonicDi:4,fthoraDiatonicKe:5,fthoraDiatonicZo:6,fthoraDiatonicNiHigh:7};
function signAt(p,st){
  if(st.g==='soft')return mod(p-st.r,2)?'SK':'SD';
  if(st.g==='hard')return mod(p-st.r,2)?'HD':'HP';
  if(st.g==='enh')return ['N',p>3?'DD':'D',p>3?'AD':'A'][mod(p-st.r,3)];
  let v=p+(st.s||0);
  if(st.g==='enhd'){const m=mod(v,7);if(m===2||m===6)return'N';if(m===0)return'D'}
  while(v<-3)v+=7;while(v>11)v-=7;return DIA[v+3]}
function afterFthora(f,p,st){
  if(f in FTH){const s=FTH[f]-p;return{g:'dia',s:mod(s,7)?s:0}}
  switch(f){case'fthoraSoftChromaticDi':return{g:'soft',r:p};case'fthoraSoftChromaticKe':return{g:'soft',r:p-1};
    case'fthoraHardChromaticPa':return{g:'hard',r:p};case'fthoraHardChromaticDi':return{g:'hard',r:p-1};case'fthoraEnharmonic':return{g:'enh',r:p}}
  return st}
/** the note after every item, and the genus that holds there */
function walk(doc){const m=MODES[doc.mode]||MODES.p4;let p=m.p,st={g:m.g,r:m.r};return doc.items.map(e=>{if(e.k==='n'){for(const d of STEPS[e.g]||[])p+=d;if(e.f)st=afterFthora(e.f,/unningElafron$/.test(e.g)?p+1:p,st)}else if(e.k==='m'&&e.f)st=afterFthora(e.f,e.p??p,st);return{p,st}})}

/* ---------- spelling hints, after the «106 κανόνες ορθογραφίας» ---------- */
const down=e=>e&&e.k==='n'&&STEPS[e.g][0]<0,one=e=>!e.t&&!e.d,isPet=e=>e.g.startsWith('petasti');
function hint(items,i){const e=items[i];if(!e||e.k!=='n')return'';
  const nx=[];for(let j=i+1;j<items.length&&nx.length<2;j++)if(items[j].k==='n')nx.push(items[j]);else if(items[j].k==='rest')break;
  const [a,b]=nx,twoDown=down(a)&&(STEPS[a.g].length>1||down(b));
  if(isPet(e)&&a&&!down(a))return'Μετά την πεταστή ακολουθεί κατιόν (κανόνας 1)';
  if(isPet(e)&&one(e)&&down(a)&&down(b)&&STEPS[a.g].length===1&&one(a)&&!a.o&&!a.v&&!b.o&&!b.v)return'Πριν από δύο κατιόντα μπαίνει συνήθως ψηφιστόν, όχι πεταστή (κανόνας 1)';
  if(e.x==='psifiston'&&a&&!twoDown)return'Μετά το ψηφιστόν ακολουθούν τουλάχιστον δύο κατιόντα (κανόνας 5)';
  let own=!!e.ly;if(own){const q=items.slice(0,i).reverse().find(z=>z.ly),h=q&&splitHeld(q.ly);if(h&&(plain(e.ly).startsWith(h.vow)))own=false}
  if(own&&(e.g==='kentimata'))return'Τα κεντήματα δεν έχουν δική τους συλλαβή, εκτός από τα κρατήματα (κανόνας 22)';
  if(own&&(e.g==='yporroi'))return'Η υπορροή δεν έχει δική της συλλαβή, εκτός από τα κρατήματα (κανόνας 100)';
  if(e.o&&/^(gorgon|digorgon|trigorgon)/.test(e.o)&&(isPet(e)||(e.x==='psifiston'&&!/Kentimata/.test(e.g))))return'Το γοργόν δεν γράφεται σε πεταστή ή σε ψηφιστόν (κανόνας 51)';
  if(e.x==='antikenoma'){const q=items.slice(0,i).reverse().find(z=>z.k==='n');if(q&&q.x==='antikenoma')return'Δύο συνεχόμενοι χαρακτήρες δεν έχουν αντικένωμα (κανόνας 8)'}
  return''}

/* ---------- ison (Ευθυμιάδης, κεφ. Κ΄): capitals for the middle octave, small letters for the low one, Μ (μαζί) = sing the melody ---------- */
const ISO_UP={'Ν':0,'Π':1,'Β':2,'Γ':3,'Δ':4,'Κ':5,'Ζ':6},ISO_LOW={'π':-6,'β':-5,'γ':-4,'δ':-3,'κ':-2,'ζ':-1};
const isoOK=v=>typeof v==='string'&&/^([ΝΠΒΓΔΚΖπβγδκζΜ])(\.[πβγδκζ])?$/.test(v);
/** the notes that the ison-holders sing at item i; without a mark they hold the base of the mode */
function isonAt(doc,i,st){let v='';for(let j=Math.min(i,doc.items.length-1);j>=0;j--)if(doc.items[j].iso){v=doc.items[j].iso;break}
  const m=MODES[doc.mode]||MODES.p4,here=st[i]?.p??m.p,one=c=>c==='Μ'?here:ISO_UP[c]??ISO_LOW[c];
  return{mark:v,notes:v?v.split('.').map(one):[m.p],follow:v[0]==='Μ'}}
const GEN={dia:[0,12,22,30,42,54,64],soft:[0,8,22,30,42,50,64],hard:[8,12,18,38,42,54,60],enh:[0,12,24,30,42,54,60]};
const moria=(p,g)=>(GEN[g]||GEN[g==='enhd'?'enh':'dia'])[mod(p,7)]+72*Math.floor(p/7);

/* ---------- a held syllable goes on with its vowel, and its last consonant waits for the last sign: προς → προ ο ος ---------- */
function splitHeld(s){const L=[...s],P=L.map(plain),V=i=>'αεηιουω'.includes(P[i]);let i=0;while(i<L.length&&!V(i))i++;if(i>=L.length)return null;
  const mk=(k,re)=>re.test((L[k]||'').normalize('NFD')),pair=(P[i]||'')+(P[i+1]||''),bare=!mk(i+1,/\u0308/)&&!mk(i,/[\u0300\u0301\u0342\u0313\u0314]/);
  if(bare&&/^(αι|ει|οι|υι|ου)$/.test(pair))return{first:L.slice(0,i+2).join(''),vow:P[i]+P[i+1],coda:L.slice(i+2).join('')};
  if(bare&&/^(αυ|ευ|ηυ)$/.test(pair)){const m=L[i+1].normalize('NFD').slice(1);return{first:L.slice(0,i).join('')+(L[i]+m).normalize('NFC'),vow:P[i],coda:'υ'+L.slice(i+2).join('')}}
  return{first:L.slice(0,i+1).join(''),vow:P[i],coda:L.slice(i+1).join('')}}
/** what is printed under every item */
// no accents or breathings under the signs: the melody carries the stress. Only the diaeresis stays
const bareText=s=>s.normalize('NFD').replace(/[\u0300-\u0307\u0309-\u036f]/g,'').normalize('NFC');
function lyrics(doc){const o=heldLyrics(doc);return doc.set?.tones?o:o.map(bareText)}
function heldLyrics(doc){const I=doc.items,out=I.map(e=>e.ly||'');if((doc.set?.cont??1)===0)return out;
  for(let i=0;i<I.length;i++){if(!I[i].ly)continue;const h=splitHeld(I[i].ly);if(!h)continue;const run=[],ends=/[.,;·:!]\s*$/.test(I[i].ly);
    for(let j=i+1;j<I.length;j++){const e=I[j];if(e.k==='n'){if(e.ly)break;run.push(j)}else if((e.k==='rest'&&e.id!=='breath')||(e.k==='m'&&ends))break}
    if(!run.length)continue;out[i]=h.first;run.forEach((j,n)=>out[j]=h.vow+(n===run.length-1?h.coda:''))}
  return out}

/* ---------- building one neume with everything on it ---------- */
const SB=10;let THICK=0;   // extra pen thickness, so that signs keep their distance
class Sky{constructor(){this.t=new Map;this.b=new Map;this.x0=1e9;this.x1=-1e9}
  add(id,x,y){const g=NEUMES[id],o=Math.round(x/SB);g[4].forEach((t,i)=>{if(t==null)return;const k=o+i,b=g[5][i];this.t.set(k,Math.min(this.t.get(k)??1e9,t+y));this.b.set(k,Math.max(this.b.get(k)??-1e9,b+y))});this.x0=Math.min(this.x0,x);this.x1=Math.max(this.x1,x+g[0])}
  get top(){return Math.min(...this.t.values())}get bot(){return Math.max(...this.b.values())}
  /** y that puts sign id over (or under) what is there already, `gap` away */
  fit(id,x,up,gap=26){gap+=THICK;const g=NEUMES[id],o=Math.round(x/SB);let y=up?1e9:-1e9;
    g[4].forEach((t,i)=>{if(t==null)return;for(let d=-2;d<=2;d++){const k=o+i+d;if(up){const v=this.t.get(k);if(v!=null)y=Math.min(y,v-gap-g[5][i])}else{const v=this.b.get(k);if(v!=null)y=Math.max(y,v+gap-t)}}});
    return Math.abs(y)>1e8?(up?this.top-gap-g[2]:this.bot+gap-g[1]):y}}
// where the time signs sit on compound signs (part of the width)
const AX={oligonKentimaAbove:.2,petastiKentima:.2,oligonKentimaYpsiliRight:.2,oligonYpsiliRight:.42,oligonYpsiliLeft:.62,oligonKentimata:.36,oligonKentimaMiddle:.4,oligonIsonKentimata:.36,runningElafron:.68,oligonApostrofosKentimata:.28,oligonElafronKentimata:.34,oligonChamiliKentimata:.32};
const GX={oligonKentimaAbove:.78,oligonYpsiliRight:.4,oligonYpsiliLeft:.62,oligonIsonKentimata:.88,oligonApostrofosKentimata:.78,oligonElafronKentimata:.87,oligonElafronApostrofosKentimata:.87,oligonChamiliKentimata:.87,oligonYpsiliRightKentimata:.36,oligonYpsiliLeftKentimata:.62,oligonYporroiKentimata:.72,oligonKentimaMiddleKentimata:.42,runningElafron:.22,oligonRunningElafron:.12};
const SIMPLE=['ison','kentimata','oligon','apostrofos','elafron'];
const TWO=/^oligon.+Kentimata$/,LX=e=>/Chamili|Elafron/.test(e.g)&&!/Running/.test(e.g)?.32:/Kentima[A-Z]|Ypsili/.test(e.g)?.34:.24;
function gorgonUp(e,next){if(e.o2)return true;if(e.gp==='u')return true;if(e.gp==='d')return false;
  if(!SIMPLE.includes(e.g)||e.x)return true;const n=next&&next.k==='n'?next:null;if(!n)return false;
  if(n.v||n.x==='antikenoma'||isPet(n))return true;
  return e.g==='apostrofos'&&(n.g==='apostrofos'||n.g==='runningElafron')}
function buildNeume(e,next){const parts=[],sky=new Sky,put=(id,x,y,r)=>{parts.push({id,x,y,r});sky.add(id,x,y)};
  const w=NEUMES[e.g][0];let main=0;put(e.g,0,0,'q');const wd=id=>NEUMES[id][0],c=w/2,at=(id,cx,up,r,gap)=>{const x=cx-wd(id)/2;put(id,x,sky.fit(id,x,up,gap),r)};
  if(e.d)at(e.d,c,false,'d',30);
  if(e.x)at(e.x,c+(e.x==='psifiston'?20:e.x==='heteron'?70:0),false,'x',24);
  if(e.t){const pet=isPet(e),up=e.tp?e.tp==='u':!pet;at('klasmaAbove',w*(up?(AX[e.g]??.5):.5),up,'t',26)}
  const gu=e.o&&gorgonUp(e,next);
  if(e.o){const cx=w*(e.o2?LX(e):gu?(GX[e.g]??.5):.5)+30;at(e.o,cx,gu,'o',34);if(e.n3){const x=cx-wd(e.o)/2-wd('tri')-20,g=NEUMES[e.o],p=parts[parts.length-1];put('tri',x,p.y+(gu?g[1]+60:g[2])-(gu?NEUMES.tri[1]:NEUMES.tri[2]),'o')}}
  if(e.o2)at(e.o2,w*.82+30,true,'o',34);
  if(e.f)at(e.f,w*.5,e.fp!=='d','f',34);
  if(e.a)at(e.a,w*.5,e.ap!=='d','a',34);
  if(e.s)at(e.s,w*.5,true,'s',34);
  if(e.v){const vw=wd('vareia');put('vareia',-vw-26,0,'v')}
  const nt=sky.top;
  return{parts,iso:e.iso?{s:e.iso,y:nt-46}:null,x0:sky.x0,x1:sky.x1,top:e.iso?nt-46-170:nt,bot:sky.bot,c:main+c}}
function buildMartyria(p,sg,f){const parts=[],sky=new Sky,put=(id,x,y)=>{parts.push({id,x,y,r:'m'});sky.add(id,x,y)};
  const L=LK[mod(p,7)],g=NEUMES[L],s=NEUMES['s'+sg],low=p<=-2;put(L,-g[0]/2,0);
  if(p>=6)put('prime',g[0]/2+18,g[1]-8-NEUMES.prime[1]);
  if(low)put('s'+sg,-s[0]/2,g[1]-22-s[2]);else put('s'+sg,-s[0]/2,g[2]+22-s[1]);
  const m=(sky.top+sky.bot)/2-10;if(f)put(f,-NEUMES[f][0]/2,sky.fit(f,-NEUMES[f][0]/2,true,24));for(const q of parts)q.y-=m;return{parts,x0:sky.x0,x1:sky.x1,top:sky.top-m,bot:sky.bot-m,c:0}}
function buildOther(id){const g=NEUMES[id];return{parts:[{id,x:0,y:0,r:'z'}],x0:0,x1:g[0],top:g[1],bot:g[2],c:g[0]/2}}

function buildTempo(id){const g=NEUMES[id],k=1,y=-g[2]*k+40;return{parts:[{id,x:0,y,r:'z',k}],x0:0,x1:g[0]*k,top:y+g[1]*k,bot:y+g[2]*k,c:g[0]*k/2}}
/* ---------- page layout: everything in mm, the same for screen and PDF ---------- */
const PAPER={A4:[210,297,16],A5:[148,210,11]};
const DEF={size:100,lyr:100,gap:100,line:100,bold:0,slant:0,paper:'A4',cont:1,tones:0,hints:1,tit:100,inz:100,ft:'didot',fl:'didot',ini:'',orn:'',sg:''};
/* hands: the same signs in another writing */
const HANDS={'':{n:'Βασική',L:NEUMES},typo:{n:'Τυπογραφική'},agio:{n:'Αγιορείτικη'},cheir:{n:'Χειρόγραφη'},lepti:{n:'Λεπτή'},kalami:{n:'Καλάμι'},palaia:{n:'Παλαιά έντυπα'},strongyli:{n:'Στρογγυλή'}};
function SIGNS(n,L){HANDS[n].L=L}
const setHand=n=>{const h=HANDS[n]?.L?n:'';window.NEUMES=HANDS[h].L;return h};
/* faces: our own, the free ones, and the user's own files (u:…), which stay on the device */
const FACES={didot:{L:LETTERS,n:'GFS Didot'},neohel:{n:'GFS Neohellenic'},cardo:{n:'Cardo'},garam:{n:'EB Garamond'},titloi:{n:'IsoTuner Τίτλοι',k:1.2,caps:1},megalo:{n:'IsoTuner Μεγαλογράμματη',k:1.05,caps:1},ini1:{n:'Αρχικά σε πλαίσιο',only:'ini'},ini2:{n:'Αρχικά με κλήμα',only:'ini'},orn:{n:'',only:'orn'}};
function FACE(n,L){FACES[n].L=L;FACES[n].m=null}
/** glyph of a letter in a face: the letter itself, then without polytonic marks, then the capital, then Didot */
function GL(ft,ch){const F=FACES[ft],B=F&&(F.L||F.src)?F:FACES.didot,M=B.m||(B.m=new Map);let r=M.get(ch);if(r)return r;
  const get=c=>B.src?B.src(c):B.L[c],d=ch.normalize('NFD'),b=d[0],tries=[ch,ch.normalize('NFC'),/[\u0301\u0342]/.test(d)?(b+'\u0301').normalize('NFC'):b,b,b==='ς'?'σ':b,b.toUpperCase()];
  for(const c of tries)if(r=get(c))break;r=r||LETTERS[ch]||LETTERS[ch.normalize('NFC')]||LETTERS['·'];M.set(ch,r);return r}
const FK=ft=>FACES[ft]?.L||FACES[ft]?.src?FACES[ft].k||1:1;
const textW=(s,z,ft)=>{let w=0;for(const ch of s)w+=GL(ft,ch)[0];return w*z/1000};
const _bb=new Map;function inkBox(d){let q=_bb.get(d);if(q)return q;let x=0,y=0,a=1e9,b=1e9,c=-1e9,e=-1e9;const re=/([Mlqcz])([^Mlqcz]*)/g,at=(u,v)=>{a=Math.min(a,u);c=Math.max(c,u);b=Math.min(b,v);e=Math.max(e,v)};let m;while(m=re.exec(d)){const n=m[2].trim()?m[2].trim().split(/[ ,]+/).map(Number):[],k={M:2,l:2,q:4,c:6}[m[1]];if(!k)continue;if(m[1]==='M'){x=n[0];y=n[1];at(x,y);continue}for(let i=0;i<n.length;i+=k){x+=n[i+k-2];y+=n[i+k-1];at(x,y)}}q=[a,b,c,e];_bb.set(d,q);return q}
/** faces that a score asks for */
const wants=doc=>{const S={...DEF,...doc.set};return[S.ft,S.fl,S.ini,S.orn&&'orn'].filter(Boolean)};
function layout(doc,opt={}){
  const S={...DEF,...doc.set};THICK=S.bold;setHand(S.sg);const paged=!opt.width,[pw,ph,mg0]=PAPER[S.paper],W=opt.width||pw,mg=opt.width?4:mg0,IW=W-2*mg,K=.0188*S.size/100,Z=5.1*S.lyr/100*FK(S.fl),GAP=3.1*S.gap/100;
  const st=walk(doc),LYR=lyrics(doc),pages=[];let pg={w:W,h:ph,ops:[]},y=mg;pages.push(pg);
  const op=o=>pg.ops.push(o),txt=(s,x,yy,z,al,ft)=>{const w=textW(s,z,ft);op({t:'x',s,x:al==='m'?x-w/2:al==='e'?x-w:x,y:yy,z,ft});return w},FL=S.fl,FT=S.ft;
  // heading
  if(doc.title){let z=8.2*S.tit/100*FK(FT);while(textW(doc.title,z,FT)>IW&&z>3.4)z-=.2;y+=z*(FACES[FT]?.caps?1.02:.95);txt(doc.title,W/2,y,z,'m',FT);y+=3.2}
  if(doc.sub){let z=4.2*FK(FL);while(textW(doc.sub,z,FL)>IW&&z>2.6)z-=.1;y+=4;txt(doc.sub,W/2,y,z,'m',FL);y+=1.6}
  if(S.orn&&FACES.orn.L?.[S.orn]){const g=FACES.orn.L[S.orn],b=inkBox(g[1]),z=Math.min(IW*.52,86)/g[0]*1000;y+=2.6-b[1]*z/1000;op({t:'x',s:S.orn,x:W/2-g[0]*z/2000,y,z,ft:'orn'});y+=b[3]*z/1000+1.6}
  if(doc.mode&&NEUMES[doc.mode]){const g=NEUMES[doc.mode],k=.042*Math.min(1,S.size/100),w=g[0]*k,tp=doc.tempo&&NEUMES[doc.tempo],h=Math.max(-g[1]*k,tp?(tp[2]-tp[1])*.026:0);y+=h+3;op({t:'g',id:doc.mode,x:W/2-w/2,y,k,i:-1});if(tp)op({t:'g',id:doc.tempo,x:W-mg-tp[0]*.026,y:y-tp[2]*.026+1,k:.026,i:-1});y+=g[2]*k+5.5}
  // boxes
  // the big initial: on the signs marked with `big`, or on the first syllable
  const big=new Set;if(S.ini&&(FACES[S.ini]?.L||FACES[S.ini]?.src)){doc.items.forEach((e,i)=>{if(e.big&&LYR[i])big.add(i)});if(!big.size){const i=doc.items.findIndex((e,i)=>e.k==='n'&&LYR[i]);if(i>=0)big.add(i)}}
  const capOf=i=>{const c=plain([...LYR[i]][0]).replace('σ','ς').replace('ς','σ').toUpperCase(),g=GL(S.ini,c),b=inkBox(g[1]),fr=FACES[S.ini].only==='ini',h=(S.ini==='ini1'?17:S.ini==='ini2'?21:13.5)*S.inz/100,z=h/((b[3]-b[1])||700)*1000;return{c,z,h,w:(b[2]-b[0])*z/1000+2.2,dx:-b[0]*z/1000,dy:b[3]*z/1000,fr}};
  const B=doc.items.map((e,i)=>{let b;if(e.k==='n')b=buildNeume(e,doc.items.slice(i+1).find(q=>q.k==='n'));
    else if(e.k==='m'){const p=e.p??st[i].p;b=buildMartyria(p,e.s||signAt(p,st[i].st),e.f)}
    else if(e.k==='br')return{i,e,br:1};else b=e.k==='tp'?buildTempo(e.id):buildOther(e.id);
    const cap=big.has(i)?capOf(i):null,ly=e.k==='n'?(cap?[...LYR[i]].slice(1).join('').normalize('NFC'):LYR[i]):'',lw=ly?textW(ly,Z,FL):0,l=Math.max((b.c-b.x0)*K,lw/2),r=Math.max((b.x1-b.c)*K,lw/2);return{i,e,b,l,r,w:l+r,lw,ly,cap}});
  // lines: a martyria, a rest or a barline never starts one
  const lines=[];let cur=[],cw=0;const flush=end=>{if(cur.length)lines.push({c:cur,end});cur=[];cw=0};
  const units=[];for(const q of B){const u=units[units.length-1];if(!q.br&&u&&!u.br&&(q.e.k==='m'||q.e.k==='bar'||q.e.id==='breath'))u.q.push(q);else units.push({q:[q],br:q.br})}
  for(const u of units){if(u.br){cur.push(u.q[0]);flush(true);continue}const cp=u.q.find(q=>q.cap);if(cp){if(cur.length)flush(true);cw=cp.cap.w}const w=u.q.reduce((s,q)=>s+q.w,0)+GAP*(u.q.length-1);if(cur.length&&cw+GAP+w>IW)flush(false);cw+=(cur.length?GAP:0)+w;cur.push(...u.q)}
  flush(true);
  for(const L of lines){const c=L.c.filter(q=>!q.br);if(!c.length){y+=6;continue}
    let top=-120,bot=70;for(const q of c){top=Math.min(top,q.b.top-(q.e.y?130:0),(c[c.indexOf(q)-1]?.e.y)?q.b.top-130:0);bot=Math.max(bot,q.b.bot)}
    const ly=bot*K+Z*.98,hasL=c.some(q=>q.lw||q.cap),cap=c.find(q=>q.cap)?.cap,dn=hasL?ly+Z*.3+(cap?.fr?1.2:0):bot*K,up=Math.max(-top*K,cap?cap.h-ly-(cap.fr?1.2:0):0),h=up+dn,CW=cap?cap.w:0;
    if(paged&&y+h>ph-mg&&pg.ops.length){pg={w:W,h:ph,ops:[]};pages.push(pg);y=mg}
    const y0=y+up,nat=CW+c.reduce((s,q)=>s+q.w,0),gaps=c.length-1;let g=GAP;const full=(IW-nat)/Math.max(1,gaps);if(gaps&&(!L.end||full<GAP*1.25))g=full;
    let x=mg+(L.end&&g===GAP&&!lines.some(z=>!z.end)?Math.max(0,(IW-nat-GAP*gaps)/2):0);const LY=y0+ly;if(cap){op({t:'x',s:cap.c,x:x+cap.dx,y:LY+(cap.fr?1.2:0)-cap.dy,z:cap.z,ft:S.ini});x+=CW}
    for(const q of c){const ox=x+q.l-q.b.c*K;q.x=x;op({t:'h',i:q.i,x:x-g*.5,y:y0-up-1,w:q.w+g,h:h+2});
      q.cx=x+q.l;
      for(const p of q.b.parts){const o={t:'g',id:p.id,x:ox+p.x*K,y:y0+p.y*K,k:K*(p.k||1),i:q.i,yb:p.y*K,r:p.r};op(o);if(p.id==='heteron')q.het=o}
      if(q.e.k==='n'){const pv=c[c.indexOf(q)-1]&&c.slice(0,c.indexOf(q)).reverse().find(z=>z.e.k==='n');
        if(pv?.het){const w=NEUMES.heteron[0]*K,a=pv.cx-(pv.b.x1-pv.b.x0)*K*.25,d=q.cx+1-a;if(d>w*.7&&d<w*2.6){pv.het.x=a;pv.het.sx=d/w}}
        if(pv?.e.y){const g=NEUMES.yfenAbove,w=g[0]*K,d=q.cx-pv.cx,ty=Math.min(pv.b.top,q.b.top);op({t:'g',id:'yfenAbove',x:pv.cx,y:y0+(ty-24-g[2])*K,k:K,sx:d/w,i:pv.i,yb:0,r:'m'})}}
      if(q.b.iso){const z=235*K,w=textW(q.b.iso.s,z);op({t:'x',s:q.b.iso.s,x:x+q.l-w/2,y:y0+q.b.iso.y*K,z,i:q.i,b:1})}
      if(q.ly)op({t:'x',s:q.ly,x:x+q.l-q.lw/2,y:LY,z:Z,i:q.i,ft:FL});
      x+=q.w+g}
    y+=h+3.4*S.line/100+1.2}
  if(!paged)pg.h=y+10;
  pages.forEach((p,i)=>{if(paged&&pages.length>1){const s=String(i+1),w=textW(s,3.6);p.ops.push({t:'x',s,x:W/2-w/2,y:ph-mg*.5,z:3.6})}});
  return{pages,S,st}}

/* ---------- PDF: own small writer, every sign is a vector ---------- */
const num=v=>String(+v.toFixed(3));
function pathOps(d){let o='',x=0,y=0;const re=/([Mlqcz])([^Mlqcz]*)/g;let m;
  while(m=re.exec(d)){const c=m[1],a=m[2].trim()?m[2].trim().split(/[ ,]+/).map(Number):[];
    if(c==='M'){x=a[0];y=a[1];o+=`${x} ${-y} m\n`}
    else if(c==='l')for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o+=`${x} ${-y} l\n`}
    else if(c==='q')for(let i=0;i<a.length;i+=4){const cx=x+a[i],cy=y+a[i+1],ex=x+a[i+2],ey=y+a[i+3];o+=[x+(cx-x)*2/3,-(y+(cy-y)*2/3),ex+(cx-ex)*2/3,-(ey+(cy-ey)*2/3),ex,-ey].map(v=>+v.toFixed(1)).join(' ')+' c\n';x=ex;y=ey}
    else if(c==='c')for(let i=0;i<a.length;i+=6){o+=[x+a[i],-(y+a[i+1]),x+a[i+2],-(y+a[i+3]),x+a[i+4],-(y+a[i+5])].join(' ')+' c\n';x+=a[i+4];y+=a[i+5]}
    else o+='h\n'}
  return o}
async function deflate(s){const b=new TextEncoder().encode(s);if(typeof CompressionStream==='undefined')return[b,''];
  const r=new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate')));return[new Uint8Array(await r.arrayBuffer()),'/Filter/FlateDecode']}
async function makePDF(doc){const{pages,S}=layout(doc),NE=NEUMES,U=72/25.4,objs=[],enc=new TextEncoder(),names=new Map,add=v=>objs.push(v);
  add(null);add(null);   // 1 catalog, 2 pages
  const bold=S.bold,use=async(key,d,stroke)=>{if(!names.has(key)){const n='F'+names.size;names.set(key,[n,0]);const[b,f]=await deflate((stroke?`${stroke} w 1 j `:'')+pathOps(d)+(stroke?'B*':'f*'));names.get(key)[1]=add([`<</Type/XObject/Subtype/Form/BBox[-3000 -3000 6000 6000]${f}/Length ${b.length}>>`,b])}return names.get(key)[0]};
  const kids=[],tan=Math.tan(S.slant*Math.PI/180);
  for(const p of pages){let s='0 g 0 G\n';const Y=v=>num((p.h-v)*U),used=new Set;
    for(const o of p.ops){if(o.t==='g'){const n=await use('g'+o.id,NE[o.id][3],o.i<0?0:bold);used.add(n);const k=o.k*U,sl=o.i<0||o.r==='m'?0:tan;s+=`q ${num(k*(o.sx||1))} 0 ${num(k*sl)} ${num(k)} ${num((o.x-(o.yb||0)*sl)*U)} ${Y(o.y)} cm /${n} Do Q\n`}
      else if(o.t==='x'){let x=o.x;for(const ch of o.s){const L=GL(o.ft,ch);if(L[1]){const n=await use((o.b?'b':'t')+(FACES[o.ft]?.L||FACES[o.ft]?.src?o.ft:'didot')+'/'+ch,L[1],o.b?22:0);used.add(n);const k=o.z/1000*U;s+=`q ${num(k)} 0 0 ${num(k)} ${num(x*U)} ${Y(o.y)} cm /${n} Do Q\n`}x+=L[0]*o.z/1000}}
      else if(o.t==='l')s+=`${num(o.w*U)} w ${num(o.x1*U)} ${Y(o.y)} m ${num(o.x2*U)} ${Y(o.y)} l S\n`}
    const[b,f]=await deflate(s),c=add([`<<${f}/Length ${b.length}>>`,b]);const res=[...names.values()].filter(v=>used.has(v[0])).map(v=>`/${v[0]} ${v[1]} 0 R`).join('');
    kids.push(add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${num(p.w*U)} ${num(p.h*U)}]/Contents ${c} 0 R/Resources<</XObject<<${res}>>>>>>`))}
  objs[0]='<</Type/Catalog/Pages 2 0 R>>';objs[1]=`<</Type/Pages/Count ${kids.length}/Kids[${kids.map(k=>k+' 0 R').join(' ')}]>>`;
  const hex='FEFF'+[...Array((doc.title||'').length)].map((_,i)=>doc.title.charCodeAt(i).toString(16).padStart(4,'0')).join('').toUpperCase(),info=add(`<</Title<${hex}>/Producer(IsoTuner)>>`);
  const out=[];let len=0;const w=v=>{const b=typeof v==='string'?enc.encode(v):v;out.push(b);len+=b.length};const off=[];w('%PDF-1.5\n%\u00e2\u00e3\n');
  objs.forEach((o,i)=>{off.push(len);w(`${i+1} 0 obj\n`);if(Array.isArray(o)){w(o[0]+'\nstream\n');w(o[1]);w('\nendstream')}else w(o);w('\nendobj\n')});
  const x=len;w(`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${objs.length+1}/Root 1 0 R/Info ${info} 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(out,{type:'application/pdf'})}

/* ---------- Greek syllables ---------- */
const plain=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ');
const ONSET=new Set('βγ βδ βλ βρ γδ γκ γλ γν γρ δρ θλ θν θρ κλ κν κρ κτ μν μπ ντ πλ πν πρ πτ σβ σγ σθ σκ σλ σμ σν σπ στ σφ σχ τζ τμ τρ τσ φθ φλ φρ φχ χθ χλ χν χρ'.split(' '));
function syllables(word){const L=[...word],P=L.map(plain),isV=i=>'αεηιουω'.includes(P[i]),mk=(i,re)=>re.test(L[i].normalize('NFD')),nuc=[];
  for(let i=0;i<L.length;i++){if(!isV(i))continue;let j=i;if(i+1<L.length&&/^(αι|ει|οι|υι|ου|αυ|ευ|ηυ)$/.test(P[i]+P[i+1])&&!mk(i+1,/\u0308/)&&!mk(i,/[\u0300\u0301\u0342\u0313\u0314]/))j=i+1;nuc.push([i,j]);i=j}
  if(nuc.length<2)return[word];const cut=[0];
  for(let n=1;n<nuc.length;n++){const a=nuc[n-1][1]+1,b=nuc[n][0],k=[];for(let i=a;i<b;i++)if(/[α-ω]/.test(P[i]))k.push(i);let c;
    if(!k.length)c=b;else if(k.length===1)c=k[0];else c=ONSET.has(P[k[0]]+P[k[1]])?k[0]:k[1];cut.push(c)}
  return cut.map((c,i)=>L.slice(c,cut[i+1]).join(''))}
const splitText=t=>t.trim().split(/\s+/).filter(Boolean).flatMap(w=>/[-‐]/.test(w)?w.split(/[-‐]+/).filter(Boolean):syllables(w));
if(typeof module!=='undefined')module.exports={syllables,splitText,walk,signAt,noteName,layout,makePDF,MODES,STEPS,hint,lyrics};
