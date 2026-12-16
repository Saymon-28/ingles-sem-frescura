/* ============================================================
   MÓDULO INFANTIL (v54) — CONTEÚDO
   13 unidades × 3 lições + 4 cenas da Sexta Divertida.
   Imagens = ilustrações em emoji (funcionam sem internet).
   vocab: "inglês|português|emoji;..."
   sents: [inglês com *lacuna*, português]
   qa:    [pergunta, tradução, resposta certa, tradução, errada1, errada2]
   ============================================================ */
const KU=[];
function KUNIT(id,t,pt,em,col,vocab,tip,sents,qa){
  KU.push({id,t,pt,em,col,tip,sents,qa,
    vocab:vocab.split(';').map(x=>{const p=x.split('|');return {en:p[0],pt:p[1],em:p[2],id:id+':'+p[0]}})});
}
KUNIT('u1','Hello!','Olá!','👋','#ff6b6b',
 'hello|olá|👋;goodbye|tchau|🙋;please|por favor|🙏;thank you|obrigado|😊;yes|sim|✅;no|não|❌;boy|menino|👦;girl|menina|👧;friend|amigo|🧑‍🤝‍🧑;name|nome|🏷️',
 ['Eu sou / Você é','Para falar de você, use "I am". Para falar da outra pessoa, use "You are". Exemplo: I am Leo. You are my friend.'],
 [['Hello! My *name* is Leo.','Olá! Meu nome é Leo.'],['How are *you*?','Como vai você?'],['I am *fine*, thank you.','Estou bem, obrigado.'],['Nice to meet you, my *friend*.','Prazer em conhecer você, meu amigo.']],
 [['What is your name?','Qual é o seu nome?','My name is Ana.','Meu nome é Ana.','I am fine.','Goodbye!'],['How are you?','Como vai você?','I am fine, thank you.','Estou bem, obrigado.','My name is Ana.','Yes, please.']]);
KUNIT('u2','Numbers','Números','🔢','#ff9f43',
 'one|um|1️⃣;two|dois|2️⃣;three|três|3️⃣;four|quatro|4️⃣;five|cinco|5️⃣;six|seis|6️⃣;seven|sete|7️⃣;eight|oito|8️⃣;nine|nove|9️⃣;ten|dez|🔟',
 ['Quantos? How many?','Para perguntar quantidade, use "How many?". Resposta: I have five books. Em inglês, com mais de um, a palavra ganha um S: one book, two books.'],
 [['I am *ten* years old.','Eu tenho dez anos.'],['I have *two* dogs.','Eu tenho dois cachorros.'],['There are *seven* days in a week.','Há sete dias em uma semana.'],['My phone number has *nine* numbers.','Meu telefone tem nove números.']],
 [['How old are you?','Quantos anos você tem?','I am eleven years old.','Eu tenho onze anos.','I am a boy.','My name is Leo.'],['How many dogs do you have?','Quantos cachorros você tem?','I have two dogs.','Eu tenho dois cachorros.','I am fine.','Yes, thank you.']]);
KUNIT('u3','Colors','Cores','🎨','#a55eea',
 'red|vermelho|🔴;blue|azul|🔵;green|verde|🟢;yellow|amarelo|🟡;orange|laranja|🟠;purple|roxo|🟣;brown|marrom|🟤;black|preto|⚫;white|branco|⚪;pink|rosa|🌸',
 ['A cor vem antes','Em inglês, a cor vem ANTES da coisa: a red ball (uma bola vermelha). Não existe "bola vermelha" como em português.'],
 [['My favorite color is *blue*.','Minha cor favorita é azul.'],['The sky is *blue* and the grass is green.','O céu é azul e a grama é verde.'],['I have a *red* bike.','Eu tenho uma bicicleta vermelha.'],['She has a *pink* bag.','Ela tem uma bolsa rosa.']],
 [['What is your favorite color?','Qual é a sua cor favorita?','My favorite color is green.','Minha cor favorita é verde.','I have three cats.','Thank you.'],['What color is the sun?','Qual é a cor do sol?','The sun is yellow.','O sol é amarelo.','The sun is black.','It is a dog.']]);
