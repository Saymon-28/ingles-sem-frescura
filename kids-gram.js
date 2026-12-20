/* ============================================================
   INGLÊS KIDS — DESCOBERTAS DE GRAMÁTICA (motor)
   Conteúdo em kids-gram-data.js (KGR). Usa o executor do módulo
   infantil (kStart/kAnswer/KX), as moedas/medalhas e a área dos pais.
   Cada descoberta: 3 cartões → exercícios variados (escolher, completar,
   escrever, montar frase, falar). "Dominada" só depois de acertar de novo
   em outro dia. Revisão inteligente traz de volta o que a criança erra.
   ============================================================ */
const kGDAYS=[0,1,3,7,14];                     // dias até a próxima revisão por "caixa"
let kGRes={};                                    // acertos/erros por descoberta na atividade atual
function kGS(){if(!K.gram)K.gram={t:{},rev:0,hist:[]};if(!K.gram.t)K.gram.t={};if(!K.gram.hist)K.gram.hist=[];return K.gram}
const kGT=id=>KGR.find(t=>t.id===id);
function kGE(id){const G=kGS();return G.t[id]||(G.t[id]={best:0,stars:0,n:0,b:0,due:'',last:'',miss:{},alts:0})}
const kGOpen=i=>i===0||((kGS().t[KGR[i-1].id]||{}).stars||0)>=1;
const kGDone=()=>KGR.filter(t=>((kGS().t[t.id]||{}).stars||0)>=1).length;
const kGMast=()=>KGR.filter(t=>((kGS().t[t.id]||{}).b||0)>=3).length;
const kGMiss=id=>Object.values((kGS().t[id]||{}).miss||{}).reduce((a,b)=>a+b,0);
const kGNext=()=>KGR.find((t,i)=>kGOpen(i)&&!((kGS().t[t.id]||{}).stars>=1))||null;
function kGDue(){const td=kToday();return KGR.filter(t=>{const e=kGS().t[t.id];return e&&e.b>=1&&e.due&&e.due<=td})}
const kGFull=(q,r)=>q.replace('___',r).replace(/\s*\([^)]*\)/g,'').replace(/\s+/g,' ').trim();

/* ---------- atividades ---------- */
function kGMc(tp,q,i){return {k:'gmc',tp:tp.id,key:tp.id+':mc'+i,q:q[0],right:q[1],opts:kShuf([q[1],q[2],q[3]]),why:q[4]}}
function kGFill(tp,f,i){
  const m=f[0].match(/\*([^*]+)\*/),ops=f[1].split('|');
  return {k:'gfill',tp:tp.id,key:tp.id+':fi'+i,b:{pre:f[0].slice(0,m.index),ans:m[1],post:f[0].slice(m.index+m[0].length),full:f[0].replace(/\*/g,'')},opts:kShuf(ops)};
}
const kGType=(tp,t,i)=>({k:'gtype',tp:tp.id,key:tp.id+':ty'+i,q:t[0],ans:t[1].split('/'),pt:t[2]});
const kGOrder=(tp,o,i)=>({k:'gorder',tp:tp.id,key:tp.id+':or'+i,full:o[0],pt:o[1]});
function kGLesson(tp){
  const A=[{k:'gdisc',tp:tp.id}];
  tp.mc.forEach((q,i)=>A.push(kGMc(tp,q,i)));
  kShuf(tp.fill.map((f,i)=>[f,i])).slice(0,2).forEach(x=>A.push(kGFill(tp,x[0],x[1])));
  kShuf(tp.type.map((f,i)=>[f,i])).slice(0,2).forEach(x=>A.push(kGType(tp,x[0],x[1])));
  kShuf(tp.order.map((f,i)=>[f,i])).slice(0,2).forEach(x=>A.push(kGOrder(tp,x[0],x[1])));
  kShuf(tp.say).slice(0,1).forEach(s=>A.push({k:'say',txt:s[0],pt:s[1],tp:tp.id}));
  return A;
}
function kGReviewActs(){
  const due=kGDue(),weak=KGR.filter(t=>((kGS().t[t.id]||{}).stars||0)>=1&&kGMiss(t.id)>=2&&!due.includes(t));
  const list=due.concat(kShuf(weak)).slice(0,3);
  let A=[];
  list.forEach(tp=>{
    kShuf(tp.mc.map((q,i)=>[q,i])).slice(0,2).forEach(x=>A.push(kGMc(tp,x[0],x[1])));
    kShuf(tp.fill.map((q,i)=>[q,i])).slice(0,1).forEach(x=>A.push(kGFill(tp,x[0],x[1])));
    kShuf(tp.type.map((q,i)=>[q,i])).slice(0,1).forEach(x=>A.push(kGType(tp,x[0],x[1])));
    kShuf(tp.order.map((q,i)=>[q,i])).slice(0,1).forEach(x=>A.push(kGOrder(tp,x[0],x[1])));
  });
  // alterna os tipos de atividade para não cansar
  A=kShuf(A);const out=[];let lastK='';
  while(A.length){const j=A.findIndex(a=>a.k!==lastK);const a=A.splice(j<0?0:j,1)[0];out.push(a);lastK=a.k}
  return out;
}

