/* ============================================================
   PROFESSOR: correção crítica das respostas escritas
   - ortografia (dicionário DICT_EN + vocabulário do curso)
   - palavras e nomes em português
   - troca de palavras comuns de brasileiro (travel × trip, rouse × house, in-low × in-law…)
   - gramática (regras RULES do app + regras daqui)
   - se a resposta faz o que a questão pede (tempo verbal, nº de frases, estruturas)
   - maiúsculas e pontuação
   Devolve a lista de erros, a frase reescrita certa e a nota.
   ============================================================ */

/* ---------- dicionário ---------- */
let PF_DICT=null;
const PF_EXTRA=("i a i'm im ok okay email emails e-mail online offline app apps website wifi gps iphone android laptop smartphone whatsapp instagram youtube google netflix uber "+
 "covid tv dvd usb ceo cfo coo cto hr it ai pdf kpi kpis erp crm sql api apis b2b b2c saas dashboard dashboards telemetry telematics minetrack sodep datamine hubworker "+
 "brazil brazilian brazilians portuguese english spanish french german italian chinese japanese american americans british european canada canadian toronto vancouver montreal "+
 "london england scotland ireland wales uk usa us america switzerland swiss zurich geneva germany berlin munich france paris italy rome milan venice florence spain madrid barcelona "+
 "portugal lisbon porto netherlands amsterdam belgium brussels austria vienna prague greece athens sweden norway denmark finland iceland russia moscow china beijing shanghai "+
 "japan tokyo kyoto korea seoul india thailand bangkok vietnam singapore dubai egypt cairo morocco africa australia sydney melbourne zealand mexico cancun argentina buenos aires "+
 "chile santiago peru lima colombia bogota uruguay montevideo orlando miami york california texas florida chicago boston vegas hawaii disney "+
 "salvador bahia rio janeiro paulo sao brasilia recife fortaleza curitiba manaus belo horizonte minas gerais goias corumba porto natal florianopolis gramado "+
 "monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december "+
 "mr mrs ms dr st jr hi hey bye yeah yes nope gonna wanna gotta "+
 "ana maria carlos joao pedro paulo lucas mateus gabriel rafael bruno felipe marcos tiago diego luis jose julia juliana mariana fernanda camila amanda beatriz larissa patricia sandra "+
 "saymon samuel maicon tallisson higor kleyton john mary peter paul mike david sarah emma tom anna lisa mark james robert michael jennifer laura kate alex sam ben jack lucy").split(' ');
