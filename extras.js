/* ============================================================
   EXTRAS (v27): lembrete diário · trilhas de objetivo · voz contínua
   ============================================================ */

/* ---------- 1. LEMBRETE DIÁRIO ---------- */
function remCfg(){if(!S.rem)S.rem={on:false,time:'19:00',notified:''};return S.rem}
function remDue(){
  const r=remCfg();if(!r.on)return false;
  const now=new Date();if(now.getDay()===0)return false;               // domingo é descanso
  const [h,m]=(r.time||'19:00').split(':').map(Number);
  if(now.getHours()*60+now.getMinutes()<h*60+m)return false;
  return minsCredit()<90;                                              // ainda não fechou os 90 min
}
function remNotify(){
  const r=remCfg();
  if(!remDue()||r.notified===today())return;
  if(typeof Notification==='undefined'||Notification.permission!=='granted')return;
  r.notified=today();save();
  const n=nextDay(),body=n?`Dia ${n}: ${PLAN_T[n-1]}. Faltam ${Math.max(0,90-minsCredit())} min.`:'Hora de praticar inglês.';
  try{
    if(navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(reg=>reg.showNotification('Hora de estudar inglês',{body,icon:'icon-192.png',tag:'isf-rem'})).catch(()=>{});
    else new Notification('Hora de estudar inglês',{body});
  }catch(e){}
}
setInterval(remNotify,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)remNotify()});
function remIcs(){
  const [h,m]=(remCfg().time||'19:00').split(':');
  const d=new Date();const ds=d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ingles Saymon//PT','BEGIN:VEVENT','UID:isf-lembrete@ingles','DTSTAMP:'+ds+'T000000Z',
   `DTSTART:${ds}T${h}${m}00`,`DTEND:${ds}T${h}${m}00`,'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA','SUMMARY:Hora de estudar inglês (90 min)',
   'DESCRIPTION:Abra o app Inglês Saymon e faça a aula do dia.','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Hora de estudar inglês','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='lembrete-ingles.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
function remBlock(){
  const r=remCfg(),perm=typeof Notification==='undefined'?'sem suporte':Notification.permission;
  return `<div class="sec">Lembrete diário</div><div class="set" id="remset">
   ${pfRow('Lembrar de estudar','Segunda a sábado (domingo é descanso)',`<span class="seg" id="rem1"><button data-v="1" class="${r.on?'on':''}">Ligado</button><button data-v="0" class="${!r.on?'on':''}">Desligado</button></span>`)}
   ${pfRow('Horário','',`<input class="tx" id="remt" type="time" value="${esc(r.time||'19:00')}" style="max-width:130px;padding:8px;font-size:15px">`)}
   <p class="mut small" style="margin:8px 0">Avisos do app: ${perm==='granted'?'<b>permitidos</b>':perm==='denied'?'<b>bloqueados</b> (libere nas configurações do aparelho)':perm==='default'?'ainda não permitidos':'<b>indisponíveis neste navegador</b>'}.
   No iPhone o app só consegue avisar enquanto está aberto ou em segundo plano. Para um alarme que toca <b>com o app fechado</b>, adicione o evento ao seu calendário:</p>
   <div class="row"><button class="btn sec2 sm" id="remcal">📅 Adicionar ao calendário</button><button class="btn sec2 sm" id="remtest">🔔 Testar aviso</button></div></div>`;
}
function remBind(){
  const r=remCfg();
  const s1=$('#rem1');if(!s1)return;
  s1.onclick=async e=>{const v=e.target.dataset.v;if(v===undefined)return;
    r.on=v==='1';save();
    if(r.on&&typeof Notification!=='undefined'&&Notification.permission==='default'){try{await Notification.requestPermission()}catch(x){}}
    perfil();};
  $('#remt').onchange=e=>{r.time=e.target.value||'19:00';r.notified='';save();toast('Horário salvo: '+r.time)};
  $('#remcal').onclick=()=>{remIcs();toast('Abra o arquivo baixado para adicionar ao calendário')};
  $('#remtest').onclick=async()=>{
    if(typeof Notification==='undefined')return toast('Este navegador não mostra avisos. Use o calendário.');
    if(Notification.permission==='default'){try{await Notification.requestPermission()}catch(x){}}
    if(Notification.permission!=='granted')return toast('Avisos bloqueados. Libere nas configurações do aparelho.');
    try{const reg=await navigator.serviceWorker.ready;reg.showNotification('Hora de estudar inglês',{body:'Este é um teste do lembrete.',icon:'icon-192.png',tag:'isf-test'});toast('Aviso enviado')}catch(x){new Notification('Hora de estudar inglês',{body:'Este é um teste do lembrete.'})}
  };
}
const _perfil=perfil;
perfil=function(){_perfil();
  const secs=[...document.querySelectorAll('.sec')],t=secs.find(x=>/Som e aparência/.test(x.textContent));
  if(t){t.insertAdjacentHTML('beforebegin',remBlock());remBind()}
};
const _hoje=hoje;
hoje=function(){_hoje();
  if(!remDue())return;
  const g=$('#gcurso');if(!g)return;
  const n=nextDay();
  g.insertAdjacentHTML('beforebegin',`<div class="card2" style="border-color:var(--acc2)"><b>⏰ Hora de estudar!</b><div class="mut small" style="margin-top:4px">${n?`Dia ${n}: ${esc(PLAN_T[n-1])}. `:''}Faltam ${Math.max(0,90-minsCredit())} min para fechar os 90 de hoje.</div></div>`);
};

/* ---------- 2. TRILHAS DE OBJETIVO ---------- */
const TRACKS=[
 {id:'work',ic:'💼',name:'Trabalho',sub:'Reuniões, e-mails, negociação e apresentação',stages:[
  {id:'w1',t:'Apresentar-se e a empresa',days:[5,11]},
  {id:'w2',t:'Reuniões internacionais',days:[27,50]},
  {id:'w3',t:'E-mails profissionais',days:[23,55]},
  {id:'w4',t:'Resultados e números',days:[51,34]},
  {id:'w5',t:'Negociação',days:[47,52]},
  {id:'w6',t:'Apresentar o produto',days:[48,58]}]},
 {id:'trip',ic:'✈️',name:'Viagem',sub:'Aeroporto, hotel, restaurante e imprevistos',stages:[
  {id:'t1',t:'Aeroporto',days:[10]},
  {id:'t2',t:'Hotel',days:[13]},
  {id:'t3',t:'Restaurante',days:[22]},
  {id:'t4',t:'Conversa e direções',days:[53]},
  {id:'t5',t:'Resolver problemas',days:[54]},
  {id:'t6',t:'Simulado de viagem',days:[59]}]}
];
function trk(){const c=CS();if(!c.tracks)c.tracks={};return c.tracks}
const stageOpen=s=>s.days.every(d=>{const L=CS().lessons[d];return L&&L.done});
function stageQueue(s){
  const pool=[];
  s.days.forEach(d=>{const L=LESSONS[d];if(!L)return;L.blocks.forEach(b=>(b.ex||[]).forEach(e=>{
    if(!e.diag&&['mc','fill','order','tr','listen','speak'].includes(e.t))pool.push(e)}))});
  const pick=(ts,n,seed)=>seedShuffle(pool.filter(e=>ts.includes(e.t)),Date.now()%99991+seed).slice(0,n);
  return seedShuffle([].concat(pick(['mc','fill'],6,1),pick(['order','tr'],4,2),pick(['listen'],2,3),pick(['speak'],2,4)),Date.now()%977).map(e=>Object.assign({},e));
}
function stageRun(tr,s){
  if(!canStudyToday())return restScreen(()=>trilhas(),()=>stageRun(tr,s));
  const q=stageQueue(s);if(!q.length){toast('Sem exercícios para esta etapa.');return trilhas()}
  let pts=0;
  LP={n:0,L:{n:0,blocks:[]},bi:0,queue:q,ei:0,total:q.length,base:0,fails:0,seen:{},drill:()=>trilhas()};
  tickOn();
  const go=()=>{
    if(LP.ei>=LP.queue.length){
      const pct=Math.round(pts/q.length*100),t=trk();t[s.id]=Math.max(t[s.id]||0,pct);save();LP=null;
      view='lesson';
      full(`<div class="res"><div class="big">${pct>=80?'🏆':pct>=60?'😐':'📚'}</div><h2>${pct}% em “${esc(s.t)}”</h2><p class="${pct>=80?'up':'dn'}" style="font-weight:800">${pct>=80?'Etapa concluída! Meta de 80% atingida.':'Abaixo de 80%. Refaça a etapa para fixar.'}</p>
       <div style="display:grid;gap:10px;margin-top:14px"><button class="btn" id="again">Refazer a etapa</button><button class="btn sec2" id="bk">Voltar às trilhas</button></div></div>`);
      $('#again').onclick=()=>stageRun(tr,s);$('#bk').onclick=trilhas;return;
    }
    const ex=LP.queue[LP.ei];
    exView(ex,{mode:'track',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${LP.ei/LP.queue.length*100}%"></i></div><span class="chip">${tr.ic} ${LP.ei+1}/${LP.queue.length}</span></div>`,label:tr.name+': '+s.t,onsubmit:inp=>{
      const g=gradeEx(ex,inp);pts+=g.pts;recordEx(ex,g);showFb(ex,inp,g,()=>{LP.ei++;go()});
    }});
  };
  EXN=1;go();
}
function trilhas(){
  const t=trk();
  shell(`<button class="back" id="b">← Curso</button><div class="top"><h2>Trilhas de objetivo</h2></div>
  <p class="mut small" style="margin:0 4px 10px">Mini-cursos de ~10 min ligados ao curso principal. Cada etapa abre quando você conclui as aulas indicadas e usa os exercícios dessas aulas.</p>
  ${TRACKS.map(tr=>{const done=tr.stages.filter(s=>(t[s.id]||0)>=80).length;return `<div class="sec">${tr.ic} ${esc(tr.name)} · ${done}/${tr.stages.length}</div><div class="mut small" style="margin:-4px 4px 8px">${esc(tr.sub)}</div>
   <div class="list">${tr.stages.map(s=>{const open=stageOpen(s),p=t[s.id]||0;
    return `<button class="unit ${p>=80?'done':''}" data-t="${tr.id}" data-s="${s.id}" ${open?'':'style="opacity:.55"'}><div class="em">${open?(p>=80?'✅':tr.ic):'🔒'}</div><div style="flex:1"><h3>${esc(s.t)}</h3><small>${open?(p?'melhor '+p+'%':'pronta para começar'):'conclua o Dia '+s.days.filter(d=>!(CS().lessons[d]&&CS().lessons[d].done)).join(' e o Dia ')}</small>${p?`<div class="bar ${p>=80?'g':''}"><i style="width:${p}%"></i></div>`:''}</div></button>`}).join('')}</div>`}).join('')}`,'curso');
  $('#b').onclick=curso;
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{
    const tr=TRACKS.find(x=>x.id===b.dataset.t),s=tr.stages.find(x=>x.id===b.dataset.s);
    if(!stageOpen(s))return toast('Conclua antes: Dia '+s.days.filter(d=>!(CS().lessons[d]&&CS().lessons[d].done)).join(' e Dia '));
    stageRun(tr,s);
  });
}
const _curso=curso;
curso=function(){_curso();
  const top=app.querySelector('.top');if(!top)return;
  top.insertAdjacentHTML('afterend',`<button class="card2 msn" id="gtr" style="margin-bottom:10px"><div class="msnh"><span class="lab" style="margin:0">Trilhas de objetivo</span><span class="chip">💼 ✈️</span></div><div class="msnt" style="font-size:15px">Trabalho e viagem: mini-cursos ligados ao curso</div></button>`);
  $('#gtr').onclick=trilhas;
};
const _conversa=conversa;
conversa=function(){_conversa();
  const m=app.querySelector('.mods');if(!m)return;
  m.insertAdjacentHTML('beforeend',mod('c-tr','lab','Trilhas','Trabalho e viagem'));
  $('#c-tr').onclick=trilhas;
};