/* ---------- depois de cada resposta: explicação + "explica de outro jeito" ---------- */
function kGAfter(a,ok,why){
  const r=kGRes[a.tp]||(kGRes[a.tp]={ok:0,bad:0});if(ok)r.ok++;else r.bad++;
  if(!ok){const e=kGE(a.tp);e.miss[a.key]=(e.miss[a.key]||0)+1}
  const b=document.getElementById('knx');if(!b)return;
  b.insertAdjacentHTML('beforebegin',(why?`<div class="kmut" style="margin:6px 0">💡 ${esc(why)}</div>`:'')+(!ok?`<button class="kbtn w sm" id="kgalt" style="margin-bottom:8px">🤔 Explica de outro jeito</button>`:''));
  const g=document.getElementById('kgalt');if(g)g.onclick=()=>kGAlt(a.tp);
}
function kGAlt(id){
  const tp=kGT(id),e=kGE(id);e.alts=(e.alts||0)+1;kSave();
  const alt=tp.alt[(e.alts-1)%tp.alt.length],cd=tp.cards[(e.alts-1)%tp.cards.length],ex=cd.ex[(e.alts-1)%cd.ex.length];
  const ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto';
  ov.innerHTML=`<div class="kcard" style="max-width:420px;width:100%;margin:0"><div class="kq">${tp.em} Outra explicação</div><div style="font-size:17px">${alt}</div>
   <div class="kcard ksent" style="margin-top:10px"><div class="kses">${esc(ex[0])} <button class="ksp" data-say="${esc(ex[0])}">🔊</button></div><div class="ksep" style="display:block">${esc(ex[1])}</div></div>
   <div class="krow2" style="margin-top:8px"><button class="kbtn w sm" id="kgo2">Outra explicação</button><button class="kbtn g" id="kgo3">Entendi! 👍</button></div></div>`;
  document.body.appendChild(ov);kBindSay(ov);
  ov.querySelector('#kgo3').onclick=()=>ov.remove();
  ov.querySelector('#kgo2').onclick=()=>{ov.remove();kGAlt(id)};
}

