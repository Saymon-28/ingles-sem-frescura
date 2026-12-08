/* ============================================================
   EXTRAS 4 (v30): tempo na Uptime (30 min/dia, contado à parte dos 90 do app)
   ============================================================ */
const UP_GOAL=30;
function upCfg(){if(!S.up)S.up={url:'',days:{},run:null};if(!S.up.days)S.up.days={};return S.up}
const upMin=d=>upCfg().days[d||today()]||0;
function upAdd(m,d){m=Math.max(0,Math.min(300,Math.round(m)));if(!m)return;const u=upCfg(),k=d||today();u.days[k]=(u.days[k]||0)+m;save();achSoon()}
function upRunMin(){const r=upCfg().run;return r?Math.floor((Date.now()-r.t0)/60000):0}
function upWeek(){let t=0;const u=upCfg();weekDates().forEach(d=>{t+=u.days[d]||0});return t}
let UPT=null;
function upStart(){
  const u=upCfg();
  if(!u.url){upEditUrl(true);return}
  u.run={t0:Date.now()};save();
  try{window.open(u.url,'_blank','noopener')}catch(e){}
  upRedraw();
}
function upStop(){
  const u=upCfg(),elapsed=Math.min(upRunMin(),120);
  const md=modal(`<h2>Registrar tempo na Uptime</h2><p>Você ficou cerca de <b>${elapsed} min</b>. Ajuste se precisar:</p>
   <input class="tx" id="upm" type="number" inputmode="numeric" min="0" max="300" value="${elapsed}" style="width:100%;font-size:18px">
   <div class="row" style="margin-top:12px"><button class="btn sec2" id="upn">Descartar</button><button class="btn" id="upy">Registrar</button></div>`);
  md.querySelector('#upn').onclick=()=>{u.run=null;save();md.remove();upRedraw()};
  md.querySelector('#upy').onclick=()=>{const v=+md.querySelector('#upm').value;u.run=null;upAdd(v);md.remove();toast(v+' min registrados na Uptime');upRedraw()};
}
function upManual(){
  const md=modal(`<h2>Adicionar minutos</h2><p>Estudou na Uptime sem usar o botão? Lance aqui.</p>
   <input class="tx" id="upm" type="number" inputmode="numeric" min="1" max="300" value="30" style="width:100%;font-size:18px">
   <div class="row" style="margin-top:12px"><button class="btn sec2" id="upn">Cancelar</button><button class="btn" id="upy">Adicionar</button></div>`);
  md.querySelector('#upn').onclick=()=>md.remove();
  md.querySelector('#upy').onclick=()=>{const v=+md.querySelector('#upm').value;if(!v)return;upAdd(v);md.remove();toast(v+' min adicionados');upRedraw()};
}
function upEditUrl(thenStart){
  const md=modal(`<h2>Link da Uptime</h2><p>Cole o endereço da plataforma. O botão passa a abri-lo.</p>
   <input class="tx" id="upu" type="url" placeholder="https://…" value="${esc(upCfg().url)}" autocapitalize="none" spellcheck="false" style="width:100%;font-size:15px">
   <div class="row" style="margin-top:12px"><button class="btn sec2" id="upn">Cancelar</button><button class="btn" id="upy">Salvar</button></div>`);
  md.querySelector('#upn').onclick=()=>md.remove();
  md.querySelector('#upy').onclick=()=>{let v=md.querySelector('#upu').value.trim();if(v&&!/^https?:\/\//i.test(v))v='https://'+v;upCfg().url=v;save();md.remove();toast('Link salvo');if(thenStart&&v)upStart();else upRedraw()};
}
function upCardHtml(){
  const u=upCfg(),m=upMin(),run=!!u.run,rm=upRunMin(),tot=m+(run?rm:0),pct=Math.min(100,tot/UP_GOAL*100),app=(typeof minsCredit==='function')?minsCredit():0;
  return `<div class="card2" id="upcard"><div class="msnh"><span class="lab" style="margin:0">Uptime</span><span class="chip">${tot}/${UP_GOAL} min</span></div>
   <div class="bar ${tot>=UP_GOAL?'g':''}" style="margin-top:8px"><i style="width:${pct}%"></i></div>
   <div class="mut small" style="margin:6px 0 10px">${run?`⏱ Cronômetro rodando: ${rm} min. `:''}Hoje: <b>${app}</b> min no app + <b>${m}</b> min na Uptime = <b>${app+m} min</b>.</div>
   <div class="row">${run?`<button class="btn" id="upstop">⏹ Parar e registrar</button>`:`<button class="btn" id="upgo">${u.url?'▶ Estudar na Uptime':'🔗 Colocar o link'}</button>`}<button class="btn sec2" id="upman">＋ Minutos</button></div>
   <button class="lnk" id="upurl" style="margin-top:6px">${u.url?'Mudar o link':''}</button></div>`;
}
function upBind(){
  const g=$('#upgo');if(g)g.onclick=upStart;
  const s=$('#upstop');if(s)s.onclick=upStop;
  const m=$('#upman');if(m)m.onclick=upManual;
  const l=$('#upurl');if(l)l.onclick=()=>upEditUrl(false);
}
function upRedraw(){const c=$('#upcard');if(!c)return;c.outerHTML=upCardHtml();upBind()}
setInterval(()=>{if(upCfg().run&&$('#upcard'))upRedraw()},30000);
const _hoje4=hoje;
hoje=function(){_hoje4();
  if(!S.onboarded)return;
  const anchor=$('#gwk')||$('#gcurso');if(!anchor)return;
  anchor.insertAdjacentHTML('afterend',upCardHtml());upBind();
};
const _resumo=resumoSemana;
resumoSemana=function(){_resumo();
  const secs=[...document.querySelectorAll('.sec')],t=secs.find(x=>/Acerto no curso/.test(x.textContent));if(!t)return;
  const days=weekDates().filter(d=>upMin(d)>0).length;
  t.insertAdjacentHTML('beforebegin',`<div class="sec">Uptime na semana</div><div class="card2"><b style="font-size:22px">${upWeek()} min</b> <span class="mut small">em ${days} ${days===1?'dia':'dias'} · meta ${UP_GOAL*6} min</span></div>`);
};
ACH.push({id:'up30',ic:'⏱',t:'Dia completo de 2 horas',d:'90 min no app e 30 min na Uptime no mesmo dia.',ok:()=>upMin()>=UP_GOAL&&minsCredit()>=90});
