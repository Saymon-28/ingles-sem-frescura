/* ============================================================
   MÓDULO INFANTIL v2 — método de ensino, exercícios novos, jogos,
   histórias, navegação por abas e tema (mesma identidade do app adulto).
   Só mexe no módulo infantil.
   ============================================================ */
window.KX=window.KX||{};
const kEx=w=>(w&&KEX[w.id])||null;
const kHL=s=>esc(s).replace(/\*([^*]+)\*/g,'<mark class="kmk">$1</mark>');
const kPlain=s=>String(s).replace(/\*/g,'');
function kBlankFromEx(w){
  const e=kEx(w);if(!e)return null;
  const m=e.s.match(/\*([^*]+)\*/);if(!m)return null;
  return {pre:e.s.slice(0,m.index),ans:m[1],post:e.s.slice(m.index+m[0].length),full:kPlain(e.s),pt:e.pt};
}
const kHasSR=()=>!!(typeof SR!=='undefined'&&SR);
/* alterna os tipos de atividade (evita duas iguais seguidas) */
function kSpread(A){
  const out=[],rest=A.slice();
  while(rest.length){let k=rest.findIndex(x=>!out.length||x.k!==out[out.length-1].k);if(k<0)k=0;out.push(rest.splice(k,1)[0])}
  return out;
}
/* efeito leve de acerto */
function kBurst(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const host=document.querySelector('.kd');if(!host)return;
  const box=document.createElement('div');box.className='kburst';
  box.innerHTML=Array.from({length:9},(_,i)=>`<i style="--x:${(i-4)*26}px;--d:${(i%3)*60}ms">${['⭐','✨','🌟'][i%3]}</i>`).join('');
  host.appendChild(box);setTimeout(()=>box.remove(),1100);
}
const _kAnswer=kAnswer;
kAnswer=function(ok,info){_kAnswer(ok,info);if(ok)kBurst()};
/* reconhecimento de voz com o texto-alvo; cb(sc, ouvido) */
function kListenFor(targets,cb,onfail){
  const okL=listen(alts=>{const r=evalAns(alts,targets);cb(r?r.score:0,alts[0]||'')},ok=>{if(!ok&&onfail)onfail()});
  if(!okL&&onfail)onfail();
  return okL;
}

/* ---------- cartão de palavra: palavra + tradução + frase + áudio + repetir ---------- */
KX.cards=function(a,root){
  let i=0;
  const draw=()=>{
    const w=a.words[i],ex=kEx(w),last=i===a.words.length-1;
    root.innerHTML=`<div class="kq">${esc(a.t||'Conheça as palavras')}</div>
    <div class="kcard kword"><div class="kill">${w.em}</div>
      <div class="ken">${esc(w.en)}</div><div class="kpt">${esc(w.pt)}</div>
      <div class="krow2"><button class="kbtn b sm" id="w1">🔊 Ouvir</button><button class="kbtn w sm" id="w2">🐢 Devagar</button></div>
      ${ex?`<div class="kex"><div class="kexl">Exemplo</div><div class="kexs">${kHL(ex.s)}</div><div class="kmut">${esc(ex.pt)}</div><button class="kbtn w sm" id="w3" style="margin-top:8px">🔊 Ouvir a frase</button></div>`:''}
      ${kHasSR()?`<div class="krep"><button class="kbtn p sm" id="rep">🎤 Agora repita você</button><div id="repr" class="kmut" style="margin-top:6px;min-height:20px"></div></div>`:''}
    </div>
    <div class="kdots">${a.words.map((_,k)=>`<i class="${k===i?'on':k<i?'d':''}"></i>`).join('')}</div>
    <button class="kbtn g" id="kn">${last?'Vamos praticar! ➜':'Próxima palavra ➜'}</button>`;
    $('#w1').onclick=()=>ksay(w.en,.75);$('#w2').onclick=()=>ksay(w.en,.45);
    const s3=$('#w3');if(s3)s3.onclick=()=>ksay(kPlain(ex.s),.7);
    const rp=$('#rep');if(rp)rp.onclick=()=>{
      rp.disabled=true;rp.textContent='🎧 Estou ouvindo…';
      kListenFor([w.en],(sc,heard)=>{rp.disabled=false;rp.textContent='🎤 Repetir';
        $('#repr').innerHTML=sc>=.7?`✅ Muito bem! Você disse “${esc(heard)}”.`:`Você disse “${esc(heard)}”. Ouça o modelo e tente de novo 🙂`;
        if(sc>=.7)kBurst()},()=>{rp.disabled=false;rp.textContent='🎤 Repetir'});
    };
    $('#kn').onclick=()=>{if(!last){i++;draw()}else{KR.i++;kStep()}};
    setTimeout(()=>ksay(w.en,.7),250);
  };
  draw();
};

