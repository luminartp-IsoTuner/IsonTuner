'use strict';
/* reads a PDF whose music is written with characters (papline.gr, BZ fonts) and turns it into scores */
const loadPdfJs=()=>window.pdfjsLib?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='pdf.min.js';s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc='pdf.worker.min.js';r()};s.onerror=j;document.head.append(s)});
/** every character of a page with its font, size and place (y grows downwards) */
async function pageChars(page){const ol=await page.getOperatorList(),O=pdfjsLib.OPS,out=[],H=page.view[3],X0=page.view[0];
  const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  let s={m:[1,0,0,1,0,0],f:null,z:1,cs:0,ws:0,hs:1,ld:0,rise:0,fm:null},st=[],tm=[1,0,0,1,0,0],lm=tm;
  const move=(x,y)=>{lm=mul(lm,[1,0,0,1,x,y]);tm=lm},font=id=>{const o=page.commonObjs.has(id)?page.commonObjs.get(id):page.objs.has(id)?page.objs.get(id):null;return{n:(o?.name||'').replace(/^[A-Z]{6}\+/,''),fm:o?.fontMatrix||[.001,0,0,.001,0,0],v:o?.vertical}};
  for(let i=0;i<ol.fnArray.length;i++){const a=ol.argsArray[i];switch(ol.fnArray[i]){
    case O.save:st.push({...s});break;case O.restore:if(st.length)s=st.pop();break;case O.transform:s.m=mul(s.m,a);break;
    case O.paintFormXObjectBegin:st.push({...s});if(a[0])s.m=mul(s.m,a[0]);break;case O.paintFormXObjectEnd:if(st.length)s=st.pop();break;
    case O.beginText:tm=lm=[1,0,0,1,0,0];break;case O.setFont:s.f=font(a[0]);s.z=a[1];break;case O.setCharSpacing:s.cs=a[0];break;case O.setWordSpacing:s.ws=a[0];break;case O.setHScale:s.hs=a[0]/100;break;case O.setLeading:s.ld=-a[0];break;case O.setLeadingMoveText:s.ld=a[1];move(a[0],a[1]);break;
    case O.setTextRise:s.rise=a[0];break;case O.moveText:move(a[0],a[1]);break;case O.setTextMatrix:tm=lm=a.length===1?a[0]:a;break;case O.nextLine:move(0,s.ld);break;
    case O.showText:{if(!s.f)break;for(const g of a[0]){if(typeof g==='number'){tm=mul(tm,[1,0,0,1,-g/1000*s.z*s.hs,0]);continue}if(!g)continue;const w=(g.width*s.f.fm[0]*s.z+s.cs+(g.isSpace?s.ws:0))*s.hs,q=mul(s.m,mul(tm,[1,0,0,1,0,s.rise])),k=Math.hypot(q[0],q[1]);
      out.push({f:s.f.n,u:g.unicode||'',x:q[4]-X0,y:H-q[5],w:g.width*s.f.fm[0]*s.z*k*s.hs,z:Math.abs(s.z)*k});tm=mul(tm,[1,0,0,1,w,0])}}}}
  out.img=ol.fnArray.some(f=>f===O.paintImageXObject||f===O.paintImageMaskXObject||f===O.paintInlineImageXObject||f===O.paintJpegXObject);return out}
