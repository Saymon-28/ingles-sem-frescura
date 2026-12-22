/* ============================================================
   EXTRAS 2 (v28): modo voo (offline) · backup · revisão em áudio ·
   simulador de trabalho · conquistas do curso
   ============================================================ */

/* ---------- OFFLINE / MODO VOO ---------- */
const FILES=['./','./index.html','./curso.js','./curso2.js','./curso3.js','./curso4.js','./curso5.js','./extras.js','./extras2.js','./extras3.js','./extras4.js','./extras5.js','./stories.js','./stories2.js','./stories3.js','./stories4.js','./stories5.js','./extras9.js','./extras6.js','./extras7.js','./extras8.js','./kids-data.js','./kids.js','./kids-parent.js','./kids-gram-data.js','./kids-gram.js','./kids-only.js','./kids-data2.js','./kids2.js','./kids-sync.js','./audio-index.js','./audio-pack.js','./gram-data1.js','./gram-data2.js','./gram-data3.js','./gram-data4.js','./gram.js','./restart.js','./ui-fix.js','./kids.html','./manifest.json','./icon-192.png'];
async function vooCheck(){
  const out={cached:0,miss:[],sw:!!(navigator.serviceWorker&&navigator.serviceWorker.controller),online:navigator.onLine};
  if(!('caches' in window)){out.miss=FILES.slice();return out}
  for(const f of FILES){try{const r=await caches.match(f);if(r)out.cached++;else out.miss.push(f)}catch(e){out.miss.push(f)}}
  return out;
}
async function vooPrepare(){
  if(!('caches' in window))throw new Error('sem cache');
  const keys=await caches.keys(),k=keys.find(x=>/^isf-/.test(x));
  const c=await caches.open(k||'isf-offline');
  for(const f of FILES){const r=await fetch(f,{cache:'no-store'});if(r.ok)await c.put(f,r.clone())}
}
function vooScreen(){
  shell(`<button class="back" id="b">← Perfil</button><div class="top"><h2>✈️ Modo voo</h2></div>
  <div class="card2"><div id="vstat" class="mut">Verificando…</div><div class="row" style="margin-top:12px"><button class="btn sm" id="vprep">Preparar agora</button><button class="btn sec2 sm" id="vchk">Verificar de novo</button></div>
  <p class="mut small" style="margin:10px 0 0">Faça isto <b>com internet</b>, antes de embarcar. Depois use o app normalmente: ele abre mesmo em modo avião.</p></div>
  <div class="sec">O que funciona sem internet</div>
  <div class="card2" style="padding:6px 14px">
   <div class="ins"><span class="ic">✅</span><div><b>Aulas do curso (as 60)</b><small>Exercícios, testes, correção em 6 passos, revisão espaçada e painel de erros.</small></div></div>
   <div class="ins"><span class="ic">✅</span><div><b>Trilhas e treino de erros</b><small>Tudo roda no aparelho.</small></div></div>
   <div class="ins"><span class="ic">✅</span><div><b>Voz da professora</b><small>As falas das aulas e dos diálogos são áudios gravados, que tocam até no modo silencioso. Toque em Preparar agora para guardá-los. Textos novos (criados pela IA) usam a voz do aparelho.</small></div></div>
   <div class="ins"><span class="ic">✅</span><div><b>Revisão em áudio</b><small>Ótima para ouvir no voo.</small></div></div>
   <div class="ins"><span class="ic">⚠️</span><div><b>Falar com o microfone</b><small>No iPhone o reconhecimento de voz precisa de internet. Offline, use o campo de texto (ou o ditado do teclado, se estiver baixado).</small></div></div>
   <div class="ins"><span class="ic">❌</span><div><b>IA (correção avançada, simulador, explicações)</b><small>Precisa de internet. Offline o app usa a correção local.</small></div></div>
  </div>`,'perfil');
  $('#b').onclick=perfil;
  const run=async()=>{
    const r=await vooCheck();
    let ac=0;try{ac=window.packCached?await packCached():0}catch(x){}
    const at=typeof AUDIO_PACK!=='undefined'?AUDIO_PACK.size:0;
    if(!r.miss.length&&at&&ac<at*0.98){$('#vstat').innerHTML=`<b style="color:var(--bad)">⚠️ Faltam as vozes gravadas</b><br>${ac} de ${at} guardadas. Toque em <b>Preparar agora</b> com internet para o modo silencioso e o voo.`;return}
    $('#vstat').innerHTML=r.miss.length?`<b style="color:var(--bad)">⚠️ Ainda não está pronto</b><br>Faltam ${r.miss.length} arquivo(s) guardados. Toque em <b>Preparar agora</b> com internet.`:`<b style="color:var(--ok)">✅ Pronto para o voo</b><br>${r.cached} arquivos guardados no aparelho.${r.online?'':' (você está offline agora)'}`;
  };
  $('#vchk').onclick=run;
  $('#vprep').onclick=async()=>{
    if(!navigator.onLine)return toast('Sem internet agora. Conecte-se para preparar.');
    $('#vstat').textContent='Baixando…';
    try{await vooPrepare();
      if(window.packPrefetch){const r=await packPrefetch((d,t)=>{$('#vstat').textContent='Baixando as vozes gravadas… '+d+' de '+t});if(r.fail)toast('Algumas vozes não baixaram ('+r.fail+'). Toque de novo para completar.');else toast('Arquivos e vozes guardados')}
      else toast('Arquivos guardados')}catch(e){toast('Não consegui guardar tudo. Tente de novo.')}
    run();
  };
  run();
}
function netBadge(){
  const h=document.querySelector('.hstat');if(!h)return;
  let b=document.getElementById('netb');
  if(!navigator.onLine){if(!b)h.insertAdjacentHTML('afterbegin','<span id="netb" title="Sem internet">✈️ offline</span>')}
  else if(b)b.remove();
}
addEventListener('online',()=>{netBadge();toast('Internet de volta')});
addEventListener('offline',()=>{netBadge();toast('Sem internet: aulas e treinos continuam funcionando')});
const _shell=shell;
shell=function(inner,tab){_shell(inner,tab);netBadge()};

