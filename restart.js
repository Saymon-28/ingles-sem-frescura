/* ============================================================
   RECOMEÇAR OS ESTUDOS (v69)
   Zera o progresso do curso e dos treinos, mas MANTÉM o nivelamento:
   o Dia 1 concluído, as respostas do diagnóstico e o plano de aulas.
   (O botão "Apagar todo o progresso" continua apagando tudo.)
   ============================================================ */
function restartStudies(){
  const c=CS(),keepLesson=c.lessons&&c.lessons[1];
  const keepDone={};Object.keys(c.done||{}).forEach(k=>{if(/^L1\./.test(k))keepDone[k]=c.done[k]});
  const keepBlocks={};Object.keys(c.blocks||{}).forEach(k=>{if(/^1\./.test(k))keepBlocks[k]=c.blocks[k]});
  const credit={};
  Object.keys(keepBlocks).forEach(k=>{const b=(LESSONS[1].blocks||[]).find(x=>x.k===k.slice(2));const d=keepBlocks[k];if(b)credit[d]=(credit[d]||0)+(b.min||0)});
  const dates=new Set(Object.values(keepBlocks));const time={};Object.keys(c.time||{}).forEach(d=>{if(dates.has(d))time[d]=c.time[d]});
  const cur={start:c.start,done:keepDone,lessons:{},items:{},skills:{},rules:{},errs:{},diagSk:c.diagSk||{},time,blocks:keepBlocks,credit,
    tests:(c.tests||[]).filter(t=>t.n===1),plan:c.plan};
  if(keepLesson)cur.lessons[1]=keepLesson;
  if(!c.plan)delete cur.plan;
  // refaz o calendário: hoje é o Dia 2 (o Dia 1 foi o nivelamento, já concluído)
  if(keepLesson&&keepLesson.done){const x=new Date();x.setHours(0,0,0,0);do{x.setDate(x.getDate()-1)}while(x.getDay()===0);cur.start=fmtD(x)}
  // mantém só configurações e perfil
  const keep={};['name','onboarded','level','mood','adult','pt','voice','voiceName','sugg','theme','api','rem','slRate','slSub','slPause','slMulti','v','bkDate'].forEach(k=>{if(S[k]!==undefined)keep[k]=S[k]});
  if(S.up&&S.up.url)keep.up={url:S.up.url,days:{},run:null};
  if(S.gram&&S.gram.place)keep.gram={t:{},place:S.gram.place};   // mantém só o nivelamento gramatical
  const fresh=JSON.parse(JSON.stringify(Object.assign({},keep)));
  localStorage.removeItem(KEY);idbSet(null);load();
  Object.keys(fresh).forEach(k=>{S[k]=fresh[k]});
  S.cur=cur;S.restartedAt=today();save();
  try{applyPlan()}catch(e){}
  try{applyTheme()}catch(e){}
}
function restartModal(){
  const c=CS(),has1=!!(c.lessons&&c.lessons[1]&&c.lessons[1].done),n=Object.keys(c.lessons||{}).filter(k=>k!=='1'&&(c.lessons[k].done||c.lessons[k].attempts)).length;
  const md=modal(`<h2>Recomeçar os estudos</h2>
    <p>Tudo o que você estudou volta ao zero: aulas, testes, erros, revisão espaçada, XP, sequência de dias, conquistas e histórico.</p>
    <div class="card2" style="margin:10px 0"><b>Fica guardado</b><div class="mut small" style="margin-top:6px">${has1?'✅ O <b>nivelamento</b> (Dia 1 concluído e as respostas do diagnóstico)<br>':'⚠️ O nivelamento ainda não foi concluído: não há o que guardar<br>'}${c.plan?'✅ O plano de <b>aulas futuras</b> montado a partir dele<br>':''}✅ Seu nome, servidor de IA, voz, tema e lembrete<br>✅ O módulo infantil (não é alterado)</div></div>
    <p class="mut small">${n?`Você tem progresso em ${n} aula(s) depois do Dia 1. `:''}${has1?'Depois de recomeçar, o curso segue do <b>Dia 2</b>.':'O curso recomeça do Dia 1.'} Isso não pode ser desfeito. Faça um backup antes, se quiser.</p>
    <div class="row"><button class="btn sec2" id="rsn">Cancelar</button><button class="btn bad" id="rsy">Recomeçar</button></div>`);
  md.querySelector('#rsn').onclick=()=>md.remove();
  md.querySelector('#rsy').onclick=()=>{md.remove();restartStudies();toast('Estudos zerados. Nivelamento mantido.');go('hoje')};
}
const _perfilR=perfil;
perfil=function(){_perfilR.apply(this,arguments);
  const r=document.getElementById('reset');if(!r||document.getElementById('rstd'))return;
  r.insertAdjacentHTML('beforebegin',`<div class="sec">Recomeçar</div><div class="set"><div class="pfr"><span>Recomeçar os estudos<small>Zera aulas, testes e histórico. Mantém o nivelamento.</small></span><button class="btn sm" id="rstd">Recomeçar</button></div></div>`);
  document.getElementById('rstd').onclick=restartModal;
};
