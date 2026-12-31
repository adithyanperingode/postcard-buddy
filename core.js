/* Postcard Buddy: helpers, storage and shared pieces. Everything stays in this browser. */
const VERSION='1.0 test 11';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date()),ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
const dnum=s=>Date.UTC(...s.split('-').map((v,i)=>i==1?v-1:+v))/864e5,days=(a,b)=>dnum(b)-dnum(a);
const dshow=(s,yr)=>{if(!s)return'';const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-GB',{day:'numeric',month:'short',...(yr||y!=new Date().getFullYear()?{year:'numeric'}:{})})};
const n1=(n,a,b=a+'s')=>n.toLocaleString('en-IN')+' '+(n==1?a:b);
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const okImg=s=>typeof s=='string'&&/^data:image\/[a-z+.-]+[;,][^"'<>\s]*$/i.test(s)?s:'';
const I={book:'<path d="M12 6.500C10 5 7 4.500 3.500 4.800v13.400C7 17.900 10 18.400 12 20c2-1.600 5-2.100 8.500-1.800V4.800C17 4.500 14 5 12 6.500zM12 6.500V20"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M5.300 18.700l1.800-1.800M16.900 7.100l1.800-1.800"/>',moon:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',album:'<rect x="3" y="7" width="15" height="12" rx="2"/><path d="M7 7V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-2M3 15l4-3 4 4 3-2 4 3"/>',map:'<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',pals:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2.300.8 3.500 2.700 3.500 5.500"/>',stats:'<path d="M5 20v-8M12 20V4M19 20v-11"/>',plus:'<path d="M12 5v14M5 12h14"/>',back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',find:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M19.400 13.500a7.700 7.700 0 0 0 0-3l2-1.600-2-3.400-2.400 1a7.700 7.700 0 0 0-2.600-1.500L14 2.500h-4l-.4 2.500A7.700 7.700 0 0 0 7 6.500l-2.400-1-2 3.400 2 1.600a7.700 7.700 0 0 0 0 3l-2 1.600 2 3.400 2.400-1a7.700 7.700 0 0 0 2.600 1.500l.4 2.500h4l.4-2.500a7.700 7.700 0 0 0 2.600-1.500l2.400 1 2-3.400z"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',pic:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="M4 17l5-4 4 3 3-3 4 4"/>',rot:'<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5"/>',flip:'<path d="M4 9a8 8 0 0 1 14-2l2 2M20 4v5h-5M20 15a8 8 0 0 1-14 2l-2-2M4 20v-5h5"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',heart:'<path d="M12 20.500C5.500 15.300 2.800 12 2.800 8.200a4.800 4.800 0 0 1 9.200-2 4.800 4.800 0 0 1 9.200 2c0 3.800-2.700 7.100-9.200 12.300z"/>',tick:'<path d="M6 12.500l4 4 8-9"/>',home:'<path d="M4 11l8-7 8 7v9H4z"/>',mail:'<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="M3.500 7l8.500 6 8.500-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',tag:'<path d="M3 11V4h7l11 11-7 7z"/><circle cx="7.500" cy="8" r="1.200"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10 21h4"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',bin:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',addp:'<circle cx="9.500" cy="8" r="3.600"/><path d="M3 20c0-4 3-6 6.500-6 1.500 0 2.900.4 4 1.100M18 13v7M14.500 16.500h7"/>',share:'<circle cx="6" cy="12" r="2.500"/><circle cx="17" cy="6" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.300 10.900l6.500-3.700M8.300 13.100l6.500 3.700"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',globe:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'};
const ic=(n,s=22,w=1.9)=>`<svg class="i" aria-hidden="true" viewBox="0 0 24 24" width="${s}" height="${s}" style="stroke-width:${w}">${I[n]}</svg>`;

/* ---------- places ---------- */
const CN=Object.fromEntries(COUNTRIES.map(c=>[c[0],c]));
let CL=null;const cities=()=>CL||(CL=CITYTEXT.split(';').map(x=>{const[n,a,o,cc,r]=x.split('|');return{city:n,la:+a,lo:+o,cc,reg:cc=='IN'?STATES[r]||'':r,k:norm(n)}}));
const OLD={kerala:'keralam',orissa:'odisha',pondicherry:'puducherry',cochin:'kochi',calicut:'kozhikode',trivandrum:'thiruvananthapuram',bangalore:'bengaluru',mysore:'mysuru',bombay:'mumbai',madras:'chennai',calcutta:'kolkata',baroda:'vadodara',allahabad:'prayagraj',gurgaon:'gurugram',usa:'united states',uk:'united kingdom',uttaranchal:'uttarakhand'};
const area=p=>p.cc=='IN'?[p.reg,set.home&&set.home.cc!='IN'?'India':''].filter(Boolean).join(', ')||'India':p.cc=='US'&&p.reg?p.reg+', United States':CN[p.cc]?.[1]||'';
const place=p=>p.city?[p.city,area(p)==p.city?'':area(p)].filter(Boolean).join(', '):area(p);
function findCity(q){
 let k=norm(q);if(!k)return[];const alt=Object.entries(OLD).filter(([o])=>k.length>2&&o.startsWith(k)).map(e=>e[1]),h=set.home?.cc||'IN',hit=x=>x.startsWith(k)||alt.some(a=>x.startsWith(a)),A=[],B=[],C=[];
 for(const c of cities()){if(hit(c.k)){(c.cc==h?A:B).push(c);if(A.length>6)break}else if(C.length<8&&k.length>2&&(hit(norm(CN[c.cc]?.[1]))||c.cc=='IN'&&hit(norm(c.reg))))C.push(c)}
 return[...A.slice(0,B.length>2?4:6),...B,...C].slice(0,7);
}
const merc=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI,XY=p=>[(p.lo+180)*10,(merc(84)-merc(Math.max(-60,Math.min(84,p.la))))*10];
const unXY=(x,y)=>({lo:x/10-180,la:(2*Math.atan(Math.exp((merc(84)-y/10)*Math.PI/180))-Math.PI/2)*180/Math.PI});
const km=(a,b)=>{const r=Math.PI/180,h=Math.sin((b.la-a.la)*r/2)**2+Math.cos(a.la*r)*Math.cos(b.la*r)*Math.sin((b.lo-a.lo)*r/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(h)))};
const ten=n=>(Math.round(n/10)*10).toLocaleString('en-IN');
const spot=(cc,reg)=>{if(cc=='IN'&&MAP.st[reg]){const b=MAP.st[reg].b;return unXY((b[0]+b[2])/2,(b[1]+b[3])/2)}return CN[cc]?{la:CN[cc][2],lo:CN[cc][3]}:{la:0,lo:0}};
const cleanPlace=p=>{if(!p||!CN[p.cc])return null;const o={cc:p.cc,city:String(p.city||'').slice(0,80),reg:String(p.reg||'').slice(0,60)};if(o.reg=='Kerala')o.reg='Keralam';if(o.cc=='IN'&&!STATES.includes(o.reg))o.reg='';let la=+p.la,lo=+p.lo;const m=cities().find(c=>c.cc==o.cc&&c.k==norm(o.city)&&(!o.reg||o.cc!='IN'||c.reg==o.reg));if(o.cc=='IN'&&!o.reg&&m)o.reg=m.reg;if(p.la==null||p.lo==null||!isFinite(la)||!isFinite(lo)||Math.abs(la)>90||Math.abs(lo)>180){const s=m||spot(o.cc,o.reg);la=s.la;lo=s.lo}return{...o,la,lo}};

/* ---------- storage ---------- */
let db=null,cards=[],pals=[],set={},rev=0;
const openDb=()=>new Promise((ok,no)=>{const r=indexedDB.open('postcard-buddy',1);r.onupgradeneeded=()=>{for(const s of['cards','people','photos','meta'])r.result.createObjectStore(s)};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(new Error('blocked'))});
const rq=(s,f)=>new Promise((ok,no)=>{const r=f(db.transaction(s).objectStore(s));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const all=s=>rq(s,o=>o.getAll()),keys=s=>rq(s,o=>o.getAllKeys()),get=(s,k)=>rq(s,o=>o.get(k));
// ops: [store, key, value]; no value deletes. All or nothing.
const write=ops=>new Promise((ok,no)=>{if(!db)return no(new Error('no storage'));const t=db.transaction([...new Set(ops.map(o=>o[0]))],'readwrite');for(const[s,k,v]of ops)v===undefined?t.objectStore(s).delete(k):t.objectStore(s).put(v,k);t.oncomplete=()=>ok();t.onabort=t.onerror=()=>no(t.error)});
const failed=e=>{console.error(e);toast('That could not be saved. The phone may be out of space, or the browser may be in private mode.')};
const saveSet=async ch=>{const n={...set,...ch};await write([['meta','set',n]]);set=n;rev++};
const bump=()=>['meta','set',set={...set,since:(set.since||0)+1}];
async function saveCard(c,ph){await write([['cards',c.id,c],...(ph?[['photos',c.id,{...ph,id:c.id}]]:[]),bump()]);cards=[...cards.filter(x=>x.id!=c.id),c];rev++;if(PH?.id==c.id&&ph)PH={...ph,id:c.id}}
const patch=async(id,ch)=>{const c=cards.find(x=>x.id==id);if(!c)return;try{await saveCard({...c,...ch});return true}catch(e){failed(e)}};
let PH=null;

/* ---------- photos ---------- */
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
function shrink(img,max,turn,q=.84,square){
 let w=img.naturalWidth,h=img.naturalHeight,sx=0,sy=0;if(square){const m=Math.min(w,h);sx=(w-m)/2;sy=(h-m)/2;w=h=m}
 const k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas'),x=c.getContext('2d'),a=Math.max(1,Math.round(w*k)),b=Math.max(1,Math.round(h*k));
 c.width=turn?b:a;c.height=turn?a:b;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);if(turn){x.translate(b,0);x.rotate(Math.PI/2)}x.drawImage(img,sx,sy,w,h,0,0,a,b);return c.toDataURL('image/jpeg',q);
}
async function readPhoto(file,max=1600,square){const u=URL.createObjectURL(file);try{return shrink(await load(u),max,0,.84,square)}finally{URL.revokeObjectURL(u)}}

/* ---------- what a card means ---------- */
const kind=c=>c.dir=='R'?'R':c.lost?'L':c.recv||c.got?'S':'W';
const KN={S:'Delivered',R:'Received',W:'On the way',L:'Lost'};
const pill=c=>`<span class="pill ${kind(c)}">${KN[kind(c)]}</span>`;
const home=()=>set.home||null,from=c=>c.home||home();
const abroad=c=>c.cc!=(from(c)?.cc||'IN');
const palOf=c=>pals.find(p=>p.id==c.pid)||{name:c.person||'Someone',id:''};
const title=c=>(c.dir=='R'?'From ':'To ')+palOf(c).name;
const when=c=>c.dir=='R'?c.recv:c.sent;
const took=c=>c.sent&&c.recv&&!c.lost?days(c.sent,c.recv):null;
const dist=c=>from(c)&&(c.la!=null)?km(from(c),c):null;
const newest=l=>[...l].sort((a,b)=>(when(b)||'').localeCompare(when(a)||'')||(b.at||0)-(a.at||0));
const owes=p=>{const r=newest(cards.filter(c=>c.pid==p.id&&c.dir=='R'))[0];return!!r&&!r.replied&&!cards.some(c=>c.pid==p.id&&c.dir=='S'&&c.sent>=r.recv)};
const nextId=dir=>{const p=(set.ini||'ME')+'-'+dir+'-';let m=0;for(const c of cards)if((c.code||'').startsWith(p)){const n=+c.code.slice(p.length);if(n>m)m=n}return p+String(m+1).padStart(3,'0')};
const SITES={Postcrossing:'IN-12345','Postcard United':'IND-12345',Cardzilla:'IN-40-US',Postfun:'POSTFUN-IND-12345'};
const inits=n=>(n.trim().split(/\s+/).map(w=>[...w][0]||'').join('').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,3))||'ME';
const first=()=>(set.name||'').trim().split(/\s+/)[0]||'Your',diary=n=>{const f=(n??set.name??'').trim().split(/\s+/)[0];return(f?f+'’s':'Your')+' Postcard Buddy'};
const TONE=['#1c55c4','#cf1f2e','#0f7a6c','#87409f','#b2551b'];
const tone=p=>TONE[[...(p.id||p.name||'')].reduce((a,c)=>a+c.charCodeAt(0),0)%5];
const av=(p,n=48)=>`<span class="av" aria-hidden="true" style="width:${n}px;height:${n}px;background:${tone(p)};font-size:${n*.42|0}px">${esc([...(p.name||'?').trim()][0]?.toUpperCase()||'?')}${okImg(p.pic)?`<img src="${p.pic}" alt="">`:''}</span>`;
const AZ=new Intl.Collator('en',{sensitivity:'base',numeric:true}).compare;

/* ---------- moving between screens ---------- */
let st=[],want=null,hist=true,pend=null;
const top_=()=>st[st.length-1],base=()=>[...st].reverse().find(e=>e.p);
function go(e){const t=top_();if(t&&!t.s)t.y=scrollY;st.push(e);try{history.pushState({n:st.length},'')}catch{hist=false}render();if(e.p)scrollTo(0,0)}
function swap(e){st[st.length-1]=e;render();if(e.p)scrollTo(0,0)}
function leave(n){st.length=Math.max(1,n);if(want){st=[want];want=null}render();if(!top_().s)scrollTo(0,top_().y||0)}
function jump(k){if(!hist)return leave(st.length-k);const n=st.length;pend={n:n-k};const p=pend;try{history.go(-k)}catch{pend=null;return leave(n-k)}setTimeout(()=>{if(pend===p){pend=null;leave(n-k)}},400)}
const back=(k=1)=>{k=Math.min(k,st.length-1);if(k>0)jump(k)};
const root=e=>{if(st.length>1){want=e;jump(st.length-1)}else{st=[e];render();scrollTo(0,0)}};
addEventListener('popstate',e=>{pend=null;const n=e.state?.n||1;if(n<st.length)leave(n)});
const PG={},SH={},AF={},A={},IN_={};let drawn=null,drev=-1,sheetOf=null;
function render(){
 const b=base(),t=top_();document.title='Postcard Buddy';
 if(drawn!==b||drev!==rev){$('#app').innerHTML=PG[b.p](b);drawn=b;drev=rev;AF[b.p]?.(b)}
 const sh=$('#sh');if(t.s){sh.innerHTML=`<div class="shade" data-shade><div class="sheet${sheetOf===t?'':' new'}" role="dialog" aria-modal="true" tabindex="-1"><div class="grab" data-a="back" aria-hidden="true"></div>${SH[t.s](t)}</div></div>`;sheetOf=t;AF[t.s]?.(t);document.documentElement.style.overflow='hidden';if(!sh.contains(document.activeElement))sh.querySelector('.sheet').focus({preventScroll:true})}else{sh.innerHTML='';document.documentElement.style.overflow=''}
}
const again=()=>{rev++;const y=scrollY,s=$('.sheet')?.scrollTop;render();if(!top_().s)scrollTo(0,y);else if(s)$('.sheet').scrollTop=s};
let tt;function toast(t,label,fn){const e=$('#toast');e.textContent=t;if(label){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{e.hidden=true;fn()};e.append(b)}e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,label?8000:4500)}
document.addEventListener('click',e=>{
 if(e.target.matches('[data-shade]'))return back();
 const b=e.target.closest('[data-a]');if(!b||b.getAttribute('aria-disabled')=='true')return;const f=A[b.dataset.a];if(f)Promise.resolve(f(b.dataset.x,b)).catch(failed)});
