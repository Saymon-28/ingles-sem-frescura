/* ============================================================
   MÓDULO INFANTIL v2 — frases de exemplo por palavra e histórias curtas.
   KEXRAW: unidade -> linhas "palavra|frase em inglês com *alvo*|tradução"
   ============================================================ */
const KEXRAW={
u1:`hello|*Hello*! I am Ana.|Olá! Eu sou a Ana.
goodbye|*Goodbye*, see you tomorrow!|Tchau, até amanhã!
please|Can I have water, *please*?|Posso beber água, por favor?
thank you|*Thank you* for the book.|Obrigado pelo livro.
yes|*Yes*, I like pizza.|Sim, eu gosto de pizza.
no|*No*, I do not like fish.|Não, eu não gosto de peixe.
boy|The *boy* has a red ball.|O menino tem uma bola vermelha.
girl|The *girl* is my friend.|A menina é minha amiga.
friend|Ben is my best *friend*.|O Ben é meu melhor amigo.
name|My *name* is Leo.|Meu nome é Leo.`,
u2:`one|I have *one* dog.|Eu tenho um cachorro.
two|She has *two* books.|Ela tem dois livros.
three|There are *three* apples.|Há três maçãs.
four|A dog has *four* legs.|Um cachorro tem quatro patas.
five|I have *five* fingers on my hand.|Eu tenho cinco dedos na mão.
six|I see *six* birds.|Eu vejo seis pássaros.
seven|There are *seven* days in a week.|Há sete dias em uma semana.
eight|My brother is *eight* years old.|Meu irmão tem oito anos.
nine|I have *nine* pencils.|Eu tenho nove lápis.
ten|My sister is *ten* years old.|Minha irmã tem dez anos.`,
u3:`red|The apple is *red*.|A maçã é vermelha.
blue|The sky is *blue*.|O céu é azul.
green|The grass is *green*.|A grama é verde.
yellow|The sun is *yellow*.|O sol é amarelo.
orange|I like *orange* juice.|Eu gosto de suco de laranja.
purple|She has a *purple* bag.|Ela tem uma mochila roxa.
brown|The dog is *brown*.|O cachorro é marrom.
black|The cat is *black*.|O gato é preto.
white|The milk is *white*.|O leite é branco.
pink|I have a *pink* pencil.|Eu tenho um lápis rosa.`,
u4:`mother|My *mother* cooks dinner.|Minha mãe faz o jantar.
father|My *father* drives a car.|Meu pai dirige um carro.
brother|My *brother* plays soccer.|Meu irmão joga futebol.
sister|My *sister* likes to dance.|Minha irmã gosta de dançar.
grandmother|My *grandmother* makes cake.|Minha avó faz bolo.
grandfather|My *grandfather* reads a book.|Meu avô lê um livro.
baby|The *baby* is sleeping.|O bebê está dormindo.
aunt|My *aunt* lives in a big house.|Minha tia mora em uma casa grande.
uncle|My *uncle* is very funny.|Meu tio é muito engraçado.
family|I love my *family*.|Eu amo a minha família.`,
u5:`dog|The *dog* runs very fast.|O cachorro corre muito rápido.
cat|The *cat* drinks milk.|O gato bebe leite.
bird|The *bird* sings in the tree.|O pássaro canta na árvore.
fish|The *fish* swims in the water.|O peixe nada na água.
horse|The *horse* is very fast.|O cavalo é muito rápido.
cow|The *cow* gives milk.|A vaca dá leite.
rabbit|The *rabbit* eats a carrot.|O coelho come uma cenoura.
monkey|The *monkey* likes bananas.|O macaco gosta de bananas.
lion|The *lion* is big and strong.|O leão é grande e forte.
elephant|The *elephant* is very big.|O elefante é muito grande.`,
u6:`book|The *book* is on the table.|O livro está na mesa.
pencil|I write with a *pencil*.|Eu escrevo com um lápis.
pen|This *pen* is blue.|Esta caneta é azul.
bag|My *bag* is on the chair.|Minha mochila está na cadeira.
teacher|The *teacher* is nice.|A professora é legal.
student|I am a *student*.|Eu sou aluno.
school|I go to *school* by bus.|Eu vou para a escola de ônibus.
computer|I use the *computer* at school.|Eu uso o computador na escola.
clock|The *clock* is on the wall.|O relógio está na parede.
homework|I do my *homework* after lunch.|Eu faço a lição de casa depois do almoço.`,
u7:`apple|I eat an *apple* every day.|Eu como uma maçã todo dia.
banana|The monkey eats a *banana*.|O macaco come uma banana.
bread|I have *bread* for breakfast.|Eu como pão no café da manhã.
milk|I drink *milk* in the morning.|Eu bebo leite de manhã.
water|I drink *water* after soccer.|Eu bebo água depois do futebol.
pizza|We eat *pizza* on Friday.|Nós comemos pizza na sexta.
rice|I like *rice* and beans.|Eu gosto de arroz e feijão.
egg|I have an *egg* for lunch.|Eu como um ovo no almoço.
juice|I want orange *juice*.|Eu quero suco de laranja.
cake|This *cake* is for my birthday.|Este bolo é para o meu aniversário.`,
u8:`wake up|I *wake up* at seven.|Eu acordo às sete.
brush teeth|I *brush my teeth* every night.|Eu escovo os dentes toda noite.
have breakfast|I *have breakfast* at seven thirty.|Eu tomo café da manhã às sete e meia.
go to school|I *go to school* by bus.|Eu vou para a escola de ônibus.
study|I *study* English on Friday.|Eu estudo inglês na sexta.
play|I *play* with my friends.|Eu brinco com meus amigos.
have lunch|We *have lunch* at noon.|Nós almoçamos ao meio-dia.
watch TV|I *watch TV* after dinner.|Eu assisto TV depois do jantar.
take a shower|I *take a shower* at night.|Eu tomo banho à noite.
go to sleep|I *go to sleep* at nine.|Eu vou dormir às nove.`,
u9:`eye|The *eye* of the cat is green.|O olho do gato é verde.
nose|My *nose* is small.|Meu nariz é pequeno.
mouth|Open your *mouth*, please.|Abra a boca, por favor.
ear|The *ear* of the rabbit is long.|A orelha do coelho é longa.
hand|Raise your *hand*, please.|Levante a mão, por favor.
foot|My *foot* hurts.|Meu pé dói.
happy|I am *happy* today.|Eu estou feliz hoje.
sad|The girl is *sad*.|A menina está triste.
angry|The dog is *angry*.|O cachorro está bravo.
tired|I am *tired* after soccer.|Eu estou cansado depois do futebol.`,
u10:`house|My *house* is big.|Minha casa é grande.
bed|My *bed* is soft.|Minha cama é macia.
kitchen|Mom is in the *kitchen*.|A mamãe está na cozinha.
bathroom|The *bathroom* is on the left.|O banheiro fica à esquerda.
door|Close the *door*, please.|Feche a porta, por favor.
window|Open the *window*, please.|Abra a janela, por favor.
sofa|The cat is on the *sofa*.|O gato está no sofá.
chair|Sit on the *chair*.|Sente na cadeira.
lamp|The *lamp* is on the table.|O abajur está na mesa.
garden|The dog plays in the *garden*.|O cachorro brinca no jardim.`,
u11:`sunny|It is *sunny* today.|Está ensolarado hoje.
rainy|It is *rainy* in the morning.|Está chuvoso de manhã.
cloudy|The sky is *cloudy*.|O céu está nublado.
windy|It is very *windy* at the beach.|Está ventando muito na praia.
snowy|It is *snowy* in the mountains.|Está com neve nas montanhas.
hot|The water is *hot*.|A água está quente.
cold|The milk is *cold*.|O leite está frio.
shirt|I wear a blue *shirt*.|Eu uso uma camiseta azul.
shoes|My *shoes* are new.|Meus tênis são novos.
hat|I wear a *hat* in the sun.|Eu uso um boné no sol.`,
u12:`soccer|I play *soccer* with my friends.|Eu jogo futebol com meus amigos.
swim|I like to *swim* in the pool.|Eu gosto de nadar na piscina.
dance|She can *dance* very well.|Ela sabe dançar muito bem.
sing|I like to *sing* in the shower.|Eu gosto de cantar no banho.
draw|I *draw* animals.|Eu desenho animais.
read|I *read* a book at night.|Eu leio um livro à noite.
play games|I *play games* on my tablet.|Eu jogo videogame no tablet.
ride a bike|I *ride a bike* in the park.|Eu ando de bicicleta no parque.
music|I love *music*.|Eu amo música.
run|I *run* in the park.|Eu corro no parque.`,
u13:`airport|We are at the *airport*.|Nós estamos no aeroporto.
hotel|The *hotel* is near the beach.|O hotel fica perto da praia.
restaurant|We eat at a *restaurant*.|Nós comemos em um restaurante.
store|The *store* is open.|A loja está aberta.
beach|We play at the *beach*.|Nós brincamos na praia.
bus|The *bus* is yellow.|O ônibus é amarelo.
train|The *train* is fast.|O trem é rápido.
car|My father has a red *car*.|Meu pai tem um carro vermelho.
ticket|I have a *ticket* for the train.|Eu tenho uma passagem de trem.
map|Look at the *map*, please.|Olhe o mapa, por favor.`
};
const KEX={};
Object.keys(KEXRAW).forEach(u=>KEXRAW[u].split('\n').forEach(l=>{const p=l.split('|');KEX[u+':'+p[0]]={s:p[1],pt:p[2]}}));