/* ---------- renderizadores ---------- */
window.KX=window.KX||{};
KX.gdisc=function(a,root){
  const tp=kGT(a.tp);let c=0;
  const draw=()=>{
    const cd=tp.cards[c],last=c===tp.cards.length-1;
    root.innerHTML=`<div class="kq">${tp.em} ${esc(tp.t)}</div><div class="kmut" style="text-align:center">Descoberta ${c+1} de ${tp.cards.length}</div>
     <div class="kcard"><h3 style="margin:0 0 6px">${esc(cd.h)}</h3><div style="font-size:17px">${esc(cd.txt)}</div>
     ${cd.ex.map(e=>`<div class="kcard ksent"><div class="kses">${esc(e[0])} <button class="ksp" data-say="${esc(e[0])}">🔊</button></div><div class="ksep" style="display:block">${esc(e[1])}</div></div>`).join('')}</div>
     <div class="kdots">${tp.cards.map((_,k)=>`<i class="${k===c?'on':k<c?'d':''}"></i>`).join('')}</div>
     <div class="krow2"><button class="kbtn w sm" id="gal">🤔 Não entendi</button><button class="kbtn g" id="gn">${last?'Vamos praticar! ➜':'Próxima descoberta ➜'}</button></div>`;
    kBindSay(root);
    $('#gal').onclick=()=>kGAlt(a.tp);
    $('#gn').onclick=()=>{if(!last){c++;draw()}else{KR.i++;kStep()}};
    setTimeout(()=>ksay(cd.ex[0][0],.75),250);
  };
  draw();
};
KX.gmc=function(a,root){
  root.innerHTML=`<div class="kq">Escolha a certa</div><div class="kcard" style="text-align:center;font-size:24px;font-weight:800;line-height:1.5">${esc(a.q)}</div>
   ${a.opts.map((o,i)=>`<button class="kopt" style="width:100%;margin-bottom:10px;font-size:20px" data-i="${i}">${esc(o)}</button>`).join('')}`;
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
    const ok=a.opts[+b.dataset.i]===a.right,full=kGFull(a.q,a.right);
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(a.opts[+x.dataset.i]===a.right)x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{skill:'gram',right:full,speak:full});kGAfter(a,ok,a.why);
  });
};
KX.gfill=function(a,root){
  root.innerHTML=`<div class="kq">Complete a frase</div><div class="kcard" style="text-align:center;font-size:24px;font-weight:800;line-height:1.5">${esc(a.b.pre)}<span style="display:inline-block;min-width:80px;border-bottom:4px solid #8e5df0;margin:0 4px">&nbsp;</span>${esc(a.b.post)}</div>
   <div class="kgrid">${a.opts.map((o,i)=>`<button class="kopt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
  root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
    const ok=a.opts[+b.dataset.i].toLowerCase()===a.b.ans.toLowerCase();
    root.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(x.textContent.toLowerCase()===a.b.ans.toLowerCase())x.classList.add('ok')});if(!ok)b.classList.add('no');
    kAnswer(ok,{skill:'gram',right:a.b.full,speak:a.b.full});kGAfter(a,ok,'A palavra certa é “'+a.b.ans+'”. Releia a frase inteira: '+a.b.full);
  });
};
KX.gtype=function(a,root){
  let hint=0;const t0=a.ans[0];
  root.innerHTML=`<div class="kq">Escreva a palavra que falta</div><div class="kcard" style="text-align:center;font-size:24px;font-weight:800;line-height:1.5">${esc(a.q)}</div><div class="kmut" style="text-align:center;margin-bottom:8px">${esc(a.pt)}</div>
   <div id="gmk" style="text-align:center;font-size:22px;letter-spacing:4px;min-height:28px;margin-bottom:6px"></div>
   <input class="kin" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="digite aqui">
   <div class="krow" style="margin-top:12px"><button class="kbtn w" id="th">💡 Dica</button><button class="kbtn g" id="tc">Verificar</button></div>`;
  $('#th').onclick=()=>{hint++;const n=Math.min(t0.length,hint);$('#gmk').textContent=t0.split('').map((c,i)=>i<n?c:'_').join(' ')};
  const go=()=>{
    const v=kNormW($('#ti').value);if(!v)return;
    const ok=a.ans.some(x=>kNormW(x)===v)&&hint<2,full=kGFull(a.q,t0);
    $('#ti').disabled=true;$('#tc').disabled=true;$('#th').disabled=true;
    kAnswer(ok,{skill:'gram',right:full,speak:full});kGAfter(a,ok,'A resposta é “'+t0+'”. Frase completa: '+full);
  };
  $('#tc').onclick=go;$('#ti').onkeydown=e=>{if(e.key==='Enter')go()};
};
KX.gorder=function(a,root){
  const words=a.full.replace(/[.!?]$/,'').split(' '),endp=(a.full.match(/[.!?]$/)||[''])[0];
  let pool=kShuf(words.map((w,i)=>({w,i}))),ans=[];
  if(pool.map(x=>x.w).join(' ')===words.join(' '))pool=pool.reverse();
  const draw=()=>{
    root.innerHTML=`<div class="kq">Monte a frase</div><div class="kmut" style="text-align:center">${esc(a.pt)}</div><div class="kline" id="al">${ans.map((x,k)=>`<button class="kchipw" data-a="${k}">${esc(x.w)}</button>`).join('')}</div><div id="pl">${pool.map((x,k)=>`<button class="kchipw" data-p="${k}">${esc(x.w)}</button>`).join('')}</div><button class="kbtn g" id="oc" style="margin-top:14px" ${pool.length?'disabled':''}>Verificar</button>`;
    root.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ans.push(pool.splice(+b.dataset.p,1)[0]);draw()});
    root.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{pool.push(ans.splice(+b.dataset.a,1)[0]);draw()});
    $('#oc').onclick=()=>{
      const got=ans.map(x=>x.w).join(' ')+endp,ok=norm(got)===norm(a.full);
      root.querySelectorAll('button').forEach(x=>x.disabled=true);
      kAnswer(ok,{skill:'gram',right:a.full,speak:a.full});kGAfter(a,ok,'A ordem certa é: '+a.full+' (quem faz → o que faz → o resto).');
    };
  };
  draw();
};
/* ---------- tela das descobertas ---------- */
function kGramHub(){
  kActive(true);
  const G=kGS(),due=kGDue(),nx=kGNext(),dn=kGDone(),ms=kGMast();
  const revActs=due.length||KGR.some(t=>((G.t[t.id]||{}).stars||0)>=1&&kGMiss(t.id)>=2);
  kfull(`<div class="ktop"><button class="kx" id="kgb" aria-label="Voltar">←</button><div style="flex:1;font-size:21px;font-weight:900">🧩 Descobertas de gramática</div></div>
   <div class="kcard"><div class="kmut">Descubra como o inglês funciona! Cada descoberta tem 3 cartões e uns 10 exercícios curtos.</div>
    <div class="kstats" style="margin-top:8px"><div><b>${dn}/${KGR.length}</b><span>descobertas</span></div><div><b>${ms}</b><span>dominadas 💎</span></div><div><b>${G.rev||0}</b><span>revisões</span></div></div></div>
   ${nx?`<button class="kbtn" id="kgn" style="margin:8px 0">▶ ${nx.em} ${esc(nx.t)}</button>`:'<div class="kcard">🏆 Você concluiu todas as descobertas! Faça as revisões para dominar cada uma.</div>'}
   ${revActs?`<button class="kbtn p" id="kgr" style="margin:8px 0">🧠 Revisão de gramática${due.length?' ('+due.length+')':''}</button>`:''}
   <h3 class="kh3">Descobertas</h3>
   ${KGR.map((t,i)=>{const e=G.t[t.id]||{},open=kGOpen(i),st=e.stars||0;
    return `<div class="kunit ${open?'':'lock'}" ${open?`data-gt="${t.id}"`:''}><div class="em" style="background:${t.col}22">${open?t.em:'🔒'}</div><div style="flex:1"><b style="font-size:17px">${esc(t.t)}</b><div class="kmut">${esc(t.pt)}</div>
     <div class="kls"><span class="${st?'d':(open?'n':'')}">${st?'⭐'.repeat(st):(open?'Novo':'🔒')}</span>${e.best?`<span class="d">${e.best}%</span>`:''}${e.b>=3?'<span class="d">💎 dominada</span>':e.b>=1?'<span class="n">falta revisar</span>':''}</div></div></div>`}).join('')}`);
  $('#kgb').onclick=()=>kHome('home');
  if($('#kgn'))$('#kgn').onclick=()=>kGStart(nx.id);
  if($('#kgr'))$('#kgr').onclick=kGReview;
  app.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>kGStart(b.dataset.gt));
}

