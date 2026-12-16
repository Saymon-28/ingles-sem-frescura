/* ============================================================
   MÓDULO INFANTIL (v54) — motor: dados, metas, aulas e jogos.
   Totalmente separado do app dos adultos:
   · dados próprios em localStorage 'isf_kids_v1' (+ cópia no IndexedDB)
   · telas próprias (kfull); só entra pelo Perfil ou pelo Início
   ============================================================ */
const KKEY='isf_kids_v1';
const KINT=[0,1,2,4,8,16];            // dias até a próxima revisão por "caixa"
const KMONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const KWD=['seg','ter','qua','qui','sex','sáb','dom'];
let K=null;                           // estado
let KR=null;                          // lição/jogo em andamento
const KT={active:false,last:0,timer:null};

/* ---------- datas (com relógio de teste) ---------- */
const kNowD=()=>window.__kNow?new Date(window.__kNow):new Date();
const kP2=n=>String(n).padStart(2,'0');
const kDate=d=>{d=d||kNowD();return d.getFullYear()+'-'+kP2(d.getMonth()+1)+'-'+kP2(d.getDate())};
const kParse=s=>{const a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2])};
const kToday=()=>kDate();
const kAdd=(s,n)=>{const d=kParse(s);d.setDate(d.getDate()+n);return kDate(d)};
const kMon=s=>{const d=kParse(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return kDate(d)};
const kYM=s=>s.slice(0,7);
const kYMadd=(ym,n)=>{const a=ym.split('-').map(Number);const d=new Date(a[0],a[1]-1+n,1);return d.getFullYear()+'-'+kP2(d.getMonth()+1)};
const kYMname=ym=>{const a=ym.split('-').map(Number);return KMONTHS[a[1]-1]+' de '+a[0]};
const kFmtD=s=>{const a=s.split('-');return a[2]+'/'+a[1]};
const kMoney=v=>'R$ '+(Math.round(v*100)/100).toFixed(2).replace('.',',');
const kNowTs=()=>kNowD().getTime();
const kShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kPick=(a,n)=>kShuf(a).slice(0,n);

/* ---------- armazenamento ---------- */
function kDefault(){return {v:1,created:kToday(),child:{name:'',av:'🦊'},pin:null,
  cfgHist:[{from:'2000-01-01',cfg:{dailyMin:20,days:5,reward:20,extras:[],showReward:false}}],
  days:{},words:{},lessons:{},xp:0,badges:{},wfirst:{},tests:[],weeks:{},manual:{},count:{},pay:[],
  reports:{},newReport:'',fri:{},speakN:0,unlockFri:'',llog:[],best:{},stories:{}}}
function kLoad(){
  let raw=null;try{raw=localStorage.getItem(KKEY)}catch(e){}
  try{K=raw?JSON.parse(raw):null}catch(e){K=null}
  if(!K){K=kDefault();K.fresh=true}
  K.cfgHist=K.cfgHist||kDefault().cfgHist;
  ['days','words','lessons','badges','wfirst','weeks','manual','count','reports','fri','best','stories'].forEach(k=>{K[k]=K[k]||{}});
  ['tests','pay','llog'].forEach(k=>{K[k]=K[k]||[]});
  // se o localStorage foi limpo, tenta recuperar do IndexedDB
  if(K.fresh&&typeof idbOpen==='function')idbOpen(db=>{if(!db)return;try{const g=db.transaction('k').objectStore('k').get('kids');g.onsuccess=()=>{if(g.result&&K.fresh){try{K=JSON.parse(g.result)}catch(e){}}}}catch(e){}});
}
let kIdbT=null;
function kSave(){
  if(!K)return;delete K.fresh;
  let j=null;try{j=JSON.stringify(K);localStorage.setItem(KKEY,j)}catch(e){}
  if(j&&typeof idbOpen==='function'){clearTimeout(kIdbT);kIdbT=setTimeout(()=>idbOpen(db=>{if(!db)return;try{db.transaction('k','readwrite').objectStore('k').put(j,'kids')}catch(e){}}),400)}
}
const kReady=()=>!!(K&&K.pin);
const kCfgFor=mon=>{let c=K.cfgHist[0].cfg;K.cfgHist.forEach(h=>{if(h.from<=mon)c=h.cfg});return c};
const kCfg=()=>kCfgFor(kMon(kToday()));
function kDay(dt){dt=dt||kToday();return K.days[dt]=K.days[dt]||{sec:0,les:0,ex:[0,0],sk:{},bw:{}}}

/* ---------- tempo de estudo (só conta com a tela da criança ativa) ---------- */
function kActive(on){
  KT.active=on;if(on)KT.last=Date.now();
  if(on&&!KT.timer)KT.timer=setInterval(kTick,1000);
  if(!on&&KT.timer){clearInterval(KT.timer);KT.timer=null;if(K)kSave()}
}
function kTick(){
  if(!KT.active||!K||document.visibilityState!=='visible')return;
  if(Date.now()-KT.last>45000)return;               // parado há mais de 45 s: não conta
  const d=kDay();d.sec=(d.sec||0)+1;if(d.sec%15===0)kSave();
}
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{KT.last=Date.now()},true));

/* ---------- voz ---------- */
function ksay(txt,rate,onend){
  const done=()=>{onend&&onend()};
  if(!('speechSynthesis' in window)){done();return false}
  try{speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(String(txt).replace('...',''));u.lang='en-US';u.rate=rate||.8;u.pitch=1.1;
    if(typeof pickVoice==='function'&&!enVoice)try{pickVoice()}catch(e){}
    if(typeof enVoice!=='undefined'&&enVoice)u.voice=enVoice;
    u.onend=done;u.onerror=done;speechSynthesis.speak(u);return true}catch(e){done();return false}
}

/* ---------- XP, nível, sequência ---------- */
const kLvl=()=>Math.floor(Math.sqrt((K.xp||0)/50))+1;
const KLTITLES=['Explorador','Aventureiro','Craque','Campeão','Mestre','Lenda','Super Lenda'];
const kLvlName=()=>KLTITLES[Math.min(KLTITLES.length-1,kLvl()-1)];
function kStreak(){
  let n=0,d=kToday();
  if(!(K.days[d]&&K.days[d].sec>=60))d=kAdd(d,-1);
  while(K.days[d]&&K.days[d].sec>=60){n++;d=kAdd(d,-1)}
  return n;
}
const kWordsKnown=()=>Object.values(K.words).filter(w=>w.b>=2).length;
function kBadge(id){if(K.badges[id])return false;K.badges[id]=kToday();const b=KBADGES.find(x=>x.id===id);K.newBadges=(K.newBadges||[]);K.newBadges.push(id);return !!b}
function kCheckBadges(){
  const st=kStreak(),n=kWordsKnown();
  if(Object.keys(K.lessons).length)kBadge('first');
  if(st>=3)kBadge('s3');if(st>=7)kBadge('s7');
  if(n>=50)kBadge('w50');if(n>=100)kBadge('w100');
  if((K.speakN||0)>=10)kBadge('speak');
  if(K.xp>=500)kBadge('xp500');
  if(KU.some(u=>['a','b','c'].every(p=>K.lessons[u.id+p]&&K.lessons[u.id+p].done)))kBadge('u1');
}