document.addEventListener('input',e=>{const f=IN_[e.target.dataset?.i];if(f)f(e.target.value,e.target)});
document.addEventListener('change',e=>{const f=IN_[e.target.dataset?.c];if(f)Promise.resolve(f(e.target.files?e.target.files[0]:e.target.value,e.target)).catch(x=>{console.error(x);toast('That photo or file could not be opened. Please try another one.')})});
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&st.length>1)back()});
let gy=null;document.addEventListener('pointerdown',e=>{if(e.target.closest('.grab')){gy=e.clientY;e.target.setPointerCapture?.(e.pointerId)}});
document.addEventListener('pointermove',e=>{if(gy!=null){const s=$('.sheet');if(s)s.style.transform=`translateY(${Math.max(0,e.clientY-gy)}px)`}});
document.addEventListener('pointerup',e=>{if(gy!=null){const d=e.clientY-gy;gy=null;const s=$('.sheet');if(s)s.style.transform='';if(d>70)back()}});
A.back=()=>back();A.go=x=>go({p:x});A.tab=x=>root({p:x});A.sheet=x=>go({s:x});
const nav=t=>`<nav aria-label="Main">${[['album','Album','album'],['map','Map','map'],0,['pals','Pen Pals','pals'],['stats','Stats','stats']].map(n=>n?`<button data-a="tab" data-x="${n[0]}"${n[0]==t?' aria-current="page"':''}>${ic(n[2],24)}${n[1]}</button>`:`<button class="plus" data-a="add" aria-label="Add a postcard">${ic('plus',28,2.6)}</button>`).join('')}</nav>`;
const ib=(a,i,l,x='',s=22,w=2)=>`<button class="ib" data-a="${a}" data-x="${x}" aria-label="${l}">${ic(i,s,w)}</button>`;
// cam: true = open the camera, false = open the gallery, left out = ask which one
const phone=matchMedia('(pointer:coarse)').matches;
const file=(c,l,i,cls,cam)=>`<label class="ph ${cls}"${cam===undefined&&phone?' data-ask="1"':''}>${ic(i,20)}${l}<input type="file" accept="image/*"${cam?' capture="environment"':''} data-c="${c}" aria-label="${l}"></label>`;
const askD=document.createElement('dialog');askD.id='ask';askD.setAttribute('aria-label','Add a photo');document.body.append(askD);
document.addEventListener('click',e=>{const l=e.target.closest?.('[data-ask]');if(!l)return;e.preventDefault();const k=l.querySelector('input').dataset.c;askD.innerHTML=`<h2>Add a photo</h2>${file(k,'Take photo','cam','big k',true)}${file(k,'Gallery','pic','big w g',false)}<button type="button" class="lk" id="ask-x">Cancel</button>`;askD.showModal()},true);
askD.addEventListener('click',e=>{if(e.target==askD||e.target.id=='ask-x')askD.close()});
askD.addEventListener('change',()=>setTimeout(()=>askD.close()));
addEventListener('popstate',()=>askD.open&&askD.close());
const cardRow=(c,sub)=>`<button data-a="card" data-x="${c.id}"><span class="th"><img src="${okImg(c.thumb)}" alt="" loading="lazy"></span><span class="grow col"><b>${esc(title(c))}</b><span class="s14 mut">${esc(sub??place(c))}</span></span>${pill(c)}</button>`;

