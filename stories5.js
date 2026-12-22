/* ============================================================
   DIÁLOGOS LENTOS — B1 (7 novos). Formato: letra|inglês|português
   ============================================================ */
DLG.negotiate={title:'Negotiating a Price',tier:3,
who:{A:['Marcelo','m'],B:['Ms. Turner','f']},
words:[['discount','desconto'],['to meet halfway','chegar a um meio-termo'],['a long-term contract','um contrato de longo prazo']],
text:`
# Opening the discussion
B|Thank you for coming, Marcelo. Let's talk about the proposal.|Obrigada por vir, Marcelo. Vamos falar sobre a proposta.
A|Thank you for the time, Ms. Turner. We are very interested in working together.|Obrigado pelo tempo, Sra. Turner. Estamos muito interessados em trabalhar juntos.
B|I read your offer carefully. The service looks excellent, but the price is higher than we expected.|Li a sua oferta com atenção. O serviço parece excelente, mas o preço é maior do que esperávamos.
A|I understand. May I ask what budget you had in mind?|Entendo. Posso perguntar qual orçamento vocês tinham em mente?
B|We planned to spend around eighty thousand dollars a year.|Planejávamos gastar cerca de oitenta mil dólares por ano.
A|Our offer is ninety-five thousand. That is a difference of fifteen thousand.|A nossa oferta é de noventa e cinco mil. É uma diferença de quinze mil.
B|Exactly. Is there any flexibility on the price?|Exatamente. Há alguma flexibilidade no preço?
A|There might be, depending on the contract length.|Pode haver, dependendo da duração do contrato.
B|What do you mean?|O que você quer dizer?
A|If you sign for three years instead of one, I can offer a better rate.|Se vocês assinarem por três anos em vez de um, posso oferecer uma taxa melhor.
B|How much better?|Quanto melhor?
# Looking for a deal
A|I could lower the price by twelve percent per year.|Eu poderia reduzir o preço em doze por cento ao ano.
B|That would be about eighty-four thousand. We are getting closer.|Isso daria cerca de oitenta e quatro mil. Estamos nos aproximando.
A|It is still above your budget, I know. What else is important for you?|Ainda está acima do orçamento de vocês, eu sei. O que mais é importante para vocês?
B|Support is very important. Our team needs help quickly when there is a problem.|O suporte é muito importante. A nossa equipe precisa de ajuda rápida quando há um problema.
A|Our standard plan includes support from nine to six on weekdays.|O nosso plano padrão inclui suporte das nove às seis em dias úteis.
B|We work on Saturdays too. Could you include weekend support?|Nós trabalhamos aos sábados também. Poderiam incluir suporte no fim de semana?
A|That would normally cost an extra five thousand a year.|Isso normalmente custaria cinco mil extras por ano.
B|Then let's make a trade. We accept the three-year contract, and you include weekend support for free.|Então vamos fazer uma troca. Aceitamos o contrato de três anos, e vocês incluem o suporte de fim de semana de graça.
A|That is a big request. I need to check with my manager.|É um pedido grande. Preciso falar com o meu gerente.
B|Of course. Take your time.|Claro. Fique à vontade.
A|Let me call him now. Excuse me for a moment.|Deixe-me ligar para ele agora. Com licença por um momento.
# The counteroffer
A|I am back. My manager agreed to a compromise.|Voltei. O meu gerente concordou com um meio-termo.
B|I am listening.|Estou ouvindo.
A|We can give you weekend support, but only until two in the afternoon.|Podemos dar o suporte de fim de semana, mas só até às duas da tarde.
B|That works for us, because our busiest time is the morning.|Isso serve para nós, porque o nosso horário de maior movimento é de manhã.
A|And the price will be eighty-six thousand a year for three years.|E o preço será de oitenta e seis mil por ano durante três anos.
B|Two thousand more than my number. Can we meet halfway at eighty-five?|Dois mil a mais que o meu número. Podemos chegar a um meio-termo em oitenta e cinco?
A|Eighty-five and a half, and we have a deal.|Oitenta e cinco e meio, e fechamos.
B|You are a tough negotiator, Marcelo.|Você é um negociador duro, Marcelo.
A|I try to be fair. Both sides must be happy.|Eu tento ser justo. Os dois lados precisam ficar satisfeitos.
B|I agree. Eighty-five and a half it is.|Concordo. Oitenta e cinco e meio, então.
# Closing the deal
A|Wonderful. When can we sign the contract?|Maravilha. Quando podemos assinar o contrato?
B|My legal team needs about a week to review it.|A minha equipe jurídica precisa de cerca de uma semana para revisá-lo.
A|I will send you a draft today, with all the points we discussed.|Enviarei um rascunho hoje, com todos os pontos que discutimos.
B|Please include the support hours in writing.|Por favor, inclua os horários de suporte por escrito.
A|Absolutely. Nothing will be only verbal.|Com certeza. Nada será apenas verbal.
B|Good. Let's meet again next Thursday to sign.|Ótimo. Vamos nos encontrar novamente na próxima quinta para assinar.
A|Thursday works for me. Thank you for the open conversation.|Quinta serve para mim. Obrigado pela conversa aberta.
B|Thank you. I think this will be a good partnership.|Obrigada. Acho que esta será uma boa parceria.
A|I think so, too. Have a great afternoon, Ms. Turner.|Eu também acho. Tenha uma ótima tarde, Sra. Turner.
`};