/* ---------- lições ---------- */
const KPARTS={a:'Palavras 1',b:'Palavras 2',c:'Frases'};
function kLessons(){const L=[];KU.forEach(u=>['a','b','c'].forEach(p=>L.push({id:u.id+p,u,p})));return L}
function kUnlocked(id){const L=kLessons(),i=L.findIndex(x=>x.id===id);if(i<=0)return true;const pr=K.lessons[L[i-1].id];return !!(pr&&pr.stars>=1)}
function kNextLesson(){const L=kLessons();return L.find(x=>!(K.lessons[x.id]&&K.lessons[x.id].stars>=1))||null}
const kStars=id=>(K.lessons[id]&&K.lessons[id].stars)||0;

/* ---------- pesquisa de palavras: reforço adaptativo ---------- */
function kAllWords(){const m={};KU.forEach(u=>u.vocab.forEach(v=>{m[v.id]=Object.assign({u:u.id},v)}));return m}
function kDueWords(){
  const W=kAllWords(),now=kNowTs();
  return Object.keys(K.words).filter(id=>W[id]&&K.words[id].due<=now).sort((a,b)=>(K.words[b].bad-K.words[b].ok)-(K.words[a].bad-K.words[a].ok)).map(id=>W[id]);
}
function kHardWords(n){
  const W=kAllWords();
  return Object.keys(K.words).filter(id=>W[id]&&K.words[id].bad>=2&&K.words[id].bad/(K.words[id].ok+K.words[id].bad)>=.3).sort((a,b)=>K.words[b].bad-K.words[a].bad).slice(0,n||5).map(id=>W[id]);
}

/* ============================================================
   ATIVIDADES
   ============================================================ */
