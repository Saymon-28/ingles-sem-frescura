/* ============================================================
   CURSO: programa de 60 dias (a cada 6 aulas, o 7º dia é revisão)
   Cada aula: explicação, exercícios corrigidos na hora, teste final (80%),
   revisão espaçada (dia 0, 1, 3, 7, 15 e 30) e painel de evolução.
   ============================================================ */
const fold=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const tokKey=s=>tk(s).map(x=>x.p.join(' ')).join(' ');
const exactEq=(a,b)=>tokKey(a)===tokKey(b);
const ptEq=(a,b)=>{a=fold(a);b=fold(b);return a===b||(a.length>=5&&b.length>=5&&lev(a,b)<=1)};
const SKN={gram:'Gramática',vocab:'Vocabulário',read:'Leitura',writing:'Escrita',listen:'Compreensão auditiva',speak:'Conversação',pron:'Pronúncia'};
const SKI={gram:'🧩',vocab:'📖',read:'📰',writing:'✍️',listen:'👂',speak:'🗣️',pron:'🎙️'};
KNAME.course='Curso';KTIP.course='Revise no Painel do curso as regras em que você mais erra.';

const PLAN_T=['Nivelamento + verbo to be','Present Simple: afirmativa e 3ª pessoa','Present Simple: negativa e rotina','Do / Does: perguntas e respostas curtas','Artigos, this/that e vocabulário de trabalho','Wh-questions (what, where, when, who, how)','Revisão dos dias 1 a 6',
'Preposições at/in/on e there is/are','Can/can’t e pedidos educados','Aeroporto: check-in e informações','Reunião: apresentação pessoal e da empresa','Present Continuous','Hotel: check-in e problemas','Revisão dos dias 8 a 13',
'Past Simple de to be (was/were)','Past Simple: verbos regulares','Past Simple: verbos irregulares','Past Simple: negativas','Past Simple: perguntas','Expressões de tempo no passado','Revisão dos dias 15 a 20',
'Restaurante: pedir e reclamar','E-mail profissional curto','Contar uma viagem ou experiência','Future com will','Future com going to','Agendar uma reunião','Revisão dos dias 22 a 27',
'Can / could','Should / would','Comparativos','Superlativos','Comparar soluções e preços','Planos e prazos','Revisão dos dias 29 a 34',
'Present Perfect: afirmativa','Present Perfect: negativa e perguntas','For / since','Expressões úteis (looking forward to…)','Experiência profissional','Past Continuous','Revisão dos dias 36 a 41',
'First Conditional','Second Conditional','Although / despite / however','Negociação básica','Past Perfect (introdução)','Telemetria e gestão de frotas: apresentação','Revisão dos dias 43 a 48',
'Reuniões internacionais: frases essenciais','Apresentar resultados comerciais','Negociar valores e prazos','Conversa espontânea em viagens','Resolver problemas em viagens','E-mails profissionais','Revisão dos dias 50 a 55',
'Simulado: reunião internacional','Simulado: apresentação de produto','Simulado: viagem','Avaliação geral e plano do próximo ciclo'];
const weekOf=d=>Math.ceil(d/7);
const isReviewDay=d=>d%7===0&&d<=56;
const WEEKT=['','Ciclo 1: fundamentos do presente','Ciclo 2: lugares, pedidos e Present Continuous','Ciclo 3: passado','Ciclo 4: viagens, e-mail e futuro','Ciclo 5: modais, comparações e planos','Ciclo 6: Present Perfect e Past Continuous','Ciclo 7: condicionais e negociação','Ciclo 8: inglês profissional e viagem','Ciclo 9: simulados e avaliação geral (4 dias)'];
const DAYS=60;
/* ---------- calendário: estudo de segunda a sábado, domingo é descanso ---------- */
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
const parseD=t=>{const [y,m,d]=t.split('-').map(Number);return new Date(y,m-1,d)};
const fmtD=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function nextStudyDate(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());while(x.getDay()===0)x.setDate(x.getDate()+1);return x}
function planStart(){const c=S.cur&&S.cur.start;return c?parseD(c):nextStudyDate(new Date())}
function studyDate(n){const x=planStart();let k=n-1;while(k>0){x.setDate(x.getDate()+1);if(x.getDay()!==0)k--}return x}
const dLabel=d=>WD[d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
const isSunday=()=>new Date().getDay()===0;
function canStudyToday(){return !isSunday()||(S.cur&&S.cur.sunOK===today())}
function scheduledDay(){
  if(!(S.cur&&S.cur.start))return 0;
  const s0=planStart(),t=new Date();t.setHours(0,0,0,0);if(t<s0)return 0;
  let n=0;const x=new Date(s0);while(x<=t){if(x.getDay()!==0)n++;x.setDate(x.getDate()+1)}
  return Math.min(n,DAYS);
}
function restScreen(back,onOK){
  view='lesson';
  full(`<div class="res" style="padding-top:40px"><div class="big">😴</div><h2>Domingo é dia de descanso</h2>
   <p class="mut" style="max-width:420px;margin:10px auto">O seu plano é de segunda a sábado. É no descanso que o cérebro fixa o que você aprendeu. Volte na segunda-feira, e a sua sequência de dias continua.</p>
   <div style="display:grid;gap:10px;margin-top:18px"><button class="btn" id="bk">Voltar</button><button class="lnk" id="so">Quero estudar mesmo assim hoje</button></div></div>`);
  $('#bk').onclick=back||curso;
  $('#so').onclick=()=>{CS().sunOK=today();save();(onOK||back||curso)()};
}

/* ---------- regras: explicação, exemplos e exercício de verificação ---------- */
const RCD={
 'tobe-am':{n:'To be: I am',rule:'Com “I”, o verbo to be é sempre “am”.',why:'Com o sujeito “I” usamos “am”, não “is” nem “are”.',ex:['I am a manager.','I am not late.','Am I in the right room?'],fu:[{q:'I ___ at the airport.',a:['am']},{q:'___ I late for the meeting?',a:['Am']}]},
 'tobe-is':{n:'To be: he / she / it is',rule:'Com he, she, it e com um substantivo no singular, usamos “is”.',why:'Com he, she, it ou um substantivo no singular, o verbo é “is”.',ex:['She is at the airport.','The client is in the hotel.','It is a good price.'],fu:[{q:'My boss ___ in Chile.',a:['is']},{q:'The truck ___ ready.',a:['is']}]},
 'tobe-are':{n:'To be: you / we / they are',rule:'Com you, we, they e com plurais, usamos “are”.',why:'Com you, we, they ou um plural, o verbo é “are”.',ex:['We are in a meeting.','They are my clients.','You are on time.'],fu:[{q:'The clients ___ here.',a:['are']},{q:'We ___ late.',a:['are']}]},
 'tobe-neg':{n:'To be: negativa',rule:'A negativa leva “not” depois do verbo: am not, is not (isn’t), are not (aren’t).',why:'Para negar com to be, coloque “not” depois do verbo.',ex:['He is not tired.','We are not ready.','I am not late.'],fu:[{q:'Torne negativa: She is a manager.',a:['She is not a manager.',"She isn't a manager."]},{q:'Torne negativa: They are late.',a:['They are not late.',"They aren't late."]}]},
 'tobe-q':{n:'To be: perguntas',rule:'Para perguntar, inverta: o verbo to be vem antes do sujeito (Are you…? Is he…?).',why:'Em perguntas com to be, o verbo vai antes do sujeito.',ex:['Are you ready?','Is the gate open?','Are they in the meeting?'],fu:[{q:'Faça pergunta: You are a client.',a:['Are you a client?']},{q:'Faça pergunta: The flight is late.',a:['Is the flight late?']}]},
 'tobe-short':{n:'Respostas curtas com to be',rule:'Em “Yes, I am.” e “No, he isn’t.” o verbo se repete. Na resposta afirmativa não se usa contração (“Yes, I’m” está errado).',why:'A resposta curta repete o verbo to be. Na afirmativa, ele não é contraído.',ex:['Are you ready? — Yes, I am.','Is she here? — No, she isn’t.','Are they late? — Yes, they are.'],fu:[{q:'Is he a manager? — Yes, he ___.',a:['is']},{q:'Are you tired? — No, I ___ not.',a:['am']}]},
 'tobe-agree':{n:'Concordar: I agree',rule:'“Concordar” é um verbo comum: I agree. Não existe “I am agree”.',why:'“Agree” já é um verbo. Não usamos “am” antes dele.',ex:['I agree with you.','She agrees with the price.','We agree on the date.'],fu:[{q:'I ___ with you. (agree / am agree)',a:['agree']}]},
 'tobe-age':{n:'Idade: I am … years old',rule:'Em inglês, a idade usa to be (I am 30 years old), não o verbo ter.',why:'Para falar a idade usamos “to be”, não “have”.',ex:['I am 30 years old.','She is 25 years old.','The truck is five years old.'],fu:[{q:'Complete: I ___ 30 years old.',a:['am']}]},
 'tobe-subject':{n:'O sujeito é obrigatório',rule:'Toda frase em inglês precisa de sujeito: “It is late”, e não “Is late”.',why:'Em inglês não se omite o sujeito. Para “está tarde”, o sujeito é “it”.',ex:['It is late.','It is cold.','It is a good price.'],fu:[{q:'Traduza: Está frio.',a:['It is cold.',"It's cold."]}]},
 'ps-form':{n:'Present Simple: I / you / we / they',rule:'Com I, you, we, they o verbo fica na forma base (work, go, start).',why:'Com I, you, we e they, o verbo não muda: fica na forma base.',ex:['I work in a mine.','We start at eight.','They travel every month.'],fu:[{q:'They ___ (work) in Chile.',a:['work']},{q:'We ___ (start) at eight.',a:['start']}]},
 'ps-3s':{n:'Present Simple: he / she / it + s',rule:'Com he, she, it o verbo ganha -s: work → works, start → starts.',why:'Com he, she, it (ou um sujeito singular), o verbo recebe -s.',ex:['She works in a mine.','He starts at eight.','The system monitors the trucks.'],fu:[{q:'She ___ (work) in Belo Horizonte.',a:['works']},{q:'He ___ (call) the client every day.',a:['calls']}]},
 'ps-3s-es':{n:'Present Simple: -es e verbos especiais',rule:'Verbos terminados em -s, -sh, -ch, -x, -o ganham -es (watches, goes). Consoante + y vira -ies (studies). Have vira has.',why:'Nestes verbos a terminação de he/she/it muda: -es, -ies ou has.',ex:['She watches the screen.','He goes to the office.','My boss has a meeting.'],fu:[{q:'He ___ (go) to the airport.',a:['goes']},{q:'She ___ (have) a new truck.',a:['has']},{q:'It ___ (watch) the route.',a:['watches']}]},
 'ps-freq':{n:'Advérbios de frequência',rule:'Always, usually, often, sometimes e never ficam antes do verbo principal e depois do verbo to be.',why:'O advérbio de frequência vai antes do verbo principal (She always arrives) e depois do to be (He is never late).',ex:['She always arrives early.','I usually drink coffee.','He is never late.'],fu:[{q:'Ordene: always / he / early / arrives',a:['He always arrives early.']}]},
 'ps-neg':{n:'Present Simple: negativa (I / you / we / they)',rule:'A negativa usa do not (don’t) + verbo na forma base.',why:'Para negar com I, you, we, they, use “don’t” (do not) antes do verbo.',ex:['I do not work on Sundays.',"We don't travel in July.",'They do not use the old system.'],fu:[{q:'I ___ work on Sundays.',a:['do not',"don't"]},{q:'We ___ start at nine.',a:['do not',"don't"]}]},
 'ps-neg-3s':{n:'Present Simple: negativa (he / she / it)',rule:'Com he, she, it a negativa usa doesn’t (does not) + verbo base SEM -s: She doesn’t work.',why:'Com he, she, it use “doesn’t” e deixe o verbo principal na forma base, sem -s.',ex:['She does not work on Saturdays.',"He doesn't drive a truck.","The system doesn't stop."],fu:[{q:'She ___ work on Sundays.',a:['does not',"doesn't"]},{q:"He doesn't ___ (like) coffee.",a:['like']}]},
 'ps-q':{n:'Do / Does: perguntas',rule:'Pergunta: Do/Does + sujeito + verbo base? (Do you work here? Does she work here?).',why:'Perguntas no Present Simple começam com Do (I, you, we, they) ou Does (he, she, it).',ex:['Do you work in a mine?','Does he travel a lot?','Do they use telemetry?'],fu:[{q:'___ you speak English?',a:['Do']},{q:'___ she work here?',a:['Does']}]},
 'ps-q-3s':{n:'Does + verbo base',rule:'Depois de does, o verbo volta à forma base: Does she work? (e não “Does she works?”).',why:'O “s” já está no “does”. O verbo principal fica na forma base.',ex:['Does she work here?','Does he go to the office?','Does the system send alerts?'],fu:[{q:'Does she ___ (work) here?',a:['work']},{q:'Does he ___ (travel) a lot?',a:['travel']}]},
 'ps-short':{n:'Respostas curtas com do / does',rule:'“Yes, I do.” / “No, she doesn’t.” Repete do/does, sem o verbo principal.',why:'A resposta curta repete o auxiliar (do/does) e não repete o verbo principal.',ex:['Do you work here? — Yes, I do.','Does he travel? — No, he doesn’t.','Do they use GPS? — Yes, they do.'],fu:[{q:'Does he work here? — Yes, he ___.',a:['does']},{q:"Do they use GPS? — No, they ___.",a:['do not',"don't"]}]},
 'art-a-an':{n:'Artigos a / an',rule:'Use “a” antes de som de consoante (a manager) e “an” antes de som de vogal (an engineer, an hour).',why:'A escolha depende do SOM da palavra seguinte: consoante → a; vogal → an.',ex:['a manager','an engineer','an hour'],fu:[{q:'I am ___ engineer.',a:['an']},{q:'She is ___ manager.',a:['a']}]},
 'art-the':{n:'Artigo the',rule:'Use “the” quando falamos de algo específico ou já mencionado: the client, the truck.',why:'“The” indica algo específico, que quem ouve já sabe qual é.',ex:['The client is here.','I see the truck.','The meeting is at ten.'],fu:[{q:'We have a meeting. ___ meeting starts at nine.',a:['The']}]},
 'art-zero':{n:'Sem artigo',rule:'Para ideias gerais e plurais gerais não se usa artigo: I like coffee. Trucks are expensive.',why:'Ao falar em geral (coffee, trucks), o inglês não usa artigo.',ex:['I like coffee.','Trucks are expensive.','Data is important.'],fu:[{q:'Complete (a / the / –): I like ___ coffee.',a:['–','-','nothing']}]},
 'art-plural':{n:'Plural com -s',rule:'A maioria dos substantivos forma o plural com -s (truck → trucks). Depois de s, sh, ch, x use -es (box → boxes). Consoante + y vira -ies (company → companies).',why:'O plural segue a terminação da palavra: -s, -es ou -ies.',ex:['one truck, two trucks','one box, two boxes','one company, two companies'],fu:[{q:'Plural de company:',a:['companies']},{q:'Plural de box:',a:['boxes']}]},
 'wh-form':{n:'Wh-questions com do / does',rule:'Palavra de pergunta + do/does + sujeito + verbo base: Where do you work? When does she start?',why:'Com verbos comuns, a pergunta com what/where/when/why/how leva do ou does e o verbo fica na forma base.',ex:['Where do you work?','When does the meeting start?','How do they travel?'],fu:[{q:'Where ___ you work?',a:['do']},{q:'When ___ the meeting start?',a:['does']}]},
 'wh-be':{n:'Wh-questions com to be',rule:'Palavra de pergunta + is/are + sujeito: Where is the gate? Who are they?',why:'Quando o verbo da pergunta é to be, não se usa do/does: a palavra de pergunta vem antes de is/are.',ex:['Where is the gate?','Who is your manager?','How much is the contract?'],fu:[{q:'Where ___ the gate?',a:['is']},{q:'Who ___ your clients?',a:['are']}]},
 'wh-words':{n:'Palavras de pergunta',rule:'what = o que · where = onde · when = quando · who = quem · why = por que · how = como · how much = quanto (preço) · how many = quantos.',why:'Cada palavra de pergunta pede um tipo de informação. Escolha pelo que você quer saber.',ex:['What is your name?','When is the flight?','How many trucks do you have?'],fu:[{q:'___ do you work? (onde)',a:['Where']},{q:'___ is your manager? (quem)',a:['Who']}]},
 'this-that':{n:'This / that / these / those',rule:'This/these = perto; that/those = longe. This e that são singulares; these e those são plurais.',why:'A palavra depende da distância (perto/longe) e do número (singular/plural).',ex:['This truck is new.','That gate is open.','These sensors are good.'],fu:[{q:'___ trucks over there are old. (These / Those)',a:['Those']},{q:'___ sensor here is new. (This / That)',a:['This']}]}
};

/* ---------- construtores de exercício ---------- */
const CE={
 mc:(q,o,a,r,why)=>({t:'mc',q,o,a,r,why,sk:'gram'}),
 fill:(q,a,r,why)=>({t:'fill',q,a:[].concat(a),r,why,sk:'gram'}),
 order:(w,a,r)=>({t:'order',w,a:[].concat(a),r,sk:'gram',q:'Monte a frase'}),
 tr:(pt,a,r)=>({t:'tr',q:pt,a:[].concat(a),r,sk:'writing'}),
 voc:(en,pt)=>({t:'voc',q:en,a:[].concat(pt),sk:'vocab'}),
 vocr:(pt,en)=>({t:'vocr',q:pt,a:[].concat(en),sk:'vocab'}),
 match:pairs=>({t:'match',pairs,sk:'vocab'}),
 listen:(en,r)=>({t:'listen',a:[en],say:en,sk:'listen',r}),
 lq:(say,q,o,a)=>({t:'lq',say,q,o,a,sk:'listen'}),
 speak:(en,pt)=>({t:'speak',a:[en],q:pt,sk:'speak'}),
 kw:(text,q,rx,m)=>({t:'kw',text,q,rx,m,sk:'read'}),
 write:(q,need,m,min,r)=>({t:'write',q,need,m,min,r,sk:'writing'})
};
const need=(rx,tip)=>({rx,tip});
const DG=(ex,lv)=>Object.assign(ex,{diag:true,lv});
const tbl=(head,rows)=>`<div class="tbl"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const LESSONS={};
/* ---------- DIA 1 (aula 1): to be + diagnóstico — 90 min ---------- */
LESSONS[1]={n:1,lv:'A1',rules:['tobe-am','tobe-is','tobe-are','tobe-neg','tobe-q','tobe-short','tobe-agree','tobe-age','tobe-subject'],
vocab:[['manager','gerente','MÉ-ni-djer','My manager is in the office.'],['client','cliente','CLAI-ent','The client is happy.'],['meeting','reunião','MI-ting','The meeting is at ten.'],['schedule','agenda; horário','SKÉ-djul','The schedule is full.'],['price','preço','praiss','The price is high.'],['contract','contrato','KÓN-trakt','The contract is ready.'],['fleet','frota','flit','The fleet is new.'],['mine','mina','main','The mine is far.'],['truck','caminhão','trâk','The truck is empty.'],['flight','voo','flait','The flight is late.'],['passport','passaporte','PÉS-port','My passport is here.'],['gate','portão de embarque','gueit','The gate is open.'],['luggage','bagagem','LÂ-guidj','My luggage is heavy.'],['hotel','hotel','rrou-TÉL','The hotel is near.'],['reservation','reserva','rè-zer-VEI-chun','The reservation is for two.'],['delay','atraso','di-LEI','The delay is long.']],
blocks:[
{k:'diag',title:'Nivelamento',min:45,teach:`<h2>Nivelamento</h2><p>Hoje é o dia do <b>nivelamento</b>: antes de ensinar, preciso ver onde você está de verdade. São perguntas de todas as habilidades, do A1 ao B1, e de todos os temas do curso. Depois, no <b>Perfil</b>, o botão <b>Montar aulas futuras</b> ajusta o curso ao seu resultado.</p><ul><li>Pode tocar em <b>Não sei</b> sempre que quiser. É útil para mim e não atrapalha.</li><li>Não consulte nada. Responda do jeito que sabe.</li><li>No final eu mostro o seu nível estimado em cada habilidade.</li></ul><p class="mut small">A fala usa o microfone (ou a digitação, se preferir).</p>`,ex:[
 DG(CE.fill('She ___ (work) in Belo Horizonte.','works','ps-3s'),'A1'),
 DG(CE.fill('___ you speak English?',['Do','Can'],'ps-q'),'A1'),
 DG(CE.fill('Yesterday I ___ (go) to the client.','went',undefined,'“Yesterday” indica passado. O verbo go é irregular: o passado é went, não “goed”.'),'A2'),
 DG(CE.fill('We ___ (be) in São Paulo last week.','were',undefined,'“Last week” indica passado. O passado de be é was (I, he, she, it) e were (we, you, they).'),'A2'),
 DG(CE.fill('___ she like coffee?','Does','ps-q'),'A1'),
 DG(CE.fill('I ___ work on Sundays. (negativa)',['do not',"don't"],'ps-neg'),'A1'),
 DG(CE.fill('I am going ___ travel next month.','to',undefined,'Para falar de planos, usamos be going to + verbo: I am going to travel = eu vou viajar.'),'A2'),
 DG(CE.fill('I have worked here ___ 2019. (for / since)','since',undefined,'Since + ponto de partida no tempo (2019, Monday). For + duração (for three years).'),'B1'),
 DG(CE.fill('If I ___ (have) more time, I would study more.','had',undefined,'Na segunda condicional (situação imaginária), a parte do if usa o passado: If I had… + would + verbo.'),'B1'),
 DG(CE.fill('___ the rain, we went to the mine. (Despite / Although)','Despite',undefined,'Despite vem antes de um substantivo (the rain). Although vem antes de uma frase com sujeito e verbo.'),'B1'),
 DG(CE.fill('When I arrived, the meeting ___ already started. (had / has)','had',undefined,'Past Perfect (had + particípio) mostra uma ação que já tinha acontecido antes de outra no passado: a reunião começou antes de eu chegar.'),'B1'),
 DG(CE.voc('delay','atraso'),'A1'),DG(CE.voc('schedule',['agenda','horario']),'A2'),DG(CE.voc('luggage','bagagem'),'A1'),DG(CE.voc('gate',['portao','portao de embarque']),'A1'),
 DG(CE.voc('deal',['negocio','acordo']),'A2'),DG(CE.voc('fleet','frota'),'A2'),DG(CE.voc('reservation','reserva'),'A1'),DG(CE.voc('customer','cliente'),'A1'),
 Object.assign(DG(CE.kw('Tom works for a mining company in Brazil. Every Monday he has a meeting with his team. Last week he travelled to Chile to meet a new client. The flight was late, but the meeting went well. Next month, he is going to present a new fleet management system.','Where does Tom work? (responda em português ou inglês)',/mining|mineraç|mineracao|mina\b|company|empresa/i,'He works for a mining company.'),'A2'),{}),
 DG(CE.kw('Tom works for a mining company in Brazil. Every Monday he has a meeting with his team. Last week he travelled to Chile to meet a new client. The flight was late, but the meeting went well. Next month, he is going to present a new fleet management system.','What does Tom do on Mondays?',/meet|reuni/i,'He has a meeting with his team.'),'A2'),
 DG(CE.kw('Tom works for a mining company in Brazil. Every Monday he has a meeting with his team. Last week he travelled to Chile to meet a new client. The flight was late, but the meeting went well. Next month, he is going to present a new fleet management system.','What happened to the flight?',/late|delay|atras/i,'It was late.'),'A2'),
 DG(CE.kw('Tom works for a mining company in Brazil. Every Monday he has a meeting with his team. Last week he travelled to Chile to meet a new client. The flight was late, but the meeting went well. Next month, he is going to present a new fleet management system.','What is Tom going to do next month?',/present|apresent|fleet|frota|system|sistema/i,'He is going to present a new fleet management system.'),'B1'),
 DG(CE.write('Escreva 3 frases sobre o seu trabalho (em inglês).',[],'I work in technology. I sell fleet management solutions. My clients are mining companies.',6),'A1'),
 DG(CE.write('Escreva 3 frases sobre o que você fez ontem.',[need(/\b(went|worked|was|were|had|did|met|visited|talked|stayed|arrived|watched|studied|cooked|ate|saw|made|called|started|finished)\b/i,'Use verbos no passado (went, worked, had…)')],'Yesterday I worked all day. I had a meeting with a client. I went home at six.',6),'A2'),
 DG(CE.write('Escreva 2 frases sobre uma viagem que você quer fazer.',[need(/\b(want|would like|going|plan|hope|love)\b/i,'Use want, would like ou going to')],'I want to travel to Canada. I would like to visit Toronto.',5),'A2'),
 DG(CE.listen('The meeting is at ten.'),'A1'),DG(CE.listen('I went to the airport yesterday.'),'A2'),DG(CE.listen('If we had more time, we would visit the client.'),'B1'),
 DG(CE.speak('My name is Ana and I live in Brazil.','Meu nome é Ana e eu moro no Brasil.'),'A1'),DG(CE.speak('Yesterday I went to the market to buy some fruit.','Ontem eu fui ao mercado comprar frutas.'),'A2'),
 /* sondas de gramática por ciclo (usadas para montar as aulas futuras) */
 Object.assign(DG(CE.mc('My brother ___ in a bank.',['work','works','working'],'works'),'A1'),{cyc:1}),
 Object.assign(DG(CE.fill('He ___ not like coffee. (does / do)','does',undefined,'Com he, she e it, a negativa do Present Simple usa does not (doesn’t) + verbo.'),'A1'),{cyc:1}),
 Object.assign(DG(CE.mc('___ is the meeting? At ten o’clock.',['Where','When','Who'],'When'),'A1'),{cyc:1}),
 Object.assign(DG(CE.mc('The meeting is ___ Monday.',['in','on','at'],'on'),'A1'),{cyc:2}),
 Object.assign(DG(CE.fill('I ___ working now. (am / is)','am',undefined,'Present Continuous = verbo to be + verbo com -ing. Com I, usamos am.'),'A1'),{cyc:2}),
 Object.assign(DG(CE.mc('___ you help me, please?',['Can','Do','Are'],'Can'),'A1'),{cyc:2}),
 Object.assign(DG(CE.fill('I ___ at the office yesterday. (was / were)','was',undefined,'O passado de to be é was (I, he, she, it) e were (we, you, they).'),'A2'),{cyc:3}),
 Object.assign(DG(CE.fill('She ___ (visit) the client last week.','visited',undefined,'Verbos regulares ganham -ed no passado: visit → visited.'),'A2'),{cyc:3}),
 Object.assign(DG(CE.mc('We ___ the report yesterday.',['didn’t send','not sent','don’t sent'],'didn’t send'),'A2'),{cyc:3}),
 Object.assign(DG(CE.mc('I think it ___ rain tomorrow.',['will','is','does'],'will'),'A2'),{cyc:4}),
 Object.assign(DG(CE.fill('We are ___ to visit Chile next month. (going / go)','going',undefined,'Planos: be going to + verbo.'),'A2'),{cyc:4}),
 Object.assign(DG(CE.mc('Could we ___ the meeting to Friday?',['move','moving','moved'],'move'),'A2'),{cyc:4}),
 Object.assign(DG(CE.mc('This plan is ___ than the old one.',['cheaper','cheapest','more cheap'],'cheaper'),'A2'),{cyc:5}),
 Object.assign(DG(CE.mc('You ___ check the report before sending it.',['should','did','are'],'should'),'A2'),{cyc:5}),
 Object.assign(DG(CE.fill('It is the ___ route. (best / better)','best',undefined,'Superlativo: the + adjetivo com -est ou most. Good → the best.'),'A2'),{cyc:5}),
 Object.assign(DG(CE.fill('I have lived here ___ 2020. (for / since)','since',undefined,'Since + ponto de partida (2020). For + duração (for five years).'),'B1'),{cyc:6}),
 Object.assign(DG(CE.mc('She ___ the report already.',['has finished','finished','is finish'],'has finished'),'B1'),{cyc:6}),
 Object.assign(DG(CE.mc('I ___ when the call started.',['was driving','drive','have driven'],'was driving'),'B1'),{cyc:6}),
 Object.assign(DG(CE.mc('If it rains, we ___ the meeting.',['will cancel','would cancel','cancelled'],'will cancel'),'B1'),{cyc:7}),
 Object.assign(DG(CE.fill('If I ___ you, I would accept the offer. (were / am)','were',undefined,'Na segunda condicional usamos were para todos os sujeitos: If I were you…'),'B1'),{cyc:7}),
 Object.assign(DG(CE.mc('___ the delay, the client was happy.',['Despite','Although','However'],'Despite'),'B1'),{cyc:7}),
 Object.assign(DG(CE.mc('Sales ___ by 10% last quarter.',['increased','increase','increasing'],'increased'),'B1'),{cyc:8}),
 Object.assign(DG(CE.mc('I would appreciate it if you ___ reply by Friday.',['could','can','will'],'could'),'B1'),{cyc:8}),
 Object.assign(DG(CE.fill('Let’s ___ up. The next steps are clear. (wrap / wrapped)','wrap',undefined,'Fechar uma reunião: Let’s wrap up.'),'B1'),{cyc:8})
]},
{k:'gram',title:'Gramática: verbo to be',min:15,teach:`<h2>Verbo <i>to be</i></h2>
<p><b>Em português:</b> <i>to be</i> significa <b>ser</b> ou <b>estar</b>. Ele liga o sujeito a uma informação: profissão, lugar, estado. Em inglês toda frase precisa de um verbo, e o sujeito nunca some.</p>
<p><b>In English:</b> <i>We use “to be” to say who people are, where they are and how they feel.</i></p>
${tbl(['Sujeito','Afirmativa','Contração','Negativa','Pergunta'],[['I','I <b>am</b>','I’m','I am not','<b>Am</b> I?'],['you','you <b>are</b>','you’re','you are not (aren’t)','<b>Are</b> you?'],['he / she / it','he <b>is</b>','he’s','he is not (isn’t)','<b>Is</b> he?'],['we','we <b>are</b>','we’re','we are not (aren’t)','<b>Are</b> we?'],['they','they <b>are</b>','they’re','they are not (aren’t)','<b>Are</b> they?']])}
<p><b>Regras</b></p><ol><li>O verbo concorda com o sujeito: I <b>am</b>, he <b>is</b>, they <b>are</b>.</li><li>Negativa: <i>not</i> depois do verbo.</li><li>Pergunta: inverta, com o verbo antes do sujeito (You are ready → <b>Are you</b> ready?).</li><li>Resposta curta: <i>Yes, I am.</i> / <i>No, he isn’t.</i> No “yes” não se contrai.</li><li>O sujeito é obrigatório: “está tarde” → <b>It</b> is late.</li></ol>
<p><b>Exemplos traduzidos</b></p><ul><li>I am a project manager. → Eu sou gerente de projetos.</li><li>She is at the airport. → Ela está no aeroporto.</li><li>We are in a meeting. → Estamos em uma reunião.</li><li>They are not late. → Eles não estão atrasados.</li><li>Is the truck ready? → O caminhão está pronto?</li></ul>
<p class="mut small">Erros comuns: “I am agree” ✗ → I agree ✓ · “I have 30 years” ✗ → I am 30 years old ✓.</p>`,ex:[
 CE.mc('I ___ a project manager.',['am','is','are'],'am','tobe-am'),
 CE.fill('She ___ at the airport. (agora)','is','tobe-is'),
 CE.fill('We ___ in a meeting. (agora)','are','tobe-are'),
 CE.mc('The flights ___ late.',['is','are','am'],'are','tobe-are'),
 CE.mc('It ___ a good price.',['am','are','is'],'is','tobe-is'),
 CE.fill('Torne negativa: He is tired.',['He is not tired.',"He isn't tired."],'tobe-neg'),
 CE.fill('Faça pergunta: You are ready.',['Are you ready?'],'tobe-q'),
 CE.fill('Faça pergunta: The gate is open.',['Is the gate open?'],'tobe-q'),
 CE.mc('Are you a manager? — Yes, ___.',['I am',"I'm",'I is'],'I am','tobe-short'),
 CE.mc('Qual frase está correta?',['I am agree.','I agree.',"I'm agree."],'I agree.','tobe-agree'),
 CE.mc('Qual frase está correta?',['I have 30 years.','I am 30 years old.','I am 30 years.'],'I am 30 years old.','tobe-age'),
 CE.tr('Está tarde.',['It is late.',"It's late."],'tobe-subject')
]},
{k:'vocab',title:'Vocabulário: trabalho e viagem',min:10,teach:'vocab',ex:[
 CE.match([['manager','gerente'],['client','cliente'],['meeting','reunião'],['price','preço'],['contract','contrato'],['fleet','frota']]),
 CE.fill('The ___ is at gate twelve. (voo)','flight'),CE.fill('Our ___ has forty trucks. (frota)','fleet'),CE.fill('The ___ is signed. (contrato)','contract'),CE.fill('My ___ is in the bag. (passaporte)','passport'),
 CE.vocr('bagagem','luggage'),CE.vocr('portão de embarque','gate'),CE.vocr('reserva','reservation'),CE.vocr('atraso','delay')
]},
{k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
{k:'review',title:'Revisão e memorização',min:10}
]};
/* ---------- DIA 2: Present Simple, afirmativa e 3ª pessoa — 90 min ---------- */
LESSONS[2]={n:2,lv:'A1',rules:['ps-form','ps-3s','ps-3s-es','ps-freq'],
vocab:[['work','trabalhar','uérk','I work in a mine.'],['start','começar','start','We start at eight.'],['finish','terminar','FI-nich','She finishes at six.'],['travel','viajar','TRÉ-vol','They travel every month.'],['call','ligar','kól','He calls the client.'],['send','enviar','send','I send reports.'],['check','verificar','tchek','She checks the data.'],['meet','encontrar; conhecer','mit','We meet on Mondays.'],['present','apresentar','pri-ZENT','He presents the results.'],['visit','visitar','VI-zit','They visit the mine.'],['drive','dirigir','draiv','He drives a truck.'],['monitor','monitorar','MÓ-ni-tor','The system monitors the fleet.'],['always','sempre','ÓL-ueiz','I always check the data.'],['usually','geralmente','IU-jua-li','She usually arrives early.'],['never','nunca','NÉ-ver','He never misses a meeting.']],
blocks:[
{k:'gram',title:'Gramática: Present Simple',min:15,teach:`<h2>Present Simple: afirmativa</h2>
<p><b>Em português:</b> usamos o Present Simple para <b>rotinas, fatos e hábitos</b>: o que você faz sempre, o que é verdade em geral.</p>
<p><b>In English:</b> <i>We use the Present Simple for routines, habits and facts.</i></p>
${tbl(['Sujeito','Verbo','Exemplo'],[['I / you / we / they','forma base','They <b>work</b> in a mine.'],['he / she / it','base + <b>s</b>','She <b>works</b> in a mine.']])}
<p><b>A grande armadilha: a terceira pessoa (he / she / it)</b></p>
${tbl(['Regra','Exemplo'],[['Maioria dos verbos: + s','work → works · start → starts · call → calls'],['Termina em s, sh, ch, x, o: + es','watch → watches · go → goes · finish → finishes'],['Consoante + y: troque por ies','study → studies · fly → flies'],['Verbo especial','have → <b>has</b>']])}
<p><b>Advérbios de frequência</b> (always, usually, often, sometimes, never) ficam <b>antes do verbo principal</b> e <b>depois do to be</b>: <i>She always arrives early.</i> · <i>He is never late.</i></p>
<p><b>Exemplos traduzidos</b></p><ul><li>I start at eight. → Eu começo às oito.</li><li>He drives a truck. → Ele dirige um caminhão.</li><li>The system monitors the fleet. → O sistema monitora a frota.</li><li>We always check the data. → Nós sempre verificamos os dados.</li></ul>`,ex:[
 CE.mc('She ___ in a mine.',['work','works','working'],'works','ps-3s'),
 CE.fill('I ___ (start) at eight.','start','ps-form'),
 CE.fill('He ___ (go) to the client.','goes','ps-3s-es'),
 CE.fill('The manager ___ (have) a meeting every Monday.','has','ps-3s-es'),
 CE.mc('Qual frase está correta?',['They works here.','They work here.','They is work here.'],'They work here.','ps-form'),
 CE.fill('She ___ (watch) the screen.','watches','ps-3s-es'),
 CE.fill('The system ___ (monitor) the trucks.','monitors','ps-3s'),
 CE.order(['always','she','early','arrives'],'She always arrives early.','ps-freq'),
 CE.mc('Qual frase está correta?',['He never is late.','He is never late.','He is late never.'],'He is never late.','ps-freq'),
 CE.tr('Ela trabalha em uma mina.',['She works in a mine.'],'ps-3s')
]},
{k:'vocab',title:'Vocabulário: verbos do trabalho',min:15,teach:'vocab',ex:[
 CE.match([['work','trabalhar'],['send','enviar'],['visit','visitar'],['drive','dirigir'],['check','verificar'],['finish','terminar']]),
 CE.vocr('trabalhar','work'),CE.vocr('ligar','call'),CE.vocr('enviar','send'),CE.vocr('sempre','always'),CE.vocr('nunca','never'),
 CE.fill('We ___ (meet) on Mondays.','meet','ps-form'),CE.fill('He ___ (drive) a truck.','drives','ps-3s'),CE.fill('I always ___ (check) the data.','check','ps-form'),CE.fill('She ___ (finish) at six.','finishes','ps-3s-es')
]},
{k:'frases',title:'Formação de frases',min:10,teach:`<h2>Formação de frases</h2><p><b>Fórmula:</b> <code>Sujeito + (advérbio) + verbo (+s) + complemento</code></p><ul><li>I <b>work</b> in technology.</li><li>She <b>always checks</b> the data.</li><li>The system <b>sends</b> alerts every day.</li></ul>`,ex:[
 CE.order(['works','my boss','in','a mine'],'My boss works in a mine.','ps-3s'),
 CE.order(['the system','alerts','sends'],'The system sends alerts.','ps-3s'),
 CE.order(['they','visit','every month','the client'],'They visit the client every month.','ps-form'),
 CE.tr('Eu começo às oito.',['I start at eight.','I start at 8.'],'ps-form'),
 CE.tr('Ele dirige um caminhão.',['He drives a truck.'],'ps-3s'),
 CE.tr('Nós sempre verificamos os dados.',['We always check the data.'],'ps-freq'),
 CE.tr('A gerente apresenta os resultados.',['The manager presents the results.'],'ps-3s'),
 CE.write('Escreva 2 frases sobre a sua rotina, com um advérbio de frequência.',[need(/\b(always|usually|sometimes|often|never|every)\b/i,'Use um advérbio de frequência (always, usually…)')],'I always check my emails. I usually have meetings in the morning.',6,'ps-freq')
]},
{k:'listen',title:'Listening',min:10,teach:`<h2>Listening</h2><p>Ouça e escreva. Preste atenção no <b>“s” no fim do verbo</b> (works, starts): é o que você mais precisa ouvir.</p>`,ex:[
 CE.listen('She works in a mine.','ps-3s'),CE.listen('He starts at eight.','ps-3s'),CE.listen('We always check the data.','ps-freq'),CE.listen('The system monitors the fleet every day.','ps-3s'),
 CE.lq('What does your boss do? He manages the fleet. He checks the reports every morning. Does he travel? Yes, he visits the mines every month.','What does he check every morning?',['The reports','The trucks','The mines'],'The reports'),
 CE.lq('What does your boss do? He manages the fleet. He checks the reports every morning. Does he travel? Yes, he visits the mines every month.','How often does he visit the mines?',['Every month','Every day','Never'],'Every month')
]},
{k:'speak',title:'Speaking',min:10,teach:`<h2>Speaking</h2><p>Repita em voz alta. Capriche no som do <b>-s</b> final de <i>works</i>, <i>starts</i>, <i>checks</i>.</p>`,ex:[
 CE.speak('She works in a mine.','Ela trabalha em uma mina.'),CE.speak('He always arrives early.','Ele sempre chega cedo.'),CE.speak('We start at eight.','Nós começamos às oito.'),CE.speak('The system monitors the trucks.','O sistema monitora os caminhões.')
]},
{k:'write',title:'Writing',min:10,teach:`<h2>Writing</h2><p>Escreva usando he/she e lembre do <b>-s</b>. Eu corrijo e explico cada erro.</p>`,ex:[
 CE.write('Descreva a rotina de uma pessoa do seu trabalho em 3 frases (he ou she).',[need(/\b(he|she) [a-z]+s\b/i,'Use he/she + verbo com -s (works, checks…)')],'My manager arrives at eight. He checks the data. He calls the client every day.',8,'ps-3s'),
 CE.write('Escreva 2 frases sobre o que você sempre faz no trabalho.',[need(/\b(always|usually|often|sometimes)\b/i,'Use always, usually, often ou sometimes')],'I always send reports on Fridays. I usually visit clients in the afternoon.',6,'ps-freq')
]},
{k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
{k:'review',title:'Revisão e memorização',min:10}
]};

/* ---------- DIA 3: Present Simple, negativa e rotina — 90 min ---------- */
LESSONS[3]={n:3,lv:'A1',rules:['ps-neg','ps-neg-3s','ps-3s','ps-form'],
vocab:[['wake up','acordar','ueik âp','I wake up at six.'],['have breakfast','tomar café da manhã','rrév BRÉK-fast','She has breakfast at seven.'],['drive to work','ir de carro ao trabalho','draiv tu uérk','He drives to work.'],['answer emails','responder e-mails','ÉN-ser I-meils','I answer emails in the morning.'],['have lunch','almoçar','rrév lânch','We have lunch at noon.'],['attend meetings','participar de reuniões','a-TÉND MI-tings','They attend meetings every day.'],['go home','ir para casa','gôu rrôum','He goes home at six.'],['go to bed','ir dormir','gôu tu béd','I go to bed at eleven.'],['in the morning','de manhã','in dhe MÓR-ning','I work in the morning.'],['at night','à noite','ét náit','She never works at night.'],['on weekends','nos fins de semana','ón UÍ-kends','We don’t work on weekends.'],['every day','todo dia','É-vri dei','I check the data every day.'],['early','cedo','ÉR-li','He arrives early.'],['late','tarde; atrasado','leit','The truck arrives late.']],
blocks:[
{k:'gram',title:'Gramática: negativa',min:15,teach:`<h2>Present Simple: negativa</h2>
<p><b>Em português:</b> para negar, usamos o auxiliar <b>do</b> (I, you, we, they) ou <b>does</b> (he, she, it) com <b>not</b>. O verbo principal volta à <b>forma base</b>, sem -s.</p>
<p><b>In English:</b> <i>We use “do not / does not” before the verb to make a negative sentence.</i></p>
${tbl(['Sujeito','Negativa','Contração'],[['I / you / we / they','do not + verbo base','<b>don’t</b>'],['he / she / it','does not + verbo base','<b>doesn’t</b>']])}
<p><b>Regra de ouro:</b> com <i>doesn’t</i> o verbo <b>perde o -s</b>: She doesn’t work. (e não “She doesn’t works”).</p>
<p><b>Exemplos traduzidos</b></p><ul><li>I don’t work on Sundays. → Eu não trabalho aos domingos.</li><li>She doesn’t drive a truck. → Ela não dirige caminhão.</li><li>We don’t have meetings on Fridays. → Nós não temos reuniões às sextas.</li><li>The system doesn’t stop at night. → O sistema não para à noite.</li></ul>
<p class="mut small">Erro comum: “She don’t work” ✗ → She doesn’t work ✓.</p>`,ex:[
 CE.fill('I ___ work on Sundays.',['do not',"don't"],'ps-neg'),
 CE.fill('She ___ work on Saturdays.',['does not',"doesn't"],'ps-neg-3s'),
 CE.mc('He ___ drive a truck.',["don't","doesn't","isn't"],"doesn't",'ps-neg-3s'),
 CE.mc('Qual frase está correta?',["She doesn't works here.","She doesn't work here.","She don't work here."],"She doesn't work here.",'ps-neg-3s'),
 CE.fill('Torne negativa: We start at nine.',["We don't start at nine.",'We do not start at nine.'],'ps-neg'),
 CE.fill('Torne negativa: He travels every month.',["He doesn't travel every month.",'He does not travel every month.'],'ps-neg-3s'),
 CE.fill('They ___ use the old system. (negativa)',['do not',"don't"],'ps-neg'),
 CE.mc('The system ___ stop at night.',["don't","doesn't",'not'],"doesn't",'ps-neg-3s'),
 CE.tr('Eu não trabalho aos domingos.',["I don't work on Sundays.",'I do not work on Sundays.'],'ps-neg'),
 CE.tr('Ele não dirige caminhão.',["He doesn't drive a truck.",'He does not drive a truck.'],'ps-neg-3s')
]},
{k:'vocab',title:'Vocabulário: rotina diária',min:15,teach:'vocab',ex:[
 CE.match([['wake up','acordar'],['have breakfast','tomar café da manhã'],['answer emails','responder e-mails'],['attend meetings','participar de reuniões'],['go home','ir para casa'],['go to bed','ir dormir']]),
 CE.vocr('acordar','wake up'),CE.vocr('responder e-mails','answer emails'),CE.vocr('ir para casa','go home'),CE.vocr('de manhã','in the morning'),CE.vocr('todo dia','every day'),
 CE.fill('I ___ breakfast at seven. (have)','have','ps-form'),CE.fill('She ___ to bed at eleven. (go)','goes','ps-3s-es'),CE.fill('We ___ meetings every day. (attend)','attend','ps-form'),CE.fill('He ___ emails in the morning. (answer)','answers','ps-3s')
]},
{k:'frases',title:'Formação de frases',min:10,teach:`<h2>Formação de frases</h2><p><b>Negativa:</b> <code>Sujeito + don’t/doesn’t + verbo base + complemento</code></p><ul><li>I <b>don’t</b> work on weekends.</li><li>She <b>doesn’t</b> answer emails at night.</li></ul>`,ex:[
 CE.order(['I',"don't",'on weekends','work'],["I don't work on weekends.",'I do not work on weekends.'],'ps-neg'),
 CE.order(['she',"doesn't",'at night','work'],["She doesn't work at night.",'She does not work at night.'],'ps-neg-3s'),
 CE.order(['the truck','late','arrives','every day'],'The truck arrives late every day.','ps-3s'),
 CE.tr('Nós não temos reuniões às sextas.',["We don't have meetings on Fridays.",'We do not have meetings on Fridays.'],'ps-neg'),
 CE.tr('Ela não responde e-mails à noite.',["She doesn't answer emails at night.",'She does not answer emails at night.'],'ps-neg-3s'),
 CE.tr('Eu acordo às seis.',['I wake up at six.','I wake up at 6.'],'ps-form'),
 CE.write('Escreva 3 frases sobre a sua rotina (uma delas negativa).',[need(/\b(don't|do not|doesn't|does not)\b/i,'Inclua uma frase negativa (don’t / doesn’t)')],"I wake up at six. I answer emails in the morning. I don't work on weekends.",8,'ps-neg')
]},
{k:'listen',title:'Listening',min:10,teach:`<h2>Listening</h2><p>Ouça com atenção ao <b>don’t</b> e <b>doesn’t</b>: soam curtos e rápidos.</p>`,ex:[
 CE.listen('I wake up at six.','ps-form'),CE.listen("She doesn't work on Sundays.",'ps-neg-3s'),CE.listen("We don't have meetings on Fridays.",'ps-neg'),CE.listen('He answers emails in the morning.','ps-3s'),
 CE.lq("Do you work on weekends? No, I don't. I stay at home. And your manager? He doesn't work on Saturdays, but he checks emails.",'What does the manager check on Saturdays?',['Emails','Reports','Trucks'],'Emails'),
 CE.lq("Do you work on weekends? No, I don't. I stay at home. And your manager? He doesn't work on Saturdays, but he checks emails.",'Does the speaker work on weekends?',['No','Yes','Only on Sundays'],'No')
]},
{k:'speak',title:'Speaking',min:10,teach:`<h2>Speaking</h2><p>Treine o som de <b>don’t</b> e <b>doesn’t</b>, curtos e rápidos: “dôunt” e “DÂ-zent”.</p>`,ex:[
 CE.speak("I don't work on Sundays.",'Eu não trabalho aos domingos.'),CE.speak("She doesn't drive a truck.",'Ela não dirige caminhão.'),CE.speak('I wake up at six.','Eu acordo às seis.'),CE.speak("We don't have meetings on Fridays.",'Nós não temos reuniões às sextas.')
]},
{k:'write',title:'Writing',min:10,teach:`<h2>Writing</h2><p>Escreva sobre rotinas e sobre o que você <b>não</b> faz. Atenção ao <i>doesn’t</i> + verbo sem -s.</p>`,ex:[
 CE.write('Escreva 3 frases sobre a rotina de uma pessoa (he/she), com pelo menos uma negativa.',[need(/\b(doesn't|does not)\b/i,'Use doesn’t ou does not')],"My manager wakes up at six. He doesn't work on Sundays. He checks emails every morning.",8,'ps-neg-3s'),
 CE.write('Escreva 2 frases sobre o que você não faz nos fins de semana.',[need(/\b(don't|do not)\b/i,'Use don’t ou do not')],"I don't answer emails on weekends. I don't go to the office on Sundays.",6,'ps-neg')
]},
{k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
{k:'review',title:'Revisão e memorização',min:10}
]};
/* ---------- DIA 4: Do / Does, perguntas e respostas curtas — 90 min ---------- */
LESSONS[4]={n:4,lv:'A1',rules:['ps-q','ps-q-3s','ps-short','ps-neg'],
vocab:[['speak','falar','spik','Do you speak English?'],['use','usar','iuz','We use GPS.'],['need','precisar','nid','Do you need help?'],['want','querer','uónt','I want a new truck.'],['like','gostar','laik','Does he like the price?'],['know','saber; conhecer','nôu','Do you know the client?'],['understand','entender','an-der-STÉND','I understand the contract.'],['help','ajudar','rrélp','Can you help me?'],['ask','perguntar; pedir','ésk','I ask many questions.'],['answer','responder','ÉN-ser','She answers the phone.'],['how often','com que frequência','rráu Ó-fen','How often do you travel?'],['a lot','muito','a lót','He travels a lot.'],['together','juntos','tu-GUÉ-dher','We work together.'],['alone','sozinho','a-LÔUN','I work alone.']],
blocks:[
{k:'gram',title:'Gramática: perguntas com do / does',min:15,teach:`<h2>Do / Does: perguntas</h2>
<p><b>Em português:</b> no Present Simple, a pergunta começa com <b>Do</b> (I, you, we, they) ou <b>Does</b> (he, she, it), seguido do sujeito e do <b>verbo na forma base</b>.</p>
<p><b>In English:</b> <i>We use “do” or “does” to start a question in the Present Simple.</i></p>
${tbl(['Sujeito','Pergunta','Resposta curta'],[['I / you / we / they','<b>Do</b> you work here?','Yes, I <b>do</b>. / No, I <b>don’t</b>.'],['he / she / it','<b>Does</b> she work here?','Yes, she <b>does</b>. / No, she <b>doesn’t</b>.']])}
<p><b>Regras</b></p><ol><li>Pergunta = <code>Do/Does + sujeito + verbo base + ?</code></li><li>Depois de <b>does</b> o verbo fica na base: <i>Does she <b>work</b>?</i> (e não “works”).</li><li>Na resposta curta, repete-se do/does e <b>não</b> o verbo principal.</li></ol>
<p><b>Exemplos traduzidos</b></p><ul><li>Do you work in a mine? → Você trabalha em uma mina?</li><li>Does he travel a lot? → Ele viaja muito?</li><li>Do they use telemetry? → Eles usam telemetria?</li><li>Does the system send alerts? → O sistema envia alertas?</li></ul>
<p class="mut small">Erros comuns: “Does she works?” ✗ → Does she work? ✓ · “You speak English?” (sem do) é informal; prefira Do you speak English?</p>`,ex:[
 CE.mc('___ you work in a mine?',['Do','Does','Are'],'Do','ps-q'),
 CE.mc('___ she work here?',['Do','Does','Is'],'Does','ps-q'),
 CE.fill('Faça pergunta: You travel a lot.',['Do you travel a lot?'],'ps-q'),
 CE.fill('Faça pergunta: He drives a truck.',['Does he drive a truck?'],'ps-q-3s'),
 CE.mc('Qual frase está correta?',['Does she works here?','Does she work here?','Do she work here?'],'Does she work here?','ps-q-3s'),
 CE.mc('Does he work here? — Yes, he ___.',['does','is','works'],'does','ps-short'),
 CE.fill('Do they use telemetry? — No, they ___.',['do not',"don't"],'ps-short'),
 CE.fill('Faça pergunta: The system sends alerts.',['Does the system send alerts?'],'ps-q-3s'),
 CE.order(['you','in','work','a mine','do'],'Do you work in a mine?','ps-q'),
 CE.tr('Você fala inglês?',['Do you speak English?'],'ps-q'),
 CE.tr('Ele trabalha aqui?',['Does he work here?'],'ps-q-3s')
]},
{k:'vocab',title:'Vocabulário: verbos e perguntas',min:15,teach:'vocab',ex:[
 CE.match([['speak','falar'],['use','usar'],['need','precisar'],['want','querer'],['understand','entender'],['help','ajudar']]),
 CE.vocr('falar','speak'),CE.vocr('usar','use'),CE.vocr('precisar','need'),CE.vocr('entender','understand'),CE.vocr('com que frequência','how often'),
 CE.fill('Do you ___ help? (need)','need','ps-q'),CE.fill('Does she ___ English? (speak)','speak','ps-q-3s'),CE.fill('___ they use GPS?','Do','ps-q'),CE.fill('How often ___ he travel?','does','ps-q-3s')
]},
{k:'frases',title:'Formação de frases',min:10,teach:`<h2>Formação de frases</h2><p><b>Pergunta:</b> <code>(palavra de pergunta) + Do/Does + sujeito + verbo base</code></p><ul><li>Do you <b>need</b> help?</li><li>How often does he <b>travel</b>?</li></ul>`,ex:[
 CE.order(['does','travel','a lot','he'],'Does he travel a lot?','ps-q-3s'),
 CE.order(['often','how','you','do','travel'],'How often do you travel?','ps-q'),
 CE.order(['the client','speak','does','English'],'Does the client speak English?','ps-q-3s'),
 CE.tr('Você precisa de ajuda?',['Do you need help?'],'ps-q'),
 CE.tr('Ela entende o contrato?',['Does she understand the contract?'],'ps-q-3s'),
 CE.tr('Eles usam GPS?',['Do they use GPS?'],'ps-q'),
 CE.write('Escreva 3 perguntas que você faria a um cliente estrangeiro (use Do ou Does).',[need(/\b(do|does)\b/i,'Use Do ou Does'),need(/\?/,'Termine com ponto de interrogação')],'Do you use telemetry? Does your company have a fleet? How often do you check the data?',8,'ps-q')
]},
{k:'listen',title:'Listening',min:10,teach:`<h2>Listening</h2><p>Em perguntas rápidas, <i>Do you</i> soa como “dju” e <i>Does he</i> como “dâz-i”. Ouça com atenção.</p>`,ex:[
 CE.listen('Do you work in a mine?','ps-q'),CE.listen('Does she speak English?','ps-q-3s'),CE.listen('How often do you travel?','ps-q'),CE.listen("No, he doesn't.",'ps-short'),
 CE.lq("Do you use telemetry? Yes, we do. Does the system send alerts? Yes, it does. It sends alerts to the manager every hour.",'Who gets the alerts?',['The manager','The driver','The client'],'The manager'),
 CE.lq("Do you use telemetry? Yes, we do. Does the system send alerts? Yes, it does. It sends alerts to the manager every hour.",'How often does the system send alerts?',['Every hour','Every day','Every week'],'Every hour')
]},
{k:'speak',title:'Speaking',min:10,teach:`<h2>Speaking</h2><p>Entonação de pergunta: a voz <b>sobe</b> no final. Repita e exagere um pouco.</p>`,ex:[
 CE.speak('Do you work in a mine?','Você trabalha em uma mina?'),CE.speak('Does she speak English?','Ela fala inglês?'),CE.speak('How often do you travel?','Com que frequência você viaja?'),CE.speak("No, he doesn't.",'Não, ele não.')
]},
{k:'write',title:'Writing',min:10,teach:`<h2>Writing</h2><p>Escreva perguntas e respostas curtas. Lembre: depois de <b>does</b>, verbo sem -s.</p>`,ex:[
 CE.write('Escreva 3 perguntas sobre a rotina de um colega (use Does).',[need(/\bdoes\b/i,'Use Does'),need(/\?/,'Termine com ?')],'Does he start at eight? Does he travel a lot? Does he work on Saturdays?',8,'ps-q-3s'),
 CE.write('Escreva uma pergunta e a resposta curta: Do you … ? Yes, I … .',[need(/\bdo\b/i,'Use Do'),need(/\b(do|don't|do not)\b.*\b(do|don't|do not)\b/i,'Inclua a resposta curta (Yes, I do / No, I don’t)')],'Do you use GPS? Yes, I do.',5,'ps-short')
]},
{k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
{k:'review',title:'Revisão e memorização',min:10}
]};

/* ---------- DIA 5: artigos, this/that e vocabulário de trabalho — 90 min ---------- */
LESSONS[5]={n:5,lv:'A1',rules:['art-a-an','art-the','art-zero','art-plural','this-that'],
vocab:[['sensor','sensor','SÉN-sor','The sensor is new.'],['GPS','GPS','dji-pi-ÉS','The truck has GPS.'],['dashboard','painel','DÉSH-bórd','The dashboard shows the data.'],['report','relatório','ri-PÓRT','The report is ready.'],['alert','alerta','a-LÉRT','The alert is red.'],['driver','motorista','DRAI-ver','The driver is on the road.'],['route','rota','rut','The route is long.'],['maintenance','manutenção','MEIN-te-nans','The maintenance is on Friday.'],['data','dados','DEI-ta','The data is important.'],['software','software','SÓFT-uér','The software is simple.'],['device','dispositivo','di-VAIS','The device is small.'],['screen','tela','skrin','The screen is big.']],
blocks:[
{k:'gram',title:'Gramática: artigos, plural, this/that',min:15,teach:`<h2>Artigos, plural e this / that</h2>
<p><b>Em português:</b> os artigos em inglês são <b>a / an</b> (um, uma) e <b>the</b> (o, a, os, as). Para ideias gerais, muitas vezes <b>não se usa artigo</b>.</p>
<p><b>In English:</b> <i>We use “a/an” for one thing, “the” for a specific thing, and no article for general ideas.</i></p>
${tbl(['Artigo','Quando usar','Exemplo'],[['<b>a</b>','antes de som de consoante','a manager, a truck'],['<b>an</b>','antes de som de vogal','an engineer, an hour'],['<b>the</b>','algo específico ou já mencionado','The meeting is at nine.'],['(nenhum)','ideias gerais e plurais gerais','I like coffee. Trucks are expensive.']])}
<p><b>Plural:</b> a maioria + <b>s</b> (truck → trucks) · após s, sh, ch, x + <b>es</b> (box → boxes) · consoante + y → <b>ies</b> (company → companies).</p>
<p><b>This / that / these / those</b></p>
${tbl(['','Perto','Longe'],[['Singular','<b>this</b> sensor','<b>that</b> sensor'],['Plural','<b>these</b> sensors','<b>those</b> sensors']])}
<p><b>Exemplos traduzidos</b></p><ul><li>I am an engineer. → Eu sou engenheiro.</li><li>We have a meeting. The meeting starts at nine. → Temos uma reunião. A reunião começa às nove.</li><li>This is the dashboard. → Este é o painel.</li><li>Those trucks are old. → Aqueles caminhões são velhos.</li></ul>
<p class="mut small">O som conta, não a letra: <i>an hour</i> (o “h” é mudo), mas <i>a university</i> (começa com som de “iu”).</p>`,ex:[
 CE.mc('I am ___ engineer.',['a','an','the'],'an','art-a-an'),
 CE.mc('She is ___ manager.',['a','an','the'],'a','art-a-an'),
 CE.mc('We have a meeting. ___ meeting starts at nine.',['A','The','An'],'The','art-the'),
 CE.mc('I like ___ coffee. (em geral)',['a','the','sem artigo'],'sem artigo','art-zero'),
 CE.fill('Plural de company:','companies','art-plural'),
 CE.fill('Plural de box:','boxes','art-plural'),
 CE.mc('___ trucks over there are old.',['These','Those','This'],'Those','this-that'),
 CE.mc('___ sensor here is broken.',['This','These','Those'],'This','this-that'),
 CE.fill('I have two ___ (truck).','trucks','art-plural'),
 CE.tr('Este é o painel.',['This is the dashboard.'],'this-that')
]},
{k:'vocab',title:'Vocabulário: tecnologia e frota',min:15,teach:'vocab',ex:[
 CE.match([['sensor','sensor'],['dashboard','painel'],['report','relatório'],['alert','alerta'],['driver','motorista'],['route','rota']]),
 CE.vocr('painel','dashboard'),CE.vocr('relatório','report'),CE.vocr('motorista','driver'),CE.vocr('manutenção','maintenance'),CE.vocr('dispositivo','device'),
 CE.fill('The ___ shows the data. (painel)','dashboard','art-the'),CE.fill('I need ___ report. (um)','a','art-a-an'),CE.fill('She has ___ alert. (um)','an','art-a-an'),CE.fill('The ___ is on the road. (motorista)','driver','art-the')
]},
{k:'frases',title:'Formação de frases',min:10,teach:`<h2>Formação de frases</h2><p><b>Fórmula com artigo:</b> <code>(a/an/the) + substantivo + verbo + complemento</code></p><ul><li><b>The</b> dashboard shows <b>the</b> data.</li><li>I need <b>a</b> report and <b>an</b> alert.</li></ul>`,ex:[
 CE.order(['the dashboard','the data','shows'],'The dashboard shows the data.','art-the'),
 CE.order(['a sensor','the truck','has'],'The truck has a sensor.','art-a-an'),
 CE.order(['are','those','new','sensors'],'Those sensors are new.','this-that'),
 CE.tr('Eu preciso de um relatório.',['I need a report.'],'art-a-an'),
 CE.tr('Estes dispositivos são pequenos.',['These devices are small.'],'this-that'),
 CE.tr('O motorista está na estrada.',['The driver is on the road.'],'art-the'),
 CE.write('Escreva 3 frases sobre o seu trabalho usando a/an/the e this/that.',[need(/\b(a|an|the)\b/i,'Use a, an ou the'),need(/\b(this|that|these|those)\b/i,'Use this, that, these ou those')],'I use a dashboard every day. This dashboard shows the data of the fleet. Those sensors are new.',8,'art-the')
]},
{k:'listen',title:'Listening',min:10,teach:`<h2>Listening</h2><p>Os artigos são curtos e fracos: <i>a</i> soa “â”, <i>the</i> soa “dhâ”. Treine o ouvido para encontrá-los.</p>`,ex:[
 CE.listen('The dashboard shows the data.','art-the'),CE.listen('I need a report.','art-a-an'),CE.listen('Those sensors are new.','this-that'),CE.listen('She is an engineer.','art-a-an'),
 CE.lq('This is the dashboard. It shows the data of the fleet. Those trucks have sensors, and that truck has GPS. The driver checks the alerts.','Which truck has GPS?',['That truck','This truck','Those trucks'],'That truck'),
 CE.lq('This is the dashboard. It shows the data of the fleet. Those trucks have sensors, and that truck has GPS. The driver checks the alerts.','Who checks the alerts?',['The driver','The manager','The client'],'The driver')
]},
{k:'speak',title:'Speaking',min:10,teach:`<h2>Speaking</h2><p>Fale as frases ligando as palavras: <i>an engineer</i> soa “a-nen-gi-NIR”. Repita com ritmo.</p>`,ex:[
 CE.speak('I am an engineer.','Eu sou engenheiro.'),CE.speak('The dashboard shows the data.','O painel mostra os dados.'),CE.speak('Those sensors are new.','Aqueles sensores são novos.'),CE.speak('This is a good report.','Este é um bom relatório.')
]},
{k:'write',title:'Writing',min:10,teach:`<h2>Writing</h2><p>Descreva o seu ambiente de trabalho com artigos e this/that. Eu corrijo e explico.</p>`,ex:[
 CE.write('Descreva em 3 frases o painel (dashboard) ou o sistema que você usa.',[need(/\b(a|an|the)\b/i,'Use a, an ou the')],'The dashboard is simple. It shows the data of the trucks. I check the alerts every day.',8,'art-the'),
 CE.write('Escreva 2 frases com plural: sensors, trucks, reports…',[need(/\b\w+s\b/i,'Use um plural com -s')],'The trucks have sensors. The reports are ready.',5,'art-plural')
]},
{k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
{k:'review',title:'Revisão e memorização',min:10}
]};
/* ---------- DIA 6: Wh-questions — 90 min ---------- */
LESSONS[6]={n:6,lv:'A1',rules:['wh-words','wh-form','wh-be'],
vocab:[['what','o que; qual','uót','What is your name?'],['where','onde','uér','Where is the gate?'],['when','quando','uén','When does the meeting start?'],['who','quem','rru','Who is your manager?'],['why','por que','uái','Why is the flight late?'],['how','como','rráu','How do you travel?'],['how much','quanto (preço)','rráu mâtch','How much is the contract?'],['how many','quantos','rráu MÉ-ni','How many trucks do you have?'],['which','qual (entre opções)','uítch','Which gate is it?'],['address','endereço','a-DRÉS','What is your address?'],['phone number','número de telefone','fôun NÂM-ber','What is your phone number?'],['date','data','deit','What is the date?'],['time','hora; tempo','taim','What time is it?'],['name','nome','neim','What is the client’s name?']],
blocks:[
{k:'gram',title:'Gramática: Wh-questions',min:15,teach:`<h2>Wh-questions</h2>
<p><b>Em português:</b> são as perguntas que pedem uma informação (o que, onde, quando, quem, por que, como). Em inglês quase todas começam com <b>wh</b> (how também entra).</p>
<p><b>In English:</b> <i>We use question words to ask for information.</i></p>
${tbl(['Palavra','Significado','Exemplo'],[['<b>what</b>','o que; qual','What do you do?'],['<b>where</b>','onde','Where is the gate?'],['<b>when</b>','quando','When does it start?'],['<b>who</b>','quem','Who is your manager?'],['<b>why</b>','por que','Why is it late?'],['<b>how</b>','como','How do you travel?'],['<b>how much / how many</b>','quanto (preço) / quantos','How much is it? · How many trucks?']])}
<p><b>Duas estruturas</b></p>
${tbl(['Verbo','Estrutura','Exemplo'],[['to be','Wh + <b>is/are</b> + sujeito','<b>Where is</b> the gate?'],['outros verbos','Wh + <b>do/does</b> + sujeito + verbo base','<b>Where does</b> she <b>work</b>?']])}
<p><b>Regras</b></p><ol><li>Com <i>to be</i>, não se usa do/does: “Where <b>is</b> the gate?”.</li><li>Com outros verbos, use do/does e deixe o verbo na <b>forma base</b>: “When does the meeting <b>start</b>?”.</li><li><i>Who</i> e <i>what</i> também podem ser o sujeito (Who works here?), mas isso fica para depois.</li></ol>
<p><b>Exemplos traduzidos</b></p><ul><li>Where do you work? → Onde você trabalha?</li><li>When does the meeting start? → Quando começa a reunião?</li><li>How much is it? → Quanto custa?</li><li>How many trucks do you have? → Quantos caminhões vocês têm?</li></ul>`,ex:[
 CE.mc('___ do you work? — In Belo Horizonte.',['Where','Who','When'],'Where','wh-words'),
 CE.mc('___ is your manager? — Ana is my manager.',['Who','What','Where'],'Who','wh-words'),
 CE.mc('___ does the meeting start? — At nine.',['When','Where','Why'],'When','wh-words'),
 CE.fill('What ___ you do for a living?','do','wh-form'),
 CE.fill('Where ___ she work? (presente)','does','wh-form'),
 CE.fill('Where ___ the gate?','is','wh-be'),
 CE.order(['where','does','he','work'],'Where does he work?','wh-form'),
 CE.mc('Qual frase está correta?',['Where she works?','Where does she work?','Where does she works?'],'Where does she work?','wh-form'),
 CE.tr('Quando começa a reunião?',['When does the meeting start?'],'wh-form'),
 CE.tr('Quanto custa?',['How much is it?'],'wh-words'),
 CE.tr('Onde fica o portão?',['Where is the gate?'],'wh-be')
]},
{k:'vocab',title:'Vocabulário: palavras de pergunta',min:15,teach:'vocab',ex:[
 CE.match([['what','o que'],['where','onde'],['when','quando'],['who','quem'],['why','por que'],['how','como']]),
 CE.vocr('onde','where'),CE.vocr('quando','when'),CE.vocr('quem','who'),CE.vocr('quanto (preço)','how much'),CE.vocr('endereço','address'),
 CE.fill('___ is the manager? (quem)','Who','wh-be'),CE.fill('___ is the meeting? (quando)','When','wh-be'),CE.fill('___ is the airport? (onde)','Where','wh-be'),CE.fill('___ much is the contract?','How','wh-words')
]},
{k:'frases',title:'Formação de frases',min:10,teach:`<h2>Formação de frases</h2><p><b>Fórmulas:</b></p><ul><li><code>Wh + is/are + sujeito</code> → <i>Where is the gate?</i></li><li><code>Wh + do/does + sujeito + verbo base</code> → <i>When does it start?</i></li></ul>`,ex:[
 CE.order(['when','does','start','the meeting'],'When does the meeting start?','wh-form'),
 CE.order(['where','is','the gate'],'Where is the gate?','wh-be'),
 CE.order(['how','you','do','travel'],'How do you travel?','wh-form'),
 CE.tr('Onde você trabalha?',['Where do you work?'],'wh-form'),
 CE.tr('Quem é o seu gerente?',['Who is your manager?'],'wh-be'),
 CE.tr('Por que ele viaja muito?',['Why does he travel a lot?'],'wh-form'),
 CE.tr('Quantos caminhões vocês têm?',['How many trucks do you have?'],'wh-words'),
 CE.write('Escreva 3 perguntas para um cliente estrangeiro, cada uma com uma palavra de pergunta diferente.',[need(/\b(what|where|when|who|why|how)\b/i,'Use what, where, when, who, why ou how'),need(/\?/,'Termine com ?')],'Where do you work? What does your company do? How many trucks do you have?',8,'wh-form')
]},
{k:'listen',title:'Listening',min:10,teach:`<h2>Listening</h2><p>Em perguntas, a voz costuma <b>cair</b> no final das Wh-questions (diferente das perguntas de sim ou não). Ouça e escreva.</p>`,ex:[
 CE.listen('Where do you work?','wh-form'),CE.listen('When does the meeting start?','wh-form'),CE.listen('Who is your manager?','wh-be'),CE.listen('How much is the contract?','wh-words'),
 CE.lq('Excuse me. Where is the gate for the flight to Santiago? It is gate twelve. When does the flight leave? At ten forty. How much time do I have? You have one hour.','Which gate is it?',['Gate twelve','Gate ten','Gate two'],'Gate twelve'),
 CE.lq('Excuse me. Where is the gate for the flight to Santiago? It is gate twelve. When does the flight leave? At ten forty. How much time do I have? You have one hour.','When does the flight leave?',['At ten forty','At ten fourteen','At nine'],'At ten forty')
]},
{k:'speak',title:'Speaking',min:10,teach:`<h2>Speaking</h2><p>Nas Wh-questions, a voz <b>cai</b> no final. Repita com essa melodia.</p>`,ex:[
 CE.speak('Where do you work?','Onde você trabalha?'),CE.speak('When does the meeting start?','Quando começa a reunião?'),CE.speak('Who is your manager?','Quem é o seu gerente?'),CE.speak('How many trucks do you have?','Quantos caminhões vocês têm?')
]},
{k:'write',title:'Writing',min:10,teach:`<h2>Writing</h2><p>Escreva perguntas e respostas. Lembre: com <i>to be</i> não usa do/does; com outros verbos, use do/does e verbo base.</p>`,ex:[
 CE.write('Você vai receber um cliente no aeroporto. Escreva 3 perguntas para ele (Wh-questions).',[need(/\b(what|where|when|who|why|how)\b/i,'Use uma palavra de pergunta'),need(/\?/,'Termine com ?')],'How was your flight? Where is your luggage? What time does your meeting start?',8,'wh-form'),
 CE.write('Escreva uma pergunta e a resposta: Where … ? / It is … .',[need(/\bwhere\b/i,'Use where'),need(/\b(is|are|in|at)\b/i,'Responda com is/are, in ou at')],'Where is the hotel? It is near the airport.',6,'wh-be')
]},
{k:'test',title:'Teste final da aula',min:10,n:10,pool:['gram','vocab','frases','listen']},
{k:'review',title:'Revisão e memorização',min:10}
]};

/* ---------- DIAS DE REVISÃO (7, 14, 21…): revisão das 6 aulas anteriores — 90 min ---------- */
const REVIEW_READ={7:[
 CE.kw('Carlos works for a logistics company. He wakes up at six and drives to the office. He doesn’t have breakfast at home; he drinks coffee at work. Every morning he checks the dashboard and answers emails. His team has a meeting at nine. On Fridays, he visits a client.','What time does Carlos wake up?',/six|\b6\b|seis/i,'He wakes up at six.'),
 CE.kw('Carlos works for a logistics company. He wakes up at six and drives to the office. He doesn’t have breakfast at home; he drinks coffee at work. Every morning he checks the dashboard and answers emails. His team has a meeting at nine. On Fridays, he visits a client.','Does Carlos have breakfast at home?',/\bno\b|\bnot\b|doesn|n[aã]o/i,'No, he doesn’t.'),
 CE.kw('Carlos works for a logistics company. He wakes up at six and drives to the office. He doesn’t have breakfast at home; he drinks coffee at work. Every morning he checks the dashboard and answers emails. His team has a meeting at nine. On Fridays, he visits a client.','What does he check every morning?',/dashboard|painel/i,'He checks the dashboard.'),
 CE.kw('Carlos works for a logistics company. He wakes up at six and drives to the office. He doesn’t have breakfast at home; he drinks coffee at work. Every morning he checks the dashboard and answers emails. His team has a meeting at nine. On Fridays, he visits a client.','What does he do on Fridays?',/visit|client|cliente|visita/i,'He visits a client.')
]};
function seedShuffle(a,seed){a=a.slice();let s=seed>>>0;const r=()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function makeReviewDay(d){
  const from=[];for(let i=d-6;i<d;i++)from.push(i);
  const src=from.map(i=>LESSONS[i]);
  if(src.some(L=>!L||L.review))return null;
  const pull=(kinds,types)=>src.flatMap(L=>L.blocks.filter(b=>kinds.includes(b.k)).flatMap(b=>(b.ex||[]).filter(e=>!e.diag&&(!types||types.includes(e.t)))));
  const take=(arr,n,seed,blk)=>seedShuffle(arr,d*100+seed).slice(0,n).map((e,i)=>Object.assign({},e,{id:'L'+d+'.'+blk+'.'+i,ln:d,blk,inTest:false}));
  const rules=[...new Set(src.flatMap(L=>L.rules))];
  const rd=REVIEW_READ[d]||[];
  const gramTeach=`<h2>Revisão dos dias ${from[0]} a ${from[5]}</h2><p>Hoje não tem matéria nova. Você revê as <b>6 aulas anteriores</b> e faz a <b>avaliação semanal</b> (meta de 80% para avançar).</p>${tbl(['Tema','Lembrete'],rules.map(r=>[esc(RCD[r].n),esc(RCD[r].rule)]))}`;
  const blocks=[
   {k:'gram',title:'Revisão de gramática',min:rd.length?10:20,teach:gramTeach,ex:take(pull(['gram','frases'],['mc','fill','order','tr']),rd.length?10:16,1,'gram')},
   {k:'vocab',title:'Revisão de vocabulário',min:10,teach:`<h2>Revisão de vocabulário</h2><p>Palavras dos 6 dias anteriores. Se travar, o app mostra a resposta e agenda uma nova revisão.</p>`,ex:take(pull(['vocab']),9,2,'vocab')}
  ];
  if(rd.length)blocks.push({k:'read',title:'Leitura',min:10,teach:`<h2>Leitura</h2><p>Leia o texto e responda às perguntas, em inglês ou em português. Procure as informações; não precisa entender todas as palavras.</p>`,ex:take(rd,rd.length,3,'read')});
  blocks.push(
   {k:'listen',title:'Listening',min:10,teach:`<h2>Listening</h2><p>Ouça e escreva o que entendeu. Pode ouvir de novo e ouvir devagar (🐢).</p>`,ex:take(pull(['listen']),6,4,'listen')},
   {k:'speak',title:'Speaking',min:10,teach:`<h2>Speaking</h2><p>Repita em voz alta, com ritmo natural.</p>`,ex:take(pull(['speak']),4,5,'speak')},
   {k:'write',title:'Writing',min:10,teach:`<h2>Writing</h2><p>Escreva sem consultar. Eu corrijo e explico.</p>`,ex:take(pull(['write','frases'],['write']),2,6,'write')},
   {k:'test',title:'Avaliação semanal',min:25,n:20,from,pool:['gram','vocab','frases','listen'],weekly:true},
   {k:'review',title:'Revisão e memorização',min:5}
  );
  return {n:d,lv:'A1',review:true,weekly:true,from,rules,vocab:[],blocks};
}

/* ============================================================
   MOTOR DO CURSO
   ============================================================ */
const BLK={diag:['🧪','Diagnóstico'],gram:['🧩','Gramática'],vocab:['📖','Vocabulário'],frases:['🧱','Formação de frases'],listen:['👂','Listening'],speak:['🗣️','Speaking'],write:['✍️','Writing'],read:['📰','Leitura'],test:['📝','Teste'],review:['🔁','Revisão']};
const SRS_INT=[0,1,3,7,15,30];
const LVS=['A1','A2','B1'];
function CS(){
  const c=S.cur||(S.cur={});
  ['done','lessons','items','skills','rules','errs','diagSk','time','blocks','credit'].forEach(k=>{if(!c[k])c[k]={}});
  if(!c.tests)c.tests=[];
  return c;
}
function initLessons(){
  for(let d=7;d<=56;d+=7){if(!LESSONS[d]){const R=makeReviewDay(d);if(R)LESSONS[d]=R}}
  Object.values(LESSONS).forEach(L=>L.blocks.forEach(b=>{(b.ex||[]).forEach((e,i)=>{e.id='L'+L.n+'.'+b.k+'.'+i;e.ln=L.n;if(!e.lv)e.lv=L.lv;e.blk=b.k})}));
}
const dayMin=L=>L.blocks.reduce((a,b)=>a+b.min,0);

/* ---------- revisão espaçada: mesmo dia, 1, 3, 7, 15 e 30 dias ---------- */
function srsAdd(id,pl){const c=CS();if(!c.items[id])c.items[id]=Object.assign({box:0,due:today(),n:0,ok:0},pl)}
const srsDue=()=>Object.entries(CS().items).filter(([,v])=>v.due<=today()).sort((a,b)=>a[1].due.localeCompare(b[1].due));
function srsAnswer(id,ok){
  const it=CS().items[id];if(!it)return;
  it.n++;if(ok){it.ok++;it.box=Math.min(5,it.box+1)}else it.box=1;
  it.due=dayStr(SRS_INT[it.box]);save();
}
function itemToEx(id,v){
  if(v.k==='v')return {t:'vocr',q:v.pt,a:[v.en],sk:'vocab',srs:id,srsl:v.l,id:'srs:'+id,lv:'A1',ctxEx:v.ex,ln:v.l};
  const R=RCD[v.rule],f=pick(R.fu);
  return {t:'fill',q:f.q,a:f.a,r:v.rule,sk:'gram',srs:id,srsl:v.l,id:'srs:'+id,lv:'A1',ln:v.l};
}
function buildReview(L){
  const due=srsDue().map(([id,v])=>itemToEx(id,v));
  due.sort((a,b)=>(b.srsl===L.n)-(a.srsl===L.n));
  const rb=L.blocks.find(b=>b.k==='review');
  return due.slice(0,(rb&&rb.min>=10)?12:8);
}

/* ---------- estimativa de nível por habilidade ---------- */
function skillEst(sk,src){
  const o=(src||CS().skills)[sk];if(!o)return null;
  let est=null,tot=0,stop=false;
  LVS.forEach(lv=>{const x=o[lv];if(!x)return;tot+=x[0];if(stop)return;if(x[1]/x[0]>=.7)est=lv;else stop=true});
  return tot<2?null:(est||'pré-A1');
}
function skillPct(sk,src){const o=(src||CS().skills)[sk];if(!o)return null;let n=0,s=0;Object.values(o).forEach(x=>{n+=x[0];s+=x[1]});return n?Math.round(s/n*100):null}

/* ---------- correção automática ---------- */
function checkWrite(ex,t){
  t=String(t||'').replace(/[’‘´`]/g,"'");   // teclado do iPhone usa apóstrofo curvo
  const words=t.trim().split(/\s+/).filter(Boolean);
  const errs=RULES.filter(r=>r[0] instanceof RegExp?r[0].test(t):r[0](t)).slice(0,3);
  const miss=(ex.need||[]).filter(n=>!n.rx.test(t));
  const short=words.length<(ex.min||4),pt=(t.match(PTW)||[]).length>=2;
  const sc=100-errs.length*25-miss.length*25-(short?30:0)-(pt?70:0);
  return {pts:sc>=75?1:sc>=50?.5:0,score:sc,ans:ex.m,errs,miss,short,pt,fixed:errs.length?autoFix(t):''};
}
/* ---------- ordens alternativas válidas (adjuntos de tempo e orações) ---------- */
const ADVT='(?:every (?:day|week|month|year|morning|afternoon|evening|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|yesterday|today|tomorrow|tonight|now|(?:last|next|this) (?:week|month|year|quarter|night|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(?:\\w+) (?:days?|weeks?|months?|years?|hours?|minutes?) ago|on (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekends|mondays|fridays)|at night|at (?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: o\'clock)?|at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?|in (?:january|february|march|april|may|june|july|august|september|october|november|december|\\d{4})|in the (?:morning|afternoon|evening)|in (?:two|three|four|five|ten|\\d+) (?:days|weeks|months|years)|within (?:two|three|four|\\d+) (?:days|weeks|months)|by (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|noon))';
const SUBJ0=/^(?:i|we|you|he|she|they|it|the|my|our|your|his|her|their|this|that|these|those|a|an|there)\b/i;
const SUBORD=/^(?:if|although|though|when|while|because|unless|despite|by the time|provided that|at my last job|in my opinion)\b/i;
function altOrders(ans){
  const out=[];
  const s=String(ans||'').trim();
  if(!s||/\?\s*$/.test(s))return out;                       // perguntas: sem alternativas
  const body=s.replace(/[.!]\s*$/,'');
  // 1) oração/expressão inicial + vírgula  →  trocar as metades
  const ci=body.indexOf(',');
  if(ci>0){
    const a=body.slice(0,ci).trim(),b=body.slice(ci+1).trim();
    if(SUBORD.test(a)&&SUBJ0.test(b))out.push(b+' '+a);
    if(new RegExp('^'+ADVT+'$','i').test(a)&&SUBJ0.test(b))out.push(b+' '+a);
    return out;
  }
  // 2) adjunto de tempo no fim  →  no começo
  const m=body.match(new RegExp('^(.+?)\\s+('+ADVT+')$','i'));
  if(m&&!/\b(?:than|as|since|until|from|before|after|and|or|but|to|of|for|is|are|was|were|am|be|been)$/i.test(m[1])&&!/\b(?:at|on|in)\s+\w+$/i.test(m[1])&&!/\b(?:if|because|when|while|although|though|unless)\b/i.test(m[1]+' '+m[2])&&SUBJ0.test(m[1]))out.push(m[2]+' '+m[1]);
  // 3) adjunto de tempo no começo  →  no fim
  const m2=body.match(new RegExp('^('+ADVT+')\\s+(.+)$','i'));
  if(m2&&SUBJ0.test(m2[2]))out.push(m2[2]+' '+m2[1]);
  // 4) oração subordinada no fim  →  no começo
  const m3=body.match(/^(.+?)\s+(if|because|when|while|although|though|unless)\s+(.+)$/i);
  if(m3&&m3[1].split(/\s+/).length>=2&&m3[3].split(/\s+/).length>=2&&SUBJ0.test(m3[1])&&!/^(?:can|could|will|would|do|does|did|is|are|was|were)\b/i.test(m3[1]))out.push(m3[2]+' '+m3[3]+' '+m3[1]);
  // 5) "Please find attached the X" / "Attached is the X"
  let r;
  if((r=body.match(/^please find attached (.+)$/i)))out.push('please find '+r[1]+' attached');
  if((r=body.match(/^attached is (.+)$/i)))out.push(r[1]+' is attached');
  return out;
}
function gradeEx(ex,inp){
  const A=ex.a||[];
  switch(ex.t){
   case 'mc':case 'lq':return {pts:inp===ex.a?1:0,ans:ex.a};
   case 'fill':{const full=ex.q.includes('___')?ex.a.map(w=>ex.q.replace('___',w)):[];const ok=ex.a.concat(full).some(a=>exactEq(a,inp));return {pts:ok?1:0,ans:full[0]||ex.a[0]}}
   case 'order':{const AA=A.concat(...A.map(altOrders));return {pts:AA.some(a=>exactEq(a,inp))?1:0,ans:A[0]}}
   case 'tr':{const r=evalAns([inp],A.concat(...A.map(altOrders)));return {pts:r.score>=.9?1:r.score>=.65?.5:0,ans:A[0],res:r}}
   case 'voc':return {pts:A.some(a=>ptEq(a,inp))?1:0,ans:A[0]};
   case 'vocr':return {pts:A.some(a=>exactEq(a,inp)||ptEq(a,inp))?1:0,ans:A[0]};
   case 'listen':{const r=evalAns([inp],A);return {pts:r.score>=.9?1:r.score>=.7?.5:0,ans:A[0],res:r}}
   case 'speak':{const r=evalAns(inp,A);return {pts:r.score>=.85?1:r.score>=.55?.5:0,ans:A[0],res:r}}
   case 'kw':return {pts:ex.rx.test(inp)?1:0,ans:ex.m};
   case 'write':return checkWrite(ex,inp);
   case 'match':return {pts:inp===0?1:inp<=2?.5:0,ans:''};
  }
  return {pts:0,ans:''};
}
function recordEx(ex,g){
  const c=CS(),lv=ex.lv||'A1';
  if(!ex.srs&&c.done[ex.id]===undefined&&!ex.inTest)c.done[ex.id]=g.pts;
  [ex.sk].concat(ex.t==='speak'?['pron']:[]).forEach(k=>{
    const o=c.skills[k]||(c.skills[k]={}),x=o[lv]||(o[lv]=[0,0]);x[0]++;x[1]+=g.pts;
    if(ex.diag){const d=c.diagSk[k]||(c.diagSk[k]={}),y=d[lv]||(d[lv]=[0,0]);y[0]++;y[1]+=g.pts}
  });
  if(ex.r&&RCD[ex.r]){
    const r=c.rules[ex.r]||(c.rules[ex.r]=[0,0]);r[0]++;r[1]+=g.pts;
    if(g.pts<1){c.errs[ex.r]=(c.errs[ex.r]||0)+1;srsAdd('r:'+ex.r,{k:'r',rule:ex.r,l:ex.ln||0})}
  }
  track('course',g.pts);award(g.pts>=1?4:g.pts>0?2:0);
}

