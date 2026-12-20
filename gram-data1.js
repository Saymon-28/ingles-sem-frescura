/* ============================================================
   REVISÃO GRAMATICAL (adulto) — CONTEÚDO, módulo 1: Fundamentos (A1)
   Cada tópico: steps (regra em etapas com verificação), ex (exemplos),
   cmp (comparar), br (erros dos brasileiros), alt (outras explicações),
   P prática · B construir frases · T teste · R reverificação (itens diferentes)
   ============================================================ */
const GMT=[];
const GMM=[
 {id:1,n:'Fundamentos da frase',lv:'A1',em:'🧱'},
 {id:2,n:'Verbos auxiliares',lv:'A1–A2',em:'🔧'},
 {id:3,n:'Tempos verbais',lv:'A1–A2',em:'⏱️'},
 {id:4,n:'Outros conteúdos essenciais',lv:'A1–A2',em:'🧩'}
];
const GT=o=>GMT.push(o);
const _opts=s=>s.split('|');
const M_=(q,o,a,d)=>({t:'mc',q,o:_opts(o),a,d:d||1});
const F_=(q,a,d)=>({t:'fill',q,a:a.split('/'),d:d||1});
const O_=(s,d)=>({t:'order',w:s.replace(/[.?!,]/g,'').split(' ').map((w,i)=>i===0?w.toLowerCase():w),a:[s],d:d||2});
const T_=(pt,en,d)=>({t:'tr',q:pt,a:en.split('|'),d:d||2});

GT({id:'frase',m:1,n:'Estrutura da frase',lv:'A1',
 rule:'A ordem básica é Sujeito + Verbo + Complemento (quem + faz + o quê). O sujeito nunca some.',
 why:'Em inglês a frase precisa de sujeito e segue a ordem sujeito + verbo + complemento.',
 steps:[
  {h:'A frase tem 3 peças',t:'<p>Toda frase afirmativa em inglês segue a ordem <b>Sujeito + Verbo + Complemento</b>.</p><p>Sujeito = <b>quem</b> faz. Verbo = <b>a ação</b>. Complemento = <b>o quê / onde / quando</b>.</p><p><b>I</b> (sujeito) <b>work</b> (verbo) <b>in a bank</b> (complemento).</p>',c:['Qual é o sujeito em “She drives a truck”?','She|drives|a truck','She']},
  {h:'O sujeito não pode sumir',t:'<p>Em português dizemos “<i>Moro em Belo Horizonte</i>”, sem o “eu”. Em inglês o sujeito é <b>obrigatório</b>: <b>I live in Belo Horizonte</b>.</p><p>Até para “está chovendo” usamos um sujeito: <b>It is raining</b>.</p>',c:['Qual está correta?','Live in Recife.|I live in Recife.|Live I in Recife.','I live in Recife.']},
  {h:'Lugar e tempo vão no final',t:'<p>Informações de lugar e de tempo normalmente ficam no <b>final</b>:</p><p><b>We start the meeting at nine.</b><br><b>She works in Lima every week.</b></p>',c:['Qual ordem está correta?','At nine we start the meeting.|We start the meeting at nine.|Start we the meeting at nine.','We start the meeting at nine.']}],
 ex:[['I work in a bank.','Eu trabalho em um banco.'],['She drives a truck.','Ela dirige um caminhão.'],['We start at nine.','Nós começamos às nove.'],['They need a new report.','Eles precisam de um novo relatório.'],['It is raining.','Está chovendo.']],
 cmp:{h:['','Português','Inglês'],r:[['Sem sujeito','Moro em Recife.','I live in Recife.'],['Chuva','Está chovendo.','It is raining.'],['Ordem','Eu leio o relatório.','I read the report.']]},
 br:[['Live in São Paulo.','I live in São Paulo.','O sujeito é obrigatório.'],['Is raining.','It is raining.','Use “it” quando não há um “alguém”.']],
 alt:['<p>Pense em 3 caixinhas: <b>[QUEM] [FAZ] [O QUÊ]</b>.</p><p>[Maria] [drinks] [coffee] → <b>Maria drinks coffee.</b><br>[We] [need] [water] → <b>We need water.</b></p><p>Nunca deixe a caixinha do QUEM vazia!</p>','<p>Pergunte à frase: <b>quem?</b> e <b>fez o quê?</b></p><p>“Ana brought pizza.” Quem? <b>Ana</b>. Fez o quê? <b>brought</b>. O quê? <b>pizza</b>. As três peças aparecem sempre nessa ordem.</p>'],
 P:[M_('Qual frase está na ordem correta?','Drives she a truck.|She drives a truck.|A truck she drives.','She drives a truck.'),F_('___ live in Recife. (Eu moro em Recife.)','I'),O_('We need a new report.'),M_('Qual é o verbo? “They send the data.”','They|send|the data','send'),F_('It ___ raining. (Está chovendo.)','is',2)],
 B:[O_('He sends the report every day.'),T_('Eu trabalho em um banco.','I work in a bank.'),T_('Nós começamos às nove.','We start at nine.|We start at 9.')],
 T:[M_('Qual frase está correta?','Work in a bank.|I work in a bank.|In a bank work I.','I work in a bank.'),F_('___ is cold today. (Está frio hoje.)','It'),O_('They need a new truck.'),M_('Qual é o sujeito? “The manager reads the email.”','The manager|reads|the email','The manager'),T_('Ela dirige um caminhão.','She drives a truck.')],
 R:[M_('Qual frase tem a ordem correta?','Reads he the news.|He reads the news.|The news reads he.','He reads the news.'),F_('___ work in Chile. (Nós trabalhamos no Chile.)','We'),O_('The client sends the contract.'),T_('Eles precisam de água.','They need water.')]});