/* ---------- iniciar e terminar ---------- */
function kGUpdate(id,pct,stars,isRev){
  const e=kGE(id),td=kToday();
  e.n++;e.best=Math.max(e.best||0,pct);if(!isRev)e.stars=Math.max(e.stars||0,stars);
  if(pct>=80){
    if(!e.b){e.b=1}else if(e.last!==td){e.b=Math.min(3,e.b+1)}
    e.due=kAdd(td,kGDAYS[Math.min(4,e.b===1?1:e.b===2?2:3)]);
  }else if(e.b>=1){e.b=Math.max(1,e.b-1);e.due=kAdd(td,1)}
  e.last=td;
  const G=kGS();G.hist.push({d:td,id,pct,rev:!!isRev});if(G.hist.length>300)G.hist.shift();
}
function kGStart(id){
  const tp=kGT(id),i=KGR.indexOf(tp);
  if(!tp)return kGramHub();
  if(!kGOpen(i))return toast('Termine a descoberta anterior primeiro 🙂');
  kGRes={};
  kStart({id:'gram-'+id,title:tp.t,acts:kGLesson(tp),words:[],noLesson:true,review:true},{onDone:res=>{
    const r=kGRes[id]||{ok:0,bad:0},pct=(r.ok+r.bad)?Math.round(r.ok/(r.ok+r.bad)*100):res.pct;
    const stars=pct>=90?3:pct>=75?2:pct>=60?1:0;
    kGUpdate(id,pct,stars,false);
    if(stars>=1){const d=kDay();d.les=(d.les||0)+1}
    kCheckBadges();kSave();kActive(false);
    const nb=(K.newBadges||[]).splice(0),nxt=KGR[i+1]&&kGOpen(i+1)?KGR[i+1]:null;
    kfull(`<div class="kcard" style="text-align:center"><div class="kconf">${stars>=3?'🏆':stars===2?'🎉':stars===1?'👏':'💪'}</div><h2>${stars>=1?'Descoberta concluída!':'Quase lá!'}</h2>
     <div style="font-size:42px;margin:8px 0">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
     <p class="kmut">Acertos: <b>${pct}%</b> · +${res.xp} pontos</p>
     <p class="kmut">${pct>=80?'Muito bem! Para virar 💎 dominada, volte em outro dia: a revisão vai trazer exercícios novos.':'Releia os cartões e tente de novo: você chega lá!'}</p>
     ${nb.length?`<div class="kcard" style="margin:8px 0">🏅 Nova${nb.length>1?'s':''} medalha${nb.length>1?'s':''}: ${nb.map(x=>{const b=KBADGES.find(y=>y.id===x);return b?b.em+' '+esc(b.t):''}).join(' · ')}</div>`:''}
     ${nxt&&stars>=1?`<button class="kbtn g" id="kn" style="margin:6px 0">Próxima: ${nxt.em} ${esc(nxt.t)}</button>`:''}
     <button class="kbtn ${stars<1?'g':'w'}" id="kr" style="margin:6px 0">${stars<1?'Tentar de novo':'Refazer'}</button>
     <button class="kbtn w" id="kh" style="margin:6px 0">Voltar às descobertas</button></div>`);
    if($('#kn'))$('#kn').onclick=()=>kGStart(nxt.id);
    $('#kr').onclick=()=>kGStart(id);$('#kh').onclick=kGramHub;
  }});
}
function kGReview(){
  const acts=kGReviewActs();
  if(!acts.length)return toast('Ainda não há nada para revisar. Faça uma descoberta primeiro 😉');
  kGRes={};
  kStart({id:'gram-rev',title:'Revisão de gramática',acts,words:[],noLesson:true,review:true},{onDone:res=>{
    Object.keys(kGRes).forEach(id=>{const r=kGRes[id],p=Math.round(r.ok/Math.max(1,r.ok+r.bad)*100);kGUpdate(id,p,0,true)});
    const G=kGS();G.rev=(G.rev||0)+1;
    kCheckBadges();kSave();kActive(false);
    kfull(`<div class="kcard" style="text-align:center"><div class="kconf">${res.pct>=80?'🏆':'🎉'}</div><h2>Revisão feita!</h2><p class="kmut">Acertos: <b>${res.pct}%</b> · +${res.xp} pontos</p>
     <p class="kmut">${res.pct>=80?'Ótimo! As descobertas que você acertou ficam mais firmes.':'O que errou volta amanhã para você firmar.'}</p><button class="kbtn g" id="kh">Voltar às descobertas</button></div>`);
    $('#kh').onclick=kGramHub;
  }});
}

