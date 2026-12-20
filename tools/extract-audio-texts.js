// Extrai todos os textos em inglês que o app fala (aulas, diálogos, módulo infantil) para tools/audio-texts.json
// uso: node tools/extract-audio-texts.js   (precisa do playwright)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext()).newPage();
await p.goto('file://'+path.resolve(__dirname,'..','index.html'));await p.waitForSelector('#skp');
const out=await p.evaluate(()=>{
  const norm=t=>String(t).replace('...','').replace(/\s+/g,' ').trim();
  const L=new Set(),D=[];
  const add=t=>{if(typeof t==='string'){t=norm(t);if(t&&/[A-Za-z]/.test(t)&&t.length<400)L.add(t)}};
  for(const d in LESSONS){const ls=LESSONS[d];
    (ls.vocab||[]).forEach(v=>{add(v[0]);add(v[3])});
    (ls.blocks||[]).forEach(bl=>(bl.ex||[]).forEach(e=>{
      if(e.say)add(e.say);if(e.t==='kw'&&e.text)add(e.text);
      if(['listen','speak','order','tr','dict','fill','mc'].includes(e.t)&&Array.isArray(e.a))add(e.a[0]);
      if(e.t==='mc'&&typeof e.a==='string')add(e.a);
      if(e.t==='vocr'&&Array.isArray(e.a))add(e.a[0]);
      if(e.t==='voc'&&e.q)add(e.q);
      if(e.t==='match'&&e.pairs)e.pairs.forEach(p=>add(p[0]));
      if(e.t==='lq'&&e.say)add(e.say);
    }));}
  // diálogos: voz por falante
  const FP=['af_heart','af_nicole','af_sarah'],MP=['am_michael','am_adam','am_eric'];
  Object.keys(FULLS).forEach(id=>{const f=FULLS[id];const keys=Object.keys(f.who||{});
    f.s.forEach(s=>{const k=s[2]||'A';const w=f.who[k]||['','f'];const idx=Math.max(0,keys.indexOf(k));const g=w[1]||'f';
      D.push({voice:(g==='f'?FP:MP)[idx%3],text:norm(s[0])})})});
  // infantil
  try{KU.forEach(u=>{(u.vocab||[]).forEach(w=>add(w.en||w[0]));(u.sents||[]).forEach(s=>add(String(s[0]).replace(/\*/g,'')))})}catch(e){}
  try{KSTORIES.forEach(s=>s.s.forEach(x=>add(x[0])))}catch(e){}
  try{Object.values(KEX).forEach(x=>add(String(x.s).replace(/\*/g,'')))}catch(e){}
  // revisão gramatical (adulto) e descobertas de gramática (infantil)
  try{GMT.forEach(t=>{t.ex.forEach(e=>add(e[0]));[].concat(t.P,t.B,t.T,t.R).forEach(x=>{
    if(x.t==='mc')add(x.a);else if(x.t==='fill')add(x.q.replace('___',x.a[0]));else if(x.t==='order'||x.t==='tr')add(x.a[0])})})}catch(e){}
  try{const full=(q,r)=>q.replace('___',r).replace(/\s*\([^)]*\)/g,'').replace(/\s+/g,' ').trim();
    KGR.forEach(t=>{t.cards.forEach(c=>c.ex.forEach(e=>add(e[0])));t.say.forEach(x=>add(x[0]));t.mc.forEach(x=>add(full(x[0],x[1])));
      t.fill.forEach(x=>add(x[0].replace(/\*/g,'')));t.type.forEach(x=>add(full(x[0],x[1].split('/')[0])));t.order.forEach(x=>add(x[0]))})}catch(e){}
  return {lessons:[...L],dialogs:D};
});
fs.writeFileSync(path.join(__dirname,'audio-texts.json'),JSON.stringify(out));
const chars=[...out.lessons,...out.dialogs.map(d=>d.text)].reduce((a,t)=>a+t.length,0);
console.log('aulas:',out.lessons.length,'| diálogos:',out.dialogs.length,'| caracteres:',chars);
await b.close()})();
