/* ============================================================
   EXTRAS 9 (v72): trilha com 30 diálogos (10 por nível) e
   "Conversas de 20 minutos" nos Cenários: episódios que tocam
   2–3 diálogos seguidos no mesmo player dos Diálogos lentos.
   ============================================================ */
(function(){
/* ---- trilha: cada diálogo abre conforme o curso (dia) ---- */
const P=[
 ['meet',0,'A1'],['family',1,'A1'],['classroom',2,'A1'],['weather',3,'A1'],['cafe',4,'A1'],['market',5,'A1'],['shopping',6,'A1'],['airport',7,'A1'],['directions',8,'A1'],['taxi',9,'A1'],
 ['hotel',10,'A2'],['train',12,'A2'],['immig',14,'A2'],['dinner',16,'A2'],['doctor',18,'A2'],['pharmacy',20,'A2'],['gym',22,'A2'],['apartment',24,'A2'],['bank',26,'A2'],['weekend',27,'A2'],
 ['jobint',28,'B1'],['review',31,'B1'],['network',34,'B1'],['rebook',37,'B1'],['bizmeet',40,'B1'],['negotiate',43,'B1'],['delay',46,'B1'],['fleet',49,'B1'],['complaint',52,'B1'],['techsupport',55,'B1']
];
SL_PATH.length=0;P.forEach(x=>SL_PATH.push({id:x[0],day:x[1],cefr:x[2]}));
Object.assign(SL_PT,{family:'Minha família',classroom:'O primeiro dia de aula',weather:'Falando sobre o tempo',cafe:'Na cafeteria',market:'No mercado',shopping:'Comprando roupas',directions:'Pedindo direções',taxi:'Pegando um táxi',
 train:'Comprando passagens de trem',dinner:'Jantar no restaurante',doctor:'No médico',pharmacy:'Na farmácia',gym:'Entrando na academia',apartment:'Alugando um apartamento',bank:'Abrindo uma conta no banco',weekend:'Planos para o fim de semana',
 negotiate:'Negociando um preço',delay:'Explicando um atraso no projeto',complaint:'Atendendo uma reclamação',review:'A avaliação de desempenho',rebook:'Um voo cancelado',network:'Networking em um evento',techsupport:'Ligando para o suporte técnico'});

/* ---- episódios de cerca de 20 minutos ---- */
const EP=[
 {id:'e1',lv:'A1',ic:'🙂',t:'Conhecendo pessoas',ids:['meet','family','classroom','weather']},
 {id:'e2',lv:'A1',ic:'🧭',t:'Cidade, comida e viagem',ids:['cafe','market','shopping','airport','directions','taxi']},
 {id:'e3',lv:'A2',ic:'🚆',t:'Viagem e jantar',ids:['hotel','train','immig','dinner']},
 {id:'e4',lv:'A2',ic:'🏙️',t:'Saúde, casa e dinheiro',ids:['doctor','pharmacy','gym','apartment','bank','weekend']},
 {id:'e5',lv:'B1',ic:'👔',t:'Carreira e contatos',ids:['jobint','review','network','rebook']},
 {id:'e6',lv:'B1',ic:'💼',t:'Reuniões e negociação',ids:['bizmeet','negotiate','delay']},
 {id:'e7',lv:'B1',ic:'📡',t:'Clientes e tecnologia',ids:['fleet','complaint','techsupport']}
];
window.EPISODES=EP;
const dayOf=id=>{const x=P.find(p=>p[0]===id);return x?x[1]:0};
function epNeed(e){return Math.max.apply(null,e.ids.map(dayOf))}
function epMin(e){try{return e.ids.reduce((a,id)=>a+slMinutes(slFullStory(id)),0)}catch(x){return 20}}
function epDone(e){S.slDone=S.slDone||{};return e.ids.every(id=>S.slDone[id])}
function epPart(e,k){
  const id=e.ids[k],st=slFullStory(id);
  st.title=e.t+' · '+(k+1)+'/'+e.ids.length+': '+st.title;
  if(k<e.ids.length-1)st.next=()=>epPart(e,k+1);
  return st;
}
function epStart(e){
  S.slDone=S.slDone||{};S.slPos=S.slPos||{};
  let k=e.ids.findIndex(id=>!S.slDone[id]);if(k<0)k=0;
  slPlayer(epPart(e,k),S.slPos[e.ids[k]]||0);
}
function epCard(){
  const eff=slEff();
  const row=e=>{const need=epNeed(e),locked=need>eff,done=epDone(e),cnt=e.ids.filter(id=>(S.slDone||{})[id]).length;
    return `<button class="unit ${done?'done':''}" data-ep="${e.id}" style="${locked?'opacity:.55':''}"><div class="em">${locked?'🔒':e.ic}</div><div style="flex:1"><h3>${esc(e.t)} <span class="chip" style="font-size:11px;vertical-align:middle">${e.lv}</span></h3>
      <small>${e.ids.length} diálogos · ~${epMin(e)} min${locked?' · abre no Dia '+need:(done?' · ✅ ouvido':(cnt?' · '+cnt+'/'+e.ids.length+' ouvidos':''))}</small></div></button>`};
  return `<div class="sec">🎧 Conversas de 20 minutos</div>
   <p class="mut" style="margin-top:0">Igual aos Diálogos lentos: duas ou mais pessoas conversam em inglês, devagar, com legenda e áudio. Cada episódio junta vários diálogos do mesmo tema e toca um depois do outro, por cerca de 20 minutos.</p>
   <div class="list" id="epl">${EP.map(row).join('')}</div>
   <p class="mut small" style="margin:8px 0 14px">Quer um só diálogo? Eles estão em Conversa → Diálogos lentos.</p>`;
}
const _situ=situ;
situ=function(){
  _situ();
  try{
    const p=app.querySelector('p.mut');if(!p||document.getElementById('epl'))return;
    p.insertAdjacentHTML('afterend',epCard());
    app.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>{
      const e=EP.find(x=>x.id===b.dataset.ep);
      if(epNeed(e)>slEff())return toast('Este episódio abre no Dia '+epNeed(e)+'. Continue as aulas!');
      epStart(e)});
  }catch(x){}
};
})();