/* ---------- integração com o resto do módulo infantil ---------- */
KBADGES.push({id:'gram3',em:'🧩',t:'Detetive da gramática',d:'Concluiu 3 descobertas de gramática'},{id:'gram12',em:'🧠',t:'Mestre da gramática',d:'Concluiu todas as descobertas de gramática'});
const _kGCheck=kCheckBadges;
kCheckBadges=function(){_kGCheck();const n=kGDone();if(n>=3)kBadge('gram3');if(n>=KGR.length)kBadge('gram12')};
if(typeof kSkName!=='undefined')kSkName.gram='Gramática (descobertas)';
const _kGHome=kHome;
kHome=function(tab){if(tab==='gram')return kGramHub();return _kGHome.apply(this,arguments)};
const _kGTiles=kTiles;
kTiles=function(){
  const n=kGDone(),nx=kGNext(),due=kGDue().length;
  const t=`<button class="ktile" data-go="gram" style="grid-column:1/-1;background:linear-gradient(135deg,#ff8fb1,#e8590c)"><span class="ti">🧩</span><b>Descobertas de gramática</b><small>${n}/${KGR.length} concluídas${due?' · 🧠 '+due+' para revisar':nx?' · próxima: '+nx.t:''}</small></button>`;
  return _kGTiles().replace(/<\/div>\s*$/,t+'</div>');
};
const _kGTabHome=kTabHome;
kTabHome=function(){
  const h=_kGTabHome(),due=kGDue().length,nx=kGNext();
  const btn=`<button class="kbtn ${due?'p':'b'}" data-go="gram" style="margin:8px 0">🧩 ${due?'Revisão de gramática ('+due+')':nx?'Descoberta: '+esc(nx.t):'Descobertas de gramática'}</button>`;
  return h.indexOf('<h3 class="kh3">Para hoje</h3>')>=0?h.replace('<h3 class="kh3">Para hoje</h3>',btn+'<h3 class="kh3">Para hoje</h3>'):h+btn;
};