DLG.delay={title:'Explaining a Project Delay',tier:3,
who:{A:['Priya','f'],B:['Mr. Hall','m'],C:['Tomas','m']},
words:[['deadline','prazo final'],['to postpone','adiar'],['the root cause','a causa raiz']],
text:`
# The bad news
B|Good morning, Priya. Tomas, thank you for joining. What is the status of the project?|Bom dia, Priya. Tomas, obrigado por participar. Qual é a situação do projeto?
A|Good morning. I have to be honest: we are going to miss the deadline.|Bom dia. Preciso ser honesta: vamos perder o prazo.
B|That is not what I wanted to hear. The launch is in three weeks.|Não é o que eu queria ouvir. O lançamento é em três semanas.
A|I know. We expect to need two more weeks.|Eu sei. Esperamos precisar de mais duas semanas.
B|Why is that? Last month you said everything was on track.|Por quê? No mês passado vocês disseram que tudo estava no caminho certo.
A|That was true then. But we found a serious problem in the testing phase.|Era verdade naquela época. Mas encontramos um problema sério na fase de testes.
C|The system crashes when more than five hundred users connect at the same time.|O sistema trava quando mais de quinhentos usuários se conectam ao mesmo tempo.
B|And we expect thousands of users on the first day.|E esperamos milhares de usuários no primeiro dia.
A|Exactly. That is why we cannot launch before fixing it.|Exatamente. Por isso não podemos lançar antes de corrigir.
# The causes
B|What is the root cause of the problem?|Qual é a causa raiz do problema?
C|The database was designed for a smaller number of users.|O banco de dados foi projetado para um número menor de usuários.
B|Did anyone notice this before?|Alguém notou isso antes?
C|We discussed it early on, but we decided to test it later. That was a mistake.|Discutimos no começo, mas decidimos testar mais tarde. Foi um erro.
A|I take responsibility. I should have asked for load tests earlier.|Eu assumo a responsabilidade. Eu deveria ter pedido testes de carga mais cedo.
B|I appreciate your honesty. What matters now is the solution.|Agradeço a sua honestidade. O que importa agora é a solução.
A|We have two options. Do you want to hear them?|Temos duas opções. O senhor quer ouvi-las?
B|Yes, please explain.|Sim, por favor, explique.
A|Option one: we launch on time with a limited version, only for a thousand users.|Opção um: lançamos no prazo com uma versão limitada, só para mil usuários.
C|Option two: we postpone two weeks and launch the full system without limits.|Opção dois: adiamos duas semanas e lançamos o sistema completo, sem limites.
# Choosing a solution
B|What are the risks of the limited version?|Quais são os riscos da versão limitada?
A|Many customers could not log in, and that could damage our reputation.|Muitos clientes poderiam não conseguir entrar, e isso poderia prejudicar a nossa reputação.
B|And the risk of postponing?|E o risco de adiar?
C|The marketing campaign is already planned for the original date.|A campanha de marketing já está planejada para a data original.
A|We would need to change the campaign dates and pay some extra costs.|Precisaríamos mudar as datas da campanha e pagar alguns custos extras.
B|How much extra?|Quanto a mais?
A|About fifteen thousand dollars, according to marketing.|Cerca de quinze mil dólares, segundo o marketing.
B|That is better than losing customers. I prefer option two.|Isso é melhor do que perder clientes. Eu prefiro a opção dois.
C|We agree. We will work extra hours to finish earlier if possible.|Concordamos. Vamos trabalhar horas extras para terminar antes, se possível.
B|Please do not exhaust the team. Quality is more important than speed.|Por favor, não esgotem a equipe. A qualidade é mais importante do que a velocidade.
# Next steps
A|Thank you. I will send a new schedule by tomorrow morning.|Obrigada. Enviarei um novo cronograma amanhã de manhã.
B|Please include weekly milestones so I can follow the progress.|Por favor, inclua marcos semanais para eu acompanhar o progresso.
C|And I will give you a daily report on the load tests.|E eu darei ao senhor um relatório diário sobre os testes de carga.
B|Good. I will talk to marketing and the executive board today.|Ótimo. Vou falar com o marketing e com a diretoria hoje.
A|We will not let this happen again. In the future, we will test earlier.|Não vamos deixar isso acontecer de novo. No futuro, testaremos mais cedo.
B|I expect that. Thank you both for being transparent.|É o que espero. Obrigado a ambos por serem transparentes.
C|Thank you for your understanding, Mr. Hall.|Obrigado pela compreensão, Sr. Hall.
B|Let's meet again on Friday to review the new plan.|Vamos nos reunir novamente na sexta para revisar o novo plano.
A|Friday at ten. See you then.|Sexta às dez. Até lá.
`};