/* ---------- 3. VOZ CONTÍNUA NA CONVERSA ---------- */
function rcAutoOn(){return !!S.rcAuto}
let RCT=null;
function rcAutoClear(){if(RCT){clearInterval(RCT);clearTimeout(RCT);RCT=null}}
const _rcDraw=rcDraw;
rcDraw=function(){
  rcAutoClear();_rcDraw();
  if(!R)return;
  const dock=document.querySelector('.dock');
  if(dock&&R.phase!=='wait'){
    dock.insertAdjacentHTML('beforeend',`<button class="btn sec2 sm" id="rcauto" style="margin-top:8px">${rcAutoOn()?'🎧 Voz contínua: ligada':'🎧 Voz contínua: desligada'}</button>`);
    $('#rcauto').onclick=()=>{
      S.rcAuto=!S.rcAuto;R.autoFail=0;save();
      if(S.rcAuto)toast('Voz contínua ligada: eu pergunto, você fala. No iPhone o microfone pode pedir um toque a cada resposta.');
      rcDraw();
    };
  }
  if(!rcAutoOn())return;
  if(R.phase==='ask'){
    // espera a professora terminar de falar e abre o microfone sozinha
    let waited=0;
    RCT=setInterval(()=>{
      if(!R||R.phase!=='ask'||view!=='rc'){rcAutoClear();return}
      waited+=400;
      const talking='speechSynthesis' in window&&speechSynthesis.speaking;
      if(talking&&waited<12000)return;
      rcAutoClear();
      const mic=$('#mic');if(!mic||mic.classList.contains('on'))return;
      if((R.autoFail||0)>=2){S.rcAuto=false;save();toast('Voz contínua pausada: não consegui ouvir. Toque em 🎙️ Falar ou ligue de novo.');return rcDraw()}
      mic.click();
      R.autoFail=(R.autoFail||0)+1;                                   // zera quando uma resposta chega (rcAnswer)
    },400);
  }else if(R.phase==='fb'){
    // depois do feedback, continua sozinha
    RCT=setTimeout(()=>{RCT=null;if(!R||R.phase!=='fb'||view!=='rc'||!rcAutoOn())return;const nx=$('#nx');if(nx)nx.click()},R.turns+1>=R.max?99999999:5500);
  }
};
const _rcAnswer=rcAnswer;
rcAnswer=function(alts){if(R)R.autoFail=0;rcAutoClear();return _rcAnswer(alts)};
