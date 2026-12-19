/* ============================================================
   EXTRAS 5 (v35): montar aulas futuras a partir do nivelamento (Dia 1)
   ============================================================ */
const CYC=[
 {k:1,t:'Presente simples e perguntas',days:[2,3,4,5,6]},
 {k:2,t:'Preposições, can e Present Continuous',days:[8,9,10,11,12,13]},
 {k:3,t:'Passado',days:[15,16,17,18,19,20]},
 {k:4,t:'Futuro, e-mail e experiências',days:[22,23,24,25,26,27]},
 {k:5,t:'Modais e comparações',days:[29,30,31,32,33,34]},
 {k:6,t:'Present Perfect e Past Continuous',days:[36,37,38,39,40,41]},
 {k:7,t:'Condicionais e negociação',days:[43,44,45,46,47,48]},
 {k:8,t:'Inglês profissional e viagem',days:[50,51,52,53,54,55]}
];
const REPLACEABLE=[1,2,3,4,5];             // ciclos A1/A2 podem ser trocados por reforço avançado
const PLAN_T0=PLAN_T.slice(), ORIGSLOT={};
function planProbes(){
  const c=CS(),L=LESSONS[1],out={};
  L.blocks.filter(b=>b.k==='diag').forEach(b=>b.ex.forEach(e=>{if(e.cyc){const o=out[e.cyc]||(out[e.cyc]=[0,0]);const v=c.done[e.id];if(v!==undefined){o[0]++;o[1]+=v}}}));
  return out;
}
function planAnalyze(){
  const c=CS(),pr=planProbes(),cyc={};
  CYC.forEach(y=>{const o=pr[y.k];cyc[y.k]=o&&o[0]>=3?Math.round(o[1]/o[0]*100):null});
  const sk={};Object.keys(SKN).forEach(k=>{sk[k]=skillPct(k,c.diagSk)});
  const weak=['listen','speak','writing','read'].filter(k=>sk[k]!=null&&sk[k]<50);
  const started=n=>{const st=c.lessons[n];return (st&&(st.done||st.attempts))||hasProgress(n)};
  const rep=[];
  CYC.filter(y=>REPLACEABLE.includes(y.k)&&cyc[y.k]!=null&&cyc[y.k]>=80).forEach(y=>{
    y.days.slice(-2).forEach(n=>{if(!started(n))rep.push(n)})});
  return {cyc,sk,weak,rep};
}
/* ----- aula de reforço avançado (antecipa conteúdo de nível mais alto) ----- */
function mkReforco(n,seed){
  const src=[36,37,38,39,40,41,43,44,45,46,47,48,50,51,52,53,54,55].map(d=>ORIGSLOT[d]||LESSONS[d]).filter(Boolean);
  const pool=(kinds,types)=>src.flatMap(L=>L.blocks.filter(b=>kinds.includes(b.k)).flatMap(b=>(b.ex||[]).filter(e=>!e.diag&&(!types||types.includes(e.t)))));
  const take=(arr,k,s,blk)=>seedShuffle(arr,n*131+s+seed).slice(0,k).map((e,i)=>Object.assign({},e,{id:'L'+n+'.'+blk+'.'+i,ln:n,blk,inTest:false}));
  const grams=take(pool(['gram'],['mc','fill']),9,1,'gram');
  const rules=[...new Set(grams.map(e=>e.r).filter(r=>r&&RCD[r]))];
  const seenV=new Set(),vsrc=seedShuffle(src.flatMap(L=>(L.vocab||[])),n*7+seed).filter(v=>{const k=String(v[0]).toLowerCase(),p=String(v[1]).split(/[;,]/)[0].trim().toLowerCase();if(seenV.has(k)||seenV.has('p:'+p))return false;seenV.add(k);seenV.add('p:'+p);return true}).slice(0,12);
  const vex=[CE.match(vsrc.slice(0,6).map(v=>[v[0],String(v[1]).split(/[;,]/)[0]]))];
  vsrc.slice(6,12).forEach(v=>vex.push(CE.vocr(String(v[1]).split(/[;,]/)[0],v[0])));
  const T=(h,t)=>`<h2>${h}</h2><p>${t}</p>`;
  const why=`<h2>Reforço avançado</h2><p><b>Por que esta aula?</b> O seu nivelamento mostrou que você já domina este ciclo. Em vez de repetir o que você sabe, hoje você <b>antecipa conteúdo de nível mais alto</b> (Present Perfect, condicionais, reuniões e negociação).</p>${rules.length?tbl(['Tema','Lembrete'],rules.map(r=>[esc(RCD[r].n),esc(RCD[r].rule)])):''}`;
  const L={n,lv:'B1',rules,vocab:vsrc,reforco:true,blocks:[
   {k:'gram',title:'Gramática: reforço avançado',min:15,teach:why,ex:grams},
   {k:'vocab',title:'Vocabulário: negócios e viagem',min:15,teach:'vocab',ex:vex},
   {k:'frases',title:'Formação de frases',min:10,teach:T('Formação de frases','Monte as frases e traduza. Frases de nível mais alto.'),ex:take(pool(['frases'],['order','tr']),8,3,'frases')},
   {k:'listen',title:'Listening',min:10,teach:T('Listening','Ouça e escreva o que entendeu. Pode ouvir de novo e ouvir devagar (🐢).'),ex:take(pool(['listen']),7,4,'listen')},
   {k:'speak',title:'Speaking',min:10,teach:T('Speaking','Repita em voz alta, com ritmo natural.'),ex:take(pool(['speak']),4,5,'speak')},
   {k:'write',title:'Writing',min:10,teach:T('Writing','Escreva sem consultar. Eu corrijo e explico.'),ex:take(pool(['write']),2,6,'write')},
   {k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
   {k:'review',title:'Revisão e memorização',min:10}
  ]};
  return L;
}
/* ----- aplica (ou desfaz) o plano na memória; chamado a cada carregamento ----- */
function applyPlan(){
  if(typeof LESSONS==='undefined'||!S)return;
  // 1) volta ao curso padrão
  Object.entries(ORIGSLOT).forEach(([n,L])=>{LESSONS[n]=L});
  for(let i=0;i<PLAN_T.length;i++)PLAN_T[i]=PLAN_T0[i];
  const p=S.cur&&S.cur.plan;
  const rep=(p&&p.rep)||[];
  const touched=new Set(Object.keys(ORIGSLOT).map(Number));
  rep.forEach(n=>{if(!ORIGSLOT[n])ORIGSLOT[n]=LESSONS[n];touched.add(n)});
  // 2) substitui as aulas escolhidas
  rep.forEach((n,i)=>{LESSONS[n]=mkReforco(n,(p.seed||0)+i);PLAN_T[n-1]='Reforço avançado'});
  // 3) reforço extra nas habilidades fracas
  if(p&&p.weak&&p.weak.length){
    const map={listen:'listen',speak:'speak',writing:'write',read:'read'};
    Object.values(LESSONS).forEach(L=>{
      if(L.n<2||L.review||L.n>=57||L.extraDone===(p.d+p.weak.join()))return;
      const c=CS(),st=c.lessons[L.n];if(st&&(st.done||st.attempts))return;
      p.weak.forEach(sk=>{
        const b=L.blocks.find(x=>x.k===map[sk]);if(!b||!b.ex)return;
        const base=b.ex.filter(e=>!e.extra);const pool=Object.values(LESSONS).filter(x=>x.n!==L.n&&!x.review&&x.lv===L.lv).flatMap(x=>x.blocks.filter(y=>y.k===b.k).flatMap(y=>(y.ex||[]).filter(e=>!e.diag&&!e.extra)));
        b.ex=base.concat(seedShuffle(pool,L.n*17).slice(0,2).map(e=>Object.assign({},e,{extra:true})));
      });
      L.extraDone=p.d+p.weak.join();
    });
  }
  // 4) revisões e ids
  for(let d=7;d<=56;d+=7){delete LESSONS[d]}
  initLessons();
}
const _load5=load;
load=function(raw){_load5(raw);try{applyPlan()}catch(e){console.error('plano',e)}};

/* ----- tela do Perfil: botão e resumo ----- */
function planDone(){const L=CS().lessons[1];return !!(L&&L.done)}
function planModal(){
  const A=planAnalyze(),c=CS(),has=!!(c.plan);
  const lvl=p=>p==null?'—':p>=80?'dominado':p>=50?'parcial':'a reforçar';
  const md=modal(`<h2>Montar aulas futuras</h2>
   <p class="mut small" style="margin:0 0 8px">Resultado do seu nivelamento (3 questões por tema):</p>
   <div class="tbl"><table><thead><tr><th>Ciclo</th><th>Acerto</th><th>Situação</th></tr></thead><tbody>${CYC.map(y=>`<tr><td>${y.k}. ${esc(y.t)}</td><td>${A.cyc[y.k]==null?'—':A.cyc[y.k]+'%'}</td><td>${lvl(A.cyc[y.k])}</td></tr>`).join('')}</tbody></table></div>
   <p style="margin:10px 0 4px"><b>O que muda no curso:</b></p>
   <ul style="margin:0 0 8px;padding-left:18px;font-size:14px">
    <li>${A.rep.length?`<b>${A.rep.length} aulas</b> dos ciclos que você já domina viram <b>Reforço avançado</b> (dias ${A.rep.join(', ')}), com conteúdo de nível mais alto.`:'Nenhum ciclo está dominado o bastante para trocar aulas. O curso segue como está.'}</li>
    <li>${A.weak.length?`Habilidades abaixo de 50%: <b>${A.weak.map(k=>SKN[k]).join(', ')}</b>. As próximas aulas ganham 2 exercícios extras nelas.`:'Nenhuma habilidade ficou abaixo de 50%.'}</li>
    <li>Cada aula continua com 90 minutos, e as revisões dos dias 7, 14, 21… são refeitas com o novo conteúdo. Aulas já iniciadas não mudam.</li></ul>
   <div class="row"><button class="btn sec2" id="plc">Fechar</button>${has?'<button class="btn sec2" id="plu">Voltar ao padrão</button>':''}<button class="btn" id="ply">${has?'Montar de novo':'Montar'}</button></div>`);
  const inner=md.firstElementChild;if(inner){inner.style.maxHeight='86vh';inner.style.overflowY='auto';inner.style.webkitOverflowScrolling='touch'}
  md.querySelector('#plc').onclick=()=>md.remove();
  const u=md.querySelector('#plu');if(u)u.onclick=()=>{delete CS().plan;if(S.cur)delete S.cur.plan;save();applyPlan();md.remove();toast('Curso padrão restaurado');perfil()};
  md.querySelector('#ply').onclick=()=>{
    S.cur.plan={d:today(),rep:A.rep,weak:A.weak,seed:Math.floor(Math.random()*1000),cyc:A.cyc};save();applyPlan();md.remove();
    toast(A.rep.length||A.weak.length?'Aulas montadas conforme o seu nivelamento':'Nada a ajustar: o curso padrão serve para você');perfil()};
}
const _perfil5=perfil;
perfil=function(){_perfil5();
  const secs=[...document.querySelectorAll('.sec')],t=secs.find(x=>/^\s*Estudo\s*$/i.test(x.textContent));
  const html=`<div class="sec">Aulas futuras</div><div class="set">${pfRow('Montar aulas futuras',planDone()?(S.cur&&S.cur.plan?'Plano personalizado ativo':'Ajusta o curso ao seu nivelamento'):'Disponível depois da aula 1 (nivelamento)',`<button class="btn sm ${planDone()?'':'sec2'}" id="plb" ${planDone()?'':'disabled'}>${planDone()?(S.cur&&S.cur.plan?'Ver':'Montar'):'Bloqueado'}</button>`)}</div>`;
  if(t)t.insertAdjacentHTML('beforebegin',html);else{const f=document.querySelector('.set');if(f)f.insertAdjacentHTML('beforebegin',html)}
  const b=$('#plb');if(b)b.onclick=planModal;
};

/* ----- atualização automática: se o servidor tem versão mais nova, recarrega (fora das aulas) ----- */
async function checkNewVersion(){
  try{
    if(!navigator.onLine||location.protocol==='file:')return;
    const r=await fetch('./index.html?c='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const m=(await r.text()).match(/APP_VER='(v\d+)'/);
    if(!m||m[1]===APP_VER)return;
    if(['lesson','rc','chat','dlg','pron'].includes(view)){return}                 // não interrompe uma questão
    const lt=+sessionStorage.getItem('isf_upd_t')||0;if(Date.now()-lt<120000)return;   // no máximo 1 tentativa a cada 2 min
    sessionStorage.setItem('isf_upd_t',String(Date.now()));toast('Nova versão '+m[1]+'. Atualizando…');setTimeout(forceUpdate,900);
  }catch(e){}
}
setTimeout(checkNewVersion,2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(checkNewVersion,800)});
setInterval(checkNewVersion,5*60000);
