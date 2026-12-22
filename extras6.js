/* ============================================================
   EXTRAS 6 (v51): Diálogos lentos — duas ou mais pessoas conversam em
   inglês, devagar, com vozes diferentes, pausas e legenda.
   ============================================================ */
let SL=null;   // estado do player
function slSpeeds(){return [['Muito devagar',.5],['Devagar',.65],['Normal lento',.8]]}
/* iPhone: o botão lateral em modo silencioso (ícone de sino cortado) cala a voz do navegador.
   Pedimos a categoria de áudio "reprodução" e tocamos um áudio mudo em loop enquanto o diálogo roda. */
let SLA=null;
function slAudioOn(){
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{
    if(!SLA){
      const n=8000,b=new Uint8Array(44+n*2),d=new DataView(b.buffer),w=(o,t)=>{for(let i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i)};
      w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
      d.setUint32(24,8000,true);d.setUint32(28,16000,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);
      SLA=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));SLA.loop=true;SLA.setAttribute('playsinline','');
    }
    const p=SLA.play();if(p&&p.catch)p.catch(()=>{});
  }catch(e){}
}
function slAudioOff(){
  try{if(SLA)SLA.pause()}catch(e){}
  try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}
}
function slStop(){slAudioOff();if(SL){SL.tok++;SL.playing=false}if('speechSynthesis' in window)speechSynthesis.cancel();clearTimeout(SL&&SL.t)}
/* ---- nível e trilha de histórias longas (v50) ---- */
/* trilha de diálogos: cada um abre conforme o seu progresso (dias + desempenho) */
const SL_PATH=[{id:'meet',day:0,cefr:'A1'},{id:'airport',day:5,cefr:'A1'},{id:'hotel',day:10,cefr:'A2'},{id:'immig',day:18,cefr:'A2'},{id:'jobint',day:28,cefr:'B1'},{id:'fleet',day:40,cefr:'B1'},{id:'bizmeet',day:50,cefr:'B1'}];
function slDays(){try{return doneDays()}catch(e){return 0}}
function slAvg(){try{const v=Object.values(CS().lessons).filter(x=>x.done&&typeof x.best==='number').map(x=>x.best);return v.length>=3?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null}catch(e){return null}}
function slBonus(){const a=slAvg();return a===null?0:a>=90?3:a<70?-3:0}
function slEff(){return Math.max(0,slDays()+slBonus())}
function slLevel(){const d=slEff();return d<8?'A1':d<28?'A2':'B1'}
function slLevelName(l){return l==='A1'?'Iniciante':l==='A2'?'Básico':'Intermediário'}
function slFullStory(id){
  const f=FULLS[id];
  return {id,title:f.title,titlePt:SL_PT[id]||'',topic:f.title,who:f.who,
    sentences:f.s.map(a=>({en:a[0],pt:a[1],sp:a[2]})),
    words:f.words.map(w=>({en:w[0],pt:w[1]})),chapters:f.ch};
}
/* ---- vozes por falante ---- */
const SL_COL=['#22d3ee','#f59e0b','#a78bfa','#34d399'];
const SL_VF=['af_heart','af_nicole','af_sarah'],SL_VM=['am_michael','am_adam','am_eric'];
function slVk(gender,idx){return (gender==='f'?SL_VF:SL_VM)[idx%3]}
function slVoice(gender,idx){
  if(!S.slMulti){ // padrão seguro: a mesma voz das aulas, só com tom diferente (vozes extras do iPhone podem ficar mudas)
    return {voice:null,pitch:Math.max(.6,Math.min(1.6,(gender==='f'?1.22:.8)+(idx%2?.07:-.05)))};
  }
  const vs=voicesEN(),Fm=/samantha|karen|moira|tessa|allison|ava|susan|victoria|zoe|serena|fiona|kate|joanna|female|woman|nicky|jenny|aria/i,
    Mm=/alex|daniel|fred|tom\b|aaron|evan|nathan|gordon|arthur|oliver|rishi|david|mark|guy|male|\bman\b|ryan/i;
  const pool=vs.filter(v=>(gender==='f'?Fm:Mm).test(v.name)&&!(gender==='f'?Mm:Fm).test(v.name));
  const other=vs.filter(v=>(gender==='f'?Mm:Fm).test(v.name));
  let voice=pool[0]||null,pitch=1;
  if(!voice){ // sem voz do gênero: usa a escolhida e muda o tom
    voice=null;pitch=gender==='f'?1.25:.8;
    if(other.length&&!pool.length&&vs.length>1){const alt=vs.find(v=>!other.includes(v)&&v!==other[0]);if(alt){voice=alt;pitch=gender==='f'?1.2:.85}}
  }
  pitch+=(idx%2?.07:-.05);
  return {voice,pitch:Math.max(.6,Math.min(1.6,pitch))};
}
function slWhoList(st){return Object.keys(st.who||{})}
function slSpeaker(st,s){const k=s.sp||'A',w=(st.who&&st.who[k])||['',''];const idx=Math.max(0,slWhoList(st).indexOf(k));return {k,name:w[0],g:w[1]||'f',idx}}
function slMinutes(st){
  const rate=S.slRate||.65,pause=S.slPause||1.4,n=st.s?st.s.length:st.sentences.length;
  const w=(st.s?st.s.map(a=>a[0]):st.sentences.map(a=>a.en)).join(' ').split(/\s+/).length;
  return Math.max(1,Math.round(w/(150*rate)+n*pause/60));
}
function slScreen(){
  slStop();SL=null;
  const hasAI=!!(S.api&&S.api.url),eff=slEff(),days=slDays(),avg=slAvg(),lv=slLevel();
  S.slDone=S.slDone||{};S.slPos=S.slPos||{};
  const ids=SL_PATH.map(x=>x.id).filter(id=>FULLS[id]);
  const need=id=>SL_PATH.find(x=>x.id===id).day,cefr=id=>SL_PATH.find(x=>x.id===id).cefr;
  const nextId=[...ids].reverse().find(id=>need(id)<=eff&&!S.slDone[id]);
  const row=id=>{const f=FULLS[id],locked=need(id)>eff,pos=S.slPos[id],done=S.slDone[id];
    const who=Object.values(f.who).map(w=>w[0].split(' (')[0]).slice(0,3).join(', ');
    const falta=need(id)-eff;
    const tag=locked?`🔒 abre no Dia ${need(id)}${falta>0?` (faltam ${falta} dia${falta===1?'':'s'} de curso)`:''}`:(done?'✅ ouvido':(pos?`▶ parou na fala ${pos+1}`:(id===nextId?'⭐ próximo para você':'disponível')));
    return `<button class="unit" data-f="${id}" ${locked?'style="opacity:.55"':''}><div class="em">${locked?'🔒':'💬'}</div><div style="flex:1"><h3>${esc(f.title)} <span class="chip" style="font-size:11px;vertical-align:middle">${cefr(id)}</span></h3><small>~${slMinutes(f)} min · ${esc(who)}</small><small style="display:block">${tag}</small></div></button>`};
  shell(`<button class="back" id="b">← Conversa</button><div class="top"><h2>💬 Diálogos lentos</h2></div>
  <div class="card2" style="margin-bottom:10px"><div style="display:flex;align-items:center;gap:10px"><span class="chip" style="font-size:15px">${lv}</span><div style="flex:1"><b>Seu nível: ${slLevelName(lv)}</b><div class="mut small">${days} dia${days===1?'':'s'} de curso concluído${days===1?'':'s'}${avg!==null?` · média dos testes ${avg}%`:''}</div></div></div>
   <p class="mut small" style="margin:8px 0 0">${slBonus()>0?'Seu desempenho está alto: os diálogos abrem 3 dias antes. ':slBonus()<0?'Seus testes estão abaixo de 70%: reforce as aulas para abrir os próximos diálogos. ':''}Os diálogos ficam mais difíceis conforme você avança nas aulas, e os que você abre acompanham o seu nível.${nextId?` <b>Próximo para você:</b> ${esc(FULLS[nextId].title)}.`:''}</p></div>
  <p class="mut small" style="margin:0 4px 10px">Escute <b>duas ou mais pessoas conversando</b> em inglês, <b>devagar</b>, com <b>vozes diferentes</b>, pausas e legenda. Cada diálogo dura cerca de 8 a 10 minutos. Funciona sem internet.</p>
  <div class="list">${ids.map(row).join('')}</div>
  <div class="sec">Diálogo livre sobre o seu tema</div>
  <div class="card2"><p class="mut small" style="margin:0 0 8px">${hasAI?'Escreva qualquer assunto e a IA cria uma conversa entre duas ou mais pessoas, no seu nível ('+slLevel()+'). O diálogo de 10 min leva cerca de 1 minuto para ficar pronto.':'Ligue a IA em Perfil para criar diálogos sobre qualquer assunto.'}</p>
   <input class="tx" id="sltp" placeholder="ex.: comprar um carro, médico, futebol, café…" maxlength="60" ${hasAI?'':'disabled'} style="margin-bottom:8px">
   <div class="row"><button class="btn" id="slgo" ${hasAI?'':'disabled'}>Diálogo de 10 min</button><button class="btn sec2" id="slgo1" ${hasAI?'':'disabled'}>Rápido (2 min)</button></div></div>`,'conv');
  $('#b').onclick=conversa;
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const id=b.dataset.f,f=FULLS[id];
    if(need(id)>eff)return toast('Este diálogo abre no Dia '+need(id)+'. Continue as aulas!');
    slPlayer(slFullStory(id),S.slPos[id]||0)});
  const ask=async(tp,long,g)=>{
    if(!tp)return toast('Escreva o tema primeiro.');
    if(!navigator.onLine)return toast('Sem internet: use um dos diálogos prontos.');
    const btns=[$('#slgo'),$('#slgo1')];btns.forEach(x=>x.disabled=true);
    const call=body=>fetch(S.api.url,{method:'POST',headers:{'Content-Type':'application/json','X-App-Token':S.api.token||''},body:JSON.stringify(Object.assign({topic:tp,level:slLevel(),pt:S.pt||'pt'},body))}).then(async r=>{const d=await r.json().catch(()=>({}));if(!r.ok||!d.sentences)throw new Error(d.error||'erro '+r.status);return d});
    const whoOf=d=>{const w={};(d.speakers||[]).slice(0,4).forEach((x,i)=>{w['ABCD'[i]]=[x.name||('Pessoa '+(i+1)),x.gender==='m'?'m':'f']});if(!Object.keys(w).length){w.A=['Anna','f'];w.B=['Ben','m']}return w};
    try{
      if(!long){g.textContent='A IA está escrevendo…';
        const d=await call({mode:'story'});const who=whoOf(d);
        slPlayer({title:d.title||tp,topic:tp,who,sentences:d.sentences.map(x=>({en:x.en,pt:x.pt,sp:who[x.sp]?x.sp:'A'})),words:d.words||[]});return}
      const P=4;let all=[],words=[],title='',who=null,speakers=null;
      for(let p=1;p<=P;p++){
        g.textContent='Escrevendo parte '+p+' de '+P+'…';
        try{
          const d=await call({mode:'story',part:p,parts:P,count:20,previous:all.slice(-3).map(x=>x.en),speakers});
          if(!who){who=whoOf(d);speakers=d.speakers}
          if(!title)title=d.title||tp;all=all.concat(d.sentences.map(x=>({en:x.en,pt:x.pt,sp:who[x.sp]?x.sp:'A'})));words=words.concat(d.words||[]);
        }catch(e){if(p===1)throw e;toast('Parte '+p+' falhou. Vou usar o que já ficou pronto.');break}
      }
      const n=all.length,k=Math.min(4,Math.max(1,Math.round(n/20)));
      slPlayer({title,topic:tp,who,sentences:all,words:words.slice(0,6),
        chapters:Array.from({length:k},(_,c)=>({start:Math.round(c*n/k),title:'Parte '+(c+1)}))});
    }catch(e){btns.forEach(x=>x.disabled=false);$('#slgo').textContent='Diálogo de 10 min';$('#slgo1').textContent='Rápido (2 min)';toast('Não consegui criar agora ('+String(e.message).slice(0,60)+'). Tente um diálogo pronto.')}
  };
  const g=$('#slgo');if(g)g.onclick=()=>ask($('#sltp').value.trim(),true,g);
  const g1=$('#slgo1');if(g1)g1.onclick=()=>ask($('#sltp').value.trim(),false,g1);
}
/* ---- visual do player (v52): cena com personagens + transcrição estilo legenda ---- */
const SL_PT={meet:'Prazer em conhecer você',airport:'Um dia no aeroporto',hotel:'Fazendo check-in no hotel',immig:'A entrevista de imigração',jobint:'A entrevista de emprego',fleet:'Gestão de frotas com dados',bizmeet:'Conduzindo uma reunião de negócios'};
function slCss(){
  if(document.getElementById('slcss'))return;
  const st=document.createElement('style');st.id='slcss';
  st.textContent=`.slscene{display:flex;justify-content:center;gap:12px;padding:8px 8px 4px;border:1px solid var(--bd,rgba(34,211,238,.25));border-radius:18px;background:linear-gradient(180deg,rgba(34,211,238,.07),transparent);margin-bottom:10px}
.slav{display:flex;flex-direction:column;align-items:center;gap:4px;opacity:.45;transform:scale(.86);transition:all .25s;min-width:60px}
.slav.on{opacity:1;transform:scale(1.08)}
.slhead{position:sticky;top:0;z-index:6;background:var(--bg,#05080d);padding-bottom:2px}
.slav svg{width:58px;height:58px;overflow:visible}
.slav small{font-size:11px;font-weight:700;letter-spacing:.03em;max-width:92px;text-align:center;line-height:1.2}
.slav .mo{transform-origin:50% 50%}
.slav.talk .mo{animation:slmo .28s infinite alternate ease-in-out}
@keyframes slmo{from{transform:scaleY(.35)}to{transform:scaleY(1.25)}}
.slrng{width:100%;margin:6px 0 2px;accent-color:var(--cy,#22d3ee);height:26px}
.sltt{text-align:center;margin:6px 0 2px}.sltt b{display:block;font-size:22px;line-height:1.2}.sltt span{display:block;font-size:16px;color:var(--mut,#8aa0b3);margin-top:2px}
.slch{margin:18px 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--cy,#22d3ee);opacity:.85}
.slrow{padding:10px 10px;margin:2px 0;border-radius:12px;cursor:pointer;opacity:.55;transition:background .2s,opacity .2s;position:relative;border:1px solid transparent}
.slrow.on{opacity:1;background:rgba(34,211,238,.1);border-color:rgba(34,211,238,.35)}
.slrow .slrw{font-size:11px;font-weight:800;letter-spacing:.06em;margin-bottom:3px}
.slrow .slrp{font-size:14px;color:var(--mut,#8aa0b3);line-height:1.3;margin-bottom:2px}
.slrow .slre{font-size:21px;line-height:1.3;font-weight:600}
.slrow .slw{border-radius:5px;padding:0 2px;margin:0 -2px}
.slrow .slw.hl{background:rgba(74,222,128,.85);color:#06210f}
.slrow .slrv{position:absolute;right:6px;top:6px;background:none;border:0;font-size:15px;opacity:.7;padding:4px}
.sl-en .slrp{display:none}.sl-off .slrp{display:none}.sl-off .slre{filter:blur(8px)}
.sl-en .slrow.rev .slrp,.sl-off .slrow.rev .slrp{display:block}.sl-off .slrow.rev .slre{filter:none}
.sl-both .slrv{display:none}
.slbar{position:sticky;bottom:0;z-index:5;padding:10px 0 4px;background:linear-gradient(180deg,transparent,var(--bg,#05080d) 30%)}
`;
  document.head.appendChild(st);
}
function slAvatar(g,col,idx){
  const skin=['#f2c9a0','#d9a577','#f6d7b5','#c68f64'][idx%4],hair=['#3b2416','#1f1a17','#7a4a21','#2b2b3a'][idx%4];
  const hairSvg=g==='f'
    ?`<path d="M14 40 C10 14 28 6 38 6 C48 6 66 14 62 40 C60 52 58 58 56 60 L56 36 C50 30 26 30 20 36 L20 60 C18 58 15 52 14 40Z" fill="${hair}"/>`
    :`<path d="M17 34 C15 14 30 8 38 8 C48 8 62 14 59 34 C56 24 48 20 38 20 C28 20 20 24 17 34Z" fill="${hair}"/>`;
  return `<svg viewBox="0 0 76 76" aria-hidden="true"><rect x="14" y="56" width="48" height="22" rx="10" fill="${col}"/>${hairSvg}<circle cx="38" cy="38" r="19" fill="${skin}"/>${g==='f'?`<path d="M19 34 C22 20 54 20 57 34 C50 28 26 28 19 34Z" fill="${hair}"/>`:''}<circle cx="31" cy="37" r="2.4" fill="#1b1b1b"/><circle cx="45" cy="37" r="2.4" fill="#1b1b1b"/><ellipse class="mo" cx="38" cy="47" rx="5" ry="3" fill="#7a2a2a"/></svg>`;
}
function slPlayer(story,startAt){
  slStop();slCss();
  SL={story,i:Math.min(startAt||0,Math.max(0,story.sentences.length-1)),rate:S.slRate||.65,sub:S.slSub||'both',pause:S.slPause||1.4,playing:false,tok:0,t:null};
  const st=story,N=st.sentences.length,who=st.who||{A:['','f']};
  view='story';
  const keys=slWhoList(st).length?slWhoList(st):['A'];
  const ptTitle=st.titlePt||'';
  const chAt={};(st.chapters||[]).forEach((c,k)=>{chAt[c.start]={k,title:c.title}});
  const rows=st.sentences.map((x,i)=>{
    const sp=slSpeaker(st,x),col=SL_COL[sp.idx%4];
    const ws=x.en.split(/\s+/).map(w=>`<span class="slw">${esc(w)}</span>`).join(' ');
    return (chAt[i]?`<div class="slch" data-chh="${chAt[i].k}">Capítulo ${chAt[i].k+1} · ${esc(chAt[i].title)}</div>`:'')+
      `<div class="slrow" data-r="${i}"><div class="slrw" style="color:${col}">${sp.name?esc((sp.g==='f'?'👩 ':'👨 ')+sp.name.split(' (')[0].toUpperCase()):''}</div><div class="slrp">${esc(x.pt)}</div><div class="slre">${ws}</div><button class="slrv" data-rv="${i}" aria-label="Ver tradução">🌐</button></div>`;
  }).join('');
  full(`<div class="slhead"><div class="q-top"><button class="x" id="slx" aria-label="Sair">✕</button><b style="flex:1;text-align:center;font-size:14px" class="mut">Diálogo lento</b><span class="chip" id="slc">1/${N}</span></div>
   <div class="slscene" id="slscene">${keys.map((k,ix)=>`<div class="slav" data-k="${k}"><div>${slAvatar(who[k]?who[k][1]:'f',SL_COL[ix%4],ix)}</div><small style="color:${SL_COL[ix%4]}">${esc((who[k]?who[k][0]:'').split(' (')[0])}</small></div>`).join('')}</div>
   <input type="range" class="slrng" id="slrng" min="0" max="${N-1}" value="0" aria-label="Posição no diálogo"></div>
   <div class="sltt"><b>${esc(st.title)}</b>${ptTitle?`<span>${esc(ptTitle)}</span>`:''}</div>
   ${st.chapters&&st.chapters.length>1?`<div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0 4px;justify-content:center">${st.chapters.map((c,k)=>`<button class="chip" data-ch="${k}" style="cursor:pointer" title="${esc(c.title)}">${k+1}</button>`).join('')}</div>`:''}
   <div class="seg" id="slsb" style="width:100%;margin:10px 0 6px;display:flex"><button style="flex:1" data-v="both" class="${SL.sub==='both'?'on':''}">Com tradução</button><button style="flex:1" data-v="en" class="${SL.sub==='en'?'on':''}">Só inglês</button><button style="flex:1" data-v="off" class="${SL.sub==='off'?'on':''}">Só áudio</button></div>
   <div id="sltr" class="sl-${SL.sub}">${rows}</div>
   <details style="margin-top:14px"><summary class="mut small" style="cursor:pointer">⚙️ Velocidade e pausa</summary><div class="set" style="margin-top:8px">
    <div class="pfr"><span>Velocidade<small>${slSpeeds().map(x=>x[1]===SL.rate?x[0]:'').join('')}</small></span><span class="seg" id="slsp">${slSpeeds().map(x=>`<button data-v="${x[1]}" class="${x[1]===SL.rate?'on':''}">${x[0].split(' ')[0]}</button>`).join('')}</span></div>
    <div class="pfr"><span>Voz das pessoas<small>${S.slMulti?'Vozes diferentes':'Mesma voz, tons diferentes'}</small></span><span class="seg" id="slvo"><button data-v="0" class="${S.slMulti?'':'on'}">Mesma</button><button data-v="1" class="${S.slMulti?'on':''}">Várias</button></span></div>
    <div class="pfr"><span>Está sem som?<small>Toca uma frase de teste</small></span><button class="btn sec2" id="sltest" style="padding:6px 12px">🔊 Testar</button></div>
    <div class="pfr"><span>Pausa entre falas</span><span class="seg" id="slpa">${[1,1.4,2.5].map(v=>`<button data-v="${v}" class="${SL.pause===v?'on':''}">${v===1?'Curta':v===1.4?'Média':'Longa'}</button>`).join('')}</span></div></div></details>
   ${st.words&&st.words.length?`<div class="sec">Palavras do diálogo</div><div class="card2">${st.words.map(w=>`<div class="mission"><span style="flex:1"><b>${esc(w.en)}</b></span><span class="mut">${esc(w.pt)}</span></div>`).join('')}</div>`:''}
   <div class="slbar"><div class="row"><button class="btn sec2" id="slprev" aria-label="Fala anterior">⏮</button><button class="btn" id="slplay" style="flex:2">▶ Ouvir</button><button class="btn sec2" id="slnext" aria-label="Próxima fala">⏭</button></div></div>`);
  const rowsEl=[...app.querySelectorAll('[data-r]')],avs=[...app.querySelectorAll('.slav')];
  let talking=false;
  const hl=idx=>{const r=rowsEl[SL.i];if(!r)return;const w=r.querySelectorAll('.slw');w.forEach((e,k)=>e.classList.toggle('hl',k===idx))};
  const draw=(scroll)=>{
    const s=st.sentences[SL.i],sp=slSpeaker(st,s);
    rowsEl.forEach((r,k)=>{r.classList.toggle('on',k===SL.i);if(k!==SL.i)r.querySelectorAll('.slw.hl').forEach(e=>e.classList.remove('hl'))});
    avs.forEach(a=>{a.classList.toggle('on',a.dataset.k===sp.k);a.classList.toggle('talk',a.dataset.k===sp.k&&talking)});
    $('#slc').textContent=(SL.i+1)+'/'+N;$('#slrng').value=SL.i;
    if(st.chapters&&st.chapters.length>1){let c=0;st.chapters.forEach((x,k)=>{if(SL.i>=x.start)c=k});
      app.querySelectorAll('[data-ch]').forEach(b=>{const on=+b.dataset.ch===c;b.style.opacity=on?'1':'.55';b.style.outline=on?'1px solid var(--cy,#22d3ee)':'none'})}
    if(st.id){S.slPos=S.slPos||{};S.slPos[st.id]=SL.i;if(SL.done){S.slDone=S.slDone||{};S.slDone[st.id]=true;delete S.slPos[st.id]}if(SL.i%4===0||SL.done)save()}
    $('#slplay').textContent=SL.playing?'⏸ Pausar':(SL.i>=N-1&&SL.done?'↻ Ouvir de novo':'▶ Ouvir');
    if(scroll!==false&&rowsEl[SL.i]&&rowsEl[SL.i].scrollIntoView)rowsEl[SL.i].scrollIntoView({block:'center',behavior:SL.playing?'smooth':'auto'});
  };
  const cancel=()=>{SL.tok++;clearTimeout(SL.t);talking=false;if('speechSynthesis' in window)speechSynthesis.cancel()};
  const speakCur=()=>{
    const my=SL.tok,s=st.sentences[SL.i];
    if(!S.voice){SL.playing=false;draw();return toast('A voz está muda. Ligue em Perfil → Voz da professora.')}
    gesture=true;talking=true;draw();
    try{if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&!(window.packHas&&packHas(s.en,'D',slVk(slSpeaker(st,s).g,slSpeaker(st,s).idx)))&&!sessionStorage.getItem('sl_tip')){sessionStorage.setItem('sl_tip','1');toast('Este diálogo usa a voz do iPhone. No modo silencioso ela fica muda: desligue o silencioso ou aumente o volume.')}}catch(e){}
    const sp=slSpeaker(st,s),vv=slVoice(sp.g,sp.idx);
    const fin=()=>{
      if(!SL||SL.tok!==my||!SL.playing)return;
      talking=false;hl(-1);draw(false);
      SL.t=setTimeout(()=>{
        if(!SL||SL.tok!==my||!SL.playing)return;
        if(SL.i>=N-1){SL.playing=false;SL.done=true;slAudioOff();draw();if(st.next){const nx=st.next();if(nx)setTimeout(()=>{if(SL&&SL.story===st&&SL.done){slPlayer(nx,0);const bt=$('#slplay');if(bt)bt.click()}},1800)}return}
        SL.i++;draw();speakCur();
      },SL.pause*1000);
    };
    let started=false,tries=0;
    const go1=(voice,pitch)=>{
      started=false;
      say(s.en,'en-US',SL.rate,{pack:'D',vk:slVk(sp.g,sp.idx),voice,pitch,onstart:()=>{started=true},onword:i=>{started=true;if(SL&&SL.tok===my)hl(i)},onend:fin});
      setTimeout(()=>{
        if(!SL||SL.tok!==my||!SL.playing||started)return;
        if(tries++<1){speechSynthesis.cancel();S.slMulti=false;go1(null,pitch)}   // a voz escolhida não começou: tenta a voz padrão
        else toast('A voz não começou. Desligue o modo silencioso, aumente o volume e confira Perfil → Voz da professora.');
      },4000);
    };
    try{const nx=st.sentences[SL.i+1];if(nx&&window.packWarm){const ns=slSpeaker(st,nx);packWarm(nx.en,'D',slVk(ns.g,ns.idx))}}catch(e){}
    go1(vv.voice,vv.pitch);
  };
  const play=()=>{if(SL.playing){SL.playing=false;cancel();slAudioOff();draw();return}
    if(SL.done){SL.i=0;SL.done=false}slAudioOn();
    SL.playing=true;SL.tok++;speakCur()};
  const goTo=(i,play2)=>{const was=play2===undefined?SL.playing:play2;cancel();SL.done=false;SL.i=Math.max(0,Math.min(N-1,i));SL.playing=was;draw();if(was)speakCur()};
  $('#slplay').onclick=play;
  $('#slprev').onclick=()=>goTo(SL.i-1);$('#slnext').onclick=()=>goTo(SL.i+1);
  $('#slrng').oninput=e=>{const was=SL.playing;cancel();SL.done=false;SL.i=+e.target.value;SL.playing=was;draw(false)};
  $('#slrng').onchange=e=>{if(SL.playing)speakCur()};
  rowsEl.forEach((r,k)=>r.addEventListener('click',e=>{if(e.target.closest('[data-rv]'))return;goTo(k,true)}));
  app.querySelectorAll('[data-rv]').forEach(b=>b.onclick=e=>{e.stopPropagation();rowsEl[+b.dataset.rv].classList.toggle('rev')});
  app.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>goTo(st.chapters[+b.dataset.ch].start));
  $('#slx').onclick=()=>{slStop();SL=null;slScreen()};
  $('#slsp').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;SL.rate=v;S.slRate=v;save();$('#slsp').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v))};
  $('#slsb').onclick=e=>{const v=e.target.dataset.v;if(!v)return;SL.sub=v;S.slSub=v;save();$('#slsb').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('#sltr').className='sl-'+v;rowsEl.forEach(r=>r.classList.remove('rev'))};
  $('#slvo').onclick=e=>{const v=e.target.dataset.v;if(v===undefined)return;S.slMulti=v==='1';save();$('#slvo').querySelectorAll('button').forEach(b=>b.classList.toggle('on',(b.dataset.v==='1')===S.slMulti))};
  $('#sltest').onclick=()=>{slAudioOn();gesture=true;let ok=false;
    say('Hello! This is a sound test.','en-US',.8,{onstart:()=>{ok=true},onword:()=>{ok=true},onend:()=>{}});
    setTimeout(()=>{slAudioOff();toast(ok?'A voz iniciou. Se você não ouviu: desligue o modo silencioso e aumente o volume.':'A voz não iniciou. Confira Perfil → Voz da professora e as vozes em Ajustes → Acessibilidade → Conteúdo Falado.')},2600)};
  $('#slpa').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;SL.pause=v;S.slPause=v;save();$('#slpa').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v))};
  draw();
}
const _conversa6=conversa;
conversa=function(){_conversa6();
  const m=app.querySelector('.mods');if(!m)return;
  m.insertAdjacentHTML('beforeend',mod('c-sl','mic','Diálogos lentos','Pessoas conversando, devagar'));
  $('#c-sl').onclick=slScreen;
};
const _go6=go;
go=function(t){if(typeof slStop==='function')slStop();return _go6(t)};