function kOpts(w,pool,n){
  const same=pool.filter(x=>x.id!==w.id);
  return kShuf([w].concat(kPick(same,n-1)));
}
const kUOf=w=>KU.find(u=>u.id===w.id.split(':')[0]);
const kOptsU=(w,n)=>kOpts(w,kUOf(w).vocab,n||4);
function kBuildVocab(u,part){
  const ws=u.vocab.slice(part==='a'?0:5,part==='a'?5:10),pool=u.vocab,A=[];
  A.push({k:'cards',words:ws,t:'Conheça as palavras'});
  ws.forEach(w=>A.push({k:'lpic',w,opts:kOpts(w,pool,4)}));
  ws.forEach(w=>A.push({k:'wpic',w,opts:kOpts(w,pool,4)}));
  A.push({k:'match',words:ws});
  kPick(ws,3).forEach(w=>A.push({k:'type',w}));
  kPick(ws,3).forEach(w=>A.push({k:'say',w,txt:w.en,em:w.em,pt:w.pt}));
  return {id:u.id+part,title:u.t+' · '+KPARTS[part],unit:u,words:ws,acts:A};
}
function kBlank(s){const m=s[0].match(/\*([^*]+)\*/);return {pre:s[0].slice(0,m.index),ans:m[1],post:s[0].slice(m.index+m[0].length),full:s[0].replace(/\*/g,''),pt:s[1]}}
function kBuildSent(u){
  const A=[],S=u.sents,single=u.vocab.filter(v=>!/ /.test(v.en)).map(v=>v.en.toLowerCase());
  A.push({k:'tip',title:u.tip[0],txt:u.tip[1],em:u.em});
  A.push({k:'readsent',sents:S.map(s=>({en:s[0].replace(/\*/g,''),pt:s[1]}))});
  S.forEach(s=>{const b=kBlank(s);const ans=b.ans.toLowerCase();
    const dist=kPick(single.filter(x=>x!==ans&&!b.full.toLowerCase().includes(x)),3);
    A.push({k:'fill',b,opts:kShuf([b.ans].concat(dist.map(x=>b.ans[0]===b.ans[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x)))})});
  S.forEach(s=>{const full=s[0].replace(/\*/g,'');A.push({k:'order',full,pt:s[1]})});
  const others=KU.filter(x=>x!==u).flatMap(x=>x.sents.map(s=>s[1]));
  kPick(S,3).forEach(s=>A.push({k:'lsent',en:s[0].replace(/\*/g,''),pt:s[1],opts:kShuf([s[1]].concat(kPick(others,2)))}));
  u.qa.forEach(q=>A.push({k:'reply',q:q[0],qpt:q[1],right:q[2],rpt:q[3],opts:kShuf([q[2],q[4],q[5]])}));
  kPick(S,2).forEach(s=>A.push({k:'say',txt:s[0].replace(/\*/g,''),em:u.em,pt:s[1]}));
  return {id:u.id+'c',title:u.t+' · Frases',unit:u,words:u.vocab,acts:A};
}
function kBuildReview(){
  const due=kDueWords(),hard=kHardWords(4);
  const ws=[];[...hard,...due].forEach(w=>{if(!ws.find(x=>x.id===w.id))ws.push(w)});
  const sel=ws.slice(0,8),pool=KU.flatMap(u=>u.vocab),A=[];
  sel.forEach(w=>{A.push({k:'lpic',w,opts:kOptsU(w)});A.push({k:'wpic',w,opts:kOptsU(w)})});
  kPick(sel,3).forEach(w=>A.push({k:'type',w}));
  return {id:'review',title:'Reforço inteligente',unit:null,words:sel,acts:kShuf(A),review:true};
}

/* ---------- visual (tema infantil) ---------- */
function kCss(){
  if(document.getElementById('kdcss'))return;
  const st=document.createElement('style');st.id='kdcss';
  st.textContent=`
.kdv{background:linear-gradient(180deg,#fff6d8 0%,#ffe4f0 50%,#dff1ff 100%)!important;color:#2b2150}
.kd{padding:14px 14px calc(26px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#2b2150}
.kd *{box-sizing:border-box}
.kd h1,.kd h2,.kd h3{margin:0;color:#2b2150}
.kd .kcard{background:#fff;border-radius:22px;padding:16px;margin:12px 0;box-shadow:0 6px 0 rgba(43,33,80,.10),0 10px 24px rgba(43,33,80,.08);border:2px solid #fff}
.kd .kbtn{display:block;width:100%;border:0;border-radius:18px;padding:15px 16px;font-size:18px;font-weight:800;color:#fff;background:linear-gradient(180deg,#ff7a59,#ff5a3c);box-shadow:0 5px 0 #c9402a;cursor:pointer;text-align:center;font-family:inherit}
.kd .kbtn:active{transform:translateY(3px);box-shadow:0 2px 0 #c9402a}
.kd .kbtn.g{background:linear-gradient(180deg,#34d399,#12b886);box-shadow:0 5px 0 #0c8a64}
.kd .kbtn.b{background:linear-gradient(180deg,#5aa9ff,#3a86f0);box-shadow:0 5px 0 #2564b8}
.kd .kbtn.p{background:linear-gradient(180deg,#b58cff,#8e5df0);box-shadow:0 5px 0 #6a3fc4}
.kd .kbtn.w{background:#fff;color:#2b2150;box-shadow:0 5px 0 #d6cfe8;border:2px solid #e6e0f5}
.kd .kbtn:disabled{opacity:.5}
.kd .ktop{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.kd .kx{width:42px;height:42px;border-radius:14px;border:0;background:#fff;font-size:20px;box-shadow:0 4px 0 #d6cfe8;cursor:pointer;color:#2b2150}
.kd .kbar{flex:1;height:16px;background:#fff;border-radius:99px;overflow:hidden;box-shadow:inset 0 2px 0 rgba(43,33,80,.12)}
.kd .kbar i{display:block;height:100%;background:linear-gradient(90deg,#34d399,#facc15);border-radius:99px;transition:width .3s}
.kd .kchip{display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:99px;background:#fff;font-weight:800;font-size:14px;box-shadow:0 3px 0 #d6cfe8}
.kd .kq{font-size:22px;font-weight:800;text-align:center;margin:12px 0}
.kd .kbig{font-size:92px;line-height:1.05;text-align:center;margin:6px 0}
.kd .kgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kd .kopt{border:3px solid #e6e0f5;background:#fff;border-radius:20px;padding:14px 8px;font-size:20px;font-weight:800;color:#2b2150;cursor:pointer;min-height:74px;font-family:inherit;box-shadow:0 4px 0 #d6cfe8}
.kd .kopt.emo{font-size:52px;line-height:1}
.kd .kopt.ok{background:#d3f9e4;border-color:#34d399}
.kd .kopt.no{background:#ffe0e0;border-color:#ff6b6b}
.kd .kopt.sel{border-color:#5aa9ff;background:#e6f2ff}
.kd .kopt.done{opacity:.35;pointer-events:none}
.kd .kfb{position:sticky;bottom:0;margin:16px -14px -14px;padding:16px 14px calc(16px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0}
.kd .kfb.ok{background:#d3f9e4}.kd .kfb.no{background:#ffe0e0}
.kd .kfb b{display:block;font-size:20px;margin-bottom:4px}
.kd .kmut{color:#6b6490;font-size:14px}
.kd .ksp{border:0;background:#fff;border-radius:99px;width:46px;height:46px;font-size:22px;box-shadow:0 4px 0 #d6cfe8;cursor:pointer}
.kd input.kin{width:100%;font-size:26px;text-align:center;padding:14px;border-radius:18px;border:3px solid #e6e0f5;font-family:inherit;color:#2b2150;background:#fff}
.kd .kchipw{display:inline-block;margin:4px;padding:10px 14px;border-radius:14px;background:#fff;border:3px solid #e6e0f5;font-size:20px;font-weight:700;cursor:pointer;box-shadow:0 3px 0 #d6cfe8;font-family:inherit;color:#2b2150}
.kd .kline{min-height:64px;border-bottom:3px dashed #cbbfe8;padding:6px 0;margin:10px 0}
.kd .ukey{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:280px;margin:12px auto}
.kd .ukey button{padding:16px;font-size:24px;font-weight:800;border-radius:16px;border:0;background:#fff;box-shadow:0 4px 0 #d6cfe8;color:#2b2150;font-family:inherit}
.kd .pin{display:flex;gap:12px;justify-content:center;margin:12px 0}.kd .pin i{width:18px;height:18px;border-radius:50%;background:#e6e0f5}.kd .pin i.on{background:#8e5df0}
.kd .kunit{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:#fff;margin:8px 0;box-shadow:0 5px 0 rgba(43,33,80,.10);border:0;width:100%;text-align:left;font-family:inherit;color:#2b2150;cursor:pointer}
.kd .kunit .em{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:30px}
.kd .kunit.lock{opacity:.5}
.kd .kls{display:flex;gap:6px;margin-top:6px}.kd .kls span{padding:5px 10px;border-radius:12px;background:#f1edfb;font-size:13px;font-weight:700}
.kd .kls span.d{background:#d3f9e4}.kd .kls span.n{background:#ffe9a8}
.kd .mem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.kd .mem button{aspect-ratio:1;border-radius:16px;border:0;font-size:30px;background:linear-gradient(180deg,#b58cff,#8e5df0);color:#fff;box-shadow:0 4px 0 #6a3fc4;cursor:pointer;font-family:inherit;padding:2px;display:grid;place-items:center;line-height:1.1;font-weight:800}
.kd .mem button.f{background:#fff;color:#2b2150;box-shadow:0 4px 0 #d6cfe8}.kd .mem button.m{background:#d3f9e4;color:#2b2150;box-shadow:none}
.kd .mem button small{font-size:13px;font-weight:800}
.kd table{width:100%;border-collapse:collapse;font-size:14px}.kd td,.kd th{padding:7px 6px;border-bottom:1px solid #eee7fb;text-align:left}
.kd .kseg{display:flex;gap:6px;overflow-x:auto;margin:8px 0}.kd .kseg button{flex:1;white-space:nowrap;padding:10px 12px;border-radius:14px;border:0;background:#fff;font-weight:800;font-family:inherit;color:#2b2150;box-shadow:0 3px 0 #d6cfe8}
.kd .kseg button.on{background:#8e5df0;color:#fff;box-shadow:0 3px 0 #6a3fc4}
.kd label.kf{display:block;margin:10px 0 4px;font-weight:800;font-size:14px}
.kd input.kf,.kd select.kf{width:100%;padding:12px;border-radius:12px;border:2px solid #e6e0f5;font-size:17px;font-family:inherit;color:#2b2150;background:#fff}
.kd .krow{display:flex;gap:10px;align-items:center}.kd .krow>*{flex:1}
.kd .tag{display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800}
.kd .tag.g{background:#d3f9e4;color:#0c6b4d}.kd .tag.y{background:#ffe9a8;color:#7a5a00}.kd .tag.r{background:#ffe0e0;color:#a32a2a}.kd .tag.n{background:#ece8f6;color:#4a3f78}
.kd .kconf{font-size:60px;text-align:center;animation:kpop .6s ease}
@keyframes kpop{0%{transform:scale(.2);opacity:0}70%{transform:scale(1.2)}100%{transform:scale(1);opacity:1}}
.kd .ksc{display:flex;gap:10px;margin:10px 0}.kd .ksc .bub{background:#fff;border-radius:18px;padding:12px 14px;flex:1;box-shadow:0 4px 0 #d6cfe8}
@media (max-width:360px){.kd .kopt.emo{font-size:44px}.kd .kbig{font-size:78px}}
`;
  document.head.appendChild(st);
}
function kfull(inner){kCss();view='kids';app.innerHTML=`<div class="view kdv"><div class="kd">${inner}</div></div>`;toTop()}

/* ============================================================
   EXECUTOR DE ATIVIDADES
   ============================================================ */
function kStart(def,opts){
  opts=opts||{};
  KR={def,acts:def.acts.slice(),i:0,ok:0,bad:0,tot:0,wres:{},retry:[],retried:false,xp:0,opts,t0:Date.now(),first:true,done:false};
  kActive(true);kStep();
}
function kHeader(){
  const n=KR.acts.length,pct=Math.min(100,Math.round(KR.i/Math.max(1,n)*100));
  return `<div class="ktop"><button class="kx" id="kx" aria-label="Sair">✕</button><div class="kbar"><i style="width:${pct}%"></i></div><span class="kchip">⭐ ${KR.ok}</span></div>`;
}
function kStep(){
  if(!KR)return;
  if(KR.i>=KR.acts.length){
    if(KR.retry.length&&!KR.retried&&!KR.opts.noRetry){KR.retried=true;KR.acts=KR.acts.concat(KR.retry);KR.retry=[];KR.banner='Vamos tentar de novo as que erramos! 💪'}
    else return kFinish();
  }
  const a=KR.acts[KR.i];KT.last=Date.now();
  const body=(window.KX&&KX[a.k])||({cards:kRCards,lpic:kRLpic,wpic:kRWpic,match:kRMatch,type:kRType,say:kRSay,tip:kRTip,readsent:kRRead,fill:kRFill,order:kROrder,lsent:kRLsent,reply:kRReply,memory:kRMem,speed:kRSpeed,scene:kRScene})[a.k];
  const h=kHeader()+(KR.banner?`<div class="kchip" style="margin:6px 0">${KR.banner}</div>`:'');KR.banner='';
  kfull(h+'<div id="kst"></div><div id="kfb"></div>');
  $('#kx').onclick=()=>{if(confirm('Sair desta atividade? O progresso desta lição não será salvo.')){KR=null;kActive(false);kHome()}};
  body(a,$('#kst'));
}
/* resposta padrão: a = atividade, ok = acertou?, info = {wid, skill, right} */
function kAnswer(ok,info){
  info=info||{};const a=KR.acts[KR.i];
  KR.tot++;if(ok){KR.ok++;KR.xp+=a.retry?5:10}else{KR.bad++;if(!a.retry&&!KR.opts.noRetry)KR.retry.push(Object.assign({},a,{retry:true}))}
  const d=kDay();d.ex=d.ex||[0,0];d.ex[1]++;if(ok)d.ex[0]++;d.sk=d.sk||{};
  if(info.skill){const s=d.sk[info.skill]=d.sk[info.skill]||[0,0];s[1]++;if(ok)s[0]++}
  if(info.wid){const r=KR.wres[info.wid]=KR.wres[info.wid]||{ok:0,bad:0};if(ok)r.ok++;else{r.bad++;d.bw=d.bw||{};d.bw[info.wid]=(d.bw[info.wid]||0)+1}}
  if(info.skill==='speak'&&ok){K.speakN=(K.speakN||0)+1}
  const fb=$('#kfb');
  fb.innerHTML=`<div class="kfb ${ok?'ok':'no'}"><b>${ok?pickOk():'Quase! 🙂'}</b>${ok?'':`<div style="margin-bottom:8px">Resposta: <b>${esc(info.right||'')}</b></div>`}<button class="kbtn ${ok?'g':''}" id="knx">Continuar</button></div>`;
  if(info.speak)ksay(info.speak,.8);
  $('#knx').onclick=()=>{KR.i++;kStep()};
  const f=document.querySelector('.kfb');if(f&&f.scrollIntoView)f.scrollIntoView({block:'end',behavior:'smooth'});
}
const pickOk=()=>['Muito bem! 🎉','Isso! 🌟','Perfeito! 💯','Boa! 👏','Arrasou! 🚀'][Math.floor(Math.random()*5)];
const kSpeakBtn=t=>`<button class="ksp" data-say="${esc(t)}" aria-label="Ouvir">🔊</button>`;
function kBindSay(root){root.querySelectorAll('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();ksay(b.dataset.say,.75)})}

/* --- cartões de palavras --- */
function kRCards(a,root){
  let i=0;
  const draw=()=>{const w=a.words[i];
    root.innerHTML=`<div class="kq">${a.t}</div><div class="kcard" style="text-align:center"><div class="kbig">${w.em}</div><div style="font-size:34px;font-weight:900">${esc(w.en)}</div><div class="kmut" style="font-size:18px;margin:4px 0 10px">${esc(w.pt)}</div>${kSpeakBtn(w.en)}</div><div class="kmut" style="text-align:center">${i+1} de ${a.words.length}</div><button class="kbtn b" id="kn" style="margin-top:12px">${i<a.words.length-1?'Próxima palavra ➜':'Vamos praticar! ➜'}</button>`;
    kBindSay(root);ksay(w.en,.7);
    $('#kn').onclick=()=>{if(i<a.words.length-1){i++;draw()}else{KR.i++;kStep()}}};
  draw();
}
/* --- ouvir e escolher a figura --- */
function kRLpic(a,root){
  root.innerHTML=`<div class="kq">Ouça e toque na figura certa</div><div style="text-align:center;margin:8px 0">${kSpeakBtn(a.w.en)}</div><div class="kgrid" id="og">${a.opts.map((o,i)=>`<button class="kopt emo" data-i="${i}">${o.em}</button>`).join('')}</div>`;
  kBindSay(root);setTimeout(()=>ksay(a.w.en,.7),300);
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=a.opts[+b.dataset.i],ok=o.id===a.w.id;
    root.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);b.classList.add(ok?'ok':'no');
    if(!ok)root.querySelectorAll('[data-i]').forEach(x=>{if(a.opts[+x.dataset.i].id===a.w.id)x.classList.add('ok')});
    kAnswer(ok,{wid:a.w.id,skill:'listen',right:a.w.en+' '+a.w.em,speak:a.w.en})});
}
/* --- ver a figura e escolher a palavra --- */
function kRWpic(a,root){
  root.innerHTML=`<div class="kq">O que é isto?</div><div class="kbig">${a.w.em}</div><div class="kgrid">${a.opts.map((o,i)=>`<button class="kopt" data-i="${i}">${esc(o.en)}</button>`).join('')}</div>`;
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const o=a.opts[+b.dataset.i],ok=o.id===a.w.id;
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i].id===a.w.id)x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{wid:a.w.id,skill:'read',right:a.w.en,speak:a.w.en})});
}
/* --- ligar palavra e figura --- */
function kRMatch(a,root){
  const L=kShuf(a.words),R=kShuf(a.words);let selL=null,selR=null,miss=0,left=a.words.length;const bad=new Set();
  root.innerHTML=`<div class="kq">Ligue cada palavra à figura</div><div class="kgrid"><div id="mL">${L.map((w,i)=>`<button class="kopt" style="width:100%;margin-bottom:10px" data-l="${i}">${esc(w.en)}</button>`).join('')}</div><div id="mR">${R.map((w,i)=>`<button class="kopt emo" style="width:100%;margin-bottom:10px;min-height:64px;font-size:40px" data-r="${i}">${w.em}</button>`).join('')}</div></div>`;
  const tryM=()=>{if(selL===null||selR===null)return;
    const l=L[selL],r=R[selR],bl=root.querySelector(`[data-l="${selL}"]`),br=root.querySelector(`[data-r="${selR}"]`);
    if(l.id===r.id){bl.classList.add('ok','done');br.classList.add('ok','done');ksay(l.en,.8);left--;
      const k=KR.wres[l.id]=KR.wres[l.id]||{ok:0,bad:0};if(!bad.has(l.id))k.ok++;
      if(!left){const ok=miss<=1;KR.tot++;if(ok){KR.ok++;KR.xp+=10}else KR.bad++;const d=kDay();d.ex[1]++;if(ok)d.ex[0]++;const s=(d.sk.read=d.sk.read||[0,0]);s[1]++;if(ok)s[0]++;
        $('#kfb').innerHTML=`<div class="kfb ${ok?'ok':'no'}"><b>${ok?'Você ligou tudo! 🎉':'Terminou! 🙂'}</b><button class="kbtn ${ok?'g':''}" id="knx">Continuar</button></div>`;$('#knx').onclick=()=>{KR.i++;kStep()}}}
    else{miss++;bad.add(l.id);const k=KR.wres[l.id]=KR.wres[l.id]||{ok:0,bad:0};k.bad++;const d=kDay();d.bw=d.bw||{};d.bw[l.id]=(d.bw[l.id]||0)+1;bl.classList.add('no');br.classList.add('no');setTimeout(()=>{bl.classList.remove('no','sel');br.classList.remove('no','sel')},500)}
    selL=selR=null;};
  root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');selL=+b.dataset.l;ksay(L[selL].en,.8);tryM()});
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-r]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');selR=+b.dataset.r;tryM()});
}
/* --- escrever a palavra --- */
const kNormW=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
function kRType(a,root){
  const t=a.w.en,mask=t.replace(/[a-z]/gi,'_');let hint=0;
  root.innerHTML=`<div class="kq">Escreva em inglês</div><div class="kbig">${a.w.em}</div><div class="kmut" style="text-align:center;margin-bottom:8px">${esc(a.w.pt)}</div><div style="text-align:center;font-size:26px;letter-spacing:4px;margin-bottom:8px" id="mk">${esc(mask.split('').join(' '))}</div><input class="kin" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="digite aqui"><div class="krow" style="margin-top:12px"><button class="kbtn w" id="th">💡 Dica</button><button class="kbtn g" id="tc">Verificar</button></div>`;
  $('#th').onclick=()=>{hint=Math.min(t.length,hint+1);let k=0;$('#mk').textContent=t.split('').map((c,i)=>/[a-z]/i.test(c)?(k++<hint?c:'_'):c).join(' ')};
  const go=()=>{const v=kNormW($('#ti').value);if(!v)return;const ok=v===kNormW(t);$('#ti').disabled=true;$('#tc').disabled=true;$('#th').disabled=true;kAnswer(ok&&hint<2,{wid:a.w.id,skill:'write',right:t,speak:t})};
  $('#tc').onclick=go;$('#ti').onkeydown=e=>{if(e.key==='Enter')go()};
}
/* --- falar --- */
function kRSay(a,root){
  const hasSR=!!(typeof SR!=='undefined'&&SR);
  root.innerHTML=`<div class="kq">Fale em voz alta</div><div class="kbig">${a.em||''}</div><div class="kcard" style="text-align:center"><div style="font-size:28px;font-weight:900">${esc(a.txt)}</div><div class="kmut">${esc(a.pt||'')}</div><div style="margin-top:10px">${kSpeakBtn(a.txt)}</div></div><div id="sr" class="kmut" style="text-align:center;min-height:22px"></div>${hasSR?`<button class="kbtn p" id="mic">🎤 Falar</button><button class="kbtn w" id="sk" style="margin-top:10px">Pular</button>`:`<div class="kmut" style="text-align:center;margin-bottom:8px">Este aparelho não ouve a voz. Ouça, repita em voz alta e toque no botão.</div><button class="kbtn g" id="said">Eu falei! ✅</button><button class="kbtn w" id="sk" style="margin-top:10px">Pular</button>`}`;
  kBindSay(root);setTimeout(()=>ksay(a.txt,.7),300);
  $('#sk').onclick=()=>{KR.acts.splice(KR.i,1);kStep()};
  if(!hasSR){$('#said').onclick=()=>{$('#said').disabled=true;kAnswer(true,{skill:'speak',right:a.txt})};return}
  $('#mic').onclick=()=>{
    const m=$('#mic');m.disabled=true;m.textContent='🎧 Estou ouvindo…';
    const okL=listen(alts=>{
      const r=evalAns(alts,[a.txt]);const sc=r?r.score:0;
      $('#sr').textContent='Você disse: “'+(alts[0]||'')+'”';
      kAnswer(sc>=.7,{skill:'speak',right:a.txt,speak:a.txt,wid:a.w&&a.w.id});
    },ok=>{if(!ok&&$('#mic')){m.disabled=false;m.textContent='🎤 Tentar de novo'}});
    if(!okL){m.disabled=false;m.textContent='🎤 Falar'}
  };
}
/* --- dica de gramática --- */
function kRTip(a,root){
  root.innerHTML=`<div class="kq">Dica rápida</div><div class="kbig">${a.em}</div><div class="kcard"><h3 style="margin-bottom:8px">${esc(a.title)}</h3><p style="margin:0;font-size:18px;line-height:1.45">${esc(a.txt)}</p></div><button class="kbtn b" id="kn">Entendi! ➜</button>`;
  $('#kn').onclick=()=>{KR.i++;kStep()};
}
/* --- ouvir e ler frases --- */
function kRRead(a,root){
  root.innerHTML=`<div class="kq">Ouça e leia as frases</div>${a.sents.map((s,i)=>`<div class="kcard" style="padding:12px 14px"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;font-size:20px;font-weight:800">${esc(s.en)}</div>${kSpeakBtn(s.en)}</div><button class="kbtn w" style="margin-top:8px;padding:8px;font-size:14px" data-pt="${i}">🇧🇷 Ver tradução</button><div class="kmut" id="pt${i}" style="display:none;margin-top:6px;font-size:16px">${esc(s.pt)}</div></div>`).join('')}<button class="kbtn b" id="kn">Continuar ➜</button>`;
  kBindSay(root);root.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{$('#pt'+b.dataset.pt).style.display='block';b.style.display='none'});
  $('#kn').onclick=()=>{KR.i++;kStep()};
}
/* --- completar a frase --- */
function kRFill(a,root){
  root.innerHTML=`<div class="kq">Complete a frase</div><div class="kcard" style="text-align:center;font-size:24px;font-weight:800;line-height:1.5">${esc(a.b.pre)}<span style="display:inline-block;min-width:80px;border-bottom:4px solid #8e5df0;margin:0 4px">&nbsp;</span>${esc(a.b.post)}</div><div class="kmut" style="text-align:center;margin-bottom:6px">${esc(a.b.pt)}</div><div class="kgrid">${a.opts.map((o,i)=>`<button class="kopt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=a.opts[+b.dataset.i].toLowerCase()===a.b.ans.toLowerCase();
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i].toLowerCase()===a.b.ans.toLowerCase())x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{skill:'sent',right:a.b.full,speak:a.b.full})});
}
/* --- montar a frase --- */
function kROrder(a,root){
  const words=a.full.replace(/[.!?]$/,'').split(' '),endp=(a.full.match(/[.!?]$/)||[''])[0];
  let pool=kShuf(words.map((w,i)=>({w,i}))),ans=[];
  if(pool.map(x=>x.w).join(' ')===words.join(' '))pool=pool.reverse();
  const draw=()=>{
    root.innerHTML=`<div class="kq">Monte a frase</div><div class="kmut" style="text-align:center">${esc(a.pt)}</div><div class="kline" id="al">${ans.map((x,k)=>`<button class="kchipw" data-a="${k}">${esc(x.w)}</button>`).join('')}</div><div id="pl">${pool.map((x,k)=>`<button class="kchipw" data-p="${k}">${esc(x.w)}</button>`).join('')}</div><button class="kbtn g" id="oc" style="margin-top:14px" ${pool.length?'disabled':''}>Verificar</button>`;
    root.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ans.push(pool.splice(+b.dataset.p,1)[0]);draw()});
    root.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{pool.push(ans.splice(+b.dataset.a,1)[0]);draw()});
    $('#oc').onclick=()=>{const got=ans.map(x=>x.w).join(' ')+endp,ok=norm(got)===norm(a.full);
      root.querySelectorAll('button').forEach(x=>x.disabled=true);kAnswer(ok,{skill:'sent',right:a.full,speak:a.full})};
  };draw();
}
/* --- ouvir a frase e escolher a tradução --- */
function kRLsent(a,root){
  root.innerHTML=`<div class="kq">O que a frase quer dizer?</div><div style="text-align:center;margin:6px 0">${kSpeakBtn(a.en)}</div><div class="kcard" style="text-align:center;font-size:20px;font-weight:800">${esc(a.en)}</div>${a.opts.map((o,i)=>`<button class="kopt" style="width:100%;margin-bottom:10px;font-size:17px" data-i="${i}">${esc(o)}</button>`).join('')}`;
  kBindSay(root);setTimeout(()=>ksay(a.en,.75),300);
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=a.opts[+b.dataset.i]===a.pt;
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i]===a.pt)x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{skill:'listen',right:a.pt})});
}
/* --- conversa: escolher a resposta --- */
function kRReply(a,root){
  root.innerHTML=`<div class="kq">Escolha a resposta</div><div class="ksc"><div style="font-size:40px">🧑‍🏫</div><div class="bub"><b style="font-size:20px">${esc(a.q)}</b> ${kSpeakBtn(a.q)}<div class="kmut">${esc(a.qpt||'')}</div></div></div>${a.opts.map((o,i)=>`<button class="kopt" style="width:100%;margin-bottom:10px;font-size:18px" data-i="${i}">${esc(o)}</button>`).join('')}`;
  kBindSay(root);setTimeout(()=>ksay(a.q,.75),300);
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=a.opts[+b.dataset.i]===a.right;
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i]===a.right)x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{skill:'sent',right:a.right,speak:a.right})});
}
/* --- cena da sexta (conversa em várias falas) --- */
function kRScene(a,root){
  const sc=a.scene,t=sc.turns[a.turn];
  root.innerHTML=`<div class="kq">${sc.em} ${esc(sc.t)} <span class="kmut">(${a.turn+1}/${sc.turns.length})</span></div><div class="ksc"><div style="font-size:40px">${sc.em}</div><div class="bub"><b style="font-size:20px">${esc(t[0])}</b> ${kSpeakBtn(t[0])}<div class="kmut">${esc(t[1])}</div></div></div>${a.opts.map((o,i)=>`<button class="kopt" style="width:100%;margin-bottom:10px;font-size:18px" data-i="${i}">${esc(o)}</button>`).join('')}`;
  kBindSay(root);setTimeout(()=>ksay(t[0],.75),300);
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=a.opts[+b.dataset.i]===t[2];
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i]===t[2])x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{skill:'sent',right:t[2],speak:t[2]})});
}
function kSceneActs(sc){return sc.turns.map((t,i)=>({k:'scene',scene:sc,turn:i,opts:kShuf([t[2],t[3],t[4]])}))}

