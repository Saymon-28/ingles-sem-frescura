/* ============================================================
   EXTRAS 3 (v29): prova de nível · cartões de frota ·
   gravar e comparar · resumo semanal
   ============================================================ */

/* ---------- PROVA DE NÍVEL (30 min) ---------- */
let EXAM=null;
function examPool(){
  const by={A1:[],A2:[],B1:[]};
  Object.values(LESSONS).forEach(L=>{if(L.review)return;L.blocks.forEach(b=>(b.ex||[]).forEach(e=>{
    if(e.diag||!['mc','fill','order','tr','listen','lq'].includes(e.t))return;
    const lv=e.lv||L.lv||'A1';(by[lv]||by.A1).push(e)}))});
  return by;
}
function examBuild(){
  const by=examPool(),q=[];
  [['A1',8],['A2',10],['B1',12]].forEach(([lv,n],i)=>{
    seedShuffle(by[lv],Date.now()%99991+i).slice(0,n).forEach(e=>q.push(Object.assign({},e,{inTest:true,lv})))});
  return q;
}
function examStart(){
  if(!canStudyToday())return restScreen(curso,examStart);
  const q=examBuild();if(q.length<20){toast('Conteúdo insuficiente para a prova.');return curso()}
  EXAM={q,i:0,res:[],end:Date.now()+30*60000,t:null};
  LP={n:0,L:{n:0,blocks:[]},bi:0,queue:q,ei:0,total:q.length,base:0,fails:0,seen:{},drill:()=>{examAbort();curso()}};
  tickOn();examNext();
}
function examAbort(){if(EXAM&&EXAM.t)clearInterval(EXAM.t);EXAM=null}
function examNext(){
  if(!EXAM)return;
  if(EXAM.i>=EXAM.q.length||Date.now()>=EXAM.end)return examFinish();
  const ex=EXAM.q[EXAM.i];LP.ei=EXAM.i;
  exView(ex,{mode:'exam',head:`<div class="q-top"><button class="x" id="lx">✕</button><div class="bar"><i style="width:${EXAM.i/EXAM.q.length*100}%"></i></div><span class="chip" id="exclk">⏱ --:--</span></div>`,label:`Prova de nível ${EXAM.i+1}/${EXAM.q.length}`,onsubmit:inp=>{
    if(!EXAM||EXAM.q[EXAM.i]!==ex)return;
    const g=gradeEx(ex,inp);recordEx(ex,g);EXAM.res.push({ex,inp,g});EXAM.i++;examNext();
  }});
  const clk=()=>{const e=$('#exclk');if(!e||!EXAM)return;const s=Math.max(0,Math.round((EXAM.end-Date.now())/1000));e.textContent='⏱ '+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(s<=0){clearInterval(EXAM.t);examFinish()}};
  if(EXAM.t)clearInterval(EXAM.t);EXAM.t=setInterval(clk,1000);clk();
}
function examFinish(){
  if(!EXAM)return;clearInterval(EXAM.t);
  const E=EXAM;EXAM=null;LP=null;
  const lv={A1:[0,0],A2:[0,0],B1:[0,0]};E.res.forEach(r=>{const o=lv[r.ex.lv]||lv.A1;o[0]++;o[1]+=r.g.pts});
  const pc=k=>lv[k][0]?Math.round(lv[k][1]/lv[k][0]*100):0;
  const tot=E.res.reduce((a,r)=>a+r.g.pts,0),n=E.q.length,all=Math.round(tot/n*100);
  const a1=pc('A1'),a2=pc('A2'),b1=pc('B1');
  let est,msg;
  if(a1<60){est='pré-A1';msg='A base ainda precisa de reforço. Refaça as aulas 1 a 7 e use o painel de erros.'}
  else if(a2<60){est='A1';msg='Você domina o básico. O foco agora é passado, pedidos e preposições (dias 8 a 21).'}
  else if(b1<60){est='A2';msg='Bom nível de sobrevivência. Faltam estruturas do B1: Present Perfect, condicionais e conectores.'}
  else if(b1<85){est='B1 (inicial)';msg='Você já se vira em situações de trabalho e viagem. Pratique conversa e escrita para consolidar.'}
  else{est='B1 sólido';msg='Excelente resultado no B1. Para afirmar B2 seria preciso medir também conteúdo de B2, que o curso ainda não cobre.'}
  const c=CS();if(!c.exams)c.exams=[];c.exams.push({d:today(),all,a1,a2,b1,est});save();
  view='lesson';
  full(`<div class="res"><div class="big">🎯</div><h2>Nível estimado: ${est}</h2><p class="mut" style="max-width:430px;margin:8px auto">${msg}</p></div>
   <div class="card2">${[['A1',a1],['A2',a2],['B1',b1]].map(([k,p])=>`<div class="mission"><span style="min-width:48px"><b>${k}</b></span><div class="bar ${p>=70?'g':''}"><i style="width:${p}%"></i></div><span>${p}%</span></div>`).join('')}
   <p class="mut small" style="margin:8px 0 0">${n} questões em ${Math.min(30,Math.round((30*60-Math.max(0,(E.end-Date.now())/1000))/60))} min · acerto geral ${all}%.</p></div>
   <p class="mut small" style="margin:10px 4px">Estimativa a partir das questões do próprio curso (A1 a B1). Não substitui uma prova oficial como TOEFL ou IELTS. Para esses exames, use esta nota como referência de preparo.</p>
   ${(c.exams.length>1)?`<div class="sec">Provas anteriores</div><div class="card2" style="padding:4px 14px">${c.exams.slice(-5,-1).reverse().map(x=>`<div class="mission"><span class="mut" style="min-width:60px">${dd(x.d)}</span><span style="flex:1">${esc(x.est)}</span><span>${x.all}%</span></div>`).join('')}</div>`:''}
   <div style="display:grid;gap:10px;margin-top:14px"><button class="btn sec2" id="bk">Voltar ao curso</button></div>`);
  $('#bk').onclick=curso;
}

