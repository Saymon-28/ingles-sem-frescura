/* ============================================================
   HISTÓRIAS LENTAS v51 — DIÁLOGOS (≈10 min cada, sem internet)
   Formato:  "# Capítulo"  ou  "Letra|inglês|português"
   who: letra -> [nome, 'f'|'m']  (a voz muda por falante)
   ============================================================ */
const DLG={};
function dlgParse(id,d){
  const s=[],ch=[];
  d.text.trim().split('\n').forEach(l=>{
    l=l.trim();if(!l)return;
    if(l[0]==='#'){ch.push({start:s.length,title:l.slice(1).trim()});return}
    const p=l.split('|');if(p.length<3)return;
    s.push([p[1].trim(),p[2].trim(),p[0].trim()]);
  });
  return {title:d.title,tier:d.tier,who:d.who,words:d.words,s,ch};
}
DLG.meet={title:'Nice to Meet You',tier:1,
who:{A:['Ana','f'],B:['Tom','m'],C:['Lisa','f']},
words:[['nice to meet you','prazer em conhecer'],['What do you do?','O que você faz?'],['keep in touch','manter contato']],
text:`
# Saying hello
A|Hi! Is this seat taken?|Oi! Este lugar está ocupado?
B|No, please sit down.|Não, por favor, sente-se.
A|Thank you. I’m Ana.|Obrigada. Eu sou a Ana.
B|Nice to meet you, Ana. I’m Tom.|Prazer em conhecer você, Ana. Eu sou o Tom.
A|Nice to meet you, too, Tom.|Prazer em conhecer você também, Tom.
B|Is this your first day at the conference?|É o seu primeiro dia na conferência?
A|Yes, it is. I arrived this morning.|Sim, é. Eu cheguei esta manhã.
B|Welcome! I came yesterday.|Bem-vinda! Eu cheguei ontem.
A|How is it so far?|Como está sendo até agora?
B|It’s great. Lots of interesting people.|É ótimo. Muita gente interessante.
A|Good to hear. I was a little nervous.|Bom saber. Eu estava um pouco nervosa.
B|Don’t worry. Everyone is very friendly.|Não se preocupe. Todos são muito simpáticos.
# Names and places
B|Where are you from, Ana?|De onde você é, Ana?
A|I’m from Brazil. And you?|Eu sou do Brasil. E você?
B|I’m from Texas, in the United States.|Eu sou do Texas, nos Estados Unidos.
A|Oh, nice! Which city in Brazil?|Que legal! Qual cidade do Brasil?
A|I’m from Belo Horizonte.|Eu sou de Belo Horizonte.
B|Sorry, could you say that again?|Desculpe, você pode repetir?
A|Belo Horizonte. It’s in the south-east.|Belo Horizonte. Fica no sudeste.
B|I don’t know it, but I would like to visit.|Não conheço, mas gostaria de visitar.
A|You should! The food is amazing.|Você deveria! A comida é incrível.
B|Really? What do you recommend?|Sério? O que você recomenda?
A|Try pão de queijo. It’s a small cheese bread.|Experimente pão de queijo. É um pãozinho de queijo.
B|That sounds delicious. I’ll try it.|Parece delicioso. Vou experimentar.
# Work and life
B|So, what do you do, Ana?|Então, o que você faz, Ana?
A|I’m a manager at a transportation company.|Eu sou gerente em uma empresa de transporte.
B|That sounds interesting. What kind of work?|Parece interessante. Que tipo de trabalho?
A|We use data to manage trucks and drivers.|Usamos dados para gerenciar caminhões e motoristas.
B|Oh, like GPS tracking?|Ah, tipo rastreamento por GPS?
A|Exactly! And alerts for safety.|Exatamente! E alertas de segurança.
B|I work in software. I make apps for banks.|Eu trabalho com software. Faço aplicativos para bancos.
A|Do you like your job?|Você gosta do seu trabalho?
B|Yes, most days. It can be stressful.|Sim, na maioria dos dias. Pode ser estressante.
A|I understand. Mine too, sometimes.|Entendo. O meu também, às vezes.
B|Do you have a family?|Você tem família?
A|Yes, I’m married, and I have a son.|Sim, sou casada e tenho um filho.
B|How old is he?|Quantos anos ele tem?
A|He’s seven. He loves football.|Ele tem sete anos. Ele adora futebol.
# Meeting a friend
C|Hey, Tom! There you are.|Ei, Tom! Aí está você.
B|Lisa! Come here. Meet Ana.|Lisa! Venha cá. Conheça a Ana.
C|Hi, Ana. Nice to meet you.|Oi, Ana. Prazer em conhecer você.
A|Nice to meet you, Lisa.|Prazer em conhecer você, Lisa.
B|Ana is from Brazil. She works with fleet data.|A Ana é do Brasil. Ela trabalha com dados de frotas.
C|Wow, that’s cool! How long have you been here?|Nossa, que legal! Há quanto tempo você está aqui?
A|Just since this morning.|Só desde esta manhã.
C|Have you seen the exhibition hall?|Você já viu o salão de exposições?
A|Not yet. Is it far?|Ainda não. É longe?
C|No, it’s just down the hall, on the left.|Não, é logo no corredor, à esquerda.
B|Let’s all go together after coffee.|Vamos todos juntos depois do café.
A|That would be great. Thank you.|Seria ótimo. Obrigada.
# Small talk
C|Is the coffee good here?|O café daqui é bom?
A|It’s not bad, but a bit weak.|Não é ruim, mas é um pouco fraco.
B|In Brazil, the coffee is stronger, right?|No Brasil, o café é mais forte, não é?
A|Yes! We drink it small and strong.|Sim! Tomamos pequeno e forte.
C|I love strong coffee. I need it every morning.|Adoro café forte. Preciso todas as manhãs.
B|It’s really hot today, isn’t it?|Está bem quente hoje, não está?
A|Yes, much hotter than at home.|Sim, muito mais quente do que em casa.
C|It’s always like this in July.|É sempre assim em julho.
A|What do you like to do on weekends?|O que vocês gostam de fazer nos fins de semana?
C|I usually go hiking or read a book.|Eu costumo fazer trilha ou ler um livro.
B|I play guitar and watch movies.|Eu toco violão e assisto a filmes.
A|I love both. Music and movies are fun.|Adoro os dois. Música e filmes são divertidos.
# Not understanding
B|Do you speak other languages, Ana?|Você fala outros idiomas, Ana?
A|Only Portuguese and English, and a little Spanish.|Só português e inglês, e um pouco de espanhol.
C|Your English is very good!|O seu inglês é muito bom!
A|Thank you, but sometimes I don’t understand fast speakers.|Obrigada, mas às vezes não entendo quem fala rápido.
B|Oh, sorry. I speak too fast. I’ll slow down.|Ah, desculpe. Eu falo rápido demais. Vou falar mais devagar.
A|Thank you. Could you repeat that last part?|Obrigada. Você poderia repetir aquela última parte?
B|Sure. I said that the next session starts at two.|Claro. Eu disse que a próxima sessão começa às duas.
A|Ah, now I understand. Thanks!|Ah, agora entendi. Obrigada!
C|What does “keynote” mean?|O que significa “keynote”?
B|It’s the main speech of a conference.|É o discurso principal de uma conferência.
A|Oh, I see. We say “palestra principal”.|Ah, entendi. Nós dizemos “palestra principal”.
C|That’s a good way to learn new words.|É uma boa forma de aprender palavras novas.
# Saying goodbye
B|Oh, the session is starting. We should go.|Ah, a sessão vai começar. Devíamos ir.
A|Yes, let’s go. It was nice talking to you both.|Sim, vamos. Foi bom conversar com vocês dois.
C|You too! Do you have a business card?|Você também! Você tem cartão de visita?
A|Yes, here you are.|Sim, aqui está.
C|Thanks. Here’s mine.|Obrigada. Aqui está o meu.
B|Let’s keep in touch, Ana.|Vamos manter contato, Ana.
A|Definitely! I’ll send you an email.|Com certeza! Vou mandar um e-mail.
B|And if you visit Texas, let me know.|E se você visitar o Texas, me avise.
A|I will. And you come to Brazil!|Aviso. E você venha ao Brasil!
C|See you later at lunch?|Nos vemos mais tarde no almoço?
A|Yes, see you at lunch. Bye!|Sim, nos vemos no almoço. Tchau!
B|Bye, Ana. Have a good afternoon!|Tchau, Ana. Tenha uma boa tarde!
`};
DLG.airport={title:'A Day at the Airport',tier:1,
who:{A:['Carlos','m'],B:['Sarah (check-in)','f'],C:['Officer Brown','m'],D:['Emma','f']},
words:[['boarding pass','cartão de embarque'],['gate','portão de embarque'],['baggage claim','esteira de bagagens']],
text:`
# Check-in
B|Good morning. Where are you flying today?|Bom dia. Para onde você vai voar hoje?
A|Good morning. I’m flying to Houston.|Bom dia. Estou indo para Houston.
B|May I see your passport, please?|Posso ver o seu passaporte, por favor?
A|Of course. Here you go.|Claro. Aqui está.
B|Thank you. Do you have any bags to check?|Obrigada. Você tem malas para despachar?
A|Yes, I have one suitcase.|Sim, tenho uma mala.
B|Please put it on the scale.|Por favor, coloque-a na balança.
A|Is it too heavy?|Está pesada demais?
B|No, it’s twenty kilos. That’s fine.|Não, tem vinte quilos. Está ótimo.
B|Would you like a window seat or an aisle seat?|Você prefere assento na janela ou no corredor?
A|An aisle seat, please. I like to stretch my legs.|No corredor, por favor. Gosto de esticar as pernas.
B|Here is your boarding pass. Your gate is B12.|Aqui está o seu cartão de embarque. Seu portão é o B12.
A|What time does boarding start?|A que horas começa o embarque?
B|At ten fifteen. Have a nice flight!|Às dez e quinze. Tenha um bom voo!
# Security
C|Next, please. Passport and boarding pass.|Próximo, por favor. Passaporte e cartão de embarque.
A|Here they are, officer.|Aqui estão, oficial.
C|Take off your belt and your shoes, please.|Tire o cinto e os sapatos, por favor.
A|Okay. Should I take out my laptop?|Certo. Devo tirar o notebook?
C|Yes, put it in a separate tray.|Sim, coloque em uma bandeja separada.
A|Is it okay to keep my water bottle?|Posso ficar com a garrafa de água?
C|No, liquids must be in small bottles.|Não, líquidos precisam estar em frascos pequenos.
A|Oh, sorry. I’ll throw it away.|Ah, desculpe. Vou jogar fora.
C|Thank you. Now walk through the scanner.|Obrigado. Agora passe pelo scanner.
C|Please step aside, sir. I need to check your bag.|Por favor, dê um passo para o lado, senhor. Preciso verificar a sua mochila.
A|Sure. Is there a problem?|Claro. Há algum problema?
C|No problem. It’s a routine check.|Nenhum problema. É uma verificação de rotina.
C|Okay, you’re all set. Have a good trip.|Pronto, está tudo certo. Boa viagem.
A|Thank you, officer.|Obrigado, oficial.
# Finding the gate
A|Excuse me, where is gate B12?|Com licença, onde fica o portão B12?
D|It’s straight ahead, then turn right.|É em frente, depois vire à direita.
A|Is it far from here?|Fica longe daqui?
D|About ten minutes on foot.|Cerca de dez minutos a pé.
A|Thank you. Are you flying to Houston, too?|Obrigado. Você também vai para Houston?
D|Yes! I’m going home. I live there.|Sim! Estou voltando para casa. Eu moro lá.
A|Nice! Is it a good city?|Que bom! É uma boa cidade?
D|It’s big, hot, and friendly. You’ll like it.|É grande, quente e simpática. Você vai gostar.
A|I’m going for work. A conference.|Vou a trabalho. Uma conferência.
D|Great. Bring a light jacket for the planes. They’re cold.|Ótimo. Leve um casaco leve para os aviões. São frios.
A|Good idea. Look, the screen says the gate changed.|Boa ideia. Olhe, o painel diz que o portão mudou.
D|You’re right. Now it’s gate B14.|Você tem razão. Agora é o portão B14.
A|Thanks for telling me!|Obrigado por avisar!
# Boarding the plane
C|Now boarding group three.|Embarque agora do grupo três.
A|That’s me. Let me find my pass.|Sou eu. Deixe-me achar o meu cartão.
C|Welcome aboard. Seat twenty-two C is on the left.|Bem-vindo a bordo. O assento vinte e dois C fica à esquerda.
A|Thank you. Is there space for my bag?|Obrigado. Há espaço para a minha bolsa?
D|You can put it in the overhead bin.|Você pode colocar no compartimento acima.
A|Oh, hello again! Are we sitting together?|Ah, olá de novo! Vamos sentar juntos?
D|I’m in twenty-two B. We’re neighbors!|Estou no vinte e dois B. Somos vizinhos!
A|What a coincidence!|Que coincidência!
C|Ladies and gentlemen, please fasten your seat belts.|Senhoras e senhores, afivelem os cintos de segurança, por favor.
D|Do you want some water? The cart is coming.|Você quer água? O carrinho está chegando.
A|Yes, please. Could I have some water?|Sim, por favor. Poderia me dar água?
D|Here you go. Enjoy the flight.|Aqui está. Aproveite o voo.
# Arriving
D|We’re landing. I can see the city.|Estamos pousando. Dá para ver a cidade.
A|It looks huge from here.|Parece enorme daqui de cima.
C|Welcome to Houston. Please remain seated.|Bem-vindos a Houston. Permaneçam sentados, por favor.
A|Which way is baggage claim?|Para que lado fica a esteira de bagagens?
D|Follow the signs. Down the escalator.|Siga as placas. Desça pela escada rolante.
A|Do I need a cart?|Preciso de um carrinho?
D|Yes, there are some near the belt.|Sim, há alguns perto da esteira.
A|There’s my suitcase! The black one.|Lá está a minha mala! A preta.
D|Check the tag to be sure.|Confira a etiqueta para ter certeza.
A|It’s mine. Thank you for your help, Emma.|É a minha. Obrigado pela ajuda, Emma.
D|My pleasure. Enjoy Houston, Carlos!|Foi um prazer. Aproveite Houston, Carlos!
# When something goes wrong
A|Excuse me, my bag didn’t arrive.|Com licença, a minha mala não chegou.
B|I’m sorry, sir. Do you have your baggage tag?|Sinto muito, senhor. Você tem a etiqueta da bagagem?
A|Yes, here it is.|Sim, aqui está.
B|Let me check. It stayed in another city.|Deixe-me verificar. Ela ficou em outra cidade.
A|When will it arrive?|Quando ela vai chegar?
B|Tomorrow morning. We’ll send it to your hotel.|Amanhã de manhã. Vamos enviar ao seu hotel.
A|I’m staying at the Riverside Hotel.|Estou hospedado no Riverside Hotel.
B|Please write the address and your phone number here.|Por favor, escreva aqui o endereço e o seu telefone.
A|Okay. Do I get any compensation?|Certo. Eu recebo alguma compensação?
B|Yes, we can give you money for basic items.|Sim, podemos dar um valor para itens básicos.
A|Thank you very much for your help.|Muito obrigado pela ajuda.
B|You’re welcome. Sorry again for the problem.|De nada. Mais uma vez, desculpe o problema.
`};
DLG.hotel={title:'Checking In to a Hotel',tier:1,
who:{A:['Julia','f'],B:['Mark (front desk)','m'],C:['Nina (housekeeping)','f']},
words:[['reservation','reserva'],['front desk','recepção'],['check out','fazer o check-out']],
text:`
# Arriving
B|Good evening. Welcome to the Riverside Hotel.|Boa noite. Bem-vinda ao Riverside Hotel.
A|Good evening. I have a reservation.|Boa noite. Eu tenho uma reserva.
B|Certainly. What name is it under?|Certamente. Em qual nome está?
A|Julia Santos. S-A-N-T-O-S.|Julia Santos. S-A-N-T-O-S.
B|Thank you. Let me check. Yes, I found it.|Obrigado. Deixe-me conferir. Sim, encontrei.
B|You have a room for three nights.|Você tem um quarto para três noites.
A|That’s correct. Is breakfast included?|Isso mesmo. O café da manhã está incluído?
B|Yes, it is. From six to ten, on the second floor.|Sim, está. Das seis às dez, no segundo andar.
A|Great. Is the wi-fi free?|Ótimo. O wi-fi é gratuito?
B|Yes. The password is on your key card envelope.|Sim. A senha está no envelope do cartão-chave.
# Checking in
B|May I have your passport and a credit card?|Posso pegar o seu passaporte e um cartão de crédito?
A|Of course. Here you are.|Claro. Aqui está.
B|The card is for extra costs, like room service.|O cartão é para custos extras, como serviço de quarto.
A|I understand. How much is it per night?|Entendo. Quanto custa por noite?
B|It’s one hundred and twenty dollars, plus tax.|São cento e vinte dólares, mais impostos.
A|That’s fine, thank you.|Tudo bem, obrigada.
B|Would you like a king bed or two single beds?|Você prefere uma cama king ou duas de solteiro?
A|One king bed, please. And a quiet room.|Uma cama king, por favor. E um quarto silencioso.
B|I have a quiet room on the fourth floor. Room 412.|Tenho um quarto silencioso no quarto andar. Quarto 412.
A|Perfect. What time is check-out?|Perfeito. A que horas é o check-out?
B|At eleven o’clock in the morning.|Às onze da manhã.
A|Can I leave my bag after that?|Posso deixar a mala depois disso?
B|Yes, we can keep it at the front desk.|Sim, podemos guardar na recepção.
# The room
B|Here is your key card. The elevator is on your right.|Aqui está o cartão-chave. O elevador fica à sua direita.
A|Thank you. Could someone help me with my suitcase?|Obrigada. Alguém poderia me ajudar com a mala?
B|Of course. Our bellman will take it up.|Claro. Nosso carregador vai levar.
A|Thank you. This room is lovely.|Obrigada. Este quarto é lindo.
A|Excuse me, how do I turn on the air conditioning?|Com licença, como ligo o ar-condicionado?
B|The controls are on the wall, next to the door.|Os controles ficam na parede, ao lado da porta.
A|I found it. It’s a little cold.|Achei. Está um pouco frio.
B|You can set it to seventy-two degrees.|Você pode ajustar para setenta e dois graus.
A|Perfect. Do you have an iron?|Perfeito. Vocês têm ferro de passar?
B|Yes, it’s in the closet, with the ironing board.|Sim, está no armário, com a tábua.
A|Wonderful. Thanks, Mark.|Maravilha. Obrigada, Mark.
# Asking for help
A|Hello, this is room 412. The TV doesn’t work.|Olá, aqui é o quarto 412. A TV não funciona.
B|I’m sorry about that. I’ll send someone right away.|Sinto muito. Vou mandar alguém agora mesmo.
C|Hello? Housekeeping. May I come in?|Olá? Camareira. Posso entrar?
A|Yes, come in, please.|Sim, entre, por favor.
C|I’m Nina. I’m here to fix the TV.|Sou a Nina. Vim consertar a TV.
A|Thank you. Also, could I have two more towels?|Obrigada. Também, poderia pedir mais duas toalhas?
C|Of course. And an extra pillow?|Claro. E um travesseiro extra?
A|Yes, please. That would be great.|Sim, por favor. Seria ótimo.
C|The TV is working now. Please try it.|A TV está funcionando agora. Por favor, teste.
A|Yes, it works. Thank you very much!|Sim, funciona. Muito obrigada!
C|You’re welcome. Have a nice stay.|De nada. Tenha uma boa estadia.
# Hotel services
A|Hi, Mark. Is there a laundry service?|Oi, Mark. Há serviço de lavanderia?
B|Yes. Put your clothes in the bag, and call us.|Sim. Coloque as roupas na sacola e ligue para nós.
A|How long does it take?|Quanto tempo leva?
B|Usually one day. It costs fifteen dollars.|Normalmente um dia. Custa quinze dólares.
A|Good. Could I have a wake-up call at six thirty?|Ótimo. Poderia pedir uma chamada para acordar às seis e meia?
B|Certainly. Anything else?|Certamente. Mais alguma coisa?
A|Yes, can you call a taxi for tomorrow?|Sim, você pode chamar um táxi para amanhã?
B|Of course. For what time?|Claro. Para que horas?
A|At seven fifteen, to the convention center.|Às sete e quinze, para o centro de convenções.
B|No problem. I’ll arrange it.|Sem problema. Eu providencio.
A|Is there a good restaurant near here?|Há um bom restaurante por aqui?
B|Yes, Bella Cucina, two blocks away. It’s very good.|Sim, o Bella Cucina, a duas quadras. É muito bom.
# Checking out
A|Good morning, Mark. I’d like to check out.|Bom dia, Mark. Eu gostaria de fazer o check-out.
B|Good morning. How was your stay?|Bom dia. Como foi a sua estadia?
A|It was wonderful. The room was very comfortable.|Foi maravilhosa. O quarto era muito confortável.
B|I’m glad. Here is your bill.|Fico feliz. Aqui está a sua conta.
A|Let me read it. Oh, I think there is a mistake.|Deixe-me ler. Ah, acho que há um erro.
B|Where? Let me look.|Onde? Deixe-me ver.
A|I was charged for room service. I didn’t order any.|Fui cobrada por serviço de quarto. Não pedi nenhum.
B|You’re right. I’m sorry. I’ll fix it now.|Você tem razão. Desculpe. Vou corrigir agora.
A|Thank you. Could I have a receipt for my company?|Obrigada. Poderia ter um recibo para a minha empresa?
B|Of course. Here it is.|Claro. Aqui está.
A|Thanks for everything. Goodbye!|Obrigada por tudo. Tchau!
B|Goodbye, Julia. Have a safe trip!|Tchau, Julia. Faça uma boa viagem!
`};
