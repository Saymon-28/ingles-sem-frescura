/* ============================================================
   MÓDULO INFANTIL (v54) — ÁREA DOS PAIS
   PIN, metas, recompensas (sem semana incompleta), relatório mensal,
   dashboard e backup. Depende de kids-data.js e kids.js.
   ============================================================ */

/* ---------- semanas: estatísticas e recompensa ---------- */
function kWeekStatsLive(mon,cfg){
  const days=[];let min=0,daysOk=0,les=0,ex=[0,0],fri=false;
  for(let i=0;i<7;i++){
    const dt=kAdd(mon,i),d=K.days[dt],m=d?d.sec/60:0;
    days.push({dt,min:Math.round(m*10)/10});min+=m;if(m>=cfg.dailyMin)daysOk++;
    if(d){les+=d.les||0;ex[0]+=(d.ex||[0,0])[0];ex[1]+=(d.ex||[0,0])[1];if(d.friDone)fri=true}
  }
  const end=kAdd(mon,6),ft=K.tests.filter(t=>t.d>=mon&&t.d<=end).map(t=>t.pct);
  return {days,min:Math.round(min),daysOk,les,ex,fri,test:ft.length?Math.max.apply(null,ft):null,
    newW:Object.values(K.wfirst).filter(d=>d>=mon&&d<=end).length,studied:days.filter(x=>x.min>=1).length};
}
function kWeekStats(mon){const w=K.weeks[mon];return w?w.st:kWeekStatsLive(mon,kCfgFor(mon))}
function kExtraOk(e,st,mon){
  if(e.type==='fri')return !!st.fri;
  if(e.type==='test')return st.test!==null&&st.test>=80;
  if(e.type==='words')return st.newW>=(e.n||10);
  if(e.type==='lessons')return st.les>=(e.n||3);
  if(e.type==='manual')return !!K.manual[mon+'|'+e.id];
  return false;
}
function kCloseWeeks(){
  const startMon=kMon(K.created),cur=kMon(kToday());let ch=false;
  for(let mon=startMon;mon<cur;mon=kAdd(mon,7)){
    if(!K.weeks[mon]){const cfg=kCfgFor(mon);K.weeks[mon]={cfg,st:kWeekStatsLive(mon,cfg),closed:kToday()};ch=true}
  }
  if(ch)kSave();
}
function kEvalWeek(mon){
  const t=kToday(),sun=kAdd(mon,6),fz=K.weeks[mon];
  const cfg=fz?fz.cfg:kCfgFor(mon),st=fz?fz.st:kWeekStatsLive(mon,cfg);
  const partial=K.created>mon,ended=t>sun,counts=!partial||!!K.count[mon];
  const ex=cfg.extras||[],req=ex.filter(e=>e.req),bonus=ex.filter(e=>!e.req);
  const pen=+cfg.penalty||0;                       // desconto (R$) por dia que faltou para a meta de dias
  const missed=Math.max(0,cfg.days-st.daysOk),discount=Math.round(pen*missed*100)/100;
  const base=(st.daysOk>=cfg.days||pen>0)&&req.every(e=>kExtraOk(e,st,mon));
  let status=!ended?'andamento':(!counts?'parcial':(base?'cumprida':'nao'));
  const bon=status==='cumprida'?bonus.filter(e=>kExtraOk(e,st,mon)).reduce((a,e)=>a+(+e.bonus||0),0):0;
  let total=status==='cumprida'?Math.max(0,Math.round((cfg.reward+bon-discount)*100)/100):0;
  if(status==='cumprida'&&total<=0)status='nao';   // o desconto zerou a recompensa
  const paid=Math.round(K.pay.filter(p=>p.week===mon).reduce((a,p)=>a+p.amount,0)*100)/100;
  return {mon,sun,cfg,st,ended,partial,status,base,bon,missed,discount,total,paid,pending:Math.max(0,Math.round((total-paid)*100)/100),req,bonus};
}
function kWeeksList(n){
  const out=[],startMon=kMon(K.created);let mon=kMon(kToday());
  for(let i=0;i<(n||12)&&mon>=startMon;i++){out.push(kEvalWeek(mon));mon=kAdd(mon,-7)}
  return out;
}
function kPendingAll(){return Math.round(kWeeksList(400).reduce((a,w)=>a+w.pending,0)*100)/100}
function kPayWeek(mon,note){
  const ev=kEvalWeek(mon);if(ev.pending<=0)return false;          // evita pagamento em duplicidade
  K.pay.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),week:mon,amount:ev.pending,ts:kToday(),note:note||''});
  kSave();return true;
}