/* ---------- CARTÕES DE FROTA ---------- */
const FLEET=[
 ['fleet','frota','fliit','Our fleet has fifty trucks.'],['vehicle','veículo','VI-i-kol','Each vehicle has a tracker.'],['driver','motorista','DRÁI-ver','The driver is on the road.'],['route','rota','rut','The route avoids traffic.'],
 ['tracking','rastreamento','TRÉ-king','Real-time tracking is active.'],['tracker','rastreador','TRÉ-ker','Install a tracker in each truck.'],['telemetry','telemetria','te-LÉ-me-tri','Telemetry data arrives every minute.'],['sensor','sensor','SÉN-sor','The sensor measures fuel.'],
 ['alert','alerta','a-LÉRT','You will receive an alert.'],['speeding','excesso de velocidade','SPI-ding','Speeding alerts reduce accidents.'],['idling','motor parado ligado','AI-dling','Idling wastes fuel.'],['harsh braking','frenagem brusca','rárch BRÊI-king','Harsh braking increases wear.'],
 ['fuel consumption','consumo de combustível','FIU-el kon-SÂMP-shen','Fuel consumption fell by ten percent.'],['mileage','quilometragem','MAI-lidj','The mileage is high.'],['maintenance','manutenção','MÊIN-te-nens','Maintenance is due next week.'],['breakdown','pane','BRÊIK-daun','A breakdown stopped the truck.'],
 ['downtime','tempo parado','DAUN-taim','We want to reduce downtime.'],['dispatch','despacho','dis-PÁTCH','Dispatch sends the nearest driver.'],['delivery','entrega','di-LI-ve-ri','The delivery is on time.'],['on time','no horário','on táim','We are always on time.'],
 ['delay','atraso','di-LÊI','There is a delay on the highway.'],['geofence','cerca virtual','JI-ou-fens','A geofence alerts you at the border.'],['dashboard','painel','DÉSH-bord','The dashboard shows all vehicles.'],['report','relatório','ri-PÓRT','Download the monthly report.'],
 ['cost per kilometer','custo por quilômetro','kóst pér ki-LÓ-mi-ter','Cost per kilometer is down.'],['load','carga','lôud','The load is ten tons.'],['cargo','mercadoria','KÁR-gou','The cargo is secure.'],['warehouse','armazém','UÉR-haus','Unload at the warehouse.'],
 ['fleet manager','gestor de frota','fliit MÉ-ni-djer','The fleet manager approves routes.'],['tire pressure','pressão dos pneus','TÁI-er PRÉ-sher','Check the tire pressure daily.'],['engine hours','horas de motor','ÉN-djin áuers','Engine hours show real use.'],['odometer','hodômetro','o-DÓ-me-ter','Read the odometer at the start.'],
 ['GPS signal','sinal de GPS','djí-pi-és SIG-nal','The GPS signal was lost.'],['real time','tempo real','ril táim','See vehicles in real time.'],['driver behavior','comportamento do motorista','DRÁI-ver bi-HÊI-vior','Driver behavior affects costs.'],['safety score','nota de segurança','SÊIF-ti skór','His safety score is ninety.'],
 ['preventive maintenance','manutenção preventiva','pri-VÉN-tiv MÊIN-te-nens','Preventive maintenance saves money.'],['service interval','intervalo de revisão','SÉR-vis IN-ter-val','The service interval is ten thousand kilometers.'],['installation','instalação','ins-ta-LÊI-shen','Installation takes one hour.'],['subscription','assinatura','sab-SCRIP-shen','The subscription is monthly.'],
 ['return on investment','retorno do investimento','ri-TÉRN on in-VÉST-ment','The return on investment is six months.'],['savings','economia','SÊI-vings','Annual savings are significant.'],['compliance','conformidade','kom-PLÁI-ens','Compliance with the law is required.'],['theft','roubo','théft','The system helps prevent theft.']
];
function fleetScreen(){
  const c=CS();
  const known=FLEET.filter(f=>c.items['fleet:'+f[0]]),due=srsDue().filter(([id])=>id.startsWith('fleet:')).length;
  shell(`<button class="back" id="b">← Laboratório</button><div class="top"><h2>📇 Cartões de frota</h2></div>
  <div class="card2"><p class="mut small" style="margin:0 0 10px">${FLEET.length} termos de telemetria e gestão de frotas. Os que você erra voltam na revisão espaçada (1, 3, 7, 15 e 30 dias), junto com o resto do curso. Funciona sem internet.</p>
  <div class="kpis" style="margin:0"><div class="kpi"><small>Já vistos</small><b>${known.length}/${FLEET.length}</b></div><div class="kpi"><small>Para revisar hoje</small><b>${due}</b></div></div>
  <button class="btn" id="fgo" style="margin-top:12px">Estudar cartões</button></div>`,'conv');
  $('#b').onclick=treinar;$('#fgo').onclick=fleetStudy;
}
function fleetStudy(){
  if(!canStudyToday())return restScreen(fleetScreen,fleetStudy);
  const c=CS(),dueIds=srsDue().map(x=>x[0]).filter(id=>id.startsWith('fleet:'));
  const q=[];
  dueIds.forEach(id=>{const f=FLEET.find(x=>'fleet:'+x[0]===id);if(f)q.push(f)});
  FLEET.filter(f=>!c.items['fleet:'+f[0]]).slice(0,Math.max(0,10-q.length)).forEach(f=>q.push(f));
  if(!q.length){toast('Nada para revisar hoje. Volte amanhã!');return fleetScreen()}
  let i=0,ok=0;
  const card=()=>{
    if(i>=q.length){view='lesson';full(`<div class="res"><div class="big">📇</div><h2>${ok}/${q.length} lembrados</h2><p class="mut">Os que você esqueceu voltam amanhã.</p><div style="display:grid;gap:10px;margin-top:14px"><button class="btn" id="bk">Voltar</button></div></div>`);$('#bk').onclick=fleetScreen;return}
    const f=q[i];view='lesson';
    full(`<div class="q-top"><button class="x" id="x">✕</button><div class="bar"><i style="width:${i/q.length*100}%"></i></div><span class="chip">📇 ${i+1}/${q.length}</span></div>
     <div class="card2" style="text-align:center;padding:26px 16px"><h2 class="word" style="margin:0">${esc(f[0])}<button class="speak" id="sp">🔊</button></h2><div class="mut small" style="margin-top:6px">${esc(f[2])}</div>
      <div id="bk2" style="margin-top:18px"><button class="btn sec2" id="rev">Mostrar o significado</button></div></div>`);
    $('#x').onclick=fleetScreen;
    $('#sp').onclick=()=>speak(f[0],0,1);setTimeout(()=>speak(f[0],0,1),250);
    $('#rev').onclick=()=>{
      $('#bk2').innerHTML=`<div style="font-size:22px;font-weight:800">${esc(f[1])}</div><div style="margin-top:8px">${esc(f[3])} <button class="sp" id="sp2">🔊</button></div>
       <div class="row" style="margin-top:16px"><button class="btn bad" id="no">Esqueci</button><button class="btn ok" id="yes">Lembrei</button></div>`;
      $('#sp2').onclick=()=>speak(f[3],0,1);
      const ans=r=>{const id='fleet:'+f[0];srsAdd(id,{k:'v',en:f[0],pt:f[1],l:0,ex:f[3]});srsAnswer(id,r);if(r)ok++;recordEx({t:'vocr',sk:'vocab',id:'srs:'+id,srs:id,lv:'B1'},{pts:r?1:0});i++;card()};
      $('#yes').onclick=()=>ans(true);$('#no').onclick=()=>ans(false);
    };
  };
  card();
}