/* ---------- ouvir e escolher o significado em português ---------- */
KX.lpic=function(a,root){
  root.innerHTML=`<div class="kq">Ouça e escolha o significado</div>
  <div style="text-align:center;margin:8px 0"><button class="ksp big" id="sp" aria-label="Ouvir">🔊</button><div class="kmut">Toque para ouvir de novo</div></div>
  <div class="kgrid">${a.opts.map((o,i)=>`<button class="kopt" data-i="${i}">${esc(o.pt)}</button>`).join('')}</div>`;
  $('#sp').onclick=()=>ksay(a.w.en,.7);setTimeout(()=>ksay(a.w.en,.7),300);
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=a.opts[+b.dataset.i].id===a.w.id;
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i].id===a.w.id)x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{wid:a.w.id,skill:'listen',right:a.w.en+' = '+a.w.pt,speak:a.w.en})});
};
/* ---------- ver a figura e escolher a palavra em inglês ---------- */
KX.wpic=function(a,root){
  root.innerHTML=`<div class="kq">Qual palavra combina com a figura?</div><div class="kbig">${a.w.em}</div><div class="kgrid">${a.opts.map((o,i)=>`<button class="kopt" data-i="${i}">${esc(o.en)}</button>`).join('')}</div>`;
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=a.opts[+b.dataset.i].id===a.w.id;
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i].id===a.w.id)x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{wid:a.w.id,skill:'read',right:a.w.en+' = '+a.w.pt,speak:a.w.en})});
};
/* ---------- ligar a palavra em inglês ao significado ---------- */
KX.match=function(a,root){
  const L=kShuf(a.words),R=kShuf(a.words);let selL=null,selR=null,miss=0,left=a.words.length;const bad=new Set();
  root.innerHTML=`<div class="kq">Ligue cada palavra ao seu significado</div><div class="kgrid"><div id="mL">${L.map((w,i)=>`<button class="kopt mt" data-l="${i}">${esc(w.en)}</button>`).join('')}</div><div id="mR">${R.map((w,i)=>`<button class="kopt mt" data-r="${i}">${esc(w.pt)}</button>`).join('')}</div></div>`;
  const tryM=()=>{if(selL===null||selR===null)return;
    const l=L[selL],r=R[selR],bl=root.querySelector(`[data-l="${selL}"]`),br=root.querySelector(`[data-r="${selR}"]`);
    if(l.id===r.id){bl.classList.add('ok','done');br.classList.add('ok','done');ksay(l.en,.8);left--;
      const k=KR.wres[l.id]=KR.wres[l.id]||{ok:0,bad:0};if(!bad.has(l.id))k.ok++;
      if(!left){const ok=miss<=1;KR.tot++;if(ok){KR.ok++;KR.xp+=10}else KR.bad++;const d=kDay();d.ex[1]++;if(ok)d.ex[0]++;const s=(d.sk.read=d.sk.read||[0,0]);s[1]++;if(ok)s[0]++;
        $('#kfb').innerHTML=`<div class="kfb ${ok?'ok':'no'}"><b>${ok?'Você ligou tudo! 🎉':'Terminou! 🙂'}</b><button class="kbtn ${ok?'g':''}" id="knx">Continuar</button></div>`;$('#knx').onclick=()=>{KR.i++;kStep()};if(ok)kBurst()}}
    else{miss++;bad.add(l.id);const k=KR.wres[l.id]=KR.wres[l.id]||{ok:0,bad:0};k.bad++;const d=kDay();d.bw=d.bw||{};d.bw[l.id]=(d.bw[l.id]||0)+1;bl.classList.add('no');br.classList.add('no');setTimeout(()=>{bl.classList.remove('no','sel');br.classList.remove('no','sel')},500)}
    selL=selR=null;};
  root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');selL=+b.dataset.l;ksay(L[selL].en,.8);tryM()});
  root.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-r]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');selR=+b.dataset.r;tryM()});
};