/* ---------- BACKUP ---------- */
function bkDays(){const d=S.bkDate;if(!d)return 999;return Math.round((new Date(today()+'T12:00:00')-new Date(d+'T12:00:00'))/864e5)}
function bkExport(){
  S.bkDate=today();save();
  const raw=JSON.stringify(S),name='ingles-saymon-backup-'+today()+'.json';
  const blob=new Blob([raw],{type:'application/json'});
  try{
    const f=new File([blob],name,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Backup Inglês Saymon'}).catch(()=>{});return}
  }catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
function bkImport(){
  const inp=document.createElement('input');inp.type='file';inp.accept='application/json,.json';
  inp.onchange=()=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();
    rd.onload=()=>{try{const raw=String(rd.result);const o=JSON.parse(raw);if(!o||typeof o!=='object'||o.xp===undefined)throw 0;
      if(!confirm('Substituir o progresso atual pelo do backup?'))return;
      localStorage.setItem(KEY,raw);idbSet(raw);load(raw);applyTheme();toast('Progresso restaurado');go('hoje')}catch(e){toast('Arquivo de backup inválido')}};
    rd.readAsText(f)};
  inp.click();
}

/* ---------- REVISÃO EM ÁUDIO ---------- */
let AUD=null;
function audPlaylist(){
  const c=CS(),out=[];
  let rules=Object.entries(c.errs).filter(([k])=>RCD[k]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);
  if(rules.length<3){const done=Object.keys(c.lessons).filter(n=>c.lessons[n].done).map(Number).sort((a,b)=>b-a);
    for(const n of done){(LESSONS[n]&&LESSONS[n].rules||[]).forEach(k=>{if(RCD[k]&&!rules.includes(k)&&rules.length<4)rules.push(k)});if(rules.length>=4)break}}
  rules.forEach(k=>{const r=RCD[k];out.push({l:'pt',t:r.n+'. '+r.rule.replace(/[·|]/g,',')});(r.ex||[]).slice(0,3).forEach(e=>{out.push({l:'en',t:e,r:.85});out.push({l:'en',t:e,r:.7})})});
  const ww=weakWords(6);if(ww.length){out.push({l:'pt',t:'Agora, palavras para fixar.'});ww.forEach(w=>{out.push({l:'en',t:w,r:.8});out.push({l:'en',t:w,r:.7})})}
  return out;
}
function audStop(){if(AUD)AUD.tok++;AUD=null;if('speechSynthesis' in window)speechSynthesis.cancel()}
function audioScreen(){
  audStop();
  const list=audPlaylist();
  shell(`<button class="back" id="b">← Perfil</button><div class="top"><h2>🎧 Revisão em áudio</h2></div>
  <div class="card2"><p class="mut small" style="margin:0 0 10px">Eu explico em português e repito as frases em inglês, devagar. Feita com os seus erros e as aulas mais recentes. Funciona sem internet.</p>
  <div class="mut small" id="astat">${list.length?list.length+' trechos':'Ainda não há conteúdo: faça algumas aulas primeiro.'}</div>
  <div class="row" style="margin-top:10px"><button class="btn" id="aplay" ${list.length?'':'disabled'}>▶️ Ouvir</button><button class="btn sec2" id="astop">⏹ Parar</button></div>
  <div id="anow" class="note small" style="margin-top:10px;display:none"></div></div>
  ${list.length?`<div class="sec">Roteiro</div><div class="card2" style="padding:6px 14px">${list.filter(x=>x.r!==.7).map(x=>`<div class="ins"><span class="ic">${x.l==='pt'?'🇧🇷':'🇺🇸'}</span><div><small style="font-size:14px">${esc(x.t)}</small></div></div>`).join('')}</div>`:''}`,'perfil');
  $('#b').onclick=()=>{audStop();perfil()};
  $('#astop').onclick=()=>{audStop();$('#anow').style.display='none'};
  $('#aplay').onclick=()=>{
    if(!S.voice)return toast('A voz está muda. Ligue em Perfil → Voz da professora.');
    audStop();AUD={tok:1,i:0};const my=AUD,tok=my.tok;gesture=true;
    const step=()=>{
      if(!AUD||AUD!==my||my.tok!==tok)return;
      if(my.i>=list.length){AUD=null;const n=$('#anow');if(n){n.style.display='block';n.textContent='✅ Fim da revisão'}return}
      const it=list[my.i++],n=$('#anow');if(n){n.style.display='block';n.textContent=(it.l==='pt'?'🇧🇷 ':'🇺🇸 ')+it.t}
      const tk=my.tok;
      say(it.t,it.l==='pt'?'pt-BR':'en-US',it.r,{onend:()=>{if(AUD===my&&my.tok===tk)setTimeout(step,it.l==='pt'?500:700)}});
    };
    step();
  };
}

/* ---------- SIMULADOR DE TRABALHO ---------- */
const SIMS=[
 ['🖥️','Demo para um cliente','You are the logistics director of a trucking company evaluating a fleet telemetry system. The student is the sales engineer giving the demo. Ask about features, cost and installation.'],
 ['💬','Negociar contrato e prazo','You are a procurement manager negotiating a fleet-management contract. The student is the supplier. Push for a lower price and faster delivery; accept good arguments.'],
 ['👥','Reunião semanal internacional','You lead a weekly status meeting with an international team. The student reports progress, a delay and the next steps. Ask clarifying questions.'],
 ['📦','Cliente reclamando da entrega','You are an angry customer whose delivery arrived late. The student is customer service. Stay realistic, calm down if they apologize and offer a solution.'],
 ['🧑‍💼','Entrevista de gerente de operações','You are an interviewer hiring an operations manager. The student is the candidate. Ask about experience, results and teamwork, one question at a time.']
];
function simulador(){
  shell(`<button class="back" id="b">← Conversa</button><div class="top"><h2>Simulador de trabalho</h2><span class="chip">${S.api.url?'IA ligada':'precisa de IA'}</span></div>
  <p class="mut small" style="margin:0 4px 10px">A IA faz o papel da outra pessoa (cliente, chefe, entrevistador) e corrige você a cada resposta. Fale ou digite em inglês.</p>
  <div class="list">${SIMS.map((s,i)=>`<button class="unit" data-i="${i}"><div class="em">${s[0]}</div><div style="flex:1"><h3>${esc(s[1])}</h3><small>Roleplay com correção</small></div></button>`).join('')}</div>
  ${S.api.url?'':'<p class="mut small" style="margin:10px 4px">Ligue a IA em Perfil → Inteligência artificial para usar o simulador.</p>'}`,'conv');
  $('#b').onclick=conversa;
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
    if(!S.api.url){toast('Ligue a IA no Perfil primeiro.');return go('perfil')}
    if(!navigator.onLine)return toast('Sem internet: o simulador precisa da IA.');
    chat('',SIMS[+b.dataset.i][2]);
  });
}
const _conversa2=conversa;
conversa=function(){_conversa2();
  const m=app.querySelector('.mods');if(!m)return;
  m.insertAdjacentHTML('beforeend',mod('c-sim','scen','Simulador de trabalho','Cliente, reunião, entrevista'));
  $('#c-sim').onclick=simulador;
};