DLG.complaint={title:'Handling a Customer Complaint',tier:3,
who:{A:['Elaine','f'],B:['Mr. Rogers','m']},
words:[['refund','reembolso'],['to apologize','pedir desculpas'],['to escalate','escalar (para um superior)']],
text:`
# The call
A|Thank you for calling Delta Home. My name is Elaine. How can I help you today?|Obrigada por ligar para a Delta Home. Meu nome é Elaine. Como posso ajudá-lo hoje?
B|Hello. I am very frustrated. I ordered a washing machine three weeks ago and it still has not arrived.|Olá. Estou muito frustrado. Pedi uma máquina de lavar há três semanas e ela ainda não chegou.
A|I am very sorry to hear that, Mr. Rogers. Let me help you. Can I have your order number?|Sinto muito ouvir isso, Sr. Rogers. Deixe-me ajudá-lo. Posso pegar o número do seu pedido?
B|Yes, it is four, seven, two, nine, eight, one.|Sim, é quatro, sete, dois, nove, oito, um.
A|Thank you. One moment, please, while I check the system.|Obrigada. Um momento, por favor, enquanto verifico o sistema.
B|Every time I call, somebody tells me the same thing: "It will arrive soon."|Toda vez que ligo, alguém me diz a mesma coisa: "Vai chegar em breve."
A|I understand your frustration. I can see the order here. It was delayed at the warehouse.|Entendo a sua frustração. Vejo o pedido aqui. Ele ficou atrasado no armazém.
B|Why? Nobody told me.|Por quê? Ninguém me avisou.
# Finding the problem
A|The system shows a problem with the stock. The model you chose is out of stock.|O sistema mostra um problema com o estoque. O modelo que o senhor escolheu está esgotado.
B|Then why did you accept my order and my payment?|Então por que vocês aceitaram o meu pedido e o meu pagamento?
A|That should not have happened. The website showed it as available by mistake.|Isso não deveria ter acontecido. O site mostrou o produto como disponível por engano.
B|This is unacceptable. I took a day off work to wait for the delivery.|Isso é inaceitável. Tirei um dia de folga do trabalho para esperar a entrega.
A|You are right, and I sincerely apologize for the trouble and the lost day.|O senhor tem razão, e peço sinceras desculpas pelo transtorno e pelo dia perdido.
B|What are you going to do about it?|O que vocês vão fazer a respeito?
A|I can offer you three options. May I explain them?|Posso oferecer três opções. Posso explicá-las?
B|Go ahead.|Pode falar.
A|First, a full refund today. Second, a similar model that is in stock, shipped tomorrow.|Primeira, um reembolso total hoje. Segunda, um modelo semelhante que está em estoque, enviado amanhã.
B|And the third?|E a terceira?
# The solution
A|Third, waiting for the original model, which arrives in two weeks, with a twenty percent discount.|Terceira, esperar o modelo original, que chega em duas semanas, com vinte por cento de desconto.
B|I do not want to wait two more weeks. How is the similar model different?|Não quero esperar mais duas semanas. Em que o modelo semelhante é diferente?
A|It is a little more expensive, but it has more programs and it is quieter.|É um pouco mais caro, mas tem mais programas e é mais silencioso.
B|How much more?|Quanto mais?
A|One hundred and fifty dollars, but I will give you the better model for the same price as the original one.|Cento e cinquenta dólares, mas darei ao senhor o modelo melhor pelo mesmo preço do original.
B|For the same price? Is that possible?|Pelo mesmo preço? Isso é possível?
A|Yes, I can approve it. It is the least we can do after this problem.|Sim, posso aprovar. É o mínimo que podemos fazer depois deste problema.
B|That sounds fair. And the delivery?|Parece justo. E a entrega?
A|Tomorrow between ten and two. I will send a message when the truck is near.|Amanhã entre as dez e as duas. Enviarei uma mensagem quando o caminhão estiver perto.
# Closing the call
B|Can you promise me it will arrive tomorrow?|A senhora pode me prometer que chegará amanhã?
A|I will personally follow the delivery. If there is any delay, I will call you before you call me.|Eu mesma acompanharei a entrega. Se houver algum atraso, eu ligarei antes de o senhor ligar.
B|That is the kind of service I expected from the beginning.|É o tipo de serviço que eu esperava desde o começo.
A|I understand. I will also send you a written confirmation by email.|Entendo. Também enviarei uma confirmação por escrito por e-mail.
B|Thank you, Elaine. You were very helpful.|Obrigado, Elaine. A senhora foi muito prestativa.
A|Thank you for your patience, Mr. Rogers. Is there anything else I can do for you?|Obrigada pela paciência, Sr. Rogers. Posso fazer mais alguma coisa pelo senhor?
B|No, that is all. Have a nice day.|Não, é só isso. Tenha um bom dia.
A|You too. Thank you for choosing Delta Home. Goodbye!|O senhor também. Obrigada por escolher a Delta Home. Tchau!
`};

