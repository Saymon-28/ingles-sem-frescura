/* ============================================================
   REVISÃO GRAMATICAL — DO ZERO À CONSTRUÇÃO DE FRASES (adulto)
   Usa o conteúdo de gram-data1..4.js (GMT, GMM) e o motor de
   exercícios do curso (exView, gradeEx, recordEx, showFb).
   Fluxo de cada tópico: Regra → Exemplos → Comparar → Praticar →
   Construir frases → Mini teste → Revisar erros → Avançar.
   Domínio real: teste ≥ 80% + duas reverificações em dias
   diferentes (exercícios diferentes) com ≥ 75%.
   ============================================================ */
const GR_STAGES=['Regra','Exemplos','Comparar','Praticar','Construir','Teste','Erros','Avançar'];
const GR_LV=['Novo','Aprendendo','Compreendido','Dominado'],GR_EM=['⚪','🟡','🟢','⭐'];

/* ---------- dados de apoio: cartões de correção (RCD) ---------- */
GMT.forEach(t=>{
  const fills=[].concat(t.P,t.T,t.R).filter(x=>x.t==='fill').slice(0,3).map(x=>({q:x.q,a:x.a}));
  RCD['gm-'+t.id]={n:'Gramática: '+t.n,rule:t.rule,why:t.why,ex:t.ex.slice(0,3).map(e=>e[0]),fu:fills.length?fills:[{q:'___ '+t.ex[0][0].split(' ').slice(1).join(' '),a:[t.ex[0][0].split(' ')[0]]}]};
});

/* ---------- estado ---------- */
function GG(){if(!S.gram)S.gram={t:{},place:null};if(!S.gram.t)S.gram.t={};return S.gram}
const gFd=s=>{const p=String(s).split('-');return p[2]+'/'+p[1]+'/'+p[0]};
const gTop=id=>GMT.find(t=>t.id===id);
const gEnt=id=>GG().t[id]||null;
function gMake(id){const G=GG();return G.t[id]||(G.t[id]={learn:null,tests:[],rc:[],due:'',alts:0})}
function gTrail(e){let n=0;for(let i=e.rc.length-1;i>=0;i--){if(e.rc[i].p>=75)n++;else break}return n}
function gLvl(id){
  const e=gEnt(id);if(!e||!e.learn)return 0;
  if(!e.tests.some(x=>x.p>=80))return 1;
  return gTrail(e)>=2?3:2;
}
const gDue=()=>GMT.filter(t=>{const e=gEnt(t.id);return e&&gLvl(t.id)>=2&&e.due&&e.due<=today()});
function gNext(skip){
  const pl=GG().place,res=pl?pl.res:{},L=GMT.filter(t=>t.id!==skip);
  return L.find(t=>gLvl(t.id)===1)
   ||L.find(t=>gLvl(t.id)===0&&res[t.id]!==undefined&&res[t.id]<1)
   ||L.find(t=>gLvl(t.id)===0&&res[t.id]===undefined)
   ||L.find(t=>gLvl(t.id)===0)
   ||L.find(t=>gLvl(t.id)===2)||null;
}
function gLast(id){const e=gEnt(id);return e&&e.tests.length?e.tests[e.tests.length-1].p:null}

/* tempo de estudo nas telas de leitura (nos exercícios o curso já conta) */
let gTk=0;
setInterval(()=>{
  if(document.hidden||Date.now()-lastAct>60000)return;
  if(!app||!app.querySelector('[data-gram]'))return;
  const c=CS(),d=today();c.time[d]=(c.time[d]||0)+1;if(++gTk%30===0)save();
},1000);

function gScreen(html){shell('<div data-gram>'+html+'</div>','curso')}
const gStrip=i=>`<div class="gstrip">${GR_STAGES.map((s,k)=>`<span class="${k<i?'dn':k===i?'on':''}">${k+1}. ${s}</span>`).join('')}</div>`;
(function(){
  if(document.getElementById('gram-css'))return;
  const st=document.createElement('style');st.id='gram-css';
  st.textContent=`.gstrip{display:flex;gap:6px;overflow-x:auto;margin:6px 0 12px;padding-bottom:4px}
.gstrip span{flex:0 0 auto;font:700 11px var(--mono);letter-spacing:.06em;padding:5px 9px;border-radius:99px;border:1px solid var(--line);color:var(--mut);white-space:nowrap}
.gstrip span.on{border-color:var(--acc);color:var(--acc);background:var(--ub)}.gstrip span.dn{color:var(--ok);border-color:var(--ok)}
.gx{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}.gx:first-child{border-top:0}
.gx b{font-size:17px}.gx small{display:block;color:var(--mut)}
.gbr{padding:10px 0;border-top:1px solid var(--line)}.gbr:first-child{border-top:0}.gbr .no{color:var(--bad);text-decoration:line-through}.gbr .yes{color:var(--ok);font-weight:700}
.grow{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--txt);margin-top:8px}
.grow .em{font-size:20px}.grow .nm{flex:1;font-weight:700}.grow .nm small{display:block;font-weight:400;color:var(--mut);font-size:12px}
.gopt.bad{border-color:var(--bad);opacity:.6;pointer-events:none}.gopt.good{border-color:var(--ok);background:var(--ub)}
.gbar{height:8px;border-radius:9px;background:var(--line);overflow:hidden;margin:8px 0}.gbar i{display:block;height:100%;background:var(--acc)}`;
  document.head.appendChild(st);
})();