/* --- jogo da memória --- */
function kRMem(a,root){
  const ws=a.words,cards=kShuf(ws.flatMap(w=>[{id:w.id,face:w.pt,kind:'e'},{id:w.id,face:w.en,kind:'w',w:w.en}]));
  KR.memCards=cards;let first=null,lock=false,moves=0,found=0;const bad=new Set(),seen=new Set();
  root.innerHTML=`<div class="kq">Jogo da memória: ache os pares</div><div class="kmut" style="text-align:center;margin-bottom:8px" id="mc">Jogadas: 0</div><div class="mem">${cards.map((c,i)=>`<button data-c="${i}" aria-label="carta">❓</button>`).join('')}</div>`;
  root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{
    if(lock||b.classList.contains('f')||b.classList.contains('m'))return;
    const c=cards[+b.dataset.c];b.classList.add('f');b.innerHTML=`<small>${esc(c.face)}</small>`;if(c.kind==='w')ksay(c.w,.8);
    if(first===null){first=b;return}
    moves++;$('#mc').textContent='Jogadas: '+moves;
    const c0=cards[+first.dataset.c];
    if(c0.id===c.id&&c0.kind!==c.kind){first.classList.add('m');b.classList.add('m');found++;first=null;
      const r=KR.wres[c.id]=KR.wres[c.id]||{ok:0,bad:0};if(!bad.has(c.id))r.ok++;
      if(found===ws.length){const ok=moves<=ws.length*2;KR.tot++;if(ok){KR.ok++;KR.xp+=15}else{KR.bad++;KR.xp+=5}
        const d=kDay();d.ex[1]++;if(ok)d.ex[0]++;const s=(d.sk.read=d.sk.read||[0,0]);s[1]++;if(ok)s[0]++;
        $('#kfb').innerHTML=`<div class="kfb ok"><b>Você achou todos os pares em ${moves} jogadas! 🎉</b><button class="kbtn g" id="knx">Continuar</button></div>`;$('#knx').onclick=()=>{KR.i++;kStep()}}}
    else{lock=true;[c0.id,c.id].forEach(x=>bad.add(x));
      [c0.id,c.id].forEach(x=>{const r=KR.wres[x]=KR.wres[x]||{ok:0,bad:0};if(!seen.has(x)){r.bad++;seen.add(x)}});
      setTimeout(()=>{first.classList.remove('f');first.textContent='❓';b.classList.remove('f');b.textContent='❓';first=null;lock=false},800)}
  });
}
/* --- quiz relâmpago (45 s) --- */
function kRSpeed(a,root){
  const pool=a.words,T=window.__kSpeedT||45;let left=T,score=0,tot=0,cur=null,timer=null,over=false;
  const nextQ=()=>{if(over)return;const w=pool[Math.floor(Math.random()*pool.length)];cur={w,opts:kOpts(w,pool,4),rev:Math.random()<.35};
    root.querySelector('#sq').innerHTML=`<div style="text-align:center;font-size:34px;font-weight:900;margin:14px 0 4px;color:#2b2150;background:#fff;border-radius:20px;padding:18px 8px">${esc(cur.rev?w.en:w.pt)}</div><div class="kgrid" style="margin-top:12px">${cur.opts.map((o,i)=>`<button class="kopt" data-i="${i}">${esc(cur.rev?o.pt:o.en)}</button>`).join('')}</div>`;
    root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(over)return;const ok=cur.opts[+b.dataset.i].id===cur.w.id;tot++;
      const r=KR.wres[cur.w.id]=KR.wres[cur.w.id]||{ok:0,bad:0};if(ok){score++;r.ok++;b.classList.add('ok')}else{r.bad++;b.classList.add('no')}
      setTimeout(nextQ,ok?150:350)})};
  root.innerHTML=`<div class="kq">Quiz relâmpago ⚡</div><div class="krow"><span class="kchip" id="tm">⏱ ${T}s</span><span class="kchip" id="sc">Pontos: 0</span></div><div id="sq" style="margin-top:8px"></div>`;
  nextQ();
  timer=setInterval(()=>{if(!KR||KR.acts[KR.i]!==a){clearInterval(timer);return}left--;$('#tm').textContent='⏱ '+left+'s';$('#sc').textContent='Pontos: '+score;
    if(left<=0){clearInterval(timer);over=true;const ok=score>=Math.max(6,Math.round(tot*.7));KR.tot++;if(ok){KR.ok++}else KR.bad++;KR.xp+=Math.min(40,score*3);
      K.best.speed=Math.max(K.best.speed||0,score);const d=kDay();d.ex[1]++;if(ok)d.ex[0]++;
      root.querySelector('#sq').innerHTML='';
      $('#kfb').innerHTML=`<div class="kfb ${ok?'ok':'no'}"><b>${score} pontos! ${score>=(K.best.speed||0)?'🏆 Novo recorde!':'Recorde: '+K.best.speed}</b><button class="kbtn ${ok?'g':''}" id="knx">Continuar</button></div>`;$('#knx').onclick=()=>{KR.i++;kStep()}}},1000);
}