/* ---------- PERFIL: voo, áudio e backup ---------- */
function vbBlock(){
  const d=bkDays();
  return `<div class="sec">Voo e segurança dos dados</div><div class="set" id="vbset">
   ${pfRow('✈️ Modo voo','Estudar sem internet','<button class="btn sm sec2" id="vvoo">Abrir</button>')}
   ${pfRow('🎧 Revisão em áudio','Ouvir erros e frases','<button class="btn sm sec2" id="vaud">Abrir</button>')}
   ${pfRow('💾 Backup do progresso',d>=999?'Nunca feito':'Último: há '+d+(d===1?' dia':' dias'),'<button class="btn sm sec2" id="vbk">Salvar</button>')}
   ${pfRow('Restaurar de arquivo','Usa um backup salvo','<button class="btn sm sec2" id="vrs">Escolher</button>')}
  </div>`;
}
const _perfil2=perfil;
perfil=function(){_perfil2();
  const secs=[...document.querySelectorAll('.sec')],t=secs.find(x=>/Meus dados/.test(x.textContent));
  if(!t)return;
  t.insertAdjacentHTML('beforebegin',vbBlock());
  $('#vvoo').onclick=vooScreen;$('#vaud').onclick=audioScreen;
  $('#vbk').onclick=()=>{bkExport();setTimeout(perfil,600)};$('#vrs').onclick=bkImport;
};
/* (v43) cartão de lembrete de backup removido da Início; o backup continua em Perfil */