/* ---------- HUB ---------- */
function gramHome(){
  const G=GG(),lv=GMT.map(t=>gLvl(t.id)),cnt=k=>lv.filter(x=>x===k).length;
  const due=gDue(),nx=gNext(),pl=G.place;
  const errs=Object.entries(CS().errs).filter(([k])=>/^gm-/.test(k)).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const mods=GMM.map(m=>{
    const L=GMT.filter(t=>t.m===m.id),d=L.filter(t=>gLvl(t.id)>=2).length;
    return `<div class="card2" style="margin-top:12px"><div class="row" style="justify-content:space-between;align-items:center"><b>${m.em} ${esc(m.n)}</b><span class="chip">${m.lv}</span></div>
     <div class="mut small">${d}/${L.length} compreendidos ou dominados</div><div class="gbar"><i style="width:${Math.round(d/L.length*100)}%"></i></div>
     ${L.map(t=>{const k=gLvl(t.id),e=gEnt(t.id),p=gLast(t.id),isDue=e&&k>=2&&e.due&&e.due<=today(),r=pl&&pl.res[t.id];
       return `<button class="grow" data-g="${t.id}"><span class="em">${isDue?'🔁':GR_EM[k]}</span><span class="nm">${esc(t.n)}<small>${GR_LV[k]}${p!==null?' · teste '+p+'%':''}${r!==undefined&&r!==null?(r>=1?' · nivelamento ok':' · reforçar'):''}</small></span><span class="chip" style="padding:2px 9px">${t.lv}</span></button>`}).join('')}
     <div class="row" style="margin-top:10px"><button class="btn sec2" data-mt="${m.id}">📋 Quadro deste módulo</button></div></div>`}).join('');
  gScreen(`<button class="back" id="b">← Curso</button><div class="top"><h2>Revisão Gramatical</h2></div>
   <p class="mut">Do zero à construção de frases. Cada tópico ensina a regra em pequenos passos, confere se você entendeu e só marca como dominado depois de testes em dias diferentes.</p>
   <div class="kpis">
    <div class="kpi"><small>Dominados</small><b>${cnt(3)}/${GMT.length}</b></div>
    <div class="kpi"><small>Compreendidos</small><b>${cnt(2)}</b></div>
    <div class="kpi"><small>Aprendendo</small><b>${cnt(1)}</b></div>
    <div class="kpi"><small>Revisar hoje</small><b>${due.length}</b></div></div>
   ${nx?`<button class="btn" id="gnx" style="margin-top:12px">${gLvl(nx.id)===1?'Continuar':'Começar'}: ${esc(nx.n)}</button>`:''}
   ${due.length?`<button class="btn sec2" id="gdue" style="margin-top:8px">🔁 Revisar hoje (${due.length} ${due.length===1?'tópico':'tópicos'})</button>`:''}
   <div class="card2" style="margin-top:12px"><b>${pl?'Nivelamento gramatical':'Comece pelo nivelamento'}</b>
    <p class="mut small">${pl?`Feito em ${gFd(pl.d)}: ${Object.values(pl.res).filter(x=>x>=1).length} de ${Object.keys(pl.res).length} acertos. Acertar uma questão não vale como domínio; ele só indica por onde começar.`:'Uma pergunta por tópico (38 no total) para descobrir onde estão as suas dificuldades. O app monta a ordem de estudo a partir dele.'}</p>
    <button class="btn sec2" id="gpl">${pl?'Refazer o nivelamento':'Fazer o nivelamento (cerca de 10 min)'}</button></div>
   ${errs.length?`<div class="card2" style="margin-top:12px"><b>Principais dificuldades</b>${errs.map(([k,v])=>`<div class="gx"><span>✏️</span><div><b>${esc(RCD[k].n.replace('Gramática: ',''))}</b><small>${v} ${v===1?'erro':'erros'}</small></div></div>`).join('')}</div>`:''}
   <button class="btn sec2" id="gtb" style="margin-top:12px">📋 Quadros-resumo e consulta rápida</button>
   ${mods}`);
  $('#b').onclick=curso;
  if($('#gnx'))$('#gnx').onclick=()=>gMenu(nx.id);
  if($('#gdue'))$('#gdue').onclick=()=>gReviewQ(due.map(t=>t.id));
  $('#gpl').onclick=gPlace;
  $('#gtb').onclick=()=>gTables();
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>gMenu(b.dataset.g));
  app.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>gModTable(+b.dataset.mt));
}

