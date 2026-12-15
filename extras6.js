/* ============================================================
   EXTRAS 6 (v51): Diálogos lentos — duas ou mais pessoas conversam em
   inglês, devagar, com vozes diferentes, pausas e legenda.
   ============================================================ */
let SL=null;   // estado do player
function slSpeeds(){return [['Muito devagar',.5],['Devagar',.65],['Normal lento',.8]]}
function slStop(){if(SL){SL.tok++;SL.playing=false}if('speechSynthesis' in window)speechSynthesis.cancel();clearTimeout(SL&&SL.t)}
/* ---- nível e trilha de histórias longas (v50) ---- */
const SL_UNLOCK={1:0,2:12,3:30};
function slDays(){try{return doneDays()}catch(e){return 0}}
function slTier(){const d=slDays();return d>=SL_UNLOCK[3]?3:d>=SL_UNLOCK[2]?2:1}
function slLevel(){const d=slDays();return d<8?'A1':d<30?'A2':'B1'}
function slTierName(t){return t===1?'Iniciante':t===2?'Intermediário':'Avançado'}
function slFullStory(id){
  const f=FULLS[id];
  return {id,title:f.title,topic:f.title,who:f.who,
    sentences:f.s.map(a=>({en:a[0],pt:a[1],sp:a[2]})),
    words:f.words.map(w=>({en:w[0],pt:w[1]})),chapters:f.ch};
}
/* ---- vozes por falante ---- */
const SL_COL=['#22d3ee','#f59e0b','#a78bfa','#34d399'];
function slVoice(gender,idx){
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
  const hasAI=!!(S.api&&S.api.url),tier=slTier(),days=slDays();
  S.slDone=S.slDone||{};S.slPos=S.slPos||{};
  const ids=Object.keys(FULLS).sort((a,b)=>FULLS[a].tier-FULLS[b].tier);
  const row=id=>{const f=FULLS[id],locked=f.tier>tier,pos=S.slPos[id],done=S.slDone[id];
    const who=Object.values(f.who).map(w=>w[0].split(' (')[0]).slice(0,3).join(', ');
    const tag=locked?`🔒 libera no Dia ${SL_UNLOCK[f.tier]}`:(done?'✅ ouvido':(pos?`▶ parou na fala ${pos+1}`:(f.tier===tier?'⭐ para o seu nível':(f.tier<tier?'revisão':'novo'))));
    return `<button class="unit" data-f="${id}" ${locked?'style="opacity:.55"':''}><div class="em">${locked?'🔒':'💬'}</div><div style="flex:1"><h3>${esc(f.title)}</h3><small>~${slMinutes(f)} min · ${slTierName(f.tier)} · ${esc(who)}</small><small style="display:block">${tag}</small></div></button>`};
  shell(`<button class="back" id="b">← Conversa</button><div class="top"><h2>💬 Diálogos lentos</h2></div>
  <p class="mut small" style="margin:0 4px 10px">Escute <b>duas ou mais pessoas conversando</b> em inglês, <b>devagar</b>, com <b>vozes diferentes</b>, pausas e legenda. Cada diálogo dura cerca de 8 a 10 minutos. Seu nível agora: <b>${slTierName(tier)}</b> (${days} dia${days===1?'':'s'} concluído${days===1?'':'s'}). Novos diálogos abrem conforme você avança nas aulas. Funciona sem internet.</p>
  <div class="list">${ids.map(row).join('')}</div>
  <div class="sec">Diálogo livre sobre o seu tema</div>
  <div class="card2"><p class="mut small" style="margin:0 0 8px">${hasAI?'Escreva qualquer assunto e a IA cria uma conversa entre duas ou mais pessoas, no seu nível ('+slLevel()+'). O diálogo de 10 min leva cerca de 1 minuto para ficar pronto.':'Ligue a IA em Perfil para criar diálogos sobre qualquer assunto.'}</p>
   <input class="tx" id="sltp" placeholder="ex.: comprar um carro, médico, futebol, café…" maxlength="60" ${hasAI?'':'disabled'} style="margin-bottom:8px">
   <div class="row"><button class="btn" id="slgo" ${hasAI?'':'disabled'}>Diálogo de 10 min</button><button class="btn sec2" id="slgo1" ${hasAI?'':'disabled'}>Rápido (2 min)</button></div></div>`,'conv');
  $('#b').onclick=conversa;
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const id=b.dataset.f,f=FULLS[id];
    if(f.tier>tier)return toast('Este diálogo abre no Dia '+SL_UNLOCK[f.tier]+'. Continue as aulas!');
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
function slPlayer(story,startAt){
  slStop();
  SL={story,i:Math.min(startAt||0,Math.max(0,story.sentences.length-1)),rate:S.slRate||.65,sub:S.slSub||'both',pause:S.slPause||1.4,playing:false,tok:0,t:null};
  const st=story;
  view='story';
  full(`<div class="q-top"><button class="x" id="slx" aria-label="Sair">✕</button><b style="flex:1;text-align:center">${esc(st.title)}</b><span class="chip" id="slc">1/${st.sentences.length}</span></div>
   <div class="bar" style="margin:8px 0 8px"><i id="slbar" style="width:0"></i></div>
   ${st.chapters&&st.chapters.length>1?`<div id="slch" class="row" style="gap:6px;flex-wrap:wrap;margin:0 0 8px">${st.chapters.map((c,k)=>`<button class="chip" data-ch="${k}" style="cursor:pointer" title="${esc(c.title)}">${k+1}</button>`).join('')}</div><div id="slchn" class="mut small" style="margin:0 0 8px"></div>`:''}
   <div class="card2" id="slcard" style="min-height:230px;display:flex;flex-direction:column;justify-content:center;text-align:center">
    <div id="slprevl" class="mut" style="font-size:14px;margin-bottom:10px;text-align:left;opacity:.6"></div>
    <div id="slwho" style="font-size:13px;font-weight:700;letter-spacing:.04em;margin-bottom:6px"></div>
    <div id="slen" style="font-size:24px;line-height:1.35;font-weight:700"></div>
    <div id="slpt" class="mut" style="font-size:16px;margin-top:12px"></div></div>
   <div class="row" style="margin:12px 0 4px"><button class="btn sec2" id="slprev">⏮</button><button class="btn" id="slplay" style="flex:2">▶ Ouvir</button><button class="btn sec2" id="slnext">⏭</button></div>
   <button class="btn sec2 sm" id="slrep" style="margin:6px 0">🔁 Repetir esta fala</button>
   <div class="sec">Ajustes</div>
   <div class="set">
    <div class="pfr"><span>Velocidade<small>${slSpeeds().map(x=>x[1]===SL.rate?x[0]:'').join('')}</small></span><span class="seg" id="slsp">${slSpeeds().map(x=>`<button data-v="${x[1]}" class="${x[1]===SL.rate?'on':''}">${x[0].split(' ')[0]}</button>`).join('')}</span></div>
    <div class="pfr"><span>Legenda</span><span class="seg" id="slsb"><button data-v="en" class="${SL.sub==='en'?'on':''}">EN</button><button data-v="both" class="${SL.sub==='both'?'on':''}">EN+PT</button><button data-v="off" class="${SL.sub==='off'?'on':''}">Off</button></span></div>
    <div class="pfr"><span>Pausa entre falas</span><span class="seg" id="slpa">${[1,1.4,2.5].map(v=>`<button data-v="${v}" class="${SL.pause===v?'on':''}">${v===1?'Curta':v===1.4?'Média':'Longa'}</button>`).join('')}</span></div>
   </div>
   ${st.words&&st.words.length?`<div class="sec">Palavras do diálogo</div><div class="card2">${st.words.map(w=>`<div class="mission"><span style="flex:1"><b>${esc(w.en)}</b></span><span class="mut">${esc(w.pt)}</span></div>`).join('')}</div>`:''}`);
  const draw=()=>{
    const s=st.sentences[SL.i];
    const sp=slSpeaker(st,s),col=SL_COL[sp.idx%4];
    const w=$('#slwho');if(w){w.textContent=sp.name?(sp.g==='f'?'👩 ':'👨 ')+sp.name.toUpperCase():'';w.style.color=col}
    const cd=$('#slcard');if(cd){cd.style.borderColor=col;cd.style.alignItems=slWhoList(st).indexOf(sp.k)%2?'flex-end':'flex-start'}
    const pv=SL.i>0?st.sentences[SL.i-1]:null,pl=$('#slprevl');if(pl)pl.textContent=pv&&SL.sub!=='off'?((slSpeaker(st,pv).name.split(' (')[0]||'')+': '+pv.en):'';
    $('#slen').textContent=SL.sub==='off'?'· · ·':s.en;
    $('#slpt').textContent=SL.sub==='both'?s.pt:'';
    $('#slc').textContent=(SL.i+1)+'/'+st.sentences.length;
    if(st.chapters&&st.chapters.length>1){let c=0;st.chapters.forEach((x,k)=>{if(SL.i>=x.start)c=k});
      const e=$('#slchn');if(e)e.textContent='Capítulo '+(c+1)+' de '+st.chapters.length+' · '+st.chapters[c].title;
      app.querySelectorAll('[data-ch]').forEach(b=>{const on=+b.dataset.ch===c;b.style.opacity=on?'1':'.55';b.style.outline=on?'1px solid var(--cy,#22d3ee)':'none'})}
    if(st.id){S.slPos=S.slPos||{};S.slPos[st.id]=SL.i;if(SL.done){S.slDone=S.slDone||{};S.slDone[st.id]=true;delete S.slPos[st.id]}if(SL.i%4===0||SL.done)save()}
    $('#slbar').style.width=((SL.i+1)/st.sentences.length*100)+'%';
    $('#slplay').textContent=SL.playing?'⏸ Pausar':(SL.i>=st.sentences.length-1&&SL.done?'↻ Ouvir de novo':'▶ Ouvir');
  };
  const speakCur=()=>{
    const my=SL.tok,s=st.sentences[SL.i];
    if(!S.voice){SL.playing=false;draw();return toast('A voz está muda. Ligue em Perfil → Voz da professora.')}
    gesture=true;
    const sp=slSpeaker(st,s),vv=slVoice(sp.g,sp.idx);
    say(s.en,'en-US',SL.rate,{voice:vv.voice,pitch:vv.pitch,onend:()=>{
      if(!SL||SL.tok!==my||!SL.playing)return;
      SL.t=setTimeout(()=>{
        if(!SL||SL.tok!==my||!SL.playing)return;
        if(SL.i>=st.sentences.length-1){SL.playing=false;SL.done=true;draw();return}
        SL.i++;draw();speakCur();
      },SL.pause*1000);
    }});
  };
  const play=()=>{if(SL.playing){SL.playing=false;SL.tok++;if('speechSynthesis' in window)speechSynthesis.cancel();clearTimeout(SL.t);draw();return}
    if(SL.done){SL.i=0;SL.done=false}SL.playing=true;SL.tok++;draw();speakCur()};
  const jump=d=>{const was=SL.playing;SL.tok++;clearTimeout(SL.t);if('speechSynthesis' in window)speechSynthesis.cancel();SL.done=false;SL.i=Math.max(0,Math.min(st.sentences.length-1,SL.i+d));SL.playing=was;draw();if(was)speakCur()};
  $('#slplay').onclick=play;
  $('#slprev').onclick=()=>jump(-1);$('#slnext').onclick=()=>jump(1);
  $('#slrep').onclick=()=>{SL.tok++;clearTimeout(SL.t);if('speechSynthesis' in window)speechSynthesis.cancel();SL.playing=true;draw();speakCur()};
  app.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const was=SL.playing;SL.tok++;clearTimeout(SL.t);if('speechSynthesis' in window)speechSynthesis.cancel();SL.done=false;SL.i=st.chapters[+b.dataset.ch].start;draw();if(was){SL.playing=true;SL.tok++;speakCur()}});
  $('#slx').onclick=()=>{slStop();SL=null;slScreen()};
  $('#slsp').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;SL.rate=v;S.slRate=v;save();$('#slsp').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v))};
  $('#slsb').onclick=e=>{const v=e.target.dataset.v;if(!v)return;SL.sub=v;S.slSub=v;save();$('#slsb').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));draw()};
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