/* histórias: s = [inglês, português]; q = [pergunta, tradução, certa, errada1, errada2] */
const KSTORIES=[
{id:'s1',after:'u1',t:'Meet Leo',pt:'Conheça o Leo',em:'👦',s:[
 ['Hello! My name is Leo.','Olá! Meu nome é Leo.'],['I am a boy.','Eu sou um menino.'],['This is my friend, Ana.','Esta é a minha amiga, Ana.'],['Ana is a girl.','A Ana é uma menina.'],['We are friends.','Nós somos amigos.'],['Thank you, Ana! Goodbye!','Obrigado, Ana! Tchau!']],
 q:[['What is the boy name?','Qual é o nome do menino?','Leo','Ben','Tom'],['Who is Ana?','Quem é a Ana?','His friend','His teacher','His sister']]},
{id:'s2',after:'u4',t:'My Family',pt:'Minha família',em:'👨‍👩‍👧',s:[
 ['This is my family.','Esta é a minha família.'],['My mother is Lisa.','Minha mãe é a Lisa.'],['My father is Tom.','Meu pai é o Tom.'],['I have a brother and a sister.','Eu tenho um irmão e uma irmã.'],['My brother is eight.','Meu irmão tem oito anos.'],['I love my family!','Eu amo a minha família!']],
 q:[['Who is Lisa?','Quem é a Lisa?','The mother','The aunt','The sister'],['How old is the brother?','Quantos anos tem o irmão?','Eight','Ten','Six']]},
{id:'s3',after:'u5',t:'The Little Dog',pt:'O cachorrinho',em:'🐶',s:[
 ['I have a dog. His name is Max.','Eu tenho um cachorro. O nome dele é Max.'],['Max is brown and white.','O Max é marrom e branco.'],['He likes to run in the park.','Ele gosta de correr no parque.'],['He eats rice and drinks water.','Ele come arroz e bebe água.'],['Max is my best friend.','O Max é meu melhor amigo.'],['I love Max!','Eu amo o Max!']],
 q:[['What color is Max?','Que cor é o Max?','Brown and white','Black','Red'],['What does Max like to do?','O que o Max gosta de fazer?','Run in the park','Swim in the pool','Dance']]},
{id:'s4',after:'u7',t:'A Pizza Day',pt:'Um dia de pizza',em:'🍕',s:[
 ['Today is Friday. We eat pizza!','Hoje é sexta. Nós comemos pizza!'],['My father makes the pizza.','Meu pai faz a pizza.'],['My mother makes the juice.','Minha mãe faz o suco.'],['My sister makes a cake.','Minha irmã faz um bolo.'],['I drink water.','Eu bebo água.'],['The pizza is very good!','A pizza está muito boa!']],
 q:[['What day is it?','Que dia é hoje?','Friday','Monday','Sunday'],['Who makes the cake?','Quem faz o bolo?','The sister','The mother','The father']]},
{id:'s5',after:'u8',t:'My Day',pt:'O meu dia',em:'⏰',s:[
 ['I wake up at seven.','Eu acordo às sete.'],['I brush my teeth and have breakfast.','Eu escovo os dentes e tomo café da manhã.'],['I go to school by bus.','Eu vou para a escola de ônibus.'],['At school, I study English.','Na escola, eu estudo inglês.'],['After school, I play with my friends.','Depois da escola, eu brinco com meus amigos.'],['At night, I watch TV and go to sleep.','À noite, eu assisto TV e vou dormir.']],
 q:[['When does he wake up?','Quando ele acorda?','At seven','At nine','At six'],['What does he do after school?','O que ele faz depois da escola?','He plays with friends','He studies English','He goes to sleep']]},
{id:'s6',after:'u10',t:'My Room',pt:'O meu quarto',em:'🛏️',s:[
 ['This is my room.','Este é o meu quarto.'],['I have a bed and a chair.','Eu tenho uma cama e uma cadeira.'],['There is a lamp on the table.','Há um abajur na mesa.'],['The window is big.','A janela é grande.'],['My cat sleeps on the bed.','Meu gato dorme na cama.'],['I love my room.','Eu amo o meu quarto.']],
 q:[['What is on the table?','O que está na mesa?','A lamp','A cat','A hat'],['Where does the cat sleep?','Onde o gato dorme?','On the bed','On the chair','In the garden']]},
{id:'s7',after:'u12',t:'Saturday Fun',pt:'Diversão de sábado',em:'⚽',s:[
 ['On Saturday, I play soccer with my friends.','No sábado, eu jogo futebol com meus amigos.'],['Then I ride a bike in the park.','Depois eu ando de bicicleta no parque.'],['My sister likes to dance and sing.','Minha irmã gosta de dançar e cantar.'],['We listen to music.','Nós ouvimos música.'],['In the evening, we play games.','À noite, nós jogamos videogame.'],['I am happy and tired.','Eu estou feliz e cansado.']],
 q:[['What does he do first?','O que ele faz primeiro?','He plays soccer','He rides a bike','He plays games'],['How is he at the end?','Como ele está no final?','Happy and tired','Sad','Angry']]},
{id:'s8',after:'u13',t:'A Trip to the Beach',pt:'Uma viagem à praia',em:'🏖️',s:[
 ['Today we go to the beach by car.','Hoje nós vamos à praia de carro.'],['It is sunny and hot.','Está ensolarado e quente.'],['I wear a hat and a blue shirt.','Eu uso um boné e uma camiseta azul.'],['We swim in the water.','Nós nadamos na água.'],['We eat at a small restaurant.','Nós comemos em um restaurante pequeno.'],['It is a great day!','É um dia ótimo!']],
 q:[['How is the weather?','Como está o tempo?','Sunny and hot','Rainy','Cold'],['How do they go to the beach?','Como eles vão à praia?','By car','By bus','By train']]}
];