GT({id:'pron',m:1,n:'Pronomes pessoais e possessivos',lv:'A1',
 rule:'Pronomes pessoais (I, you, he, she, it, we, they) são o sujeito. Possessivos (my, your, his, her, its, our, their) vêm antes de um substantivo.',
 why:'Pronome sujeito faz a ação; o possessivo mostra de quem é algo e vem antes do substantivo.',
 steps:[
  {h:'Pronomes que fazem a ação',t:'<p>Eles ocupam o lugar do sujeito:</p><p><b>I</b> (eu) · <b>you</b> (você/vocês) · <b>he</b> (ele) · <b>she</b> (ela) · <b>it</b> (coisa ou animal) · <b>we</b> (nós) · <b>they</b> (eles/elas)</p><p><b>It</b> é para coisas: “The truck is new. <b>It</b> is white.”</p>',c:['Qual pronome substitui “The report”?','he|it|they','it']},
  {h:'Possessivos: de quem é?',t:'<p><b>my</b> (meu) · <b>your</b> (seu/de vocês) · <b>his</b> (dele) · <b>her</b> (dela) · <b>its</b> (dele/dela, de coisa) · <b>our</b> (nosso) · <b>their</b> (deles/delas)</p><p>Eles vêm <b>antes do substantivo</b>: <b>my</b> car, <b>her</b> manager.</p>',c:['“Esta é a minha reunião.” This is ___ meeting.','I|my|me','my']},
  {h:'Não existe artigo junto',t:'<p>Em português dizemos “<i>o meu carro</i>”. Em inglês <b>não usamos “the”</b> com o possessivo: <b>my car</b>, não “the my car”.</p><p>E o possessivo concorda com <b>quem possui</b>, não com a coisa: <b>his</b> sister (a irmã dele) · <b>her</b> brother (o irmão dela).</p>',c:['“A irmã dela.” ___ sister.','His|Her|Their','Her']}],
 ex:[['I am a manager.','Eu sou gerente.'],['She is my client.','Ela é minha cliente.'],['They are our partners.','Eles são nossos parceiros.'],['He loves his job.','Ele ama o trabalho dele.'],['We know your company.','Nós conhecemos a sua empresa.']],
 cmp:{h:['Sujeito','Possessivo','Exemplo'],r:[['I','my','my phone'],['you','your','your passport'],['he','his','his bag'],['she','her','her ticket'],['it','its','its price'],['we','our','our team'],['they','their','their office']]},
 br:[['The my car is new.','My car is new.','Não use “the” junto com o possessivo.'],['She loves his job. (o trabalho dela)','She loves her job.','O possessivo concorda com quem possui.']],
 alt:['<p>Duas famílias de palavras:<br><b>Quem faz</b>: I, you, he, she, it, we, they.<br><b>De quem é</b>: my, your, his, her, its, our, their.</p><p>“<b>They</b> sell <b>their</b> trucks.” (Eles vendem os caminhões deles.)</p>','<p>Truque: troque o possessivo por “de + pessoa”. “Maria’s bag” = “<b>her</b> bag”. “The clients’ office” = “<b>their</b> office”.</p>'],
 P:[M_('“Nós temos uma reunião.” ___ have a meeting.','We|Our|Us','We'),M_('“É o carro dele.” It is ___ car.','he|his|her','his'),F_('“Eles amam o trabalho deles.” They love ___ job.','their'),M_('Qual está correta?','The my phone is here.|My phone is here.|Me phone is here.','My phone is here.'),F_('“É a nossa reunião.” It is ___ meeting.','our',2)],
 B:[O_('She loves her new job.'),T_('Eu amo o meu trabalho.','I love my job.'),T_('Eles vendem os caminhões deles.','They sell their trucks.')],
 T:[M_('“Ela é minha chefe.” ___ is my boss.','He|She|It','She'),F_('“Você tem o seu passaporte?” Do you have ___ passport?','your'),M_('“A loja tem os preços dela.” The shop has ___ own prices.','it|its|their','its'),O_('We know your company.'),T_('Nós temos a nossa reunião às nove.','We have our meeting at nine.|We have our meeting at 9.')],
 R:[M_('O sujeito de “The report is ready. ___ is in the folder.” é:','He|It|They','It'),F_('“Ele envia o relatório dele.” He sends ___ report.','his'),O_('They sell their trucks.'),T_('Ela é minha cliente.','She is my client.')]});