/* ---------- mês: estatísticas e relatório ---------- */
const kHM=sec=>{const m=Math.round(sec/60);return Math.floor(m/60)+'h '+kP2(m%60)+'min'};
function kMonthStats(ym){
  const start=ym+'-01',end=kAdd(kYMadd(ym,1)+'-01',-1);
  let sec=0,sd=0,les=0,ex=[0,0];const sk={},bw={};
  Object.keys(K.days).filter(d=>d>=start&&d<=end).forEach(dt=>{
    const d=K.days[dt];sec+=d.sec||0;if((d.sec||0)>=60)sd++;les+=d.les||0;
    ex[0]+=(d.ex||[0,0])[0];ex[1]+=(d.ex||[0,0])[1];
    Object.keys(d.sk||{}).forEach(k=>{const s=sk[k]=sk[k]||[0,0];s[0]+=d.sk[k][0];s[1]+=d.sk[k][1]});
    Object.keys(d.bw||{}).forEach(k=>{bw[k]=(bw[k]||0)+d.bw[k]});
  });
  // a semana (seg-dom) pertence ao mês em que cai o seu DOMINGO; assim o relatório do mês só usa semanas já encerradas
  const weeks=[];for(let m=kMon(start);kAdd(m,6)<=end;m=kAdd(m,7)){if(kAdd(m,6)>=start&&m>=kMon(K.created))weeks.push(kEvalWeek(m))}
  const W=kAllWords(),skAcc={};Object.keys(sk).forEach(k=>{if(sk[k][1]>=3)skAcc[k]=Math.round(sk[k][0]/sk[k][1]*100)});
  const known=Object.values(K.wfirst).filter(d=>d<=end).length,knownBefore=Object.values(K.wfirst).filter(d=>d<start).length;
  const tests=K.tests.filter(t=>t.d>=start&&t.d<=end).map(t=>t.pct);
  const units=KU.filter(u=>['a','b','c'].every(p=>K.lessons[u.id+p]&&K.lessons[u.id+p].done&&K.lessons[u.id+p].ts<=end)).map(u=>u.t);
  const lessonsDone=K.llog.filter(l=>l.d>=start&&l.d<=end);
  const learnedList=Object.keys(K.wfirst).filter(id=>K.wfirst[id]>=start&&K.wfirst[id]<=end&&W[id]).map(id=>W[id].en);
  return {ym,sec,studyDays:sd,lessons:Math.max(les,lessonsDone.length),acc:ex[1]?Math.round(ex[0]/ex[1]*100):null,exN:ex[1],skAcc,
    top:Object.keys(bw).filter(id=>W[id]).sort((a,b)=>bw[b]-bw[a]).slice(0,6).map(id=>({en:W[id].en,pt:W[id].pt,em:W[id].em,n:bw[id]})),
    known,newWords:known-knownBefore,learnedList:learnedList.slice(0,40),units,tests,
    weeks:weeks.map(w=>({mon:w.mon,status:w.status,missed:w.missed,discount:w.status==='cumprida'?w.discount:0,daysOk:w.st.daysOk,goalDays:w.cfg.days,total:w.total,paid:w.paid,min:w.st.min})),
    weeksOk:weeks.filter(w=>w.status==='cumprida').length,weeksCount:weeks.filter(w=>w.status!=='parcial').length,
    earned:Math.round(weeks.reduce((a,w)=>a+w.total,0)*100)/100,
    paidMonth:Math.round(K.pay.filter(p=>p.ts>=start&&p.ts<=end).reduce((a,p)=>a+p.amount,0)*100)/100,
    payList:K.pay.filter(p=>p.ts>=start&&p.ts<=end).map(p=>({week:p.week,amount:p.amount,ts:p.ts,note:p.note})),
    lastWeekEnded:true};
}
const kSkName={listen:'Compreensão auditiva',read:'Leitura e vocabulário',write:'Escrita',speak:'Fala e pronúncia',sent:'Formação de frases'};
function kRecs(m,prev){
  const r=[],cfg=kCfg();
  if(m.studyDays<cfg.days*3)r.push('Criar uma rotina: o mesmo horário todos os dias (ex.: depois da escola) ajuda a manter a regularidade.');
  const low=Object.keys(m.skAcc).sort((a,b)=>m.skAcc[a]-m.skAcc[b])[0];
  if(low&&m.skAcc[low]<75)r.push('Reforçar '+kSkName[low].toLowerCase()+' ('+m.skAcc[low]+'% de acerto): repetir as lições dessa parte e usar o Reforço inteligente.');
  if(m.skAcc.speak!==undefined&&m.skAcc.speak<70)r.push('Incentivar a fala em voz alta: pedir que repita as frases para você ouvir.');
  if(m.newWords<10)r.push('Poucas palavras novas no mês: meta de pelo menos 2 lições por semana.');
  if(m.weeksCount&&m.weeksOk<m.weeksCount)r.push('Conversar com a criança sobre as semanas em que a meta não foi cumprida e combinar um plano simples.');
  if(prev&&prev.sec&&m.sec<prev.sec*.8)r.push('O tempo de estudo caiu em relação ao mês anterior: reveja se a meta diária está realista.');
  if(!r.length)r.push('Excelente mês! Mantenha o ritmo e considere aumentar um pouco a meta diária.');
  r.push('Aproveitar as Sextas Divertidas para praticar conversas reais (restaurante, escola, viagem) em família.');
  return r;
}
function kAutoReports(){
  if(!K||!K.pin)return;
  kCloseWeeks();
  const cur=kYM(kToday());let ym=kYM(K.created),ch=false;
  while(ym<cur){
    if(!K.reports[ym]){const m=kMonthStats(ym);if(m.lastWeekEnded){K.reports[ym]=Object.assign(m,{gen:kToday()});K.newReport=ym;ch=true}}
    ym=kYMadd(ym,1);
  }
  if(ch)kSave();
}

/* ---------- PIN ---------- */
async function kHash(pin,salt){
  const s=salt+':'+pin;
  try{const b=new TextEncoder().encode(s),h=await crypto.subtle.digest('SHA-256',b);return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  catch(e){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'f'+h}
}
const KP={ok:0,tries:0,lock:0,tab:'dash',mon:null};
function kPinPad(title,sub,onDone,onBack,extra){
  let v='';
  kfull(`<div class="ktop"><button class="kx" id="kb">✕</button><div style="flex:1;font-size:21px;font-weight:900">${esc(title)}</div></div><div class="kcard" style="text-align:center"><div style="font-size:42px">🔒</div><p class="kmut" style="margin:4px 0">${esc(sub)}</p><div class="pin" id="pd">${'<i></i>'.repeat(4)}</div><div id="pm" class="kmut" style="min-height:22px;color:#c0392b"></div><div class="ukey">${[1,2,3,4,5,6,7,8,9,'⌫',0,''].map(n=>`<button data-k="${n}" ${n===''?'style="visibility:hidden"':''}>${n}</button>`).join('')}</div>${extra||''}</div>`);
  const dots=()=>[...document.querySelectorAll('#pd i')].forEach((d,i)=>d.classList.toggle('on',i<v.length));
  $('#kb').onclick=onBack;
  document.querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{
    const k=b.dataset.k;if(k==='⌫')v=v.slice(0,-1);else if(k!==''&&v.length<4)v+=k;dots();
    if(v.length===4){const pin=v;v='';const msg=await onDone(pin);setTimeout(()=>{dots();const pm=$('#pm');if(pm&&msg)pm.textContent=msg},50)}
  });
}
function kParentGate(mode){
  if(!K)kLoad();
  if(!K.pin)return kSetup();
  if(KP.ok>Date.now())return kParent(KP.tab||'dash');
  kActive(false);
  const ask=()=>{
    const left=Math.ceil((KP.lock-Date.now())/1000);
    kPinPad('Área dos pais',left>0?'Muitas tentativas. Aguarde '+left+' s.':'Digite o PIN de 4 números',async pin=>{
      if(KP.lock>Date.now())return 'Aguarde '+Math.ceil((KP.lock-Date.now())/1000)+' s…';
      const h=await kHash(pin,K.salt||'');
      if(h===K.pin){KP.tries=0;KP.ok=Date.now()+5*60000;kParent(KP.tab||'dash');return ''}
      KP.tries++;if(KP.tries>=5){KP.lock=Date.now()+60000;KP.tries=0;return 'Muitas tentativas. Aguarde 60 s.'}
      return 'PIN incorreto ('+KP.tries+' de 5).';
    },()=>{if(mode==='open'&&kReady())kHome();else go('hoje')},
    `<button class="kbtn w" id="kfp" style="margin-top:6px;font-size:14px;padding:10px">Esqueci o PIN</button>`);
    const f=$('#kfp');if(f)f.onclick=kForgotPin;
  };ask();
}
function kForgotPin(){
  kfull(`<div class="ktop"><button class="kx" id="kb">✕</button><div style="flex:1;font-size:21px;font-weight:900">Esqueci o PIN</div></div><div class="kcard"><p style="margin:0 0 10px">Por segurança, não dá para recuperar o PIN. O único jeito é <b>apagar os dados do módulo infantil</b> (progresso, relatórios e recompensas) e começar de novo. O app dos adultos <b>não</b> é afetado.</p><p class="kmut">Se tiver um backup do módulo infantil (arquivo .json), você poderá restaurá-lo depois.</p><label class="kf">Para confirmar, escreva APAGAR</label><input class="kf" id="cf" autocomplete="off" autocapitalize="characters"><button class="kbtn" id="ok" style="margin-top:12px">Apagar e criar novo PIN</button></div>`);
  $('#kb').onclick=()=>kParentGate('open');
  $('#ok').onclick=()=>{if($('#cf').value.trim().toUpperCase()!=='APAGAR')return toast('Escreva APAGAR para confirmar.');K=kDefault();KP.ok=0;kSave();kSetup()};
}

