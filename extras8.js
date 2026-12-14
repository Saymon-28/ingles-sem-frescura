/* ============================================================
   EXTRAS 8 (v41): tela Início organizada por ordem de estudo
   Hoje, em ordem:
     1 · Aula do dia (com as partes e a próxima em destaque)
     2 · Revisão
     3 · Conversa
     4 · Uptime (30 min)
   Depois: progresso do curso e da semana.
   Tudo o resto (módulos, nível de conversa, missões antigas) fica
   recolhido em "Mais atalhos".
   ============================================================ */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=`
.todo8{padding:14px 14px 12px}
.todo8 .th8{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
.todo8 .th8 b{font-size:17px}
.stp8{display:flex;gap:11px;align-items:flex-start;padding:11px 0;border-top:1px dashed var(--line2);cursor:pointer}
.stp8:first-of-type{border-top:0}
.stp8 .ic8{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2);font-size:12px;font-weight:800;color:var(--mut);margin-top:1px}
.stp8.done .ic8{background:var(--ok);border-color:var(--ok);color:#03150e}
.stp8.next .ic8{border-color:var(--acc);color:var(--acc);box-shadow:0 0 14px rgba(0,229,255,.4)}
.stp8 .tx8{flex:1;min-width:0}
.stp8 .tx8 b{display:block;font-size:15px}
.stp8 .tx8 small{display:block;color:var(--mut);margin-top:2px;line-height:1.35}
.stp8.done .tx8 b{opacity:.75}
.parts8{margin:8px 0 2px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.035)}
.part8{display:flex;align-items:center;gap:8px;font-size:13.5px;padding:3px 0}
.part8 .pi8{width:18px;text-align:center;flex:none}
.part8 .pn8{flex:1}
.part8 .pm8{color:var(--mut);font-size:12px}
.part8.done{opacity:.6}
.part8.next .pn8{font-weight:800;color:var(--acc)}
.cta8{width:100%;margin-top:10px}
.pg8{display:flex;align-items:center;justify-content:space-between;gap:10px}
details.more8{margin:14px 0 6px}
.hero .orbwrap{transform:scale(.68);transform-origin:left center;width:70px;height:70px;margin-right:-4px}
.hero{padding-top:10px;padding-bottom:10px}
.hero .quote{font-size:13px;margin-top:2px}
details.more8>summary{cursor:pointer;list-style:none;padding:12px 14px;border:1px solid var(--line2);border-radius:14px;font-weight:700;display:flex;justify-content:space-between;align-items:center}
details.more8>summary::-webkit-details-marker{display:none}
details.more8>summary::after{content:'▾';color:var(--mut)}
details.more8[open]>summary::after{content:'▴'}
details.more8>.in8{margin-top:10px}
`;
document.head.appendChild(st);

const E=s=>(typeof esc==='function'?esc(s):String(s));