/* ---------- menu do tópico ---------- */
function gMenu(id){
  const t=gTop(id),e=gEnt(id),k=gLvl(id),due=e&&k>=2&&e.due&&e.due<=today();
  const hist=e?[].concat(e.tests.map(x=>({d:x.d,p:x.p,k:'Teste'})),e.rc.map(x=>({d:x.d,p:x.p,k:'Reverificação'}))).sort((a,b)=>a.d.localeCompare(b.d)).slice(-6):[];
  gScreen(`<button class="back" id="b">← Tópicos</button><div class="top"><h2>${esc(t.n)}</h2></div>
   <div class="card2"><span class="chip">${GR_EM[k]} ${GR_LV[k]}</span> <span class="chip">${t.lv}</span>
    <p style="margin-top:10px"><b>Regra em uma frase</b><br>${esc(t.rule)}</p></div>
   ${hist.length?`<div class="card2"><b>Sua evolução neste tópico</b>${hist.map(h=>`<div class="gx"><div style="flex:1"><b>${h.k}</b><small>${gFd(h.d)}</small></div><span class="chip" style="${h.p>=80?'color:var(--ok);border-color:var(--ok)':''}">${h.p}%</span></div>`).join('')}
     <p class="mut small">${k===3?'Dominado: teste e duas reverificações em dias diferentes.':k===2?'Faltam reverificações em dias diferentes para marcar como dominado.':'Meta: 80% no teste.'}</p></div>`:''}
   <div style="display:grid;gap:10px;margin-top:12px">
    <button class="btn" id="m1">${k===0&&(!e||!e.learn)?'▶ Aprender passo a passo':'▶ Rever a regra passo a passo'}</button>
    ${due?'<button class="btn sec2" id="m4">🔁 Reverificar agora</button>':''}
    <button class="btn sec2" id="m2">✍️ Praticar e construir frases</button>
    <button class="btn sec2" id="m3">🎯 Fazer o mini teste</button>
    <button class="btn sec2" id="m5">📋 Ver o quadro do tópico</button></div>`);
  $('#b').onclick=gramHome;
  $('#m1').onclick=()=>{gMake(id);gRule(id,0)};
  if($('#m4'))$('#m4').onclick=()=>gReview(id);
  $('#m2').onclick=()=>gPractice(id);
  $('#m3').onclick=()=>gTest(id);
  $('#m5').onclick=()=>gCmp(id,true);
}