/* ---------- configuração inicial ---------- */
const KAVS=['🦊','🐼','🦁','🐯','🐸','🐙','🦄','🚀','⚽','🎮'];
function kSetup(){
  if(!K)kLoad();kActive(false);
  const c=kCfg();
  kfull(`<div class="ktop"><button class="kx" id="kb">✕</button><div style="flex:1;font-size:21px;font-weight:900">Módulo infantil</div></div>
  <div class="kcard"><b>Vamos configurar (feito por um responsável)</b><p class="kmut" style="margin:6px 0 0">O módulo é separado do seu app: não altera aulas, dados nem ajustes que você já tem. Idade-alvo: 11 anos.</p>
  <label class="kf">Nome da criança</label><input class="kf" id="sn" maxlength="20" value="${esc(K.child.name||'')}">
  <label class="kf">Avatar</label><div id="sa">${KAVS.map(a=>`<button class="kchipw" data-a="${a}" style="font-size:26px;${K.child.av===a?'border-color:#8e5df0':''}">${a}</button>`).join('')}</div>
  <label class="kf">Meta de estudo por dia (minutos)</label><input class="kf" id="sd" type="number" min="5" max="120" value="${c.dailyMin}">
  <label class="kf">Dias de estudo por semana</label><input class="kf" id="sw" type="number" min="1" max="7" value="${c.days}">
  <label class="kf">Recompensa semanal (R$)</label><input class="kf" id="sr" type="number" min="0" step="0.5" value="${c.reward}">
  <p class="kmut" style="font-size:13px">A recompensa só vale para semanas completas em que a meta for cumprida. Você pode mudar tudo depois, na área dos pais.</p>
  <button class="kbtn g" id="sgo">Continuar: criar PIN ➜</button></div>`);
  let av=K.child.av;
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{av=b.dataset.a;document.querySelectorAll('[data-a]').forEach(x=>x.style.borderColor=x===b?'#8e5df0':'')});
  $('#kb').onclick=()=>go('hoje');
  $('#sgo').onclick=()=>{
    const name=$('#sn').value.trim(),dm=Math.max(5,Math.min(120,+$('#sd').value||20)),dw=Math.max(1,Math.min(7,+$('#sw').value||5)),rw=Math.max(0,+$('#sr').value||0);
    if(!name)return toast('Escreva o nome da criança.');
    K.child={name,av};K.cfgHist=[{from:'2000-01-01',cfg:{dailyMin:dm,days:dw,reward:rw,extras:[],showReward:false}}];
    kPinStep1();
  };
}
function kPinStep1(){
  kPinPad('Crie o PIN dos pais','Escolha 4 números (a criança não deve saber)',async pin=>{kPinStep2(pin);return ''},()=>kSetup());
}
function kPinStep2(p1){
  kPinPad('Repita o PIN','Digite o mesmo PIN de novo',async pin=>{
    if(pin!==p1){setTimeout(kPinStep1,700);return 'Não combinou. Vamos de novo.'}
    K.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
    K.pin=await kHash(pin,K.salt);K.created=kToday();KP.ok=Date.now()+5*60000;kSave();
    toast('Pronto! Módulo infantil configurado 🎉');kHome();return '';
  },()=>kPinStep1());
}

/* ---------- gráficos SVG ---------- */
function kBars(vals,labels,color,opt){
  opt=opt||{};const W=300,H=110,max=Math.max(opt.max||0,...vals,1),bw=W/vals.length;
  return `<svg viewBox="0 0 ${W} ${H+22}" width="100%" role="img" aria-label="${esc(opt.label||'gráfico')}">${opt.goal?`<line x1="0" x2="${W}" y1="${H-opt.goal/max*H}" y2="${H-opt.goal/max*H}" stroke="#ff6b6b" stroke-dasharray="4 3" stroke-width="1.5"/>`:''}${vals.map((v,i)=>{const h=v/max*H;return `<rect x="${i*bw+bw*.18}" y="${H-h}" width="${bw*.64}" height="${Math.max(h,v>0?2:0)}" rx="5" fill="${opt.colors?opt.colors[i]:color}"/><text x="${i*bw+bw/2}" y="${H+14}" font-size="10" text-anchor="middle" fill="#6b6490">${esc(labels[i]||'')}</text>${v>0?`<text x="${i*bw+bw/2}" y="${H-h-3}" font-size="10" text-anchor="middle" font-weight="700" fill="#2b2150">${opt.fmt?opt.fmt(v):Math.round(v)}</text>`:''}`}).join('')}</svg>`;
}
function kLineSvg(vals,labels,color){
  const W=300,H=100,n=vals.length,pts=vals.map((v,i)=>v===null?null:[n>1?i*(W-20)/(n-1)+10:W/2,H-(v/100)*H+4]);
  const ok=pts.filter(Boolean),path=ok.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  return `<svg viewBox="0 0 ${W} ${H+24}" width="100%" role="img" aria-label="evolução do desempenho"><line x1="0" x2="${W}" y1="${H-80/100*H+4}" y2="${H-80/100*H+4}" stroke="#e6e0f5" stroke-dasharray="3 3"/>${path?`<path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:''}${ok.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${color}"/>`).join('')}${vals.map((v,i)=>`<text x="${n>1?i*(W-20)/(n-1)+10:W/2}" y="${H+18}" font-size="10" text-anchor="middle" fill="#6b6490">${esc(labels[i]||'')}</text>`).join('')}${pts.map((p,i)=>p?`<text x="${p[0]}" y="${p[1]-8}" font-size="10" text-anchor="middle" font-weight="700" fill="#2b2150">${vals[i]}%</text>`:'').join('')}</svg>`;
}

/* ---------- área dos pais ---------- */
const KTABS=[['dash','📊 Painel'],['metas','🎯 Metas'],['rel','📄 Relatórios'],['rec','💰 Recompensas'],['dados','🔐 Dados']];
function kParent(tab){
  if(KP.ok<Date.now())return kParentGate('open');
  KP.ok=Date.now()+5*60000;KP.tab=tab||'dash';kActive(false);kAutoReports();
  const body=({dash:kPDash,metas:kPMetas,rel:kPRel,rec:kPRec,dados:kPDados})[KP.tab]();
  kfull(`<div class="ktop"><button class="kx" id="kb" aria-label="Voltar">←</button><div style="flex:1"><div style="font-size:19px;font-weight:900">Área dos pais</div><div class="kmut">${esc(K.child.av)} ${esc(K.child.name)}</div></div><button class="kx" id="klock" aria-label="Bloquear">🔒</button></div>
  <div class="kseg" id="kt">${KTABS.map(t=>`<button data-t="${t[0]}" class="${t[0]===KP.tab?'on':''}">${t[1]}${t[0]==='rel'&&K.newReport&&!(K.seenReport===K.newReport)?' 🔴':''}</button>`).join('')}</div>${body.html}`);
  $('#kb').onclick=()=>{kHome()};
  $('#klock').onclick=()=>{KP.ok=0;kHome()};
  document.querySelectorAll('#kt [data-t]').forEach(b=>b.onclick=()=>kParent(b.dataset.t));
  body.bind&&body.bind();
}