const PF_PLACE=new Set(PF_EXTRA.slice(PF_EXTRA.indexOf('brazil'),PF_EXTRA.indexOf('mr')).filter(w=>!['it','us','may','porto','natal'].includes(w)));
function pfDecode(s){const set=new Set();let prev='',i=0;while(i<s.length){const k=s.charCodeAt(i++)-48;let j=i;while(j<s.length){const c=s.charCodeAt(j);if(c>=48&&c<=57)break;j++}const w=prev.slice(0,k)+s.slice(i,j);set.add(w);prev=w;i=j}return set}
function pfDict(){
  if(PF_DICT)return PF_DICT;
  const D=typeof DICT_EN!=='undefined'?DICT_EN:{C:'',R:'',X:''};
  PF_DICT={C:pfDecode(D.C),R:pfDecode(D.R),X:pfDecode(D.X),E:new Set(PF_EXTRA)};
  // vocabulário de todas as aulas também conta como palavra conhecida
  const add=s=>{if(typeof s!=='string')return;(s.toLowerCase().match(/[a-z]+/g)||[]).forEach(w=>PF_DICT.E.add(w))};
  try{
    if(typeof LESSONS!=='undefined')Object.values(LESSONS).forEach(L=>{
      (L.vocab||[]).forEach(v=>{add(v[0]);add(v[3])});
      (L.blocks||[]).forEach(b=>(b.ex||[]).forEach(e=>{add(e.m);add(e.say);add(e.text);(Array.isArray(e.a)?e.a:[]).forEach(add)}));
    });
  }catch(e){}
  return PF_DICT;
}
function pfKnown(w){
  const D=pfDict();w=w.toLowerCase().replace(/[’`]/g,"'");
  if(/^\d/.test(w))return true;
  if(w.includes('-'))return w.split('-').every(p=>!p||pfKnown(p));
  const base=w.replace(/'(s|re|ve|ll|d|m)$/,'').replace(/n't$/,'').replace(/'$/,'');
  if(w==="can't"||w==="won't"||w==="shan't"||w==="ain't")return true;
  const has=x=>D.C.has(x)||D.R.has(x)||D.X.has(x)||D.E.has(x);
  if(has(w)||has(base))return true;
  // prefixos, sufixos e palavras compostas (reshaping, generalists, worldview)
  const m=w.match(/^(re|un|over|under|out|mis|pre|non|co|sub|super|multi)(.{4,})$/);if(m&&has(m[2]))return true;
  const sx=w.match(/^(.{4,}?)(ists?|ers?|ings?|ed|ly|ness|ment|ments|s|es)$/);if(sx&&(has(sx[1])||has(sx[1]+'e')))return true;
  for(let i=4;i<=w.length-4;i++)if(D.C.has(w.slice(0,i))&&D.C.has(w.slice(i)))return true;
  return false;
}
const pfTier=w=>{const D=pfDict();w=w.toLowerCase();return D.C.has(w)||D.E.has(w)?3:D.R.has(w)?2:D.X.has(w)?1:0};
const PF_AB='abcdefghijklmnopqrstuvwxyz';
const PF_KB=['qwertyuiop','asdfghjkl','zxcvbnm'];
function pfNear(a,b){for(let r=0;r<3;r++){const i=PF_KB[r].indexOf(a);if(i<0)continue;for(let r2=0;r2<3;r2++){const j=PF_KB[r2].indexOf(b);if(j>=0&&Math.abs(r-r2)<=1&&Math.abs(i-j)<=1)return true}}return false}
const PF_TOP=new Set('the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us is are was were has had did does been am really very happy please thanks'.split(' '));
function pfEdits(w){
  const out=new Map();
  const put=(x,b)=>{if(x!==w&&!(out.get(x)>=b))out.set(x,b)};
  for(let i=0;i<=w.length;i++){
    const a=w.slice(0,i),b=w.slice(i);
    if(b)put(a+b.slice(1),b[0]===b[1]||b[0]===a.slice(-1)?3:2);          // letra a mais (dobrada vale mais)
    if(b.length>1)put(a+b[1]+b[0]+b.slice(2),3);                          // letras trocadas de lugar
    for(const c of PF_AB){if(b)put(a+c+b.slice(1),pfNear(b[0],c)?2:0);put(a+c+b,c===b[0]||c===a.slice(-1)?3:1)}
  }
  return out;
}
function pfSuggest(word){
  const w=word.toLowerCase();if(w.length<2)return '';
  let best='',bs=-1;
  const consider=(c,dist,bon)=>{const t=pfTier(c);if(!t)return;let s=t*10-dist*15+(c[0]===w[0]?4:0)+bon+(PF_TOP.has(c)?3:0);if(s>bs){bs=s;best=c}};
  const e1=pfEdits(w);e1.forEach((bon,c)=>consider(c,1,bon));
  if(!best&&w.length<=12){const D=pfDict();e1.forEach((b1,c)=>pfEdits(c).forEach((b2,c2)=>{if(D.C.has(c2)||D.E.has(c2))consider(c2,2,(b1+b2)/2)}))}
  return best;
}
const pfCase=(src,rep)=>src&&src[0]===src[0].toUpperCase()&&src[0]!==src[0].toLowerCase()?rep.charAt(0).toUpperCase()+rep.slice(1):rep;

/* ---------- português ---------- */
const PF_PT_PLACES={'suíça':'Switzerland','suica':'Switzerland','suiça':'Switzerland','suíca':'Switzerland','londres':'London','inglaterra':'England','escócia':'Scotland','escocia':'Scotland','irlanda':'Ireland',
 'alemanha':'Germany','frança':'France','franca':'France','espanha':'Spain','itália':'Italy','italia':'Italy','holanda':'the Netherlands','bélgica':'Belgium','belgica':'Belgium','áustria':'Austria','austria':'Austria',
 'grécia':'Greece','grecia':'Greece','suécia':'Sweden','suecia':'Sweden','noruega':'Norway','dinamarca':'Denmark','finlândia':'Finland','islândia':'Iceland','rússia':'Russia','russia':'Russia','turquia':'Turkey',
 'japão':'Japan','japao':'Japan','coreia':'Korea','coréia':'Korea','tailândia':'Thailand','índia':'India','egito':'Egypt','marrocos':'Morocco','áfrica':'Africa','austrália':'Australia','nova zelândia':'New Zealand','nova zelandia':'New Zealand',
 'canadá':'Canada','estados unidos':'the United States','eua':'the USA','méxico':'Mexico','nova york':'New York','nova iorque':'New York','perú':'Peru','colômbia':'Colombia','colombia':'Colombia','brasil':'Brazil',
 'roma':'Rome','lisboa':'Lisbon','atenas':'Athens','veneza':'Venice','florença':'Florence','milão':'Milan','munique':'Munich','viena':'Vienna','praga':'Prague','bruxelas':'Brussels','genebra':'Geneva','zurique':'Zurich',
 'moscou':'Moscow','pequim':'Beijing','tóquio':'Tokyo','toquio':'Tokyo','cairo':'Cairo','cidade do méxico':'Mexico City','escandinávia':'Scandinavia','europa':'Europe','ásia':'Asia','asia':'Asia'};
const PF_PT_WORDS={'eu':'I','você':'you','voce':'you','não':'not','nao':'not','sim':'yes','obrigado':'thank you','porque':'because','também':'also','tambem':'also','muito':'very / a lot','está':'is','bom':'good','olá':'hello','ola':'hello',
 'tchau':'bye','meu':'my','minha':'my','com':'with','para':'to / for','uma':'a / one','gosto':'I like','moro':'I live','trabalho':'work','mas':'but','que':'that','viagem':'trip','viajar':'travel','praia':'beach','casa':'house',
 'sogro':'father-in-law','sogra':'mother-in-law','pai':'father','mãe':'mother','mae':'mother','irmão':'brother','irmao':'brother','irmã':'sister','amigo':'friend','amiga':'friend','cidade':'city','país':'country','pais':'country / parents',
 'ontem':'yesterday','hoje':'today','amanhã':'tomorrow','amanha':'tomorrow','quero':'I want','vou':'I am going to','fui':'I went','foi':'was / went','férias':'vacation','ferias':'vacation','família':'family','familia':'family',
 'esposa':'wife','marido':'husband','filho':'son','filha':'daughter','filhos':'children','trabalhar':'work','empresa':'company','cliente':'client','e':'and','ou':'or','de':'of / from','em':'in','na':'in the','dos':'of the','das':'of the','ao':'to the','pelo':'by the','pela':'by the'};

/* ---------- trocas e erros típicos de brasileiro ---------- */
const PF_PAST={travel:'traveled',go:'went',visit:'visited',stay:'stayed',eat:'ate',see:'saw',meet:'met',work:'worked',walk:'walked',swim:'swam',play:'played',buy:'bought',take:'took',have:'had',come:'came',spend:'spent',enjoy:'enjoyed',know:'knew',drive:'drove',fly:'flew'};
const PF_CONF=[
 {rx:/\b(father|mother|brother|sister|son|daughter|parents)[ -]+in[ -]+(low|lau|lol|loa)\b/gi,to:(m,a)=>a+'-in-law',type:'vocabulário',why:'“Sogro/sogra” é father-in-law / mother-in-law (law = lei). “low” significa “baixo”.'},
 {rx:/\b(father|mother|brother|sister|son|daughter|parents) in law\b/gi,to:(m,a)=>a+'-in-law',type:'ortografia',sev:'leve',why:'Escreve-se com hífen: father-in-law.'},
 {rx:/\brouse\b/gi,to:'house',type:'ortografia',why:'“rouse” significa “despertar”. Casa é house (com H). Erro de digitação que muda a palavra.'},
 {rx:/\bhose\b(?=\s+(?:of|in|on)\b)/gi,to:'house',type:'ortografia',why:'“hose” é mangueira. Casa é house.'},
 {rx:/\b(beach|bitch|beatch|beache)\s+house\b/gi,to:m=>/^bea?tch|^bitch/i.test(m)?'beach house':m,type:'ortografia',test:m=>!/^beach house$/i.test(m),why:'Praia é beach (com EA, som longo). Cuidado: “bitch” é palavrão.'},
 {rx:/\b(my|your|his|her|our|their|a|the|this|that|last|next|first|best|favorite|favourite|great|good|nice|amazing|long|short|business|dream|wonderful|perfect|incredible)\s+((?:[a-z]+\s+)?)travel\b(?!\s+(?:agency|agent|agents|insurance|guide|plans?|tips|bag|bags|budget|time|expenses|documents|card|company|industry|blog|app))/gi,
  to:(m,a,b)=>a+' '+b+'trip',type:'vocabulário',test:(m,a,b)=>!/^(to|and|or|i|we|they|you|will|can|would|like|love|want)\s+$/i.test(b||''),why:'“Travel” é o verbo (viajar) ou a ideia geral. Para UMA viagem específica use o substantivo “trip”: my favorite trip, a business trip.'},
 {rx:/\b(go|goes|went|going|gone|travel|travels|traveled|travelled|traveling|travelling|drive|drove|walk|walked|run|ran)\s+to\s+(beach|airport|mall|gym|bank|supermarket|hospital|office|park|cinema|movies|mountains|countryside|station|bus station|hotel|restaurant|club|stadium|zoo|museum)\b/gi,
  to:(m,v,p)=>v+' to the '+p,type:'gramática',why:'Lugares específicos como beach, airport, mall e office pedem o artigo “the”: go to the beach.'},
 {rx:/\b(?:the\s+)?((?:beach|country|summer|lake|farm)\s+)?(house|home|apartment|farm|car|company)\s+(?:of\s+)?(my|his|her|our|your|their)\s+(father-in-law|mother-in-law|brother-in-law|sister-in-law|father|mother|dad|mom|brother|sister|friend|grandmother|grandfather|grandma|grandpa|uncle|aunt|cousin|boss|wife|husband|son|daughter|parents|grandparents|friends)\b/gi,
  to:(m,adj,n,pos,who)=>pos+' '+who+(/s$/.test(who)?"'":"'s")+' '+(adj||'')+n,type:'gramática',why:'“A casa do meu sogro” em inglês usa o possessivo ’s antes da coisa: my father-in-law’s house (não “house my father-in-law”).'},
 {rx:/\b(to)\s+know(?=\s+(?:[A-Z]|the\s+[A-Z]|(?:a\s+|new\s+|other\s+|more\s+|many\s+)*(?:country|countries|city|cities|place|places|beach|beaches|museum|museums|island|islands)\b))/g,to:'$1 visit',type:'vocabulário',why:'“Conhecer um lugar” é visit (I want to visit London). “Know” é conhecer uma pessoa ou saber algo.'},
 {rx:/\bpretend(s|ed|ing)?\s+to\b/gi,to:(m,s)=>'plan'+(s==='ed'?'ned':s==='ing'?'ning':s||'')+' to',type:'vocabulário',why:'Falso cognato: “pretend” = fingir. “Pretendo viajar” = I plan to travel / I intend to travel.'},
 {rx:/\b(lose|loses|lost|losing)\s+(the|my|our|his|her)\s+(bus|flight|plane|train|connection|meeting)\b/gi,to:(m,v,d,n)=>({lose:'miss',loses:'misses',lost:'missed',losing:'missing'})[v.toLowerCase()]+' '+d+' '+n,type:'vocabulário',why:'“Perder o voo/ônibus” (não chegar a tempo) é miss: I missed the flight. “Lose” é perder um objeto.'},
 {rx:/\bassist(s|ed|ing)?\s+(?:to\s+)?((?:a|the)\s+)?(movie|movies|film|films|game|match|tv|series|show|soccer|football|class)\b/gi,to:(m,s,d,n)=>'watch'+(s==='ed'?'ed':s==='ing'?'ing':s==='s'?'es':'')+' '+(d||'')+n,type:'vocabulário',why:'Falso cognato: “assistir” TV/filme é watch. “Assist” = ajudar.'},
 {rx:/\bmarried with\b/gi,to:'married to',type:'gramática',why:'Casado com = married to.'},
 {rx:/\b(dream|dreams|dreamed|dreamt)\s+with\b/gi,to:'$1 about',type:'gramática',why:'Sonhar com = dream about (ou dream of).'},
 {rx:/\b(think|thinks|thought|thinking)\s+in\s+(you|him|her|it|this|that|them|my|your)\b/gi,to:'$1 about $2',type:'gramática',why:'Pensar em = think about.'},
 {rx:/\bexplain\s+me\b/gi,to:'explain to me',type:'gramática',why:'Explain pede “to”: explain to me.'},
 {rx:/\bsay\s+me\b/gi,to:'tell me',type:'vocabulário',why:'“Me diga” é tell me. Say não recebe a pessoa direto.'},
 {rx:/\b(stay|stays|stayed|staying)\s+in\s+home\b/gi,to:'$1 at home',type:'gramática',why:'Ficar em casa = stay at home (ou stay home).'},
 {rx:/\b(go|goes|went|going|come|comes|came|arrive|arrived|get|got|return|returned)\s+to\s+(?:the\s+)?home\b/gi,to:'$1 home',type:'gramática',why:'Com home não se usa “to”: go home, arrive home.'},
 {rx:/\bin the next (week|month|year|summer|winter|weekend)\b/gi,to:'next $1',type:'gramática',why:'Para futuro use só “next”: next year (sem “in the”).'},
 {rx:/\bsince\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|several)\s+(years|months|weeks|days|hours)\b/gi,to:'for $1 $2',type:'gramática',why:'Duração (“há 5 anos”) usa for: for 5 years. Since é para o ponto de início (since 2020).'},
 {rx:/\bmake\s+(a\s+|some\s+)?questions?\b/gi,to:m=>/questions$/i.test(m)?'ask questions':'ask a question',type:'vocabulário',why:'Fazer uma pergunta = ask a question.'},
 {rx:/\bthere\s+(have|has)\b/gi,to:'there are',type:'gramática',why:'“Tem/há” (existir) é there is / there are, não “there have”.'},
 {rx:/\b(everyday)(?=\s*[.!?,]|\s*$)/gi,to:'every day',type:'ortografia',why:'Como advérbio (todo dia) são duas palavras: every day. “Everyday” junto é adjetivo (everyday life).'},
 {rx:/\bmore\s+(big|small|cheap|fast|easy|nice|old|young|long|short|hot|cold|happy|busy)\b/gi,to:(m,a)=>({big:'bigger',small:'smaller',cheap:'cheaper',fast:'faster',easy:'easier',nice:'nicer',old:'older',young:'younger',long:'longer',short:'shorter',hot:'hotter',cold:'colder',happy:'happier',busy:'busier'})[a.toLowerCase()],type:'gramática',why:'Adjetivos curtos fazem comparativo com -er: bigger, cheaper (sem “more”).'},
 {rx:/\b(I|you|we|they)\s+(?:is|are|am)\s+(\d+)\s+years\b(?!\s+old)/gi,to:m=>m+' old',type:'gramática',why:'Idade: I am 30 years old.'},
 {rx:/\b(was|were|am|is|are)\s+(?:in\s+)?(?:the\s+)?(beach|airport|mall|office|gym)\b/gi,to:(m,v,p)=>v+' at the '+p,type:'gramática',test:m=>!/\b(in|at) the\b/i.test(m),why:'Estar num lugar como a praia ou o escritório: at the beach, at the office.'}
];

/* ---------- utilidades ---------- */
const PF_W=/[\p{L}][\p{L}'’-]*|\d+/gu;
function pfIssue(o){return Object.assign({sev:'erro'},o)}
function pfSentences(t){return t.split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>(s.match(/[\p{L}]+/gu)||[]).length>=2)}
function pfNeedCount(q){
  const m=String(q||'').toLowerCase().match(/\b(\d+|uma|duas|dois|três|tres|quatro|cinco)\s+(frases|perguntas|frase|pergunta)\b/);
  if(!m)return 0;
  return ({uma:1,duas:2,dois:2,'três':3,tres:3,quatro:4,cinco:5})[m[1]]||+m[1]||0;
}
const PF_FUT=/\b(want|wants|would like|'d like|wanna|going to|gonna|will|'ll|plan|plans|planning|hope|hopes|dream|dreams|wish|wishes|intend|next|someday|one day)\b/i;
const PF_PASTW=/\b(was|were|went|did|had|visited|traveled|travelled|stayed|liked|loved|enjoyed|saw|met|ate|took|spent|yesterday|ago|last)\b/i;

/* ---------- correção principal ---------- */
function professor(ex,raw){
  const t0=String(raw||'').replace(/[’`]/g,"'").replace(/\s+/g,' ').trim();
  const issues=[];let s=t0;
  const covered=new Set();     // palavras (minúsculas) já explicadas
  const cover=x=>String(x||'').toLowerCase().match(/[\p{L}']+/gu)?.forEach(w=>covered.add(w));
  if(!t0)return {issues:[pfIssue({type:'tarefa',wrong:'',right:'',why:'Resposta em branco.'})],corrected:'',orig:'',score:0,errors:1,minors:0,taskOk:false};

  // 1) português: lugares e palavras
  Object.keys(PF_PT_PLACES).sort((a,b)=>b.length-a.length).forEach(pt=>{
    const rx=new RegExp('(?<![\\p{L}])'+pt.replace(/ /g,'\\s+')+'(?![\\p{L}])','giu');
    s=s.replace(rx,m=>{issues.push(pfIssue({type:'português',wrong:m,right:PF_PT_PLACES[pt],why:'“'+m+'” é português. Em inglês: '+PF_PT_PLACES[pt]+'. Nomes de países e cidades também mudam!'}));cover(m);return PF_PT_PLACES[pt]});
  });
  s=s.replace(PF_W,w=>{
    const lw=w.toLowerCase();
    if(covered.has(lw))return w;
    const en=PF_PT_WORDS[lw];
    const accent=/[à-öø-ÿ]/i.test(w)&&!pfKnown(w.normalize('NFD').replace(/[̀-ͯ]/g,''));
    if((en!==undefined&&en)||accent){
      const right=en?en.split(' / ')[0]:'';
      issues.push(pfIssue({type:'português',wrong:w,right,why:'“'+w+'” é português.'+(en?' Em inglês: '+en+'.':' Escreva a palavra em inglês.')}));cover(w);
      return right||w;
    }
    return w;
  });

  // 2) trocas típicas
  PF_CONF.forEach(c=>{
    s=s.replace(c.rx,(...a)=>{
      const m=a[0],groups=a.slice(1,-2);
      if(c.test&&!c.test(m,...groups))return m;
      const rep=typeof c.to==='function'?c.to(m,...groups):c.to.replace(/\$(\d)/g,(x,k)=>groups[k-1]||'');
      if(!rep||rep.toLowerCase()===m.toLowerCase())return m;
      const r2=pfCase(m,rep);
      issues.push(pfIssue({type:c.type,sev:c.sev||'erro',wrong:m,right:r2,why:c.why}));cover(m);
      return r2;
    });
  });

  // 3) regras de gramática do app
  if(typeof RULES!=='undefined')RULES.forEach(r=>{
    const hit=r[0] instanceof RegExp?r[0].test(s):r[0](s);
    if(!hit||!r[4])return;
    const before=s,after=r[4](s);
    if(after===before)return;
    const m=r[0] instanceof RegExp?(before.match(r[0])||[''])[0]:pfDiffSpan(before,after)[0];
    const rep=r[0] instanceof RegExp?pfDiffSpan(before,after)[1]:pfDiffSpan(before,after)[1];
    issues.push(pfIssue({type:'gramática',wrong:m||pfDiffSpan(before,after)[0],right:rep,why:r[2]}));cover(m);
    s=after;
  });

  // 4) ortografia
  let sentStart=true;
  s=s.replace(/[\p{L}][\p{L}'’-]*|\d+|[.!?]/gu,w=>{
    if(/^[.!?]$/.test(w)){sentStart=true;return w}
    const wasStart=sentStart;sentStart=false;
    const lw=w.toLowerCase();
    if(covered.has(lw)||pfKnown(w))return w;
    if(/^[A-Z]/.test(w)&&!wasStart)return w;       // nome próprio no meio da frase
    if(/^[A-Z][a-z]+$/.test(w)&&wasStart&&/^\s*(is|was|has|and|works|lives|likes|said|says|'s|,)/i.test(s.slice(s.indexOf(w)+w.length)))return w;
    const sug=pfSuggest(w.replace(/['’]s$/,''));
    issues.push(pfIssue({type:'ortografia',wrong:w,right:sug?pfCase(w,sug):'',why:sug?'Palavra escrita errado. O certo é “'+sug+'”.':'Essa palavra não existe em inglês. Confira a grafia.'}));
    cover(w);
    return sug?pfCase(w,sug)+(/['’]s$/.test(w)?"'s":''):w;
  });

  // 5) frase sem sujeito depois de “and” com o tempo trocado (…was to London and travel to…)
  s=s.replace(/\b(and|but|then)\s+(travel|go|visit|stay|eat|see|meet|work|walk|swim|play|buy|take|have|come|spend|enjoy|drive|fly)\b/gi,(m,c,v,off,str)=>{
    const before=str.slice(0,off);
    if(!PF_PASTW.test(before)||/\b(will|want|wants|would|going|to|can|could|should|must|did)\s*$/i.test(before.trim().split(/\s+/).slice(-1)[0]||''))return m;
    if(PF_FUT.test(before.split(/[.!?]/).pop()))return m;
    const subj=/\b(we|our)\b/i.test(before)?'we':'I';
    const rep=c+' '+subj+' '+(PF_PAST[v.toLowerCase()]||v);
    issues.push(pfIssue({type:'gramática',wrong:m,right:rep,why:'Depois de “and”, a nova ação precisa de sujeito (I, we…) e do mesmo tempo verbal da frase (passado): “… and I traveled to …”.'}));
    return rep;
  });

  // 6) nomes de lugares em minúscula
  s=s.replace(/[\p{L}]+/gu,w=>{
    if(PF_PLACE.has(w)&&w===w.toLowerCase()){const C=w.charAt(0).toUpperCase()+w.slice(1);issues.push(pfIssue({type:'pontuação',sev:'leve',wrong:w,right:C,why:'Nomes de países, cidades e dias começam com letra maiúscula.'}));return C}
    return w;
  });

  // 7) a questão foi atendida?
  const need=ex&&ex.need||[];
  const futQ=/\b(quer|gostaria|vai|pretende|planeja|sonha|deseja)\b[^.]*\b(fazer|ir|visitar|conhecer|viajar)\b|\bpróxim|\bfutur/i.test(ex&&ex.q||'');
  let taskOk=true;
  if(futQ&&!PF_FUT.test(s)){
    taskOk=false;
    const past=PF_PASTW.test(s);
    issues.push(pfIssue({type:'tarefa',wrong:'',right:'',why:past
      ?'A questão pede algo que você QUER fazer (futuro/desejo), mas você escreveu no passado (was, went…), sobre algo que já fez. Use I want to…, I would like to… ou I am going to…'
      :'A questão pede algo que você QUER fazer. Use I want to…, I would like to… ou I am going to…'}));
  }
  need.forEach(n=>{if(!n.rx.test(s)&&!(futQ&&!taskOk&&/want|would like|going/i.test(n.tip))){taskOk=false;issues.push(pfIssue({type:'tarefa',wrong:'',right:'',why:'Faltou o que a questão pede: '+n.tip+'.'}))}});
  const words=(s.match(/[\p{L}']+/gu)||[]).length;
  const minW=ex&&ex.min!=null?ex.min:4;if(words<minW){taskOk=false;issues.push(pfIssue({type:'tarefa',wrong:'',right:'',why:'Resposta curta demais para o que foi pedido (mínimo de '+minW+' palavras).'}))}
  const nNeed=pfNeedCount(ex&&ex.q),endP=/[.!?]$/.test(s.trim());
  const nHave=pfSentences(endP?s:s+'.').length;
  if(nNeed>1&&nHave<nNeed){
    issues.push(pfIssue({type:'tarefa',wrong:'',right:'',why:'A questão pede '+nNeed+' frases e você escreveu '+nHave+'. Separe as ideias com ponto final: cada frase com sujeito + verbo.'}));
    taskOk=false;
  }
  if(!/[.!?]/.test(s.slice(0,-1))&&words>22)issues.push(pfIssue({type:'pontuação',sev:'leve',wrong:'',right:'',why:'Frase muito longa sem pontuação. Divida em frases menores.'}));

  // 8) maiúsculas e pontuação
  s=s.replace(/\bi\b(?!['’]?[a-z]{3})/g,(m,off,str)=>{issues.find(x=>x.wrong==='i')||issues.push(pfIssue({type:'pontuação',sev:'leve',wrong:'i',right:'I',why:'O pronome “I” (eu) é sempre maiúsculo.'}));return 'I'});
  s=s.replace(/\bi'(m|ll|ve|d)\b/g,(m,x)=>"I'"+x);
  s=s.replace(/\b(\w+)\s+\1\b/gi,(m,w)=>{if(/^(that|had|very|so|bye|ha|no)$/i.test(w))return m;issues.push(pfIssue({type:'pontuação',sev:'leve',wrong:m,right:w,why:'Palavra repetida.'}));return w});
  s=s.replace(/\s+([,.!?])/g,'$1').replace(/([,.!?])(?=[A-Za-z])/g,'$1 ');
  let firstLow=false;
  s=s.replace(/(^|[.!?]\s+)([a-z])/g,(m,a,b)=>{firstLow=true;return a+b.toUpperCase()});
  if(firstLow)issues.push(pfIssue({type:'pontuação',sev:'leve',wrong:'',right:'',why:'Toda frase começa com letra maiúscula.'}));
  if(!/[.!?]$/.test(s)){issues.push(pfIssue({type:'pontuação',sev:'leve',wrong:'',right:'',why:'Termine a frase com ponto final (ou “?” se for pergunta).'}));s+=/^(do|does|did|are|is|can|what|where|when|who|why|how|will|would)\b/i.test(s)?'?':'.'}

  // ordena pela posição no texto (tarefa e pontuação no fim)
  const low=t0.toLowerCase();
  issues.forEach((x,k)=>{const p=x.wrong?low.indexOf(x.wrong.toLowerCase()):-1;x._o=(x.type==='tarefa'?2e6:x.wrong&&p>=0?p:1e6)+k/100});
  issues.sort((a,b)=>a._o-b._o);
  // nota
  const W={'ortografia':12,'português':20,'vocabulário':15,'gramática':15,'tarefa':25,'pontuação':4};
  let score=100;issues.forEach(i=>{score-=i.sev==='leve'?4:(W[i.type]||12)});
  score=Math.max(0,Math.min(100,score));
  const errors=issues.filter(i=>i.sev!=='leve').length,minors=issues.length-errors;
  return {issues,corrected:s,orig:t0,score,errors,minors,taskOk};
}
function pfDiffSpan(a,b){
  let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;
  let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;
  // expande para palavras inteiras
  let s=i;while(s>0&&/\S/.test(a[s-1]))s--;
  let ea=a.length-j,eb=b.length-j;while(ea<a.length&&/\S/.test(a[ea])){ea++;eb++}
  return [a.slice(s,ea).trim(),b.slice(s,eb).trim()];
}
/* só ortografia e português (para tradução e listening) */
function pfSpell(raw){
  const r=professor({q:'',min:0},raw);
  r.issues=r.issues.filter(i=>(i.type==='ortografia'||i.type==='português'||i.type==='vocabulário')&&i.wrong);
  r.errors=r.issues.filter(i=>i.sev!=='leve').length;
  return r;
}
/* nota final do exercício de escrita */
function pfPts(pf){return pf.errors===0?(pf.score>=85?1:.5):pf.score>=55&&pf.taskOk?.5:0}

/* ---------- junta a correção da IA ---------- */
function pfMergeAI(pf,d){
  if(!d)return pf;
  const seen=new Set(pf.issues.map(i=>(i.wrong||'').toLowerCase()).filter(Boolean));
  (d.errors||[]).forEach(e=>{
    const w=String(e.wrong||'').trim();if(w&&seen.has(w.toLowerCase()))return;
    if(!w&&!e.why)return;
    const ty=['ortografia','vocabulário','gramática','português','tarefa','pontuação'].includes(e.type)?e.type:'gramática';
    pf.issues.push(pfIssue({type:ty,sev:ty==='pontuação'?'leve':'erro',wrong:w,right:String(e.right||''),why:String(e.why||''),ai:true}));
    if(w)seen.add(w.toLowerCase());
  });
  if(d.corrected)pf.corrected=d.corrected;
  pf.errors=pf.issues.filter(i=>i.sev!=='leve').length;pf.minors=pf.issues.length-pf.errors;
  if(pf.issues.some(i=>i.type==='tarefa'&&i.ai))pf.taskOk=false;
  pf.score=Math.min(pf.score,Number.isFinite(+d.score)?+d.score:100);
  return pf;
}

/* ---------- visual: texto marcado, lista de erros e frase certa ---------- */
function pfTok(s){return String(s||'').match(/\S+/g)||[]}
function pfMarked(a,b){
  const A=pfTok(a),B=pfTok(b),n=A.length,m=B.length;
  const norm=x=>x.toLowerCase().replace(/[.,!?;:]+$/,'');
  const dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=norm(A[i])===norm(B[j])?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const out=[];let i=0,j=0,del=[],ins=[];
  const flush=()=>{if(del.length)out.push(`<del class="pf-del">${esc(del.join(' '))}</del>`);if(ins.length)out.push(`<ins class="pf-ins">${esc(ins.join(' '))}</ins>`);del=[];ins=[]};
  while(i<n&&j<m){
    if(norm(A[i])===norm(B[j])){flush();out.push(A[i]===B[j]?esc(A[i]):`<span class="pf-fix" title="${esc(B[j])}">${esc(A[i])}<sup>→${esc(B[j])}</sup></span>`);i++;j++}
    else if(dp[i+1][j]>=dp[i][j+1])del.push(A[i++]);else ins.push(B[j++]);
  }
  while(i<n)del.push(A[i++]);while(j<m)ins.push(B[j++]);flush();
  return out.join(' ');
}
function pfCard(ex,inp,g){
  const pf=g.pf;if(!pf)return '';
  const errs=pf.issues.filter(i=>i.sev!=='leve'),lev=pf.issues.filter(i=>i.sev==='leve');
  const li=i=>`<li><span class="pf-tag ${i.sev==='leve'?'lv':''}">${esc(i.type)}</span> ${i.wrong?`<del class="pf-del">${esc(i.wrong)}</del>`:''}${i.wrong&&i.right?' → ':''}${i.right?`<ins class="pf-ins">${esc(i.right)}</ins>`:''}${i.wrong||i.right?'<br>':''}<span class="pf-why">${esc(i.why)}</span></li>`;
  const same=pf.corrected.replace(/[.!?]$/,'').toLowerCase()===pf.orig.replace(/[.!?]$/,'').toLowerCase();
  const taskIss=errs.filter(i=>i.type==='tarefa');
  return `<div class="pf">
   <div class="pf-score"><b>${pf.score}</b><span>/100</span><em>${errs.length?errs.length+' erro'+(errs.length>1?'s':''):'sem erros'}${lev.length?' · '+lev.length+' detalhe'+(lev.length>1?'s':''):''}</em>${g.ai?'<i>✨ IA + professor</i>':''}</div>
   <div class="cstep"><b>Onde está o erro</b><div class="pf-txt">${same?esc(pf.orig):pfMarked(pf.orig,pf.corrected)}</div></div>
   ${errs.length?`<div class="cstep"><b>Erros (${errs.length})</b><ol class="pf-list">${errs.map(li).join('')}</ol></div>`:`<div class="cstep"><b>Erros</b><div>Nenhum erro de inglês. 👏</div></div>`}
   ${lev.length?`<div class="cstep"><b>Detalhes</b><ul class="pf-list">${lev.map(li).join('')}</ul></div>`:''}
   <div class="cstep"><b>${same?'Sua frase':'Sua frase reescrita certa'}</b><div class="pf-ok">${esc(pf.corrected)} <button class="sp" data-say="${esc(pf.corrected)}">🔊</button></div></div>
   ${taskIss.length||!g.pts||g.pts<1?`<div class="cstep"><b>Modelo de resposta</b><div>${esc(ex.m||g.ans||'')} <button class="sp" data-say="${esc(ex.m||g.ans||'')}">🔊</button></div></div>`:`<div class="cstep"><b>Outro jeito de dizer</b><div>${esc(ex.m||'')}</div></div>`}
   ${g.ai&&g.ai.rule?`<div class="cstep"><b>Regra</b><div>${esc(g.ai.rule)}</div></div>`:''}
   ${g.ai&&(g.ai.examples||[]).length?`<div class="cstep"><b>Exemplos</b><ul>${g.ai.examples.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  </div>`;
}
/* bloco de ortografia para tradução e listening */
function pfSpellBlock(g){
  const pf=g.pf;if(!pf||!pf.issues.length)return '';
  return `<div class="cstep"><b>Erros de digitação (${pf.issues.length})</b><ol class="pf-list">${pf.issues.map(i=>`<li><del class="pf-del">${esc(i.wrong)}</del>${i.right?` → <ins class="pf-ins">${esc(i.right)}</ins>`:''}<br><span class="pf-why">${esc(i.why)}</span></li>`).join('')}</ol></div>`;
}
(function(){
  const st=document.createElement('style');
  st.textContent=`.pf-del{color:var(--bad);background:var(--badbg);text-decoration:line-through;text-decoration-thickness:2px;padding:0 3px;border-radius:4px}
.pf-ins{color:var(--ok);background:var(--okbg);text-decoration:none;font-weight:800;padding:0 3px;border-radius:4px}
.pf-fix{color:var(--warn);font-weight:700}.pf-fix sup{color:var(--ok);font-size:.7em;margin-left:2px}
.pf-txt{line-height:1.9;font-size:16px}
.pf-ok{font-size:17px;font-weight:700;color:var(--txt);line-height:1.5}
.pf-list{margin:4px 0 0;padding-left:20px}.pf-list li{margin:7px 0;line-height:1.45}
.pf-why{color:var(--mut);font-size:14px}
.pf-tag{display:inline-block;font-family:var(--mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;padding:1px 6px;border-radius:4px;border:1px solid var(--bad);color:var(--bad);margin-right:4px;vertical-align:1px}
.pf-tag.lv{border-color:var(--warn);color:var(--warn)}
.pf-score{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:4px 0 2px}.pf-score b{font-size:30px;font-weight:900;font-family:var(--mono)}.pf-score span{color:var(--mut)}.pf-score em{font-style:normal;color:var(--mut);font-size:13px;margin-left:6px}.pf-score i{font-style:normal;font-size:12px;color:var(--acc);margin-left:auto}`;
  document.head.appendChild(st);
})();