/* ---------- fim da lição ---------- */
function kFinish(){
  if(!KR||KR.done)return;KR.done=true;
  const r=KR,def=r.def,pct=r.tot?Math.round(r.ok/Math.max(1,r.ok+r.bad)*100):100;
  // palavras: sobe/desce de caixa uma vez por lição
  Object.keys(r.wres).forEach(id=>{const x=r.wres[id],tot=x.ok+x.bad;if(!tot)return;
    const w=K.words[id]=K.words[id]||{b:0,ok:0,bad:0,seen:0,due:0};w.seen++;w.ok+=x.ok;w.bad+=x.bad;
    if(x.ok/tot>=.75)w.b=Math.min(5,w.b+1);else w.b=Math.max(1,w.b-1);
    w.due=kNowTs()+KINT[w.b]*86400000;
    if(w.b>=2&&!K.wfirst[id])K.wfirst[id]=kToday()});
  const stars=pct>=90?3:pct>=75?2:pct>=60?1:0;
  let xp=r.xp+(stars*10);K.xp+=xp;
  const d=kDay();
  if(!def.noLesson){
    const prev=K.lessons[def.id]||{};
    if(def.review||def.friday){d.les=(d.les||0)+(def.review?0:0)}
    else{K.lessons[def.id]={done:stars>=1,stars:Math.max(prev.stars||0,stars),best:Math.max(prev.best||0,pct),ts:kToday(),n:(prev.n||0)+1};
      if(stars>=1)d.les=(d.les||0)+1;K.llog.push({d:kToday(),id:def.id,pct});if(K.llog.length>600)K.llog.shift()}
    if(pct===100&&!def.review&&!def.friday)kBadge('perfect');
  }
  kCheckBadges();kSave();kActive(false);
  const opts=r.opts;KR=null;
  if(opts.onDone)return opts.onDone({pct,stars,xp,ok:r.ok,bad:r.bad});
  const nb=(K.newBadges||[]).splice(0);
  const nxt=def.review||def.friday?null:kNextLesson();
  kfull(`<div class="kcard" style="text-align:center"><div class="kconf">${stars>=3?'🏆':stars===2?'🎉':stars===1?'👏':'💪'}</div><h2>${stars>=1?'Lição concluída!':'Quase lá!'}</h2><div style="font-size:42px;margin:8px 0">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p class="kmut" style="margin:0">Acertos: <b>${pct}%</b> · +${xp} pontos</p>${stars<1?'<p style="font-size:16px">Precisa de 60% para liberar a próxima. Vamos tentar de novo? As palavras difíceis vão voltar no Reforço.</p>':''}${nb.length?`<div style="margin-top:10px">${nb.map(id=>{const b=KBADGES.find(x=>x.id===id);return b?`<span class="kchip" style="margin:3px">${b.em} ${b.t}</span>`:''}).join('')}</div>`:''}</div>${nxt&&stars>=1?`<button class="kbtn g" id="kn">Próxima lição ➜</button>`:''}<button class="kbtn ${stars<1?'':'w'}" id="kr" style="margin-top:12px">${stars<1?'Tentar de novo':'Início'}</button>`);
  const n=$('#kn');if(n)n.onclick=()=>kOpenLesson(nxt.id);
  $('#kr').onclick=()=>{if(stars<1)kOpenLesson(def.id);else kHome()};
}
function kOpenLesson(id){
  const L=kLessons().find(x=>x.id===id);if(!L)return kHome();
  if(!kUnlocked(id))return toast('Termine a lição anterior primeiro 🙂');
  kStart(L.p==='c'?kBuildSent(L.u):kBuildVocab(L.u,L.p));
}
function kStartReview(){
  const d=kBuildReview();if(!d.acts.length)return toast('Ainda não há palavras para reforçar. Faça uma lição primeiro 😉');
  kStart(d);
}