/* ----- painel ----- */
function kPDash(){
  const cfg=kCfg(),today=kToday(),ym=kYM(today),m=kMonthStats(ym),prev=kMonthStats(kYMadd(ym,-1));
  const dim=new Date(+ym.slice(0,4),+ym.slice(5,7),0).getDate(),target=cfg.dailyMin*cfg.days*(dim/7)*60;
  const pct=Math.min(100,Math.round(m.sec/Math.max(1,target)*100));
  const wl=kWeeksList(8).reverse(),mon=kMon(today),cur=kWeekStats(mon);
  const pend=kPendingAll(),earned=kWeeksList(400).reduce((a,w)=>a+w.total,0),paid=K.pay.reduce((a,p)=>a+p.amount,0);
  const months=[];for(let i=5;i>=0;i--)months.push(kYMadd(ym,-i));
  const mh=months.map(x=>x<kYM(K.created)?0:Math.round(kMonthStats(x).sec/360)/10);
  const wAcc=wl.map(w=>w.st.ex[1]>=3?Math.round(w.st.ex[0]/w.st.ex[1]*100):null);
  const html=`
  <div class="kcard"><div class="krow" style="gap:14px"><div style="flex:0 0 90px">${kRing(pct,pct+'%')}</div><div><b style="font-size:17px">Meta do mês</b><div class="kmut">${kHM(m.sec)} de ${kHM(target)}</div><div class="kmut">${m.studyDays} dia${m.studyDays===1?'':'s'} estudado${m.studyDays===1?'':'s'} · ${m.lessons} aula${m.lessons===1?'':'s'}</div></div></div></div>
  <div class="kcard"><b>Esta semana</b> <span class="kmut">(meta: ${cfg.dailyMin} min × ${cfg.days} dias)</span>
   ${kBars(cur.days.map(d=>d.min),KWD,'#8e5df0',{goal:cfg.dailyMin,label:'minutos por dia'})}
   <div class="kmut">Dias com meta: <b>${cur.daysOk}</b> de ${cfg.days} · Total: ${cur.min} min</div></div>
  <div class="kcard"><b>Frequência semanal</b> <span class="kmut">(dias que bateram a meta)</span>
   ${kBars(wl.map(w=>w.st.daysOk),wl.map(w=>kFmtD(w.mon)),'#12b886',{max:cfg.days,goal:cfg.days,label:'frequência semanal'})}</div>
  <div class="kcard"><b>Horas estudadas por semana</b>${kBars(wl.map(w=>w.st.min/60),wl.map(w=>kFmtD(w.mon)),'#3a86f0',{fmt:v=>v.toFixed(1)+'h',label:'horas por semana'})}</div>
  <div class="kcard"><b>Evolução do desempenho</b> <span class="kmut">(% de acerto por semana)</span>${kLineSvg(wAcc,wl.map(w=>kFmtD(w.mon)),'#ff7a59')}</div>
  <div class="kcard"><b>Comparativo entre meses</b> <span class="kmut">(horas)</span>${kBars(mh,months.map(x=>KMONTHS[+x.slice(5)-1].slice(0,3)),'#b58cff',{fmt:v=>v.toFixed(1),label:'horas por mês'})}
   <div class="kmut">Este mês: ${kHM(m.sec)} · mês anterior: ${kHM(prev.sec)} ${prev.sec?`(${m.sec>=prev.sec?'+':''}${Math.round((m.sec-prev.sec)/prev.sec*100)}%)`:''}</div></div>
  <div class="kcard"><b>Recompensas</b><div class="krow" style="margin-top:8px;text-align:center"><div><div class="kmut">Ganho</div><b style="font-size:20px">${kMoney(earned)}</b></div><div><div class="kmut">Entregue</div><b style="font-size:20px">${kMoney(paid)}</b></div><div><div class="kmut">Pendente</div><b style="font-size:20px;color:${pend>0?'#c0392b':'#0c8a64'}">${kMoney(pend)}</b></div></div></div>
  <div class="kcard"><b>Vocabulário e conteúdo</b><div class="kmut">${kWordsKnown()} palavras aprendidas de ${KU.reduce((a,u)=>a+u.vocab.length,0)} · ${Object.values(K.lessons).filter(l=>l.done).length} de ${KU.length*3} lições</div>
   ${m.top.length?`<div style="margin-top:6px"><b style="font-size:14px">Principais dificuldades:</b> ${m.top.map(t=>`<span class="tag r" style="margin:2px">${t.em} ${esc(t.en)}</span>`).join('')}</div>`:''}</div>`;
  return {html:html+kPDashExtra()};
}
function kPDashExtra(){
  const t=kToday(),from=kAdd(t,-29),sk={};
  Object.keys(K.days).filter(d=>d>=from).forEach(dt=>{const s=K.days[dt].sk||{};Object.keys(s).forEach(k=>{const x=sk[k]=sk[k]||[0,0];x[0]+=s[k][0];x[1]+=s[k][1]})});
  const rows=Object.keys(kSkName).map(k=>{const v=sk[k],p=v&&v[1]?Math.round(v[0]/v[1]*100):null;return `<div class="krow" style="gap:8px;margin:6px 0"><span style="flex:0 0 150px;font-weight:700;font-size:14px">${kSkName[k]}</span><div class="kbar" style="background:#efe9fb"><i style="width:${p||0}%"></i></div><b style="flex:0 0 48px;text-align:right">${p===null?'—':p+'%'}</b></div>`}).join('');
  const W=kAllWords(),learned=Object.keys(K.words).filter(id=>W[id]&&K.words[id].b>=2),hard=Object.keys(K.words).filter(id=>W[id]&&K.words[id].bad>=2&&K.words[id].b<=2).sort((a,b)=>K.words[b].bad-K.words[a].bad).slice(0,12);
  const days=Object.keys(K.days).filter(d=>(K.days[d].sec||0)>0).sort().reverse().slice(0,10),L=kLessons();
  const log=(K.llog||[]).slice(-8).reverse().map(l=>{const x=L.find(y=>y.id===l.id);return `<tr><td>${kFmtD(l.d)}</td><td>${x?esc(x.u.t)+' · '+KPARTS[x.p]:esc(l.id)}</td><td><b>${l.pct}%</b></td></tr>`}).join('');
  const nst=Object.keys(K.stories||{}).length;
  return `<div class="kcard"><b>Progresso por habilidade</b> <span class="kmut">(últimos 30 dias)</span>${rows}<div class="kmut" style="font-size:12px">Calculado pelos acertos nos exercícios de cada habilidade.</div></div>
  <div class="kcard"><b>Palavras</b><div class="kmut" style="margin:4px 0">Aprendidas: <b>${learned.length}</b> · Histórias lidas: <b>${nst}</b></div>
   ${learned.length?`<div>${learned.slice(-24).map(id=>`<span class="tag g" style="margin:2px">${esc(W[id].en)}</span>`).join('')}</div>`:'<div class="kmut">Ainda não há palavras aprendidas.</div>'}
   <div style="margin-top:8px"><b style="font-size:14px">Com dificuldade:</b> ${hard.length?hard.map(id=>`<span class="tag r" style="margin:2px">${esc(W[id].en)} (${esc(W[id].pt)})</span>`).join(''):'<span class="kmut">nenhuma no momento</span>'}</div></div>
  <div class="kcard"><b>Histórico de atividades</b>
   <table><tr><th>Dia</th><th>Tempo</th><th>Lições</th><th>Acerto</th></tr>${days.map(d=>{const x=K.days[d],e=x.ex||[0,0];return `<tr><td>${kFmtD(d)}</td><td>${Math.round((x.sec||0)/60)} min</td><td>${x.les||0}</td><td>${e[1]?Math.round(e[0]/e[1]*100)+'%':'—'}</td></tr>`}).join('')||'<tr><td colspan="4" class="kmut">Sem atividade ainda.</td></tr>'}</table>
   ${log?`<div style="margin-top:10px"><b style="font-size:14px">Últimas lições</b><table>${log}</table></div>`:''}</div>`;
}

