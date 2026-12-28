'use strict';
const $=id=>document.getElementById(id),root=$('root'),rail=$('rail'),modal=$('modal');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics=['Tot el temari','Constitució i drets','Territori i Estatut','Municipi i competències','Alcaldia, Ple i Junta','Procediment administratiu','Forces i cossos de seguretat','Vigilants municipals','Delictes en el càrrec','Detenció','Policia administrativa','Protecció civil','Circulació i sancions','Medi ambient i urbanisme','Assistència i conflictes','Joventut, gent gran i diversitat','Violència de gènere','Dret penal','Detenció de menors','Seguretat ciutadana','Estacionament a Ribes','Reglament de la Guàrdia','Ribes de Freser','Català administratiu'];
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M8 5H4V22H20V5H16M8 3H16V7H8ZM8 14L11 17L16 11','M14 5L18 9M3 20L4 15L17 2L22 7L9 20L3 21ZM13 21H22','M6 3H18V22L12 17L6 22Z','M4 20V12M12 20V4M20 20V8','M4 12H20M14 6L20 12L14 18','M12 3A9 9 0 1 0 12.01 3M12 7V12L16 14','M5 4V21M5 5Q9 2 13 5T21 5V15Q17 18 13 15T5 15','M3 10H7L12 5V19L7 14H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18','M5 12L10 17L20 6','M12 3A9 9 0 1 0 12.01 3M12 11V16M12 7V8'];
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const btn=(label,action,cl='',attrs='')=>`<button class="${cl}" onclick="${action}" ${attrs}>${label}</button>`;
const head=(label,title,right='')=>`<header><div><small>${label}</small><h1>${title}</h1></div>${right}</header>`;
const fmt=n=>Number(n).toLocaleString('ca-ES',{maximumFractionDigits:2}), count=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const bar=(n,total)=>`<div class="bar"><i style="width:${total?100*n/total:0}%"></i></div>`;
const section=t=>`<h2 class="section">${t}</h2>`;
const tile=(n,t,s,a)=>btn(`<span class="badge ${n===2?'sand':''}">${icon(n)}</span><span><strong>${esc(t)}</strong><small>${esc(s)}</small></span>${icon(5)}`,a,'tile');
const shuffle=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const storage='ribes-gm-trainer-v1',blank=()=>({seen:{},stars:[],miss:[],history:[],quiz:null,work:null});
let state=blank(),persistent=true,screen=0,toastId;
try{state=JSON.parse(localStorage.getItem(storage))||state;localStorage.setItem(storage,JSON.stringify(state))}catch{persistent=false}
function save(){try{localStorage.setItem(storage,JSON.stringify(state))}catch{persistent=false;toast('No es pot desar en aquest navegador. Mantén la sessió oberta.')}}
function toast(s){$('toast').textContent=s;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').textContent='',3500)}
function ask(title,body,label,action){
 modal.innerHTML=`<h2>${title}</h2><p>${body}</p><div class="row">${btn('Cancel·la','modal.close()')}${btn(label,'modal.close();'+action,'primary')}</div>`;
 if(modal.showModal)modal.showModal();else if(confirm(title+'\n'+body)){modal.close=()=>{};modal.querySelector('.primary').click()}
}
function mount(n,html,top=true){
 screen=n;window.speechSynthesis?.cancel();
 rail.innerHTML=`<div class="brand"><img src="icon.svg" alt=""><span>Ribes <em>GM</em></span></div><nav>${['Inici','Test','Pràctica','Repàs','Progrés'].map((t,i)=>btn(icon(i)+t,'go('+i+')',i===n?'active':'',i===n?'aria-current="page"':'')).join('')}</nav><footer>Guàrdia Municipal<br>Ribes de Freser · 2026<br><br>Aula no oficial</footer>`;
 root.innerHTML=(!persistent?'<p class="alert">Mode temporal. Les dades es perdran quan tanquis la pàgina.</p>':'')+html;
 if(top)scrollTo(0,0);updateClock()
}
function go(n){[home,()=>state.quiz?quiz():setup(),()=>state.work?editor():cases(),review,progress][n]()}
function landscape(){
 let trees='',seed=1;
 for(let i=0;i<86;i++){seed=seed*16807%2147483647;let x=i*9,h=12+seed%42,y=298-0.18*Math.max(0,x-420)+7*Math.cos(x/31);trees+=`<path transform="translate(${x} ${y}) scale(${h/40})" d="M0 -40L-7 -22H-4L-11 -9H-7L-14 3H14L7 -9H11L4 -22H7Z"/>`}
 return `<svg class="land" preserveAspectRatio="xMaxYMax slice" viewBox="0 0 750 320" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#427776"/><stop offset="1" stop-color="#edd18e"/></linearGradient></defs><path fill="url(#sky)" d="M0 0H750V320H0Z"/><circle fill="#ffdb7d" cx="597" cy="94" r="52"/><path fill="#94ada1" d="M0 200L330 98 359 118 417 65 490 138 539 101 603 152 733 63 750 88V320H0"/><path fill="#568482" d="M0 111L267 199 368 137 420 150 509 63 553 115 573 120 612 162 666 131 750 168V320H0"/><path fill="#e1e9d8" d="M456 115L509 63 553 115 532 101 537 115 509 88 488 118 490 100 472 115Z"/><path fill="#27595e" d="M0 168L279 131 392 199 512 151 558 183 672 103 750 156V320H0"/><path fill="#123d43" d="M0 200L310 152 515 249 661 198 750 152V320H0"/><g fill="#0d3036">${trees}<path d="M0 270L420 289 750 232V320H0Z"/></g><path fill="#5b9892" d="M506 245Q613 252 536 269T680 320H571Q450 290 514 272T506 245"/></svg>`
}
const stats=()=>`<div class="stats">${[[count(Object.keys(state.seen).length),'Preguntes fetes'],[state.miss.length,'Per repassar'],[state.history.filter(r=>r.caseId!=null).length,'Casos resolts']].map(([n,s])=>`<div class="stat card"><small>${s}</small><b>${n}</b></div>`).join('')}</div>`;
function home(){
 let q=state.quiz,w=state.work;
 mount(0,head('Guàrdia Municipal · Convocatòria 2026','Ribes de Freser',btn(icon(10)+' Bases','info()'))+
 `<div class="hero">${landscape()}<div class="eyebrow">${q?'Sessió en curs':'Simulacre · Prova 03'}</div><h2>${q?'Continua el test':'Simulacre<br>d’examen'}</h2><p>${q?answered(q)+' de '+q.ids.length+' respostes':'40 preguntes · 60 minuts · Mínim 20/40'}</p>${btn((q?'Reprèn el test':'Comença el simulacre')+icon(5),q?'quiz()':'startExam()','gold')}</div>`+
 section('Entrenament')+`<div class="grid">${tile(1,'Test a mida',count(BANK.length)+' preguntes · 22 temes i català','setup()')}${tile(2,w?'Continua el supòsit':'Supòsits pràctics',w?CASES[w.id].title:CASES.length+' casos · Redacció en català','go(2)')}${tile(3,'Repàs personal',state.miss.length+' pendents · '+state.stars.length+' desades','review()')}${tile(8,'Entrenament oral','Escolta les preguntes i les opcions','setup(true)')}</div>`+
 section('El teu progrés')+stats()+`<p class="sub">${persistent?'Progrés desat en aquest navegador.':'Sessió temporal.'} Simulador independent de l’Ajuntament.</p>`)
}
function info(){
 mount(0,head('Guia de l’aula','Bases i fonts',btn('Torna','home()'))+`<div class="stack"><article class="card"><h2>Dos exercicis de la convocatòria</h2><p>Test de 40 preguntes en una hora. Cada encert suma 1 punt, cada error resta 0,25 i deixar en blanc val 0. Mínim de 20 sobre 40.</p><p>Un o més casos dins d’una hora, amb possible lectura i aclariments. Mínim de 5 sobre 10. Aquí es practica un cas per sessió.</p><a href="https://ssl4.ddgi.cat/bopV1/pdf/2026/199/202619908789.pdf#page=11" target="_blank" rel="noopener">BOP de Girona · 15/10/2026 · Pàgines 11 i 18–19 ↗</a></article>
 <article class="card"><h2>Com s’ha construït el banc</h2><p>${count(BANK.length)} enunciats agrupats en ${count(new Set(BANK.map(q=>q.family)).size)} famílies. Hi ha exercicis inversos, comparacions, situacions amb dades variables i preguntes de referència. El simulacre prioritza una sola pregunta per família i els 22 temes. El repartiment és didàctic.</p><p>Les preguntes són de pràctica. Contrasta sempre la normativa vigent. Quan s’indica el recull municipal de 2025, el contingut es refereix a aquella edició.</p>
 <p><a href="https://ajribesdefreser.cat/seu-electronica/ordenances/">Normativa municipal per anys</a> · <a href="https://ajribesdefreser.cat/media/sites/96/NORMATIVA-MUNICIPAL-2025-versio-1-3_C.pdf#page=208">Recull 2025</a> · <a href="https://ajribesdefreser.cat/municipi/veinats/">Veïnats</a> · <a href="https://www.boe.es/buscar/legislacion.php">BOE</a> · <a href="https://portaljuridic.gencat.cat/">Portal Jurídic</a></p></article>
 <article class="card"><h2>Correcció i privacitat</h2><p>La rúbrica cerca indicis textuals. Pot passar per alt sinònims, negacions i contradiccions. Revisa cada criteri amb el model abans de donar la nota per bona. El corrector local suggereix canvis concrets de llengua i estil, sense garantir una revisió completa.</p><p>Fes servir dades fictícies. El text es desa al navegador. La lectura en veu alta utilitza la veu disponible al dispositiu, que pot requerir connexió.</p></article></div>`)
}
function setup(audio=false,unit=0){
 mount(1,head('Entrenament','Test a mida')+`<div class="stack card">${state.quiz?'<p class="note">Tens un test en curs. '+btn('Continua','quiz()')+'</p>':''}
 <label>Matèria<select id="unit" onchange="poolSize()">${topics.map((t,i)=>`<option value="${i}" ${unit===i?'selected':''}>${i?i===23?'Extra · ':i+' · ':''}${t}</option>`).join('')}</select></label>
 <div class="grid"><label>Nombre de preguntes<select id="length">${[5,10,20,40,60,100,150].map(n=>`<option ${n===20?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>Correcció<select id="mode"><option value="learn">Pregunta a pregunta</option><option value="end">Al final</option></select></label>
 <label>Temps<select id="limit"><option value="0">Sense límit</option><option value="15">15 minuts</option><option value="30">30 minuts</option><option value="60">60 minuts</option><option value="90">90 minuts</option></select></label>
 <label>Selecció<select id="order" onchange="poolSize()"><option value="mixed">Barreja de formats</option><option value="new">Només inèdites</option><option value="use">Aplicació i criteri</option></select></label></div>
 <label class="row"><input type="checkbox" id="sound" style="width:auto;margin:0" ${audio?'checked':''}> Lectura automàtica en català</label>
 <p id="pool" class="sub"></p>${btn('Inicia el test '+icon(5),'custom()','primary','id="launch"')}</div>`);poolSize()
}
function pool(){
 let u=+$('unit').value,o=$('order').value;
 return BANK.map((_,i)=>i).filter(i=>(u?BANK[i].unit===u:BANK[i].unit!==23)&&(o!=='new'||!state.seen[i])&&(o!=='use'||['Aplicació','Criteri','Cas'].includes(BANK[i].form)))
}
function poolSize(){let l=pool().length;$('pool').textContent=count(l)+' disponibles. Si en demanes més, faràs totes les disponibles. +1 per encert, −0,25 per error.';$('launch').disabled=!l}
function selectIds(list,n,balanced=false){
 let a=shuffle(list),used=new Set(),ids=[];
 function append(i){if(ids.length>=n||used.has(BANK[i].family))return;used.add(BANK[i].family);ids.push(i)}
 if(balanced){const rank=new Map(a.map(i=>[i,Math.random()*(['Aplicació','Criteri','Cas'].includes(BANK[i].form)?1:4)]));a.sort((i,j)=>rank.get(i)-rank.get(j))}
 if(balanced)for(let u=1;u<=22;u++){let k=a.find(i=>BANK[i].unit===u);if(k!=null)append(k)}
 a.forEach(append);
 if(ids.length<n)ids.push(...a.filter(i=>!ids.includes(i)).slice(0,n-ids.length));
 return shuffle(ids)
}
function startExam(){begin(selectIds(BANK.map((_,i)=>i).filter(i=>BANK[i].unit!==23),40,true),60,false,false,true)}
function custom(){begin(selectIds(pool(),+$('length').value),+$('limit').value,$('mode').value==='learn',$('sound').checked)}
let pending;
function begin(ids,minutes=0,learn=true,audio=false,exam=false){
 if(!ids.length)return toast('No hi ha preguntes disponibles.');
 pending=()=>{state.quiz={ids,minutes,learn,audio,exam,at:0,answers:{},marks:[],start:Date.now(),orders:ids.map(()=>shuffle([0,1,2,3]))};save();quiz()};
 if(state.quiz)ask('Vols substituir el test?','Perdràs les respostes de la sessió oberta.','Substitueix','pending()');else pending()
}
const answered=q=>Object.keys(q.answers).length;
const clock=()=>'<time id="clock">'+icon(6)+'</time>';
function updateClock(){
 let t=$('clock'),q=screen===1?state.quiz:screen===2?state.work:null;
 if(!t||!q||!q.minutes||q.done)return;
 let s=Math.max(0,Math.ceil((q.start+q.minutes*60000-Date.now())/1000));
 t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');t.classList.toggle('wrong',s<300);
 if(!s){if(modal.open)modal.close();if(screen===1)finish();else grade();toast('Temps exhaurit. S’ha corregit la sessió.')}
}
setInterval(updateClock,1000);
function toggle(a,i){if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);save()}
function speak(text){
 const syn=window.speechSynthesis;if(!syn)return toast('Aquest navegador no ofereix lectura de veu.');
 syn.cancel();let u=new SpeechSynthesisUtterance(text);u.lang='ca-ES';u.rate=.95;
 let v=syn.getVoices().find(v=>v.lang.startsWith('ca'));if(v)u.voice=v;
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Comprova la veu catalana del dispositiu.')};syn.speak(u)
}
function readQuestion(){let q=state.quiz,k=q.at,b=BANK[q.ids[k]];speak(b.q+' . '+q.orders[k].map((j,i)=>'Opció '+(i+1)+'. '+b.options[j]).join('. '))}
function feedback(b){return `<div class="note">${esc(b.why)}<p class="sub">${esc(b.source)}</p></div>`}
function quiz(top=true){
 let q=state.quiz,k=q.at,id=q.ids[k],b=BANK[id],ans=q.answers[k],locked=q.learn&&ans!=null,n=q.ids.length;
 mount(1,head(q.exam?'Simulacre · 03':'Entrenament','Pregunta '+(k+1)+' de '+n,q.minutes?clock():btn('Configura','setup()'))+
 `<div class="split"><div class="card"><div class="between"><span class="pill">${b.unit} · ${topics[b.unit]}</span><div class="row">
 ${btn(icon(8),'readQuestion()','','aria-label="Escolta"')}${btn(icon(3),'toggle(state.stars,'+id+');quiz(false)',state.stars.includes(id)?'flag':'','aria-label="Desa la pregunta" aria-pressed="'+state.stars.includes(id)+'"')}</div></div>
 ${bar(answered(q),n)}<h2>${esc(b.q)}</h2>
 ${q.orders[k].map((j,i)=>btn(`<b>${'ABCD'[i]}</b><span>${esc(b.options[j])} ${locked&&j===b.correct?'✓':locked&&ans===j?'✕':''}</span>`,'answer('+j+')','choice '+(locked&&j===b.correct?'good':ans===j?locked?'wrong':'chosen':''),'aria-pressed="'+(ans===j)+'" '+(locked?'disabled':''))).join('')}
 ${locked?`<strong>${ans===b.correct?'Correcte · +1':'Incorrecte · −0,25'}</strong>`+feedback(b):''}
 <div class="between">${btn(icon(7)+(q.marks.includes(k)?'Marcada':'Marca'),'toggle(state.quiz.marks,'+k+');quiz(false)',q.marks.includes(k)?'flag':'ghost')}${!locked&&ans!=null?btn('Deixa en blanc','answer(null)','ghost'):''}</div>
 <div class="between">${btn('Anterior','jump('+(k-1)+')','',!k?'disabled':'')}${k<n-1?btn('Següent '+icon(5),'jump('+(k+1)+')','primary'):btn('Finalitza','confirmEnd()','primary')}</div></div>
 <div class="card stack side"><div class="between"><strong>${answered(q)}/${n} fetes</strong><small>${q.marks.length} marcades</small></div>
 <div class="nums">${q.ids.map((i,j)=>btn(j+1,'jump('+j+')',(j===k?'current ':'')+(q.marks.includes(j)?'mark ':'')+(q.answers[j]!=null?q.learn?q.answers[j]===BANK[i].correct?'good':'wrong':'selected':''))).join('')}</div>
 ${btn('Acaba i corregeix','confirmEnd()')}<small>${q.minutes?'El temps continua si surts del test.':'Sense límit de temps.'}</small></div></div>`,top);
 if(top&&q.audio&&state.quiz)readQuestion()
}
function answer(j){let q=state.quiz;if(q.minutes&&Date.now()>=q.start+q.minutes*60000)return finish();if(j==null)delete q.answers[q.at];else q.answers[q.at]=j;save();quiz(false)}
function jump(i){state.quiz.at=i;save();quiz()}
function confirmEnd(){let q=state.quiz;ask('Vols acabar el test?',(q.ids.length-answered(q))+' en blanc i '+q.marks.length+' marcades. Les respostes en blanc no resten.','Corregeix','finish()')}
function remember(r){state.history.unshift(r);state.history.length=Math.min(100,state.history.length);save()}
function finish(){
 let q=state.quiz,h=0,f=0;
 q.ids.forEach((id,j)=>{let a=q.answers[j],ok=a===BANK[id].correct;
 if(ok)h++;else if(a!=null)f++;
 state.seen[id]=ok?1:-1;if(ok)state.miss=state.miss.filter(i=>i!==id);else if(!state.miss.includes(id))state.miss.push(id)});
 state.quiz=null;remember({...q,date:Date.now(),h,f,score:Math.max(0,h-f*.25)});result(0)
}
function result(idx,filter=false){
 const r=state.history[idx],n=r.ids.length,failed=r.ids.filter((id,j)=>r.answers[j]!==BANK[id].correct);
 mount(4,head(r.exam?'Simulacre · '+(r.score>=20?'Apte':'No apte'):'Test · Resultat',fmt(r.score)+' / '+n,btn('Progrés','progress()'))+
 `<div class="card"><h2>${r.h} encerts · ${r.f} errors · ${n-r.h-r.f} en blanc</h2>${bar(r.score,n)}
 <p>${r.h} − ${r.f} × 0,25 = ${fmt(r.h-r.f*.25)} punts · Nota ${fmt(r.score*10/n)}/10</p><div class="row">${failed.length?btn('Practica els pendents','retry('+idx+')','primary'):''}${btn('Nou test','setup()')}</div></div>
 <div class="section between"><h2>Correcció</h2>${failed.length?btn(filter?'Mostra-ho tot':'Només pendents','result('+idx+','+!filter+')'):''}</div><div class="stack">${r.ids.map((id,j)=>{
 let b=BANK[id],a=r.answers[j],ok=a===b.correct;if(filter&&ok)return '';
 return `<article class="card"><small>${j+1} · ${ok?'✓ Encert':a==null?'En blanc':'✕ Error'}</small><h3>${esc(b.q)}</h3>${!ok&&a!=null?'<p class="alert">'+esc(b.options[a])+'</p>':''}<p><b>✓ ${esc(b.options[b.correct])}</b></p>${feedback(b)}${btn(state.stars.includes(id)?'Treu de desades':'Desa','toggle(state.stars,'+id+');this.textContent=state.stars.includes('+id+')?\'Treu de desades\':\'Desa\'','ghost')}</article>`
 }).join('')}</div>`)
}
function retry(idx){let r=state.history[idx];begin(r.ids.filter((id,j)=>r.answers[j]!==BANK[id].correct))}

function cases(topic=''){
 mount(2,head('Prova 04 · 60 minuts','Supòsits pràctics',btn('Cas aleatori','openCase(pickCase())','primary'))+
 `<div class="card stack">${state.work?btn('Torna al cas obert','editor()'):''}<label>Àmbit<select id="cat" onchange="cases(this.value)"><option value="">Tots els àmbits</option>${[...new Set(CASES.map(c=>c.topic))].map(t=>`<option ${t===topic?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
 <div class="row"><label class="row"><input type="checkbox" id="timed" style="width:auto;margin:0"> Simula la prova amb cronòmetre</label></div><p class="sub">Escriu en català. Rebràs una rúbrica amb indicis detectats, correccions lingüístiques, un model i una pregunta oral. Fes servir només dades fictícies.</p></div>
 <div class="section grid">${CASES.map((c,i)=>!topic||c.topic===topic?tile(2,c.title,(state.history.some(r=>r.caseId===i)?'✓ ':'')+(i+1)+' · '+c.topic,'openCase('+i+')'):'').join('')}</div>`)
}
function pickCase(){let l=CASES.map((_,i)=>i).filter(i=>!$('cat').value||CASES[i].topic===$('cat').value);return shuffle(l).sort((a,b)=>+state.history.some(r=>r.caseId===a)-(+state.history.some(r=>r.caseId===b)))[0]}
function openCase(id){
 let m=$('timed').checked?60:0;
 if(state.work&&!state.work.done&&state.work.text.trim())ask('Vols canviar de cas?','Es perdrà l’esborrany actual.','Canvia','newCase('+id+','+m+')');
 else newCase(id,m)
}
function newCase(id,minutes=0,text=''){state.work={id,minutes,start:Date.now(),text};save();editor()}
function words(t){return t.trim()?t.trim().split(/\s+/).length:0}
function inputDraft(){let w=state.work;if(w.minutes&&Date.now()>=w.start+60000*w.minutes)return grade();w.text=$('draft').value;$('words').textContent=words(w.text)+' paraules';$('issues').innerHTML='';save()}
let suggestions=[];
function checkLang(){
 let w=state.work; suggestions=grammar(w.text);
 $('issues').innerHTML=`<div class="note"><b>${suggestions.length} suggeriments</b><p class="sub">Revisió local limitada. Valora cada canvi en context.</p></div>`+
 suggestions.map((s,i)=>`<div class="card"><p>…${esc(w.text.slice(Math.max(0,s.start-26),s.start))}<del>${esc(w.text.slice(s.start,s.end))||'∅'}</del> <ins>${esc(s.replacement)||'∅'}</ins>${esc(w.text.slice(s.end,s.end+26))}…</p><p class="sub">${esc(s.message)}</p>${!w.done?btn('Aplica el canvi','applyFix('+i+')'):''}</div>`).join('')
}
function applyFix(i){
 let s=suggestions[i],w=state.work;if(w.done)return;
 w.undo=w.text;$('draft').value=w.text.slice(0,s.start)+s.replacement+w.text.slice(s.end);inputDraft();checkLang();$('undo').style.display=''
}
function undoFix(){let w=state.work;if(w.undo==null)return;$('draft').value=w.undo;delete w.undo;inputDraft();checkLang();$('undo').style.display='none'}
function editor(top=true){
 let w=state.work,c=CASES[w.id];
 mount(2,head('Cas '+(w.id+1)+' · '+esc(c.topic),esc(c.title),w.minutes&&!w.done?clock():btn('Altres casos','cases()'))+
 `<div class="grid"><article class="card"><h2>Situació</h2><p>${esc(c.scenario)}</p><div class="note">${esc(c.task)}</div>
 ${btn(icon(8)+' Escolta el cas','readCase()','ghost')}${w.done?`<h3>Defensa oral</h3><p>${esc(c.oral)}</p>${btn('Escolta el teu escrit','speak(state.work.text)')}`:'<p class="sub">Ordena els fets, les prioritats, les comunicacions i el seguiment. Evita dades personals reals.</p>'}</article>
 <article class="card"><div class="between"><h2>El teu escrit</h2><small id="words">${words(w.text)} paraules</small></div>
 ${w.done?`<p class="paper">${esc(w.text)||'En blanc'}</p>`:`<textarea id="draft" lang="ca" aria-label="Resposta en català" spellcheck="true" placeholder="A les … h, durant el servei…" oninput="inputDraft()">${esc(w.text)}</textarea><div class="row">${!w.minutes?btn('Revisa el català','checkLang()')+btn('Desfés','undoFix()','ghost','id="undo" style="'+(w.undo==null?'display:none':'')+'"'):''}${btn('Lliura i corregeix','submitCase()','primary')}</div><p class="sub">${w.minutes?'La revisió estarà disponible en lliurar. El temps continua si surts.':'L’esborrany es conserva en aquest navegador.'}</p>`}
 <div id="issues"></div></article></div>${w.done?rubric(w,c):''}`,top);
 if(w.done)checkLang()
}
function readCase(){let c=CASES[state.work.id];speak(c.scenario+'. '+c.task)}
function submitCase(){if(!state.work.text.trim())return toast('Escriu primer la resposta.');ask('Lliures el supòsit?','Podràs revisar-lo i preparar una altra versió.','Corregeix','grade()')}
function grade(){
 let w=state.work,c=CASES[w.id];if(w.done)return;
 w.done=true;w.auto=c.criteria.map(r=>r.check(w.text));w.checks=w.auto.slice();w.date=Date.now();delete w.undo;
 remember({caseId:w.id,text:w.text,checks:w.checks,auto:w.auto,date:w.date,score:mark(w)});editor();$('rubric')?.scrollIntoView()
}
function mark(w){return 10*w.checks.filter(Boolean).length/w.checks.length}
function adjust(i){
 let w=state.work;w.checks[i]=!w.checks[i];let r=state.history.find(r=>r.date===w.date&&r.caseId===w.id);if(r){r.checks=w.checks;r.score=mark(w)}save();$('rubric').outerHTML=rubric(w,CASES[w.id])
}
function rubric(w,c){
 return `<article id="rubric" class="card section"><div class="between"><h2>Rúbrica orientativa</h2><span class="pill">${fmt(mark(w))} / 10</span></div>${bar(mark(w),10)}
 <p>La cerca de patrons ha detectat ${w.auto.filter(Boolean).length} de ${w.auto.length} criteris. Compara’ls amb el model i ajusta’ls. Tots pesen igual en aquest exercici. Els suggeriments de català no resten punts.</p>
 ${c.criteria.map((r,i)=>`<div class="note"><div class="between"><b>${esc(r.label)}</b>${btn(w.checks[i]?'✓ Assolit':'Pendent','adjust('+i+')',w.checks[i]?'good':'flag','aria-pressed="'+w.checks[i]+'"')}</div>${esc(r.tip)}<br><small>${w.auto[i]?'Indici detectat':'Sense indici automàtic'}${w.auto[i]!==w.checks[i]?' · Ajust manual':''}</small></div>`).join('')}
 <h3>Resposta model</h3><p class="paper">${esc(c.model)}</p><p class="sub">${esc(c.source)}</p><div class="row">${btn('Millora l’escrit','newCase(state.work.id,0,state.work.text)','primary')}${btn('Un altre cas','cases()')}${btn('Imprimeix','window.print()')}</div></article>`
}
function review(){
 mount(3,head('Memòria activa','Repàs personal')+`<div class="grid">${tile(1,'Errors i blancs',state.miss.length+' preguntes','reviewList(false)')}${tile(3,'Desades',state.stars.length+' preguntes','reviewList(true)')}</div>`+section('Entrena per tema')+topicList())
}
function reviewList(star){
 const ids=star?state.stars:state.miss;
 mount(3,head('Repàs',star?'Desades':'Errors i blancs',btn('Torna','review()'))+(!ids.length?'<p class="note">Encara no hi ha preguntes en aquest grup.</p>':btn('Practica’n fins a 40','begin(shuffle(state.'+(star?'stars':'miss')+').slice(0,40))','primary')+`<div class="section card">${ids.map(i=>`<details><summary>${esc(BANK[i].q)}</summary><p>${esc(BANK[i].options[BANK[i].correct])}</p>${feedback(BANK[i])}${star?btn('Treu de desades','toggle(state.stars,'+i+');reviewList(true)'):''}</details>`).join('')}</div>`))
}
function topicList(){
 return `<div class="grid">${topics.slice(1).map((t,j)=>{let u=j+1,ids=BANK.map((_,i)=>i).filter(i=>BANK[i].unit===u),total=ids.length,seen=ids.filter(i=>state.seen[i]).length,good=ids.filter(i=>state.seen[i]===1).length;
 return `<article class="card"><small>${u===23?'Extra':'Tema '+u} · ${total} preguntes</small><h3>${t}</h3>${bar(seen,total)}<div class="between"><small>${seen} fetes · ${good} bé</small>${btn('Practica','setup(false,'+u+')','ghost')}</div></article>`}).join('')}</div>`
}
function progress(){
 mount(4,head('Últimes 100 sessions','Progrés',btn('Guia','info()'))+stats()+section('Historial')+
 `<div class="stack">${state.history.map((r,i)=>tile(r.caseId!=null?2:1, (r.caseId!=null?CASES[r.caseId].title:r.exam?'Simulacre':'Test')+' · '+fmt(r.score)+'/'+(r.ids?.length||10),new Date(r.date).toLocaleString('ca-ES'),r.caseId!=null?'loadCase('+i+')':'result('+i+')')).join('')||'<p class="note">Acaba un test o lliura un supòsit per veure’n el resultat aquí.</p>'}</div>
 <div class="section between">${btn('Exporta resultats CSV','exportCSV()')}${btn('Esborra les dades','resetAsk()','ghost')}</div>`+section('Cobertura del temari')+topicList())
}
function loadCase(i){if(state.work&&!state.work.done&&state.work.text)return ask('Obrir la correcció?','Substituiràs l’esborrany actual.','Obre','pastCase('+i+')');pastCase(i)}
function pastCase(i){let r=state.history[i];state.work={...r,id:r.caseId,done:true};save();editor()}
function resetAsk(){ask('Esborra tot el progrés?','Això eliminarà tests, esborranys, favorits i historial d’aquest navegador.','Esborra','resetAll()')}
function resetAll(){state=blank();save();home()}
function exportCSV(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeffData;Tipus;Punts;Màxim\n'+state.history.map(r=>[new Date(r.date).toISOString(),r.caseId!=null?'Supòsit '+(r.caseId+1):r.exam?'Simulacre':'Test',fmt(r.score),r.ids?.length||10].join(';')).join('\n')],{type:'text/csv'}));a.download='RibesGM.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||modal.open||!$('root').querySelector('.choice'))return;
 let q=state.quiz;if(!q)return;let j='abcd'.indexOf(e.key.toLowerCase());if(j>=0&&!e.repeat&&(!q.learn||q.answers[q.at]==null))answer(q.orders[q.at][j]);
 if(e.key==='ArrowRight'&&q.at<q.ids.length-1)jump(q.at+1);if(e.key==='ArrowLeft'&&q.at>0)jump(q.at-1)
});
home();
if(location.protocol==='https:'&&'serviceWorker' in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('./sw.js').catch(()=>toast('No s’ha activat el mode fora de línia.'));