/* ---------- escrever (ou falar) a palavra em inglês a partir do português ---------- */
KX.type=function(a,root){
  const t=a.w.en;let hint=0;
  const mask=()=>{let k=0;return t.split('').map(c=>/[a-z]/i.test(c)?(k++<hint?c:'_'):c).join(' ')};
  root.innerHTML=`<div class="kq">Como se diz em inglês?</div>
  <div class="kcard" style="text-align:center"><div class="kpt big">${esc(a.w.pt)}</div><div id="mk" class="kmask">${esc(mask())}</div></div>
  <input class="kin" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Escreva aqui">
  <div class="krow2" style="margin:10px 0"><button class="kbtn w sm" id="th">💡 Dica</button>${kHasSR()?'<button class="kbtn p sm" id="tv">🎤 Prefiro falar</button>':''}</div>
  <button class="kbtn g" id="tc">Conferir</button><div id="tvr" class="kmut" style="text-align:center;margin-top:6px"></div>`;
  $('#th').onclick=()=>{hint=Math.min(t.length,hint+1);$('#mk').textContent=mask()};
  const fin=(ok,via)=>{['ti','tc','th','tv'].forEach(i=>{const e=$('#'+i);if(e)e.disabled=true});kAnswer(ok&&hint<2,{wid:a.w.id,skill:via==='voz'?'speak':'write',right:t,speak:t})};
  const go=()=>{const v=kNormW($('#ti').value);if(!v)return;fin(v===kNormW(t),'texto')};
  $('#tc').onclick=go;$('#ti').onkeydown=e=>{if(e.key==='Enter')go()};
  const tv=$('#tv');if(tv)tv.onclick=()=>{tv.disabled=true;tv.textContent='🎧 Estou ouvindo…';
    kListenFor([t],(sc,heard)=>{$('#tvr').textContent='Você disse: “'+heard+'”';fin(sc>=.75,'voz')},()=>{tv.disabled=false;tv.textContent='🎤 Prefiro falar'})};
};
/* ---------- ouvir e escrever (palavra ou frase) ---------- */
KX.dict=function(a,root){
  const t=a.w?a.w.en:a.text,sent=!a.w;let hint=false;
  root.innerHTML=`<div class="kq">Ouça e escreva${sent?' a frase':''}</div>
  <div style="text-align:center;margin:8px 0"><button class="ksp big" id="sp">🔊</button><button class="kbtn w sm" id="sl" style="margin-left:10px">🐢 Devagar</button></div>
  ${a.w?`<div class="kmut" style="text-align:center">Dica: significa “${esc(a.w.pt)}”</div>`:`<div class="kmut" style="text-align:center">${esc(a.pt||'')}</div>`}
  <input class="kin" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="O que você ouviu?" style="margin-top:10px">
  <button class="kbtn g" id="tc" style="margin-top:12px">Conferir</button>`;
  $('#sp').onclick=()=>ksay(t,sent?.7:.65);$('#sl').onclick=()=>ksay(t,.45);setTimeout(()=>ksay(t,sent?.7:.65),300);
  const go=()=>{const v=($('#ti').value||'').trim();if(!v)return;const ok=sent?norm(v)===norm(t):kNormW(v)===kNormW(t);
    ['ti','tc','sp','sl'].forEach(i=>$('#'+i).disabled=true);kAnswer(ok,{wid:a.w&&a.w.id,skill:'listen',right:t,speak:t})};
  $('#tc').onclick=go;$('#ti').onkeydown=e=>{if(e.key==='Enter')go()};
};
/* ---------- completar a frase escrevendo a palavra que falta ---------- */
KX.fillt=function(a,root){
  const b=a.b||kBlankFromEx(a.w);if(!b){KR.i++;return kStep()}
  let hint=0;
  root.innerHTML=`<div class="kq">Complete a frase</div>
  <div class="kcard" style="text-align:center;font-size:22px;font-weight:800;line-height:1.6">${esc(b.pre)}<span class="kgap" id="gap">${'_'.repeat(Math.max(3,b.ans.length))}</span>${esc(b.post)}</div>
  <div class="kmut" style="text-align:center;margin-bottom:8px">${esc(b.pt)}</div>
  <input class="kin" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Escreva a palavra que falta">
  <div class="krow2" style="margin:10px 0"><button class="kbtn w sm" id="th">💡 Dica</button>${kHasSR()?'<button class="kbtn p sm" id="tv">🎤 Prefiro falar</button>':''}</div>
  <button class="kbtn g" id="tc">Conferir</button>`;
  $('#th').onclick=()=>{hint=Math.min(b.ans.length,hint+1);$('#gap').textContent=b.ans.slice(0,hint)+'_'.repeat(Math.max(1,b.ans.length-hint))};
  const fin=(ok,via)=>{['ti','tc','th','tv'].forEach(i=>{const e=$('#'+i);if(e)e.disabled=true});kAnswer(ok&&hint<2,{wid:a.w&&a.w.id,skill:via==='voz'?'speak':'sent',right:b.full,speak:b.full})};
  const go=()=>{const v=kNormW($('#ti').value);if(!v)return;fin(v===kNormW(b.ans),'texto')};
  $('#tc').onclick=go;$('#ti').onkeydown=e=>{if(e.key==='Enter')go()};
  const tv=$('#tv');if(tv)tv.onclick=()=>{tv.disabled=true;tv.textContent='🎧 Estou ouvindo…';
    kListenFor([b.ans],(sc,heard)=>fin(sc>=.75,'voz'),()=>{tv.disabled=false;tv.textContent='🎤 Prefiro falar'})};
};

/* ---------- falar: ouvir o modelo, repetir, ver o que foi entendido, tentar de novo ---------- */
function kDiffHtml(target,heard){
  const hs=new Set(norm(heard).split(' ').filter(Boolean));
  return target.split(/\s+/).map(w=>{const ok=hs.has(norm(w));return `<span class="${ok?'dk':'dn'}">${esc(w)}</span>`}).join(' ');
}
KX.say=function(a,root){
  const has=kHasSR(),ex=a.ex||(a.w?kEx(a.w):null);let tries=0;
  root.innerHTML=`<div class="kq">Fale em voz alta</div>
  <div class="kcard" style="text-align:center"><div style="font-size:28px;font-weight:900" id="tg">${esc(a.txt)}</div><div class="kmut">${esc(a.pt||'')}</div>
   <div class="krow2" style="margin-top:10px"><button class="kbtn b sm" id="m1">🔊 Ouvir o modelo</button><button class="kbtn w sm" id="m2">🐢 Devagar</button></div></div>
  <div id="sr" class="kmut" style="text-align:center;min-height:44px;font-size:16px"></div>
  ${has?'<button class="kbtn p" id="mic">🎤 Falar</button>':'<button class="kbtn p" id="said">Eu falei! ✅</button>'}
  <button class="kbtn w" id="sk" style="margin-top:10px;font-size:14px;padding:10px">Pular esta</button>`;
  $('#m1').onclick=()=>ksay(a.txt,.75);$('#m2').onclick=()=>ksay(a.txt,.45);setTimeout(()=>ksay(a.txt,.7),300);
  $('#sk').onclick=()=>{KR.acts.splice(KR.i,1);kStep()};
  if(!has){$('#said').onclick=()=>{$('#said').disabled=true;kAnswer(true,{skill:'speak',right:a.txt})};return}
  const mic=$('#mic');
  mic.onclick=()=>{
    mic.disabled=true;mic.textContent='🎧 Estou ouvindo…';
    kListenFor([a.txt],(sc,heard)=>{
      tries++;const ok=sc>=.7;
      $('#sr').innerHTML=`Você disse: “${esc(heard)}”<br><span class="kdiff">${kDiffHtml(a.txt,heard)}</span>`;
      if(ok||tries>=2){mic.style.display='none';kAnswer(ok,{skill:'speak',right:a.txt,speak:ok?null:a.txt,wid:a.w&&a.w.id})}
      else{mic.disabled=false;mic.textContent='🎤 Tentar de novo';ksay(a.txt,.6)}
    },()=>{mic.disabled=false;mic.textContent='🎤 Falar'});
  };
};