/* ----- metas ----- */
const KEXTRA_PRESETS=[
 {id:'fri',type:'fri',text:'Completar a Sexta Divertida'},
 {id:'test',type:'test',text:'Tirar 80% ou mais no teste da sexta'},
 {id:'words',type:'words',n:10,text:'Aprender 10 palavras novas na semana'},
 {id:'lessons',type:'lessons',n:3,text:'Concluir 3 lições na semana'}];
function kPMetas(){
  const c=kCfg(),has=id=>(c.extras||[]).find(e=>e.id===id),custom=(c.extras||[]).filter(e=>e.type==='manual');
  const row=(e,on)=>`<div class="kcard" style="padding:12px;margin:8px 0"><label style="display:flex;gap:10px;align-items:center;font-weight:800"><input type="checkbox" data-x="${e.id}" ${on?'checked':''}> ${esc(e.text)}</label><div class="krow" style="margin-top:8px"><div><label class="kf" style="margin:0">Bônus (R$)</label><input class="kf" type="number" min="0" step="0.5" data-b="${e.id}" value="${on?(on.bonus||0):0}"></div><div><label class="kf" style="margin:0">Obrigatória?</label><select class="kf" data-r="${e.id}"><option value="0" ${on&&on.req?'':'selected'}>Não (só bônus)</option><option value="1" ${on&&on.req?'selected':''}>Sim</option></select></div></div></div>`;
  const html=`
  <div class="kcard"><b>Metas semanais</b>
   <label class="kf">Meta de estudo por dia (minutos)</label><input class="kf" id="md" type="number" min="5" max="120" value="${c.dailyMin}">
   <label class="kf">Dias de estudo por semana</label><input class="kf" id="mw" type="number" min="1" max="7" value="${c.days}">
   <label class="kf">Recompensa semanal (R$)</label><input class="kf" id="mr" type="number" min="0" step="0.5" value="${c.reward}">
   <label class="kf">Desconto por dia que faltar (R$)</label><input class="kf" id="mp" type="number" min="0" step="0.5" value="${c.penalty||0}">
   <p class="kmut" style="font-size:13px;margin:2px 0 8px">Para cada dia que faltar para atingir os dias de estudo da semana, esse valor é descontado da recompensa. Com 0, vale a regra antiga: só recebe se cumprir todos os dias.</p>
   <label style="display:flex;gap:10px;align-items:center;margin-top:10px;font-weight:700"><input type="checkbox" id="ms" ${c.showReward?'checked':''}> Mostrar a recompensa para a criança</label>
   <p class="kmut" style="font-size:13px">Semana vai de segunda a domingo. Só conta como cumprida a semana <b>completa</b> que atingiu a meta. A semana em andamento e a semana em que o módulo começou no meio não contam automaticamente.</p></div>
  <div class="kcard"><b>Metas adicionais e desafios</b><p class="kmut" style="margin:4px 0">Ative o que quiser. “Obrigatória” = sem ela a semana não vale. “Bônus” = valor extra se cumprida.</p>
   ${KEXTRA_PRESETS.map(p=>row(p,has(p.id))).join('')}
   ${custom.map(e=>row(e,e)).join('')}
   <label class="kf">Meta personalizada (você confirma na aba Recompensas)</label><div class="krow"><input class="kf" id="mc" placeholder="ex.: Ler um livro em inglês" maxlength="60"><button class="kbtn b" id="mca" style="flex:0 0 90px;padding:12px">Adicionar</button></div></div>
  <button class="kbtn g" id="msv">Salvar metas</button>
  <div class="kcard" style="margin-top:14px"><b>Criança</b><label class="kf">Nome</label><input class="kf" id="mn" maxlength="20" value="${esc(K.child.name)}"><label class="kf">Avatar</label><div>${KAVS.map(a=>`<button class="kchipw" data-av="${a}" style="font-size:24px;${K.child.av===a?'border-color:#8e5df0':''}">${a}</button>`).join('')}</div>
   <button class="kbtn w" id="mns" style="margin-top:10px">Salvar nome e avatar</button></div>
  <div class="kcard"><b>Mais opções</b><button class="kbtn w" id="mfri" style="margin-top:8px">🎉 Liberar a Sexta Divertida hoje (para testar)</button><button class="kbtn w" id="mpin" style="margin-top:10px">🔑 Trocar o PIN</button></div>`;
  const bind=()=>{
    let av=K.child.av;const customList=custom.slice();
    document.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{av=b.dataset.av;document.querySelectorAll('[data-av]').forEach(x=>x.style.borderColor=x===b?'#8e5df0':'')});
    $('#mns').onclick=()=>{const n=$('#mn').value.trim();if(!n)return toast('Escreva o nome.');K.child={name:n,av};kSave();toast('Salvo ✅')};
    $('#mca').onclick=()=>{const t=$('#mc').value.trim();if(!t)return;const cfg=kCollectCfg(customList);cfg.extras.push({id:'m'+Date.now().toString(36),type:'manual',text:t,bonus:0,req:false});kApplyCfg(cfg,true)};
    $('#msv').onclick=()=>kApplyCfg(kCollectCfg(customList));
    $('#mfri').onclick=()=>{K.unlockFri=kToday();kSave();toast('Sexta Divertida liberada só por hoje 🎉')};
    $('#mpin').onclick=()=>{kPinPad('PIN atual','Digite o PIN atual',async pin=>{const h=await kHash(pin,K.salt||'');if(h!==K.pin)return 'PIN incorreto.';
      kPinPad('Novo PIN','Digite o novo PIN',async p1=>{kPinPad('Repita o novo PIN','Digite de novo',async p2=>{if(p1!==p2){setTimeout(()=>kParent('metas'),600);return 'Não combinou.'}K.salt=Math.random().toString(36).slice(2);K.pin=await kHash(p1,K.salt);kSave();toast('PIN trocado ✅');kParent('metas');return ''},()=>kParent('metas'));return ''},()=>kParent('metas'));return ''},()=>kParent('metas'))};
  };
  return {html,bind};
}
function kCollectCfg(customList){
  const ex=[];
  KEXTRA_PRESETS.concat(customList||[]).forEach(p=>{const c=document.querySelector(`[data-x="${p.id}"]`);if(c&&c.checked){const b=+document.querySelector(`[data-b="${p.id}"]`).value||0,r=document.querySelector(`[data-r="${p.id}"]`).value==='1';ex.push(Object.assign({},p,{bonus:b,req:r}))}});
  return {dailyMin:Math.max(5,Math.min(120,+$('#md').value||20)),days:Math.max(1,Math.min(7,+$('#mw').value||5)),reward:Math.max(0,+$('#mr').value||0),penalty:Math.max(0,+$('#mp').value||0),extras:ex,showReward:$('#ms').checked};
}
function kApplyCfg(cfg,keepTab){
  const startMon=kMon(K.created),cur=kMon(kToday());
  const noActivity=!Object.keys(K.days).some(d=>d>=cur&&K.days[d].sec>0);
  const from=(noActivity&&cur<=startMon)?'2000-01-01':(noActivity?cur:kAdd(cur,7));
  K.cfgHist=K.cfgHist.filter(h=>h.from<from);
  if(!K.cfgHist.length)K.cfgHist=[{from:'2000-01-01',cfg}];else K.cfgHist.push({from,cfg});
  kSave();
  toast(from==='2000-01-01'||from===cur?'Metas salvas ✅':'Metas salvas. Valem a partir de '+kFmtD(from)+' (semana seguinte).');
  kParent('metas');
}