/* ---------- GRAVAR E COMPARAR ---------- */
let RECS=null;
function recPhrases(){
  const out=[],c=CS();
  Object.keys(c.lessons).filter(n=>c.lessons[n].done||c.lessons[n].best).map(Number).sort((a,b)=>b-a).forEach(n=>{
    const L=LESSONS[n];if(!L)return;L.blocks.filter(b=>b.k==='speak').forEach(b=>(b.ex||[]).forEach(e=>{if(out.length<14&&e.a&&!out.includes(e.a[0]))out.push(e.a[0])}))});
  if(out.length<4)['Nice to meet you.','I work in fleet management.','Could you send me the report?','Let\'s wrap up. The next steps are clear.'].forEach(x=>out.push(x));
  return out;
}
function recScreen(){
  if(RECS&&RECS.url)try{URL.revokeObjectURL(RECS.url)}catch(e){}
  RECS=null;const ph=recPhrases();
  shell(`<button class="back" id="b">← Laboratório</button><div class="top"><h2>🎚️ Gravar e comparar</h2></div>
  <p class="mut small" style="margin:0 4px 10px">Escolha uma frase, ouça o modelo, grave a sua voz e ouça os dois em sequência. Não depende de internet e a gravação fica só neste aparelho, até você sair da tela.</p>
  <div class="list">${ph.map((p,i)=>`<button class="unit" data-i="${i}"><div class="em">🎙️</div><div style="flex:1"><h3 style="font-size:15px">${esc(p)}</h3></div></button>`).join('')}</div>`,'conv');
  $('#b').onclick=treinar;
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>recRun(ph[+b.dataset.i]));
}
function recRun(phrase){
  const can=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
  shell(`<button class="back" id="b">← Frases</button><div class="top"><h2>🎚️ Comparar</h2></div>
  <div class="card2"><div style="font-size:19px;font-weight:700;margin-bottom:10px">${esc(phrase)}</div>
   <div class="row"><button class="btn sec2 sm" id="pm">🔊 Modelo</button><button class="btn sec2 sm" id="ps">🐢 Devagar</button></div>
   ${can?`<div class="row" style="margin-top:12px"><button class="btn" id="rc">⏺ Gravar</button><button class="btn sec2" id="rp" disabled>▶ Minha voz</button></div>
   <button class="btn sec2" id="cmp" style="margin-top:10px" disabled>🔁 Comparar: modelo e depois eu</button>
   <div id="rs" class="note small" style="margin-top:10px">Toque em Gravar, fale a frase e toque em Parar.</div>`:`<p class="mut small" style="margin:12px 0 0">Este navegador não permite gravar a voz. Atualize o iPhone/navegador ou use o ditado do teclado.</p>`}</div>`,'conv');
  $('#b').onclick=recScreen;
  $('#pm').onclick=()=>speak(phrase,0,1);$('#ps').onclick=()=>speak(phrase,.55,1);
  if(!can)return;
  let mr=null,chunks=[],stream=null,audio=null;
  const playMine=cb=>{if(!RECS||!RECS.url)return;audio=new Audio(RECS.url);audio.onended=()=>cb&&cb();audio.play().catch(()=>toast('Não consegui tocar a gravação.'))};
  $('#rp').onclick=()=>playMine();
  $('#cmp').onclick=()=>{speak(phrase,0,1,{onend:()=>setTimeout(()=>playMine(),400)})};
  $('#rc').onclick=async()=>{
    if(mr&&mr.state==='recording'){mr.stop();return}
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return toast('Microfone bloqueado. Libere nas permissões do navegador.')}
    chunks=[];
    try{mr=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());return toast('Este aparelho não grava neste formato.')}
    mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=()=>{
      stream.getTracks().forEach(t=>t.stop());
      if(RECS&&RECS.url)try{URL.revokeObjectURL(RECS.url)}catch(e){}
      const blob=new Blob(chunks,{type:mr.mimeType||'audio/mp4'});RECS={url:URL.createObjectURL(blob)};
      $('#rc').textContent='⏺ Gravar de novo';$('#rp').disabled=false;$('#cmp').disabled=false;
      $('#rs').textContent='Gravado. Toque em Comparar para ouvir o modelo e depois a sua voz.';
    };
    mr.start();$('#rc').textContent='⏹ Parar';$('#rs').textContent='Gravando… fale agora.';
    setTimeout(()=>{if(mr&&mr.state==='recording')mr.stop()},15000);
  };
}
const _treinar=treinar;
treinar=function(){_treinar();
  const l=app.querySelector('.list');if(!l)return;
  l.insertAdjacentHTML('afterbegin',`<button class="unit" id="t-rec"><div class="em">🎚️</div><div><h3>Gravar e comparar</h3><small>Ouça a sua voz e o modelo, em sequência</small></div></button><button class="unit" id="t-fleet"><div class="em">📇</div><div><h3>Cartões de frota</h3><small>Vocabulário de telemetria e gestão de frotas</small></div></button>`);
  $('#t-rec').onclick=recScreen;$('#t-fleet').onclick=fleetScreen;
};