/* ---------- história curta ---------- */
KX.story=function(a,root){
  const S=a.story;let playing=false,showPt=false;
  root.innerHTML=`<div class="kq">${S.em} ${esc(S.t)}</div><div class="kmut" style="text-align:center;margin-bottom:6px">${esc(S.pt)}</div>
  <div class="krow2" style="justify-content:center;margin:6px 0"><button class="kbtn g sm" id="sp">▶ Ouvir a história</button><button class="kbtn w sm" id="st">🇧🇷 Tradução</button></div>
  <div id="sl">${S.s.map((x,i)=>`<div class="kcard ksent" data-s="${i}"><div class="kses">${esc(x[0])}</div><div class="ksep">${esc(x[1])}</div></div>`).join('')}</div>
  <button class="kbtn b" id="kn" style="margin-top:8px">Fazer as perguntas ➜</button>`;
  const hi=i=>root.querySelectorAll('.ksent').forEach((e,k)=>e.classList.toggle('on',k===i));
  const alive=()=>KR&&KR.acts[KR.i]===a;
  const play=i=>{if(!alive()||!playing||i>=S.s.length){playing=false;hi(-1);const b=$('#sp');if(b)b.textContent='▶ Ouvir a história';return}
    hi(i);const el=root.querySelector(`[data-s="${i}"]`);if(el&&el.scrollIntoView)el.scrollIntoView({block:'center',behavior:'smooth'});
    ksay(S.s[i][0],.7,()=>setTimeout(()=>play(i+1),350))};
  $('#sp').onclick=()=>{if(playing){playing=false;speechSynthesis.cancel();hi(-1);$('#sp').textContent='▶ Ouvir a história';return}playing=true;$('#sp').textContent='⏸ Parar';play(0)};
  $('#st').onclick=()=>{showPt=!showPt;root.querySelectorAll('.ksep').forEach(e=>e.style.display=showPt?'block':'none')};
  root.querySelectorAll('.ksent').forEach(e=>e.onclick=()=>{playing=false;hi(+e.dataset.s);ksay(S.s[+e.dataset.s][0],.7)});
  $('#kn').onclick=()=>{playing=false;try{speechSynthesis.cancel()}catch(e){}KR.i++;kStep()};
};

/* ---------- construção das lições (progressão: conhecer → reconhecer → lembrar → falar) ---------- */
kBuildVocab=function(u,part){
  const ws=u.vocab.slice(part==='a'?0:5,part==='a'?5:10),pool=u.vocab,A=[];
  A.push({k:'cards',words:ws,t:'Conheça as palavras'});
  kShuf(ws).forEach(w=>A.push({k:'lpic',w,opts:kOpts(w,pool,4)}));
  A.push({k:'match',words:ws});
  kPick(ws,2).forEach(w=>A.push({k:'wpic',w,opts:kOpts(w,pool,4)}));
  const rec=[];
  kPick(ws,4).forEach(w=>rec.push({k:'type',w}));
  kPick(ws,3).forEach(w=>rec.push({k:'fillt',w}));
  kPick(ws,2).forEach(w=>rec.push({k:'dict',w}));
  kSpread(kShuf(rec)).forEach(x=>A.push(x));
  kPick(ws,3).forEach(w=>A.push({k:'say',w,txt:w.en,pt:w.pt}));
  return {id:u.id+part,title:u.t+' · '+KPARTS[part],unit:u,words:ws,acts:A};
};
const _kBuildSent=kBuildSent;
kBuildSent=function(u){
  const r=_kBuildSent(u);let n=0;
  r.acts=r.acts.map(x=>x.k==='fill'&&(n++%2===1)?{k:'fillt',b:x.b}:x);
  const s=kPick(u.sents,1)[0];
  r.acts.splice(Math.max(1,r.acts.length-3),0,{k:'dict',text:s[0].replace(/\*/g,''),pt:s[1]});
  return r;
};
/* reforço adaptativo: o tipo de exercício depende de quanto a criança já domina a palavra */
kBuildReview=function(){
  const due=kDueWords(),hard=kHardWords(4),ws=[];
  [...hard,...due].forEach(w=>{if(!ws.find(x=>x.id===w.id))ws.push(w)});
  const sel=ws.slice(0,8),A=[];
  sel.forEach(w=>{
    const b=(K.words[w.id]||{}).b||0;
    if(b<=1){A.push({k:'lpic',w,opts:kOptsU(w)});A.push({k:'type',w})}
    else if(b<=3){A.push({k:'type',w});A.push({k:'fillt',w})}
    else{A.push({k:'dict',w});A.push({k:'say',w,txt:w.en,pt:w.pt})}
  });
  return {id:'review',title:'Reforço inteligente',unit:null,words:sel,acts:kSpread(kShuf(A)),review:true};
};