/* ----- relatórios ----- */
function kPRel(){
  const cur=kYM(kToday()),list=Object.keys(K.reports).sort().reverse();
  const html=`<div class="kcard"><b>Relatórios mensais</b><p class="kmut" style="margin:4px 0">O relatório de cada mês é gerado automaticamente quando o mês termina. Cada semana (seg a dom) conta no mês em que cai o seu domingo.</p>
  <button class="kbtn b" data-rp="${cur}" style="margin-top:8px">📄 Mês atual (parcial): ${kYMname(cur)}</button>
  ${list.map(ym=>`<button class="kbtn w" data-rp="${ym}" style="margin-top:10px;text-align:left">📄 ${kYMname(ym)} ${K.newReport===ym&&K.seenReport!==ym?'<span class="tag r">novo</span>':''}</button>`).join('')||'<p class="kmut">Ainda não há relatórios de meses concluídos.</p>'}</div>`;
  return {html,bind:()=>document.querySelectorAll('[data-rp]').forEach(b=>b.onclick=()=>{K.seenReport=K.newReport;kSave();kReportView(b.dataset.rp)})};
}
function kReportData(ym){
  const cur=kYM(kToday()),m=(ym!==cur&&K.reports[ym])?K.reports[ym]:kMonthStats(ym);
  const pv=kYMadd(ym,-1),prev=K.reports[pv]||(pv>=kYM(K.created)?kMonthStats(pv):null);
  return {m,prev,partial:ym===cur,recs:kRecs(m,prev)};
}
const kDelta=(a,b,f)=>b===null||b===undefined?'—':(a-b>=0?'+':'')+(f?f(a-b):Math.round(a-b));
function kReportView(ym){
  const {m,prev,partial,recs}=kReportData(ym);
  const cfg=kCfg(),pend=kPendingAll();
  const skRows=Object.keys(m.skAcc).sort((a,b)=>m.skAcc[b]-m.skAcc[a]);
  const strong=skRows.filter(k=>m.skAcc[k]>=80),weak=skRows.filter(k=>m.skAcc[k]<70);
  kfull(`<div class="ktop"><button class="kx" id="kb">←</button><div style="flex:1;font-size:19px;font-weight:900">Relatório: ${kYMname(ym)}${partial?' <span class="tag y">parcial</span>':''}</div></div>
  <div class="kcard"><b>Resumo de ${esc(K.child.name)}</b>
   <table><tr><td>Tempo total</td><td><b>${kHM(m.sec)}</b></td><td class="kmut">${prev?kDelta(m.sec,prev.sec,s=>Math.round(s/60)+' min'):'—'}</td></tr>
   <tr><td>Dias de estudo</td><td><b>${m.studyDays}</b></td><td class="kmut">${prev?kDelta(m.studyDays,prev.studyDays):'—'}</td></tr>
   <tr><td>Aulas realizadas</td><td><b>${m.lessons}</b></td><td class="kmut">${prev?kDelta(m.lessons,prev.lessons):'—'}</td></tr>
   <tr><td>Acerto nos exercícios</td><td><b>${m.acc===null?'—':m.acc+'%'}</b></td><td class="kmut">${prev&&prev.acc!==null&&m.acc!==null?kDelta(m.acc,prev.acc,x=>x+' pts'):'—'}</td></tr>
   <tr><td>Palavras aprendidas</td><td><b>${m.known}</b> (+${m.newWords})</td><td class="kmut">${prev?kDelta(m.newWords,prev.newWords):'—'}</td></tr></table>
   <div class="kmut" style="font-size:12px">A 3ª coluna compara com o mês anterior.</div></div>
  <div class="kcard"><b>Metas semanais</b> <span class="kmut">(${cfg.dailyMin} min/dia · ${cfg.days} dias/semana)</span>
   <table>${m.weeks.map(w=>`<tr><td>${kFmtD(w.mon)}</td><td>${w.daysOk}/${w.goalDays} dias${w.discount?` <span style="color:#c0392b">(− ${kMoney(w.discount)})</span>`:''}</td><td>${kTag(w.status)}</td></tr>`).join('')}</table>
   <div class="kmut">Semanas cumpridas: <b>${m.weeksOk}</b> de ${m.weeksCount}${m.weeks.some(w=>w.status==='parcial')?' (semana incompleta não conta)':''}</div></div>
  <div class="kcard"><b>Evolução</b>
   <div class="kmut" style="margin-top:4px">Vocabulário: ${m.known} palavras no total${m.learnedList.length?'. Novas: '+m.learnedList.map(esc).join(', '):''}.</div>
   ${m.units.length?`<div class="kmut" style="margin-top:4px">Unidades concluídas: ${m.units.map(esc).join(', ')}</div>`:''}
   <table style="margin-top:6px">${skRows.map(k=>`<tr><td>${kSkName[k]||k}</td><td><b>${m.skAcc[k]}%</b></td></tr>`).join('')||'<tr><td class="kmut">Ainda sem dados suficientes.</td></tr>'}</table>
   ${m.tests.length?`<div class="kmut" style="margin-top:6px">Testes rápidos da sexta: ${m.tests.map(t=>t+'%').join(', ')}</div>`:''}</div>
  <div class="kcard"><b>Pontos fortes</b><div>${strong.length?strong.map(k=>`<span class="tag g" style="margin:2px">${kSkName[k]} ${m.skAcc[k]}%</span>`).join(''):'<span class="kmut">Ainda sem destaque.</span>'}</div>
   <b style="display:block;margin-top:10px">Dificuldades</b><div>${weak.map(k=>`<span class="tag r" style="margin:2px">${kSkName[k]} ${m.skAcc[k]}%</span>`).join('')}${m.top.map(t=>`<span class="tag y" style="margin:2px">${t.em} ${esc(t.en)} (${t.n})</span>`).join('')||(weak.length?'':'<span class="kmut">Nada preocupante.</span>')}</div></div>
  <div class="kcard"><b>Recomendações para o próximo mês</b><ul style="margin:6px 0 0 18px;padding:0">${recs.map(r=>`<li style="margin:4px 0">${esc(r)}</li>`).join('')}</ul></div>
  <div class="kcard"><b>💰 Demonstrativo financeiro</b>
   <table><tr><td>Recompensa semanal</td><td><b>${kMoney(cfg.reward)}</b></td></tr>
   <tr><td>Semanas com meta cumprida</td><td><b>${m.weeksOk}</b></td></tr>
   ${(()=>{const d=Math.round(m.weeks.reduce((x,w)=>x+(w.discount||0),0)*100)/100;return d?`<tr><td>Descontos por dias que faltaram</td><td><b style="color:#c0392b">− ${kMoney(d)}</b></td></tr>`:''})()}
   <tr><td>Total acumulado no mês</td><td><b>${kMoney(m.earned)}</b></td></tr>
   <tr><td>Já entregue neste mês</td><td><b>${kMoney(m.paidMonth)}</b></td></tr>
   <tr><td>Saldo pendente (total)</td><td><b style="color:${pend>0?'#c0392b':'#0c8a64'}">${kMoney(pend)}</b></td></tr></table>
   ${m.payList.length?`<div class="kmut" style="margin-top:6px">Histórico: ${m.payList.map(p=>kFmtD(p.ts)+' · '+kMoney(p.amount)+' (semana de '+kFmtD(p.week)+')').join(' · ')}</div>`:''}</div>
  <div class="krow"><button class="kbtn b" id="rsh">📤 Compartilhar</button><button class="kbtn w" id="rcp">📋 Copiar</button></div>`);
  $('#kb').onclick=()=>kParent('rel');
  const txt=kReportText(ym);
  $('#rsh').onclick=()=>{if(navigator.share)navigator.share({title:'Relatório '+kYMname(ym),text:txt}).catch(()=>{});else{kCopy(txt)}};
  $('#rcp').onclick=()=>kCopy(txt);
}
function kCopy(t){try{navigator.clipboard.writeText(t).then(()=>toast('Relatório copiado ✅'),()=>toast('Não consegui copiar.'))}catch(e){toast('Não consegui copiar.')}}
const kTagTxt={cumprida:['g','Cumprida ✅'],nao:['r','Não cumprida'],andamento:['y','Em andamento'],parcial:['n','Incompleta (não conta)']};
const kTag=s=>`<span class="tag ${kTagTxt[s][0]}">${kTagTxt[s][1]}</span>`;
function kReportText(ym){
  const {m,prev,recs}=kReportData(ym),cfg=kCfg();
  return ['Relatório de inglês — '+K.child.name+' — '+kYMname(ym),'',
   'Tempo total: '+kHM(m.sec)+' | Dias de estudo: '+m.studyDays+' | Aulas: '+m.lessons,
   'Acerto: '+(m.acc===null?'—':m.acc+'%')+' | Palavras aprendidas: '+m.known+' (+'+m.newWords+')',
   'Semanas cumpridas: '+m.weeksOk+' de '+m.weeksCount,
   'Pontos fortes: '+(Object.keys(m.skAcc).filter(k=>m.skAcc[k]>=80).map(k=>kSkName[k]).join(', ')||'—'),
   'Dificuldades: '+(m.top.map(t=>t.en).join(', ')||'—'),
   prev?'Comparativo com o mês anterior: '+kDelta(m.sec,prev.sec,s=>Math.round(s/60)+' min')+' de estudo, '+kDelta(m.studyDays,prev.studyDays)+' dias':'',
   '','Recomendações:',...recs.map(r=>'- '+r),'',
   'Financeiro: recompensa semanal '+kMoney(cfg.reward)+(m.weeks.some(w=>w.discount)?' | descontos por dias que faltaram − '+kMoney(m.weeks.reduce((x,w)=>x+(w.discount||0),0)):'')+' | acumulado no mês '+kMoney(m.earned)+' | entregue '+kMoney(m.paidMonth)+' | pendente (total) '+kMoney(kPendingAll())].filter(x=>x!==''||true).join('\n');
}