/* ============================================================
   TELA INICIAL DA CRIANÇA
   ============================================================ */
const kIsFriday=()=>kNowD().getDay()===5||K.unlockFri===kToday();
function kTodayMin(){return Math.floor(((K.days[kToday()]||{}).sec||0)/60)}
function kHome(){
  if(!kReady())return kParentGate('setup');
  KR=null;kActive(true);kAutoReports();
  const cfg=kCfg(),min=kTodayMin(),goal=cfg.dailyMin,pct=Math.min(100,Math.round(min/goal*100)),
    mon=kMon(kToday()),wk=kWeekStats(mon),next=kNextLesson(),due=kDueWords().length+kHardWords(3).length,
    fri=kIsFriday(),fs=K.fri[mon]||{};
  const dayToFri=(5-kNowD().getDay()+7)%7;
  kfull(`<div class="ktop"><button class="kx" id="kexit" aria-label="Sair">✕</button><div style="flex:1"><div style="font-size:20px;font-weight:900">${esc(K.child.av)} Oi, ${esc(K.child.name||'amigo')}!</div><div class="kmut">Nível ${kLvl()} · ${kLvlName()} · ${K.xp} pts</div></div><span class="kchip">🔥 ${kStreak()}</span></div>
  <div class="kcard"><div class="krow" style="gap:14px"><div style="flex:0 0 84px">${kRing(pct,min+'/'+goal)}</div><div><b style="font-size:18px">Meta de hoje</b><div class="kmut">${min>=goal?'Meta batida! 🎉':'Faltam '+(goal-min)+' min para a meta'}</div><div class="kmut">Semana: ${wk.daysOk} de ${cfg.days} dias ✅</div></div></div></div>
  ${next?`<button class="kbtn" id="knext" style="margin:6px 0">▶ ${esc(next.u.em)} ${esc(next.u.t)} · ${KPARTS[next.p]}</button>`:`<div class="kcard">🏆 Você completou todas as lições! Use o Reforço e a Sexta Divertida.</div>`}
  ${due?`<button class="kbtn p" id="krev" style="margin:10px 0">🧠 Reforço inteligente (${due})</button>`:''}
  <button class="kbtn ${fri?'g':'w'}" id="kfri" style="margin:6px 0">${fri?`🎉 Sexta Divertida ${fs.done?'✅':'— jogue agora!'}`:`🎉 Sexta Divertida (em ${dayToFri} dia${dayToFri===1?'':'s'})`}</button>
  <h3 style="margin:16px 4px 4px">Unidades</h3>
  ${KU.map(u=>{const ls=['a','b','c'].map(p=>({id:u.id+p,p,st:kStars(u.id+p),ok:kUnlocked(u.id+p)}));const lock=!ls[0].ok;
    return `<div class="kunit ${lock?'lock':''}" data-u="${u.id}"><div class="em" style="background:${u.col}22">${lock?'🔒':u.em}</div><div style="flex:1"><b style="font-size:17px">${esc(u.t)}</b><div class="kmut">${esc(u.pt)}</div><div class="kls">${ls.map(l=>`<span class="${l.st?'d':(l.ok?'n':'')}" data-l="${l.id}">${KPARTS[l.p]} ${l.st?'⭐'.repeat(l.st):l.ok?'▶':'🔒'}</span>`).join('')}</div></div></div>`}).join('')}
  <h3 style="margin:16px 4px 4px">Conquistas</h3><div class="kcard">${KBADGES.map(b=>`<span class="kchip" style="margin:3px;${K.badges[b.id]?'':'opacity:.35'}" title="${esc(b.d)}">${b.em} ${esc(b.t)}</span>`).join('')}</div>
  <button class="kbtn w" id="kpar" style="margin-top:14px">🔒 Área dos pais</button>`);
  $('#kexit').onclick=()=>{kActive(false);go('hoje')};
  const n=$('#knext');if(n)n.onclick=()=>kOpenLesson(next.id);
  const rv=$('#krev');if(rv)rv.onclick=kStartReview;
  $('#kfri').onclick=()=>{if(fri)kFriday();else toast('A Sexta Divertida abre na sexta-feira 🎉')};
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=e=>{e.stopPropagation();kOpenLesson(b.dataset.l)});
  $('#kpar').onclick=()=>{kActive(false);kParentGate('open')};
}
function kRing(p,label){
  const r=34,c=2*Math.PI*r,o=c*(1-p/100);
  return `<svg viewBox="0 0 84 84" width="84" height="84"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#efe9fb" stroke-width="10"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="#12b886" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" font-size="15" font-weight="800" fill="#2b2150">${label}</text></svg>`;
}