KUNIT('u4','Family','Família','👨‍👩‍👧','#ee5a9b',
 'mother|mãe|👩;father|pai|👨;brother|irmão|👦;sister|irmã|👧;grandmother|avó|👵;grandfather|avô|👴;baby|bebê|👶;aunt|tia|👩‍🦰;uncle|tio|🧔;family|família|👨‍👩‍👧‍👦',
 ['Ele e ela: his / her','His = dele. Her = dela. Exemplo: This is my brother. His name is Leo. This is my sister. Her name is Ana.'],
 [['This is my *mother*.','Esta é a minha mãe.'],['My *father* works every day.','Meu pai trabalha todos os dias.'],['I have one *brother* and one sister.','Eu tenho um irmão e uma irmã.'],['I love my *family*.','Eu amo a minha família.']],
 [['Who is she?','Quem é ela?','She is my sister.','Ela é a minha irmã.','He is my brother.','It is a dog.'],['Do you have a brother?','Você tem um irmão?','Yes, I have one brother.','Sim, eu tenho um irmão.','No, I am ten.','Yes, it is red.']]);
KUNIT('u5','Animals','Animais','🐶','#26a65b',
 'dog|cachorro|🐶;cat|gato|🐱;bird|pássaro|🐦;fish|peixe|🐟;horse|cavalo|🐴;cow|vaca|🐮;rabbit|coelho|🐰;monkey|macaco|🐵;lion|leão|🦁;elephant|elefante|🐘',
 ['I like / I have','"I like dogs" = eu gosto de cachorros. "I have a dog" = eu tenho um cachorro. Para mais de um animal, coloque S: dog, dogs.'],
 [['I have a *dog* and a cat.','Eu tenho um cachorro e um gato.'],['The *bird* can fly.','O pássaro sabe voar.'],['The *elephant* is very big.','O elefante é muito grande.'],['I like *monkeys*.','Eu gosto de macacos.']],
 [['Do you have a pet?','Você tem um bicho de estimação?','Yes, I have a cat.','Sim, eu tenho um gato.','Yes, it is blue.','I am ten.'],['What animal do you like?','De qual animal você gosta?','I like lions.','Eu gosto de leões.','I like red.','My name is Leo.']]);
KUNIT('u6','School','Escola','🏫','#2e86de',
 'book|livro|📘;pencil|lápis|✏️;pen|caneta|🖊️;bag|mochila|🎒;teacher|professora|👩‍🏫;student|aluno|🧑‍🎓;school|escola|🏫;computer|computador|💻;clock|relógio|🕒;homework|lição de casa|📝',
 ['This is / That is','This is = este(a) é, perto de você. That is = aquele(a) é, longe. Exemplo: This is my book. That is my teacher.'],
 [['This is my *book*.','Este é o meu livro.'],['I need a *pencil*, please.','Eu preciso de um lápis, por favor.'],['The *teacher* is in the class.','A professora está na sala.'],['I do my *homework* at home.','Eu faço a lição de casa em casa.']],
 [['What is this?','O que é isto?','It is a book.','É um livro.','It is a dog.','I am fine.'],['Where is your bag?','Onde está a sua mochila?','It is on the chair.','Está na cadeira.','It is ten.','Yes, please.']]);
KUNIT('u7','Food & Drinks','Comidas e bebidas','🍎','#ef5350',
 'apple|maçã|🍎;banana|banana|🍌;bread|pão|🍞;milk|leite|🥛;water|água|💧;pizza|pizza|🍕;rice|arroz|🍚;egg|ovo|🥚;juice|suco|🧃;cake|bolo|🍰',
 ['Eu quero / Eu gostaria','"I want an apple" = eu quero uma maçã. Mais educado: "I would like an apple, please." Antes de palavras com som de vogal, use "an": an apple, an egg.'],
 [['I want an *apple*, please.','Eu quero uma maçã, por favor.'],['I drink *milk* in the morning.','Eu bebo leite de manhã.'],['We eat *pizza* on Friday.','Nós comemos pizza na sexta.'],['Can I have some *water*?','Posso tomar um pouco de água?']],
 [['What do you want to eat?','O que você quer comer?','I want pizza, please.','Eu quero pizza, por favor.','I am ten.','It is blue.'],['Are you hungry?','Você está com fome?','Yes, I want a sandwich.','Sim, eu quero um sanduíche.','No, I am a dog.','Yes, he is my brother.']]);