/* ---------- cartão de correção em 6 passos ---------- */
function qAsk(ex,g){
  const A=g&&g.ans?String(g.ans):'';
  const opt=(ex.q&&ex.q.match(/\(([^()]*\/[^()]*)\)\s*$/)||[])[1];
  switch(ex.t){
    case 'fill':return ex.q.includes('___')
      ?'Complete a lacuna (___) com a palavra que falta para a frase ficar correta'+(opt?', escolhendo entre: '+opt:'')+'.'
      :'Escreva a palavra ou a frase pedida.';
    case 'mc':case 'lq':{
      const q=String(ex.q||'');
      if(q.includes('___'))return 'Escolha a alternativa que completa a lacuna (___) e deixa a frase correta.';
      if(/Qual frase est[aá] correta/i.test(q))return 'Escolha a frase escrita corretamente, sem erro de gramática.';
      if(/O que voc[eê] ouviu/i.test(q))return 'Ouça o áudio e escolha a frase que você ouviu.';
      if(/^Qual\b|^Which\b/.test(q))return 'Escolha a alternativa que responde a esta pergunta: “'+q+'”.';
      if(ex.t==='lq')return 'Ouça o áudio e escolha a alternativa que responde à pergunta: “'+q+'”.';
      return 'Escolha a alternativa que responde à pergunta: “'+q+'”.';
    }
    case 'order':return 'Monte a frase em inglês, tocando nas palavras na ordem certa.';
    case 'tr':return 'Traduza para o inglês a frase em português: “'+ex.q+'”.';
    case 'voc':return 'Diga em português o que significa a palavra “'+ex.q+'”.';
    case 'vocr':return 'Diga em inglês como se fala “'+ex.q+'”.';
    case 'listen':return 'Ouça a frase e escreva exatamente o que você ouviu, sem ver o texto.';
    case 'match':return 'Combine cada palavra em inglês com o significado em português.';
    case 'speak':return 'Repita a frase em voz alta, no ritmo natural.';
    case 'kw':return 'Releia o texto e responda à pergunta com a informação que está nele.';
    case 'write':return 'Escreva em inglês o que foi pedido, usando as estruturas estudadas.';
  }
  return '';
}
function whyAuto(ex,g,R){
  if(ex.why)return ex.why;
  if(R&&R.why)return R.why;
  const A=g&&g.ans?String(g.ans):'';
  if(['fill','mc','lq'].includes(ex.t)&&A)return 'A forma correta é “'+A+'”. A sua resposta não encaixa na frase: reveja a forma da palavra e o sentido da frase inteira.';
  if(ex.t==='order'&&A)return 'A ordem das palavras muda o sentido. Em inglês a frase segue sujeito + verbo + complemento: “'+A+'”.';
  if(ex.t==='tr'&&A)return 'Uma tradução natural é “'+A+'”. Compare palavra por palavra com a sua.';
  if((ex.t==='voc'||ex.t==='vocr')&&A)return 'A palavra certa é “'+A+'”. Anote e repita em voz alta para fixar.';
  if(ex.t==='listen'&&A)return 'A frase era “'+A+'”. Ouça de novo, devagar, e compare com o que escreveu.';
  return 'Compare com a forma correta abaixo.';
}
function corrCard(ex,inp,g){
  const R=RCD[ex.r];
  const typed=!['mc','lq','match','speak'].includes(ex.t);
  const diff=['tr','listen','order'].includes(ex.t)||(ex.t==='fill'&&!ex.q.includes('___'));
  let you;
  if(ex.t==='mc'||ex.t==='lq')you=esc(inp||'(sem resposta)');
  else if(ex.t==='match')you='Algumas combinações erradas';
  else if(ex.t==='speak')you=g.res?wordsHtml(g.res):esc((inp&&inp[0])||'(sem áudio)');
  else if(!inp||!String(inp).trim())you='<span class="mut">(em branco)</span>';
  else you=(typed&&diff&&g.ans)?(r=>wordsHtml({words:r.uw&&r.uw.length?r.uw:r.words}))(compare(g.ans,inp)):esc(inp);
  let why=whyAuto(ex,g,R);
  if(ex.t==='write'){
    const parts=(g.errs||[]).map(e=>e[2]).concat((g.miss||[]).map(n=>n.tip)).concat(g.short?['A resposta ficou curta para o que foi pedido.']:[]).concat(g.pt?['Escreva em inglês.']:[]);
    why=parts.length?parts.join(' '):'Está quase lá. Compare com o modelo.';
  }
  if(g.ai&&ex.t==='write')why=g.ai.why||(g.pts<1?'Quase lá. Compare com a forma corrigida.':why);
  if(ex.t==='kw')why='A resposta não cita a informação principal do texto. Releia o trecho e procure por ela.';
  const correct=g.ans?`<b>${esc(g.ans)}</b> <button class="sp" data-say="${esc(ex.t==='voc'?'':String(g.ans))}" ${ex.t==='voc'?'style="display:none"':''}>🔊</button>`:'';
  const fixed=(ex.t==='write'&&g.fixed)?`<div class="cstep"><b>Sua frase corrigida</b><div>${esc(g.fixed)}</div></div>`:'';
  if(g.ai&&ex.t==='write'){
    const A=g.ai;
    return `<div class="cstep"><b>1 · Você escreveu</b><div>${esc(inp)}</div></div>
   <div class="cstep"><b>2 · Por que está errado</b><div>${esc(why)}</div></div>
   <div class="cstep"><b>3 · Forma correta</b><div><b>${esc(A.corrected||g.ans||'')}</b> <button class="sp" data-say="${esc(A.corrected||'')}">🔊</button></div></div>
   ${A.rule?`<div class="cstep"><b>4 · Regra</b><div>${esc(A.rule)}</div></div>`:''}
   ${(A.examples||[]).length?`<div class="cstep"><b>5 · Mais três exemplos</b><ul>${A.examples.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
   <div class="mut small" style="margin-top:6px">✨ Corrigido pela IA · nota ${g.score}%</div>`;
  }
  const X=(typeof explainEx==='function')?explainEx(ex,inp,g):null;
  const steps=[];
  steps.push(['Você escreveu',`<div>${you}</div>`]);
  const resumo=ex.why||(R&&R.why)||'';
  let por=X&&X.mine?X.mine:why;
  let s2=`<b>O que a questão pede:</b> ${esc(qAsk(ex,g))}<br><b>Por que errou:</b> ${esc(por)}`;
  if(X&&X.mine&&resumo&&!X.mine.includes(resumo))s2+=`<br><b>Em resumo:</b> ${esc(resumo)}`;
  steps.push(['Por que está errado',`<div>${s2}</div>`]);
  if(ex.t!=='match')steps.push(['Forma correta',`<div>${correct}${(X&&X.right&&!(X.opts&&X.opts.length))?`<div class="why7">${esc(X.right)}</div>`:''}</div>`]);
  if(fixed)steps.push(['Sua frase corrigida',`<div>${esc(g.fixed)}</div>`]);
  if(X&&X.opts&&X.opts.length)steps.push(['Alternativa por alternativa',optList7(X.opts)]);
  if(X&&X.extra)X.extra.forEach(e=>steps.push([e.h,`<div>${esc(e.t)}</div>`]));
  if(R){
    steps.push(['Regra',`<div><b>${esc(R.n)}.</b> ${esc(R.rule)}</div>`]);
    steps.push(['Mais três exemplos',`<ul>${R.ex.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`]);
  }
  return steps.map((s,k)=>`<div class="cstep"><b>${k+1} · ${esc(s[0])}</b>${s[1]}</div>`).join('');
}
function optList7(opts){
  return '<div class="opts7">'+opts.map(o=>`<div class="opt7 ${o.ok?'ok':'no'}"><span class="mk7">${o.ok?'✅':'❌'}</span><div><b>${esc(o.o)}</b>${o.you?' <span class="you7">sua resposta</span>':''}<div class="t7">${esc(o.text)}</div></div></div>`).join('')+'</div>';
}
function okWhy7(ex,inp,g){
  if(typeof explainEx!=='function'||!['mc','lq','fill','order','tr','listen','vocr','voc'].includes(ex.t))return '';
  let X=null;try{X=explainEx(ex,inp,g)}catch(e){}
  if(!X)return '';
  const parts=[];
  if(X.right)parts.push(`<div class="why7">${esc(X.right)}</div>`);
  if(X.opts&&X.opts.length)parts.push(optList7(X.opts));
  (X.extra||[]).forEach(e=>parts.push(`<div class="cstep"><b>${esc(e.h)}</b><div>${esc(e.t)}</div></div>`));
  if(!parts.length)return '';
  return `<details class="ok7"><summary>💡 Por que está certo?</summary>${parts.join('')}</details>`;
}
function vfRun(ex,g){
  const R=RCD[ex.r];
  const aiC=g&&g.ai&&g.ai.check&&g.ai.check.q&&g.ai.check.a.length?g.ai.check:null;
  if(!R&&!aiC)return;
  const f=aiC||pick(R.fu);
  const md=modal(`<h2>Exercício de verificação</h2><p style="color:var(--txt);font-size:18px">${esc(f.q.replace('___','_____'))}</p><input class="tx" id="vfi" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="sua resposta">
   <div id="vfr" style="margin:10px 0"></div><div class="row"><button class="btn sec2" id="vfn">Não sei</button><button class="btn" id="vfo">Verificar</button></div>`);
  let done=false;
  const fin=inp=>{
    if(done){md.remove();return}
    const ok=inp!==null&&f.a.some(a=>exactEq(a,inp)||(f.q.includes('___')&&exactEq(f.q.replace('___',a),inp)));
    if(ex.r){const r=CS().rules[ex.r]||(CS().rules[ex.r]=[0,0]);r[0]++;r[1]+=ok?1:0}
    track('course',ok?1:0);if(ok)award(3);
    $('#vfr').innerHTML=ok?`<b style="color:var(--ok)">✅ Isso! Agora sim.</b>`:`<b style="color:var(--bad)">❌ A resposta é: ${esc(f.q.includes('___')?f.q.replace('___',f.a[0]):f.a[0])}</b><div class="mut small">Releia a regra e tente de novo mais tarde: ela volta na sua revisão.</div>`;
    done=true;$('#vfo').textContent='Continuar';$('#vfn').style.display='none';
    if(!ok&&ex.r&&RCD[ex.r])srsAdd('r:'+ex.r,{k:'r',rule:ex.r,l:ex.ln||0});save();
  };
  $('#vfo').onclick=()=>{if(done)return md.remove();const v=$('#vfi').value.trim();if(!v)return toast('Escreva a resposta.');fin(v)};
  $('#vfn').onclick=()=>fin(null);
  $('#vfi').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#vfo').click()}};
  setTimeout(()=>$('#vfi')&&$('#vfi').focus(),60);
}

/* ---------- tempo de estudo (conta só quando você está usando) ---------- */
let lastAct=Date.now(),tickT=null,tickN=0,LP=null;
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now()},{passive:true}));
function tickOn(){
  if(tickT)return;
  tickT=setInterval(()=>{
    if(!LP||document.hidden||Date.now()-lastAct>60000)return;
    const c=CS(),d=today();c.time[d]=(c.time[d]||0)+1;
    if(++tickN%15===0)save();
  },1000);
}
const minsActive=d=>Math.floor(((CS().time[d||today()])||0)/60);
const minsCredit=d=>(CS().credit[d||today()])||0;

/* ---------- player da aula ---------- */
function lessonStart(n){
  if(!canStudyToday())return restScreen(()=>cursoDia(n),()=>lessonStart(n));
  const L=LESSONS[n],c=CS();
  if(!c.start){const t=new Date();c.start=fmtD(nextStudyDate(t));save()}
  const all=L.blocks.reduce((a,b)=>a.concat(b.ex||[]),[]);
  LP={n,L,bi:0,queue:[],ei:0,seen:{},total:all.length,base:all.filter(e=>c.done[e.id]!==undefined).length,fails:0,test:null};
  tickOn();lpBlock();
}
function lpBlock(){
  const L=LP.L,b=L.blocks[LP.bi];
  if(!b)return lpFinishDay();
  if(b.k==='test')return testIntro(b);
  const c=CS();
  LP.queue=b.k==='review'?buildReview(L):(b.ex||[]).filter(e=>c.done[e.id]===undefined);
  LP.ei=0;
  if(b.k==='review'&&!LP.queue.length)return teachScreen(b,`<h2>Revisão espaçada</h2><p>Não há nada vencendo agora. Os itens desta aula voltam amanhã, depois de 3, 7, 15 e 30 dias.</p>`,true);
  if(!LP.queue.length)return blockDone();
  if(b.teach&&!LP.seen[b.k]){LP.seen[b.k]=1;return teachScreen(b,b.teach==='vocab'?vocabTeach(L):b.teach)}
  if(b.k==='review'&&!LP.seen.review){LP.seen.review=1;return teachScreen(b,`<h2>Revisão espaçada</h2><p>Hoje você revê o que aprendeu neste dia e o que está vencendo de dias anteriores. Cada palavra volta no <b>mesmo dia, depois de 1, 3, 7, 15 e 30 dias</b>. Errou? Ela volta amanhã.</p><p class="mut small">${LP.queue.length} itens agora.</p>`)}
  lpEx();
}
function vocabTeach(L){
  return `<h2>Vocabulário do dia</h2><p>Leia em voz alta, toque no 🔊 e veja o exemplo. Depois você pratica com exercícios.</p>${tbl(['Palavra','Pronúncia','Significado','Exemplo'],L.vocab.map(v=>[`<b>${esc(v[0])}</b> <button class="sp" data-say="${esc(v[0])}" style="width:30px;height:30px;font-size:14px">🔊</button>`,esc(v[2]),esc(v[1]),esc(v[3])]))}<p class="mut small">Cada palavra volta na sua revisão: hoje, amanhã, depois de 3, 7, 15 e 30 dias.</p>`;
}
function lpHead(b){
  const done=LP.base+Object.keys(CS().done).filter(k=>k.startsWith('L'+LP.n+'.')).length-LP.base;
  const pct=Math.min(100,Math.round(done/Math.max(1,LP.total)*100));
  return `<div class="q-top"><button class="x" id="lx" aria-label="Sair">✕</button><div class="bar"><i style="width:${pct}%"></i></div><span class="chip">${b?BLK[b.k][0]+' '+b.min+' min':''}</span></div>`;
}
function bindExit(){const x=$('#lx');if(x)x.onclick=()=>{if(confirm('Sair da aula? O que você já respondeu fica salvo.')){stopListen();if('speechSynthesis' in window)speechSynthesis.cancel();const dr=LP&&LP.drill;LP=null;if(dr)return typeof dr==='function'?dr():cursoPainel();cursoDia(LESSONS[EXN||1]?EXN:1)}}}
let EXN=1;
function teachScreen(b,html,skip){
  view='lesson';EXN=LP.n;
  full(`${lpHead(b)}<div class="prompt">Dia ${LP.n} · ${BLK[b.k][1]} · ${b.min} min</div><div class="teach">${html}</div>
   <button class="btn" id="go" style="margin-top:14px">${skip?'Continuar':'Entendi, começar os exercícios'}</button>`);
  bindExit();$('#go').onclick=skip?blockDone:lpEx;
}
function lpEx(){
  if(LP.ei>=LP.queue.length)return blockDone();
  EXN=LP.n;
  const b=LP.L.blocks[LP.bi],ex=LP.queue[LP.ei];
  exView(ex,{mode:'lesson',head:lpHead(b),label:`Dia ${LP.n} · ${BLK[b.k][1]} · ${LP.ei+1}/${LP.queue.length}`,onsubmit:inp=>exSubmitLesson(ex,inp)});
}
function blockDone(){
  const L=LP.L,b=L.blocks[LP.bi],c=CS(),key=L.n+'.'+b.k;
  if(!c.blocks[key]){c.blocks[key]=today();c.credit[today()]=(c.credit[today()]||0)+b.min}
  if(b.k==='vocab')L.vocab.forEach(v=>srsAdd('v:'+v[0],{k:'v',en:v[0],pt:v[1],ex:v[3],pron:v[2],l:L.n}));
  if(b.k==='gram')L.rules.forEach(r=>srsAdd('r:'+r,{k:'r',rule:r,l:L.n}));
  save();achSoon();
  LP.bi++;
  if(b.k==='diag')return diagSummary();
  lpBlock();
}
async function aiGradeWrite(ex,inp){
  if(!S.api||!S.api.url||ex.t!=='write'||!String(inp||'').trim())return null;
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),18000);
  try{
    const r=await fetch(S.api.url,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','X-App-Token':S.api.token||''},body:JSON.stringify({mode:'grade',level:S.level||'A1',pt:S.pt||'pt',task:ex.q,model:ex.m,answer:inp})});
    if(!r.ok)return null;
    const d=await r.json();
    if(d.error||d.score==null)return null;
    return d;
  }catch(e){return null}finally{clearTimeout(to)}
}
async function aiExplain(items){
  if(!S.api||!S.api.url||!items.length)return null;
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),20000);
  try{
    const r=await fetch(S.api.url,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json','X-App-Token':S.api.token||''},body:JSON.stringify({mode:'explain',level:S.level||'A1',pt:S.pt||'pt',items})});
    if(!r.ok)return null;const d=await r.json();return d.items?d:null;
  }catch(e){return null}finally{clearTimeout(to)}
}
function exSubmitLesson(ex,inp){
  if(ex.t==='write'&&S.api&&S.api.url&&String(inp||'').trim()){
    const ov=document.createElement('div');ov.className='modal';ov.innerHTML='<div style="text-align:center"><div class="typing" style="margin:0 auto 10px"><span></span><span></span><span></span></div><b>A IA está corrigindo…</b></div>';app.appendChild(ov);
    aiGradeWrite(ex,inp).then(d=>{
      ov.remove();
      const g=gradeEx(ex,inp);
      if(d){const sc=d.score;g.ai=d;g.score=sc;g.pts=sc>=80?1:sc>=55?.5:0;g.fixed=d.corrected||'';g.ans=g.ans||d.corrected;}
      else toast('IA indisponível agora: usei a correção do app.');
      if(ex.srs)srsAnswer(ex.srs,g.pts>=1);
      recordEx(ex,g);
      showFb(ex,inp,g,()=>{LP.ei++;lpEx()});
    });
    return;
  }
  const g=gradeEx(ex,inp);
  if(ex.srs)srsAnswer(ex.srs,g.pts>=1);
  recordEx(ex,g);
  showFb(ex,inp,g,()=>{LP.ei++;lpEx()});
}
function showFb(ex,inp,g,next){
  const ok=g.pts>=1,half=g.pts>0&&g.pts<1,m=M();
  const line=ok?pick(m.ok):half?pick(m.almost):pick(m.bad);
  document.querySelectorAll('.sheet.cs').forEach(x=>x.remove());
  const sheet=document.createElement('div');
  sheet.className='sheet cs '+(ok?'ok':'bad');
  sheet.innerHTML=`<div><h3>${ok?'✅ Certo':half?'🟡 Quase':'❌ Errado'}</h3><p>${esc(line)}</p>
   ${ok?(ex.t==='tr'||ex.t==='listen'||ex.t==='write'||ex.t==='kw'?`<div class="cstep"><b>Modelo</b><div>${esc(g.ans||'')}</div></div>${g.ai&&g.ai.tip?`<div class="mut small" style="margin-top:6px">✨ ${esc(g.ai.tip)}</div>`:''}`:'')+okWhy7(ex,inp,g):corrCard(ex,inp,g)}
   <div class="row" style="margin-top:12px">${(!ok&&((ex.r&&RCD[ex.r])||(g.ai&&g.ai.check&&g.ai.check.q&&g.ai.check.a.length)))?`<button class="btn sec2" id="vf">Verificar se aprendi</button>`:''}${(!ok&&ex.t==='speak'&&S.api&&S.api.url)?`<button class="btn sec2" id="aip">🤖 Dica de pronúncia</button>`:''}${(!ok&&S.api&&S.api.url&&['fill','mc','lq','tr','order','voc','vocr','listen'].includes(ex.t))?`<button class="btn sec2" id="aiq">🤖 Explicar mais a fundo</button>`:''}<button class="btn ${ok?'ok':'bad'}" id="cont">Continuar</button></div></div>`;
  app.appendChild(sheet);
  {const ck0=$('#ck'),dk0=$('#dk');if(ck0)ck0.disabled=true;if(dk0)dk0.style.pointerEvents='none'}   // trava os botões da questão enquanto o feedback está aberto
  if(!ok&&g.ans&&ex.t!=='voc'&&!['speak','write','kw','lq','match'].includes(ex.t))speak(String(g.ans),0,1);
  const go=()=>{sheet.remove();document.removeEventListener('keydown',onk);next()};
  const onk=e=>{if(!sheet.isConnected){document.removeEventListener('keydown',onk);return}if(e.key==='Enter'&&document.activeElement.tagName!=='TEXTAREA'){e.preventDefault();go()}};
  $('#cont').onclick=go;
  const vf=$('#vf');if(vf)vf.onclick=()=>vfRun(ex,g);
  const aiq=$('#aiq');if(aiq)aiq.onclick=async()=>{
    aiq.disabled=true;aiq.textContent='🤖 Explicando…';
    const d=await aiExplain([{kind:'test',q:String(ex.q||ex.say||'').slice(0,200),user:Array.isArray(inp)?inp.join(' '):String(inp||'(em branco)'),correct:String(g.ans||'').slice(0,200),options:Array.isArray(ex.o)?ex.o:undefined}]);
    if(!d||!d.items[0]){aiq.disabled=false;aiq.textContent='🤖 Explicar mais a fundo';return toast('IA indisponível agora. Use a explicação acima.')}
    const box=document.createElement('div');box.className='cstep';box.innerHTML='<b>🤖 Explicação da IA</b><div style="white-space:pre-line">'+esc(d.items[0])+'</div>';
    const cs=sheet.querySelectorAll('.cstep');(cs.length?cs[cs.length-1]:sheet.firstElementChild).after(box);aiq.remove();
  };
  const aip=$('#aip');if(aip)aip.onclick=async()=>{
    aip.disabled=true;aip.textContent='🤖 Analisando…';
    const d=await aiExplain([{kind:'speak',q:String(g.ans||ex.a[0]),user:Array.isArray(inp)?inp.join(' '):String(inp||''),correct:String(g.ans||ex.a[0])}]);
    if(!d||!d.items[0]){aip.disabled=false;aip.textContent='🤖 Dica de pronúncia';return toast('IA indisponível agora.')}
    const box=document.createElement('div');box.className='cstep';box.innerHTML='<b>🤖 Dica da IA</b><div>'+esc(d.items[0])+'</div>';aip.replaceWith(box);
  };
  setTimeout(()=>{if(sheet.isConnected)document.addEventListener('keydown',onk)},80);
}

/* ---------- telas de exercício ---------- */
let CUR_EX=null;
function qTask(ex){
  const opt=(ex.q&&ex.q.match(/\(([^()]*\/[^()]*)\)\s*$/)||[])[1];
  switch(ex.t){
    case 'fill':return ex.q.includes('___')?'Escreva a palavra que falta na lacuna'+(opt?' (escolha entre: '+opt+')':'')+'.':'Escreva a resposta pedida.';
    case 'mc':return 'Toque na alternativa correta.';
    case 'lq':return 'Ouça e toque na alternativa correta.';
    case 'order':return 'Toque nas palavras para montar a frase em inglês, na ordem certa.';
    case 'tr':return 'Traduza esta frase do português para o inglês.';
    case 'voc':return 'Escreva o significado desta palavra em português.';
    case 'vocr':return 'Escreva esta palavra em inglês.';
    case 'listen':return 'Ouça a frase e escreva exatamente o que você ouviu.';
    case 'speak':return 'Ouça o modelo e repita a frase em voz alta, em inglês.';
    case 'kw':return 'Leia o texto e responda à pergunta.';
    case 'match':return 'Ligue cada palavra em inglês ao seu significado em português.';
    case 'write':return 'Escreva em inglês, com frases completas.';
  }
  return '';
}
function exView(ex,o){
  view='lesson';CUR_EX=ex;
  const KIND={mc:'Escolha a correta',fill:'Complete',order:'Monte a frase',tr:'Traduza para o inglês',voc:'O que significa em português?',vocr:'Como se diz em inglês?',match:'Combine as palavras',listen:'Ouça e escreva o que você ouviu',lq:'Ouça e responda',speak:'Repita em voz alta',kw:'Leia e responda',write:'Escreva'};
  const prompt=`<div class="prompt">${esc(o.label)} · ${KIND[ex.t]}</div><p class="instr">${esc(qTask(ex))}</p>`;
  const dk=ex.t==='match'?'':`<button class="lnk" id="dk" style="display:block;margin:6px auto 0">Não sei</button>`;
  let body='',bind=()=>{};
  let sent=false;                                  // evita enviar duas vezes (ex.: Verificar e depois Não sei com o feedback aberto)
  const submit=inp=>{if(sent)return;sent=true;o.onsubmit(inp)};
  const typed=(ph,area)=>{
    body=`${area?`<textarea class="tarea" id="ti" placeholder="${ph}" autocapitalize="none" spellcheck="false"></textarea>`:`<input class="type" id="ti" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${ph}">`}<button class="btn" id="ck">Verificar</button>`;
    bind=()=>{const go=()=>{const v=$('#ti').value.trim();if(!v)return toast('Escreva a resposta.');submit(v)};$('#ck').onclick=go;if(!area)$('#ti').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>$('#ti')&&$('#ti').focus(),60)};
  };
  const playBar=(txt)=>`<div class="row" style="margin:6px 0 14px"><button class="btn" id="pl">🔊 Ouvir</button><button class="btn sec2" id="ps">🐢 Devagar</button></div>${S.voice?'':'<div class="note small">A voz está desligada. Ligue o 🔊 em Perfil para fazer este exercício.</div>'}`;
  const bindPlay=txt=>{$('#pl').onclick=()=>speak(txt,0,1);$('#ps').onclick=()=>speak(txt,.55,1);setTimeout(()=>speak(txt,0,1),250)};
  if(ex.t==='mc'||ex.t==='lq'){
    const opts=shuffle(ex.o);
    body=`${ex.t==='lq'?playBar(ex.say):''}<h2 class="word" style="font-size:22px;margin:6px 0">${esc(ex.q)}</h2><div class="opts" id="opts">${opts.map(x=>`<button class="opt" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
    bind=()=>{if(ex.t==='lq')bindPlay(ex.say);$('#opts').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;$('#opts').classList.add('locked');b.classList.add(b.dataset.v===ex.a?'right':'wrong');setTimeout(()=>submit(b.dataset.v),350)}};
  }else if(ex.t==='fill'){
    body=`<h2 class="word" style="font-size:22px;margin:6px 0 4px">${esc(ex.q).replace('___','<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>')}</h2><p class="mut small" style="margin:0">Pode escrever só a palavra que falta ou a frase inteira.</p>`;
    const keep=body;typed('sua resposta');body=keep+body;
  }else if(ex.t==='tr'){
    body=`<h2 class="word" style="font-size:22px;margin:6px 0">${esc(ex.q)}</h2>`;const keep=body;typed('escreva em inglês');body=keep+body;
  }else if(ex.t==='voc'){
    body=`<h2 class="word">${esc(ex.q)}<button class="speak" id="sp1">🔊</button></h2>`;const keep=body;typed('significado em português');body=keep+body;
    const b0=bind;bind=()=>{b0();$('#sp1').onclick=()=>speak(ex.q,0,1)};
  }else if(ex.t==='vocr'){
    body=`<h2 class="word">${esc(ex.q)}</h2>${ex.ctxEx?`<p class="mut small" style="margin:0">Dica: ${esc(ex.ctxEx.replace(new RegExp('\\b'+ex.a[0].split(' ')[0]+'\\w*','i'),'_____'))}</p>`:''}`;const keep=body;typed('escreva em inglês');body=keep+body;
  }else if(ex.t==='kw'){
    body=`<div class="card2" style="font-size:16px;line-height:1.5">${esc(ex.text)}</div><h2 class="word" style="font-size:20px;margin:6px 0">${esc(ex.q)}</h2>`;const keep=body;typed('sua resposta');body=keep+body;
  }else if(ex.t==='write'){
    body=`<h2 class="word" style="font-size:20px;margin:6px 0">${esc(ex.q)}</h2>`;const keep=body;typed('escreva aqui, em inglês…',true);body=keep+body;
  }else if(ex.t==='listen'){
    body=`${playBar(ex.say)}`;const keep=body;typed('escreva o que você ouviu');body=keep+body;
    const b0=bind;bind=()=>{b0();bindPlay(ex.say)};
  }else if(ex.t==='order'){
    body=`<div class="line2" id="ln"></div><div class="bank2" id="bk"></div><button class="btn" id="ck">Verificar</button>`;
    bind=()=>{
      const words=shuffle(ex.w.slice()),sel=[],used=new Set();
      const draw=()=>{$('#ln').innerHTML=sel.length?sel.map((w,i)=>`<button class="chip2 on" data-s="${i}">${esc(w[0])}</button>`).join(''):'<span class="mut small">toque nas palavras abaixo, na ordem</span>';
        $('#bk').innerHTML=words.map((w,i)=>`<button class="chip2" data-i="${i}" ${used.has(i)?'disabled':''}>${esc(w)}</button>`).join('')};
      draw();
      $('#bk').onclick=e=>{const b=e.target.closest('.chip2');if(!b)return;const i=+b.dataset.i;used.add(i);sel.push([words[i],i]);draw()};
      $('#ln').onclick=e=>{const b=e.target.closest('.chip2');if(!b)return;const s=+b.dataset.s;used.delete(sel[s][1]);sel.splice(s,1);draw()};
      $('#ck').onclick=()=>{if(!sel.length)return toast('Monte a frase primeiro.');submit(sel.map(w=>w[0]).join(' '))};
    };
  }else if(ex.t==='match'){
    body=`<div class="pair"><div class="col" id="cl2"></div><div class="col" id="cr2"></div></div>`;
    bind=()=>{
      const L=shuffle(ex.pairs),R=shuffle(ex.pairs);let sel=null,miss=0,left=ex.pairs.length;
      $('#cl2').innerHTML=L.map(p=>`<button data-k="${esc(p[0])}">${esc(p[0])}</button>`).join('');
      $('#cr2').innerHTML=R.map(p=>`<button data-k="${esc(p[0])}">${esc(p[1])}</button>`).join('');
      const click=side=>e=>{const b=e.target.closest('button');if(!b||b.classList.contains('gone'))return;
        if(!sel||sel.side===side){app.querySelectorAll('.pair .sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel={side,k:b.dataset.k,b};return}
        if(sel.k===b.dataset.k){sel.b.classList.remove('sel');sel.b.classList.add('gone');b.classList.add('gone');sel=null;left--;if(left===0)setTimeout(()=>submit(miss),350)}
        else{miss++;sel.b.classList.remove('sel');sel=null;const c=$('#app');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}};
      $('#cl2').onclick=click('l');$('#cr2').onclick=click('r');
    };
  }else if(ex.t==='speak'){
    const st={typing:!SR};
    const draw=()=>{
      full(`${o.head}${prompt}<div class="pcard"><div class="lab">repita comigo</div><h2>${esc(ex.a[0])}<button class="sp" id="sp1" aria-label="Ouvir">🔊</button><button class="sp" id="sl1" aria-label="Devagar">🐢</button></h2><div class="mut" style="margin-top:4px">${esc(ex.q)}</div></div>
       <div class="stage">${mascot(moodKey(),100)}</div>
       ${st.typing?`<div class="send"><input class="tx" id="tx" placeholder="digite a frase em inglês…" autocomplete="off" autocapitalize="none" spellcheck="false"><button id="sd">Enviar</button></div>`:`<div class="micr"><button class="micb" id="mic" data-keep="1" aria-label="Falar">🎙️</button><small id="ml"><b>toque para falar</b><br>um toque para começar, outro quando terminar</small></div>`}
       ${SR?`<div style="text-align:center"><button class="lnk" id="tg">${st.typing?'falar em voz alta':'digitar em vez de falar'}</button></div>`:micHint()}<button class="lnk" id="dk" style="display:block;margin:6px auto 0">Não sei</button>`);
      bindExit();$('#sp1').onclick=()=>speak(ex.a[0],0,1);$('#sl1').onclick=()=>speak(ex.a[0],.55,1);
      if(st.typing){const send=()=>{const v=$('#tx').value.trim();if(v)submit([v])};$('#sd').onclick=send;$('#tx').onkeydown=e=>{if(e.key==='Enter')send()}}else bindMic($('#mic'),alts=>submit(alts));
      const tg=$('#tg');if(tg)tg.onclick=()=>{stopListen();st.typing=!st.typing;draw()};
      $('#dk').onclick=()=>{stopListen();submit([''])};
      setTimeout(()=>speak(ex.a[0],0,1),250);
    };
    return draw();
  }
  full(`${o.head}${prompt}${body}${dk}`);
  bindExit();bind();
  const d=$('#dk');if(d)d.onclick=()=>submit(ex.t==='match'?9:(ex.t==='mc'||ex.t==='lq')?'':'');
}

/* ---------- testes (final da aula e semanal) ---------- */
function testIntro(b){
  const L=LP.L;
  view='lesson';
  full(`${lpHead(b)}<div class="teach"><h2>${b.weekly?'Avaliação semanal':'Teste final da aula'}</h2><p>${b.n||10} questões sobre o que você estudou. Não mostro a correção durante o teste: no final você recebe o <b>gabarito comentado</b>, com a explicação de cada erro.</p><ul><li>Meta para avançar: <b>80%</b>.</li><li>Pode tocar em <b>Não sei</b>: conta como erro e ajuda a mirar a revisão.</li></ul></div><button class="btn" id="go" style="margin-top:14px">Começar o teste</button>`);
  bindExit();$('#go').onclick=()=>testStart(b);
}
function testStart(b){
  const L=LP.L,lessons=b.from||[L.n],pool=[];
  lessons.forEach(m=>LESSONS[m].blocks.forEach(x=>{if(x.ex&&(b.pool||[]).includes(x.k))x.ex.forEach(e=>{if(e.t!=='match'&&e.t!=='speak'&&e.t!=='write'&&!e.diag)pool.push(e)})}));
  const items=shuffle(pool).slice(0,b.n||10).map(e=>Object.assign({},e,{inTest:true}));
  LP.test={b,items,i:0,res:[]};
  testNext();
}
function testNext(){
  const T=LP.test;
  if(T.i>=T.items.length)return testFinish();
  const ex=T.items[T.i];
  exView(ex,{mode:'test',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${T.i/T.items.length*100}%"></i></div><span class="chip">📝 ${T.i+1}/${T.items.length}</span></div>`,label:`Teste · questão ${T.i+1}`,onsubmit:inp=>{
    const g=gradeEx(ex,inp);recordEx(ex,g);T.res.push({ex,inp,g});T.i++;testNext();
  }});
}
function testFinish(){
  const T=LP.test,L=LP.L,c=CS(),n=L.n;
  const pct=Math.round(T.res.reduce((a,r)=>a+r.g.pts,0)/T.res.length*100);
  const bySk={};T.res.forEach(r=>{const k=r.ex.sk;(bySk[k]=bySk[k]||[0,0]);bySk[k][0]++;bySk[k][1]+=r.g.pts});
  const st=c.lessons[n]||(c.lessons[n]={best:0,attempts:0});
  st.attempts++;st.best=Math.max(st.best,pct);st.date=today();
  const pass=pct>=80;if(pass){st.done=true;award(20)}
  if(!pass)LP.fails++;
  const bk=L.n+'.test';if(!c.blocks[bk]){c.blocks[bk]=today();c.credit[today()]=(c.credit[today()]||0)+T.b.min}
  c.tests.push({n,kind:T.b.weekly?'semanal':'aula',pct,date:today(),sk:Object.fromEntries(Object.entries(bySk).map(([k,v])=>[k,Math.round(v[1]/v[0]*100)]))});
  save();achSoon();
  const wrong=T.res.filter(r=>r.g.pts<1);
  view='lesson';
  full(`<div class="res"><div class="big">${pass?'🏆':pct>=60?'😐':'📚'}</div><h2>${pct}% no ${T.b.weekly?'teste semanal':'teste da aula'}</h2>
   <p class="${pass?'up':'dn'}" style="font-weight:800">${pass?'Aprovado! Você domina o conteúdo (meta 80%).':'Abaixo de 80%. Revise os erros abaixo e refaça o teste.'}</p>
   <div class="card2" style="text-align:left"><b>Por habilidade</b>${Object.entries(bySk).map(([k,v])=>{const p=Math.round(v[1]/v[0]*100);return `<div class="mission"><span style="min-width:120px">${SKI[k]} ${SKN[k]}</span><div class="bar ${p>=80?'g':''}"><i style="width:${p}%"></i></div><span>${p}%</span></div>`}).join('')}</div></div>
   <div class="sec">Gabarito comentado (${wrong.length} erro${wrong.length===1?'':'s'})</div>
   ${wrong.length?wrong.map((r,i)=>`<details class="cd"><summary>${i+1}. ${esc(String(r.ex.q||(r.ex.t==='listen'?'Listening: escreva o que ouviu':'Exercício')).replace('___','_____'))}</summary>${corrCard(r.ex,r.inp,r.g)}</details>`).join(''):'<p class="mut">Nenhum erro. Excelente!</p>'}
   ${wrong.length&&S.api&&S.api.url?'<button class="btn sec2" id="aiex" style="margin-top:10px">🤖 Explicar meus erros com IA</button><div id="aiexo"></div>':''}
   <div style="display:grid;gap:10px;margin-top:14px">
    ${pass||LP.fails>=2?`<button class="btn" id="nx">${pass?'Continuar a aula (revisão final)':'Continuar mesmo assim (não recomendado)'}</button>`:''}
    ${pass?'':`<button class="btn" id="rt">Refazer o teste</button>`}
    <button class="btn sec2" id="bk">Voltar ao curso</button></div>`);
  const aib=$('#aiex');if(aib)aib.onclick=async()=>{
    aib.disabled=true;aib.textContent='🤖 A IA está analisando…';
    const its=wrong.slice(0,8).map(r=>({kind:r.ex.t==='speak'?'speak':'test',q:String(r.ex.q||r.ex.say||'').slice(0,200),user:Array.isArray(r.inp)?r.inp.join(' '):String(r.inp||''),correct:String(r.g.ans||'').slice(0,200)}));
    const d=await aiExplain(its);
    if(!d){aib.disabled=false;aib.textContent='🤖 Explicar meus erros com IA';return toast('IA indisponível agora. Use o gabarito acima.')}
    aib.remove();$('#aiexo').innerHTML='<div class="card2" style="text-align:left"><b>🤖 Explicação da IA</b>'+d.items.map((t,i)=>`<p style="margin:8px 0"><b>${i+1}.</b> ${esc(t)}</p>`).join('')+(d.summary?`<p class="mut small" style="margin:8px 0 0">${esc(d.summary)}</p>`:'')+'</div>';
  };
  const nx=$('#nx');if(nx)nx.onclick=()=>{if(!pass){st.skipped=true;save()}LP.bi++;lpBlock()};
  const rt=$('#rt');if(rt)rt.onclick=()=>testStart(T.b);
  $('#bk').onclick=()=>{LP=null;curso()};
}

/* ---------- diagnóstico e fim do dia ---------- */
function diagSummary(){
  const c=CS(),est={};
  Object.keys(SKN).forEach(k=>{est[k]=skillEst(k,c.diagSk)});
  c.diag={d:today(),est};save();
  view='lesson';
  full(`<div class="res" style="padding-top:10px"><div class="big">🧭</div><h2>Seu diagnóstico</h2><p class="mut" style="max-width:420px;margin:8px auto">Estimativa por habilidade, a partir das suas respostas. Ela muda conforme você avança.</p></div>
   <div class="card2">${Object.keys(SKN).map(k=>{const e=est[k],p=skillPct(k,c.diagSk);return `<div class="mission"><span style="min-width:150px">${SKI[k]} ${SKN[k]}</span><div class="bar ${p>=80?'g':''}"><i style="width:${p||0}%"></i></div><span class="chip" style="padding:2px 9px">${e||'—'}</span></div>`}).join('')}</div>
   <p class="mut small">“pré-A1” significa que a base ainda precisa de reforço antes do A1. “—” é pouca informação.</p>
   <button class="btn" id="go" style="margin-top:10px">Começar a aula</button>`);
  $('#go').onclick=lpBlock;
}
function lpFinishDay(){
  const L=LP.L,c=CS(),n=L.n,st=c.lessons[n]||{},next=LESSONS[n+1];
  view='lesson';
  const act=minsActive(),cred=minsCredit();
  full(`<div class="res"><div class="big">${st.done?'🎓':'📚'}</div><h2>Dia ${n} concluído</h2>
   <p class="mut" style="max-width:430px;margin:8px auto">${st.done?(n>=DAYS?'Parabéns: você concluiu os 60 dias do curso! Veja o plano do próximo ciclo na aba Dados e mantenha a revisão diária.':'Você passou no teste (meta de 80%). A próxima aula está liberada.'):'Aula concluída, mas o teste ficou abaixo de 80%: refaça o teste para liberar a próxima.'}</p>
   <div class="stats"><span class="chip">⏱ ${cred}/90 min de aula hoje</span><span class="chip">🕒 ${act} min ativos</span><span class="chip">📝 ${st.best||0}%</span></div></div>
   <div style="display:grid;gap:10px;margin-top:8px">
   ${act<90?`<button class="btn sec2" id="ex">➕ Treino extra para completar os 90 min</button>`:''}
   ${st.done&&next?`<button class="btn" id="nx">Ver o Dia ${n+1}</button>`:''}
   <button class="btn ${st.done&&next?'sec2':''}" id="bk">Voltar ao curso</button></div>`);
  const nx=$('#nx');if(nx)nx.onclick=()=>{LP=null;cursoDia(n+1)};
  const ex=$('#ex');if(ex)ex.onclick=extraStart;
  $('#bk').onclick=()=>{LP=null;curso()};
  checkAch();
}
function extraStart(){
  const c=CS(),pool=[];
  Object.values(LESSONS).forEach(L=>{if(L.n<=LP.n)L.blocks.forEach(b=>{(b.ex||[]).forEach(e=>{if(!e.diag&&e.t!=='match'&&e.t!=='speak'&&e.t!=='write')pool.push(e)})})});
  LP.queue=srsDue().slice(0,5).map(([id,v])=>itemToEx(id,v)).concat(shuffle(pool).slice(0,7).map(e=>Object.assign({},e,{inTest:true})));
  LP.ei=0;LP.extra=true;
  const go=()=>{
    if(LP.ei>=LP.queue.length){const a=minsActive();LP.queue=[];toast(a>=90?'Meta de 90 minutos batida! 🎉':'Treino extra concluído');return lpFinishDay()}
    const ex=LP.queue[LP.ei];
    exView(ex,{mode:'extra',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${LP.ei/LP.queue.length*100}%"></i></div><span class="chip">➕ extra</span></div>`,label:`Treino extra · ${LP.ei+1}/${LP.queue.length}`,onsubmit:inp=>{
      const g=gradeEx(ex,inp);if(ex.srs)srsAnswer(ex.srs,g.pts>=1);recordEx(ex,g);showFb(ex,inp,g,()=>{LP.ei++;go()});
    }});
  };
  go();
}
/* ============================================================
   TELAS DO CURSO: lista de dias, página do dia, painel de evolução
   ============================================================ */
function lessonState(n){
  const L=LESSONS[n];if(!L)return 'prep';
  const c=CS(),st=c.lessons[n];
  if(st&&st.done)return 'done';
  if(n===1)return 'open';
  const p=c.lessons[n-1];
  return(p&&(p.done||p.skipped))?'open':'locked';
}
function nextDay(){for(let n=1;n<=DAYS;n++){const s=lessonState(n);if(s==='open')return n;if(s==='prep')return null}return null}
const doneDays=()=>Object.values(CS().lessons).filter(x=>x.done).length;
function blockStatus(L,b){const c=CS();if(c.blocks[L.n+'.'+b.k])return 'done';return 'todo'}

function courseHomeCard(){
  const n=nextDay(),L=n&&LESSONS[n],due=srsDue().length,cr=minsCredit();
  return `<button class="card2 msn" id="gcurso"><div class="msnh"><span class="lab" style="margin:0">Missão de hoje</span><span class="chip">${doneDays()}/${DAYS} dias</span></div>
   <div class="msnt">${isSunday()&&!canStudyToday()?'Domingo é descanso. Volte segunda para o Dia '+n+'.':L?`Dia ${n} · ${esc(PLAN_T[n-1])}`:'Todas as aulas disponíveis foram concluídas'}</div>
   <div class="bar"><i style="width:${Math.min(100,cr/90*100)}%"></i></div>
   <div class="mut small" style="margin-top:6px">${cr}/90 min de aula hoje · ${due} ${due===1?'item':'itens'} para revisar</div></button>`;
}
function dayListHtml(n){
  const L=LESSONS[n],c=CS();if(!L)return '';
  const rows=L.blocks.map(b=>{
    const done=!!(c.blocks&&c.blocks[n+'.'+b.k]);
    const started=!done&&(b.ex||[]).some(e=>c.done[e.id]!==undefined);
    const nm=(typeof BLK!=='undefined'&&BLK[b.k])?BLK[b.k]:['•',b.k];
    return {done,started,ic:nm[0],name:nm[1],min:b.min};
  });
  const i=rows.findIndex(r=>!r.done);if(i>=0)rows[i].next=true;
  return '<div class="dl45">'+rows.map(r=>`<div class="dl45r ${r.done?'done':r.next?'next':''}"><span class="dl45i">${r.done?'✅':r.next?'▶':r.started?'◐':'○'}</span><span class="dl45n">${r.ic} ${esc(r.name)}</span><span class="dl45m">${r.min} min</span></div>`).join('')+'</div>';
}
function curso(){
  const c=CS(),n=nextDay(),due=srsDue().length,cr=minsCredit(),L=n&&LESSONS[n];
  const weeks=[];for(let w=1;w<=9;w++){const from=(w-1)*7+1,to=Math.min(w*7,DAYS);const rows=[];for(let i=from;i<=to;i++)rows.push(i);weeks.push({w,rows,from,to})}
  const tk0=fmtD(new Date()),sd=scheduledDay(),started=!!(S.cur&&S.cur.start&&c.lessons[1]);
  const pace=!started||!n?'':(n<sd?`<span class="chip" style="color:var(--bad)">${sd-n} ${sd-n===1?'dia':'dias'} de atraso</span>`:n>sd?`<span class="chip" style="color:var(--ok)">adiantado</span>`:`<span class="chip" style="color:var(--ok)">no ritmo</span>`);
  shell(`<div class="top"><h2>Curso</h2><span class="chip">${doneDays()}/${DAYS}</span></div>
  <div class="card2"><div class="ringrow">${ring(doneDays()/DAYS,doneDays()+'/'+DAYS)}<div><b>Programa de 60 dias</b><div class="mut small">90 minutos por dia · segunda a sábado (domingo é descanso) · a cada 6 aulas, o 7º dia é revisão das 6 anteriores</div><div class="mut small" style="margin-top:4px">Para avançar: 80% no teste de cada aula. ${pace}</div></div></div></div>
  ${isSunday()?`<div class="card2" style="border-color:var(--acc2)"><b>😴 Hoje é domingo: descanso</b><div class="mut small" style="margin-top:4px">${canStudyToday()?'Você escolheu estudar hoje. Tudo certo, mas descanse também.':'Seu plano é de segunda a sábado. Volte segunda-feira. Sua sequência de dias não é quebrada.'}</div></div>`:''}
  ${L?`<div class="card2"><div class="prompt" style="margin:0">Próxima aula</div><h3 style="margin:4px 0">Dia ${n} · ${esc(PLAN_T[n-1])}</h3><div class="mut small">${dayMin(L)} min · ${L.blocks.length} partes</div>${dayListHtml(n)}<button class="btn" id="go" style="margin-top:10px">${hasProgress(n)?'Continuar o Dia '+n:'Começar o Dia '+n}</button></div>`:''}
  <div class="row" style="margin-bottom:12px"><button class="btn sec2" id="rv">🔁 Revisão espaçada<small>${due} ${due===1?'item':'itens'} hoje</small></button><button class="btn sec2" id="pn">📊 Painel de evolução<small>notas e níveis</small></button></div>
  <div class="card2" style="padding:12px 14px"><b>Hoje</b><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,cr/90*100)}%"></i></div><div class="mut small" style="margin-top:4px">${cr}/90 min de aula concluídos · ${minsActive()} min de estudo ativo</div></div>
  ${weeks.map(({w,rows,from,to})=>`<div class="sec">${esc(WEEKT[w])}</div><div class="mut small" style="margin:-4px 0 6px">${dLabel(studyDate(from))} a ${dLabel(studyDate(to))}</div><div class="card2" style="padding:4px 14px">${rows.map(i=>{const s=lessonState(i),st=c.lessons[i];
    const ic=s==='done'?'✅':s==='open'?'▶️':s==='locked'?'🔒':'🛠️',tag=s==='prep'?'em preparação':s==='locked'?'libera ao passar no teste anterior':s==='done'?`teste ${st.best}%`:(hasProgress(i)?'em andamento':'disponível');
    return `<div class="dayrow" ${s==='open'||s==='done'?`data-d="${i}" style="cursor:pointer"`:''}><span class="mn">Dia ${i}${i%7===0&&i<=56?' 🔁':''}</span><div style="flex:1"><b>${esc(PLAN_T[i-1])}</b><div class="mut small">${dLabel(studyDate(i))}${fmtD(studyDate(i))===tk0?' · hoje':''} · ${tag}</div></div><span>${ic}</span></div>`}).join('')}</div>`).join('')}
  <div class="card2"><div class="mut small">Início do plano: <b>${dLabel(planStart())}</b>${c.start?'':' (começa quando você abrir o Dia 1)'}</div><button class="lnk" id="cs" style="margin-top:4px">Alterar a data de início</button></div>`,'curso');
  const csb=$('#cs');if(csb)csb.onclick=()=>{const md=modal(`<h2>Data de início</h2><p>Escolha o dia em que você começa o Dia 1. Domingos são pulados.</p><input class="tx" type="date" id="dt" value="${fmtD(planStart())}"><div class="row" style="margin-top:12px"><button class="btn sec2" id="no">Cancelar</button><button class="btn" id="ok">Salvar</button></div>`);md.querySelector('#no').onclick=()=>md.remove();md.querySelector('#ok').onclick=()=>{const v=md.querySelector('#dt').value;if(!v)return;S.cur=S.cur||{};CS().start=fmtD(nextStudyDate(parseD(v)));save();md.remove();curso()}};
  const g=$('#go');if(g)g.onclick=()=>cursoDia(n);
  $('#rv').onclick=()=>srsSession();$('#pn').onclick=cursoPainel;
  app.querySelectorAll('[data-d]').forEach(r=>r.onclick=()=>cursoDia(+r.dataset.d));
}
function hasProgress(n){const L=LESSONS[n];if(!L)return false;const c=CS();return L.blocks.some(b=>(b.ex||[]).some(e=>c.done[e.id]!==undefined))}
function cursoDia(n){
  const L=LESSONS[n];if(!L)return curso();
  const c=CS(),st=c.lessons[n]||{},cr=minsCredit();
  const doneEx=L.blocks.reduce((a,b)=>a+(b.ex||[]).filter(e=>c.done[e.id]!==undefined).length,0),totEx=L.blocks.reduce((a,b)=>a+(b.ex||[]).length,0);
  view='dia';
  full(`<button class="back" id="b">← Curso</button>
  <div class="hero"><div class="prompt" style="margin:0">${dLabel(studyDate(n))} · ${L.review?'dia de revisão':'dia de aula'}</div><h2>Dia ${n}: ${esc(PLAN_T[n-1])}</h2><p>${dayMin(L)} minutos, divididos em ${L.blocks.length} partes.${L.review?' Revisão das 6 aulas anteriores, com avaliação semanal.':''}</p></div>
  <div class="card2" style="padding:4px 14px">${L.blocks.map(b=>{const s=blockStatus(L,b);return `<div class="dayrow"><span class="mn">${b.min} min</span><div style="flex:1">${BLK[b.k][0]} <b>${esc(b.title)}</b></div><span>${s==='done'?'✅':'⬜'}</span></div>`}).join('')}
   <div class="dayrow" style="font-weight:800"><span class="mn">${dayMin(L)} min</span><div style="flex:1">Total do dia</div><span>${dayMin(L)===90?'⏱':'⚠️'}</span></div></div>
  <div class="card2"><div class="mut small">Exercícios feitos: ${doneEx}/${totEx}${st.best?` · melhor teste: ${st.best}%`:''}</div>
   <div class="bar" style="margin-top:6px"><i style="width:${totEx?doneEx/totEx*100:0}%"></i></div>
   <div class="mut small" style="margin-top:6px">Hoje: ${cr}/90 min de aula concluídos · ${minsActive()} min de estudo ativo.</div></div>
  <div class="card2"><b>Regras deste dia</b>${L.rules.map(r=>{const x=c.rules[r],p=x&&x[0]?Math.round(x[1]/x[0]*100):null;return `<div class="mission"><span style="flex:1">${esc(RCD[r].n)}</span><span class="chip" style="padding:2px 9px">${p===null?'novo':p+'%'}</span></div>`}).join('')}</div>
  <button class="btn" id="go">${doneEx>0&&doneEx<totEx?'Continuar o Dia '+n:st.done?'Refazer a revisão do dia':'Começar o Dia '+n}</button>
  ${doneEx>0?`<button class="btn sec2" id="rd" style="margin-top:10px">Refazer o dia do começo</button>`:''}`);
  $('#b').onclick=curso;
  $('#go').onclick=()=>{if(st.done&&doneEx>=totEx){/* revisão do dia */}lessonStart(n)};
  const rd=$('#rd');if(rd)rd.onclick=()=>{if(!confirm('Apagar as respostas deste dia e recomeçar?'))return;L.blocks.forEach(b=>{(b.ex||[]).forEach(e=>{delete c.done[e.id]});delete c.blocks[n+'.'+b.k]});save();cursoDia(n)};
}
function srsSession(){
  if(!canStudyToday())return restScreen(curso,srsSession);
  const due=srsDue().slice(0,15);
  if(!due.length){toast('Nada para revisar agora. Volte amanhã!');return curso()}
  LP={n:0,L:{n:0,blocks:[]},bi:0,queue:due.map(([id,v])=>itemToEx(id,v)),ei:0,total:due.length,base:0,fails:0,seen:{}};
  tickOn();
  const go=()=>{
    if(LP.ei>=LP.queue.length){LP=null;toast('Revisão concluída');return curso()}
    const ex=LP.queue[LP.ei];
    exView(ex,{mode:'srs',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${LP.ei/LP.queue.length*100}%"></i></div><span class="chip">🔁 ${LP.ei+1}/${LP.queue.length}</span></div>`,label:'Revisão espaçada',onsubmit:inp=>{
      const g=gradeEx(ex,inp);srsAnswer(ex.srs,g.pts>=1);recordEx(ex,g);showFb(ex,inp,g,()=>{LP.ei++;go()});
    }});
  };
  EXN=1;go();
}

/* ---------- treino focado em uma regra (painel de erros) ---------- */
function ruleDrill(rule){
  if(!canStudyToday())return restScreen(cursoPainel,()=>ruleDrill(rule));
  const pool=[];
  Object.values(LESSONS).forEach(L=>L.blocks.forEach(b=>(b.ex||[]).forEach(e=>{if(e.r===rule&&!e.diag&&['mc','fill','order','tr'].includes(e.t))pool.push(e)})));
  const q=seedShuffle(pool,Date.now()%100000).slice(0,10).map(e=>Object.assign({},e));
  if(!q.length){toast('Ainda não há exercícios desta regra.');return cursoPainel()}
  LP={n:0,L:{n:0,blocks:[]},bi:0,queue:q,ei:0,total:q.length,base:0,fails:0,seen:{},drill:true};
  tickOn();
  const go=()=>{
    if(LP.ei>=LP.queue.length){LP=null;toast('Treino concluído');return cursoPainel()}
    const ex=LP.queue[LP.ei];
    exView(ex,{mode:'drill',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${LP.ei/LP.queue.length*100}%"></i></div><span class="chip">🎯 ${LP.ei+1}/${LP.queue.length}</span></div>`,label:'Treino: '+RCD[rule].n,onsubmit:inp=>{
      const g=gradeEx(ex,inp);recordEx(ex,g);showFb(ex,inp,g,()=>{LP.ei++;go()});
    }});
  };
  EXN=1;go();
}
/* ---------- painel de evolução ---------- */
function timeChart(ds){
  const W=320,H=140,L=30,Rr=8,T=10,B=22,iw=W-L-Rr,ih=H-T-B,mx=Math.max(100,...ds.map(d=>minsActive(d)));
  const x=i=>L+iw*(i+.5)/ds.length,y=v=>T+ih*(1-v/mx),bw=iw/ds.length*.6;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minutos de estudo por dia">
   <line x1="${L}" x2="${W-Rr}" y1="${y(90)}" y2="${y(90)}" stroke="var(--acc2)" stroke-dasharray="4 4"/><text x="${L-5}" y="${y(90)+4}" font-size="10" text-anchor="end" fill="var(--mut)">90</text>
   <line x1="${L}" x2="${W-Rr}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line)"/><text x="${L-5}" y="${y(0)+4}" font-size="10" text-anchor="end" fill="var(--mut)">0</text>
   ${ds.map((d,i)=>{const m=minsActive(d);return m?`<rect x="${(x(i)-bw/2).toFixed(1)}" y="${y(m).toFixed(1)}" width="${bw.toFixed(1)}" height="${(T+ih-y(m)).toFixed(1)}" rx="3" fill="${m>=90?'var(--ok)':'var(--acc)'}" opacity=".8"/>`:''}).join('')}
   <text x="${L}" y="${H-6}" font-size="10" fill="var(--mut)">${dd(ds[0])}</text><text x="${W-Rr}" y="${H-6}" font-size="10" text-anchor="end" fill="var(--mut)">hoje</text></svg>`;
}
function cursoPainel(){
  const c=CS(),n=nextDay(),d14=lastDays(14),d30=lastDays(30),a30=agg(d30,'course'),a7=agg(lastDays(7),'course'),b7=agg(lastDays(14).slice(0,7),'course');
  const dl=(a7.p!==null&&b7.p!==null)?a7.p-b7.p:null;
  const items=Object.values(c.items),mastered=items.filter(x=>x.box>=3).length,learned=items.filter(x=>x.box>=1).length;
  const stages=SRS_INT.map((d,i)=>items.filter(x=>x.box===i).length);
  const ruleRows=Object.entries(c.rules).map(([id,v])=>({id,n:v[0],p:Math.round(v[1]/v[0]*100)})).filter(x=>RCD[x.id]);
  const dom=ruleRows.filter(x=>x.n>=3&&x.p>=80).sort((a,b)=>b.p-a.p),rev=ruleRows.filter(x=>!(x.n>=3&&x.p>=80)).sort((a,b)=>a.p-b.p);
  const errs=Object.entries(c.errs).filter(([k])=>RCD[k]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const est=Object.keys(SKN).map(k=>({k,e:skillEst(k),p:skillPct(k)}));
  const order=['pré-A1','A1','A2','B1'],known=est.filter(x=>x.e&&['gram','vocab','writing','listen'].includes(x.k)).map(x=>order.indexOf(x.e));
  const geral=known.length?order[Math.min(...known)]:null;
  const tests=c.tests.slice(-8);
  const tToday=minsActive(),tWeek=lastDays(7).reduce((a,d)=>a+minsActive(d),0);
  shell(`<button class="back" id="b">← Curso</button><div class="top"><h2>Painel de evolução</h2></div>
  <div class="kpis">
   <div class="kpi"><small>Dias concluídos</small><b>${doneDays()}/${DAYS}</b><span class="dl mut">${n?'Próxima: Dia '+n:'—'}</span></div>
   <div class="kpi"><small>Acerto no curso (30 dias)</small><b>${a30.p===null?'—':a30.p+'%'}</b>${dl===null?'':`<span class="dl ${dl>=0?'up':'dn'}">${dl>=0?'▲ +':'▼ '}${dl} pts na semana</span>`}</div>
   <div class="kpi"><small>Estudo hoje</small><b>${tToday} min</b><span class="dl mut">meta: 90 min</span></div>
   <div class="kpi"><small>Nível estimado (geral)</small><b>${geral||'—'}</b><span class="dl mut">${geral?'estimativa':'faça o diagnóstico'}</span></div>
  </div>
  <div class="sec">Tempo de estudo por dia</div><div class="chart">${timeChart(d14)}<p class="mut small" style="margin:4px 4px 0">Barras verdes: dias que bateram os 90 min. Esta semana: ${tWeek} min.</p></div>
  <div class="sec">Evolução do acerto no curso</div><div class="chart">${evoChart(d14,'course')}</div>
  <div class="sec">Nível por habilidade (estimativa)</div>
  <div class="card2">${est.map(x=>`<div class="mission"><span style="min-width:150px">${SKI[x.k]} ${SKN[x.k]}</span><div class="bar ${x.p>=80?'g':''}"><i style="width:${x.p||0}%"></i></div><span class="chip" style="padding:2px 9px">${x.e||'—'}</span></div>`).join('')}<p class="mut small" style="margin:8px 0 0">Estimativa a partir das suas respostas, por nível (A1, A2, B1). Com poucas respostas aparece “—”.</p></div>
  <div class="sec">Resultados dos testes</div>
  <div class="card2" style="padding:4px 14px">${tests.length?tests.map(t=>`<div class="mission"><span style="min-width:96px" class="mut">${dd(t.date)} · Dia ${t.n}</span><div class="bar ${t.pct>=80?'g':''}"><i style="width:${t.pct}%"></i></div><span style="min-width:60px;text-align:right">${t.pct}% ${t.pct>=80?'✅':'⚠️'}</span></div>`).join(''):'<p class="mut small" style="margin:12px 0">Nenhum teste feito ainda.</p>'}</div>
  <div class="sec">Conteúdos dominados</div>
  <div class="card2">${dom.length?dom.map(x=>`<div class="mission"><span style="flex:1">✅ ${esc(RCD[x.id].n)}</span><span class="chip" style="padding:2px 9px">${x.p}%</span></div>`).join(''):'<p class="mut small" style="margin:6px 0">Ainda nenhum. Uma regra fica “dominada” com 80% ou mais em pelo menos 3 respostas.</p>'}</div>
  <div class="sec">Para revisar</div>
  <div class="card2">${rev.length?rev.slice(0,8).map(x=>`<div class="mission"><span style="flex:1">🔁 ${esc(RCD[x.id].n)}</span><span class="chip" style="padding:2px 9px">${x.p}%</span></div>`).join(''):'<p class="mut small" style="margin:6px 0">Nada pendente. Faça os exercícios para eu mapear.</p>'}</div>
  <div class="sec">Erros mais frequentes</div>
  <div class="card2">${errs.length?errs.map(([k,v])=>`<div class="ins"><span class="ic">✏️</span><div><b>${esc(RCD[k].n)} <span class="mut">(${v}×)</span></b><small>${esc(RCD[k].rule)}</small><button class="btn sec2 drl" data-r="${esc(k)}" style="margin-top:8px;padding:8px 12px">🎯 Treinar só isso</button></div></div>`).join(''):'<p class="mut small" style="margin:6px 0">Nenhum erro registrado ainda.</p>'}</div>
  <div class="sec">Vocabulário e revisão espaçada</div>
  <div class="card2"><div class="kpis" style="margin:0"><div class="kpi"><small>Itens aprendidos</small><b>${learned}</b></div><div class="kpi"><small>Dominados (7+ dias)</small><b>${mastered}</b></div></div>
   <div class="mut small" style="margin:10px 0 4px">Itens por etapa (mesmo dia · 1 · 3 · 7 · 15 · 30 dias)</div>
   <div style="display:flex;gap:6px">${stages.map((v,i)=>`<div style="flex:1;text-align:center"><div class="chip" style="display:block;padding:4px 0">${v}</div><div class="mut small">${['0','1','3','7','15','30'][i]}d</div></div>`).join('')}</div>
   <button class="btn sec2" id="rv" style="margin-top:12px">🔁 Revisar agora (${srsDue().length})</button></div>`,'curso');
  $('#b').onclick=curso;$('#rv').onclick=srsSession;document.querySelectorAll('.drl').forEach(b=>b.onclick=()=>ruleDrill(b.dataset.r));
}

/* ---------- integração com o app ---------- */
ACH.push(
 {id:'c1',ic:'🏫',t:'Dia 1 concluído',d:'Você passou no teste do primeiro dia.',ok:()=>{const x=CS().lessons[1];return !!(x&&x.done)}},
 {id:'c80',ic:'🎓',t:'Teste com 80%+',d:'Você atingiu a meta de 80% em um teste.',ok:()=>CS().tests.some(t=>t.pct>=80)},
 {id:'cw1',ic:'🏆',t:'Semana 1 completa',d:'Concluiu os 7 primeiros dias do curso.',ok:()=>[1,2,3,4,5,6,7].every(n=>{const x=CS().lessons[n];return x&&x.done})}
);
initLessons();