/* ============================================================
   JOGOS (usam as palavras que a criança já estudou)
   ============================================================ */
function kLearnedPool(){
  const W=kAllWords();let ws=Object.keys(K.words).filter(id=>W[id]).map(id=>W[id]);
  if(ws.length<8){KU.slice(0,2).forEach(u=>u.vocab.forEach(v=>{if(!ws.find(x=>x.id===v.id))ws.push(v)}))}
  return ws;
}
const KGAMES=[
 {id:'mem',t:'Jogo da memória',d:'Ache os pares: inglês e português',em:'🧩',c:'b'},
 {id:'speed',t:'Quiz relâmpago',d:'Quantos você acerta em 45 segundos?',em:'⚡',c:'p'},
 {id:'dict',t:'Ouça e escreva',d:'Escute a palavra e digite',em:'🎧',c:'g'},
 {id:'speak',t:'Fale comigo',d:'Repita palavras e frases em voz alta',em:'🗣️',c:''},
 {id:'write',t:'Escreva a palavra',d:'Veja em português e escreva em inglês',em:'✍️',c:'b'}
];
function kPlayGame(id){
  const pool=kLearnedPool(),ws=kPick(pool,8);let acts=[];
  if(id==='mem')acts=[{k:'memory',words:ws.slice(0,8)}];
  else if(id==='speed')acts=[{k:'speed',words:pool}];
  else if(id==='dict')acts=ws.slice(0,6).map(w=>({k:'dict',w}));
  else if(id==='speak')acts=ws.slice(0,5).map(w=>({k:'say',w,txt:w.en,pt:w.pt})).concat(kPick(KU.flatMap(u=>u.sents),2).map(s=>({k:'say',txt:kPlain(s[0]),pt:s[1]})));
  else acts=ws.slice(0,6).map(w=>({k:'type',w}));
  const g=KGAMES.find(x=>x.id===id);
  kStart({id:'game-'+id,title:g.t,acts,words:ws,noLesson:true,review:true});
}

/* ============================================================
   HISTÓRIAS
   ============================================================ */
const kStoryOpen=s=>kStars(s.after+'b')>=1;
function kPlayStory(s){
  const acts=[{k:'story',story:s}];
  s.q.forEach(q=>acts.push({k:'reply',q:q[0],qpt:q[1],right:q[2],rpt:'',opts:kShuf([q[2],q[3],q[4]])}));
  kPick(s.s,2).forEach(x=>acts.push({k:'say',txt:x[0],pt:x[1]}));
  kStart({id:'story-'+s.id,title:s.t,acts,words:[],noLesson:true,review:true},{onDone:res=>{
    K.stories=K.stories||{};if(!K.stories[s.id])K.stories[s.id]=kToday();
    if(Object.keys(K.stories).length>=3)kBadge('reader');kSave();kActive(false);
    kfull(`<div class="kcard" style="text-align:center"><div class="kconf">${res.pct>=80?'🏆':'🎉'}</div><h2>História lida!</h2><p class="kmut">Acertos: <b>${res.pct}%</b> · +${res.xp} pontos</p><button class="kbtn g" id="kn">Voltar às histórias</button></div>`);
    $('#kn').onclick=()=>kHome('stories');
  }});
}

/* ============================================================
   TELA INICIAL EM ABAS (mesma organização do app adulto)
   ============================================================ */
