/* ============================================================
   FALAS PRÉ-GRAVADAS (v66)
   O iPhone no modo silencioso cala a voz do navegador (speechSynthesis), mas toca arquivos de áudio.
   Por isso as falas das aulas, dos diálogos e do módulo infantil existem como mp3 (pasta audio/, voz neural Kokoro).
   say() procura o mp3 do texto; se não existir (texto novo, IA), usa a voz do aparelho como antes.
   ============================================================ */
(function(){
  if(typeof AUDIO_PACK==='undefined'||typeof say!=='function')return;
  const norm=t=>String(t).replace('...','').replace(/\s+/g,' ').trim();
  function h53(str,seed){seed=seed||0;let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
    h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
    return 4294967296*(2097151&h2)+(h1>>>0)}
  const keyOf=(pack,voice,txt)=>h53(pack+voice+'|'+txt).toString(16);
  window.packKey=(txt,pack,voice)=>keyOf(pack||'L',voice||'af_heart',norm(txt));
  window.packHas=(txt,pack,voice)=>AUDIO_PACK.has(window.packKey(txt,pack,voice));

  /* um único <audio>, "destravado" por um toque, serve a todas as falas */
  const VAU=new Audio();VAU.preload='auto';VAU.setAttribute('playsinline','');
  let SIL=null,unlocked=false,cur=null,tick=null;
  function silent(){if(!SIL){const n=800,b=new Uint8Array(44+n*2),d=new DataView(b.buffer),w=(o,t)=>{for(let i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i)};
    w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,16000,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);
    SIL=URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}return SIL}
  function unlock(){
    if(unlocked||cur)return;
    try{VAU.src=silent();const p=VAU.play();if(p&&p.then)p.then(()=>{unlocked=true;if(!cur)VAU.pause()}).catch(()=>{})}catch(e){}
  }
  ['touchend','click','keydown'].forEach(ev=>addEventListener(ev,unlock,{capture:true,passive:true}));

  function stopPack(){
    if(tick){clearInterval(tick);tick=null}
    if(cur){cur.dead=true;cur=null}
    try{VAU.onended=VAU.onerror=VAU.onplaying=null;VAU.pause()}catch(e){}
  }
  window.packStop=stopPack;
  if('speechSynthesis' in window){
    const oc=speechSynthesis.cancel.bind(speechSynthesis);
    try{speechSynthesis.cancel=function(){stopPack();oc()}}catch(e){}
  }

  /* arquivo -> blob guardado no aparelho (toca offline, sem depender de Range/Service Worker) */
  const blobs=new Map();
  async function clipUrl(k){
    if(blobs.has(k))return blobs.get(k);
    const url='audio/'+k+'.mp3';let resp=null,c=null;
    try{if(window.caches){c=await caches.open('isf-audio');resp=await c.match(url)}}catch(e){}
    if(!resp){
      resp=await fetch(url);if(!resp.ok)throw new Error('http '+resp.status);
      try{if(c)c.put(url,resp.clone())}catch(e){}
    }
    const u=URL.createObjectURL(await resp.blob());blobs.set(k,u);
    if(blobs.size>60){const f=blobs.keys().next().value;try{URL.revokeObjectURL(blobs.get(f))}catch(e){}blobs.delete(f)}
    return u;
  }
  window.packWarm=(txt,pack,voice)=>{const k=window.packKey(txt,pack,voice);if(AUDIO_PACK.has(k))clipUrl(k).catch(()=>{})};

  /* baixa tudo para usar sem internet (Modo voo) */
  window.packPrefetch=async function(onProg){
    const all=[...AUDIO_PACK];let done=0,fail=0,i=0;
    async function worker(){while(i<all.length){const k=all[i++];try{
      const url='audio/'+k+'.mp3',c=await caches.open('isf-audio');if(!(await c.match(url))){const r=await fetch(url);if(!r.ok)throw 0;await c.put(url,r)}}catch(e){fail++}
      done++;if(onProg&&done%40===0)onProg(done,all.length)}}
    await Promise.all([worker(),worker(),worker(),worker()]);if(onProg)onProg(all.length,all.length);return {total:all.length,fail};
  };
  window.packCached=async function(){try{const c=await caches.open('isf-audio');return (await c.keys()).length}catch(e){return 0}};

  /* toca o mp3 da fala; se falhar, chama fb() (voz do aparelho) */
  function playPack(txt,k,pack,rate,hooks,fb){
    try{speechSynthesis.cancel()}catch(e){}
    stopPack();
    const my=cur={dead:false};
    if(!unlocked){try{VAU.src=silent();const p=VAU.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}   // destrava dentro do toque
    const fallback=()=>{if(my.dead)return;stopPack();fb()};
    const finish=()=>{if(my.dead)return;stopPack();hooks&&hooks.onend&&hooks.onend()};
    clipUrl(k).then(u=>{
      if(my.dead)return;
      const base=pack==='D'?.65:.9,pr=Math.max(.5,Math.min(1.6,(rate||.9)/base));
      VAU.onended=finish;VAU.onerror=fallback;
      VAU.onplaying=()=>{if(my.dead||my.started)return;my.started=true;hooks&&hooks.onstart&&hooks.onstart();
        if(hooks&&hooks.onword){const words=txt.split(' '),tot=words.reduce((a,w)=>a+w.length+1,0);let last=-1;
          tick=setInterval(()=>{if(my.dead||!VAU.duration)return;const pg=VAU.currentTime/VAU.duration*tot;let acc=0,idx=0;for(let i=0;i<words.length;i++){acc+=words[i].length+1;if(pg<acc){idx=i;break}idx=i}
            if(idx!==last){last=idx;hooks.onword(idx)}},70)}};
      VAU.src=u;VAU.defaultPlaybackRate=pr;VAU.playbackRate=pr;try{VAU.preservesPitch=true;VAU.webkitPreservesPitch=true}catch(e){}
      const p=VAU.play();if(p&&p.catch)p.catch(fallback);
    }).catch(fallback);
    return true;
  }
  const _say=say;
  say=function(t,lang,rate,hooks){
    stopPack();
    if(!/^en/i.test(lang)||!S.voice||!gesture)return _say.apply(this,arguments);
    const txt=norm(t),pack=(hooks&&hooks.pack)||'L',voice=(hooks&&hooks.vk)||'af_heart',k=keyOf(pack,voice,txt);
    if(!AUDIO_PACK.has(k))return _say.apply(this,arguments);
    return playPack(txt,k,pack,rate,hooks,()=>_say.call(null,t,lang,rate,hooks));
  };
  /* módulo infantil: ksay() tem a sua própria voz */
  if(typeof ksay==='function'){
    const _k=ksay;
    ksay=function(t,rate,onend){
      const txt=norm(t),k=keyOf('L','af_heart',txt);
      if(!AUDIO_PACK.has(k))return _k.apply(this,arguments);
      return playPack(txt,k,'L',rate,{onend},()=>_k.call(null,t,rate,onend));
    };
  }
})();