KUNIT('u8','My Day','Meu dia','⏰','#f6b93b',
 'wake up|acordar|⏰;brush teeth|escovar os dentes|🪥;have breakfast|tomar café da manhã|🥣;go to school|ir para a escola|🏫;study|estudar|📖;play|brincar|⚽;have lunch|almoçar|🍝;watch TV|assistir TV|📺;take a shower|tomar banho|🚿;go to sleep|ir dormir|😴',
 ['Rotina: I + verbo','Para contar o que você faz todo dia, use "I" + verbo: I wake up at seven. I go to school. Para o horário: at seven (às sete).'],
 [['I *wake up* at seven.','Eu acordo às sete.'],['I *go to school* at eight.','Eu vou para a escola às oito.'],['I *play* soccer after school.','Eu jogo bola depois da escola.'],['I *go to sleep* at nine.','Eu vou dormir às nove.']],
 [['What time do you wake up?','A que horas você acorda?','I wake up at seven.','Eu acordo às sete.','I eat pizza.','It is a book.'],['What do you do after school?','O que você faz depois da escola?','I play with my friends.','Eu brinco com os meus amigos.','I wake up at six.','It is red.']]);
KUNIT('u9','Body & Feelings','Corpo e sentimentos','🙂','#00b894',
 'eye|olho|👁️;nose|nariz|👃;mouth|boca|👄;ear|orelha|👂;hand|mão|✋;foot|pé|🦶;happy|feliz|😀;sad|triste|😢;angry|bravo|😠;tired|cansado|🥱',
 ['Como você está? I am...','Para dizer como você se sente, use "I am" + sentimento: I am happy. I am tired. Para perguntar: How do you feel?'],
 [['I have two *eyes* and one nose.','Eu tenho dois olhos e um nariz.'],['I am *happy* today.','Eu estou feliz hoje.'],['She is *sad* because it is raining.','Ela está triste porque está chovendo.'],['I am *tired* after soccer.','Eu estou cansado depois do futebol.']],
 [['How do you feel?','Como você se sente?','I am happy.','Eu estou feliz.','I am a boy.','I have a cat.'],['Are you tired?','Você está cansado?','Yes, I am tired.','Sim, eu estou cansado.','Yes, it is a hand.','No, my name is Leo.']]);
KUNIT('u10','My House','Minha casa','🏠','#e17055',
 'house|casa|🏠;bed|cama|🛏️;kitchen|cozinha|🍳;bathroom|banheiro|🛁;door|porta|🚪;window|janela|🪟;sofa|sofá|🛋️;chair|cadeira|🪑;lamp|abajur|💡;garden|jardim|🌳',
 ['Onde está? in / on / under','in = dentro. on = em cima. under = embaixo. Exemplo: The cat is on the sofa. The ball is under the bed. The book is in the bag.'],
 [['My *house* is big.','A minha casa é grande.'],['The cat is on the *sofa*.','O gato está no sofá.'],['I sleep in my *bed*.','Eu durmo na minha cama.'],['We eat in the *kitchen*.','Nós comemos na cozinha.']],
 [['Where is the cat?','Onde está o gato?','The cat is on the sofa.','O gato está no sofá.','The cat is ten.','I am happy.'],['Where do you sleep?','Onde você dorme?','I sleep in my bed.','Eu durmo na minha cama.','I sleep in the kitchen.','I eat pizza.']]);