/* ---------- 1. regra em pequenas etapas ---------- */
function gRule(id,i){
  const t=gTop(id),s=t.steps[i],[q,o,a]=s.c,opts=seedShuffle(o.split('|'),(Date.now()+i)%100000);
  let tries=0;
  gScreen(`<button class="back" id="b">← Tópicos</button>${gStrip(0)}
   <div class="card2"><div class="lab">${esc(t.n)} · parte ${i+1} de ${t.steps.length}</div><h3 style="margin:4px 0 8px">${esc(s.h)}</h3><div class="gtxt">${s.t}</div></div>
   <div class="card2"><b>Vamos ver se ficou claro</b><p style="margin:8px 0">${esc(q)}</p>
    <div class="opts" id="gop">${opts.map(x=>`<button class="opt gopt" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="gfb" style="margin-top:10px"></div></div>
   <button class="btn sec2" id="galt" style="margin-top:10px">🔄 Preciso de uma nova explicação</button>`);
  $('#b').onclick=()=>gMenu(id);
  $('#galt').onclick=()=>gAlt(id);
  app.querySelectorAll('.gopt').forEach(b=>b.onclick=()=>{
    const v=b.dataset.v,fb=$('#gfb');
    if(v===a){
      b.classList.add('good');app.querySelectorAll('.gopt').forEach(x=>x.style.pointerEvents='none');
      fb.innerHTML=`<p><b>✅ Isso mesmo!</b> ${tries?'Agora ficou claro.':'Você entendeu esta parte.'}</p><button class="btn" id="gcn">${i+1<t.steps.length?'Próxima parte':'Ver exemplos'}</button>`;
      $('#gcn').onclick=()=>{if(i+1<t.steps.length)gRule(id,i+1);else{const e=gMake(id);if(!e.learn){e.learn=today();save()}gEx(id)}};
      const c=CS();c.rules['gm-'+id]=c.rules['gm-'+id]||[0,0];c.rules['gm-'+id][0]++;c.rules['gm-'+id][1]+=tries?0:1;
    }else{
      tries++;b.classList.add('bad');
      const c=CS();c.errs['gm-'+id]=(c.errs['gm-'+id]||0)+1;
      fb.innerHTML=tries<2?`<p><b>❌ Ainda não.</b> Releia a explicação acima ou toque em “Preciso de uma nova explicação”. Tente outra alternativa.</p>`
        :`<p><b>❌ Quase.</b> A resposta é <b>${esc(a)}</b>.</p><p class="mut">${esc(t.why)}</p>`;
      if(tries>=2){app.querySelectorAll('.gopt').forEach(x=>{if(x.dataset.v===a)x.classList.add('good')})}
      save();
    }
  });
}
function gAlt(id){
  const t=gTop(id),e=gMake(id);e.alts++;save();
  const k=(e.alts-1)%t.alt.length,ex=t.ex[(e.alts*2-1)%t.ex.length];
  const m=modal(`<div class="gtxt"><div class="lab">Outra explicação</div>${t.alt[k]}
   <p style="margin-top:10px"><b>Um exemplo diferente:</b></p><div class="gx"><div style="flex:1"><b>${esc(ex[0])}</b><small>${esc(ex[1])}</small></div><button class="sp" data-say="${esc(ex[0])}">🔊</button></div>
   <p class="mut small">${esc(t.why)}</p></div>
   <div class="row" style="margin-top:12px"><button class="btn sec2" id="gal2">Outra explicação</button><button class="btn" id="gal3">Entendi</button></div>`);
  m.querySelector('[data-say]').onclick=ev=>speak(ev.currentTarget.dataset.say);
  m.querySelector('#gal3').onclick=()=>m.remove();
  m.querySelector('#gal2').onclick=()=>{m.remove();gAlt(id)};
}

/* ---------- 2. exemplos ---------- */
function gEx(id){
  const t=gTop(id);
  gScreen(`<button class="back" id="b">← Tópicos</button>${gStrip(1)}
   <div class="card2"><div class="lab">Exemplos</div><h3 style="margin:4px 0">${esc(t.n)}</h3><p class="mut small">Toque no alto-falante, ouça e repita em voz alta.</p>
   ${t.ex.map((e,i)=>`<div class="gx"><div style="flex:1"><b>${esc(e[0])}</b><small>${esc(e[1])}</small></div><button class="sp" data-say="${esc(e[0])}">🔊</button></div>`).join('')}</div>
   <button class="btn sec2" id="gall" style="margin-top:8px">🔊 Ouvir todos</button>
   <button class="btn" id="gn" style="margin-top:10px">Comparar estruturas</button>`);
  $('#b').onclick=()=>gMenu(id);
  app.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>speak(b.dataset.say));
  $('#gall').onclick=()=>{let i=0;const nx=()=>{if(i>=t.ex.length||!app.querySelector('[data-gram]'))return;speak(t.ex[i++][0],.85,1,{onend:()=>setTimeout(nx,500)})};if('speechSynthesis' in window)speechSynthesis.cancel();nx()};
  $('#gn').onclick=()=>gCmp(id);
}

/* ---------- 3. comparar estruturas ---------- */
function gCmp(id,only){
  const t=gTop(id);
  gScreen(`<button class="back" id="b">← ${only?'Tópico':'Tópicos'}</button>${only?'':gStrip(2)}
   <div class="card2"><div class="lab">Comparar estruturas</div><h3 style="margin:4px 0">${esc(t.n)}</h3>${tbl(t.cmp.h.map(esc),t.cmp.r.map(r=>r.map(esc)))}
   ${t.tm?`<p><b>Palavras de tempo:</b> ${esc(t.tm)}</p>`:''}${t.df?`<p><b>Diferença para os tempos parecidos:</b> ${esc(t.df)}</p>`:''}</div>
   <div class="card2"><b>Erros mais comuns dos brasileiros</b>${t.br.map(b=>`<div class="gbr"><div class="no">${esc(b[0])}</div><div class="yes">${esc(b[1])}</div><div class="mut small">${esc(b[2])}</div></div>`).join('')}</div>
   ${only?'':'<button class="btn" id="gn" style="margin-top:10px">Praticar com exercícios</button>'}`);
  $('#b').onclick=()=>only?gMenu(id):gMenu(id);
  if($('#gn'))$('#gn').onclick=()=>gPractice(id,true);
}

/* ---------- runner de exercícios ---------- */
function gRun(id,items,o){
  const t=gTop(id),lvl=t.lv==='A2'?'A2':'A1',res=[],miss=[];
  const q=items.map((x,i)=>Object.assign({},x,{id:'gm.'+id+'.'+o.bank+i,r:'gm-'+id,sk:x.t==='tr'?'writing':'gram',lv:lvl,inTest:!!o.test,ln:0}));
  if(!q.length)return o.onDone({n:0,sum:0,pct:0,miss:[]});
  LP={n:0,L:{n:0,blocks:[]},bi:0,queue:q,ei:0,total:q.length,base:0,fails:0,seen:{},drill:o.exit||(()=>gMenu(id)),gram:true};
  tickOn();EXN=1;
  const go=()=>{
    if(LP.ei>=LP.queue.length){
      const sum=res.reduce((a,b)=>a+b,0);LP=null;
      return o.onDone({n:q.length,sum,pct:Math.round(sum/q.length*100),miss});
    }
    const ex=LP.queue[LP.ei];
    exView(ex,{mode:'drill',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${LP.ei/LP.queue.length*100}%"></i></div><span class="chip">${LP.ei+1}/${LP.queue.length}</span></div>`,label:o.label,onsubmit:inp=>{
      const g=gradeEx(ex,inp);recordEx(ex,g);res.push(g.pts);if(g.pts<1)miss.push(items[LP.ei]);
      showFb(ex,inp,g,()=>{LP.ei++;go()});
    }});
  };
  go();
}

/* ---------- 4 e 5. praticar e construir ---------- */
function gPrac(id){
  const t=gTop(id),e=gEnt(id),failed=e&&e.tests.some(x=>x.p<80)&&!e.tests.some(x=>x.p>=80),r=GG().place&&GG().place.res[id];
  let P=t.P.slice();
  if(failed)P=P.concat(t.R.slice(0,3));            // errou o teste: mais prática
  else if(r>=1&&!e)P=P.slice(0,3);                 // nivelamento ok: prática menor
  return P;
}
function gPractice(id,flow){
  const t=gTop(id);
  gRun(id,gPrac(id),{bank:'p',label:'Praticar: '+t.n,onDone:r=>{
    gRun(id,t.B,{bank:'b',label:'Construir frases: '+t.n,onDone:r2=>{
      toast('Prática concluída');flow?gTest(id,true):gMenu(id);
    }});
  }});
}

