/* ============================================================
   INGLÊS KIDS — DESCOBERTAS DE GRAMÁTICA (conteúdo infantil)
   12 descobertas (A1 → A2) para uma criança de ~11 anos.
   cards: pequenas descobertas · mc: múltipla escolha [q, certa, errada1, errada2, porquê]
   fill: completar [frase com *resposta*, 'op1|op2|op3'] · type: escrever [frase com ___, resposta(s), PT]
   order: montar a frase [EN, PT] · say: falar [EN, PT] · alt: outra explicação
   ============================================================ */
const KGR=[
{id:'tobe',em:'🦸',t:'I am, you are, he is',pt:'Quem sou eu?',col:'#ff7a59',
 cards:[
  {h:'Eu sou = I AM',txt:'Para dizer quem você é ou como está, use am, is ou are. Com “I” (eu) é sempre AM.',ex:[['I am ten.','Eu tenho dez anos.'],['I am happy.','Eu estou feliz.']]},
  {h:'Ele, ela, isso = IS',txt:'Para uma pessoa ou coisa só (he, she, it), use IS.',ex:[['She is my friend.','Ela é minha amiga.'],['The dog is big.','O cachorro é grande.']]},
  {h:'Você, nós, eles = ARE',txt:'Para “você” ou para mais de uma pessoa (we, they), use ARE.',ex:[['We are friends.','Nós somos amigos.'],['They are at school.','Eles estão na escola.']]}],
 alt:['Decore a trilha: <b>I am · he/she/it is · you/we/they are</b>. Fale em voz alta: “I am, she is, we are”.','Pense em um time: o “I” joga com o AM, o “he/she/it” joga com o IS e o resto do time joga com o ARE.'],
 mc:[['I ___ a student.','am','is','are','Com “I” usamos sempre AM.'],['She ___ my sister.','is','am','are','She é uma pessoa só: use IS.'],['We ___ in the park.','are','is','am','We é mais de uma pessoa: use ARE.'],['The cats ___ small.','are','is','am','“Cats” é plural (mais de um): use ARE.']],
 fill:[['My brother *is* tall.','is|am|are'],['You *are* my best friend.','are|is|am'],['I *am* from Brazil.','am|is|are']],
 type:[['He ___ eleven years old.','is','Ele tem onze anos.'],['They ___ my friends.','are','Eles são meus amigos.'],['I ___ happy today.','am','Eu estou feliz hoje.']],
 order:[['I am ten years old.','Eu tenho dez anos.'],['She is my friend.','Ela é minha amiga.'],['They are in the park.','Eles estão no parque.']],
 say:[['I am happy.','Eu estou feliz.'],['We are friends.','Nós somos amigos.']]},

{id:'art',em:'🍎',t:'A, an, the',pt:'Um, uma, o, a',col:'#ffb020',
 cards:[
  {h:'A = um / uma',txt:'Use A antes de palavras que começam com som de consoante: a dog, a cat, a bike.',ex:[['I have a dog.','Eu tenho um cachorro.'],['She has a bike.','Ela tem uma bicicleta.']]},
  {h:'AN = um / uma (som de vogal)',txt:'Use AN antes de som de vogal (a, e, i, o, u): an apple, an egg, an orange.',ex:[['I eat an apple.','Eu como uma maçã.'],['It is an egg.','É um ovo.']]},
  {h:'THE = o / a',txt:'Use THE quando as pessoas já sabem de qual coisa você fala: the sun, the teacher.',ex:[['The sun is hot.','O sol está quente.'],['The dog is big.','O cachorro é grande.']]}],
 alt:['Escute o <b>som</b>, não só a letra: “an <b>a</b>pple”, “an <b>e</b>gg”, mas “a <b>d</b>og”. Vogal = AN, o resto = A.','THE é como apontar o dedo: “aquele” cachorro, “o” sol. A e AN são para “um qualquer”.'],
 mc:[['I have ___ umbrella.','an','a','the','Umbrella começa com som de vogal: use AN.'],['She has ___ cat.','a','an','the','Cat começa com som de consoante: use A.'],['It is ___ egg.','an','a','the','Egg começa com som de vogal: use AN.'],['___ sun is hot.','The','A','An','Só existe um sol: usamos THE.']],
 fill:[['I see *an* elephant.','an|a|the'],['He has *a* new bike.','a|an|the'],['*The* moon is bright.','The|A|An']],
 type:[['I eat ___ orange.','an','Eu como uma laranja.'],['She has ___ pet fish.','a','Ela tem um peixe de estimação.'],['I need ___ egg.','an','Eu preciso de um ovo.']],
 order:[['I have an apple.','Eu tenho uma maçã.'],['She has a cat.','Ela tem um gato.'],['The sun is hot.','O sol está quente.']],
 say:[['I have an egg.','Eu tenho um ovo.'],['The dog is big.','O cachorro é grande.']]},

{id:'plural',em:'🐱',t:'One cat, two cats',pt:'Singular e plural',col:'#34c78a',
 cards:[
  {h:'Mais de um = S',txt:'Para falar de mais de um, coloque S no final: cat → cats, book → books.',ex:[['I have two dogs.','Eu tenho dois cachorros.'],['I see three birds.','Eu vejo três pássaros.']]},
  {h:'Depois de S, SH, CH e X = ES',txt:'Palavras que terminam com esses sons ganham ES: box → boxes, bus → buses, watch → watches.',ex:[['There are two boxes.','Há duas caixas.'],['I have three watches.','Eu tenho três relógios.']]},
  {h:'Plurais especiais',txt:'Alguns mudam de forma: child → children, man → men, woman → women, foot → feet, mouse → mice.',ex:[['The children are happy.','As crianças estão felizes.'],['I see two mice.','Eu vejo dois ratos.']]}],
 alt:['Regra de ouro: <b>mais de um = S</b>. Terminou em “chiado” (s, sh, ch, x)? Coloque <b>ES</b>, para dar para falar.','Os especiais você aprende como “apelidos”: child → children, mouse → mice. Treine 1 por dia.'],
 mc:[['One book, two ___','books','book','bookes','Mais de um: coloque S.'],['One box, two ___','boxes','boxs','box','Palavras terminadas em X ganham ES.'],['One child, two ___','children','childs','childes','Child é especial: children.'],['One mouse, two ___','mice','mouses','mouse','Mouse é especial: mice.']],
 fill:[['I have two *dogs*.','dogs|dog|doges'],['There are three *boxes*.','boxes|boxs|box'],['The *children* are happy.','children|childs|child']],
 type:[['two ___ (cat)','cats','dois gatos'],['three ___ (watch)','watches','três relógios'],['two ___ (man)','men','dois homens']],
 order:[['I have two cats.','Eu tenho dois gatos.'],['The boxes are big.','As caixas são grandes.'],['The children are at school.','As crianças estão na escola.']],
 say:[['Two children are here.','Duas crianças estão aqui.'],['I see three mice.','Eu vejo três ratos.']]},

{id:'thisthat',em:'👆',t:'This, that, these, those',pt:'Este, aquele, estes, aqueles',col:'#5aa9ff',
 cards:[
  {h:'THIS = este / esta (perto, um)',txt:'Use THIS para uma coisa que está perto de você.',ex:[['This is my bag.','Esta é a minha mochila.'],['This is my room.','Este é o meu quarto.']]},
  {h:'THAT = aquele / aquela (longe, um)',txt:'Use THAT para uma coisa que está longe de você.',ex:[['That is a big tree.','Aquela é uma árvore grande.'],['That is your house.','Aquela é a sua casa.']]},
  {h:'THESE e THOSE = mais de um',txt:'THESE = estes (perto, vários). THOSE = aqueles (longe, vários).',ex:[['These are my shoes.','Estes são os meus sapatos.'],['Those are big mountains.','Aquelas são montanhas grandes.']]}],
 alt:['Pense no dedo: <b>perto</b> = this/these. <b>Longe</b> = that/those. <b>Um</b> = this/that. <b>Vários</b> = these/those.','Dois pares: THIS ↔ THESE (perto) e THAT ↔ THOSE (longe). O plural troca o I por E: this → these.'],
 mc:[['___ is my pen. (na sua mão)','This','That','Those','Perto de você e só um: THIS.'],['___ is a big house. (lá longe)','That','This','These','Longe e só um: THAT.'],['___ are my shoes. (perto, vários)','These','This','That','Perto e mais de um: THESE.'],['___ are stars. (lá no céu)','Those','These','This','Longe e mais de um: THOSE.']],
 fill:[['*This* is my bag.','This|That|These'],['*Those* birds are fast.','Those|That|This'],['I like *these* cookies.','these|this|that']],
 type:[['___ is my book. (perto)','this','Este é o meu livro.'],['___ are my friends. (perto, vários)','these','Estes são os meus amigos.'],['___ is a bird. (longe)','that','Aquilo é um pássaro.']],
 order:[['This is my bag.','Esta é a minha mochila.'],['That is a big tree.','Aquela é uma árvore grande.'],['These are my friends.','Estes são os meus amigos.']],
 say:[['This is my room.','Este é o meu quarto.'],['Those are big trees.','Aquelas são árvores grandes.']]},

{id:'have',em:'🎒',t:'I have, she has',pt:'Ter',col:'#b58cff',
 cards:[
  {h:'HAVE = ter',txt:'Use HAVE com I, you, we e they: I have a dog. We have a house.',ex:[['I have a bike.','Eu tenho uma bicicleta.'],['We have two dogs.','Nós temos dois cachorros.']]},
  {h:'HAS = tem (ele, ela, isso)',txt:'Com he, she, it, o HAVE vira HAS: She has a cat.',ex:[['She has a cat.','Ela tem um gato.'],['My brother has a ball.','Meu irmão tem uma bola.']]},
  {h:'Também serve para família e comida',txt:'I have a sister. She has lunch at noon. É só ligar o HAVE ou o HAS ao sujeito certo.',ex:[['I have a sister.','Eu tenho uma irmã.'],['He has lunch at noon.','Ele almoça ao meio-dia.']]}],
 alt:['<b>I, you, we, they</b> → HAVE. <b>He, she, it</b> → HAS. O “has” só aparece com uma pessoa ou coisa.','Troque o nome por he/she/it: “My brother has” = “He has”. Funcionou? Então é HAS.'],
 mc:[['I ___ a bike.','have','has','haves','Com I use HAVE.'],['She ___ a cat.','has','have','haves','She é uma pessoa: use HAS.'],['We ___ two dogs.','have','has','having','We usa HAVE.'],['My brother ___ a ball.','has','have','haves','“My brother” = he: use HAS.']],
 fill:[['She *has* a red bag.','has|have|haves'],['They *have* a big house.','have|has|having'],['I *have* two sisters.','have|has|haves']],
 type:[['He ___ a red bag.','has','Ele tem uma mochila vermelha.'],['They ___ a big house.','have','Eles têm uma casa grande.'],['I ___ two sisters.','have','Eu tenho duas irmãs.']],
 order:[['I have a new bike.','Eu tenho uma bicicleta nova.'],['She has a pet fish.','Ela tem um peixe de estimação.'],['We have two dogs.','Nós temos dois cachorros.']],
 say:[['I have a dog.','Eu tenho um cachorro.'],['She has a red bag.','Ela tem uma mochila vermelha.']]},

{id:'like',em:'🍕',t:'I like, she likes',pt:'Rotina e gostos',col:'#ff6fa5',
 cards:[
  {h:'Rotina e gostos: verbo simples',txt:'Para falar de gostos e rotina, use o verbo simples: I like pizza. You play soccer.',ex:[['I like pizza.','Eu gosto de pizza.'],['We play games on Friday.','Nós jogamos às sextas.']]},
  {h:'Ele, ela, isso: coloque S',txt:'Com he, she, it, o verbo ganha S: She likes pizza. He plays soccer.',ex:[['She likes pizza.','Ela gosta de pizza.'],['He plays the guitar.','Ele toca violão.']]},
  {h:'Cuidado: ES e IES',txt:'go → goes, watch → watches, study → studies (Y vira IES).',ex:[['He goes to school.','Ele vai para a escola.'],['She studies English.','Ela estuda inglês.']]}],
 alt:['Só tem uma mudança: <b>he, she, it</b> pedem <b>S</b> no verbo. Os outros ficam como estão.','Se terminar em Y depois de consoante, troque por IES: study → studies. Terminou em “chiado”? Use ES.'],
 mc:[['I ___ pizza.','like','likes','liking','Com I, use o verbo sem S.'],['She ___ soccer.','plays','play','playing','Com she, o verbo ganha S.'],['He ___ English.','studies','studys','study','Study termina em Y: troca por IES.'],['They ___ to school every day.','go','goes','going','They: verbo sem S.']],
 fill:[['My dad *works* in an office.','works|work|working'],['We *play* games on Friday.','play|plays|playing'],['She *watches* TV at night.','watches|watchs|watch']],
 type:[['She ___ (like) apples.','likes','Ela gosta de maçãs.'],['I ___ (play) soccer.','play','Eu jogo futebol.'],['He ___ (go) to school.','goes','Ele vai para a escola.']],
 order:[['I like pizza.','Eu gosto de pizza.'],['She plays the guitar.','Ela toca violão.'],['He goes to school.','Ele vai para a escola.']],
 say:[['I like pizza.','Eu gosto de pizza.'],['She watches TV at night.','Ela assiste TV à noite.']]},

{id:'dont',em:'🙅',t:"Don't, doesn't, do, does",pt:'Dizer não e perguntar',col:'#ff5a5a',
 cards:[
  {h:'Dizer “não”: don’t e doesn’t',txt:'Com I, you, we, they: DON’T. Com he, she, it: DOESN’T.',ex:[['I don’t like fish.','Eu não gosto de peixe.'],['She doesn’t like fish.','Ela não gosta de peixe.']]},
  {h:'Depois de doesn’t, o verbo fica simples',txt:'Sem S: She doesn’t play (não “plays”). O S já foi para o doesn’t.',ex:[['He doesn’t play soccer.','Ele não joga futebol.'],['We don’t have class today.','Nós não temos aula hoje.']]},
  {h:'Perguntar: DO e DOES',txt:'Do you like pizza? Does she like pizza? Resposta: Yes, I do. / No, she doesn’t.',ex:[['Do you like pizza?','Você gosta de pizza?'],['Does she like pizza?','Ela gosta de pizza?']]}],
 alt:['Troque o verbo por uma bola: <b>do / does</b> “pega” o S. Por isso depois de does o verbo não tem S.','I, you, we, they → <b>do / don’t</b>. He, she, it → <b>does / doesn’t</b>.'],
 mc:[['I ___ like spiders.','don’t','doesn’t','not','Com I use DON’T.'],['He ___ like carrots.','doesn’t','don’t','not','He pede DOESN’T.'],['___ you play soccer?','Do','Does','Are','You usa DO nas perguntas.'],['___ she have a bike?','Does','Do','Is','She usa DOES nas perguntas.']],
 fill:[['She *doesn’t* like fish.','doesn’t|don’t|not'],['*Do* they live here?','Do|Does|Are'],['We *don’t* have class today.','don’t|doesn’t|aren’t']],
 type:[['I ___ like milk. (não)','don’t','Eu não gosto de leite.'],['___ she like pizza?','Does','Ela gosta de pizza?'],['He ___ play soccer. (não)','doesn’t','Ele não joga futebol.']],
 order:[['I don’t like fish.','Eu não gosto de peixe.'],['Does she like pizza?','Ela gosta de pizza?'],['They don’t play here.','Eles não jogam aqui.']],
 say:[['I don’t like fish.','Eu não gosto de peixe.'],['Do you like pizza?','Você gosta de pizza?']]},

{id:'can',em:'💪',t:"I can, I can't",pt:'Poder e saber fazer',col:'#12b886',
 cards:[
  {h:'CAN = conseguir / saber',txt:'Use CAN para o que você sabe ou consegue fazer: I can swim. She can sing.',ex:[['I can swim.','Eu sei nadar.'],['She can sing.','Ela sabe cantar.']]},
  {h:'CAN’T = não consigo',txt:'Para dizer que não consegue, use CAN’T. O verbo depois fica simples.',ex:[['I can’t fly.','Eu não consigo voar.'],['He can’t swim.','Ele não sabe nadar.']]},
  {h:'Perguntar com CAN',txt:'Can you help me? Resposta: Yes, I can. / No, I can’t. CAN não ganha S: she can.',ex:[['Can you help me?','Você pode me ajudar?'],['Can she ride a bike?','Ela sabe andar de bicicleta?']]}],
 alt:['CAN é um “super-ajudante”: ele nunca muda e o verbo depois dele fica simples. She <b>can</b> swim, não “cans”.','Para perguntar, coloque o CAN na frente: “You can swim” → “<b>Can</b> you swim?”.'],
 mc:[['She ___ swim.','can','cans','can to','Can não muda: she can.'],['I ___ fly. (não consigo)','can’t','don’t can','not can','A negativa de can é CAN’T.'],['___ you ride a bike?','Can','Do can','Are','Para perguntar: Can + você.'],['He can ___ well.','sing','sings','singing','Depois de can, o verbo fica simples: sing.']],
 fill:[['I *can* run fast.','can|cans|can’t'],['She *can’t* fly.','can’t|can|cans'],['*Can* you help me?','Can|Do|Are']],
 type:[['I ___ run fast.','can','Eu consigo correr rápido.'],['She ___ swim. (não)','can’t','Ela não sabe nadar.'],['___ you help me?','Can','Você pode me ajudar?']],
 order:[['I can swim.','Eu sei nadar.'],['She can’t fly.','Ela não consegue voar.'],['Can you help me?','Você pode me ajudar?']],
 say:[['I can swim.','Eu sei nadar.'],['Can you help me?','Você pode me ajudar?']]},

{id:'ing',em:'🏃',t:'I am playing',pt:'Acontecendo agora',col:'#ff9f1c',
 cards:[
  {h:'Agora mesmo: am / is / are + ING',txt:'Para o que está acontecendo agora, use am, is ou are + o verbo com ING.',ex:[['I am eating.','Eu estou comendo.'],['She is reading a book.','Ela está lendo um livro.']]},
  {h:'Como escrever o ING',txt:'play → playing. make → making (tira o E). run → running (dobra o N).',ex:[['They are playing.','Eles estão brincando.'],['The dog is running.','O cachorro está correndo.']]},
  {h:'Perguntar',txt:'Troque a ordem: Are you playing? Is he sleeping? Resposta: Yes, I am.',ex:[['Are you playing?','Você está brincando?'],['Is he sleeping?','Ele está dormindo?']]}],
 alt:['Receita: <b>(am / is / are) + verbo + ING</b>. Escolha o am/is/are como no primeiro tópico.','Terminou em E (make)? Tire o E. Uma sílaba com consoante-vogal-consoante (run)? Dobre a última letra.'],
 mc:[['I am ___ now.','eating','eat','eats','Para “agora mesmo” use verbo + ING.'],['She is ___ a book.','reading','read','reads','Is + verbo com ING.'],['They ___ playing.','are','is','am','They usa ARE.'],['He is ___ a cake. (make)','making','makeing','maks','Tire o E de make e coloque ING: making.']],
 fill:[['We *are* watching TV.','are|is|am'],['The dog is *running* fast.','running|runing|run'],['I *am* playing a game.','am|is|are']],
 type:[['She is ___ (swim).','swimming','Ela está nadando.'],['I am ___ (read).','reading','Eu estou lendo.'],['They are ___ (dance).','dancing','Eles estão dançando.']],
 order:[['I am playing a game.','Eu estou jogando um jogo.'],['She is reading a book.','Ela está lendo um livro.'],['They are running.','Eles estão correndo.']],
 say:[['I am eating lunch.','Eu estou almoçando.'],['The dog is running.','O cachorro está correndo.']]},

{id:'past',em:'⏪',t:'Yesterday I played',pt:'O que já aconteceu',col:'#8e5df0',
 cards:[
  {h:'Ontem: verbo + ED',txt:'Para falar do que já aconteceu, a maioria dos verbos ganha ED: play → played, watch → watched.',ex:[['I played soccer.','Eu joguei futebol.'],['She watched TV.','Ela assistiu TV.']]},
  {h:'Verbos especiais',txt:'Alguns mudam de forma: go → went, eat → ate, have → had, see → saw, buy → bought.',ex:[['We went to the zoo.','Nós fomos ao zoológico.'],['I ate pizza last night.','Eu comi pizza ontem à noite.']]},
  {h:'Não e perguntas: DID',txt:'I didn’t play. Did you play? Depois de did/didn’t, o verbo volta ao simples.',ex:[['I didn’t watch TV.','Eu não assisti TV.'],['Did you eat pizza?','Você comeu pizza?']]}],
 alt:['Passado = <b>ED</b> (regulares) ou <b>forma especial</b> (go → went). Na dúvida, treine os especiais um por um.','Quando aparece <b>did</b>, ele já carrega o passado. Por isso o verbo volta ao simples: “Did you <b>play</b>?”.'],
 mc:[['Yesterday I ___ soccer.','played','play','plays','Ontem = passado: play + ED.'],['She ___ to the park.','went','goed','go','Go é especial: went.'],['I ___ pizza last night.','ate','eated','eat','Eat é especial: ate.'],['___ you watch TV?','Did','Do','Were','Pergunta no passado: DID.']],
 fill:[['We *visited* my grandma.','visited|visit|visits'],['He *went* to the beach.','went|goed|go'],['I *didn’t* see the movie.','didn’t|don’t|wasn’t']],
 type:[['Yesterday I ___ (walk) to school.','walked','Ontem eu andei até a escola.'],['She ___ (go) to the zoo.','went','Ela foi ao zoológico.'],['I ___ watch TV. (não)','didn’t','Eu não assisti TV.']],
 order:[['I played soccer yesterday.','Eu joguei futebol ontem.'],['She went to the park.','Ela foi ao parque.'],['Did you eat pizza?','Você comeu pizza?']],
 say:[['I played soccer yesterday.','Eu joguei futebol ontem.'],['We went to the zoo.','Nós fomos ao zoológico.']]},

{id:'prep',em:'📍',t:'In, on, under, there is',pt:'Onde está?',col:'#3a86f0',
 cards:[
  {h:'IN, ON e UNDER',txt:'IN = dentro. ON = em cima. UNDER = embaixo.',ex:[['The cat is in the box.','O gato está dentro da caixa.'],['The book is on the table.','O livro está em cima da mesa.']]},
  {h:'AT e NEXT TO',txt:'AT = em um lugar (at school, at home). NEXT TO = ao lado de.',ex:[['I am at school.','Eu estou na escola.'],['The bank is next to the park.','O banco fica ao lado do parque.']]},
  {h:'THERE IS e THERE ARE = há',txt:'There is + um só. There are + mais de um.',ex:[['There is a cat on the sofa.','Há um gato no sofá.'],['There are two books on the table.','Há dois livros na mesa.']]}],
 alt:['Imagine uma caixa: <b>in</b> (dentro), <b>on</b> (em cima), <b>under</b> (embaixo). Faça com um objeto de verdade e fale.','THERE IS = “tem um”. THERE ARE = “tem vários”. Conte: um só → is. Dois ou mais → are.'],
 mc:[['The cat is ___ the box. (dentro)','in','on','under','Dentro = IN.'],['The book is ___ the table. (em cima)','on','in','at','Em cima = ON.'],['There ___ two dogs in the park.','are','is','am','Two dogs é plural: There ARE.'],['There ___ a ball under the bed.','is','are','am','Uma bola só: There IS.']],
 fill:[['The ball is *under* the chair.','under|on|in'],['I am *at* school.','at|on|under'],['There *are* three birds.','are|is|am']],
 type:[['The pen is ___ the bag. (dentro)','in','A caneta está dentro da mochila.'],['There ___ a cat on the sofa.','is','Há um gato no sofá.'],['The cat is ___ the table. (embaixo)','under','O gato está embaixo da mesa.']],
 order:[['The cat is on the sofa.','O gato está no sofá.'],['There is a ball under the bed.','Há uma bola embaixo da cama.'],['There are two books on the table.','Há dois livros na mesa.']],
 say:[['The cat is in the box.','O gato está dentro da caixa.'],['There are two birds.','Há dois pássaros.']]},

{id:'wh',em:'❓',t:'What, where, who, when, why',pt:'Fazer perguntas',col:'#e8590c',
 cards:[
  {h:'WHAT e WHO',txt:'WHAT = o quê? WHO = quem?',ex:[['What is your name?','Qual é o seu nome?'],['Who is your teacher?','Quem é o seu professor?']]},
  {h:'WHERE e WHEN',txt:'WHERE = onde? WHEN = quando?',ex:[['Where do you live?','Onde você mora?'],['When is your birthday?','Quando é o seu aniversário?']]},
  {h:'WHY e HOW',txt:'WHY = por quê? (resposta com BECAUSE). HOW = como?',ex:[['Why are you sad?','Por que você está triste?'],['How are you?','Como você está?']]}],
 alt:['Cada palavra pergunta uma coisa: <b>what</b> = coisa, <b>who</b> = pessoa, <b>where</b> = lugar, <b>when</b> = hora/dia, <b>why</b> = motivo.','Ordem: <b>palavra-pergunta + do/does/is/are + você/ele… + verbo</b>. Where <b>do</b> you live?'],
 mc:[['___ is your name?','What','Where','Who','Perguntar “qual” é o nome: WHAT.'],['___ do you live?','Where','When','Who','Perguntar o lugar: WHERE.'],['___ is that boy? He is my brother.','Who','What','Why','Perguntar a pessoa: WHO.'],['___ are you sad? Because I lost my toy.','Why','How','When','A resposta com because combina com WHY.']],
 fill:[['*Where* is my bag?','Where|When|Who'],['*What* do you like?','What|Who|Where'],['*When* is your birthday?','When|Where|Why']],
 type:[['___ is your teacher? (quem)','who','Quem é o seu professor?'],['___ do you live? (onde)','where','Onde você mora?'],['___ is your birthday? (quando)','when','Quando é o seu aniversário?']],
 order:[['What is your name?','Qual é o seu nome?'],['Where do you live?','Onde você mora?'],['Who is your teacher?','Quem é o seu professor?']],
 say:[['What is your name?','Qual é o seu nome?'],['Where do you live?','Onde você mora?']]}
];