DLG.review={title:'A Performance Review',tier:3,
who:{A:['Ms. Allen','f'],B:['Daniel','m']},
words:[['strengths','pontos fortes'],['to improve','melhorar'],['goals','metas']],
text:`
# Starting the review
A|Come in, Daniel. Please sit down. Thank you for coming.|Entre, Daniel. Sente-se, por favor. Obrigada por vir.
B|Thank you, Ms. Allen. I was a little nervous about this meeting.|Obrigado, Sra. Allen. Eu estava um pouco nervoso com esta reunião.
A|There is no reason to be nervous. This is a conversation about your growth.|Não há motivo para nervosismo. Esta é uma conversa sobre o seu crescimento.
B|I appreciate that.|Agradeço.
A|Let's start with the positive. This year you led two important projects, and both were successful.|Vamos começar pelo positivo. Neste ano, você liderou dois projetos importantes, e ambos tiveram sucesso.
B|Thank you. The team worked very hard.|Obrigado. A equipe trabalhou muito.
A|Yes, and your leadership made the difference. Your colleagues say you listen well.|Sim, e a sua liderança fez a diferença. Os seus colegas dizem que você ouve bem.
B|I try to hear everyone's ideas before making a decision.|Eu tento ouvir as ideias de todos antes de tomar uma decisão.
A|That is one of your biggest strengths.|Esse é um dos seus maiores pontos fortes.
# Areas to improve
A|Now let's talk about what you can improve.|Agora vamos falar sobre o que você pode melhorar.
B|Of course. I want to hear honest feedback.|Claro. Quero ouvir um feedback honesto.
A|Sometimes you say yes to every request, and then your own work gets late.|Às vezes você diz sim a todos os pedidos, e depois o seu próprio trabalho atrasa.
B|You are right. I find it difficult to say no.|A senhora tem razão. Tenho dificuldade em dizer não.
A|It is important to protect your time. Saying no politely is a professional skill.|É importante proteger o seu tempo. Dizer não com educação é uma habilidade profissional.
B|Do you have any advice on how to do that?|A senhora tem algum conselho sobre como fazer isso?
A|Try this: "I would love to help, but I am working on a deadline. Can we talk on Thursday?"|Experimente isto: "Eu adoraria ajudar, mas estou com um prazo. Podemos conversar na quinta?"
B|That sounds polite and clear. I will practice it.|Parece educado e claro. Vou praticar.
A|Another point is presentations. You know the content, but you speak too fast.|Outro ponto são as apresentações. Você domina o conteúdo, mas fala rápido demais.
# Goals for next year
B|I noticed that, too. I get nervous in front of many people.|Eu também percebi isso. Fico nervoso na frente de muitas pessoas.
A|We can help. The company offers a public speaking course.|Podemos ajudar. A empresa oferece um curso de oratória.
B|I would like to take it. When does it start?|Eu gostaria de fazer. Quando começa?
A|In March. It is twice a week, in the evening.|Em março. É duas vezes por semana, à noite.
B|That is fine for me. What goals do you suggest for next year?|Está bom para mim. Que metas a senhora sugere para o próximo ano?
A|First, manage a larger team of eight people. Second, deliver one presentation to the executive board.|Primeiro, gerenciar uma equipe maior, de oito pessoas. Segundo, fazer uma apresentação para a diretoria.
B|Those are big challenges. I am excited about them.|São grandes desafios. Estou animado com eles.
A|I believe you can do it. How do you feel about a salary increase?|Acredito que você consegue. Como você se sente sobre um aumento de salário?
B|I would be very happy, of course.|Eu ficaria muito feliz, é claro.
# Good news
A|The company approved an eight percent raise for you, starting next month.|A empresa aprovou um aumento de oito por cento para você, a partir do próximo mês.
B|Really? That is wonderful news. Thank you!|Sério? Que notícia maravilhosa. Obrigado!
A|You earned it. Keep up the great work.|Você mereceu. Continue com o ótimo trabalho.
B|I will. And thank you for the honest feedback. It helps me grow.|Continuarei. E obrigado pelo feedback honesto. Ele me ajuda a crescer.
A|Let's meet every three months to check your progress.|Vamos nos encontrar a cada três meses para acompanhar o seu progresso.
B|I like that idea. See you in three months.|Gosto dessa ideia. Até daqui a três meses.
A|See you, Daniel. Congratulations again!|Até lá, Daniel. Parabéns novamente!
`};