/* ---------- 6 e 7. teste e revisão dos erros ---------- */
function gTest(id,flow){
  const t=gTop(id);
  gRun(id,t.T,{bank:'t',test:true,label:'Mini teste: '+t.n,onDone:r=>{
    const e=gMake(id),before=gLvl(id);
    e.tests.push({d:today(),p:r.pct});if(e.tests.length>20)e.tests.shift();
    if(!e.learn)e.learn=today();
    if(r.pct>=80)e.due=e.due&&e.due>today()?e.due:dayStr(1);
    save();
    if(r.miss.length)gFix(id,r,before);else gDone(id,r.pct,before);
  }});
}
function gFix(id,r,before){
  const t=gTop(id);
  gScreen(`${gStrip(6)}<div class="card2"><div class="lab">Revisar os erros</div><h3 style="margin:4px 0">Você errou ${r.miss.length} ${r.miss.length===1?'questão':'questões'}</h3>
   <p>Vamos refazer só ${r.miss.length===1?'essa':'essas'}, agora que você viu a correção. Se acertar, o assunto fica mais firme.</p></div>
   <button class="btn" id="gok" style="margin-top:10px">Refazer os erros</button><button class="btn sec2" id="gsk" style="margin-top:8px">Pular</button>`);
  $('#gok').onclick=()=>gRun(id,r.miss.map(x=>Object.assign({},x)),{bank:'x',test:true,label:'Revisar erros: '+t.n,onDone:()=>gDone(id,r.pct,before)});
  $('#gsk').onclick=()=>gDone(id,r.pct,before);
}
function gDone(id,pct,before){
  const t=gTop(id),k=gLvl(id),nx=gNext(id),ok=pct>=80,e=gEnt(id);
  const msg=ok?(k>=3?'Dominado! Você passou no teste e nas duas reverificações.':'Muito bem! Você <b>compreendeu</b> o tópico. Para dominar de verdade, o app vai pedir duas reverificações em dias diferentes, com exercícios novos.'):'A meta é 80%. Vale ver de novo as partes que você errou e refazer o teste.';
  gScreen(`${gStrip(7)}<div class="card2" style="text-align:center"><div style="font-size:44px">${ok?'🎉':'📚'}</div><h2 style="margin:6px 0">${pct}% no teste</h2>
   <p>${msg}</p>${ok&&e&&e.due?`<p class="mut small">Próxima reverificação: ${gFd(e.due)}.</p>`:''}</div>
   <div style="display:grid;gap:10px;margin-top:12px">
   ${ok&&nx?`<button class="btn" id="gnx">Avançar: ${esc(nx.n)}</button>`:''}
   ${!ok?'<button class="btn" id="grs">Rever a regra</button><button class="btn sec2" id="grt">Refazer o teste</button>':''}
   <button class="btn sec2" id="gmn">Voltar aos tópicos</button></div>`);
  if($('#gnx'))$('#gnx').onclick=()=>gMenu(nx.id);
  if($('#grs'))$('#grs').onclick=()=>gRule(id,0);
  if($('#grt'))$('#grt').onclick=()=>gTest(id);
  $('#gmn').onclick=gramHome;
}

/* ---------- reverificação (exercícios diferentes, dias diferentes) ---------- */
function gReview(id,cb){
  const t=gTop(id),pool=[].concat(t.R,t.T,t.P),seed=Date.now()%100000;
  const apply=seedShuffle(pool.filter(x=>x.t==='order'||x.t==='tr'),seed).slice(0,2);
  const base=seedShuffle(pool.filter(x=>x.t==='mc'||x.t==='fill'),seed+1).slice(0,5-apply.length);
  const items=seedShuffle(base.concat(apply),seed+2);
  gRun(id,items,{bank:'r',test:true,label:'Reverificação: '+t.n,exit:()=>gramHome(),onDone:r=>{
    const e=gMake(id),before=gLvl(id);
    e.rc.push({d:today(),p:r.pct});if(e.rc.length>12)e.rc.shift();
    e.due=r.pct>=75?dayStr(gTrail(e)>=2?14:3):dayStr(1);
    save();
    const after=gLvl(id);
    if(cb&&after>=before)return(toast(r.pct>=75?'✅ '+t.n+' · '+r.pct+'%':'🔁 '+t.n+' volta amanhã'),cb());
    gScreen(`<div class="card2" style="text-align:center"><div style="font-size:44px">${after===3&&before<3?'⭐':r.pct>=75?'✅':'🔁'}</div><h2 style="margin:6px 0">${r.pct}% na reverificação</h2>
     <p>${after===3&&before<3?'<b>Dominado!</b> Você acertou o teste e as duas reverificações.':r.pct>=75?'Boa. Falta pouco para marcar como dominado.':'Esse tópico volta amanhã para você firmar a regra.'}</p><p class="mut small">${esc(t.n)} · próxima: ${gFd(e.due)}</p></div>
     <button class="btn" id="gmn" style="margin-top:12px">Voltar aos tópicos</button>`);
    $('#gmn').onclick=gramHome;
  }});
}
function gReviewQ(ids){
  const run=i=>{if(i>=ids.length){toast('Revisão do dia concluída');return gramHome()}gReview(ids[i],()=>run(i+1))};
  run(0);
}