GT({id:'verbs',m:1,n:'Verbos principais e auxiliares',lv:'A1',
 rule:'O verbo principal diz a ação (work, eat). O auxiliar (do, does, did, will, can…) ajuda a formar negativas, perguntas e tempos; depois dele o verbo principal fica na forma simples.',
 why:'Depois de um auxiliar, o verbo principal fica na forma simples (sem -s, -ed ou -ing).',
 steps:[
  {h:'Verbo principal = a ação',t:'<p>O <b>verbo principal</b> diz o que acontece: <b>work, drive, send, meet, live</b>.</p><p>Ele sozinho já forma frase: <b>I work.</b> <b>She drives.</b></p>',c:['Qual é o verbo principal? “We send reports.”','We|send|reports','send']},
  {h:'Auxiliar = ajudante',t:'<p>O <b>auxiliar</b> não traz a ação; ele <b>ajuda</b>: aparece na <b>negativa</b>, na <b>pergunta</b> e em alguns tempos.</p><p>Principais: <b>do / does / did · am / is / are · was / were · have / has · will · can · should</b>.</p><p>I <b>do not</b> work on Sundays. (do = auxiliar, work = principal)</p>',c:['Qual é o auxiliar? “Does she work here?”','Does|she|work','Does']},
  {h:'Depois do auxiliar, verbo simples',t:'<p>Depois de do / does / did / will / can / should, o verbo principal fica <b>na forma simples</b>, sem “s”, sem “ed”:</p><p>She <b>does not work</b>. (não “works”) · Did you <b>call</b>? (não “called”) · I can <b>help</b>.</p>',c:['Qual está correta?','She does not works.|She does not work.|She not work.','She does not work.']}],
 ex:[['I work every day.','Eu trabalho todo dia.'],['I do not work on Sundays.','Eu não trabalho aos domingos.'],['Does she work here?','Ela trabalha aqui?'],['We can help you.','Nós podemos ajudar você.'],['They will call tomorrow.','Eles vão ligar amanhã.']],
 cmp:{h:['','Só verbo principal','Com auxiliar'],r:[['Afirmativa','She works.','She will work.'],['Negativa','—','She does not work.'],['Pergunta','—','Does she work?']]},
 br:[['She does not works.','She does not work.','Depois de does, o verbo fica sem “s”.'],['Did you called him?','Did you call him?','Depois de did, o verbo fica na forma simples.']],
 alt:['<p>Imagine uma frase como um carro: o <b>verbo principal</b> é o motor (a ação) e o <b>auxiliar</b> é o ajudante que liga o carro nas perguntas e negativas.</p><p>Quem já tem ajudante não precisa de “s” nem de “ed”: “He <b>doesn’t</b> <b>drive</b>.”</p>','<p>Regra de ouro: <b>auxiliar + verbo simples</b>.</p><p>can + <b>drive</b> · will + <b>send</b> · does + <b>work</b> · did + <b>see</b></p>'],
 P:[M_('Qual é o auxiliar? “They do not like coffee.”','They|do|like','do'),M_('Qual está correta?','He can drives.|He can drive.|He can driving.','He can drive.'),F_('She doesn’t ___ here. (work)','work'),M_('Qual é o verbo principal? “Will you call me?”','Will|you|call','call'),F_('Did you ___ the email? (send)','send',2)],
 B:[O_('Does she work here?'),T_('Eu não trabalho aos domingos.','I do not work on Sundays.|I don’t work on Sundays.|I don\'t work on Sundays.'),T_('Nós podemos ajudar você.','We can help you.')],
 T:[M_('Qual está correta?','Does he works?|Does he work?|Do he work?','Does he work?'),F_('They will ___ tomorrow. (call)','call'),M_('Auxiliar de “I can speak English”:','I|can|speak','can'),O_('I can help you.'),T_('Ela não trabalha aqui.','She does not work here.|She doesn’t work here.|She doesn\'t work here.')],
 R:[M_('Qual está correta?','Did you called?|Did you call?|You did call?','Did you call?'),F_('He can ___ English. (speak)','speak'),O_('Do you need a taxi?'),T_('Eles vão ligar amanhã.','They will call tomorrow.')]});