DLG.rebook={title:'A Cancelled Flight',tier:3,
who:{A:['Hugo','m'],B:['Agent Lisa','f']},
words:[['to rebook','remarcar'],['a connection','uma conexão'],['compensation','compensação']],
text:`
# The problem
A|Excuse me, my flight to Chicago was cancelled. Can you help me, please?|Com licença, o meu voo para Chicago foi cancelado. A senhora pode me ajudar, por favor?
B|I am sorry for the inconvenience. May I see your passport and booking?|Sinto muito pelo inconveniente. Posso ver o seu passaporte e a sua reserva?
A|Here you are. I was supposed to leave at two thirty.|Aqui estão. Eu deveria sair às duas e meia.
B|Thank you. Yes, the flight was cancelled because of the storm.|Obrigada. Sim, o voo foi cancelado por causa da tempestade.
A|When is the next available flight?|Quando é o próximo voo disponível?
B|The next direct flight is tomorrow morning at nine.|O próximo voo direto é amanhã de manhã, às nove.
A|Tomorrow? That is a problem. I have an important meeting at eight tomorrow.|Amanhã? Isso é um problema. Tenho uma reunião importante às oito amanhã.
B|I understand. Let me look for other options.|Entendo. Deixe-me procurar outras opções.
A|Could I fly through another city?|Eu poderia voar passando por outra cidade?
# Looking for alternatives
B|There is a flight to Denver at five, with a connection to Chicago at nine.|Há um voo para Denver às cinco, com conexão para Chicago às nove.
A|What time would I arrive in Chicago?|A que horas eu chegaria em Chicago?
B|At eleven forty tonight.|Às onze e quarenta da noite.
A|That works. I can sleep a few hours and go to the meeting.|Serve. Posso dormir algumas horas e ir à reunião.
B|The problem is that the flight to Denver is almost full. I have only one seat, in the middle.|O problema é que o voo para Denver está quase cheio. Só tenho um assento, no meio.
A|A middle seat is fine. I prefer to arrive tonight.|Assento do meio serve. Prefiro chegar esta noite.
B|Good. I will also check if your luggage can be transferred.|Ótimo. Também verificarei se a sua bagagem pode ser transferida.
A|I checked one suitcase this morning.|Eu despachei uma mala hoje de manhã.
B|It is still here. We will move it to the new flight.|Ela ainda está aqui. Vamos passá-la para o novo voo.
A|Thank you. That is a relief.|Obrigado. É um alívio.
# Compensation
B|Here is your new boarding pass. The gate is B twelve, and boarding starts at four thirty.|Aqui está o seu novo cartão de embarque. O portão é B doze, e o embarque começa às quatro e meia.
A|Great. Is there any compensation for the cancelled flight?|Ótimo. Há alguma compensação pelo voo cancelado?
B|Yes. Because of the weather, we cannot pay money, but we offer a meal voucher.|Sim. Por causa do clima, não podemos pagar em dinheiro, mas oferecemos um vale-refeição.
A|How much is the voucher?|Quanto vale o vale-refeição?
B|Twenty-five dollars. You can use it at any restaurant in the terminal.|Vinte e cinco dólares. O senhor pode usá-lo em qualquer restaurante do terminal.
A|That is helpful. I am very hungry.|Ajuda bastante. Estou com muita fome.
B|You also have access to the lounge, with free Wi-Fi and chargers.|O senhor também tem acesso à sala VIP, com Wi-Fi grátis e carregadores.
A|Wonderful. I need to send an email to my client about the new arrival time.|Maravilha. Preciso mandar um e-mail ao meu cliente sobre o novo horário de chegada.
B|The lounge is perfect for that. It is on the second floor.|A sala é perfeita para isso. Fica no segundo andar.
# Before leaving
A|One more question. If the flight to Denver is late, will I lose the connection?|Mais uma pergunta. Se o voo para Denver atrasar, perderei a conexão?
B|If you miss it, the airline will rebook you automatically, and we will give you a hotel.|Se o senhor perder, a companhia remarcará automaticamente, e daremos um hotel.
A|That makes me feel safer.|Isso me deixa mais seguro.
B|You can also use our app. It shows any gate changes in real time.|O senhor também pode usar o nosso aplicativo. Ele mostra mudanças de portão em tempo real.
A|I will download it now. Thank you for your patience, Lisa.|Vou baixar agora. Obrigado pela paciência, Lisa.
B|You are welcome. I am sorry again for the trouble.|De nada. Sinto muito novamente pelo transtorno.
A|It is not your fault. You solved my problem quickly.|Não é culpa da senhora. A senhora resolveu o meu problema rapidamente.
B|Thank you. Have a safe flight, Mr. Hugo!|Obrigada. Tenha um bom voo, Sr. Hugo!
`};

