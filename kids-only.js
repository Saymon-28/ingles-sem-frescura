/* ============================================================
   APP INFANTIL (kids.html) — carregado SÓ na página infantil.
   Sem login: abre direto o módulo da criança. O app dos adultos
   não é alcançável por aqui. Configuração opcional vem no link (#k=...).
   ============================================================ */
(function(){
  if(!window.KIDS_ONLY)return;
  function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)))}
  function importLink(){
    if(kReady())return false;
    const m=(location.hash||'').match(/[#&]k=([^&]+)/);if(!m)return false;
    try{
      const o=JSON.parse(b64d(m[1]));
      if(!o||o.v!==1||!o.p||!o.c)return false;
      const c=o.c;
      K.child={name:String(o.n||'').slice(0,20),av:String(o.a||'🦊').slice(0,4)};
      K.cfgHist=[{from:'2000-01-01',cfg:{dailyMin:+c.dailyMin||20,days:+c.days||5,reward:+c.reward||0,penalty:+c.penalty||0,extras:Array.isArray(c.extras)?c.extras:[],showReward:!!c.showReward}}];
      K.pin=String(o.p);K.salt=String(o.s||'');K.fresh=false;
      kSave();
      if(o.sy&&typeof kSyncSet==='function')kSyncSet(o.sy);
      return true;
    }catch(e){return false}
  }
  /* app já configurado, mas o link novo traz o vínculo com os pais */
  function linkSync(){
    if(!kReady()||K.sync||typeof kSyncSet!=='function')return;
    const m=(location.hash||'').match(/[#&]k=([^&]+)/);if(!m)return;
    try{const o=JSON.parse(b64d(m[1]));if(o&&o.sy)kSyncSet(o.sy)}catch(e){}
  }
  /* aviso para adicionar à tela de início (iPhone) ou instalar (Android) */
  let deferred=null;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;kBanner()});
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function hidden(){try{return localStorage.getItem('isf_kids_inst')==='1'}catch(e){return false}}
  function kBanner(){
    const kd=document.querySelector('.kd');if(!kd||document.getElementById('kinst')||standalone()||hidden())return;
    if(!ios&&!deferred)return;
    const h=`<div class="kcard" id="kinst" style="background:#fff;border:2px dashed #8e5df0"><b>📲 Deixe o app na tela do celular</b>
      <p class="kmut" style="margin:4px 0">${ios?'Toque em <b>Compartilhar</b> <span style="font-size:18px">⬆️</span> e depois em <b>Adicionar à Tela de Início</b>. Assim ele abre como um app de verdade.':'Toque no botão para instalar o app.'}</p>
      ${ios?'':'<button class="kbtn g" id="kinb">Instalar agora</button>'}
      <button class="kbtn w" id="kinx" style="margin-top:6px;font-size:14px;padding:8px">Agora não</button></div>`;
    kd.firstElementChild.insertAdjacentHTML('afterend',h);
    const b=document.getElementById('kinb');if(b)b.onclick=async()=>{try{deferred.prompt();await deferred.userChoice}catch(e){}deferred=null;const x=document.getElementById('kinst');if(x)x.remove()};
    document.getElementById('kinx').onclick=()=>{try{localStorage.setItem('isf_kids_inst','1')}catch(e){}document.getElementById('kinst').remove()};
  }
  function welcome(){
    kfull(`<div class="kcard" style="text-align:center;margin-top:30px"><div style="font-size:64px">👋</div><h2 style="margin:6px 0">Oi! Vamos aprender inglês?</h2>
      <p class="kmut">Antes de começar, um adulto precisa configurar o app (leva 1 minuto).</p>
      <button class="kbtn g" id="kwb" style="margin-top:10px">Configurar (pais)</button></div>`);
    document.getElementById('kwb').onclick=kSetup;
    kBanner();
  }
  function home(){
    if(!K)kLoad();
    importLink();linkSync();
    if(kReady()){kHome();const x=document.getElementById('kexit');if(x)x.style.display='none';kBanner()}
    else welcome();
  }
  /* tudo que levaria ao app dos adultos volta para o início infantil */
  const _kHome=kHome;
  kHome=function(){_kHome.apply(this,arguments);const x=document.getElementById('kexit');if(x)x.style.display='none';kBanner()};
  hoje=home;perfil=home;
  go=function(){kActive(false);KR=null;KP.ok=0;home()};
  document.addEventListener('DOMContentLoaded',()=>{document.title='Inglês Kids'});
})();