const HEADMODE=c=>c.includes('28')?'vg':c.includes('7e')?(c.includes('36')?'p4':c.includes('37')?'p1':'p2'):c.includes('2a')?'m2':c.includes('37')?'m1':c.includes('36')?(c.includes('5b')?'m4pa':'m4p'):null;
const PAPTEMPO={'46':'t3','66':'t3','4a':'t6','6a':'t6','4c':'t5','6c':'t5','64':'t2'};
function readPage(C,unk){const has=(o,c)=>Array.isArray(o)?o.includes(c):!!o&&c in o,K=g=>PAPKEYS[g.f],quant=g=>has(K(g).Q,g.c)&&K(g).Q[g.c]!=='KENTIMA',sig=[],text=[],tempo=[];
  /* 1. signs, and the syllable of every group: MK2015 «_» closes a group */
  let grp={s:[],l:[]},marks=0;const end=()=>{const q=grp.s.find(quant);if(q){const l=grp.l.filter(c=>c.y==null||Math.abs(c.y-q.y)<14),t=l.map(c=>c.u.trim()).join('');if(t)q.ly=((q.ly||'')+t).replace(/[αβ][΄'’´ʹ]?χορ[όο]ς|χορ[όο]ς/u,'');if(l.some(c=>c.z>=22))q.ini=1}grp={s:[],l:[]}};
  for(const c of C){const o=c.u.codePointAt(0)||32;if(c.f==='MK2015'){if(c.u.includes('_')){marks++;end()}else if(c.u==='n')grp.l.push({u:'\ue281'});continue}
    if(c.f.startsWith('MKXronos')){const t=PAPTEMPO[(o&255).toString(16)];if(t)tempo.push({id:t,x:c.x+PAPDX(c),y:c.y});continue}
    if(PAPKEYS[c.f]){if(o===32||(o&255)===32)continue;const h=(o&255).toString(16).padStart(2,'0'),b=PAPINK[c.f]?.[h]||[0,0],g={f:c.f,c:h,y:c.y,x0:c.x+b[0]*c.z,x1:c.x+b[1]*c.z};sig.push(g);grp.s.push(g);continue}
    if(!c.u.trim())continue;text.push(c);if(c.z>=13&&/\p{L}|[,.;·:!’']/u.test(c.u))grp.l.push(c)}
  end();
  /* 2. lines of music */
  const Q=sig.filter(quant).sort((a,b)=>a.y-b.y),ys=[];for(const g of Q){const l=ys[ys.length-1];if(!l||g.y-l[l.length-1]>14)ys.push([g.y]);else l.push(g.y)}
  const L=ys.map(v=>v.reduce((a,b)=>a+b)/v.length);if(!L.length)return{lines:[],heads:[],text};
  const ln=y=>L.reduce((b,v,i)=>Math.abs(v-y)<Math.abs(L[b]-y)?i:b,0),I=L.map(()=>[]);
  for(const g of Q)I[ln(g.y)].push({k:'n',g:K(g).Q[g.c],ly:g.ly,ini:g.ini,x0:g.x0,x1:g.x1,c:(g.x0+g.x1)/2});
  /* 3. martyries */
  const isM=g=>['L','S','dots','prime'].some(k=>has(K(g)[k],g.c));
  L.forEach((y,i)=>{let m=null;for(const g of sig.filter(g=>isM(g)&&ln(g.y)===i&&Math.abs(y-g.y)<20).sort((a,b)=>a.x0-b.x0)){if(m&&g.x0-m.x1<5)m.x1=Math.max(m.x1,g.x1);else I[i].push(m={k:'m',q:{},x0:g.x0,x1:g.x1});const k=K(g);if(has(k.L,g.c))m.q.p=k.L[g.c];if(has(k.S,g.c))m.q.s=k.S[g.c];if(has(k.dots,g.c))m.q.d=1;if(has(k.prime,g.c))m.q.r=1}
    I[i]=I[i].filter(e=>{if(e.k!=='m')return true;const q=e.q;delete e.q;e.c=(e.x0+e.x1)/2;if(q.p==null)return false;if(q.s)e.s=q.d?({D:'DD',A:'AD',HP:'SD'}[q.s]||q.s):q.s;e.p=q.p+(q.r&&q.p<6?7:0);return true})});
  /* 4. everything small goes to the sign on which it is printed */
  const near=(A,x)=>A.reduce((b,e)=>{const d=e=>[Math.max(0,e.x0-x,x-e.x1),Math.abs(e.c-x)],p=d(b),q=d(e);return q[0]<p[0]||(q[0]===p[0]&&q[1]<p[1])?e:b});
  const heads=[];
  for(const g of sig){const k=K(g),c=g.c,i=ln(g.y),cx=(g.x0+g.x1)/2;if(has(k.head,c)){let h=heads.find(h=>Math.abs(h.y-g.y)<12);if(!h)heads.push(h={y:g.y,c:[]});h.c.push(c);continue}
    if(Math.abs(L[i]-g.y)>20)continue;const N=I[i].filter(e=>e.k==='n');
    if(has(k.bar,c)){I[i].push({k:'bar',id:'barlineSingle',c:cx});continue}if(has(k.rest,c)){I[i].push({k:'rest',id:k.rest[c],c:k.rest[c]==='breath'?g.x0+6:cx});continue}
    if(has(k.v,c)){const r=N.filter(e=>e.x0>=g.x0);if(r.length)r.reduce((a,b)=>b.x0<a.x0?b:a).v=1;continue}
    if(has(k.Q,c)&&k.Q[c]==='KENTIMA'){const e=N.reduce((a,b)=>Math.abs(b.x1-g.x0)<Math.abs(a.x1-g.x0)?b:a);e.g={oligon:'oligonKentimaMiddle',oligonKentimataAbove:'oligonKentimaMiddleKentimata',oligonYpsiliLeftKentimata:'oligonYpsiliLeftKentimataKentima'}[e.g]||e.g;continue}
    let hit=has(k.Q,c)||isM(g);
    for(const a of'xdtoasf'){if(!has(k[a],c))continue;hit=true;const v=k[a][c],e=v==='heteron'?near(N,g.x0+2):a==='f'?near(I[i].filter(z=>z.k==='n'||z.k==='m'),cx):(v==='omalon'||v==='antikenoma')&&c!=='7a'?near(N,g.x0+4):near(N,cx);if(a==='o'&&e.o&&TWO.test(e.g)){if(cx>e.ox)e.o2=v;else{e.o2=e.o;e.o=v}e.gp='u';continue}if(a==='o')e.ox=cx;e[a]=v;
      if(a==='o')e.gp=has(k.down,c)?'d':'u';if(a==='t')e.tp=c==='49'||c==='91'?'d':'u';if(a==='f'&&e.k==='n'&&has(k.fdown,c))e.fp='d';if(a==='a'&&has(k.adown,c))e.ap='d'}
    if(has(k.iso,c)){near(N,cx).iso=k.iso[c].replace('α','Μ');hit=true}
    if(has(k.yfen,c)){near(N,g.x0+3).y=1;hit=true}
    if(!hit&&!(g.f==='BZFthores'&&c==='36'))unk.n++}
  for(const t of tempo){const i=ln(t.y);if(Math.abs(L[i]-t.y)<20)I[i].push({k:'tp',id:t.id,c:t.x});else{const h=heads.find(h=>Math.abs(h.y-t.y)<14);if(h)h.t=t.id}}
  /* no groups in this PDF: syllables by place */
  if(!marks)L.forEach((y,i)=>{const N=I[i].filter(e=>e.k==='n');let w=null;const W=[];for(const t of text.filter(t=>t.z>=9&&t.y-y>2&&t.y-y<t.z*2.4).sort((a,b)=>a.x-b.x)){if(w&&t.x-w.x1<t.z*.12){w.s+=t.u;w.x1=t.x+t.w}else W.push(w={s:t.u,x0:t.x,x1:t.x+t.w})}for(const v of W){const e=near(N,(v.x0+v.x1)/2);e.ly=(e.ly||'')+v.s}});
  return{lines:I.map((v,i)=>({y:L[i],items:v.sort((a,b)=>a.c-b.c)})),heads:heads.filter(h=>HEADMODE(h.c)),text}}
const PAPDX=c=>-c.z*.1;
async function importPDF(buf,tick){await loadPdfJs();const pdf=await pdfjsLib.getDocument({data:buf,isEvalSupported:false,disableFontFace:true,useSystemFonts:false}).promise,unk={n:0},fonts=new Set,docs=[];let chars=0,cur=null,poem=[],img=0,known=0;
  const strip=e=>{const o={};for(const k of['k','g','ly','p','s','id','x','d','t','tp','o','o2','gp','a','ap','f','fp','v','iso','y'])if(e[k]!=null&&e[k]!=='')o[k]=e[k];return o};
  const start=(pg,mode,t,sub)=>{cur={page:pg,doc:{title:poemTitle(poem),sub:sub||'',mode:mode||'p4',tempo:t||'',set:{sg:'typo'},items:[]}};docs.push(cur);poem=[]};
  for(let i=1;i<=pdf.numPages;i++){if(tick?.(i,pdf.numPages))return null;const page=await pdf.getPage(i),C=await pageChars(page);page.cleanup();chars+=C.length;for(const c of C)if(c.f)fonts.add(c.f);
    if(C.img)img++;if(C.some(c=>PAPKEYS[c.f]))known++;if(i>=12&&!known&&img>=i-2){await pdf.destroy();return{docs:[],chars,scan:true,fonts:[],unknown:0}}const P=readPage(C,unk),hs=[...P.heads].sort((a,b)=>a.y-b.y);
    const words=lineWords(P.text.filter(c=>c.z>=10.5&&c.z<15.5)),small=lineWords(P.text.filter(c=>c.z<10.5&&c.z>5)),LY=P.lines.map(l=>l.y),music=y=>LY.some(l=>y-l>-26&&y-l<11);
    const ev=[...P.lines.map(l=>({y:l.y,l})),...hs.map(h=>({y:h.y,h})),...words.filter(w=>!music(w.y)).map(w=>({y:w.y,w}))].sort((a,b)=>a.y-b.y);
    for(const e of ev){if(e.w){poem.push(e.w.s);if(poem.length>40)poem.shift()}
      else if(e.h){const s=small.filter(w=>Math.abs(w.y-e.h.y)<70).sort((a,b)=>a.y-b.y)[0];start(i,HEADMODE(e.h.c),e.h.t,s?.s.length<60?s.s:'')}
      else{if(!cur)start(i);let n=0;for(const it of e.l.items){if(it.ini&&cur.doc.items.length&&!n)cur.doc.items.push({k:'br'});n++;cur.doc.items.push(strip(it))}poem=[]}}
    if(i%4===0)await new Promise(r=>setTimeout(r))}
  await pdf.destroy();
  for(const d of docs){const S=d.doc.items;d.n=S.filter(e=>e.k==='n').length;
    /* the martyries printed in the book test the reading; octave of each one: the nearest to the running note */
    let p=MODES[d.doc.mode].p,run=true;d.ok=d.all=0;for(const e of S){if(e.k==='n')for(const v of STEPS[e.g])p+=v;else if(e.k==='m'){const near=e.p+7*Math.round((p-e.p)/7);if(run){d.all++;if(mod(p-e.p,7)===0)d.ok++}if(Math.abs(near-p)<=3)e.p=near;p=e.p;run=true}}
    if(!d.doc.title)d.doc.title=joinSyl(S.filter(e=>e.ly).slice(0,14).map(e=>e.ly))}
  return{docs:docs.filter(d=>d.n>0),chars,scan:!known&&img>=pdf.numPages*.8,fonts:[...fonts].sort(),unknown:unk.n}}
function lineWords(T){const L=[];for(const c of[...T].sort((a,b)=>a.y-b.y||a.x-b.x)){let l=L.find(l=>Math.abs(l.y-c.y)<3);if(!l)L.push(l={y:c.y,c:[]});l.c.push(c)}
  return L.map(l=>{l.c.sort((a,b)=>a.x-b.x);let s='',x=null;for(const c of l.c){if(x!=null&&c.x-x>c.z*.14)s+=' ';s+=c.u;x=c.x+c.w}return{y:l.y,s:s.replace(/\s+/g,' ').trim()}})}
function poemTitle(p){let s=p.join(' ').replace(/[.…]{4,}\s*\d*/g,' ').replace(/\s+/g,' ');const m=[...s.matchAll(/[ἮἦΉήΗη]χος\s+(πλ(άγιος)?\s*\.?\s*(τοῦ\s*)?)?(βαρὺς|[αβγδ]\s?[΄'’´ʹ]?)/gu)].pop();if(m)s=s.slice(m.index+m[0].length);
  const w=s.trim().split(' ').filter(x=>/\p{L}/u.test(x)).slice(0,5).join(' ');return w.replace(/[,.;·:]\s.*$/u,'').replace(/[,.;·:]$/u,'').slice(0,70)}
function joinSyl(a){let s='';for(const v of a){const q=bareText(v);if(s&&/^[αεηιουω]+/.test(q)&&s.endsWith(q[0]))s+=q.slice(/^(αι|ει|οι|ου|υι)/.test(q)?2:1);else s+=q}return s.slice(0,40)}