/* ---------- RESUMO SEMANAL ---------- */
function weekDates(){ // segunda a sábado da semana atual
  const d=new Date(),dow=d.getDay(),mon=new Date(d);mon.setDate(d.getDate()-((dow+6)%7)-(dow===0?0:0));
  if(dow===0)mon.setDate(d.getDate()-6);
  const out=[];for(let i=0;i<6;i++){const x=new Date(mon);x.setDate(mon.getDate()+i);out.push(fmtD(x))}return out;
}
function weekGoal(){return S.wkGoal||5}
function weekStats(){
  const ds=weekDates(),c=CS();
  const full=ds.filter(d=>(c.credit[d]||0)>=90).length,min=ds.reduce((a,d)=>a+(c.credit[d]||0),0);
  return {ds,full,min,studied:ds.filter(d=>(c.credit[d]||0)>0).length};
}
function weekSnap(){
  const key=weekDates()[0],cur=Object.fromEntries(Object.keys(SKN).map(k=>[k,skillPct(k)]));
  if(!S.wkSnap||S.wkSnap.week!==key){if(S.wkSnap)S.wkPrev=S.wkSnap;S.wkSnap={week:key,sk:cur};save()}
  return S.wkPrev;
}
function resumoSemana(){
  const st=weekStats(),prev=weekSnap(),c=CS(),goal=weekGoal();
  const a7=agg(lastDays(7),'course'),errs=Object.entries(c.errs).filter(([k])=>RCD[k]).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const n=nextDay(),WD2=['seg','ter','qua','qui','sex','sáb'];
  const skRows=Object.keys(SKN).map(k=>{const now=skillPct(k),old=prev&&prev.sk?prev.sk[k]:null,dl=(now!=null&&old!=null)?now-old:null;return {k,now,dl}}).filter(x=>x.now!=null);
  const hit=st.full>=goal;
  shell(`<button class="back" id="b">← Início</button><div class="top"><h2>📊 Resumo da semana</h2></div>
  <div class="card2"><div class="kpis" style="margin:0"><div class="kpi"><small>Dias completos (90 min)</small><b>${st.full}/${goal}</b><span class="dl ${hit?'up':'mut'}">${hit?'meta batida 🎉':'meta da semana'}</span></div><div class="kpi"><small>Minutos de aula</small><b>${st.min}</b><span class="dl mut">${st.studied} dias estudados</span></div></div>
   <div style="display:flex;gap:6px;margin-top:12px">${st.ds.map((d,i)=>{const m=c.credit[d]||0;return `<div style="flex:1;text-align:center"><div class="chip" style="display:block;padding:6px 0;${m>=90?'background:var(--ok);color:#000':''}">${m>=90?'✓':m>0?m:'·'}</div><div class="mut small">${WD2[i]}</div></div>`}).join('')}</div></div>
  <div class="sec">Acerto no curso (7 dias)</div><div class="card2"><b style="font-size:22px">${a7.p==null?'—':a7.p+'%'}</b> <span class="mut small">${a7.n} respostas</span></div>
  <div class="sec">Habilidades${prev?' (variação desde a semana passada)':''}</div>
  <div class="card2">${skRows.length?skRows.map(x=>`<div class="mission"><span style="min-width:150px">${SKI[x.k]} ${SKN[x.k]}</span><div class="bar ${x.now>=80?'g':''}"><i style="width:${x.now}%"></i></div><span style="min-width:62px;text-align:right">${x.now}%${x.dl==null?'':` <small class="${x.dl>=0?'up':'dn'}">${x.dl>=0?'▲':'▼'}${Math.abs(x.dl)}</small>`}</span></div>`).join(''):'<p class="mut small" style="margin:6px 0">Faça algumas aulas para eu medir.</p>'}</div>
  <div class="sec">Para reforçar</div>
  <div class="card2">${errs.length?errs.map(([k,v])=>`<div class="ins"><span class="ic">✏️</span><div><b>${esc(RCD[k].n)} <span class="mut">(${v}×)</span></b></div></div>`).join(''):'<p class="mut small" style="margin:6px 0">Nenhum erro registrado ainda.</p>'}</div>
  <div class="sec">Meta da próxima semana</div>
  <div class="card2"><p style="margin:0 0 8px">${n?`Continue do <b>Dia ${n}</b> e feche <b>${goal}</b> dias completos de 90 minutos.`:`Revise e mantenha ${goal} dias de prática.`}</p>
   <div class="mut small" style="margin-bottom:6px">Quantos dias por semana você quer fechar?</div>
   <span class="seg" id="wg">${[3,4,5,6].map(v=>`<button data-v="${v}" class="${goal===v?'on':''}">${v}</button>`).join('')}</span></div>`,'hoje');
  $('#b').onclick=hoje;
  $('#wg').onclick=e=>{const v=+e.target.dataset.v;if(!v)return;S.wkGoal=v;save();resumoSemana()};
}
const _hoje3=hoje;
hoje=function(){_hoje3();
  if(!S.onboarded)return;
  const g=$('#gcurso');if(!g)return;
  const st=weekStats(),goal=weekGoal(),sun=new Date().getDay()===0;
  g.insertAdjacentHTML('afterend',`<button class="card2 msn" id="gwk" style="margin-top:10px;${sun?'border-color:var(--acc2)':''}"><div class="msnh"><span class="lab" style="margin:0">${sun?'📊 Resumo da semana está pronto':'📊 Semana'}</span><span class="chip">${st.full}/${goal} dias</span></div><div class="bar"><i style="width:${Math.min(100,st.full/goal*100)}%"></i></div></button>`);
  $('#gwk').onclick=resumoSemana;
};

/* ---------- entrada da prova no Curso ---------- */
const _curso3=curso;
curso=function(){_curso3();
  const t=$('#gtr');if(!t)return;
  t.insertAdjacentHTML('afterend',`<button class="card2 msn" id="gexam" style="margin-bottom:10px"><div class="msnh"><span class="lab" style="margin:0">Prova de nível</span><span class="chip">⏱ 30 min</span></div><div class="msnt" style="font-size:15px">${(CS().exams&&CS().exams.length)?'Última estimativa: '+esc(CS().exams[CS().exams.length-1].est):'Descubra seu nível (A1 a B1) com 30 questões'}</div></button>`);
  $('#gexam').onclick=()=>{if(confirm('Iniciar a prova de nível? São 30 questões em até 30 minutos, sem correção durante a prova.'))examStart()};
};