let KHT='home';
const KNAV=[['home','🏠','Início'],['learn','📚','Aprender'],['games','🎮','Jogos'],['stories','📖','Histórias'],['awards','🏆','Prêmios']];
function kHomeHead(){
  return `<div class="ktop khead"><div style="flex:1"><div style="font-size:21px;font-weight:900">${esc(K.child.av)} Oi, ${esc(K.child.name||'amigo')}!</div><div class="kmut">Nível ${kLvl()} · ${kLvlName()} · ${K.xp} pts</div></div><span class="kchip">🔥 ${kStreak()}</span><button class="kx" id="kpar" aria-label="Área dos pais">🔒</button></div>`;
}
function kTabHome(){
  const cfg=kCfg(),min=kTodayMin(),goal=cfg.dailyMin,pct=Math.min(100,Math.round(min/goal*100)),mon=kMon(kToday()),wk=kWeekStats(mon),next=kNextLesson(),due=kDueWords().length+kHardWords(3).length,fri=kIsFriday(),fs=K.fri[mon]||{};
  const dayToFri=(5-kNowD().getDay()+7)%7;
  return `<div class="kcard"><div class="krow" style="gap:14px"><div style="flex:0 0 84px">${kRing(pct,min+'/'+goal)}</div><div><b style="font-size:18px">Meta de hoje</b><div class="kmut">${min>=goal?'Meta batida! 🎉':'Faltam '+(goal-min)+' min para a meta'}</div><div class="kmut">Semana: ${wk.daysOk} de ${cfg.days} dias</div></div></div></div>
  ${next?`<button class="kbtn" id="knext" style="margin:8px 0">▶ ${esc(next.u.em)} ${esc(next.u.t)} · ${KPARTS[next.p]}</button>`:`<div class="kcard">🏆 Você completou todas as lições! Use o Reforço, os Jogos e as Histórias.</div>`}
  ${due?`<button class="kbtn p" id="krev" style="margin:8px 0">🧠 Reforço inteligente (${due})</button>`:''}
  <button class="kbtn ${fri?'g':'w'}" id="kfri" style="margin:8px 0">${fri?`🎉 Sexta Divertida ${fs.done?'✅':'— jogue agora!'}`:`🎉 Sexta Divertida (em ${dayToFri} dia${dayToFri===1?'':'s'})`}</button>
  <h3 class="kh3">Para hoje</h3><div class="kcard kmissions">${kMissions()}</div>
  <h3 class="kh3">Explore</h3>${kTiles()}`;
}
function kTiles(){
  const openSt=KSTORIES.filter(x=>kStoryOpen(x)&&!(K.stories||{})[x.id]).length,badges=Object.keys(K.badges).length,next=kNextLesson();
  const T=[
    ['learn','📚','Aprender',next?'Próxima: '+next.u.t:'Tudo concluído!','linear-gradient(135deg,#ff7a59,#ff5a3c)'],
    ['games','🎮','Jogos','5 jogos com as suas palavras','linear-gradient(135deg,#5aa9ff,#3a86f0)'],
    ['stories','📖','Histórias',openSt?openSt+' para ler':'Ouça e leia em inglês','linear-gradient(135deg,#b58cff,#8e5df0)'],
    ['awards','🏆','Prêmios',badges+' de '+KBADGES.length+' medalhas','linear-gradient(135deg,#34d399,#12b886)']];
  return `<div class="ktiles">${T.map(t=>`<button class="ktile" data-go="${t[0]}" style="background:${t[4]}"><span class="ti">${t[1]}</span><b>${t[2]}</b><small>${esc(t[3])}</small></button>`).join('')}</div>`;
}
function kMissions(){
  const d=K.days[kToday()]||{},m=[
    [(d.les||0)>=1,'Fazer 1 lição'],
    [((d.sk||{}).speak||[0,0])[1]>=1,'Falar em voz alta'],
    [(d.sec||0)>=kCfg().dailyMin*60,'Bater a meta de '+kCfg().dailyMin+' min']];
  return m.map(x=>`<div class="kms ${x[0]?'d':''}"><span>${x[0]?'✅':'⬜'}</span> ${esc(x[1])}</div>`).join('');
}
function kTabLearn(){
  return `<h3 class="kh3">Unidades</h3>`+KU.map(u=>{const ls=['a','b','c'].map(p=>({id:u.id+p,p,st:kStars(u.id+p),ok:kUnlocked(u.id+p)}));const lock=!ls[0].ok;
    return `<div class="kunit ${lock?'lock':''}" data-u="${u.id}"><div class="em" style="background:${u.col}22">${lock?'🔒':u.em}</div><div style="flex:1"><b style="font-size:17px">${esc(u.t)}</b><div class="kmut">${esc(u.pt)}</div><div class="kls">${ls.map(l=>`<span class="${l.st?'d':(l.ok?'n':'')}" ${l.ok?`data-l="${l.id}"`:''}>${KPARTS[l.p]} ${l.st?'⭐'.repeat(l.st):(l.ok?'▶':'🔒')}</span>`).join('')}</div></div></div>`}).join('');
}
function kTabGames(){
  const n=kLearnedPool().length;
  return `<h3 class="kh3">Jogos</h3><div class="kmut" style="margin:0 4px 6px">Treine com as palavras que você já estudou (${n} palavras).</div>`+
    KGAMES.map(g=>`<button class="kbtn ${g.c}" data-g="${g.id}" style="margin:8px 0;text-align:left;display:flex;gap:12px;align-items:center"><span style="font-size:34px">${g.em}</span><span><b>${g.t}</b><br><small style="font-weight:600;opacity:.9">${g.d}</small></span></button>`).join('');
}
function kTabStories(){
  return `<h3 class="kh3">Histórias em inglês</h3><div class="kmut" style="margin:0 4px 6px">Ouça, leia e responda. Cada história abre quando você termina a unidade dela.</div>`+
    KSTORIES.map(s=>{const open=kStoryOpen(s),read=(K.stories||{})[s.id],u=KU.find(x=>x.id===s.after);
      return `<div class="kunit ${open?'':'lock'}" ${open?`data-st="${s.id}"`:''}><div class="em" style="background:#8e5df022">${open?s.em:'🔒'}</div><div style="flex:1"><b style="font-size:17px">${esc(s.t)}</b><div class="kmut">${esc(s.pt)}</div><div class="kls"><span class="${read?'d':(open?'n':'')}">${read?'Lida ✅':open?'Ler agora ▶':'Abre após: '+esc(u.t)}</span></div></div></div>`}).join('');
}
function kTabAwards(){
  const st=(K.stories&&Object.keys(K.stories).length)||0;
  return `<h3 class="kh3">Minhas conquistas</h3><div class="kcard"><div class="kstats"><div><b>${kWordsKnown()}</b><span>palavras aprendidas</span></div><div><b>${st}</b><span>histórias lidas</span></div><div><b>${kStreak()}</b><span>dias seguidos</span></div><div><b>${kLvl()}</b><span>nível</span></div></div></div>
  <div class="kcard">${KBADGES.map(b=>`<span class="kchip" style="margin:3px;${K.badges[b.id]?'':'opacity:.35'}" title="${esc(b.d)}">${b.em} ${esc(b.t)}</span>`).join('')}</div>`;
}
kHome=function(tab){
  if(!kReady())return kParentGate('setup');
  KR=null;kActive(true);kAutoReports();
  if(typeof tab==='string')KHT=tab;
  const body=({home:kTabHome,learn:kTabLearn,games:kTabGames,stories:kTabStories,awards:kTabAwards})[KHT]||kTabHome;
  kfull(`${kHomeHead()}${body()}<nav class="knav">${KNAV.map(n=>`<button data-n="${n[0]}" class="${n[0]===KHT?'on':''}"><span>${n[1]}</span><small>${n[2]}</small></button>`).join('')}</nav>`);
  const kd=document.querySelector('.kd');if(kd)kd.classList.add('hasnav');
  if(document.querySelector('.kd')){const kd2=document.querySelector('.kd');const ft=document.createElement('div');ft.className='kver';ft.innerHTML='Inglês Kids · '+APP_VER+' · <button id="kupd">🔄 Atualizar o app</button>';kd2.appendChild(ft);const ub=ft.querySelector('#kupd');if(ub)ub.onclick=()=>{kActive(false);forceUpdate()}}
  app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>kHome(b.dataset.n));
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>kHome(b.dataset.go));
  $('#kpar').onclick=()=>{kActive(false);kParentGate('open')};
  const n=$('#knext');if(n)n.onclick=()=>kOpenLesson(kNextLesson().id);
  const rv=$('#krev');if(rv)rv.onclick=kStartReview;
  const fr=$('#kfri');if(fr)fr.onclick=()=>{if(kIsFriday())kFriday();else toast('A Sexta Divertida abre na sexta-feira 🎉')};
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=e=>{e.stopPropagation();kOpenLesson(b.dataset.l)});
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>kPlayGame(b.dataset.g));
  app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>kPlayStory(KSTORIES.find(s=>s.id===b.dataset.st)));
};