/* ---------- nivelamento gramatical ---------- */
function gPlace(){
  const pl=GG().place;
  gScreen(`<button class="back" id="b">← Revisão Gramatical</button><div class="top"><h2>Nivelamento gramatical</h2></div>
   <div class="card2"><p>São <b>${GMT.length} perguntas</b>, uma de cada tópico, do básico ao A2. Responda sozinho, sem consultar. Se não souber, toque em “Não sei”: isso ajuda o app a achar o seu ponto de partida.</p>
   <p class="mut small">O nivelamento não marca nada como dominado. Ele só organiza a sua ordem de estudo e mostra onde reforçar.</p></div>
   <button class="btn" id="go" style="margin-top:12px">${pl?'Refazer':'Começar'}</button>`);
  $('#b').onclick=gramHome;
  $('#go').onclick=()=>{
    const res={},items=GMT.map(t=>Object.assign({},t.T[0],{_t:t.id}));
    const q=items.map((x,i)=>Object.assign({},x,{id:'gm.pl.'+x._t,r:'gm-'+x._t,sk:x.t==='tr'?'writing':'gram',lv:gTop(x._t).lv==='A2'?'A2':'A1',inTest:true,ln:0}));
    LP={n:0,L:{n:0,blocks:[]},bi:0,queue:q,ei:0,total:q.length,base:0,fails:0,seen:{},drill:gramHome,gram:true};
    tickOn();EXN=1;
    const go=()=>{
      if(LP.ei>=q.length){LP=null;GG().place={d:today(),res};save();return gPlaceRes()}
      const ex=LP.queue[LP.ei];
      exView(ex,{mode:'drill',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${LP.ei/q.length*100}%"></i></div><span class="chip">${LP.ei+1}/${q.length}</span></div>`,label:'Nivelamento: '+gTop(items[LP.ei]._t).n,onsubmit:inp=>{
        const g=gradeEx(ex,inp);recordEx(ex,g);res[items[LP.ei]._t]=g.pts;
        showFb(ex,inp,g,()=>{LP.ei++;go()});
      }});
    };
    go();
  };
}
function gPlaceRes(){
  const pl=GG().place,ok=Object.values(pl.res).filter(x=>x>=1).length,nx=gNext();
  gScreen(`<div class="top"><h2>Resultado do nivelamento</h2></div>
   <div class="card2"><h3>${ok} de ${GMT.length} tópicos com base</h3><div class="gbar"><i style="width:${Math.round(ok/GMT.length*100)}%"></i></div>
   <p class="mut small">Uma resposta certa mostra que você tem uma noção, não que dominou. Todos os tópicos ainda passam por teste e reverificação.</p></div>
   ${GMM.map(m=>`<div class="card2" style="margin-top:10px"><b>${m.em} ${esc(m.n)}</b>${GMT.filter(t=>t.m===m.id).map(t=>{const r=pl.res[t.id];return `<div class="gx"><span>${r>=1?'✅':r>0?'🟡':'🔴'}</span><div style="flex:1"><b style="font-size:15px">${esc(t.n)}</b><small>${r>=1?'tem base':'começar por aqui'}</small></div></div>`}).join('')}</div>`).join('')}
   ${nx?`<button class="btn" id="gnx" style="margin-top:12px">Começar: ${esc(nx.n)}</button>`:''}
   <button class="btn sec2" id="gmn" style="margin-top:8px">Ver todos os tópicos</button>`);
  if($('#gnx'))$('#gnx').onclick=()=>gMenu(nx.id);
  $('#gmn').onclick=gramHome;
}