KUNIT('u11','Weather & Clothes','Clima e roupas','☀️','#0abde3',
 'sunny|ensolarado|☀️;rainy|chuvoso|🌧️;cloudy|nublado|☁️;windy|ventando|💨;snowy|com neve|❄️;hot|quente|🥵;cold|frio|🥶;shirt|camiseta|👕;shoes|tênis|👟;hat|boné|🧢',
 ['Como está o tempo?','Pergunte: What is the weather like? Responda: It is sunny. It is rainy. Para roupas: I wear a hat. (Eu uso um boné.)'],
 [['It is *sunny* today.','Hoje está ensolarado.'],['It is *cold*, so I wear a jacket.','Está frio, então eu uso um casaco.'],['I wear a *hat* in the sun.','Eu uso um boné no sol.'],['My *shoes* are new.','Meus tênis são novos.']],
 [['What is the weather like?','Como está o tempo?','It is rainy.','Está chovendo.','It is a cat.','I am ten.'],['What do you wear today?','O que você veste hoje?','I wear a blue shirt.','Eu visto uma camiseta azul.','I eat a blue shirt.','It is rainy.']]);
KUNIT('u12','Hobbies & Sports','Hobbies e esportes','⚽','#10ac84',
 'soccer|futebol|⚽;swim|nadar|🏊;dance|dançar|💃;sing|cantar|🎤;draw|desenhar|🖍️;read|ler|📚;play games|jogar videogame|🎮;ride a bike|andar de bicicleta|🚴;music|música|🎵;run|correr|🏃',
 ['Eu gosto / Eu sei: like e can','"I like" = eu gosto de. "I can" = eu sei / eu consigo. Exemplo: I like music. I can swim. I can not (can\'t) dance.'],
 [['I like *soccer*.','Eu gosto de futebol.'],['I can *swim* very well.','Eu sei nadar muito bem.'],['She likes to *draw*.','Ela gosta de desenhar.'],['We *play games* on Saturday.','Nós jogamos videogame no sábado.']],
 [['What do you like to do?','O que você gosta de fazer?','I like to play soccer.','Eu gosto de jogar futebol.','I am hungry.','It is a house.'],['Can you swim?','Você sabe nadar?','Yes, I can swim.','Sim, eu sei nadar.','Yes, I am a fish.','No, it is rainy.']]);
KUNIT('u13','Places & Travel','Lugares e viagens','✈️','#5f27cd',
 'airport|aeroporto|✈️;hotel|hotel|🏨;restaurant|restaurante|🍽️;store|loja|🏪;beach|praia|🏖️;bus|ônibus|🚌;train|trem|🚆;car|carro|🚗;ticket|passagem|🎫;map|mapa|🗺️',
 ['Para onde você vai? I go to','"I go to the beach" = eu vou à praia. "Where is the bus?" = onde está o ônibus? Para pedir algo: Can I have a ticket, please?'],
 [['We go to the *airport* by car.','Nós vamos ao aeroporto de carro.'],['I stay in a *hotel* on vacation.','Eu fico em um hotel nas férias.'],['Where is the *bus*?','Onde está o ônibus?'],['I like the *beach*.','Eu gosto da praia.']],
 [['Where do you go on vacation?','Para onde você vai nas férias?','I go to the beach.','Eu vou à praia.','I am fine.','I eat a map.'],['Can I have a ticket, please?','Posso ter uma passagem, por favor?','Yes, here you are.','Sim, aqui está.','Yes, it is blue.','No, I am a hotel.']]);