DLG.network={title:'Networking at an Event',tier:3,
who:{A:['Sophie','f'],B:['Kevin','m'],C:['Ms. Park','f']},
words:[['What line of work are you in?','Em que área você trabalha?'],['to get in touch','entrar em contato'],['a business card','um cartão de visita']],
text:`
# Meeting people
A|Hi, I am Sophie. This is my first time at this event.|Oi, eu sou a Sophie. É a minha primeira vez neste evento.
B|Nice to meet you, Sophie. I am Kevin. I come every year. What line of work are you in?|Prazer, Sophie. Eu sou o Kevin. Venho todos os anos. Em que área você trabalha?
A|I work in logistics, for a company that manages truck fleets.|Eu trabalho com logística, em uma empresa que gerencia frotas de caminhões.
B|That is interesting. I work in software, and we have a product for fleet tracking.|Que interessante. Eu trabalho com software, e temos um produto para rastreamento de frotas.
A|Really? That is exactly what we are looking for.|Sério? É exatamente o que estamos procurando.
B|What a coincidence. How big is your fleet?|Que coincidência. Qual é o tamanho da sua frota?
A|About two hundred trucks, in three states.|Cerca de duzentos caminhões, em três estados.
B|Then you probably need real-time alerts and fuel reports.|Então vocês provavelmente precisam de alertas em tempo real e relatórios de combustível.
A|Yes, and also driver behavior analysis.|Sim, e também análise do comportamento dos motoristas.
# Introducing a friend
B|Let me introduce you to Ms. Park. She leads our customer team.|Deixe-me apresentá-la à Sra. Park. Ela lidera a nossa equipe de clientes.
C|Hello, Sophie. Kevin told me about you. It is a pleasure to meet you.|Olá, Sophie. O Kevin me falou de você. É um prazer conhecê-la.
A|The pleasure is mine. I heard great things about your product.|O prazer é meu. Ouvi falar muito bem do seu produto.
C|Thank you. How did you hear about us?|Obrigada. Como você ficou sabendo de nós?
A|A colleague recommended you after a conference in Dallas.|Um colega recomendou vocês depois de uma conferência em Dallas.
C|Ah, the Dallas conference. That was a good one.|Ah, a conferência de Dallas. Foi uma boa.
B|Sophie, are you here alone, or is someone from your company with you?|Sophie, você está aqui sozinha ou tem alguém da sua empresa com você?
A|My director is here, but he is in a meeting.|O meu diretor está aqui, mas ele está em uma reunião.
C|Perhaps we can talk to him later, if he is free.|Talvez possamos falar com ele mais tarde, se ele estiver livre.
# Talking about work
C|Tell me, what is your biggest challenge at the moment?|Diga-me, qual é o seu maior desafio no momento?
A|Fuel costs. We want to understand where we are wasting money.|Os custos de combustível. Queremos entender onde estamos desperdiçando dinheiro.
C|Our system can show it by route, by truck and by driver.|O nosso sistema pode mostrar isso por rota, por caminhão e por motorista.
A|That would be extremely useful. Do you offer a trial period?|Isso seria extremamente útil. Vocês oferecem um período de teste?
C|Yes, thirty days, free, with up to twenty vehicles.|Sim, trinta dias, grátis, com até vinte veículos.
A|That is a good way to start. How long does the installation take?|É uma boa maneira de começar. Quanto tempo leva a instalação?
B|About thirty minutes per truck. Our team does everything.|Cerca de trinta minutos por caminhão. A nossa equipe faz tudo.
A|Excellent. I would like to talk to my director before deciding.|Excelente. Gostaria de falar com o meu diretor antes de decidir.
C|Of course. Take your time.|Claro. Fique à vontade.
# Exchanging contacts
C|Here is my business card. Please send me an email next week.|Aqui está o meu cartão de visita. Por favor, me envie um e-mail na semana que vem.
A|Thank you. I will give you mine as well.|Obrigada. Vou lhe dar o meu também.
B|Let's connect on LinkedIn, too. It is easier to stay in touch.|Vamos nos conectar no LinkedIn também. É mais fácil manter contato.
A|Good idea. I will send you a request tonight.|Boa ideia. Enviarei um pedido hoje à noite.
C|It was great to meet you, Sophie. I hope we can work together.|Foi ótimo conhecê-la, Sophie. Espero que possamos trabalhar juntos.
A|Me too. Thank you both for your time and your advice.|Eu também. Obrigada a vocês dois pelo tempo e pelos conselhos.
B|Enjoy the rest of the event. The speaker at six is excellent.|Aproveite o resto do evento. O palestrante das seis é excelente.
A|I will be there. See you later!|Estarei lá. Até mais tarde!
`};

