/* ============================================================
   SINCRONIZAÇÃO DO MÓDULO INFANTIL
   O celular da criança (kids.html) envia o PROGRESSO; o celular dos pais envia as METAS,
   recompensas e pagamentos. Cada lado só sobrescreve a parte do outro.
   O servidor (o mesmo da IA) guarda só um resumo, identificado por um código secreto da família.
   ============================================================ */
(function(){
  const PF=['created','days','words','lessons','xp','badges','wfirst','tests','fri','speakN','llog','best','stories','gram']; // criança
  const AF=['child','cfgHist','manual','count','pay','unlockFri'];                                           // pais
  const kid=()=>!!window.KIDS_ONLY;
  const pick=(o,fs)=>{const r={};fs.forEach(f=>{if(o[f]!==undefined)r[f]=o[f]});return r};
  const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return s.length+':'+h};
  const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const b64d=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)))};
  let busy=false,timer=null,applying=false,lastAdmin=null;
  window.KSY={err:'',at:0};

  window.kSyncOn=()=>!!(K&&K.sync&&K.sync.u&&K.sync.c);
  window.kSyncCode=()=>K&&K.sync?'ISF1.'+b64e(JSON.stringify({u:K.sync.u,c:K.sync.c})):'';
  function validSy(o){return o&&typeof o.u==='string'&&/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$))[^\s]*$/.test(o.u)&&typeof o.c==='string'&&/^[A-Za-z0-9_-]{24,64}$/.test(o.c)}
  window.kSyncSet=function(o){
    if(!validSy(o))return false;
    if(!K)kLoad();
    K.sync={u:o.u.replace(/\/+$/,''),c:o.c,tp:0,ta:0,av:0,ph:'',pts:0,kidTs:0};
    lastAdmin=JSON.stringify(pick(K,AF));
    kSave();kSyncSoon(500);return true;
  };
  window.kSyncPair=function(txt){
    txt=String(txt||'').trim();const m=txt.match(/ISF1\.([A-Za-z0-9_-]+)/);if(!m)return false;
    try{return kSyncSet(JSON.parse(b64d(m[1])))}catch(e){return false}
  };
  function newCode(){const a=new Uint8Array(32);crypto.getRandomValues(a);const c='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';return [...a].map(x=>c[x%c.length]).join('')}
  window.kSyncEnable=function(){
    const u=(S&&S.api&&S.api.url||'').trim().replace(/\/+$/,'');
    if(!/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1))/.test(u))return 'Antes, coloque o endereço do servidor em Perfil → Conversa livre (é o mesmo da IA).';
    const d=kDefault();PF.forEach(f=>{K[f]=d[f]});K.weeks={};K.reports={};K.newReport='';
    K.sync={u,c:newCode(),tp:0,ta:0,av:0,ph:'',pts:0,kidTs:0};
    lastAdmin=JSON.stringify(pick(K,AF));K.adminV=Date.now();
    kSave();kSyncSoon(300);return '';
  };
  window.kSyncOff=function(){delete K.sync;kSave()};

  /* salva sem disparar nova sincronização */
  const _save=kSave;
  kSave=function(){
    if(K&&K.sync){
      const aj=JSON.stringify(pick(K,AF));
      if(lastAdmin===null)lastAdmin=aj;
      else if(aj!==lastAdmin){lastAdmin=aj;if(!applying)K.adminV=Date.now()}
    }
    _save.apply(this,arguments);
    if(kSyncOn())kSyncSoon();
  };
  window.kSyncSoon=function(ms){
    if(!kSyncOn())return;
    clearTimeout(timer);timer=setTimeout(()=>kSyncNow(),ms==null?(kid()?12000:3000):ms);
  };

  window.kSyncNow=async function(opts){
    opts=opts||{};
    if(!kSyncOn()||busy)return false;
    if(navigator.onLine===false){KSY.err='sem internet';return false}
    busy=true;KSY.err='';
    try{
      const sy=K.sync,isKid=kid(),body={code:sy.c,want:isKid?['a']:['p','a'],have:{tp:sy.tp||0,ta:sy.ta||0}};
      let ph=null;
      if(isKid){
        const p=pick(K,PF),h=hash(JSON.stringify(p));
        if(h!==sy.ph||opts.force){ph=h;p._ts=h!==sy.ph?Date.now():(sy.pts||Date.now());body.p=p}
      }
      if((K.adminV||0)>(sy.av||0)){body.a=Object.assign({v:K.adminV},pick(K,AF))}
      const txt=JSON.stringify(body),ac=new AbortController(),to=setTimeout(()=>ac.abort(),15000);
      let res;
      try{res=await fetch(sy.u+'/kids',{method:'POST',headers:{'Content-Type':'text/plain'},body:txt,signal:ac.signal,keepalive:!!opts.keep&&txt.length<60000})}
      finally{clearTimeout(to)}
      const r=await res.json().catch(()=>({}));
      if(!res.ok){KSY.err=r.error||('erro '+res.status);busy=false;return false}
      let changed=false;
      sy.tp=r.tp||sy.tp;sy.ta=r.ta||sy.ta;
      if(body.p){sy.ph=ph;sy.pts=body.p._ts}
      if(body.a)sy.av=body.a.v;
      if(r.a&&(+r.a.v||0)>(K.adminV||0)){
        applying=true;AF.forEach(f=>{if(r.a[f]!==undefined)K[f]=r.a[f]});K.adminV=+r.a.v;sy.av=K.adminV;
        lastAdmin=JSON.stringify(pick(K,AF));applying=false;changed=true;
      }
      if(r.p&&!isKid){
        PF.forEach(f=>{if(r.p[f]!==undefined)K[f]=r.p[f]});sy.kidTs=+r.p._ts||0;
        K.weeks={};
        try{Object.keys(K.reports||{}).forEach(ym=>{K.reports[ym]=Object.assign(kMonthStats(ym),{gen:K.reports[ym].gen})})}catch(e){}
        changed=true;
      }
      KSY.at=Date.now();_save.call(null);
      busy=false;
      if(changed&&opts.onChange)opts.onChange();
      return true;
    }catch(e){KSY.err=e&&e.name==='AbortError'?'o servidor demorou':'sem conexão';busy=false;return false}
  };

  /* ---------- texto de status ---------- */
  const ago=t=>{if(!t)return 'ainda não';const m=Math.round((Date.now()-t)/60000);return m<1?'agora há pouco':m<60?'há '+m+' min':m<1440?'há '+Math.round(m/60)+' h':'há '+Math.round(m/1440)+' dia(s)'};
  function statusHtml(){
    if(!kSyncOn())return '';
    const k=K.child.name||'ela';
    return `<div class="kmut" id="ksy" style="font-size:13px;margin:0 2px 8px">🔄 ${KSY.err?`<span style="color:#c0392b">Sem sincronizar (${esc(KSY.err)})</span>`:'Sincronizado '+ago(KSY.at)} · Atividade de ${esc(k)}: ${K.sync.kidTs?ago(K.sync.kidTs):'<b>ainda não chegou</b>'} <button class="kchipw" id="ksyb" style="font-size:12px;padding:2px 8px">Atualizar</button></div>`;
  }
  function bindStatus(rerender){
    const b=document.getElementById('ksyb');
    if(b)b.onclick=async()=>{b.textContent='…';await kSyncNow({onChange:rerender});const s=document.getElementById('ksy');if(s)s.outerHTML=statusHtml();bindStatus(rerender)};
  }

  /* ---------- Área dos pais: barra de status + atualização automática ---------- */
  const _kParent=kParent;
  kParent=function(tab){
    _kParent.apply(this,arguments);
    if(!kSyncOn()||KP.ok<Date.now())return;
    const seg=document.getElementById('kt');
    const rerender=()=>{if(view==='kids'&&['dash','rel','rec'].includes(KP.tab)&&KP.ok>Date.now()&&document.getElementById('ksy'))kParent(KP.tab);else{const s=document.getElementById('ksy');if(s){s.outerHTML=statusHtml();bindStatus(rerender)}}};
    if(seg){seg.insertAdjacentHTML('afterend',statusHtml());bindStatus(rerender)}
    if(!kid()&&Date.now()-(KSY.at||0)>20000)kSyncNow({onChange:rerender});
  };
  setInterval(()=>{
    if(!kSyncOn()||kid())return;
    if(view==='kids'&&typeof KP!=='undefined'&&KP.ok>Date.now()&&['dash','rel','rec'].includes(KP.tab)&&document.getElementById('ksy'))kSyncNow({onChange:()=>{if(['dash','rel','rec'].includes(KP.tab)&&view==='kids'&&KP.ok>Date.now())kParent(KP.tab)}});
  },60000);

  /* ---------- cartão na aba Dados ---------- */
  function card(){
    const on=kSyncOn();
    if(kid()){
      return `<div class="kcard"><b>🔗 Vincular ao celular dos pais</b>
      <p class="kmut" style="margin:4px 0">${on?'✅ Vinculado. O progresso é enviado para os pais acompanharem. '+(KSY.err?'<span style="color:#c0392b">('+esc(KSY.err)+')</span>':'Última sincronização: '+ago(KSY.at)+'.'):'Cole aqui o código de vínculo que os pais enviaram.'}</p>
      ${on?'':`<input class="kf" id="syc" placeholder="Cole o código (começa com ISF1.)"><button class="kbtn g" id="syp" style="margin-top:8px">Vincular</button>`}
      ${on?'<button class="kbtn b" id="syn" style="margin-top:6px">🔄 Sincronizar agora</button>':''}</div>`;
    }
    if(!on)return `<div class="kcard"><b>📡 Acompanhar a evolução dela no seu celular</b>
      <p class="kmut" style="margin:4px 0">Com isto, o progresso que ela faz no celular dela aparece aqui no seu painel, relatórios e recompensas, e as metas que você mudar chegam lá. Só um resumo vai para o seu servidor (o mesmo da IA), protegido por um código secreto da família. Sem login.</p>
      <button class="kbtn g" id="sya">Ativar acompanhamento</button><p class="kmut" id="sym" style="font-size:13px;margin:6px 0 0;color:#c0392b"></p>
      <details style="margin-top:8px"><summary style="font-weight:800">Já tenho um código de vínculo</summary><input class="kf" id="syc" placeholder="Cole o código (ISF1.…)"><button class="kbtn w" id="syp" style="margin-top:6px">Vincular</button></details></div>`;
    return `<div class="kcard"><b>📡 Acompanhamento ativo</b>
      <p class="kmut" style="margin:4px 0">O progresso dela chega aqui. Envie o <b>link</b> abaixo para o celular dela (ele já leva o vínculo). Se ela já instalou o app, use o <b>código de vínculo</b>: na Área dos pais dela, aba Dados, em “Vincular ao celular dos pais”.</p>
      <button class="kbtn b" id="syn" style="margin-top:6px">🔄 Atualizar agora</button>
      <button class="kbtn w" id="syk" style="margin-top:8px">📋 Copiar código de vínculo</button>
      <button class="kbtn w" id="syo" style="margin-top:8px;color:#c0392b">Desativar acompanhamento</button></div>`;
  }
  function bind(){
    const q=id=>document.getElementById(id),re=()=>kParent(KP.tab);
    if(q('sya'))q('sya').onclick=()=>{if((K.xp>0||Object.keys(K.days).length)&&!confirm('Ao ativar, os dados de estudo guardados NESTE celular (testes) são apagados, e o progresso real virá do celular dela. Continuar?'))return;const m=kSyncEnable();if(m){q('sym').textContent=m;return}toast('Acompanhamento ativado ✅');kParent('dados')};
    if(q('syp'))q('syp').onclick=()=>{if(kSyncPair(q('syc').value)){toast('Vinculado ✅');kParent('dados')}else toast('Código inválido. Copie o código inteiro (começa com ISF1.).')};
    if(q('syn'))q('syn').onclick=async()=>{q('syn').textContent='Sincronizando…';await kSyncNow({force:true,onChange:()=>{}});kParent('dados')};
    if(q('syk'))q('syk').onclick=()=>{const c=kSyncCode();try{navigator.clipboard.writeText(c).then(()=>toast('Código copiado ✅'),()=>prompt('Copie o código:',c))}catch(e){prompt('Copie o código:',c)}};
    if(q('syo'))q('syo').onclick=()=>{if(confirm('Desativar o acompanhamento? Os dados deste celular ficam, mas deixam de se atualizar.')){kSyncOff();kParent('dados')}};
    bindStatus(re);
  }
  const _kPDados=kPDados;
  kPDados=function(){const r=_kPDados();return {html:card()+r.html,bind:()=>{bind();r.bind()}}};

  /* ---------- celular da criança: sincroniza em segundo plano ---------- */
  function start(){
    if(!K)kLoad();
    if(K.sync&&lastAdmin===null)lastAdmin=JSON.stringify(pick(K,AF));
    if(!kSyncOn())return;
    kSyncSoon(1500);
  }
  addEventListener('DOMContentLoaded',start);
  document.addEventListener('visibilitychange',()=>{
    if(!kSyncOn())return;
    if(document.hidden){if(kid())kSyncNow({keep:true})}else kSyncNow();
  });
  addEventListener('pagehide',()=>{if(kSyncOn()&&kid())kSyncNow({keep:true})});
  addEventListener('online',()=>{if(kSyncOn())kSyncSoon(1000)});
  setInterval(()=>{if(kSyncOn()&&kid()&&!document.hidden)kSyncNow()},5*60000);
})();