/* Sexta Divertida: situações reais. t: fala do outro, opções: [certa, errada, errada] */
const KSCENES=[
 {id:'restaurant',t:'No restaurante',em:'🍽️',turns:[
  ['Hello! Welcome. How many people?','Olá! Bem-vindos. Quantas pessoas?','Two people, please.','I am ten years old.','It is a red hat.'],
  ['What would you like to drink?','O que você gostaria de beber?','Water, please.','I like the beach.','It is on the sofa.'],
  ['What would you like to eat?','O que você gostaria de comer?','I would like a pizza, please.','I wake up at seven.','She is my sister.'],
  ['Anything else?','Mais alguma coisa?','No, thank you.','Yes, it is rainy.','I am a dog.'],
  ['Here is your food. Enjoy!','Aqui está a sua comida. Aproveite!','Thank you! It looks great.','Goodbye, brother.','I have two eyes.']]},
 {id:'school',t:'Na escola',em:'🏫',turns:[
  ['Good morning, class! How are you today?','Bom dia, turma! Como vocês estão hoje?','I am fine, thank you.','It is a pencil.','I go to the beach.'],
  ['What is your name?','Qual é o seu nome?','My name is Leo.','I am nine apples.','It is windy.'],
  ['Open your book, please.','Abram o livro, por favor.','Okay, teacher.','I am a train.','It is sunny.'],
  ['Do you have a pencil?','Você tem um lápis?','Yes, I have one.','No, I am happy.','It is a sofa.'],
  ['See you tomorrow!','Até amanhã!','See you tomorrow, teacher!','I am hungry.','Yes, it is red.']]},
 {id:'shop',t:'Na loja',em:'🏪',turns:[
  ['Hi! Can I help you?','Oi! Posso ajudar?','Yes, I want a blue shirt.','I am eleven.','My bed is big.'],
  ['What size?','Qual tamanho?','Medium, please.','It is Friday.','I like soccer.'],
  ['Here you are. Do you like it?','Aqui está. Você gostou?','Yes, I like it.','No, it is a cow.','I wake up at six.'],
  ['It is twenty reais.','São vinte reais.','Here you are. Thank you.','I am a boy.','The bird is on the door.'],
  ['Have a nice day!','Tenha um bom dia!','You too! Goodbye!','It is a pencil.','I am sad, a lamp.']]},
 {id:'travel',t:'Na viagem',em:'✈️',turns:[
  ['Passport, please.','Passaporte, por favor.','Here you are.','I am a pizza.','It is under the bed.'],
  ['Where are you going?','Para onde você vai?','I am going to Rio.','I am ten and red.','Yes, my mother.'],
  ['Do you have a bag?','Você tem uma mala?','Yes, I have one bag.','No, it is sunny.','I like music.'],
  ['Your gate is number five.','Seu portão é o número cinco.','Thank you! Where is gate five?','I eat my shoes.','It is a lamp.'],
  ['Have a nice trip!','Boa viagem!','Thank you! Goodbye!','I am a bus.','It is cold, my brother.']]}
];

/* conquistas do módulo infantil */
const KBADGES=[
 {id:'first',em:'🌟',t:'Primeira aula',d:'Terminou a primeira lição'},
 {id:'s3',em:'🔥',t:'3 dias seguidos',d:'Estudou 3 dias em sequência'},
 {id:'s7',em:'🚀',t:'7 dias seguidos',d:'Estudou 7 dias em sequência'},
 {id:'w50',em:'📚',t:'50 palavras',d:'Aprendeu 50 palavras'},
 {id:'w100',em:'🏆',t:'100 palavras',d:'Aprendeu 100 palavras'},
 {id:'perfect',em:'💎',t:'Lição perfeita',d:'100% de acerto em uma lição'},
 {id:'fri',em:'🎉',t:'Sexta Divertida',d:'Completou uma Sexta Divertida'},
 {id:'test',em:'🎓',t:'Teste 80%',d:'Tirou 80% ou mais no teste da sexta'},
 {id:'speak',em:'🎤',t:'Fala em inglês',d:'Falou 10 frases em voz alta'},
 {id:'u1',em:'🥇',t:'Unidade completa',d:'Terminou uma unidade inteira'},
 {id:'week',em:'💰',t:'Semana cumprida',d:'Cumpriu a meta de uma semana'},
 {id:'reader',em:'📖',t:'Leitor',d:'Leu 3 histórias em inglês'},
 {id:'xp500',em:'⚡',t:'500 pontos',d:'Chegou a 500 pontos'}
];