/* ---------- choosing a place, used everywhere ---------- */
let PK=null;const newPick=done=>PK={q:'',ask:'',cc:'',done,hits:[]};
const pickBox=lab=>`<div class="col" style="gap:8px"><label class="lb"><span id="pk-t">${pickT(lab)}</span><input class="in" id="pk-q" data-i="pick" data-lab="${esc(lab)}" autocomplete="off" placeholder="${pickP()}" value="${esc(PK.q)}"></label><div class="list" id="pk-l">${pickL()}</div></div>`;
const pickT=lab=>PK.cc?`Which state is ${esc(PK.ask)} in?`:PK.ask?`Which country is ${esc(PK.ask)} in?`:esc(lab),pickP=()=>PK.cc?'Search a state':PK.ask?'Search a country':'Any city or town in the world';
function pickL(){
 const k=norm(PK.q);
 if(PK.cc)PK.hits=STATES.filter(s=>!k||norm(s).startsWith(OLD[k]||k)).map(s=>({name:s,pl:{cc:'IN',reg:s,city:PK.ask,...spot('IN',s)}}));
 else if(PK.ask)PK.hits=COUNTRIES.filter(c=>!k||norm(c[1]).startsWith(OLD[k]||k)).sort((a,b)=>(b[0]==(set.home?.cc||'IN'))-(a[0]==(set.home?.cc||'IN'))).slice(0,k?20:250).map(c=>({name:c[1],pl:{cc:c[0],reg:'',city:PK.ask,la:c[2],lo:c[3]}}));
 else{PK.hits=(k?findCity(PK.q):cities().filter(c=>c.cc==(set.home?.cc||'IN')).slice(0,PK.many||4)).map(c=>({name:c.city,sub:area(c),pl:{cc:c.cc,reg:c.reg,city:c.city,la:c.la,lo:c.lo}}));if(k.length>1&&!PK.hits.some(h=>norm(h.name)==k))PK.hits.push({name:'Add “'+PK.q.trim()+'”',sub:'Not on the list',add:PK.q.trim()})}
 return PK.hits.map((h,i)=>`<button data-a="pick" data-x="${i}"${PK.sel&&PK.sel==h.name+h.sub?' aria-pressed="true"':''}><span style="color:var(--redt)">${ic(h.add?'plus':'map',22)}</span><b class="grow">${esc(h.name)}</b><span class="s14 mut" style="max-width:48%;text-align:right">${esc(h.sub||'')}</span></button>`).join('')||`<p class="mut" style="padding:12px 4px">No match. Check the spelling.</p>`;
}
const pickDraw=()=>{const q=$('#pk-q');$('#pk-t').innerHTML=pickT(q.dataset.lab);q.placeholder=pickP();q.value=PK.q;$('#pk-l').innerHTML=pickL()};
IN_.pick=v=>{PK.q=v;$('#pk-l').innerHTML=pickL()};
A.pick=x=>{const h=PK.hits[x];if(!h)return;if(h.add){PK.ask=h.add.slice(0,80);PK.q='';pickDraw();return}if(PK.ask&&!PK.cc&&h.pl.cc=='IN'){PK.cc='IN';PK.q='';pickDraw();return}PK.done(h.pl,h)};

/* ---------- light or dark ---------- */
const night=matchMedia('(prefers-color-scheme:dark)'),dark=()=>document.documentElement.dataset.theme=='dark';
const paint=()=>{const l=set.look||'auto';document.documentElement.dataset.theme=l=='dark'||l=='auto'&&night.matches?'dark':'light';$('meta[name=theme-color]')?.setAttribute('content',dark()?'#1b1719':'#f7f5f1');try{localStorage.setItem('look',l)}catch{}};
night.addEventListener?.('change',()=>{paint();if(st.length)again()});