function dayParts(n){
  const L=LESSONS[n],c=CS();
  if(!L)return [];
  const parts=L.blocks.map(b=>{
    const done=!!(c.blocks&&c.blocks[n+'.'+b.k]);
    const started=!done&&(b.ex||[]).some(e=>c.done[e.id]!==undefined);
    const nm=(typeof BLK!=='undefined'&&BLK[b.k])?BLK[b.k]:['•',b.k];
    return {k:b.k,min:b.min,done,started,ic:nm[0],name:nm[1]};
  });
  const i=parts.findIndex(p=>!p.done);
  if(i>=0)parts[i].next=true;
  return parts;
}
function steps(){
  const out=[];
  const n=nextDay(),L=n&&LESSONS[n],cr=minsCredit();
  const rest=isSunday()&&!canStudyToday();
  const lessonDone=cr>=90;
  // 1 · aula
  if(rest){
    out.push({id:'aula',done:false,rest:true,t:'Domingo é descanso',s:n?'Volte segunda para o Dia '+n+' · '+PLAN_T[n-1]:'Todas as aulas disponíveis foram concluídas',go:null});
  }else if(!L){
    out.push({id:'aula',done:true,t:'Aulas disponíveis concluídas',s:'Faça a revisão e a conversa para manter o ritmo.',go:null});
  }else if(lessonDone){
    out.push({id:'aula',done:true,t:'Aula de hoje concluída',s:cr+'/90 min · próxima: Dia '+n+' · '+PLAN_T[n-1],go:()=>cursoDia(n)});
  }else{
    const parts=dayParts(n);
    const started=parts.some(p=>p.done||p.started);
    out.push({id:'aula',done:false,t:'Aula do dia · Dia '+n,s:PLAN_T[n-1]+' · '+cr+'/90 min hoje',parts,cta:started?'Continuar a aula':'Começar a aula',go:()=>cursoDia(n)});
  }
  // 2 · revisão
  const due=srsDue().length;
  out.push({id:'rev',done:due===0,t:'Revisão',s:due?due+(due===1?' item esperando':' itens esperando')+' · cerca de '+Math.max(2,Math.min(10,Math.ceil(due/3)))+' min':'Tudo em dia',cta:'Fazer a revisão',go:due?()=>srsSession():null});
  // 3 · conversa
  const cv=(S.daily&&S.daily.convos)||0;
  out.push({id:'conv',done:cv>=1,t:'Conversa',s:cv>=1?'Você já conversou hoje':'Fale 1 conversa: pergunto, você responde e eu corrijo',cta:'Começar a conversa',go:cv>=1?null:()=>rcStart()});
  // 4 · Uptime
  if(typeof upMin==='function'){
    const um=upMin(),goal=(typeof UP_GOAL!=='undefined'?UP_GOAL:30);
    out.push({id:'up',done:um>=goal,t:'Uptime',s:um>=goal?um+' min estudados hoje':(um?um+'/'+goal+' min':goal+' min na plataforma Uptime')+' · controle logo abaixo',cta:null,go:null,scroll:'#upcard'});
  }
  return out;
}
function homeHtml(list,nextId){
  const n=nextDay(),done=(typeof doneDays==='function')?doneDays():0;
  const rows=list.map((s,i)=>{
    const cls=s.done?'done':(s.id===nextId?'next':'');
    const ic=s.done?'✓':(s.rest?'☾':(i+1));
    let parts='';
    if(s.parts)parts='<div class="parts8">'+s.parts.map(p=>`<div class="part8 ${p.done?'done':p.next?'next':''}"><span class="pi8">${p.done?'✅':p.next?'▶':p.started?'◐':'○'}</span><span class="pn8">${p.ic} ${E(p.name)}</span><span class="pm8">${p.min} min</span></div>`).join('')+'</div>';
    return `<div class="stp8 ${cls}" data-st="${s.id}"><span class="ic8">${ic}</span><div class="tx8"><b>${E(s.t)}</b><small>${E(s.s)}</small>${parts}</div></div>`;
  }).join('');
  const nx=list.find(s=>s.id===nextId&&s.go&&s.cta);
  const allDone=list.every(s=>s.done||s.rest);
  return `<div class="sec">Hoje, em ordem</div>
  <div class="card2 todo8"><div class="th8"><b>${allDone?'Tudo feito por hoje 🎉':'Siga esta ordem'}</b><span class="chip">${done}/${typeof DAYS!=='undefined'?DAYS:60} dias</span></div>
  ${rows}
  ${nx?`<button class="btn cta8" id="cta8">▶ ${E(nx.cta)}</button>`:''}</div>`;
}
function reorg(){
  const anchor=document.querySelector('#gcurso');
  if(!anchor||document.querySelector('.todo8'))return;
  try{if(CS().start){const t=document.querySelector('.tip');if(t&&t.querySelector('#tipx'))t.remove()}}catch(e){}
  try{document.querySelectorAll('#app .card2').forEach(c=>{const b=c.querySelector(':scope > b');if(b&&/Faça um backup/.test(b.textContent))c.remove()})}catch(e){}
  const list=steps();
  const nextStep=list.find(s=>!s.done&&!s.rest&&s.go&&s.id!=='up');
  const nextId=nextStep?nextStep.id:null;
  anchor.insertAdjacentHTML('beforebegin',homeHtml(list,nextId));
  // cliques
  document.querySelectorAll('.stp8').forEach(el=>{
    const s=list.find(x=>x.id===el.dataset.st);
    el.onclick=()=>{
      if(!s)return;
      if(s.scroll){const t=document.querySelector(s.scroll);if(t)t.scrollIntoView({behavior:'smooth',block:'center'});return}
      if(s.go)s.go();
    };
  });
  const cta=document.querySelector('#cta8');
  if(cta&&nextStep)cta.onclick=()=>nextStep.go();
  // Uptime logo abaixo da lista
  const up=document.querySelector('#upcard'),todo=document.querySelector('.todo8');
  if(up&&todo)todo.insertAdjacentElement('afterend',up);
  // progresso: curso + semana
  const wk=document.querySelector('#gwk');
  anchor.className='card2 msn';
  const dn=(typeof doneDays==='function')?doneDays():0,D=(typeof DAYS!=='undefined'?DAYS:60);
  anchor.innerHTML=`<div class="pg8"><div><span class="lab" style="margin:0">Programa de ${D} dias</span><div class="mut small" style="margin-top:4px">${dn} concluídos · toque para ver todas as aulas</div></div><span class="chip">${dn}/${D}</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,dn/D*100)}%"></i></div>`;
  const prevAfter=up||todo;
  const sec=document.createElement('div');sec.className='sec';sec.textContent='Seu progresso';
  prevAfter.insertAdjacentElement('afterend',sec);
  sec.insertAdjacentElement('afterend',anchor);
  if(wk)anchor.insertAdjacentElement('afterend',wk);
  // o resto recolhido
  const secs=[...document.querySelectorAll('.sec')];
  const mod=secs.find(x=>/^Módulos$/.test(x.textContent.trim()));
  if(mod){
    const det=document.createElement('details');det.className='more8';
    det.innerHTML='<summary>Mais atalhos e missões</summary><div class="in8"></div>';
    const box=det.querySelector('.in8');
    const sibs=[];let el=mod;while(el){sibs.push(el);el=el.nextElementSibling}
    mod.insertAdjacentElement('beforebegin',det);
    sibs.forEach(x=>box.appendChild(x));
  }
}
const _hoje8=hoje;
hoje=function(){
  _hoje8();
  if(!S.onboarded)return;
  try{reorg()}catch(e){}
};
})();
