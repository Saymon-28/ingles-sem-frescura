/* ============================================================
   EXTRAS 7 (v39): explicações detalhadas das questões
   - "Por que cada alternativa serve ou não serve"
   - motor automático por famílias (preposições, to be, auxiliares,
     formas do verbo, artigos, possessivos, wh-, conectivos,
     comparativos, vocabulário, frases, áudio)
   Regra de ouro: toda explicação "porque…" só aparece quando o
   contexto da frase confirma; senão o app explica o que a palavra
   é e diz que a frase pede a forma certa.
   ============================================================ */
(function(){
'use strict';
const lc=s=>String(s==null?'':s).toLowerCase().replace(/[’‘`]/g,"'");
const Q=s=>'“'+s+'”';
const uniq=a=>[...new Set(a)];
const CAPW=/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december)s?\b/g;
const cap=str=>String(str).replace(CAPW,m=>m[0].toUpperCase()+m.slice(1));
const PUN=/^[.,!?;]$/;
const tokz=s=>lc(s).replace(/___/g,' @@ ').match(/@@|[.,!?;]|[a-z]+(?:'[a-z]+)*|\d+(?::\d+)?(?:st|nd|rd|th)?/g)||[];
const words=s=>tokz(s).filter(x=>!PUN.test(x)&&x!=='@@');

/* ---------------- definições curtas ---------------- */
const DEF={
 // preposições
 'in':'“in” é usado com meses, anos, estações e partes do dia (in July, in 2026, in the morning) e com lugares fechados ou grandes (in the office, in Brazil).',
 'at':'“at” é usado com horas e momentos exatos (at nine, at noon, at night) e com pontos de um lugar (at the airport, at the door).',
 'on':'“on” é usado com dias da semana e datas (on Monday, on May 5th) e com superfícies e ruas (on the table, on the third floor).',
 'for':'“for” indica finalidade ou duração (a gift for you, for two hours).',
 'to':'“to” indica direção ou destino (go to the airport) e vem antes de um verbo no infinitivo (to travel).',
 'by':'“by” indica o meio ou o autor (by car, by email) ou um prazo final (by Friday).',
 'from':'“from” indica origem ou ponto de partida (from Brazil, from nine to five).',
 'with':'“with” indica companhia ou instrumento (with my team).',
 'of':'“of” indica posse ou parte de algo (the end of the month).',
 'about':'“about” significa “sobre” (a meeting about costs) ou “cerca de”.',
 'during':'“during” é “durante” e vem com um período (during the meeting).',
 'until':'“until” é “até” e marca o fim de uma ação contínua (wait until Friday).',
 'since':'“since” é “desde” e marca o ponto de início (since 2020, since Monday).',
 '—':'“—” significa que aqui não se coloca nada: sem palavra, sem preposição.',
 'ago':'“ago” significa “há” e vem DEPOIS de um período (two days ago).',
 'last':'“last” significa “último / passado” e vem ANTES do período (last week).',
 'yesterday':'“yesterday” significa “ontem” e aparece sozinho, sem período antes.',
 'tomorrow':'“tomorrow” significa “amanhã”.',
 'yours':'“yours” é “o seu / a sua” e vem sozinho, sem substantivo depois.',
 'mine':'“mine” é “o meu / a minha” e vem sozinho, sem substantivo depois.',
 'hers':'“hers” é “o dela” e vem sozinho, sem substantivo depois.',
 'theirs':'“theirs” é “o deles” e vem sozinho, sem substantivo depois.',
 'ours':'“ours” é “o nosso” e vem sozinho, sem substantivo depois.',
 'before':'“before” é “antes de” (before the meeting).',
 'after':'“after” é “depois de” (after lunch).',
 'between':'“between” é “entre” dois pontos ou duas coisas.',
 'under':'“under” é “embaixo de”.',
 'over':'“over” é “sobre / acima de”.',
 'through':'“through” é “através de”.',
 'across':'“across” é “do outro lado de / através de”.',
 'near':'“near” é “perto de”.',
 // to be
 'am':'“am” é o verbo to be só com I (I am).',
 'is':'“is” é o to be no presente para he, she, it e sujeitos no singular (she is, the truck is).',
 'are':'“are” é o to be no presente para you, we, they e sujeitos no plural (we are, the trucks are).',
 'was':'“was” é o passado de to be para I, he, she, it e singular (I was, she was).',
 'were':'“were” é o passado de to be para you, we, they e plural (you were, they were).',
 "isn't":'“isn’t” é a negativa de is (he isn’t, it isn’t).',
 "aren't":'“aren’t” é a negativa de are (we aren’t).',
 "wasn't":'“wasn’t” é a negativa de was.',
 "weren't":'“weren’t” é a negativa de were.',
 // auxiliares
 'do':'“do” é o auxiliar do presente com I, you, we, they, usado em perguntas e negativas (Do you work? I don’t work).',
 'does':'“does” é o auxiliar do presente com he, she, it (Does she work?). Depois dele o verbo fica sem -s.',
 'did':'“did” é o auxiliar do passado, para todos os sujeitos (Did you go?). Depois dele o verbo fica no infinitivo.',
 "don't":'“don’t” (do not) nega o presente com I, you, we, they.',
 "doesn't":'“doesn’t” (does not) nega o presente com he, she, it.',
 "didn't":'“didn’t” (did not) nega o passado, para todos os sujeitos.',
 'have':'“have” significa “ter” ou é o auxiliar do present perfect com I, you, we, they (I have finished).',
 'has':'“has” é o have para he, she, it (she has finished).',
 'had':'“had” é o passado de have (ter) e também o auxiliar do past perfect.',
 "haven't":'“haven’t” (have not) nega o present perfect com I, you, we, they.',
 "hasn't":'“hasn’t” (has not) nega o present perfect com he, she, it.',
 "hadn't":'“hadn’t” (had not) nega o past perfect.',
 'can':'“can” é o verbo modal de habilidade ou permissão; depois dele o verbo fica sem -s e sem to.',
 "can't":'“can’t” é a negativa de can (não consigo / não posso).',
 'cannot':'“cannot” é a negativa de can.',
 'could':'“could” é o passado de can e também serve para pedidos educados (Could you help me?).',
 "couldn't":'“couldn’t” é a negativa de could.',
 'will':'“will” expressa decisão no momento, promessa ou previsão no futuro.',
 "won't":'“won’t” (will not) é a negativa de will.',
 'would':'“would” expressa situação hipotética ou pedido educado.',
 'should':'“should” dá conselho: “deveria”.',
 'must':'“must” expressa obrigação forte: “tem que”.',
 'may':'“may” expressa permissão ou possibilidade.',
 'might':'“might” expressa uma possibilidade fraca.',
 // artigos e quantidades
 'a':'“a” é o artigo indefinido antes de som de consoante (a manager, a report).',
 'an':'“an” é o artigo indefinido antes de som de vogal (an engineer, an hour).',
 'the':'“the” é o artigo definido: fala de algo específico, que já é conhecido.',
 'some':'“some” é usado em frases afirmativas com quantidade indefinida (some water).',
 'any':'“any” é usado em frases negativas e perguntas (I don’t have any, Do you have any?).',
 'much':'“much” é usado com substantivos incontáveis em negativas e perguntas (How much money?).',
 'many':'“many” é usado com substantivos contáveis no plural (many trucks).',
 'few':'“few” é “poucos” com contáveis no plural.',
 'little':'“little” é “pouco” com incontáveis.',
 'this':'“this” aponta para algo singular e perto (this truck).',
 'that':'“that” aponta para algo singular e longe (that truck).',
 'these':'“these” aponta para coisas no plural e perto (these trucks).',
 'those':'“those” aponta para coisas no plural e longe (those trucks).',
 // possessivos e pronomes
 'my':'“my” é o possessivo de I: “meu / minha”.',
 'your':'“your” é o possessivo de you: “seu / sua”.',
 'his':'“his” é o possessivo de he: “dele”.',
 'her':'“her” é o possessivo de she: “dela” (também o pronome “a / ela” depois de verbo).',
 'its':'“its” é o possessivo de it: “dele / dela” para coisas.',
 'our':'“our” é o possessivo de we: “nosso / nossa”.',
 'their':'“their” é o possessivo de they: “deles / delas”.',
 'i':'“I” é o pronome “eu”.',
 'you':'“you” é “você / vocês”.',
 'he':'“he” é “ele”.',
 'she':'“she” é “ela”.',
 'it':'“it” é “ele / ela” para coisas e animais.',
 'we':'“we” é “nós”.',
 'they':'“they” é “eles / elas”.',
 'me':'“me” é “mim / me” (depois de verbo ou preposição).',
 'him':'“him” é “ele” depois de verbo ou preposição.',
 'them':'“them” é “eles / elas” depois de verbo ou preposição.',
 'us':'“us” é “nós” depois de verbo ou preposição.',
 // palavras de pergunta
 'what':'“what” pergunta “o quê / qual”.',
 'when':'“when” pergunta “quando”.',
 'where':'“where” pergunta “onde”.',
 'who':'“who” pergunta “quem”.',
 'why':'“why” pergunta “por quê”.',
 'how':'“how” pergunta “como”.',
 'which':'“which” pergunta “qual / quais” entre opções.',
 'whose':'“whose” pergunta “de quem”.',
 // conectivos
 'because':'“because” dá a causa: “porque”.',
 'so':'“so” dá a consequência: “então”.',
 'but':'“but” liga ideias que contrastam: “mas”.',
 'and':'“and” soma ideias: “e”.',
 'or':'“or” mostra uma escolha: “ou”.',
 'although':'“although” introduz um contraste dentro da mesma frase: “embora”, e vem com uma oração completa.',
 'though':'“though” introduz um contraste: “embora”.',
 'however':'“however” contrasta com a frase anterior: “porém”; vem no começo da nova frase, com vírgula depois.',
 'despite':'“despite” é “apesar de”; vem seguido de substantivo ou verbo com -ing, não de uma oração completa.',
 'therefore':'“therefore” mostra consequência: “portanto”.',
 'while':'“while” liga duas ações ao mesmo tempo: “enquanto”.',
 'if':'“if” abre uma condição: “se”.',
 'unless':'“unless” é “a menos que”.',
 'then':'“then” é “então / depois”.',
 'also':'“also” é “também”.',
 'too':'“too” é “também” no fim da frase, ou “demais”.',
 'yet':'“yet” é “ainda” em negativas e perguntas, ou “mas” contrastando.',
 'already':'“already” é “já”, em frases afirmativas.',
 'just':'“just” é “acabou de” ou “apenas”.',
 'still':'“still” é “ainda” (continua acontecendo).',
 'ever':'“ever” é “alguma vez”, em perguntas.',
 'never':'“never” é “nunca”.',
 'always':'“always” é “sempre”.',
 'usually':'“usually” é “geralmente”.',
 'often':'“often” é “frequentemente”.',
 'sometimes':'“sometimes” é “às vezes”.'
};
const HAS_DEF=w=>Object.prototype.hasOwnProperty.call(DEF,w);

/* ---------------- verbos irregulares: base → [passado, particípio] ---------------- */
const IRR={go:['went','gone'],have:['had','had'],do:['did','done'],make:['made','made'],take:['took','taken'],see:['saw','seen'],buy:['bought','bought'],send:['sent','sent'],write:['wrote','written'],meet:['met','met'],come:['came','come'],give:['gave','given'],get:['got','gotten'],bring:['brought','brought'],think:['thought','thought'],say:['said','said'],tell:['told','told'],leave:['left','left'],run:['ran','run'],pay:['paid','paid'],sell:['sold','sold'],speak:['spoke','spoken'],know:['knew','known'],find:['found','found'],put:['put','put'],fall:['fell','fallen'],rise:['rose','risen'],grow:['grew','grown'],begin:['began','begun'],drive:['drove','driven'],eat:['ate','eaten'],drink:['drank','drunk'],fly:['flew','flown'],read:['read','read'],sit:['sat','sat'],stand:['stood','stood'],understand:['understood','understood'],lose:['lost','lost'],win:['won','won'],keep:['kept','kept'],hold:['held','held'],build:['built','built'],spend:['spent','spent'],cost:['cost','cost'],cut:['cut','cut'],hear:['heard','heard'],feel:['felt','felt'],sleep:['slept','slept'],teach:['taught','taught'],catch:['caught','caught'],choose:['chose','chosen'],forget:['forgot','forgotten'],show:['showed','shown'],wear:['wore','worn'],break:['broke','broken'],let:['let','let'],set:['set','set'],hit:['hit','hit'],shut:['shut','shut'],lend:['lent','lent'],mean:['meant','meant'],lead:['led','led'],pick:['picked','picked'],swim:['swam','swum'],sing:['sang','sung'],ride:['rode','ridden'],draw:['drew','drawn'],throw:['threw','thrown'],wake:['woke','woken'],become:['became','become'],get_up:['got up','got up']};
const REV={};
Object.keys(IRR).forEach(b=>{IRR[b].forEach(x=>{if(!REV[x])REV[x]=b});});
const DBL_LONG=new Set(['submit','commit','prefer','refer','admit','permit','control','occur','begin','forget','regret','equip','transfer','omit','upset','compel']);
const isCVC=b=>/[^aeiou][aeiou][bdglmnprt]$/.test(b);
const dbl=b=>isCVC(b)&&((b.length<=4&&!/^(open|edit|exit|visit|enter|offer|limit|order)$/.test(b))||DBL_LONG.has(b));
function formsOf(b){
  const f={base:[b],'3s':[],ing:[],past:[],pp:[],bad:[],badMsg:{}};
  if(/(s|x|z|ch|sh|o)$/.test(b))f['3s'].push(b+'es');
  else if(/[^aeiou]y$/.test(b))f['3s'].push(b.slice(0,-1)+'ies');
  else f['3s'].push(b+'s');
  if(/ie$/.test(b))f.ing.push(b.slice(0,-2)+'ying');
  else if(/[^e]e$/.test(b)||/^e$/.test(b))f.ing.push(b.slice(0,-1)+'ing');
  else if(dbl(b))f.ing.push(b+b.slice(-1)+'ing');
  else f.ing.push(b+'ing');
  if(IRR[b]){f.past.push(IRR[b][0]);f.pp.push(IRR[b][1]);if(b==='get')f.pp.push('got')}
  else{
    let e;
    if(/e$/.test(b))e=[b+'d'];
    else if(/[^aeiou]y$/.test(b))e=[b.slice(0,-1)+'ied'];
    else if(dbl(b))e=[b+b.slice(-1)+'ed'];
    else e=[b+'ed'];
    f.past=e.slice();f.pp=e.slice();
  }
  // formas que alunos escrevem errado
  if(IRR[b]){
    [b+'ed',b+'d'].forEach(x=>{if(!f.past.includes(x)&&!f.pp.includes(x)){f.bad.push(x);f.badMsg[x]='“'+b+'” é irregular: o passado dele não leva -ed, é “'+IRR[b][0]+'”'+(IRR[b][1]!==IRR[b][0]?' (particípio: “'+IRR[b][1]+'”)':'')+'.'}});
  }else if(/[^aeiou]y$/.test(b)){
    [b+'ed',b+'s'].forEach(x=>{f.bad.push(x);f.badMsg[x]='com verbos terminados em consoante + y, trocamos o y por -ied no passado (study → studied) e por -ies na 3ª pessoa (studies).'});
  }else if(/e$/.test(b)){
    f.bad.push(b+'ed');f.badMsg[b+'ed']='verbos terminados em -e recebem só -d no passado ('+b+' → '+b+'d).';
  }else if(dbl(b)){
    f.bad.push(b+'ed');f.badMsg[b+'ed']='verbos curtos terminados em consoante-vogal-consoante dobram a última letra antes de -ed ('+b+' → '+b+b.slice(-1)+'ed).';
    f.bad.push(b+'ing');f.badMsg[b+'ing']='verbos curtos terminados em consoante-vogal-consoante dobram a última letra antes de -ing ('+b+' → '+b+b.slice(-1)+'ing).';
  }
  return f;
}
// descobre a que lemma pertencem as opções (work/works/working)
function lev(a,b){const m=a.length,n=b.length;const d=Array.from({length:m+1},(_,i)=>[i].concat(Array(n).fill(0)));for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function stemsOf(w){
  const c=[w,w.slice(0,-1),w.slice(0,-2),w.slice(0,-3),w.slice(0,-3)+'e',w.slice(0,-3)+'y',w.slice(0,-2)+'y'];
  if(/(.)\1(ed|ing)$/.test(w))c.push(w.replace(/(.)\1(ed|ing)$/,'$1'));
  return uniq(c).filter(x=>x.length>=2);
}
function vFamily(opts){
  const f0=vFamilyStrict(opts);if(f0)return f0;
  // tolerância a erros de ortografia: uma opção quase igual a uma forma válida
  const all=uniq(opts.map(lc)).filter(x=>!/\s/.test(x));
  if(all.length<3)return null;
  for(const a of all){
    for(const st of stemsOf(a)){
      const f=formsOf(st);
      const valid=all.filter(x=>x===st||['3s','ing','past','pp','bad'].some(k=>f[k].includes(x)));
      const rest=all.filter(x=>!valid.includes(x));
      if(valid.length>=2&&rest.length===1){
        const x=rest[0];
        const near=[].concat(...['base','3s','ing','past','pp'].map(k=>f[k])).find(v=>lev(v,x)<=2&&v[0]===x[0]);
        if(near&&!GL()[x]){f.bad.push(x);f.badMsg[x]='a forma certa é “'+near+'”.';return {base:st,f}}
      }
    }
  }
  return null;
}
function vFamilyStrict(opts){
  const all=uniq(opts.map(lc));
  const o=all.filter(x=>!/\s/.test(x));
  if(o.length<2||all.length-o.length>1)return null;
  const cands=uniq(o.concat(o.map(x=>REV[x]).filter(Boolean)).concat([].concat(...o.map(stemsOf))));
  for(const b of cands){
    const f=formsOf(b);
    const ok=o.every(x=>x===b||f.base.includes(x)||['3s','ing','past','pp','bad'].some(k=>f[k].includes(x)));
    if(ok)return {base:b,f};
  }
  return null;
}
function vcat(w,fam){
  const c=[];
  for(const k of ['base','3s','ing','past','pp','bad'])if(fam.f[k].includes(w))c.push(k);
  return c;
}

/* ---------------- contexto da frase ---------------- */
const ADV=new Set(['always','usually','often','sometimes','never','already','just','still','also','really','not','now','only','rarely','normally','generally','probably','actually']);
const SUBJP=new Set(['i','you','we','they','he','she','it']);
const SG_S=new Set(['boss','business','news','class','address','process','bus','gas','glass','success','lunch','series','physics','mathematics']);
const PLN=new Set(['people','children','men','women','police','staff']);
function ctxOf(q){
  q=String(q||'');
  const hs=q.match(/\(([^()]*)\)/g)||[];
  const hint=hs.length?hs[hs.length-1].slice(1,-1):'';
  const body=q.replace(/\s*\([^()]*\)/g,'').trim();
  const t=tokz(body);
  const bi=t.indexOf('@@');
  const c={body,hint,t,bi,all:t.filter(x=>!PUN.test(x)&&x!=='@@'),hasQ:/\?/.test(body),before:[],pre:[],post:[]};
  if(bi<0)return c;
  let s=bi;while(s>0&&!/^[.!?;]$/.test(t[s-1]))s--;
  let e=bi;while(e<t.length-1&&!/^[.!?;]$/.test(t[e+1]))e++;
  const sent=t.slice(s,e+1),bj=bi-s;
  let ps=bj;while(ps>0&&sent[ps-1]!==',')ps--;
  c.pre=sent.slice(ps,bj).filter(x=>!PUN.test(x));
  c.post=sent.slice(bj+1).filter(x=>!PUN.test(x));
  c.postRaw=sent.slice(bj+1);
  c.before=t.slice(0,bi).filter(x=>!PUN.test(x));
  c.sentToks=sent.filter(x=>!PUN.test(x)&&x!=='@@');
  c.orig={};(body.match(/[A-Za-z']+/g)||[]).forEach(w=>{if(!c.orig[lc(w)])c.orig[lc(w)]=w});
  return c;
}
const isPlural=w=>PLN.has(w)||(/s$/.test(w)&&!/(ss|us|is)$/.test(w)&&!SG_S.has(w));
function subjOf(c){
  let pre=c.pre.slice();
  while(pre.length&&ADV.has(pre[pre.length-1]))pre.pop();
  if(pre.length&&pre.every(x=>/^(what|when|where|who|why|how|which|whose|much|many|long|often|old|far|time|kind|type|and|but|so)$/.test(x)))pre=[];
  for(let i=pre.length-1;i>=0;i--)if(SUBJP.has(pre[i])){const w=pre[i];return {w:w==='i'?'I':w,cls:w==='i'?'I':w}}
  if(pre.length){
    if(pre.includes('and'))return {w:pre.join(' '),cls:'pl'};
    const last=pre[pre.length-1];
    if(/^(the|a|an|my|your|his|her|our|their|this|that|these|those|and|but|so|because|when|if|where|what|who|how|why|then)$/.test(last))return null;
    return {w:(c.orig&&/^[A-Z]/.test(c.orig[last]||'')&&c.before[0]!==last?c.orig[last]:last),cls:isPlural(last)?'pl':'sg'};
  }
  const p=c.post;
  if(p.length){
    if(SUBJP.has(p[0]))return {w:p[0]==='i'?'I':p[0],cls:p[0]==='i'?'I':p[0]};
    let k=0;while(k<p.length&&/^(the|a|an|my|your|his|her|our|their|this|that|these|those)$/.test(p[k]))k++;
    if(k<p.length&&(k>0||c.hasQ)&&!ADV.has(p[k])&&/^[a-z]+$/.test(p[k])){return {w:p[k],cls:isPlural(p[k])?'pl':'sg'}}
  }
  return null;
}
const PL={I:'I',he:'s',she:'s',it:'s',sg:'s',you:'p',we:'p',they:'p',pl:'p'};
function sDesc(s){
  if(!s)return '';
  if(s.cls==='I')return 'o sujeito é “I”';
  if(['he','she','it'].includes(s.cls))return 'o sujeito é “'+s.w+'” (3ª pessoa do singular)';
  if(s.cls==='sg')return 'o sujeito “'+s.w+'” está no singular (vale como he/she/it)';
  if(s.cls==='pl')return 'o sujeito “'+s.w+'” está no plural (vale como they)';
  return 'o sujeito é “'+s.w+'”';
}
function markersOf(c){
  const a=c.all,out=[];
  for(let i=0;i<a.length;i++){
    const w=a[i],n=a[i+1]||'';
    if(w==='yesterday')out.push({w,t:'past'});
    else if(w==='ago')out.push({w:(a[i-1]?a[i-1]+' ':'')+'ago',t:'past'});
    else if(w==='last'&&/^(week|month|year|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend|summer|winter|time)$/.test(n))out.push({w:'last '+n,t:'past'});
    else if(w==='tomorrow'||w==='soon')out.push({w,t:'fut'});
    else if(w==='next'&&/^(week|month|year|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend)$/.test(n))out.push({w:'next '+n,t:'fut'});
    else if(w==='every'&&n)out.push({w:'every '+n,t:'hab'});
    else if(/^(always|usually|often|sometimes|daily|weekly|normally|generally)$/.test(w))out.push({w,t:'hab'});
    else if(w==='now'||w==='currently')out.push({w,t:'now'});
    else if(w==='at'&&n==='the'&&a[i+2]==='moment')out.push({w:'at the moment',t:'now'});
    else if(/^(already|yet|ever|recently|lately|since)$/.test(w))out.push({w,t:'perf'});
  }
  return out;
}
const MKTXT={past:'indica passado',hab:'indica uma rotina no presente',now:'indica algo acontecendo agora',fut:'indica futuro',perf:'aparece com o present perfect (have/has + particípio)'};
const startsVowel=w=>{
  if(!w)return null;
  if(/^(hour|honest|honor|heir)/.test(w))return true;
  if(/^(uni|use|usu|eu|one|once|euro|user)/.test(w))return false;
  return /^[aeiou]/.test(w);
};

/* ---------------- auxiliares: propriedades ---------------- */
const AUXP={
 am:{p:'I',t:'pres',k:'be'},is:{p:'s',t:'pres',k:'be'},are:{p:'p',t:'pres',k:'be'},was:{p:'Is',t:'past',k:'be'},were:{p:'p',t:'past',k:'be'},
 "isn't":{p:'s',t:'pres',k:'be'},"aren't":{p:'p',t:'pres',k:'be'},"wasn't":{p:'Is',t:'past',k:'be'},"weren't":{p:'p',t:'past',k:'be'},
 do:{p:'Ip',t:'pres',k:'do'},does:{p:'s',t:'pres',k:'do'},did:{p:'*',t:'past',k:'do'},
 "don't":{p:'Ip',t:'pres',k:'do'},"doesn't":{p:'s',t:'pres',k:'do'},"didn't":{p:'*',t:'past',k:'do'},
 have:{p:'Ip',t:'pres',k:'have'},has:{p:'s',t:'pres',k:'have'},had:{p:'*',t:'past',k:'have'},
 "haven't":{p:'Ip',t:'pres',k:'have'},"hasn't":{p:'s',t:'pres',k:'have'},"hadn't":{p:'*',t:'past',k:'have'},
 can:{p:'*',t:'any',k:'modal'},"can't":{p:'*',t:'any',k:'modal'},cannot:{p:'*',t:'any',k:'modal'},could:{p:'*',t:'any',k:'modal'},"couldn't":{p:'*',t:'any',k:'modal'},
 will:{p:'*',t:'fut',k:'modal'},"won't":{p:'*',t:'fut',k:'modal'},would:{p:'*',t:'any',k:'modal'},should:{p:'*',t:'any',k:'modal'},must:{p:'*',t:'any',k:'modal'},may:{p:'*',t:'any',k:'modal'},might:{p:'*',t:'any',k:'modal'}
};
const PIRR=new Set(Object.values(IRR).map(x=>x[1]));
function nextKind(c){
  const n=c.post[0]||'';
  if(!n)return '';
  if(/ing$/.test(n)&&n.length>4&&!/^(thing|morning|evening|building|meeting|during|something|nothing|anything|everything|king|ring|bring|spring|ceiling|training|wedding)$/.test(n))return 'ing';
  if(/ed$/.test(n)||PIRR.has(n))return 'pp';
  return 'other';
}
function tenseFits(P,mk,word){
  if(!mk.length)return null;
  const m=mk[0];
  if(m.t==='past'){if(P.t==='past')return true;if(P.t==='pres')return false;return null}
  if(m.t==='hab'||m.t==='now'){if(P.t==='pres')return true;if(P.t==='past')return false;if(P.t==='fut')return false;return null}
  if(m.t==='fut'){if(P.t==='fut')return true;if(P.t==='past')return false;return null}
  if(m.t==='perf'){if(P.k==='have'&&P.t==='pres')return true;if(P.k==='do'&&P.t==='pres')return false;if(P.k==='do'&&P.t==='past')return false;return null}
  return null;
}

/* ---------------- verificadores por família ---------------- */
// cada fit(o,c,cr) devolve {fits:true|false|null, why:[frases]}
const FIT={};
const UNIT=/^(second|seconds|minute|minutes|hour|hours|day|days|week|weeks|month|months|year|years)$/;
const PCAT={agoc:['ago','um período que já passou (há quanto tempo)'],dur:['for','uma duração (quanto tempo dura)'],startpt:['since','um ponto de início no tempo'],day:['on','um dia da semana'],date:['on','uma data'],clock:['at','uma hora exata'],point:['at','um momento ou ponto exato'],night:['at','a noite'],month:['in','um mês'],year:['in','um ano'],season:['in','uma estação do ano'],daypart:['in','uma parte do dia'],pplace:['at','um ponto de um lugar'],lplace:['in','um lugar grande ou fechado'],surf:['on','uma superfície ou andar']};
function prepCat(c,cr){
  const a=c.all,p=c.post;
  const cands=[];
  const days=/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|mondays|tuesdays|wednesdays|thursdays|fridays|saturdays|sundays)$/;
  const months=/^(january|february|march|april|may|june|july|august|september|october|november|december)$/;
  const nums=/^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/;
  const n0=p[0]||'',n1=p[1]||'';
  if(days.test(n0))cands.push(['day',n0]);
  if(months.test(n0)&&/^\d/.test(n1))cands.push(['date',n0+' '+n1]);
  else if(months.test(n0))cands.push(['month',n0]);
  if(/^\d{1,2}(st|nd|rd|th)$/.test(n0))cands.push(['date',n0]);
  if(/^\d{4}$/.test(n0))cands.push(['year',n0]);
  if(/^(spring|summer|autumn|fall|winter)$/.test(n0)||(n0==='the'&&/^(summer|winter|spring|autumn)$/.test(n1)))cands.push(['season',n0==='the'?n1:n0]);
  if(n0==='the'&&/^(morning|afternoon|evening)$/.test(n1))cands.push(['daypart',n0+' '+n1]);
  if(/^\d{1,2}:\d{2}$/.test(n0)||/^\d{1,2}$/.test(n0)||nums.test(n0)||/^(noon|midnight)$/.test(n0)||/^o'clock$/.test(n1)||/^(am|pm)$/.test(n1))cands.push(['clock',n0+(/^o'clock$|^(am|pm)$/.test(n1)?' '+n1:'')]);
  if(n0==='night')cands.push(['night','night']);
  if(n0==='the'&&/^(end|beginning|moment)$/.test(n1))cands.push(['point','the '+n1]);
  if(n0==='the'&&n1==='same')cands.push(['point','the same time']);
  if(n0==='the'&&/^(airport|station|door|reception|entrance|gate|counter|desk|hotel|bank|office|warehouse)$/.test(n1)&&cr==='at')cands.push(['pplace','the '+n1]);
  if(n0==='the'&&/^(city|country|room|building|car|box|truck|mine|warehouse|office|hotel)$/.test(n1)&&cr==='in')cands.push(['lplace','the '+n1]);
  if(/^(home|work|school)$/.test(n0)&&cr==='at')cands.push(['pplace',n0]);
  if(n0==='the'&&/^(table|floor|street|bus|train|plane|list|page|screen|desk)$/.test(n1)&&cr==='on')cands.push(['surf','the '+n1]);
  if(/^(first|second|third|fourth|fifth|ground)$/.test(n1)&&p[2]==='floor')cands.push(['surf','the '+n1+' floor']);
  if(/^(first|second|third|fourth|fifth)$/.test(n0)&&n1==='floor')cands.push(['surf',n0+' floor']);
  if(n0==='the'&&/^(first|second|third|fourth|fifth|ground)$/.test(n1)&&p[2]==='floor')cands.push(['surf','the '+n1+' floor']);
  if(/^(a|an|one|two|three|four|five|six|seven|eight|nine|ten|\d+|several|many|few)$/.test(n0)&&UNIT.test(n1))cands.push(['dur',n0+' '+n1]);
  if(/^(many|several)$/.test(n0)&&UNIT.test(n1))cands.push(['dur',n0+' '+n1]);
  if(/^(last|yesterday)$/.test(n0))cands.push(['startpt',n0+(n1&&n0==='last'?' '+n1:'')]);
  if(/^\d{4}$/.test(n0))cands.push(['startpt',n0]);
  if(months.test(n0)||days.test(n0))cands.push(['startpt',n0]);
  if(cr==='ago'||c.pre.length&&UNIT.test(c.pre[c.pre.length-1])&&cr==='ago')cands.push(['agoc',(c.pre.slice(-2).join(' '))]);
  for(const [k,w] of cands)if((PCAT[k]||[])[0]===cr)return {k,w};
  return null;
}
FIT.prep=(o,c,cr)=>{
  const pc=prepCat(c,cr);
  if(!pc)return {fits:null,why:[]};
  const d=PCAT[pc.k];
  const t=(pc.k==='agoc'?'antes da lacuna vem “'+pc.w+'”, ':'o complemento “'+cap(pc.w)+'” é ')+d[1];
  return o===d[0]?{fits:true,why:[t+', e com isso usamos “'+o+'”']}:{fits:false,why:[t+', que pede “'+d[0]+'”']};
};
FIT.aux=(o,c,cr)=>{
  const P=AUXP[o],C=AUXP[cr];
  if(!P||!C)return {fits:null,why:[]};
  const s=c.subj,mk=c.mk,nk=nextKind(c),sl=s?PL[s.cls]:null;
  const bad=[],good=[];
  // pessoa
  if(s&&C.p!=='*'&&C.p.includes(sl)){
    if(P.p!=='*'&&!P.p.includes(sl))bad.push(sDesc(s)+' e “'+o+'” não combina com ele');
    else if(P.p!=='*'&&P.p.includes(sl)&&(C.p!=='*'))good.push(sDesc(s)+', então usamos “'+o+'”');
  }
  // tempo
  if(mk.length){
    const m=mk[0],cf=tenseFits(C,mk),of=tenseFits(P,mk);
    if(cf===true){
      if(of===false)bad.push('“'+m.w+'” '+MKTXT[m.t]+', mas “'+o+'” '+({past:'está no presente',pres:'está no passado',fut:'não é futuro'}[P.t]||'não combina'));
      else if(of===true)good.push('“'+m.w+'” '+MKTXT[m.t]);
    }
  }
  // resposta curta: repete o auxiliar da pergunta
  const qa=c.t[0];
  if(AUXP[qa]&&c.t.includes('?')&&!c.post.length&&c.bi>2){
    const base=x=>x.replace(/n't$/,'').replace(/^cannot$/,'can');
    if(base(cr)===base(qa)){
      if(o===cr)good.push('a pergunta usa “'+qa+'”, e na resposta curta repetimos esse mesmo auxiliar');
      else if(base(o)!==base(qa))bad.push('a pergunta usa “'+qa+'”, e na resposta curta repetimos o auxiliar da pergunta, não “'+o+'”');
    }
  }
  // o que vem depois
  if(nk==='ing'&&C.k==='be'){
    if(P.k!=='be')bad.push('depois da lacuna vem “'+c.post[0]+'” (-ing), e o -ing pede am/is/are/was/were');
    else good.push('depois da lacuna vem “'+c.post[0]+'” (-ing), que pede am/is/are/was/were');
  }
  if(nk==='pp'&&C.k==='have'&&c.post[0]){
    if(P.k!=='have')bad.push('depois da lacuna vem “'+c.post[0]+'” (particípio), que pede have/has/had');
    else good.push('depois da lacuna vem “'+c.post[0]+'” (particípio), que pede have/has/had');
  }
  if(nk==='other'&&(C.k==='do'||C.k==='modal')&&c.post[0]&&!SUBJP.has(c.post[0])&&/^[a-z]+$/.test(c.post[0])&&c.hasQ===false){
    if(P.k==='be'&&C.k==='do'&&c.pre.length)bad.push('depois da lacuna vem um verbo na forma base, e am/is/are não se juntam a ele aqui');
  }
  if(o===cr)return good.length?{fits:true,why:good}:{fits:null,why:[]};
  if(bad.length)return {fits:false,why:bad};
  return {fits:null,why:[]};
};
FIT.v=(o,c,cr,fam)=>{
  const oc=vcat(o,fam),cc=vcat(cr,fam);
  const pre=c.pre,last=pre[pre.length-1]||'',last2=pre[pre.length-2]||'';
  const s=c.subj,sl=s?PL[s.cls]:null,mk=c.mk;
  const AUXB=['do','does','did',"don't","doesn't","didn't",'can',"can't",'cannot','could','will',"won't",'would','should','must','may','might','to'];
  const BEF=['am','is','are','was','were',"isn't","aren't","wasn't","weren't",'be'];
  const HAVEF=['have','has','had',"haven't","hasn't","hadn't"];
  const auxB=AUXB.includes(last)?last:(ADV.has(last)&&AUXB.includes(last2)?last2:(AUXB.includes(pre[0])&&pre[0]!=='to'?pre[0]:null));
  const beF=BEF.includes(last)?last:(ADV.has(last)&&BEF.includes(last2)?last2:null);
  const haveF=HAVEF.includes(last)?last:(ADV.has(last)&&HAVEF.includes(last2)?last2:null);
  const m=mk[0];
  const has=k=>cc.includes(k);
  const reasonFor=k=>{ // por que a categoria k é a certa aqui (só afirma o que o contexto confirma)
    if(k==='3s'&&!auxB&&!beF&&!haveF&&sl==='s'&&!(m&&m.t==='past'))return sDesc(s)+', no presente simples o verbo leva -s';
    if(k==='base'&&auxB)return 'depois de “'+auxB+'” o verbo fica na forma base (sem -s, sem -ed e sem -ing)';
    if(k==='base'&&!auxB&&!beF&&!haveF&&(sl==='I'||sl==='p')&&!(m&&m.t==='past'))return 'com “'+s.w+'” no presente simples o verbo fica na forma base, sem -s';
    if(k==='ing'&&beF)return 'depois de “'+beF+'” o verbo leva -ing, para mostrar uma ação em andamento';
    if((k==='pp')&&haveF)return 'depois de “'+haveF+'” usamos o particípio passado';
    if((k==='past')&&m&&m.t==='past'&&!auxB&&!beF&&!haveF)return '“'+m.w+'” indica passado, então usamos o passado simples';
    return '';
  };
  const mismatch=k=>{ // por que a categoria k NÃO serve aqui
    if(k==='base'){
      if(has('3s')&&reasonFor('3s'))return sDesc(s)+', e no presente simples o verbo pede -s';
      if(has('ing')&&beF)return 'depois de “'+beF+'” o verbo precisa de -ing';
      if((has('past')||has('pp'))&&m&&m.t==='past'&&!auxB)return '“'+m.w+'” indica passado';
      if((has('pp'))&&haveF)return 'depois de “'+haveF+'” precisamos do particípio passado';
    }
    if(k==='3s'){
      if(auxB)return 'depois de “'+auxB+'” o verbo não leva -s';
      if(has('base')&&(sl==='I'||sl==='p')&&!beF&&!haveF)return 'com “'+s.w+'” o verbo não leva -s';
      if(has('ing')&&beF)return 'depois de “'+beF+'” o verbo precisa de -ing';
    }
    if(k==='ing'){
      if(!beF&&(has('base')||has('3s')||has('past')||has('pp')))return 'não há am/is/are/was/were antes da lacuna, e sem eles o -ing não funciona como verbo principal';
    }
    if(k==='past'||k==='pp'){
      if(m&&(m.t==='hab'||m.t==='now'))return '“'+m.w+'” '+MKTXT[m.t]+', não passado';
      if(auxB)return 'depois de “'+auxB+'” o verbo fica na forma base';
      if(k==='pp'&&!haveF&&!beF&&(has('past')||has('base')||has('3s')))return 'não há have/has/had antes da lacuna, então o particípio sozinho não encaixa';
    }
    if(k==='base'||k==='3s'){
      if((has('past'))&&m&&m.t==='past')return '“'+m.w+'” indica passado';
    }
    return '';
  };
  const isCorrect=o===cr;
  if(isCorrect){
    const w=cc.map(reasonFor).find(Boolean);
    return w?{fits:true,why:[w]}:{fits:null,why:[]};
  }
  if(oc.includes('bad'))return {fits:false,why:['essa forma não existe em inglês; a certa é “'+cr+'”']};
  for(const k of oc){const w=mismatch(k);if(w)return {fits:false,why:[w]}}
  return {fits:null,why:[]};
};
function vDef(o,fam){
  const cs=vcat(o,fam),b=fam.base;
  if(cs.length===1&&cs[0]==='bad')return '“'+o+'” está escrito errado: '+fam.f.badMsg[o];
  if(cs.length===1){
    if(cs[0]==='base')return '“'+o+'” é a forma base do verbo (sem -s, -ed ou -ing): vem com I, you, we, they no presente e depois de do/does/did, de modais (can, will) e de to.';
    if(cs[0]==='3s')return '“'+o+'” é a forma com -s, usada só com he, she, it e sujeito singular no presente simples.';
    if(cs[0]==='ing')return '“'+o+'” é a forma -ing: mostra uma ação em andamento e precisa de am/is/are/was/were antes dela.';
    if(cs[0]==='past')return '“'+o+'” é o passado simples de “'+b+'”: uma ação já terminada.';
    if(cs[0]==='pp')return '“'+o+'” é o particípio passado de “'+b+'”: vem depois de have/has/had (present perfect) ou na voz passiva.';
  }
  if(cs.includes('past')&&cs.includes('pp'))return '“'+o+'” é o passado simples (ação já terminada) e também o particípio passado de “'+b+'”.';
  if(cs.length)return '“'+o+'” é uma forma do verbo “'+b+'”.';
  return '';
}
// determinantes (a/an/some/any/this/…)
const NOUNSUF=/(tion|sion|ment|ness|ity|ance|ence|age|ship|ure|ism|ist|er|or)$/;
FIT.pos=(o,c,cr)=>{
  const last=c.pre[c.pre.length-1]||'';
  if(!/^(a|an|the|my|your|his|her|our|their|this|that|some|any|no)$/.test(last))return {fits:null,why:[]};
  const lo=lc(o),lcr=lc(cr);
  if(!NOUNSUF.test(lcr)||/\s/.test(lo))return {fits:null,why:[]};
  const t='depois de “'+last+'” a frase pede um substantivo';
  if(o===cr)return {fits:true,why:[t+', e “'+cr+'” é um substantivo']};
  const verbish=/(ed|ing)$/.test(lo)||(lcr.startsWith(lo.slice(0,Math.max(4,lo.length-2)))&&lo.length<lcr.length);
  if(verbish&&!NOUNSUF.test(lo))return {fits:false,why:[t+', e “'+o+'” é uma forma de verbo'+(lo===lcr.replace(/(ation|ion|ment)$/,'')||lo+'ion'===lcr?'':'')]};
  return {fits:null,why:[]};
};
FIT.det=(o,c,cr)=>{
  const n=c.post[0]||'';
  const neg=c.all.some(w=>/^(not|no|never)$/.test(w)||/n't$/.test(w)),q=c.hasQ;
  const bad=[],good=[];
  if((o==='a'||o==='an')&&n&&!SUBJP.has(n)){
    const v=startsVowel(n);
    if(o==='an'&&v===false)bad.push('“'+n+'” começa com som de consoante');
    if(o==='a'&&v===true)bad.push('“'+n+'” começa com som de vogal');
    if(o==='an'&&v===true)good.push('“'+n+'” começa com som de vogal');
    if(o==='a'&&v===false)good.push('“'+n+'” começa com som de consoante');
  }
  if(o==='some'||o==='any'){
    if(cr==='any'&&(neg||q)&&o==='some')bad.push(neg?'a frase é negativa, e em negativas usamos any':'a frase é uma pergunta, e em perguntas usamos any');
    if(cr==='some'&&!neg&&!q&&o==='any')bad.push('a frase é afirmativa, e em afirmativas usamos some');
    if(o===cr&&o==='any'&&(neg||q))good.push(neg?'a frase é negativa':'a frase é uma pergunta');
    if(o===cr&&o==='some'&&!neg&&!q)good.push('a frase é afirmativa');
  }
  if(/^(this|that|these|those)$/.test(o)&&n&&/^[a-z]+$/.test(n)){
    const pl=isPlural(n)||PLN.has(n);
    const sgD=o==='this'||o==='that';
    if(sgD&&pl&&(cr==='these'||cr==='those'))bad.push('“'+n+'” está no plural');
    if(!sgD&&!pl&&(cr==='this'||cr==='that'))bad.push('“'+n+'” está no singular');
    if(o===cr&&sgD&&!pl)good.push('“'+n+'” está no singular');
    if(o===cr&&!sgD&&pl)good.push('“'+n+'” está no plural');
  }
  if(o===cr)return good.length?{fits:true,why:good}:{fits:null,why:[]};
  return bad.length?{fits:false,why:bad}:{fits:null,why:[]};
};
// possessivos / pronomes
const POSSOF={i:'my',you:'your',he:'his',she:'her',it:'its',we:'our',they:'their'};
FIT.poss=(o,c,cr)=>{
  const bef=c.before.filter(w=>SUBJP.has(w));
  const ant=bef.length?bef[bef.length-1]:null;
  if(!ant||POSSOF[ant]!==cr)return {fits:null,why:[]};
  const t='na frase anterior o sujeito é “'+(ant==='i'?'I':ant)+'”, e o possessivo dele é “'+cr+'”';
  return o===cr?{fits:true,why:[t]}:{fits:false,why:[t]};
};
FIT.wh=(o,c,cr)=>{
  const H={quando:'when',onde:'where',quem:'who','por que':'why','porque':'why','por quê':'why',como:'how','o que':'what',qual:'which',quais:'which',quanto:'how much',quantos:'how many','quanto tempo':'how long'};
  const h=lc(c.hint).trim();
  if(!h||!H[h]||lc(cr).replace(/\s+/g,' ')!==H[h])return {fits:null,why:[]};
  const t='a dica entre parênteses é “'+c.hint+'”, que em inglês é “'+H[h]+'”';
  return lc(o)===lc(cr)?{fits:true,why:[t]}:{fits:false,why:[t]};
};
FIT.comp=(o,c,cr)=>{
  const cat=w=>{w=lc(w);if(/^the (most |least )?\w+(est)?$/.test(w)&&(/est$/.test(w)||/^the (most|least) /.test(w)))return 'sup';if(/^(more|less) \w+$/.test(w)||/\w+er$/.test(w))return 'comp';return 'base'};
  const cb=FIT.compBad(o,c,cr);if(cb)return cb;
  const ct=cat(cr),ot=cat(o);
  const hasThan=c.all.includes('than'),asas=c.all.includes('as');
  if(ct==='comp'&&hasThan){
    if(ot==='comp'&&o===cr)return {fits:true,why:['a frase compara duas coisas com “than”']};
    if(ot!=='comp')return {fits:false,why:['a frase compara duas coisas com “than”, e isso pede o comparativo']};
  }
  if(ct==='comp'&&!hasThan&&ot==='sup')return {fits:false,why:['o superlativo compara com um grupo todo, e aqui são só duas coisas']};
  if(ct==='sup'&&ot!=='sup'){const grp=c.all.some(w=>/^(in|of)$/.test(w));if(grp)return {fits:false,why:['a frase compara com um grupo todo (“in/of …”), e isso pede o superlativo']}}
  if(ct==='sup'&&o===cr){const grp=c.all.some(w=>/^(in|of)$/.test(w));if(grp)return {fits:true,why:['a frase compara com um grupo todo (“in/of …”)']}}
  if(ct==='base'&&asas&&ot!=='base')return {fits:false,why:['em “as … as” usamos o adjetivo simples']};
  return {fits:null,why:[]};
};
const IRRADJ={good:['better','best'],bad:['worse','worst'],far:['farther','farthest'],little:['less','least']};
const SHORTADJ=/^(fast|slow|tall|short|long|cheap|old|new|big|small|high|low|hot|cold|late|early|near|strong|weak|young|safe|large|quick|hard|easy|busy|heavy|light|clean|nice|wide|thick|thin|rich|poor|great|fresh|cool)$/;
function compBad(o){
  const l=lc(o);
  let m=l.match(/^(?:the )?(?:more|most|less|least) (\w+)$/);
  if(m){
    const a=m[1];
    if(IRRADJ[a])return '“'+o+'” está errado: “'+a+'” é irregular. O comparativo é “'+IRRADJ[a][0]+'” e o superlativo é “'+IRRADJ[a][1]+'”.';
    if(SHORTADJ.test(a))return '“'+o+'” está errado: adjetivos curtos como “'+a+'” fazem a comparação com -er / -est (“'+a+'er”, “the '+a+'est”), não com more / most.';
  }
  m=l.match(/^(?:the )?(\w+?)(?:er|est)$/);
  if(m&&IRRADJ[m[1]])return '“'+o+'” está errado: “'+m[1]+'” é irregular. O comparativo é “'+IRRADJ[m[1]][0]+'” e o superlativo é “'+IRRADJ[m[1]][1]+'”.';
  return '';
}
function compDef(o){
  const bad=compBad(o);if(bad)return bad;
  for(const a in IRRADJ){
    if(lc(o)===IRRADJ[a][0])return '“'+o+'” é o comparativo irregular de “'+a+'”: compara duas coisas e vem com “than”.';
    if(lc(o)===IRRADJ[a][1]||lc(o)==='the '+IRRADJ[a][1])return '“'+o+'” é o superlativo irregular de “'+a+'”: o melhor/pior de um grupo, e vem com “the”.';
  }
  const w=lc(o);
  if(/^the (most|least) |^the \w+est$/.test(w))return '“'+o+'” é o superlativo: compara uma coisa com um grupo inteiro (o mais …).';
  if(/^(more|less) \w+$/.test(w))return '“'+o+'” é o comparativo com more/less, usado com adjetivos longos (more expensive).';
  if(/^\w+er$/.test(w))return '“'+o+'” é o comparativo com -er: compara duas coisas e vem com “than”.';
  return '“'+o+'” é o adjetivo na forma simples, sem comparação.';
}
FIT.compBad=(o,c,cr)=>compBad(o)?{fits:false,why:['essa forma não existe em inglês; a certa é “'+cr+'”']}:null;

/* ---------------- glossário (inglês → português) tirado das aulas ---------------- */
let GLM=null;
function GL(){
  if(GLM)return GLM;
  GLM={};
  try{
    Object.values(LESSONS).forEach(L=>{
      (L.vocab||[]).forEach(v=>{if(v&&v[0]&&v[1])GLM[lc(v[0])]={pt:v[1],pr:v[2]||'',ex:v[3]||''}});
      L.blocks.forEach(bk=>(bk.ex||[]).forEach(e=>{
        if(e.t==='match')(e.pairs||[]).forEach(p=>{if(p[0]&&p[1]&&!GLM[lc(p[0])])GLM[lc(p[0])]={pt:p[1],pr:'',ex:''}});
        if(e.t==='vocr'&&e.a&&e.a[0]&&!GLM[lc(e.a[0])])GLM[lc(e.a[0])]={pt:e.q,pr:'',ex:''};
        if(e.t==='voc'&&e.a&&e.a[0]&&e.q&&!GLM[lc(e.q)])GLM[lc(e.q)]={pt:e.a[0],pr:'',ex:''};
        if(e.t==='fill'&&e.blk==='vocab'&&e.q&&e.q.includes('___')&&e.a&&e.a[0]){
          const h=(e.q.match(/\(([^()]+)\)\s*$/)||[])[1];
          if(h&&!/\//.test(h)&&!GLM[lc(e.a[0])])GLM[lc(e.a[0])]={pt:h,pr:'',ex:''};
        }
      }));
    });
  }catch(e){}
  return GLM;
}
function stemDef(o){
  if(!/^[a-z]+$/.test(o)||o.length<4)return '';
  const cands=[[o.slice(0,-1),/s$/],[o.slice(0,-2),/es$/],[o.slice(0,-3)+'y',/ies$/],[o.slice(0,-3),/ing$/],[o.slice(0,-3)+'e',/ing$/],[o.slice(0,-2),/ed$/],[o.slice(0,-1),/d$/]];
  for(const [st,re] of cands){
    if(!re.test(o)||st.length<2)continue;
    if(!(GL()[st]||IRR[st]))continue;
    const f=formsOf(st);
    if(f['3s'].includes(o))return '“'+o+'” é o verbo “'+st+'” com -s: forma de he/she/it no presente simples.';
    if(f.ing.includes(o))return '“'+o+'” é o verbo “'+st+'” na forma -ing.';
    if(f.past.includes(o))return '“'+o+'” é o passado simples de “'+st+'”.';
  }
  if(REV[o])return '“'+o+'” é uma forma irregular de “'+REV[o]+'”.';
  return '';
}
const glossOf=w=>{const g=GL()[lc(w)];return g?g.pt:''};

/* ---------------- montagem por família ---------------- */
const SETS={
 prep:new Set(['ago','last','in','at','on','for','to','by','from','with','of','about','during','until','since','before','after','between','under','over','through','across','near']),
 aux:new Set(Object.keys(AUXP)),
 det:new Set(['a','an','the','some','any','much','many','few','little','this','that','these','those']),
 poss:new Set(['my','your','his','her','its','our','their']),
 pron:new Set(['i','you','he','she','it','we','they','me','him','her','them','us','yours','mine','hers','theirs','ours']),
 wh:new Set(['what','when','where','who','why','how','which','whose']),
 conn:new Set(['because','so','but','and','or','although','though','however','despite','therefore','while','if','unless','then','also','too','yet','already','just','still','ever','never','always','usually','often','sometimes'])
};
const PHRK=[
 [/^(am|is|are) \w+ing$/,'prescont','é o presente contínuo (am/is/are + -ing): ação acontecendo agora ou num período atual'],
 [/^(was|were) \w+ing$/,'pastcont','é o passado contínuo (was/were + -ing): ação em andamento num momento do passado'],
 [/^(am|is|are) going to \w+$/,'goingto','é o futuro com going to: plano ou intenção já decidida'],
 [/^(have|has) to \w+$/,'haveto','é “have to + verbo”: obrigação (tem que)'],
 [/^(have|has) \w+$/,'perfect','é o present perfect (have/has + particípio): ação do passado ligada ao presente'],
 [/^had \w+$/,'pastperf','é o past perfect (had + particípio): ação anterior a outra no passado'],
 [/^(will|won't) \w+$/,'will','é o futuro com will: decisão na hora, promessa ou previsão'],
 [/^would \w+$/,'would','é would + verbo: situação hipotética ou pedido educado'],
 [/^(do|does|did|don't|doesn't|didn't) \w+$/,'auxbase','é auxiliar + verbo na forma base'],
 [/^(can|could|should|must|may|might|can't|couldn't|shouldn't|mustn't) \w+$/,'modal','é um modal + verbo na forma base'],
 [/^to \w+$/,'inf','é o infinitivo (to + verbo)']
];
function phrKind(o){for(const [re,k,d] of PHRK)if(re.test(o))return {k,d};return null}
function isVerbBase(w){return !!IRR[w]||/(ar|er|ir|or|ôr)$/.test((GL()[w]||{}).pt||'')}
function phrDef(o){
  const l=lc(o),p=phrKind(l);
  if(p)return '“'+o+'” '+p.d+'.';
  let bb=l.match(/^(am|is|are|was|were) (\w+)$/);
  if(bb&&!/ing$/.test(bb[2])&&!/ed$/.test(bb[2])&&!PIRR.has(bb[2])&&isVerbBase(bb[2]))return '“'+o+'” está errado: depois de '+bb[1]+' o verbo precisa de -ing (ação em andamento) ou do particípio (voz passiva), não da forma base.';
  bb=l.match(/^(i|you|he|she|it|we|they)'(m|s|re|ve|ll|d)$/);
  if(bb)return '“'+o+'” é a forma curta (contração) de “'+({m:'I am',s:bb[1]+' is',re:bb[1]+' are',ve:bb[1]+' have',ll:bb[1]+' will',d:bb[1]+' would'}[bb[2]])+'”; em respostas curtas afirmativas usamos a forma completa.';
  if(/^\w+ing$/.test(l)&&l.length>4)return '“'+o+'” é a forma -ing sozinha: precisa de am/is/are/was/were antes para virar verbo principal.';
  if(/^\w+ed$/.test(l)||PIRR.has(l))return '“'+o+'” é o passado simples (ou particípio): ação já terminada.';
  if(/^\w+$/.test(l)&&REV[l])return '“'+o+'” é uma forma de “'+REV[l]+'”.';
  if(/^\w+$/.test(l))return '“'+o+'” é a forma base (infinitivo sem to) ou a forma do presente simples.';
  return '';
}
FIT.phr=(o,c,cr)=>{
  const P=phrKind(lc(o)),C=phrKind(lc(cr)),m=c.mk[0];
  if(!m)return {fits:null,why:[]};
  const pastish=k=>['pastcont','pastperf'].includes(k)||k==='pastS';
  const kindOf=x=>{if(/^(did|didn't) \w+$/.test(lc(x)))return 'pastS';const p=phrKind(lc(x));if(p)return p.k;if(/^\w+ed$/.test(lc(x))||PIRR.has(lc(x)))return 'pastS';return 'other'};
  const ok=kindOf(o),cc=kindOf(cr);
  const T={past:['pastS','pastcont','pastperf'],now:['prescont'],fut:['will','goingto','prescont'],hab:['other','auxbase','modal']};
  if(m.t==='perf'){
    if(o===cr&&cc==='perfect')return {fits:true,why:['“'+m.w+'” combina com o present perfect (have/has + particípio)']};
    return {fits:null,why:[]};
  }
  const fits=x=>(T[m.t]||[]).includes(x);
  if(o===cr)return fits(cc)?{fits:true,why:['“'+m.w+'” '+MKTXT[m.t]+', e esse tempo verbal combina com isso']}:{fits:null,why:[]};
  if(fits(cc)&&!fits(ok)&&ok!=='other')return {fits:false,why:['“'+m.w+'” '+MKTXT[m.t]+', e “'+o+'” não combina com isso']};
  return {fits:null,why:[]};
};
const MODS='can|could|should|must|may|might|will|would';
const MODBAD=new RegExp("^(don't|doesn't|didn't|not|isn't|aren't) ("+MODS+")$");
FIT.modbad=(o)=>{
  const l=lc(o);
  let m2=l.match(/^(not|don't|doesn't|didn't) (never|nobody|nothing|nowhere)$/);
  if(m2)return '“'+o+'” está errado: “'+m2[2]+'” já é negativo, então não se usa outra negação junto (negativa dupla).';
  m2=l.match(/^not (\w+)$/);
  if(m2&&!MODBAD.test(l)&&!/^(not (sure|bad|good|yet|now|here|there|at|in|on))$/.test(l))return '“'+o+'” está errado: em inglês a negativa não se faz só com “not”; precisamos de um auxiliar (do/does/did) + not + verbo na forma base, ou do verbo to be + not.';
  m2=l.match(/^(don't|doesn't|didn't) (\w+)$/);
  if(m2&&(/ed$/.test(m2[2])||/ing$/.test(m2[2])||PIRR.has(m2[2])&&!IRR[m2[2]]||REV[m2[2]]&&REV[m2[2]]!==m2[2]||/^\w+s$/.test(m2[2])&&!/ss$/.test(m2[2])))return '“'+o+'” está errado: depois de '+m2[1]+' o verbo fica na forma base, sem -s, sem -ed e sem -ing.';
  const m=l.match(MODBAD);
  if(!m)return null;
  const NEG={can:'can’t (ou cannot)',could:'couldn’t',should:'shouldn’t',must:'mustn’t',may:'may not',might:'might not',will:'won’t',would:'wouldn’t'};
  return '“'+o+'” está errado: '+m[2]+' é modal e não usa don’t/doesn’t/didn’t nem “not” antes dele. A negativa é '+NEG[m[2]]+'.';
};
function famOf(opts,cr){
  const lo=uniq(opts.concat([cr]).map(x=>lc(x).trim()));
  const all=s=>lo.every(x=>s.has(x));
  if(all(SETS.prep))return 'prep';
  if(all(SETS.aux))return 'aux';
  if(all(SETS.poss))return 'poss';
  if(all(SETS.det))return 'det';
  if(lo.every(x=>SETS.wh.has(x.split(' ')[0])))return 'wh';
  if(all(SETS.conn))return 'conn';
  if(lo.every(x=>/^(the )?(more |less |most |least )?\w+$/.test(x))&&lo.some(x=>/^the \w+est$|^the (most|least) |^(more|less) \w+$|^\w+er$/.test(x))&&lo.some(x=>/^\w+er$|^more |^the |^\w+est$/.test(x)))return 'comp';
  if(lo.some(x=>compBad(x))&&lo.every(x=>/^(the )?\w+( \w+)?$/.test(x)))return 'comp';
  if(lo.every(x=>SETS.pron.has(x)||SETS.poss.has(x)))return 'pron';
  const vf=vFamily(lo);
  if(vf)return 'v';
  if(lo.some(x=>/\s/.test(x))&&lo.length<=4&&lo.every(x=>/^[a-z']+( [a-z']+){0,2}$/.test(x))&&lo.filter(x=>phrKind(x)).length>=1)return 'phr';
  return 'gen';
}
function defOf(o,fam,vf){
  const l=lc(o);
  if(fam==='v'&&vf){const d=vDef(l,vf);if(d)return d}
  if(fam==='comp')return compDef(o);
  if(fam==='phr')return phrDef(o);
  if(fam==='gen'&&/^(i|you|he|she|it|we|they)'(m|s|re|ve|ll|d)$/.test(l))return phrDef(o);
  const mb=FIT.modbad(l);if(mb)return mb;
  if(HAS_DEF(l))return DEF[l];
  const g=glossOf(l);
  if(g)return '“'+o+'” significa '+Q(g)+'.';
  return stemDef(l);
}
// devolve uma lista [{o, ok, text}] explicando cada alternativa
function optNotes(opts,correct,q,extra){
  extra=extra||{};
  const crL=lc(correct).trim();
  const list=uniq(opts.map(x=>String(x).trim()));
  if(!list.map(lc).includes(crL))list.push(String(correct).trim());
  const fam=famOf(list,crL);
  const c=ctxOf(q);
  c.subj=subjOf(c);c.mk=markersOf(c);
  const vf=fam==='v'?vFamily(list.map(lc)):null;
  let fitF=null;
  if(fam==='prep')fitF=(o,cr)=>FIT.prep(o,c,cr);
  else if(fam==='aux')fitF=(o,cr)=>FIT.aux(o,c,cr);
  else if(fam==='v')fitF=(o,cr)=>FIT.v(o,c,cr,vf);
  else if(fam==='det')fitF=(o,cr)=>FIT.det(o,c,cr);
  else if(fam==='poss'||fam==='pron')fitF=(o,cr)=>FIT.poss(o,c,cr);
  else if(fam==='wh')fitF=(o,cr)=>FIT.wh(o,c,cr);
  else if(fam==='comp')fitF=(o,cr)=>FIT.comp(o,c,cr);
  else if(fam==='phr')fitF=(o,cr)=>FIT.phr(o,c,cr);
  else if(fam==='gen')fitF=(o,cr)=>FIT.pos(o,c,cr);
  const cFit=fitF?fitF(crL,crL):{fits:null,why:[]};
  const cWhy=cFit.fits===true?cFit.why[0]:'';
  const cDef=defOf(crL,fam,vf);
  const cBody=cDef.replace(/^“[^”]+”\s*/,'').replace(/\.$/,'').split(/ \(|: /)[0];
  let usedWhy=false;
  const out=list.map(o=>{
    const l=lc(o),ok=l===crL;
    const d=defOf(l,fam,vf);
    let t=d;
    const f=fitF?fitF(l,crL):{fits:null,why:[]};
    if(ok){
      if(f.fits===true&&f.why.length)t=(t?t+' ':'')+'Aqui: '+f.why.join('; ')+'.';
      else if(extra.rule)t=(t?t+' ':'')+'Regra: '+extra.rule;
      else t=(t?t+' ':'')+'É a que completa a frase de forma correta.';
    }else{
      if(f.fits===false&&f.why.length&&/está (escrito )?errado/.test(t))t=t+' O certo aqui é “'+correct+'”.';
      else if(f.fits===false&&f.why.length)t=(t?t+' ':'')+'Não serve aqui: '+f.why[0]+'.';
      else{
        t=(t?t+' ':'')+'Não serve aqui: a frase pede “'+correct+'”'+(cWhy&&!usedWhy?' ('+cWhy+')':(cBody&&fam!=='gen'&&!usedWhy?', que '+cBody:''))+'.';
        usedWhy=true;
      }
    }
    return {o,ok,text:t};
  });
  return {fam,notes:out,why:cWhy,c};
}

/* ---------------- frases (diferença entre duas frases) ---------------- */
function multiset(a){const m={};a.forEach(x=>m[x]=(m[x]||0)+1);return m}
function diffToks(w,r){
  const mw=multiset(w),mr=multiset(r);
  const onlyW=[],onlyR=[];
  w.forEach(x=>{if(mr[x]>0)mr[x]--;else onlyW.push(x)});
  r.forEach(x=>{if(mw[x]>0)mw[x]--;else onlyR.push(x)});
  return {onlyW,onlyR};
}
function sentPattern(s){
  const t=words(s),f=t[0]||'',has=r=>t.some(x=>r.test(x));
  const out=[];
  const isQ=/\?\s*$/.test(String(s));
  if(SETS.wh.has(f)&&isQ)out.push('Pergunta com palavra interrogativa: wh-word + auxiliar (do/does/did/is/are/can) + sujeito + verbo (Where does she work?).');
  else if(isQ&&(AUXP[f]||f==='please'))out.push('Pergunta de sim ou não: o auxiliar vem ANTES do sujeito (Does she work here?).');
  if(has(/^(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|haven't|hasn't|not|cannot)$/))out.push('Frase negativa: sujeito + auxiliar + not (ou n’t) + verbo na forma base (She doesn’t work).');
  if(has(/^(always|usually|often|sometimes|rarely|never)$/))out.push('Advérbios de frequência (always, usually, often, sometimes, never) ficam antes do verbo principal e depois do verbo to be.');
  if(!out.length)out.push('Frase afirmativa: sujeito + verbo + complemento (+ lugar + tempo): quem faz, o que faz, o quê / onde / quando.');
  return out.slice(0,2);
}
function sentenceNotes(opts,correct,q,R){
  const cT=words(correct);
  const out=[];
  opts.forEach(o=>{
    const ok=lc(o).trim()===lc(correct).trim();
    const oT=words(o);
    if(ok){out.push({o,ok:true,text:'É a frase escrita de forma correta.'+(R&&R.why?' '+R.why:'')});return}
    const d=diffToks(oT,cT);
    let t='';
    if(!d.onlyW.length&&!d.onlyR.length){
      t='As palavras estão certas, mas a ordem está errada. '+sentPattern(correct).join(' ');
    }else if(d.onlyW.length===d.onlyR.length&&d.onlyW.length<=2){
      const bits=[];
      d.onlyW.forEach((w,i)=>{
        const r=d.onlyR[i];
        // contexto: a frase certa com a palavra trocada por lacuna
        let k=cT.indexOf(r);
        const ctxS=cT.slice(0,k).join(' ')+' ___ '+cT.slice(k+1).join(' ');
        const n=optNotes([w,r],r,ctxS,{});
        const nw=n.notes.find(x=>!x.ok);
        bits.push('O erro está em “'+w+'” (o certo é “'+r+'”). '+(nw?nw.text:''));
      });
      t=bits.join(' ');
    }else if(!d.onlyW.length){
      t='Falta '+d.onlyR.map(Q).join(', ')+'. '+d.onlyR.map(x=>HAS_DEF(x)?DEF[x]:'').filter(Boolean).slice(0,2).join(' ');
    }else if(!d.onlyR.length){
      t='Sobra '+d.onlyW.map(Q).join(', ')+': não é necessário aqui.';
    }else{
      t='Tem '+d.onlyW.map(Q).join(', ')+' no lugar de '+d.onlyR.map(Q).join(', ')+'. '+sentPattern(correct).join(' ');
    }
    out.push({o,ok:false,text:t.trim()});
  });
  return out;
}
// as alternativas são frases parecidas com a certa?
function similarSentences(opts,correct){
  const cT=words(correct);
  if(cT.length<3)return false;
  const sims=opts.filter(o=>{
    const oT=words(o);if(!oT.length)return false;
    const d=diffToks(oT,cT);
    return Math.max(d.onlyW.length,d.onlyR.length)<=Math.max(2,Math.ceil(cT.length*0.4));
  });
  return sims.length===opts.length;
}

/* ---------------- áudio (lq) ---------------- */
const STOP=new Set(['the','a','an','is','are','was','were','am','to','of','in','on','at','and','or','he','she','it','they','we','i','you','do','does','did','what','who','where','when','why','how','his','her','their','my','your','our','for','with','by','from','that','this','these','those','be','have','has','had','not','no','yes']);
function lqNotes(ex,correct){
  const say=String(ex.say||''),sents=say.split(/(?<=[.!?])\s+/).filter(Boolean);
  const dictation=lc(say).replace(/[^a-z' ]/g,'').trim()===lc(correct).replace(/[^a-z' ]/g,'').trim();
  const aT=words(say);
  return ex.o.map(o=>{
    const ok=lc(o).trim()===lc(correct).trim();
    const oT=words(o).filter(w=>!STOP.has(w));
    if(dictation){
      if(ok)return {o,ok:true,text:'É exatamente o que o áudio diz: “'+say+'”.'};
      const miss=words(o).filter(w=>!aT.includes(w));
      return {o,ok:false,text:miss.length?'Não foi essa frase. As palavras '+uniq(miss).slice(0,5).map(Q).join(', ')+' não aparecem no áudio; o áudio diz “'+say+'”.':'Não foi essa frase: as palavras são parecidas, mas a ordem é diferente da do áudio (“'+say+'”).'};
    }
    // pergunta de compreensão
    let best=null,bs=0;
    sents.forEach(s=>{const sT=words(s);const n=oT.filter(w=>sT.includes(w)).length;if(n>bs){bs=n;best=s}});
    if(ok)return {o,ok:true,text:best?'É o que o áudio diz: “'+best+'”.':'É a informação que aparece no áudio.'};
    if(best)return {o,ok:false,text:'Essa informação aparece no áudio, mas em outro trecho (“'+best+'”), que não responde à pergunta.'};
    return {o,ok:false,text:'Essa informação não é dita no áudio, então não responde à pergunta.'};
  });
}

/* ---------------- ordem das palavras ---------------- */
function orderNotes(ex,inp,correct){
  const out=[];
  const cT=String(correct).replace(/[.?!]/g,'').split(/\s+/).filter(Boolean);
  const uT=String(inp||'').replace(/[.?!]/g,'').split(/\s+/).filter(Boolean);
  sentPattern(correct).forEach(p=>out.push(p));
  if(uT.length){
    let i=0;while(i<cT.length&&i<uT.length&&lc(cT[i])===lc(uT[i]))i++;
    if(i===0&&uT.length&&cT.length)out.push('A frase começa com “'+cT[0]+'”, e você começou com “'+uT[0]+'”.');
    else if(i<cT.length&&i<uT.length)out.push('Até “'+cT.slice(0,i).join(' ')+'” estava certo. Depois disso, você colocou “'+uT[i]+'”, mas aqui vai “'+cT[i]+'”.');
    else if(uT.length<cT.length)out.push('Faltaram palavras no final: '+cT.slice(uT.length).map(Q).join(' ')+'.');
  }
  return out;
}

/* ---------------- interface pública ---------------- */
function origMap(){const m={};Array.from(arguments).forEach(t=>(String(t||'').match(/[A-Za-z']+|\d+/g)||[]).forEach(w=>{if(!m[lc(w)])m[lc(w)]=w}));return m}
function glossLine(text,max){
  const seen=new Set(),bits=[];
  words(text).forEach(w=>{
    if(seen.has(w)||STOP.has(w))return;seen.add(w);
    const g=glossOf(w);if(g&&bits.length<(max||6))bits.push(w+' = '+g);
  });
  return bits.length?bits.join(' · '):'';
}
function optionsOf(ex){
  if((ex.t==='mc'||ex.t==='lq')&&ex.o)return ex.o.slice();
  if(ex.t==='fill'&&ex.q&&ex.q.includes('___')){
    const m=ex.q.match(/\(([^()]*\/[^()]*)\)/);
    if(m)return m[1].replace(/^[^:]*:/,'').split('/').map(s=>s.trim()).filter(Boolean);
  }
  return null;
}
function typedWord(ex,inp){
  if(inp==null)return '';
  let s=String(inp).trim();
  if(!s)return '';
  if(ex.q&&ex.q.includes('___')&&/\s/.test(s)){
    const re=new RegExp('^'+ex.q.replace(/\([^()]*\)\s*$/,'').trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace('___','(.+?)')+'\\s*$','i');
    const m=s.match(re);if(m)return m[1].trim();
  }
  return s;
}
// resultado: {mine, right, opts:[{o,ok,you,text}], extra:[{h,t}]}
function explainEx(ex,inp,g){
  const R=(typeof RCD!=='undefined'&&ex.r)?RCD[ex.r]:null;
  const res={mine:'',right:'',opts:[],extra:[]};
  try{
    const correct=(ex.t==='mc'||ex.t==='lq')?ex.a:(ex.a&&ex.a[0]);
    const you=(ex.t==='mc'||ex.t==='lq')?inp:typedWord(ex,inp);
    const yl=lc(you).trim();
    if(ex.t==='mc'||(ex.t==='fill'&&optionsOf(ex))){
      const opts=optionsOf(ex);
      const ptH=(String(ex.q||'').match(/\(([^():]*):[^()]*\/[^()]*\)\s*$/)||[])[1];
      let notes;
      if(ex.t==='mc'&&similarSentences(opts,correct)){
        notes=sentenceNotes(opts,correct,ex.q,R);
        res.right=(R&&R.rule)?R.rule:'';
      }else{
        const n=optNotes(opts,correct,ex.q,{rule:ex.why||(R&&R.why)||''});
        notes=n.notes;res.right=n.why?('Aqui '+n.why+'.'):'';
        if(ptH)res.right=(res.right+' A dica da questão é “'+ptH.trim()+'”, que em inglês é “'+correct+'”.').trim();
      }
      res.opts=notes.map(n=>({o:n.o,ok:n.ok,you:lc(n.o).trim()===yl&&!n.ok,text:n.text}));
      const mine=res.opts.find(x=>x.you);
      if(mine)res.mine=mine.text;
    }else if(ex.t==='lq'){
      const notes=lqNotes(ex,correct);
      res.opts=notes.map(n=>({o:n.o,ok:n.ok,you:lc(n.o).trim()===yl&&!n.ok,text:n.text}));
      const mine=res.opts.find(x=>x.you);if(mine)res.mine=mine.text;
    }else if(ex.t==='fill'&&ex.q.includes('___')){
      // digitou uma palavra: compara com a certa
      const hint=((ex.q.match(/\(([^()]*)\)/g)||[]).pop()||'').slice(1,-1);
      if(yl&&yl!==lc(correct)&&!/\s/.test(yl)&&!/\s/.test(correct)){
        const n=optNotes([you,correct],correct,ex.q,{rule:ex.why||(R&&R.why)||''});
        const mi=n.notes.find(x=>!x.ok),ri=n.notes.find(x=>x.ok);
        if(mi&&/^Não serve aqui: a frase pede “[^”]*”\.$/.test(mi.text)){
          if(lev(lc(you),lc(correct))<=2)mi.text='“'+you+'” está com erro de ortografia: a palavra certa é “'+correct+'”.';
          else{const gy=glossOf(you);mi.text='“'+you+'” '+(gy?'significa '+Q(gy)+', que é outra palavra. ':'não é a palavra pedida. ')+'Aqui a frase pede “'+correct+'”'+(glossOf(correct)?' ('+glossOf(correct)+')':'')+'.'}
        }
        if(mi){res.mine=mi.text;res.opts=[Object.assign({you:true},mi),ri].filter(Boolean).map(x=>({o:x.o,ok:x.ok,you:!!x.you,text:x.text}))}
        res.right=n.why?('Aqui '+n.why+'.'):'';
        if(hint&&!res.right&&formsOf(lc(hint)).base){/*dica verbal*/}
      }else{
        const n=optNotes([correct],correct,ex.q,{rule:ex.why||(R&&R.why)||''});
        res.right=n.why?('Aqui '+n.why+'.'):'';
        const gl=glossOf(correct);
        if(gl&&ex.blk==='vocab')res.right=(res.right+' “'+correct+'” significa '+Q(gl)+'.').trim();
      }
    }else if(ex.t==='order'){
      res.extra.push({h:'Como montar',t:orderNotes(ex,inp,correct).join(' ')});
      const gl=glossLine(correct);if(gl)res.extra.push({h:'Palavras da frase',t:gl});
    }else if(ex.t==='tr'||ex.t==='listen'){
      const gl=glossLine(correct);if(gl)res.extra.push({h:'Palavras-chave',t:gl});
      if(inp){
        const d=diffToks(words(String(inp)),words(correct));
        const om=origMap(inp,correct),O=w=>om[w]||w;
        const bits=[];
        if(d.onlyR.length)bits.push('Faltou ou ficou diferente: '+uniq(d.onlyR).slice(0,6).map(O).map(Q).join(', ')+'.');
        if(d.onlyW.length)bits.push('Sobrou ou foi trocado: '+uniq(d.onlyW).slice(0,6).map(O).map(Q).join(', ')+'.');
        if(bits.length)res.extra.push({h:'Comparando com a sua resposta',t:bits.join(' ')});
      }
      if(ex.t==='tr'&&ex.a&&ex.a.length>1)res.extra.push({h:'Outras formas aceitas',t:ex.a.slice(1).join(' · ')});
    }else if(ex.t==='voc'||ex.t==='vocr'){
      const en=ex.t==='vocr'?correct:ex.q;
      const gl=GL()[lc(en)];
      if(gl&&gl.ex)res.extra.push({h:'Exemplo',t:gl.ex});
      if(gl&&gl.pr)res.extra.push({h:'Pronúncia',t:gl.pr});
      if(yl&&ex.t==='vocr'){const g2=glossOf(you);if(g2&&lc(you)!==lc(correct))res.extra.push({h:'Sua palavra',t:'“'+you+'” significa '+Q(g2)+', que é outra coisa. A palavra pedida é “'+correct+'”.'})}
    }else if(ex.t==='match'){
      res.extra.push({h:'Combinações certas',t:(ex.pairs||[]).map(p=>p[0]+' = '+p[1]).join(' · ')});
    }
  }catch(e){}
  return res;
}

/* ============ 💡 DICA (sem entregar a resposta) ============ */
const FAMTXT={
 prep:'Esta questão é sobre preposições: palavrinhas que ligam a frase a um tempo, a um lugar ou a um meio.',
 aux:'Esta questão é sobre verbos auxiliares: palavrinhas que ajudam o verbo principal e mudam conforme o sujeito e o tempo da frase.',
 v:'Esta questão é sobre a forma do verbo: base, com -s, com -ing ou no passado.',
 det:'Esta questão é sobre artigos, quantidades e palavras de apontar: palavrinhas que vêm antes de um substantivo.',
 poss:'Esta questão é sobre possessivos e pronomes: de quem a frase está falando.',
 pron:'Esta questão é sobre pronomes: de quem a frase está falando.',
 wh:'Esta questão é sobre palavras de pergunta: cada uma pergunta uma coisa diferente (tempo, lugar, pessoa, motivo, modo…).',
 conn:'Esta questão é sobre palavras de ligação: elas mostram a relação entre duas ideias (causa, consequência, contraste…).',
 comp:'Esta questão é sobre comparar coisas: comparativo (duas coisas) e superlativo (um grupo).',
 phr:'Esta questão é sobre tempos verbais: qual forma do verbo combina com o momento da ação.'
};
const TYPETXT={
 order:'Esta questão é sobre a ordem das palavras: em inglês a ordem da frase é diferente da do português.',
 tr:'Esta questão é de tradução: você passa uma frase do português para o inglês.',
 voc:'Esta questão é de vocabulário: o que a palavra em inglês significa.',
 vocr:'Esta questão é de vocabulário: como se diz a palavra em inglês.',
 listen:'Esta questão é de escuta: você ouve uma frase e escreve o que ouviu.',
 match:'Esta questão é de vocabulário: ligar cada palavra ao seu significado.',
 kw:'Esta questão é de leitura: a resposta está no texto.',
 write:'Esta questão é de escrita: você cria as suas próprias frases em inglês.'
};
const CAP1=x=>x?x[0].toUpperCase()+x.slice(1):x;
function revGloss(q){
  const m=GL(),words=lc(q).replace(/[^a-záàâãéêíóôõúç ]/g,' ').split(/\s+/).filter(w=>w.length>=3);
  const out=[];
  Object.keys(m).forEach(en=>{const pt=lc(m[en].pt).replace(/[^a-záàâãéêíóôõúç ]/g,'').trim();if(pt&&words.includes(pt)&&out.length<5&&!out.some(x=>x.startsWith(pt+' ')))out.push(pt+' = '+en)});
  return out;
}
function hintInfo(ex){
  const t=ex.t;
  const info={what:'',todo:(typeof qTask==='function'?qTask(ex):''),clues:[],opts:null,correct:''};
  const opts=optionsOf(ex);
  const correct=(t==='mc'||t==='lq')?ex.a:(ex.a&&ex.a[0])||'';
  info.correct=correct;info.opts=opts;
  let fam='gen',c=null,similar=false;
  if(ex.q&&ex.q.includes('___')){c=ctxOf(ex.q);c.subj=subjOf(c);c.mk=markersOf(c)}
  if(opts){
    fam=famOf(opts,correct);
    if(t==='mc'&&!ex.q.includes('___')&&similarSentences(opts,correct)){similar=true;fam='sent'}
  }
  if(t==='mc'||(t==='fill'&&opts)){
    if(similar)info.what='Esta questão é de gramática: só uma das frases está escrita corretamente. As outras têm um erro.';
    else if(FAMTXT[fam])info.what=FAMTXT[fam];
    else info.what='Esta questão pede para escolher a alternativa que melhor completa a frase ou responde ao que foi perguntado.';
  }else if(t==='lq'){
    info.what=lc(ex.say).replace(/[^a-z' ]/g,'').trim()===lc(correct).replace(/[^a-z' ]/g,'').trim()?'Esta questão é de escuta: você ouve uma frase e escolhe qual foi dita.':'Esta questão é de compreensão: você ouve um áudio e responde sobre o que foi dito.';
  }else if(t==='fill'){
    const hint=((String(ex.q).match(/\(([^()]*)\)/g)||[]).pop()||'').slice(1,-1);
    if(hint&&/^[a-z]+$/.test(hint)&&formsOf(hint).base)info.what='Esta questão é sobre a forma do verbo: o verbo entre parênteses está no infinitivo, e você ajusta a forma ao sujeito e ao tempo da frase.';
    else if(hint)info.what='Esta questão é de vocabulário: escreva em inglês a palavra que a dica entre parênteses pede.';
    else info.what='Esta questão pede a palavra que falta na frase. Pense na gramática e no sentido da frase.';
  }else info.what=TYPETXT[t]||'';
  const cl=info.clues;
  if(c){
    const m=c.mk[0];
    if(m)cl.push('“'+m.w+'” '+(m.t==='perf'?'é uma palavra típica do present perfect (passado ligado ao presente)':MKTXT[m.t])+'.');
    if((fam==='aux'||fam==='v')&&c.subj)cl.push(CAP1(sDesc(c.subj))+'.');
    if(fam==='aux'||fam==='v'){
      const a=c.pre[c.pre.length-1],b=c.post[0];
      if(a||b)cl.push('Olhe as palavras ao redor da lacuna'+(a?': antes vem “'+a+'”':'')+(b?(a?' e':':')+' depois vem “'+b+'”':'')+'. Elas mostram que forma a palavra precisa ter.');
    }
    if(fam==='prep'){
      const pc=prepCat(c,lc(correct)),n0=c.post[0];
      cl.push(n0?'Olhe o que vem depois da lacuna: “'+(pc?cap(pc.w):cap(n0))+'”. Pense: é um dia, uma hora, um mês, um ano ou um lugar? Cada preposição combina com um tipo diferente.':'Pense no que a lacuna liga: um tempo, um lugar ou um meio?');
    }
    if(fam==='det'){
      const lc0=lc(correct);
      if(lc0==='a'||lc0==='an')cl.push('Olhe o SOM inicial da palavra que vem depois da lacuna: é som de vogal ou de consoante?');
      else if(lc0==='some'||lc0==='any')cl.push('A frase é afirmativa, negativa ou uma pergunta? Isso decide a escolha.');
      else if(/^(this|that|these|those)$/.test(lc0))cl.push('A palavra depois da lacuna está no singular ou no plural?');
      else cl.push('Pense se a frase fala de algo específico, já conhecido, ou de algo qualquer.');
    }
    if(fam==='poss'||fam==='pron')cl.push('Quem é a pessoa de quem a frase fala? Procure o pronome (he, she, they…) na frase anterior.');
    if(fam==='wh')cl.push('Pense no que a pergunta quer saber: o tempo, o lugar, a pessoa, o motivo ou o modo?');
    if(fam==='conn')cl.push('Qual é a relação entre as duas partes da frase: causa, consequência ou contraste?');
    if(fam==='comp')cl.push('Procure palavras como “than”, “as … as” ou “in / of” na frase: elas mostram o tipo de comparação.');
    if(fam==='phr'&&!m)cl.push('Procure palavras de tempo na frase (yesterday, now, tomorrow, already…) e pense em qual momento a ação acontece.');
  }
  if(similar)cl.push('Compare as alternativas: elas são quase iguais. Procure o que muda de uma para outra (forma do verbo, auxiliar, ordem das palavras).');
  if(t==='lq')cl.push('Leia a pergunta e as alternativas antes de ouvir. Use o 🐢 Devagar para ouvir de novo.');
  if(t==='listen')cl.push('Ouça com o 🐢 Devagar e escreva palavra por palavra. Não se preocupe com a ortografia no começo.');
  if(t==='order')cl.push('Primeiro ache o sujeito (quem faz a ação) e o verbo. Depois encaixe o resto: lugar e tempo ficam no fim.');
  if(t==='tr')cl.push('Pense na estrutura: quem faz (sujeito) + o que faz (verbo) + complemento. Em inglês o sujeito aparece sempre.');
  if(t==='voc')cl.push('Fale a palavra em voz alta (🔊) e pense em frases onde você já a viu.');
  if(t==='vocr')cl.push('Pense em uma frase em português com essa palavra e traduza a frase inteira.');
  if(t==='match')cl.push('Comece pelas palavras que você já conhece e deixe as difíceis para o final: sobra menos opção.');
  if(t==='kw')cl.push('Leia a pergunta primeiro e procure a palavra-chave dela dentro do texto.');
  if(t==='write')cl.push('Use as estruturas da aula de hoje. Frases curtas e corretas valem mais do que frases longas com erro.');
  if(t==='fill'&&!opts&&c&&c.hint&&/^[a-z]+$/.test(c.hint)&&formsOf(c.hint).base&&!c.mk[0]&&!c.subj)cl.push('Veja o sujeito e as palavras de tempo da frase para decidir a forma do verbo.');
  if(!cl.length)cl.push('Leia a frase inteira, devagar, e pense no sentido de cada parte antes de responder.');
  return info;
}
// pista extra: elimina uma alternativa errada, ou mostra letras / primeira palavra
function hintExtra(ex,info,used){
  const t=ex.t,correct=String(info.correct||'');
  if(info.opts&&(t==='mc'||t==='lq'||t==='fill')){
    const wrong=info.opts.filter(o=>lc(o).trim()!==lc(correct).trim()&&!used.includes(o));
    if(!wrong.length)return null;
    const o=wrong[0];
    let txt='Descarte “'+o+'”: ela não combina com esta frase.';
    if(t==='mc'&&ex.o&&!similarSentences(ex.o,ex.a)){
      try{const n=optNotes(ex.o,ex.a,ex.q,{});const x=n.notes.find(z=>lc(z.o)===lc(o));
        if(x){const d=x.text.split(/ Não serve aqui| O erro está| Essa informação| Não foi essa/)[0].trim();if(d&&d!==x.text&&d.length>10)txt='Descarte “'+o+'”. '+d+' Isso não combina com o resto da frase.'}}catch(e){}
    }
    return {text:txt,elim:o,key:o};
  }
  if(t==='order'){const w=String(correct).split(' ')[0];return {text:'A frase começa com “'+w+'”.',key:'first'}}
  if(t==='tr'){
    const g=revGloss(ex.q);const first=String(correct).split(' ')[0];
    return {text:(g.length?'Palavras úteis das suas aulas: '+g.join(' · ')+'. ':'')+'A frase começa com “'+first+'”.',key:'tr'};
  }
  if(t==='listen'){const w=String(correct).split(/\s+/);return {text:'A frase tem '+w.length+' palavras e começa com “'+w[0]+'”.',key:'listen'}}
  if(t==='fill'||t==='voc'||t==='vocr'||t==='kw'){
    if(!correct||t==='kw')return null;
    const pat=correct.split(' ').map(x=>x.length<=1?x:x[0]+' '+Array(x.length-1).fill('_').join(' ')).join('   ');
    return {text:'A resposta começa com “'+correct[0]+'” e tem '+correct.replace(/\s/g,'').length+' letras:  '+pat,key:'pat'};
  }
  return null;
}
function hintOpen(ex){
  const info=hintInfo(ex);
  let shown=[];
  const md=modal(`<h2>💡 Dica</h2>
    ${info.what?`<div class="cstep"><b>O que é esta questão</b><div>${esc(info.what)}</div></div>`:''}
    ${info.todo?`<div class="cstep"><b>O que fazer</b><div>${esc(info.todo)}</div></div>`:''}
    <div class="cstep"><b>Pistas</b><ul>${info.clues.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    ${ex.diag?'<p class="mut small">No nivelamento, usar a dica vale meio ponto nesta questão, para o plano de aulas ficar honesto.</p>':''}
    <div id="hx"></div>
    <div class="row" style="margin-top:10px"><button class="btn sec2" id="hmore">Mais uma pista</button><button class="btn" id="hok">Entendi</button></div>`);
  ex._h7=true;
  try{const c=CS();c.hintN=(c.hintN||0)+1;save()}catch(e){}
  const more=md.querySelector('#hmore'),box=md.querySelector('#hx');
  const next=()=>{
    const x=hintExtra(ex,info,shown);
    if(!x){more.style.display='none';return}
    shown.push(x.key);
    const d=document.createElement('div');d.className='cstep';d.innerHTML='<b>Pista extra</b><div style="white-space:pre-wrap">'+esc(x.text)+'</div>';
    box.appendChild(d);
    if(x.elim){document.querySelectorAll('#opts .opt').forEach(b=>{if(b.dataset.v===x.elim)b.classList.add('elim7')})}
    if(!hintExtra(ex,info,shown))more.style.display='none';
  };
  if(!hintExtra(ex,info,[]))more.style.display='none';
  more.onclick=next;
  md.querySelector('#hok').onclick=()=>md.remove();
}
(function(){
  const st=document.createElement('style');
  st.textContent='.hintrow{display:flex;justify-content:flex-end;margin:2px 0 4px}.hint7{background:rgba(255,209,102,.1);border:1px solid rgba(255,209,102,.55);color:#ffd166;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14px;cursor:pointer}.hint7:active{transform:scale(.97)}.opt.elim7{opacity:.32;text-decoration:line-through;pointer-events:none}';
  document.head.appendChild(st);
})();
if(typeof exView==='function'){
  const _ev=exView;
  exView=function(ex,o){
    ex._h7=false;
    const r=_ev(ex,o);
    try{
      if(o&&o.mode!=='test'&&o.mode!=='exam'&&ex.t!=='speak'&&ex.t!=='write'){
        const ins=document.querySelector('.instr');
        if(ins&&!document.querySelector('#hint7')){
          ins.insertAdjacentHTML('afterend','<div class="hintrow"><button class="hint7" id="hint7" aria-label="Dica">💡 Dica</button></div>');
          document.querySelector('#hint7').onclick=()=>hintOpen(ex);
        }
      }
    }catch(e){}
    return r;
  };
}
if(typeof gradeEx==='function'){
  const _gx=gradeEx;
  gradeEx=function(ex,inp){
    const g=_gx(ex,inp);
    if(ex&&ex.diag&&ex._h7&&g&&g.pts>0.5)g.pts=0.5;
    return g;
  };
}
window.hintInfo7=hintInfo;
window.explainEx=explainEx;
window.optNotes7=optNotes;
window.glossOf7=glossOf;

})();