/* ---------- CONQUISTAS DO CURSO ---------- */
const cd=()=>Object.values(CS().lessons).filter(x=>x.done).length;
ACH.push(
 {id:'c1',ic:'🎓',t:'Primeira aula',d:'Concluiu o Dia 1 do curso.',ok:()=>cd()>=1},
 {id:'c7',ic:'🔁',t:'Primeira semana',d:'Concluiu 7 dias do curso.',ok:()=>cd()>=7},
 {id:'c30',ic:'🏔️',t:'Metade do caminho',d:'Concluiu 30 dias do curso.',ok:()=>cd()>=30},
 {id:'c60',ic:'🏆',t:'Curso completo',d:'Concluiu os 60 dias.',ok:()=>cd()>=60},
 {id:'t100',ic:'💯',t:'Teste perfeito',d:'100% em um teste do curso.',ok:()=>CS().tests.some(t=>t.pct>=100)},
 {id:'trk1',ic:'🧭',t:'Trilha iniciada',d:'80% ou mais em uma etapa de trilha.',ok:()=>Object.values(CS().tracks||{}).some(v=>v>=80)},
 {id:'trkall',ic:'🌍',t:'Trilha completa',d:'Concluiu todas as etapas de uma trilha.',ok:()=>TRACKS.some(tr=>tr.stages.every(s=>((CS().tracks||{})[s.id]||0)>=80))},
 {id:'bk',ic:'💾',t:'Dados protegidos',d:'Salvou um backup do progresso.',ok:()=>!!S.bkDate}
);