GT({id:'tobe',m:1,n:'Verbo To Be (am, is, are)',lv:'A1',
 rule:'To be = ser/estar: I am · he/she/it is · you/we/they are. Negativa: not depois do verbo. Pergunta: verbo antes do sujeito.',
 why:'Com to be, escolha am/is/are pelo sujeito; para negar coloque “not” e para perguntar inverta.',
 steps:[
  {h:'Três formas, uma para cada sujeito',t:'<p><b>I am</b> · <b>he / she / it is</b> · <b>you / we / they are</b></p><p>O to be vale para <b>ser</b> e <b>estar</b>: I am a manager (sou) · I am tired (estou).</p><p>Contrações: I’m · he’s · she’s · it’s · you’re · we’re · they’re.</p>',c:['“Nós estamos atrasados.” We ___ late.','is|are|am','are']},
  {h:'Negativa: not depois do verbo',t:'<p>Coloque <b>not</b> depois do verbo: I am <b>not</b> · he is <b>not</b> (isn’t) · they are <b>not</b> (aren’t).</p><p>She is not at the airport. / We aren’t ready.</p>',c:['Qual está correta?','She not is here.|She is not here.|She does not here.','She is not here.']},
  {h:'Pergunta: inverta',t:'<p>Para perguntar, o verbo vai <b>antes</b> do sujeito:</p><p>You are ready. → <b>Are you</b> ready?<br>The flight is late. → <b>Is the flight</b> late?</p><p>Resposta curta: <b>Yes, I am.</b> / <b>No, he isn’t.</b> (não use “Yes, I’m”).</p>',c:['Faça pergunta: “The gate is open.”','Is the gate open?|Does the gate open?|The gate is open?','Is the gate open?']}],
 ex:[['I am a manager.','Eu sou gerente.'],['She is at the airport.','Ela está no aeroporto.'],['We are not ready.','Nós não estamos prontos.'],['Is the hotel near here?','O hotel é perto daqui?'],['Are you tired? — Yes, I am.','Você está cansado? — Sim, estou.']],
 cmp:{h:['','Afirmativa','Negativa','Pergunta'],r:[['I','I am','I am not','Am I?'],['he/she/it','is','is not (isn’t)','Is he?'],['you/we/they','are','are not (aren’t)','Are they?']]},
 br:[['I have 30 years old.','I am 30 years old.','Idade usa to be, não “have”.'],['She not is ready.','She is not ready.','“Not” vem depois do verbo.']],
 alt:['<p>Pense no to be como um sinal de “=”: <b>I = a manager</b> → I <b>am</b> a manager. <b>She = in Lima</b> → She <b>is</b> in Lima.</p><p>Eu → am. Ele, ela, coisa → is. Vocês, nós, eles → are.</p>','<p>Macete: “I” é o único que usa <b>am</b>. Um só (he, she, it) usa <b>is</b>. Mais de um ou “you” usa <b>are</b>.</p>'],
 P:[M_('“Ela está no hotel.” She ___ in the hotel.','am|is|are','is'),F_('“Eu sou engenheiro.” I ___ an engineer.','am'),M_('Pergunta correta:','Are you ready?|You are ready?|Do you ready?','Are you ready?'),F_('“Eles não estão aqui.” They ___ not here.','are'),O_('The flight is late.',1)],
 B:[O_('Is the gate open?'),T_('Nós estamos prontos.','We are ready.|We’re ready.|We\'re ready.'),T_('Ele não é gerente.','He is not a manager.|He isn’t a manager.|He isn\'t a manager.')],
 T:[M_('“Os clientes estão aqui.” The clients ___ here.','is|are|am','are'),F_('“Eu não estou atrasado.” I ___ not late.','am'),M_('Resposta curta: “Is she a manager?”','Yes, she does.|Yes, she is.|Yes, she’s.','Yes, she is.'),O_('Are they in the meeting?'),T_('O voo está atrasado.','The flight is late.')],
 R:[M_('Qual está correta?','I have 30 years old.|I am 30 years old.|I do 30 years old.','I am 30 years old.'),F_('“Você é o novo gerente?” ___ you the new manager?','Are'),O_('She is not at home.'),T_('Eu estou cansado.','I am tired.|I’m tired.|I\'m tired.')]});

GT({id:'art',m:1,n:'Artigos: A, An e The',lv:'A1',
 rule:'A/an = um/uma (algo qualquer, singular). A vem antes de som de consoante, an antes de som de vogal. The = o/a (algo específico).',
 why:'Use a/an para algo novo ou qualquer (singular) e the para algo já conhecido; a/an dependem do SOM da palavra seguinte.',
 steps:[
  {h:'A e an: o som decide',t:'<p><b>A</b> vem antes de <b>som de consoante</b>: a truck, a manager, a university (som “iu”).</p><p><b>An</b> vem antes de <b>som de vogal</b>: an engineer, an apple, an hour (o “h” é mudo).</p>',c:['Complete: I have ___ umbrella.','a|an|the','an']},
  {h:'The: o que já conhecemos',t:'<p>Use <b>the</b> quando os dois sabem de qual coisa se fala: “<b>The</b> meeting is at nine.” (a reunião de que já falamos)</p><p>Primeira vez → <b>a/an</b>. Já conhecido → <b>the</b>: “I have <b>a</b> car. <b>The</b> car is white.”</p>',c:['“Tenho um carro. O carro é branco.” I have ___ car. ___ car is white.','a / The|the / A|a / A','a / The']},
  {h:'Quando não usar artigo',t:'<p>Não usamos artigo com <b>plural em geral</b> e com <b>coisas gerais</b>: “I like <b>coffee</b>.” “<b>Trucks</b> are expensive.”</p><p>E também com <b>profissões</b> no singular precisamos de a/an: “She is <b>a</b> doctor.” (em português não usamos “um”).</p>',c:['“Ela é médica.” She is ___ doctor.','a|an|the','a']}],
 ex:[['She is an engineer.','Ela é engenheira.'],['I need a taxi.','Eu preciso de um táxi.'],['The taxi is outside.','O táxi está lá fora.'],['It is an hour from here.','É a uma hora daqui.'],['I like coffee.','Eu gosto de café.']],
 cmp:{h:['','Quando usar','Exemplo'],r:[['a','singular + som de consoante','a truck, a university'],['an','singular + som de vogal','an apple, an hour'],['the','algo específico/conhecido','the meeting'],['sem artigo','plural/geral','I like coffee.']]},
 br:[['She is doctor.','She is a doctor.','Profissão no singular leva a/an.'],['I need an university.','I need a university.','“University” começa com som de consoante (iu).']],
 alt:['<p>Dica de ouvido: diga a palavra em voz alta. Começa com som de <b>a, e, i, o, u</b>? Use <b>an</b>. Qualquer outro som? Use <b>a</b>.</p><p>an <b>e</b>mail · a <b>t</b>icket · an <b>h</b>our · a <b>h</b>otel</p>','<p><b>A</b> = “um qualquer”. <b>The</b> = “aquele que a gente já sabe qual é”.</p><p>“Pass me <b>a</b> pen.” (qualquer caneta) · “Pass me <b>the</b> pen.” (aquela caneta)</p>'],
 P:[M_('Complete: He is ___ engineer.','a|an|the','an'),F_('She works in ___ hotel. (um hotel) a/an?','a'),M_('Complete: I need ___ ticket.','a|an|the','a'),M_('“O voo está atrasado.” ___ flight is late.','A|An|The','The'),F_('It takes ___ hour. (a/an)','an',2)],
 B:[O_('She is an engineer.'),T_('Eu preciso de um táxi.','I need a taxi.'),T_('Ela é médica.','She is a doctor.')],
 T:[M_('Qual está correta?','an university|a university|a umbrella','a university'),F_('I have ___ idea. (a/an)','an'),M_('“Eu vi um carro. O carro era azul.”','I saw a car. The car was blue.|I saw the car. A car was blue.|I saw a car. A car was blue.','I saw a car. The car was blue.'),O_('I need a new phone.'),T_('Ele é um gerente.','He is a manager.')],
 R:[M_('Complete: It is ___ old truck.','a|an|the','an'),F_('Open ___ door, please. (a porta que já conhecemos)','the'),O_('She is an actor.'),T_('Eu tenho uma ideia.','I have an idea.')]});