/* ----- recompensas ----- */
function kPRec(){
  const ws=kWeeksList(12),pend=kPendingAll();
  const html=`<div class="kcard"><b>Saldo pendente</b><div style="font-size:30px;font-weight:900;color:${pend>0?'#c0392b':'#0c8a64'}">${kMoney(pend)}</div>
   ${pend>0?`<button class="kbtn g" id="payall" style="margin-top:8px">Marcar tudo como entregue</button>`:'<div class="kmut">Nada pendente 🎉</div>'}</div>
  ${ws.map(w=>{const mans=(w.cfg.extras||[]).filter(e=>e.type==='manual');
    return `<div class="kcard" style="padding:12px"><div class="krow"><b>${kFmtD(w.mon)} a ${kFmtD(w.sun)}</b>${kTag(w.status)}</div>
    <div class="kmut" style="margin-top:4px">${w.st.daysOk} de ${w.cfg.days} dias com ${w.cfg.dailyMin} min · ${w.st.min} min no total${(w.cfg.extras||[]).length?' · extras: '+(w.cfg.extras||[]).map(e=>(kExtraOk(e,w.st,w.mon)?'✅ ':'❌ ')+e.text).join('; '):''}</div>
    ${mans.map(e=>`<label style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:14px"><input type="checkbox" data-man="${w.mon}|${e.id}" ${K.manual[w.mon+'|'+e.id]?'checked':''} ${w.paid>0?'disabled':''}> ${esc(e.text)}</label>`).join('')}
    <div style="margin-top:6px">${w.status==='cumprida'?`Valor: <b>${kMoney(w.total)}</b>${w.bon?` <span class="kmut">(inclui bônus ${kMoney(w.bon)})</span>`:''}${w.discount?` <span class="kmut" style="color:#c0392b">(desconto de ${kMoney(w.discount)}: faltou ${w.missed} dia${w.missed>1?'s':''})</span>`:''} · Entregue: <b>${kMoney(w.paid)}</b>`:''}
    ${w.status==='parcial'?`<div class="kmut" style="font-size:13px">O módulo começou no meio desta semana, então ela não conta sozinha.</div><button class="kbtn w" data-cnt="${w.mon}" style="margin-top:6px;padding:8px;font-size:14px">${K.count[w.mon]?'Não contar':'Contar mesmo assim'}</button>`:''}
    ${w.pending>0?`<button class="kbtn b" data-pay="${w.mon}" style="margin-top:8px;padding:10px;font-size:15px">Marcar como entregue (${kMoney(w.pending)})</button>`:''}</div></div>`}).join('')||'<div class="kcard kmut">Nenhuma semana ainda.</div>'}
  <div class="kcard"><b>Histórico de entregas</b>${K.pay.length?`<table>${K.pay.slice().reverse().map(p=>`<tr><td>${kFmtD(p.ts)}</td><td>semana de ${kFmtD(p.week)}</td><td><b>${kMoney(p.amount)}</b></td><td><button class="tag n" data-undo="${p.id}" style="border:0">desfazer</button></td></tr>`).join('')}</table>`:'<div class="kmut">Nenhuma entrega registrada.</div>'}</div>`;
  const bind=()=>{
    const pa=$('#payall');if(pa)pa.onclick=()=>{if(!confirm('Marcar todas as recompensas pendentes como entregues?'))return;ws.concat(kWeeksList(400)).forEach(w=>{});kWeeksList(400).forEach(w=>{if(w.pending>0)kPayWeek(w.mon,'entrega geral')});kParent('rec')};
    document.querySelectorAll('[data-pay]').forEach(b=>b.onclick=()=>{if(kPayWeek(b.dataset.pay))kParent('rec')});
    document.querySelectorAll('[data-cnt]').forEach(b=>b.onclick=()=>{K.count[b.dataset.cnt]=!K.count[b.dataset.cnt];kSave();kParent('rec')});
    document.querySelectorAll('[data-man]').forEach(c=>c.onchange=()=>{K.manual[c.dataset.man]=c.checked;kSave();kParent('rec')});
    document.querySelectorAll('[data-undo]').forEach(b=>b.onclick=()=>{if(!confirm('Desfazer esta entrega? A semana volta a ficar pendente.'))return;K.pay=K.pay.filter(p=>p.id!==b.dataset.undo);kSave();kParent('rec')});
  };
  return {html,bind};
}