/* área dos pais: progresso de gramática */
function kGramParentCard(){
  const G=K.gram||{t:{},rev:0,hist:[]},done=KGR.filter(t=>((G.t[t.id]||{}).stars||0)>=1).length,ms=KGR.filter(t=>((G.t[t.id]||{}).b||0)>=3).length;
  const hard=KGR.map(t=>({t,m:Object.values((G.t[t.id]||{}).miss||{}).reduce((a,b)=>a+b,0)})).filter(x=>x.m>=1).sort((a,b)=>b.m-a.m).slice(0,3);
  const last=(G.hist||[]).slice(-5).reverse();
  return `<div class="kcard"><b>Gramática: descobertas</b><div class="kmut" style="margin:4px 0">Concluídas: <b>${done}/${KGR.length}</b> · Dominadas: <b>${ms}</b> · Revisões: <b>${G.rev||0}</b></div>
   ${KGR.map(t=>{const e=(G.t[t.id])||{};return `<div class="krow" style="gap:8px;margin:5px 0"><span style="flex:0 0 150px;font-weight:700;font-size:13px">${t.em} ${esc(t.pt)}</span><div class="kbar" style="background:#0002;flex:1"><i style="width:${e.best||0}%"></i></div><span style="flex:0 0 78px;text-align:right;font-size:12px">${e.best?e.best+'%':'—'}${e.b>=3?' 💎':''}</span></div>`}).join('')}
   <div style="margin-top:8px"><b style="font-size:14px">Principais dificuldades:</b> ${hard.length?hard.map(x=>`<span class="tag r" style="margin:2px">${esc(x.t.t)} (${x.m}×)</span>`).join(''):'<span class="kmut">nenhuma no momento</span>'}</div>
   ${last.length?`<div style="margin-top:8px"><b style="font-size:14px">Últimas atividades</b><table>${last.map(h=>{const t=kGT(h.id);return `<tr><td>${kFmtD(h.d)}</td><td>${t?esc(t.t):esc(h.id)}${h.rev?' · revisão':''}</td><td><b>${h.pct}%</b></td></tr>`}).join('')}</table></div>`:''}
   <div class="kmut" style="font-size:12px;margin-top:6px">Uma descoberta só vira “dominada” depois de acertos em dias diferentes, com exercícios novos.</div></div>`;
}
if(typeof kPDashExtra==='function'){const _kGPx=kPDashExtra;kPDashExtra=function(){return kGramParentCard()+_kGPx()}}