GT({id:'plural',m:1,n:'Substantivos: singular e plural',lv:'A1',
 rule:'Plural regular: +s (trucks). +es depois de s, x, ch, sh, o (boxes). Consoante + y vira ies (city→cities). Alguns são irregulares (man→men, child→children).',
 why:'O plural tem terminações próprias: -s, -es, -ies e alguns casos irregulares.',
 steps:[
  {h:'Substantivo = nome de coisa/pessoa',t:'<p><b>Substantivos</b> dão nome a pessoas, lugares e coisas: <b>manager, city, truck, report</b>.</p><p>O plural mais comum é só colocar <b>-s</b>: truck → <b>trucks</b>, report → <b>reports</b>.</p>',c:['Plural de “report”:','reports|reportes|reportz','reports']},
  {h:'-es e -ies',t:'<p>Palavras que terminam em <b>s, x, ch, sh</b> (e algumas em o) recebem <b>-es</b>: box → <b>boxes</b>, watch → <b>watches</b>.</p><p>Consoante + <b>y</b> troca por <b>-ies</b>: city → <b>cities</b>. Vogal + y só ganha s: day → <b>days</b>.</p>',c:['Plural de “city”:','citys|cities|cityes','cities']},
  {h:'Plurais irregulares',t:'<p>Não seguem a regra, são para decorar: <b>man → men · woman → women · child → children · person → people · foot → feet · tooth → teeth</b>.</p><p>Sem mudança: <b>fish, sheep</b>.</p>',c:['Plural de “child”:','childs|children|childrens','children']}],
 ex:[['two trucks','dois caminhões'],['three boxes','três caixas'],['many cities','muitas cidades'],['five people','cinco pessoas'],['ten days','dez dias']],
 cmp:{h:['Terminação','Plural','Exemplo'],r:[['maioria','+s','truck → trucks'],['s, x, ch, sh, o','+es','box → boxes'],['consoante + y','-ies','city → cities'],['vogal + y','+s','day → days'],['irregular','muda','man → men']]},
 br:[['two childs','two children','“Child” tem plural irregular.'],['many peoples','many people','“People” já é plural.']],
 alt:['<p>Pergunte: <b>como a palavra termina?</b> Som de “ss/ch/sh/x”? coloque <b>-es</b> (dá para pronunciar). Termina em consoante + y? troque por <b>-ies</b>. Resto: <b>-s</b>.</p>','<p>Lista curta para memorizar: <b>men, women, children, people, feet, teeth</b>. Fixe esses seis e você cobre quase todos os plurais irregulares do dia a dia.</p>'],
 P:[M_('Plural de “box”:','boxs|boxes|boxies','boxes'),F_('Plural de “city”: ___','cities'),M_('Plural de “man”:','mans|men|manes','men'),F_('Plural de “day”: ___','days'),M_('Plural de “watch”:','watchs|watches|watchies','watches',2)],
 B:[O_('We have two trucks.'),T_('Eu tenho duas caixas.','I have two boxes.'),T_('Cinco pessoas estão aqui.','Five people are here.')],
 T:[M_('Plural de “woman”:','womans|women|womens','women'),F_('Plural de “company”: ___','companies'),M_('Qual está correta?','three childs|three children|three childrens','three children'),O_('There are many cities here.',3),T_('Eu vejo dois caminhões.','I see two trucks.')],
 R:[M_('Plural de “bus”:','buss|buses|busies','buses'),F_('Plural de “person”: ___','people'),O_('Ten days are enough.'),T_('Nós temos três reuniões.','We have three meetings.')]});

