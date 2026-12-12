/* ============================================================
   EXTRAS 6 (v38): Histórias lentas — você escolhe o tema e o app conta
   uma introdução em inglês, devagar, com pausas e legenda.
   ============================================================ */
const STORIES=[
 {id:'work',ic:'💼',t:'Trabalho em equipe',title:'Working Together',s:[
  ['Good teams do not happen by accident.','Boas equipes não surgem por acaso.'],
  ['People work well together when they trust each other.','As pessoas trabalham bem juntas quando confiam umas nas outras.'],
  ['Everyone needs to know their role.','Todos precisam saber o seu papel.'],
  ['Clear goals help the team move in the same direction.','Metas claras ajudam a equipe a seguir na mesma direção.'],
  ['Good communication is more important than long meetings.','Boa comunicação é mais importante do que reuniões longas.'],
  ['When something goes wrong, we talk about the problem, not the person.','Quando algo dá errado, falamos do problema, não da pessoa.'],
  ['A small tip: say thank you when a colleague helps you.','Uma dica simples: agradeça quando um colega ajudar você.'],
  ['Small words can build strong teams.','Pequenas palavras podem construir equipes fortes.']]},
 {id:'airport',ic:'✈️',t:'Viagem de avião',title:'A Day at the Airport',s:[
  ['Airports can feel big and confusing.','Aeroportos podem parecer grandes e confusos.'],
  ['But the steps are always almost the same.','Mas os passos são quase sempre os mesmos.'],
  ['First, you check in and leave your bag.','Primeiro, você faz o check-in e despacha a mala.'],
  ['Then you go through security with your passport and boarding pass.','Depois você passa pela segurança com o passaporte e o cartão de embarque.'],
  ['Next, you look at the screen to find your gate.','Em seguida, você olha o painel para achar o portão.'],
  ['Arrive early, because gates can change.','Chegue cedo, porque os portões podem mudar.'],
  ['If you are lost, you can ask: Excuse me, where is gate twelve?','Se estiver perdido, pergunte: Com licença, onde fica o portão doze?'],
  ['Most people are happy to help.','A maioria das pessoas ajuda com prazer.']]},
 {id:'meeting',ic:'🗓️',t:'Reunião de trabalho',title:'The Meeting',s:[
  ['A good meeting has a clear purpose.','Uma boa reunião tem um objetivo claro.'],
  ['It starts on time, and everyone knows the plan.','Ela começa no horário, e todos conhecem a pauta.'],
  ['First, the leader says why we are here.','Primeiro, quem lidera diz por que estamos ali.'],
  ['Then each person shares a short update.','Depois cada pessoa dá uma atualização curta.'],
  ['If you disagree, you can say: I see it differently.','Se você discordar, pode dizer: Eu vejo de outro jeito.'],
  ['At the end, the team decides the next steps.','No final, a equipe decide os próximos passos.'],
  ['Someone writes the notes and sends them by email.','Alguém escreve a ata e envia por e-mail.'],
  ['Short, clear meetings save everyone’s time.','Reuniões curtas e claras economizam o tempo de todos.']]},
 {id:'fleet',ic:'🚚',t:'Gestão de frotas',title:'Managing a Fleet',s:[
  ['A fleet is a group of vehicles that work for one company.','Uma frota é um grupo de veículos que trabalha para uma empresa.'],
  ['Managing it means knowing where each vehicle is.','Gerenciar significa saber onde cada veículo está.'],
  ['Today, small devices send data in real time.','Hoje, pequenos aparelhos enviam dados em tempo real.'],
  ['The manager can see speed, fuel use, and stops on a screen.','O gestor vê velocidade, consumo e paradas em uma tela.'],
  ['Alerts show problems before they become expensive.','Alertas mostram problemas antes de ficarem caros.'],
  ['For example, harsh braking can mean unsafe driving.','Por exemplo, frenagens bruscas podem indicar direção insegura.'],
  ['With good data, companies save fuel and reduce delays.','Com bons dados, as empresas economizam combustível e reduzem atrasos.'],
  ['Better data means better decisions.','Dados melhores significam decisões melhores.']]},
 {id:'hotel',ic:'🏨',t:'Hotel',title:'Checking In',s:[
  ['After a long trip, a hotel feels like a warm welcome.','Depois de uma longa viagem, um hotel parece uma boa acolhida.'],
  ['At the front desk, you say your name and your reservation.','Na recepção, você diz seu nome e sua reserva.'],
  ['The receptionist asks for your passport.','O recepcionista pede o seu passaporte.'],
  ['Then you receive a key card and your room number.','Depois você recebe um cartão de acesso e o número do quarto.'],
  ['You can ask about breakfast and the wi-fi password.','Você pode perguntar sobre o café da manhã e a senha do wi-fi.'],
  ['If something is wrong, say it politely.','Se algo estiver errado, diga com educação.'],
  ['For example: Excuse me, the air conditioning is not working.','Por exemplo: Com licença, o ar-condicionado não está funcionando.'],
  ['Kind words usually get fast help.','Palavras gentis costumam trazer ajuda rápida.']]},
 {id:'food',ic:'🍽️',t:'Restaurante',title:'Ordering Food',s:[
  ['Eating out is a good way to practice English.','Comer fora é um bom jeito de praticar inglês.'],
  ['The waiter brings the menu and asks about drinks.','O garçom traz o cardápio e pergunta sobre bebidas.'],
  ['You can say: I would like the chicken, please.','Você pode dizer: Eu gostaria do frango, por favor.'],
  ['If you do not understand a word, ask: What is in this dish?','Se não entender uma palavra, pergunte: O que tem neste prato?'],
  ['Many people say they are allergic to something.','Muitas pessoas dizem que têm alergia a alguma coisa.'],
  ['At the end, you ask for the check.','No fim, você pede a conta.'],
  ['In some countries, you also leave a tip.','Em alguns países, você também deixa gorjeta.'],
  ['A simple thank you makes a good meal even better.','Um simples obrigado deixa uma boa refeição ainda melhor.']]},
 {id:'routine',ic:'☀️',t:'Rotina de trabalho',title:'A Normal Workday',s:[
  ['A routine gives your day a shape.','Uma rotina dá forma ao seu dia.'],
  ['Many people wake up early and check their messages.','Muita gente acorda cedo e verifica as mensagens.'],
  ['Then they plan the most important tasks.','Depois planejam as tarefas mais importantes.'],
  ['The morning is often the best time to focus.','A manhã costuma ser o melhor momento para focar.'],
  ['After lunch, people usually have meetings and calls.','Depois do almoço, as pessoas costumam ter reuniões e ligações.'],
  ['Short breaks help you keep your energy.','Pausas curtas ajudam a manter a energia.'],
  ['At the end of the day, write what you did and what is next.','No fim do dia, anote o que fez e o que vem a seguir.'],
  ['A calm routine makes a busy job easier.','Uma rotina calma deixa um trabalho corrido mais fácil.']]},
 {id:'health',ic:'🏃',t:'Saúde e energia',title:'Energy for the Day',s:[
  ['Good energy begins with simple habits.','Boa energia começa com hábitos simples.'],
  ['Sleep is the first one.','O sono é o primeiro deles.'],
  ['Most adults need seven or eight hours every night.','A maioria dos adultos precisa de sete ou oito horas por noite.'],
  ['Water and regular meals also help your mind.','Água e refeições regulares também ajudam a mente.'],
  ['Even a short walk can make you feel better.','Até uma caminhada curta pode fazer você se sentir melhor.'],
  ['When you feel stress, breathe slowly for one minute.','Quando sentir estresse, respire devagar por um minuto.'],
  ['Small changes, repeated every day, make a big difference.','Pequenas mudanças, repetidas todos os dias, fazem grande diferença.'],
  ['Take care of yourself, and your English will improve too.','Cuide de você, e o seu inglês também vai melhorar.']]}
];
let SL=null;   // estado do player
function slSpeeds(){return [['Muito devagar',.5],['Devagar',.65],['Normal lento',.8]]}
function slStop(){if(SL){SL.tok++;SL.playing=false}if('speechSynthesis' in window)speechSynthesis.cancel();clearTimeout(SL&&SL.t)}
function slScreen(){
  slStop();SL=null;
  const hasAI=!!(S.api&&S.api.url);
  shell(`<button class="back" id="b">← Conversa</button><div class="top"><h2>🎧 Histórias lentas</h2></div>
  <p class="mut small" style="margin:0 4px 10px">Escolha um tema. O app conta uma introdução em inglês, <b>devagar e com pausas</b>, com legenda. Funciona sem internet nos temas abaixo.</p>
  <div class="list">${STORIES.map((x,i)=>`<button class="unit" data-i="${i}"><div class="em">${x.ic}</div><div style="flex:1"><h3>${esc(x.t)}</h3><small>${esc(x.title)} · ${x.s.length} frases</small></div></button>`).join('')}</div>
  <div class="sec">Seu próprio tema</div>
  <div class="card2"><p class="mut small" style="margin:0 0 8px">${hasAI?'Escreva qualquer assunto e a IA cria a introdução no seu nível.':'Ligue a IA em Perfil para criar histórias sobre qualquer assunto.'}</p>
   <input class="tx" id="sltp" placeholder="ex.: telemetria de caminhões, futebol, café…" maxlength="60" ${hasAI?'':'disabled'} style="margin-bottom:8px">
   <button class="btn" id="slgo" ${hasAI?'':'disabled'}>Criar história</button></div>`,'conv');
  $('#b').onclick=conversa;
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=STORIES[+b.dataset.i];slPlayer({title:x.title,topic:x.t,sentences:x.s.map(a=>({en:a[0],pt:a[1]})),words:[]})});
  const g=$('#slgo');if(g)g.onclick=async()=>{
    const tp=$('#sltp').value.trim();if(!tp)return toast('Escreva o tema primeiro.');
    if(!navigator.onLine)return toast('Sem internet: use um dos temas prontos.');
    g.disabled=true;g.textContent='A IA está escrevendo…';
    try{
      const r=await fetch(S.api.url,{method:'POST',headers:{'Content-Type':'application/json','X-App-Token':S.api.token||''},body:JSON.stringify({mode:'story',topic:tp,level:S.level||'A2',pt:S.pt||'pt'})});
      const d=await r.json().catch(()=>({}));
      if(!r.ok||!d.sentences)throw new Error(d.error||'erro '+r.status);
      slPlayer({title:d.title||tp,topic:tp,sentences:d.sentences,words:d.words||[]});
    }catch(e){g.disabled=false;g.textContent='Criar história';toast('Não consegui criar agora ('+String(e.message).slice(0,60)+'). Tente um tema pronto.')}
  };
}
function slPlayer(story){
  slStop();
  SL={story,i:0,rate:S.slRate||.65,sub:S.slSub||'both',pause:S.slPause||1.4,playing:false,tok:0,t:null};
  const st=story;
  view='story';
  full(`<div class="q-top"><button class="x" id="slx" aria-label="Sair">✕</button><b style="flex:1;text-align:center">${esc(st.title)}</b><span class="chip" id="slc">1/${st.sentences.length}</span></div>
   <div class="bar" style="margin:8px 0 14px"><i id="slbar" style="width:0"></i></div>
   <div class="card2" style="min-height:190px;display:flex;flex-direction:column;justify-content:center;text-align:center">
    <div id="slen" style="font-size:24px;line-height:1.35;font-weight:700"></div>
    <div id="slpt" class="mut" style="font-size:16px;margin-top:12px"></div></div>
   <div class="row" style="margin:12px 0 4px"><button class="btn sec2" id="slprev">⏮</button><button class="btn" id="slplay" style="flex:2">▶ Ouvir</button><button class="btn sec2" id="slnext">⏭</button></div>
   <button class="btn sec2 sm" id="slrep" style="margin:6px 0">🔁 Repetir esta frase</button>
   <div class="sec">Ajustes</div>
   <div class="set">
    <div class="pfr"><span>Velocidade<small>${slSpeeds().map(x=>x[1]===SL.rate?x[0]:'').join('')}</small></span><span class="seg" id="slsp">${slSpeeds().map(x=>`<button data-v="${x[1]}" class="${x[1]===SL.rate?'on':''}">${x[0].split(' ')[0]}</button>`).join('')}</span></div>
    <div class="pfr"><span>Legenda</span><span class="seg" id="slsb"><button data-v="en" class="${SL.sub==='en'?'on':''}">EN</button><button data-v="both" class="${SL.sub==='both'?'on':''}">EN+PT</button><button data-v="off" class="${SL.sub==='off'?'on':''}">Off</button></span></div>
    <div class="pfr"><span>Pausa entre frases</span><span class="seg" id="slpa">${[1,1.4,2.5].map(v=>`<button data-v="${v}" class="${SL.pause===v?'on':''}">${v===1?'Curta':v===1.4?'Média':'Longa'}</button>`).join('')}</span></div>
   </div>
   ${st.words&&st.words.length?`<div class="sec">Palavras da história</div><div class="card2">${st.words.map(w=>`<div class="mission"><span style="flex:1"><b>${esc(w.en)}</b></span><span class="mut">${esc(w.pt)}</span></div>`).join('')}</div>`:''}`);
  const draw=()=>{
    const s=st.sentences[SL.i];
    $('#slen').textContent=SL.sub==='off'?'· · ·':s.en;
    $('#slpt').textContent=SL.sub==='both'?s.pt:'';
    $('#slc').textContent=(SL.i+1)+'/'+st.sentences.length;
    $('#slbar').style.width=((SL.i+1)/st.sentences.length*100)+'%';
    $('#slplay').textContent=SL.playing?'⏸ Pausar':(SL.i>=st.sentences.length-1&&SL.done?'↻ Ouvir de novo':'▶ Ouvir');
  };
  const speakCur=()=>{
    const my=SL.tok,s=st.sentences[SL.i];
    if(!S.voice){SL.playing=false;draw();return toast('A voz está muda. Ligue em Perfil → Voz da professora.')}
    gesture=true;
    say(s.en,'en-US',SL.rate,{onend:()=>{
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
  $('#slx').onclick=()=>{slStop();SL=null;slScreen()};
  $('#slsp').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;SL.rate=v;S.slRate=v;save();$('#slsp').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v))};
  $('#slsb').onclick=e=>{const v=e.target.dataset.v;if(!v)return;SL.sub=v;S.slSub=v;save();$('#slsb').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));draw()};
  $('#slpa').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;SL.pause=v;S.slPause=v;save();$('#slpa').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===v))};
  draw();
}
const _conversa6=conversa;
conversa=function(){_conversa6();
  const m=app.querySelector('.mods');if(!m)return;
  m.insertAdjacentHTML('beforeend',mod('c-sl','mic','Histórias lentas','Introdução devagar, com legenda'));
  $('#c-sl').onclick=slScreen;
};
const _go6=go;
go=function(t){if(typeof slStop==='function')slStop();return _go6(t)};
