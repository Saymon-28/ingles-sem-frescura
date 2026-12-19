/* v66: no Perfil, ao tocar numa opção (tema, voz, idioma, lembrete…) a tela se redesenha;
   antes ela voltava ao topo e parecia "outra tela". Agora a rolagem é mantida. */
(function(){
  if(typeof perfil!=='function')return;
  const _p=perfil;
  perfil=function(){
    const again=(typeof view!=='undefined'&&view==='perfil');
    const v=again?document.querySelector('.view'):null,y=v?v.scrollTop:0;
    const r=_p.apply(this,arguments);
    if(again&&y>0){const set=()=>{const n=document.querySelector('.view');if(n)n.scrollTop=y};set();requestAnimationFrame(set);setTimeout(set,60)}
    return r;
  };
})();