DLG.techsupport={title:'Calling Technical Support',tier:3,
who:{A:['Grace','f'],B:['Alex','m']},
words:[['to restart','reiniciar'],['an error message','uma mensagem de erro'],['a workaround','uma solução alternativa']],
text:`
# Describing the problem
B|Technical support, this is Alex. How can I help you?|Suporte técnico, aqui é o Alex. Como posso ajudar?
A|Hi, Alex. This is Grace from the sales department. My laptop cannot connect to the company network.|Oi, Alex. Aqui é a Grace, do departamento de vendas. O meu notebook não consegue se conectar à rede da empresa.
B|I see. Is it only the network, or is everything slow?|Entendo. É só a rede, ou tudo está lento?
A|Only the network. The Wi-Fi icon shows that I am connected, but there is no internet.|Só a rede. O ícone do Wi-Fi mostra que estou conectada, mas não há internet.
B|Do you see any error message?|A senhora vê alguma mensagem de erro?
A|Yes, it says "limited connectivity".|Sim, diz "conectividade limitada".
B|Okay. Does this happen only in your office, or also in other places?|Certo. Isso acontece só no seu escritório, ou também em outros lugares?
A|I tried the meeting room, and it is the same.|Tentei na sala de reuniões, e é igual.
B|Then the problem is probably in your laptop, not in the network.|Então o problema provavelmente está no seu notebook, não na rede.
# Trying solutions
B|Let's try a few simple things. First, please turn the Wi-Fi off and on again.|Vamos tentar algumas coisas simples. Primeiro, por favor, desligue e ligue o Wi-Fi novamente.
A|Done. Still the same.|Pronto. Continua igual.
B|Now, please restart the laptop completely.|Agora, por favor, reinicie o notebook completamente.
A|It will take a few minutes. Can I stay on the phone?|Vai levar alguns minutos. Posso ficar na linha?
B|Of course. I will wait.|Claro. Eu espero.
A|Okay, it is starting again. I am logging in now.|Certo, está iniciando de novo. Estou entrando agora.
B|Let me know when you see the desktop.|Avise quando vir a área de trabalho.
A|I see it. And the Wi-Fi icon is there again, but still the same message.|Estou vendo. E o ícone do Wi-Fi apareceu de novo, mas a mesma mensagem continua.
B|All right. Let's check your network settings. Can you open the settings window?|Tudo bem. Vamos verificar as configurações de rede. A senhora consegue abrir a janela de configurações?
A|Yes, I am there.|Sim, estou nela.
# Finding the cause
B|Please click on "Advanced" and tell me the IP address that you see.|Por favor, clique em "Avançado" e me diga o endereço IP que a senhora vê.
A|It starts with one six nine.|Começa com um seis nove.
B|That is the problem. It is not getting an address from the network.|Esse é o problema. Ele não está recebendo um endereço da rede.
A|Can you fix it from there?|Você consegue resolver daí?
B|I can reset your network profile remotely. May I take control of your computer?|Posso redefinir o seu perfil de rede remotamente. Posso assumir o controle do seu computador?
A|Yes, go ahead. I have nothing private open.|Sim, pode ir. Não tenho nada particular aberto.
B|Thank you. You will see the mouse moving by itself. Please do not touch anything.|Obrigado. A senhora verá o mouse se movendo sozinho. Por favor, não toque em nada.
A|Okay. It is moving.|Certo. Está se movendo.
B|I am deleting the old network profile and creating a new one.|Estou apagando o perfil de rede antigo e criando um novo.
# Solved
B|Done. Please try to open a website.|Pronto. Por favor, tente abrir um site.
A|It works! The page opened immediately. Thank you so much!|Funcionou! A página abriu imediatamente. Muito obrigada!
B|You are welcome. Please restart one more time later today, to make sure everything is saved.|De nada. Por favor, reinicie mais uma vez hoje, mais tarde, para garantir que tudo foi salvo.
A|I will. Why did this problem happen?|Farei isso. Por que esse problema aconteceu?
B|After the last system update, some profiles were corrupted. It happened to a few other people.|Depois da última atualização do sistema, alguns perfis ficaram corrompidos. Aconteceu com algumas outras pessoas.
A|Good to know. Should I do anything to prevent it?|Bom saber. Devo fazer algo para evitar?
B|No, we are installing a correction this week. If it happens again, just call me.|Não, estamos instalando uma correção esta semana. Se acontecer de novo, é só ligar para mim.
A|Thanks again, Alex. You saved my day.|Obrigada de novo, Alex. Você salvou o meu dia.
B|Happy to help. Have a good afternoon, Grace!|Fico feliz em ajudar. Tenha uma boa tarde, Grace!
`};
Object.keys(DLG).forEach(k=>{if(typeof FULLS!=='undefined'&&!FULLS[k])FULLS[k]=dlgParse(k,DLG[k])});