GT({id:'adjadv',m:1,n:'Adjetivos e advérbios',lv:'A1',
 rule:'O adjetivo descreve substantivo e vem ANTES dele (a new truck), sem plural. O advérbio descreve verbo e muitas vezes termina em -ly (quickly).',
 why:'Adjetivo vem antes do substantivo e não varia; advérbio modifica o verbo (muitas vezes com -ly).',
 steps:[
  {h:'Adjetivo vem antes',t:'<p>O <b>adjetivo</b> descreve o substantivo e vem <b>antes</b> dele: <b>a new</b> truck, <b>an important</b> meeting.</p><p>Ele <b>nunca vai para o plural</b>: <b>two new</b> trucks (não “news trucks”).</p>',c:['Qual está correta?','a truck new|a new truck|a trucks new','a new truck']},
  {h:'Advérbio fala do verbo',t:'<p>O <b>advérbio</b> diz <b>como, quando ou com que frequência</b> algo acontece: She drives <b>carefully</b>. He works <b>hard</b>.</p><p>Muitos são adjetivo + <b>-ly</b>: slow → slow<b>ly</b>, quick → quick<b>ly</b>.</p>',c:['“Ele dirige com cuidado.” He drives ___ .','careful|carefully|care','carefully']},
  {h:'Cuidado: good × well',t:'<p><b>Good</b> é adjetivo: She is a <b>good</b> driver. <b>Well</b> é advérbio: She drives <b>well</b>.</p><p>Alguns advérbios não mudam: <b>fast, hard, late, early</b>: He works <b>hard</b>. They arrive <b>early</b>.</p>',c:['“Ela fala bem.” She speaks ___ .','good|well|goodly','well']}],
 ex:[['It is a big city.','É uma cidade grande.'],['She is a fast driver.','Ela é uma motorista rápida.'],['She drives fast.','Ela dirige rápido.'],['He speaks English well.','Ele fala inglês bem.'],['They arrive early.','Eles chegam cedo.']],
 cmp:{h:['','Adjetivo (descreve coisa/pessoa)','Advérbio (descreve ação)'],r:[['quick','a quick answer','He answers quickly.'],['careful','a careful driver','She drives carefully.'],['good','a good driver','She drives well.'],['fast','a fast truck','It goes fast.']]},
 br:[['a car red','a red car','O adjetivo vem antes do substantivo.'],['She speaks good English. / She speaks good.','She speaks English well.','Para o verbo, use well (advérbio).']],
 alt:['<p>Duas perguntas: <b>Como é a coisa?</b> → adjetivo (<i>a big city</i>). <b>Como a ação acontece?</b> → advérbio (<i>he runs fast</i>).</p>','<p>Truque do “-ly”: se der para trocar por “de forma …”, é advérbio: <b>slowly</b> = de forma lenta, <b>carefully</b> = de forma cuidadosa.</p>'],
 P:[M_('Qual está correta?','a car red|a red car|a cars red','a red car'),F_('She drives ___ . (slow → advérbio)','slowly'),M_('“Ele é um bom motorista.” He is a ___ driver.','good|well|goodly','good'),F_('He speaks English ___ . (good/well)','well'),M_('“Dois caminhões novos.”','two new trucks|two news trucks|two trucks new','two new trucks')],
 B:[O_('She is a fast driver.'),T_('Eu tenho um carro vermelho.','I have a red car.'),T_('Ele dirige com cuidado.','He drives carefully.')],
 T:[M_('Complete: They work ___ .','hard|hardly|harder','hard'),F_('“Uma reunião importante.” An ___ meeting.','important'),M_('Qual está correta?','She is a well teacher.|She is a good teacher.|She is a goodly teacher.','She is a good teacher.'),O_('He speaks English well.'),T_('Ela chega cedo.','She arrives early.')],
 R:[M_('Advérbio de “quick”:','quicklier|quickly|quickness','quickly'),F_('“Uma cidade grande.” A ___ city.','big'),O_('They work hard.'),T_('É um bom relatório.','It is a good report.')]});