/* ---------- quadros-resumo ---------- */
const GQ={
 tempos:{n:'Tempos verbais: afirmativa, negativa e interrogativa',h:['Tempo','Afirmativa','Negativa','Interrogativa'],r:[
  ['Simple Present','I work','I don’t work','Do I work?'],
  ['Simple Present (3ª pessoa)','She works','She doesn’t work','Does she work?'],
  ['To be (presente)','I am a manager','I am not a manager','Am I a manager?'],
  ['Present Continuous','I am working','I am not working','Am I working?'],
  ['Simple Past','I worked','I didn’t work','Did I work?'],
  ['To be (passado)','She was late','She wasn’t late','Was she late?'],
  ['Past Continuous','I was working','I wasn’t working','Was I working?'],
  ['Present Perfect','I have worked','I haven’t worked','Have I worked?'],
  ['Present Perfect (3ª pessoa)','She has worked','She hasn’t worked','Has she worked?'],
  ['Future Will','I will work','I won’t work','Will I work?'],
  ['Going To','I am going to work','I am not going to work','Am I going to work?'],
  ['Can','I can work','I can’t work','Can I work?'],
  ['Should','I should work','I shouldn’t work','Should I work?'],
  ['Imperative','Work!','Don’t work!','—']],
  note:'Depois de do, does, did, will, can, should (e dos outros modais) o verbo fica na forma base, sem s e sem ed.'},
 forma:{n:'Formação, indicadores de tempo e exceções',h:['Tempo','Auxiliar','Regra de formação','Palavras de tempo','Exemplo traduzido','Exceções e observações'],r:[
  ['Simple Present','do / does','sujeito + verbo (he/she/it: +s, es, ies)','always, usually, every day, on Mondays','She works here. (Ela trabalha aqui.)','Na negativa e na pergunta o verbo volta à base. To be não usa do.'],
  ['Present Continuous','am / is / are','to be + verbo-ing','now, right now, at the moment, today','I am working now. (Estou trabalhando agora.)','Verbos de estado (know, like, want) quase nunca usam -ing.'],
  ['Simple Past','did','verbo + ed, ou forma irregular','yesterday, last week, two days ago, in 2020','We arrived at nine. (Chegamos às nove.)','Com did/didn’t o verbo volta à base. Irregulares: go → went.'],
  ['Past Continuous','was / were','was/were + verbo-ing','at 8 pm yesterday, while, when','I was driving. (Eu estava dirigindo.)','While = ação longa; when = interrupção.'],
  ['Present Perfect','have / has','have/has + particípio','already, yet, ever, never, just, since, for','I have finished. (Eu terminei.)','Não use com tempo passado fechado (yesterday, in 2020).'],
  ['Future Will','will','will + verbo base','tomorrow, next week, soon, I think','I will call you. (Eu ligarei para você.)','Decisão na hora, promessa, previsão. Won’t = will not.'],
  ['Going To','am / is / are','to be + going to + verbo base','tomorrow, tonight, next month','We are going to travel. (Vamos viajar.)','Plano já decidido ou algo que é evidente.'],
  ['Imperative','don’t (negativa)','verbo base, sem sujeito','please, now, always','Close the door, please. (Feche a porta, por favor.)','Negativa: don’t + verbo. Não tem pergunta.']]},
 aux:{n:'DO, DOES, DID, AM, IS, ARE, WAS, WERE, HAVE e HAS',h:['Palavra','Com quem','Tempo','Vem antes de','Negativa','Pergunta','Cuidado'],r:[
  ['DO','I, you, we, they','presente','verbo base','I don’t work.','Do you work here?','Não use com he/she/it.'],
  ['DOES','he, she, it','presente','verbo base (sem s)','She doesn’t work.','Does she work here?','O s passa para o does: “Does she work”, nunca “works”.'],
  ['DID','todos','passado','verbo base','We didn’t go.','Did you go?','Depois de did, o verbo não vai para o passado.'],
  ['AM','I','presente','adjetivo, substantivo, -ing','I am not late.','Am I late?','Só com “I”.'],
  ['IS','he, she, it, singular','presente','adjetivo, substantivo, -ing','She isn’t here.','Is she here?','Não use “is” com plural.'],
  ['ARE','you, we, they, plural','presente','adjetivo, substantivo, -ing','They aren’t here.','Are they here?','“You are” vale para singular e plural.'],
  ['WAS','I, he, she, it','passado','adjetivo, substantivo, -ing','He wasn’t here.','Was he here?','Passado de am e is.'],
  ['WERE','you, we, they','passado','adjetivo, substantivo, -ing','We weren’t here.','Were you here?','Passado de are.'],
  ['HAVE','I, you, we, they','presente','coisa (ter) ou particípio','I don’t have a car. / I haven’t finished.','Do you have a car? / Have you finished?','Para “ter” use do/does; no perfect use have/has.'],
  ['HAS','he, she, it','presente','coisa (ter) ou particípio','She doesn’t have a car. / She hasn’t finished.','Does she have a car? / Has she finished?','Depois de does, volta para have.']]},
 modais:{n:'Modais: can, could, should, must, may, might, will, would',h:['Modal','Ideia','Afirmativa','Negativa','Pergunta'],r:[
  ['can','habilidade, permissão','I can drive.','I can’t drive.','Can I park here?'],
  ['could','habilidade passada, pedido educado','I could swim.','I couldn’t swim.','Could you help me?'],
  ['should','conselho','You should rest.','You shouldn’t smoke.','Should I go?'],
  ['must','obrigação, certeza','You must wear a belt.','You mustn’t park here.','Must I pay now?'],
  ['may','permissão formal, possibilidade','You may enter.','You may not enter.','May I sit here?'],
  ['might','possibilidade fraca','It might rain.','It might not rain.','—'],
  ['will','futuro, promessa, decisão','I will help.','I won’t help.','Will you help?'],
  ['would','pedido educado, condicional','I would like tea.','I wouldn’t go.','Would you like tea?']],
  note:'Depois de um modal vem o verbo na forma base: sem to, sem s, sem ed. Modais não mudam na 3ª pessoa (she can, não “she cans”).'},
 fim:{n:'Terminações: S/ES/IES, ING e ED',h:['Base','+S (he/she/it)','+ING','+ED'],r:[
  ['work','works','working','worked'],['watch','watches','watching','watched'],['study','studies','studying','studied'],['play','plays','playing','played'],
  ['make','makes','making','made*'],['stop','stops','stopping','stopped'],['arrive','arrives','arriving','arrived'],['go','goes','going','went*'],['have','has','having','had*']],
  note:'* irregular. -es depois de s, sh, ch, x, o. Consoante + y vira ies/ied. Tira o e antes de -ing. Consoante curta depois de vogal dobra (stop → stopping).'},
 irreg:{n:'Verbos irregulares mais usados',h:['Base','Passado','Particípio','Tradução'],r:[
  ['be','was/were','been','ser/estar'],['do','did','done','fazer'],['go','went','gone','ir'],['have','had','had','ter'],['see','saw','seen','ver'],['take','took','taken','pegar'],
  ['buy','bought','bought','comprar'],['write','wrote','written','escrever'],['come','came','come','vir'],['make','made','made','fazer'],['give','gave','given','dar'],
  ['get','got','got','conseguir'],['know','knew','known','saber'],['leave','left','left','sair'],['meet','met','met','encontrar'],['say','said','said','dizer'],
  ['send','sent','sent','enviar'],['tell','told','told','contar'],['think','thought','thought','pensar'],['bring','brought','brought','trazer'],['drive','drove','driven','dirigir'],
  ['eat','ate','eaten','comer'],['run','ran','run','correr'],['speak','spoke','spoken','falar'],['pay','paid','paid','pagar'],['find','found','found','achar'],['begin','began','begun','começar'],['drink','drank','drunk','beber']]},
 wh:{n:'Palavras interrogativas e quantidade',h:['Palavra','Significado','Exemplo'],r:[
  ['What','o que','What do you need?'],['Where','onde','Where is the hotel?'],['When','quando','When does it start?'],['Why','por que','Why are you late?'],['Who','quem','Who works here?'],['Which','qual (entre opções)','Which bus is it?'],['How','como','How are you?'],
  ['How many','quantos (contável)','How many trucks?'],['How much','quanto (incontável)','How much water?'],['some / any','algum (afirmativa / negativa e pergunta)','I have some. / I don’t have any.'],
  ['too / enough','demais / suficiente','too expensive / big enough'],['-er / more · -est / most','comparativo · superlativo','faster · the fastest · more expensive']]}
};
function gTables(k){
  if(k&&GQ[k])return gTbl(k);
  gScreen(`<button class="back" id="b">← Revisão Gramatical</button><div class="top"><h2>Quadros-resumo</h2></div>
   <p class="mut">Consulta rápida de tudo o que a revisão ensina.</p>
   ${Object.keys(GQ).map(x=>`<button class="grow" data-q="${x}"><span class="em">📋</span><span class="nm">${esc(GQ[x].n)}</span></button>`).join('')}
   <button class="grow" data-q="_all"><span class="em">📚</span><span class="nm">Quadro final: tudo em ordem<small>Os resumos de todos os módulos</small></span></button>`);
  $('#b').onclick=gramHome;
  app.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>b.dataset.q==='_all'?gModTable(0):gTbl(b.dataset.q));
}
function gTbl(k){
  const q=GQ[k];
  gScreen(`<button class="back" id="b">← Quadros</button><div class="top"><h2 style="font-size:20px">${esc(q.n)}</h2></div>
   <div class="card2">${tbl(q.h.map(esc),q.r.map(r=>r.map(esc)))}${q.note?`<p class="mut small">${esc(q.note)}</p>`:''}</div>`);
  $('#b').onclick=()=>gTables();
}
function gModTable(m){
  const L=GMT.filter(t=>!m||t.m===m),mod=GMM.find(x=>x.id===m);
  gScreen(`<button class="back" id="b">← ${m?'Revisão Gramatical':'Quadros'}</button><div class="top"><h2 style="font-size:20px">${m?esc(mod.n):'Quadro final da revisão'}</h2></div>
   ${L.map(t=>`<div class="card2" style="margin-top:10px"><b>${esc(t.n)}</b><p style="margin:6px 0">${esc(t.rule)}</p>${tbl(t.cmp.h.map(esc),t.cmp.r.map(r=>r.map(esc)))}${t.tm?`<p class="mut small"><b>Tempo:</b> ${esc(t.tm)}</p>`:''}</div>`).join('')}
   ${m?'':'<button class="btn sec2" id="gtb" style="margin-top:12px">Ver as tabelas de consulta</button>'}`);
  $('#b').onclick=()=>m?gramHome():gTables();
  if($('#gtb'))$('#gtb').onclick=()=>gTables();
}

/* ---------- integração ---------- */
const _gcurso=curso;
curso=function(){_gcurso();
  const top=app.querySelector('.top');if(!top)return;
  const due=gDue().length,done=GMT.filter(t=>gLvl(t.id)>=2).length;
  top.insertAdjacentHTML('afterend',`<button class="card2 msn" id="ggr" style="margin-bottom:10px"><div class="msnh"><span class="lab" style="margin:0">Revisão Gramatical</span><span class="chip">🧱 ${done}/${GMT.length}${due?' · 🔁 '+due:''}</span></div><div class="msnt" style="font-size:15px">Do zero à construção de frases: regras, auxiliares e tempos verbais</div></button>`);
  $('#ggr').onclick=gramHome;
};
const _grd=ruleDrill;
ruleDrill=function(rule){
  if(/^gm-/.test(rule)&&gTop(rule.slice(3))){gPractice(rule.slice(3));return}
  return _grd(rule);
};