/* ----- dados / backup ----- */
/* ---------- link para instalar o app infantil no celular da criança ---------- */
function kShareUrl(){
  const cfg=kCfg(),o={v:1,n:K.child.name||'',a:K.child.av||'',c:{dailyMin:cfg.dailyMin,days:cfg.days,reward:cfg.reward,penalty:cfg.penalty||0,extras:cfg.extras||[],showReward:!!cfg.showReward},p:K.pin,s:K.salt||''};
  if(K.sync&&K.sync.u&&K.sync.c)o.sy={u:K.sync.u,c:K.sync.c};
  const b=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const u=new URL('kids.html',location.href);u.search='';u.hash='';
  return u.href+'#k='+b;
}
function kShareCard(){
  return `<div class="kcard"><b>📲 App da criança (link)</b>
  <p class="kmut" style="margin:4px 0">Envie o link para o celular da sua filha. Ao abrir, o app infantil já aparece configurado (nome, metas, recompensa, desconto e o seu PIN), <b>sem login</b>. Só o módulo infantil abre nesse link; o seu app de adultos não vai junto.</p>
  <button class="kbtn g" id="shl">📤 Enviar o link</button>
  <button class="kbtn b" id="shc" style="margin-top:8px">📋 Copiar o link</button>
  <button class="kbtn" id="shw" style="margin-top:8px;background:linear-gradient(180deg,#34d27b,#1da75e);box-shadow:0 5px 0 #11793f">💬 Enviar por WhatsApp</button>
  <details style="margin-top:10px"><summary style="font-weight:800">Como instalar no celular dela</summary>
   <ol class="kmut" style="margin:6px 0 0 18px;padding:0;font-size:14px;line-height:1.5">
    <li><b>iPhone:</b> abrir o link no <b>Safari</b> (se abrir dentro do WhatsApp, tocar em “Abrir no Safari”). Tocar em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>. Abrir sempre pelo ícone.</li>
    <li><b>Android:</b> abrir no Chrome e tocar em <b>Instalar app</b> (o próprio app mostra o botão) ou no menu ⋮ → Instalar app.</li>
    <li>O progresso dela fica salvo só naquele celular. Para ver o painel, entre em <b>Área dos pais</b> nesse aparelho com o PIN.</li></ol></details>
  <p class="kmut" style="font-size:12px;margin:8px 0 0">O link contém as metas e o PIN em forma codificada. Envie só para quem deve ter o app. Se mudar as metas depois, envie um novo link ou ajuste direto no celular dela.</p></div>`;
}
function kShareBind(){
  const url=kShareUrl(),txt='Oi! Esse é o seu app de inglês 🎉 Abra o link e adicione à tela de início: ';
  $('#shl').onclick=()=>{if(navigator.share)navigator.share({title:'Inglês Kids',text:txt,url}).catch(()=>{});else{prompt('Copie o link:',url)}};
  $('#shc').onclick=()=>{try{navigator.clipboard.writeText(url).then(()=>toast('Link copiado ✅'),()=>prompt('Copie o link:',url))}catch(e){prompt('Copie o link:',url)}};
  $('#shw').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(txt+url),'_blank');
}
function kPDados(){
  const html=kShareCard()+`<div class="kcard"><b>Backup do módulo infantil</b><p class="kmut" style="margin:4px 0">Guarda progresso, metas, relatórios e recompensas em um arquivo. É separado do backup do app dos adultos.</p>
  <button class="kbtn b" id="bk">📥 Salvar backup (.json)</button><label class="kbtn w" style="margin-top:10px;display:block;cursor:pointer">📤 Restaurar de arquivo<input type="file" id="rs" accept="application/json,.json" style="display:none"></label></div>
  <div class="kcard"><b>Privacidade</b><p class="kmut" style="margin:4px 0">Os dados da criança ficam <b>só neste aparelho</b> (nada é enviado a servidores). O PIN protege a área dos pais, mas quem tiver acesso ao aparelho desbloqueado poderia mexer nos arquivos do navegador, então use também a senha do celular. Esta área bloqueia sozinha após 5 minutos e depois de 5 PINs errados.</p></div>
  <div class="kcard"><b>Apagar o módulo infantil</b><p class="kmut" style="margin:4px 0">Apaga só os dados da criança (o app dos adultos não é afetado).</p><button class="kbtn w" id="wipe" style="color:#c0392b">🗑️ Apagar dados da criança</button></div>`;
  const bind=()=>{
    kShareBind();
    $('#bk').onclick=()=>{const j=JSON.stringify(K,null,1),f='ingles-infantil-'+kToday()+'.json';
      try{const file=new File([j],f,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:f}).catch(()=>{});return}}catch(e){}
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([j],{type:'application/json'}));a.download=f;document.body.appendChild(a);a.click();a.remove();toast('Backup salvo ✅')};
    $('#rs').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.pin||!o.days)throw 0;if(!confirm('Restaurar este backup? Isso substitui os dados atuais do módulo infantil.'))return;K=o;kSave();KP.ok=0;toast('Backup restaurado ✅');kParentGate('open')}catch(x){toast('Arquivo inválido.')}};r.readAsText(f)};
    $('#wipe').onclick=()=>{if(!confirm('Apagar TODOS os dados do módulo infantil? Isso não pode ser desfeito.'))return;kPinPad('Confirme com o PIN','Digite o PIN para apagar',async pin=>{const h=await kHash(pin,K.salt||'');if(h!==K.pin)return 'PIN incorreto.';K=kDefault();KP.ok=0;kSave();toast('Dados apagados.');kSetup();return ''},()=>kParent('dados'))};
  };
  return {html,bind};
}

/* ============================================================
   ENTRADAS NO APP (somente acrescenta; nada existente é alterado)
   ============================================================ */
function kEntryCard(){
  const nr=K&&K.pin&&K.newReport&&K.seenReport!==K.newReport;
  return `<div class="card2" id="kdentry" style="margin-top:14px"><b>👦 Módulo infantil</b><div class="mut small" style="margin:4px 0 8px">Inglês divertido para a criança, com metas e relatórios para os pais.${nr?' <b>Relatório novo disponível 📄</b>':''}</div><div class="row"><button class="btn" id="kdgo">${K&&K.pin?'Entrar (criança)':'Configurar'}</button>${K&&K.pin?'<button class="btn sec2" id="kdpar">🔒 Área dos pais</button>':''}</div>${K&&K.pin?'<button class="btn" id="kdlink" style="margin-top:8px;width:100%">📲 Enviar o app para minha filha (link)</button>':''}</div>`;
}
function kBindEntry(){
  const g=$('#kdgo');if(g)g.onclick=()=>{kLoad2();K.pin?kHome():kSetup()};
  const p=$('#kdpar');if(p)p.onclick=()=>{kLoad2();kParentGate('open')};
  const l=$('#kdlink');if(l)l.onclick=()=>{kLoad2();KP.tab='dados';kParentGate('open')};
}
function kLoad2(){if(!K)kLoad()}
(function(){
  kLoad();
  const _perfilK=perfil;
  perfil=function(){_perfilK();
    const top=document.querySelector('.wrap .top');
    if(top&&!$('#kdentry')){top.insertAdjacentHTML('afterend',kEntryCard());kBindEntry()}
  };
  const _hojeK=hoje;
  hoje=function(){_hojeK();
    const w=document.querySelector('.view .wrap');
    if(w&&!$('#kdentry')){w.insertAdjacentHTML('beforeend',kEntryCard());kBindEntry()}
  };
  const _goK=go;
  go=function(t){kActive(false);KR=null;KP.ok=0;return _goK(t)};
})();