/* ============================================================
   TEMA: mesma identidade do app adulto (fundo escuro, brilho ciano)
   com cores alegres nos cartões e botões
   ============================================================ */
(function(){
  const _kCss=kCss;
  kCss=function(){
    _kCss();
    if(document.getElementById('kdcss2'))return;
    const st=document.createElement('style');st.id='kdcss2';
    st.textContent=`
.kdv{background:radial-gradient(900px 520px at 85% -10%,rgba(142,93,240,.50),transparent 60%),radial-gradient(800px 520px at -10% 8%,rgba(0,200,255,.30),transparent 58%),radial-gradient(700px 520px at 50% 118%,rgba(255,92,180,.28),transparent 60%),#0a1030!important;color:#eaf4ff!important}
.kd{color:#eaf4ff}
.kd h1,.kd h2,.kd h3,.kd .kq{color:#fff}
.kd .kmut{color:#aab8e0}
.kd .kcard,.kd .kfb,.kd .kunit,.kd .kopt,.kd .kbtn.w,.kd .kchipw,.kd .kseg button:not(.on),.kd .kx,.kd .ksp,.kd .kchip{color:#2b2150}
.kd .kcard h1,.kd .kcard h2,.kd .kcard h3,.kd .kfb h2,.kd .kunit h3,.kd .kcard .kq{color:#2b2150}
.kd .kcard .kmut,.kd .kfb .kmut,.kd .kunit .kmut{color:#6b6490}
.kd .kcard{border:2px solid rgba(255,255,255,.9);box-shadow:0 6px 0 rgba(0,0,0,.25),0 0 0 1px rgba(0,229,255,.18)}
.kd .kbar{background:rgba(255,255,255,.18);box-shadow:none}
.kd .kh3{margin:16px 4px 6px;color:#fff;font-size:20px}
.kd.hasnav{padding-bottom:calc(96px + env(safe-area-inset-bottom))}
.knav{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;justify-content:center;gap:4px;background:rgba(6,10,30,.92);backdrop-filter:blur(10px);border-top:1px solid rgba(0,229,255,.38);padding:6px 6px calc(6px + env(safe-area-inset-bottom))}
.knav button{flex:1;max-width:96px;border:0;background:transparent;color:#9fb0dd;font-family:inherit;border-radius:14px;padding:6px 2px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer}
.knav button span{font-size:22px;line-height:1}.knav button small{font-size:11px;font-weight:800}
.knav button.on{color:#00e5ff;background:rgba(0,229,255,.12);box-shadow:inset 0 0 0 1px rgba(0,229,255,.45)}
.kd .kword{text-align:center}
.kd .kill{font-size:84px;line-height:1.1;width:132px;height:132px;margin:0 auto 6px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 30% 25%,#fff7d6,#ffe1f0 60%,#d8ecff);box-shadow:0 6px 0 rgba(43,33,80,.12);animation:kbounce .6s ease}
.kd .ken{font-size:40px;font-weight:900;color:#2b2150;letter-spacing:.5px}
.kd .kpt{font-size:20px;color:#6b6490;font-weight:700;margin:2px 0 10px}.kd .kpt.big{font-size:34px;color:#2b2150;font-weight:900;margin:6px 0}
.kd .kmask{font-size:26px;letter-spacing:4px;color:#2b2150;min-height:34px}
.kd .kex{background:#f6f2ff;border-radius:16px;padding:10px 12px;margin:12px 0 4px;text-align:left}
.kd .kexl{font-size:12px;font-weight:900;color:#8e5df0;text-transform:uppercase;letter-spacing:1px}
.kd .kexs{font-size:19px;font-weight:800;color:#2b2150;margin:2px 0}
.kd mark.kmk{background:#ffe27a;color:#2b2150;border-radius:6px;padding:0 4px}
.kd .krow2{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.kd .kbtn.sm{display:inline-block;width:auto;padding:9px 14px;font-size:15px;border-radius:14px;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.kd .kbtn.sm.b{box-shadow:0 4px 0 #2564b8}.kd .kbtn.sm.p{box-shadow:0 4px 0 #6a3fc4}.kd .kbtn.sm.g{box-shadow:0 4px 0 #0c8a64}.kd .kbtn.sm.w{box-shadow:0 4px 0 #d6cfe8}
.kd .krep{border-top:2px dashed #e6e0f5;margin-top:10px;padding-top:8px}
.kd .kdots{display:flex;gap:6px;justify-content:center;margin:8px 0}.kd .kdots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.28)}.kd .kdots i.on{background:#00e5ff;box-shadow:0 0 8px #00e5ff}.kd .kdots i.d{background:#34d399}
.kd .ksp.big{width:92px;height:92px;font-size:44px;background:linear-gradient(180deg,#5aa9ff,#3a86f0);box-shadow:0 6px 0 #2564b8;color:#fff}
.kd .kopt.mt{width:100%;margin-bottom:10px;min-height:56px;font-size:17px}
.kd .kgap{display:inline-block;min-width:80px;border-bottom:4px solid #8e5df0;margin:0 4px;letter-spacing:3px;color:#8e5df0}
.kd .kdiff{display:inline-block;background:#fff;border-radius:12px;padding:6px 14px;margin-top:6px;font-size:22px}
.kd .kdiff .dk{color:#0c8a64;font-weight:900}.kd .kdiff .dn{color:#d63031;font-weight:900;text-decoration:underline wavy}
.kd .ksent{padding:12px 14px;margin:8px 0;cursor:pointer;transition:transform .15s}
.kd .ksent.on{outline:3px solid #00e5ff;transform:scale(1.02)}
.kd .kses{font-size:20px;font-weight:800;color:#2b2150}.kd .ksep{display:none;color:#6b6490;margin-top:4px}
.kd .ktiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:4px 0 8px}
.kd .ktile{border:0;border-radius:22px;padding:16px 12px;color:#fff;text-align:left;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;gap:2px;min-height:122px;box-shadow:0 6px 0 rgba(0,0,0,.28),inset 0 0 0 2px rgba(255,255,255,.22)}
.kd .ktile:active{transform:translateY(3px);box-shadow:0 3px 0 rgba(0,0,0,.28)}
.kd .ktile .ti{font-size:38px;line-height:1.1}.kd .ktile b{font-size:19px}.kd .ktile small{font-size:13px;font-weight:700;opacity:.95;line-height:1.25}
.kver{text-align:center;color:#8fa0c8;font-size:12px;margin:18px 0 90px}.kver button{background:none;border:1px solid #4c5a86;color:#cfe;border-radius:10px;padding:4px 10px;font-size:12px}
.kd .kms{padding:6px 2px;font-weight:700;color:#2b2150}.kd .kms.d{opacity:.55;text-decoration:line-through}
.kd .kstats{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center}.kd .kstats b{display:block;font-size:30px;color:#8e5df0}.kd .kstats span{font-size:13px;color:#6b6490;font-weight:700}
.kd .kfb.no{animation:kshake .35s}
.kd .kburst{position:absolute;left:50%;top:40%;pointer-events:none;z-index:70}
.kd .kburst i{position:absolute;font-style:normal;font-size:26px;opacity:0;animation:kfly 1s ease-out var(--d) forwards;transform:translateX(var(--x))}
@keyframes kfly{0%{opacity:1;transform:translate(var(--x),0) scale(.6)}100%{opacity:0;transform:translate(var(--x),-130px) scale(1.3)}}
@keyframes kbounce{0%{transform:scale(.5);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes kshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.kd *{animation:none!important;transition:none!important}}
`;
    document.head.appendChild(st);
  };
})();