GT({id:'prep',m:1,n:'Preposições básicas (in, on, at, to, from, for)',lv:'A1',
 rule:'Tempo e lugar: AT (hora e ponto exato), ON (dias e datas, superfícies), IN (meses, anos, partes do dia, espaços grandes). Movimento: to (destino), from (origem).',
 why:'A preposição depende do tipo de complemento: hora/ponto (at), dia/data (on), mês/ano/lugar amplo (in).',
 steps:[
  {h:'Tempo: at, on, in',t:'<p><b>AT</b> + hora: at 9:00 · at night · at noon</p><p><b>ON</b> + dia/data: on Monday · on May 5th · on weekends</p><p><b>IN</b> + mês, ano, estação, parte do dia: in July · in 2026 · in the morning</p>',c:['The meeting is ___ Monday.','in|on|at','on']},
  {h:'Lugar: at, on, in',t:'<p><b>AT</b> = ponto específico: at the airport, at the door.</p><p><b>ON</b> = sobre uma superfície: on the table, on the second floor.</p><p><b>IN</b> = dentro / cidade / país: in the office, in Brazil, in Belo Horizonte.</p>',c:['She is ___ the airport.','in|on|at','at']},
  {h:'Movimento: to, from, for',t:'<p><b>to</b> = destino: I go <b>to</b> the office. <b>from</b> = origem: He is <b>from</b> Chile. <b>for</b> = para quem / por quanto tempo: a gift <b>for</b> you · I work here <b>for</b> two years.</p>',c:['“Eu sou do Brasil.” I am ___ Brazil.','to|from|at','from']}],
 ex:[['The meeting is at ten.','A reunião é às dez.'],['It is on Friday.','É na sexta.'],['We travel in July.','Nós viajamos em julho.'],['He is at the airport.','Ele está no aeroporto.'],['I am from Brazil.','Eu sou do Brasil.']],
 cmp:{h:['','AT','ON','IN'],r:[['Tempo','hora: at nine','dia/data: on Monday','mês/ano: in May'],['Lugar','ponto: at the door','superfície: on the desk','espaço: in the room']]},
 br:[['The meeting is in Monday.','The meeting is on Monday.','Dia da semana pede “on”.'],['I arrive to the hotel.','I arrive at the hotel.','Com arrive, usamos at/in, não “to”.']],
 alt:['<p>Imagine uma escala de tamanho: <b>AT</b> = ponto pequeno (9h, porta) · <b>ON</b> = linha/superfície (dia, mesa) · <b>IN</b> = espaço grande (mês, ano, cidade, sala).</p>','<p>Frases-modelo para decorar: <b>at</b> nine · <b>on</b> Monday · <b>in</b> July · <b>at</b> the airport · <b>on</b> the table · <b>in</b> Brazil.</p>'],
 P:[M_('The meeting is ___ nine.','at|on|in','at'),F_('We travel ___ July. (in/on/at)','in'),M_('She is ___ Brazil.','at|on|in','in'),F_('I arrive ___ Monday. (on/in/at)','on'),M_('He is ___ the airport now.','at|in|on','at',2)],
 B:[O_('The meeting is at ten.'),T_('Eu sou do Brasil.','I am from Brazil.'),T_('Nós viajamos em julho.','We travel in July.')],
 T:[M_('Complete: The party is ___ Saturday.','in|on|at','on'),F_('I work ___ the morning. (in/on/at)','in'),M_('Complete: She goes ___ the office by bus.','to|at|in','to'),O_('He is from Chile.'),T_('O voo é às seis.','The flight is at six.|The flight is at 6.')],
 R:[M_('Complete: It is ___ 2026.','at|on|in','in'),F_('The keys are ___ the table. (on/in/at)','on'),O_('I work in a hotel.'),T_('Ele está no escritório.','He is in the office.|He is at the office.')]});

GT({id:'dem',m:1,n:'This, That, These e Those',lv:'A1',
 rule:'This/these = perto (singular/plural). That/those = longe (singular/plural).',
 why:'Escolha por distância e por número: perto singular this, perto plural these, longe singular that, longe plural those.',
 steps:[
  {h:'Perto: this e these',t:'<p><b>This</b> = este/esta (1 coisa, perto): This is my phone.</p><p><b>These</b> = estes/estas (várias, perto): These are my keys.</p>',c:['“Estas são as minhas chaves.” ___ are my keys.','This|These|That','These']},
  {h:'Longe: that e those',t:'<p><b>That</b> = aquele/aquela (1 coisa, longe): That is the airport.</p><p><b>Those</b> = aqueles/aquelas (várias, longe): Those are our trucks.</p>',c:['“Aqueles são nossos caminhões.” ___ are our trucks.','That|Those|These','Those']},
  {h:'Singular combina com is, plural com are',t:'<p>This / That → <b>is</b>. These / Those → <b>are</b>.</p><p>Também podem vir antes de substantivo: <b>this</b> report, <b>these</b> reports, <b>that</b> truck, <b>those</b> trucks.</p>',c:['Complete: ___ truck is new. (aquele)','That|Those|These','That']}],
 ex:[['This is my ticket.','Este é o meu bilhete.'],['These are my documents.','Estes são os meus documentos.'],['That is our hotel.','Aquele é o nosso hotel.'],['Those are expensive.','Aqueles são caros.'],['Is this seat free?','Este lugar está livre?']],
 cmp:{h:['','Perto','Longe'],r:[['Singular','this (is)','that (is)'],['Plural','these (are)','those (are)']]},
 br:[['This are my bags.','These are my bags.','Plural pede these/those.'],['Those truck is new.','That truck is new.','Singular pede this/that.']],
 alt:['<p>Aponte com o dedo: se a coisa está na sua mão ou perto, use <b>th</b>is/these. Se você precisa esticar o braço, use <b>th</b>at/those. Um só? this/that. Vários? these/those (o “e” de plural!).</p>','<p>Palavras que terminam em <b>-se</b> (these, those) são plurais. As outras (this, that) são singulares.</p>'],
 P:[M_('___ is my bag. (perto, um)','This|These|Those','This'),F_('___ are my keys. (perto, várias)','These'),M_('___ is the airport. (longe, um)','That|Those|These','That'),F_('___ are our trucks. (longe, vários)','Those'),M_('Qual está correta?','These is my phone.|This is my phone.|Those is my phone.','This is my phone.')],
 B:[O_('This is my ticket.'),T_('Aqueles são os nossos caminhões.','Those are our trucks.'),T_('Este lugar está livre?','Is this seat free?')],
 T:[M_('___ reports are ready. (estes)','This|These|That','These'),F_('Is ___ your phone? (aquele, longe)','that'),M_('Qual está correta?','Those are my friends.|That are my friends.|This are my friends.','Those are my friends.'),O_('These are my documents.'),T_('Esta é a minha chave.','This is my key.')],
 R:[M_('___ is my boss. (aquele homem, longe)','That|Those|These','That'),F_('___ are good ideas. (estas)','These'),O_('That is our hotel.'),T_('Aqueles são caros.','Those are expensive.')]});