/* ============================================================
   SEXTA DIVERTIDA
   ============================================================ */
function kFriWords(){
  const mon=kMon(kToday());
  const set=new Map();
  Object.keys(K.days).filter(d=>d>=mon&&d<=kAdd(mon,6)).forEach(()=>{});
  const W=kAllWords();
  // palavras estudadas (qualquer lição feita) com preferência pelas mais recentes
  Object.keys(K.words).forEach(id=>{if(W[id])set.set(id,W[id])});
  let ws=[...set.values()];
  if(ws.length<8){const nx=kNextLesson();const extra=KU.slice(0,3).flatMap(u=>u.vocab);ws=ws.concat(extra.filter(w=>!set.has(w.id)))}
  return ws;
}
function kFriday(){
  const mon=kMon(kToday());K.fri[mon]=K.fri[mon]||{st:{}};const f=K.fri[mon];
  const s=f.st,tick=k=>s[k]?' ✅':'',scn=KSCENES.filter(x=>s['sc_'+x.id]).length;
  kActive(true);
  kfull(`<div class="ktop"><button class="kx" id="kx2">✕</button><div style="flex:1;font-size:22px;font-weight:900">🎉 Sexta Divertida</div></div>
  <div class="kmut" style="margin:0 4px 6px">Jogos, conversas e um teste rápido para fechar a semana. Faça o <b>teste rápido</b> e mais 2 atividades para completar!</div>
  <button class="kbtn b" id="f1" style="margin:8px 0">🧩 Jogo da memória${tick('memory')}</button>
  <button class="kbtn p" id="f2" style="margin:8px 0">⚡ Quiz relâmpago${tick('speed')}</button>
  <button class="kbtn" id="f3" style="margin:8px 0">🔁 Revisão da semana${tick('review')}</button>
  <button class="kbtn g" id="f4" style="margin:8px 0">🗣️ Situações reais (${scn}/${KSCENES.length})</button>
  <button class="kbtn" id="f5" style="margin:8px 0;background:linear-gradient(180deg,#f6b93b,#e58e26);box-shadow:0 5px 0 #b06a12">📝 Teste rápido${s.test?' ✅ '+s.test+'%':''}</button>
  ${f.done?'<div class="kcard" style="text-align:center">🏆 Sexta Divertida completa!</div>':''}`);
  $('#kx2').onclick=()=>{kActive(false);kHome()};
  const run=(key,def)=>{def.friday=true;def.noLesson=true;kStart(def,{onDone:res=>{kFriDone(key,res)}})};
  $('#f1').onclick=()=>{const w=kPick(kFriWords(),8);run('memory',{id:'fri-memory',title:'Memória',acts:[{k:'memory',words:w}],words:w})};
  $('#f2').onclick=()=>{const w=kFriWords();run('speed',{id:'fri-speed',title:'Quiz',acts:[{k:'speed',words:w}],words:w})};
  $('#f3').onclick=()=>{const w=kPick(kFriWords(),8),acts=[];w.forEach(x=>acts.push({k:'lpic',w:x,opts:kOptsU(x)}));kPick(w,3).forEach(x=>acts.push({k:'type',w:x}));
    run('review',{id:'fri-review',title:'Revisão',acts:kShuf(acts),words:w})};
  $('#f4').onclick=()=>kSceneMenu();
  $('#f5').onclick=()=>kFriTest();
}
function kSceneMenu(){
  const mon=kMon(kToday()),f=K.fri[mon];
  kfull(`<div class="ktop"><button class="kx" id="kx2">✕</button><div style="flex:1;font-size:22px;font-weight:900">🗣️ Situações reais</div></div>${KSCENES.map(sc=>`<button class="kbtn ${f.st['sc_'+sc.id]?'g':'b'}" data-sc="${sc.id}" style="margin:8px 0">${sc.em} ${esc(sc.t)}${f.st['sc_'+sc.id]?' ✅':''}</button>`).join('')}`);
  $('#kx2').onclick=kFriday;
  app.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const sc=KSCENES.find(x=>x.id===b.dataset.sc);
    kStart({id:'fri-sc-'+sc.id,title:sc.t,acts:kSceneActs(sc),words:[],friday:true,noLesson:true},{onDone:res=>{kFriDone('sc_'+sc.id,res)}})});
}
function kFriTest(){
  const pool=kFriWords(),ws=kPick(pool,10),acts=[];
  ws.forEach((w,i)=>acts.push(i%3===0?{k:'lpic',w,opts:kOptsU(w)}:i%3===1?{k:'wpic',w,opts:kOptsU(w)}:{k:'type',w}));
  kStart({id:'fri-test',title:'Teste rápido',acts:kShuf(acts),words:ws,friday:true,noLesson:true},{noRetry:true,onDone:res=>kFriDone('test',res)});
}
function kFriDone(key,res){
  const mon=kMon(kToday());K.fri[mon]=K.fri[mon]||{st:{}};const f=K.fri[mon];
  if(key==='test'){f.st.test=res.pct;K.tests.push({d:kToday(),pct:res.pct});if(res.pct>=80)kBadge('test')}
  else if(res.pct>=50||key.startsWith('sc_'))f.st[key]=true;
  const others=['memory','speed','review'].filter(k=>f.st[k]).length+KSCENES.filter(x=>f.st['sc_'+x.id]).length;
  if(f.st.test!==undefined&&others>=2&&!f.done){f.done=true;kDay().friDone=true;kBadge('fri')}
  kSave();kActive(false);
  const nb=(K.newBadges||[]).splice(0);
  kfull(`<div class="kcard" style="text-align:center"><div class="kconf">${res.pct>=80?'🏆':res.pct>=50?'🎉':'💪'}</div><h2>${key==='test'?'Teste: '+res.pct+'%':'Muito bem!'}</h2><p class="kmut">+${res.xp} pontos</p>${f.done?'<p style="font-size:18px"><b>Sexta Divertida completa! 🎉</b></p>':''}${nb.map(id=>{const b=KBADGES.find(x=>x.id===id);return b?`<span class="kchip" style="margin:3px">${b.em} ${b.t}</span>`:''}).join('')}</div><button class="kbtn g" id="kn">Voltar à Sexta Divertida</button>`);
  $('#kn').onclick=kFriday;
}