GT({id:'therebe',m:1,n:'There is e There are',lv:'A1',
 rule:'There is + singular/incontável; there are + plural. Significa “há / existe”. Negativa: there isn’t / there aren’t. Pergunta: Is there…? Are there…?',
 why:'Para dizer que algo existe, use there is (singular) ou there are (plural).',
 steps:[
  {h:'Há alguma coisa',t:'<p><b>There is</b> + 1 coisa: There is a meeting at ten. (Há uma reunião.)</p><p><b>There are</b> + várias: There are two hotels here.</p><p>Contrações: <b>there’s</b> (is). Para plural não se contrai.</p>',c:['“Há três reuniões.” There ___ three meetings.','is|are|am','are']},
  {h:'Negativa e pergunta',t:'<p>Negativa: <b>There isn’t</b> a bank here. · <b>There aren’t</b> any taxis.</p><p>Pergunta: <b>Is there</b> a bank near here? · <b>Are there</b> any taxis?</p><p>Resposta curta: Yes, there is. / No, there aren’t.</p>',c:['Pergunta correta:','There is a bank near here?|Is there a bank near here?|Does there a bank near here?','Is there a bank near here?']},
  {h:'Não confunda com “it is”',t:'<p><b>There is</b> = existe/há. <b>It is</b> = descreve algo que já conhecemos.</p><p>“There is a restaurant near here. <b>It is</b> very good.”</p><p>Em inglês não se diz “has a restaurant”: use <b>there is</b>.</p>',c:['“Tem um restaurante aqui perto.”','Has a restaurant near here.|There is a restaurant near here.|It is a restaurant near here.','There is a restaurant near here.']}],
 ex:[['There is a bank near the hotel.','Há um banco perto do hotel.'],['There are two airports in the city.','Há dois aeroportos na cidade.'],['There isn’t a lift.','Não há elevador.'],['Is there a bus to the airport?','Há um ônibus para o aeroporto?'],['Are there any rooms?','Há quartos?']],
 cmp:{h:['','Singular','Plural'],r:[['Afirmativa','There is a taxi.','There are two taxis.'],['Negativa','There isn’t a taxi.','There aren’t any taxis.'],['Pergunta','Is there a taxi?','Are there any taxis?']]},
 br:[['Has a restaurant here.','There is a restaurant here.','Em inglês “há” é there is/are.'],['There is two taxis.','There are two taxis.','Plural pede are.']],
 alt:['<p>Imagine um mapa: <b>There is / There are</b> “marca um ponto” no mapa dizendo que algo existe naquele lugar. Um só ponto → is. Vários pontos → are.</p>','<p>Truque: olhe o que vem depois. <b>There is</b> <u>a</u> bank. <b>There are</b> <u>two</u> banks.</p>'],
 P:[M_('___ a bank near here.','There are|There is|It are','There is'),F_('There ___ two airports. (is/are)','are'),M_('Pergunta correta:','Are there any taxis?|There are any taxis?|Is there any taxis?','Are there any taxis?'),F_('There ___ a lift. (negativa: isn’t/aren’t)','isn’t/isn\'t'),M_('“Há um hotel perto daqui.”','Has a hotel near here.|There is a hotel near here.|It has a hotel near here.','There is a hotel near here.')],
 B:[O_('There is a bank near here.'),T_('Há dois aeroportos na cidade.','There are two airports in the city.'),T_('Há um ônibus para o aeroporto?','Is there a bus to the airport?')],
 T:[M_('___ three rooms free.','There is|There are|It is','There are'),F_('___ there a restaurant here? (Is/Are)','Is'),M_('Resposta curta de “Are there any seats?”','Yes, there are.|Yes, there is.|Yes, they are.','Yes, there are.'),O_('There are two hotels here.'),T_('Não há elevador.','There isn’t a lift.|There is no lift.|There isn\'t a lift.|There is no elevator.|There isn’t an elevator.|There isn\'t an elevator.')],
 R:[M_('Qual está correta?','There are a problem.|There is a problem.|There have a problem.','There is a problem.'),F_('___ there any taxis? (Is/Are)','Are'),O_('Is there a bus here?'),T_('Há uma reunião às dez.','There is a meeting at ten.|There is a meeting at 10.')]});
