function prioritize(list){const rank=c=>{const l=db.log[c.id];return !l?1:l.due<=today()?(l.chain?0.5:0):2+l.chain};return shuffle(list).sort((a,b)=>rank(a)-rank(b))}
function choices(c){if(c.o)return c.o===vv||c.o===groups?[...c.o]:shuffle(c.o);const pool=c.kind==='job'?jobs:shuffle(cards.filter(t=>t.d===c.d).map(t=>t.a));return shuffle([c.a,...shuffle(pool.filter(a=>a!==c.a)).slice(0,3)])}
function start(m,topic=0){if(db.run&&!replaceAllowed&&!confirm('Replace the paused round? Your recorded answers will be kept.'))return;
const pool=[all,cards,checks,groupsDeck,cases,jobDeck,[...cards,...cases],due(),all.filter(c=>c.d===topic)][m];let take=prioritize(pool).slice(0,modes[m][2]);if(!take.length)return home(1);
if(m===0&&!Object.keys(db.log).length)take=[cases[0],checks[1],cards[7],cards[17],cards[22]];
const ids=take.map(c=>c.id);db.run={m,topic,ids,opts:take.map(choices),hist:[],right:shuffle(ids),errors:[],pick:null,msg:'',end:m===6?Date.now()+300000:0};save();play()}
function play(keep=false){const r=db.run;if(!r)return home();const {m,ids,hist,end}=r,n=hist.length,k=ids.length,sprint=m===6;if(sprint&&Date.now()>=end)return finish();
const h=`<div class="play"><div class="row">${btn('‹ Play','home','back')}<b>${modes[m][0]}</b><b id="time">${n} / ${k}</b></div>${bar(n,k)}`;
if(m===1){const tile=(id,side)=>{const c=byId[id],done=hist.some(v=>v.id===id);return btn((done?'✓ ':'')+esc(side?c.q:c.a),(side?'clue:':'term:')+id,done?'good':r.pick===id&&!side?'selected':'',done?'disabled':(!side?`aria-pressed="${r.pick===id}"`:''))};return render(h+`<h2>Connect the pairs</h2><p class="sub">Tap a term on the left, then its clue on the right.</p><div class="board">${ids.map((id,i)=>tile(id,0)+tile(r.right[i],1)).join('')}</div><p role="status" class="sub">${r.msg||'Select a term to start.'}</p>${n===k?btn('See results →','finish'):''}</div>`,false,keep)}
const marked=r.marked,idx=n-(marked?1:0),c=byId[ids[idx]];if(!c)return finish();const opt=r.opts[idx],last=hist[n-1];
const title=c.kind==='group'?'Which process group?':c.kind==='job'?'Best experience match?':c.id[0]==='v'?'Verification or validation?':c.id[0]==='m'?'Lunar mission · Decision':'Identify the concept';
const answers=opt.map((x,i)=>{const hit=marked&&x===c.a,miss=marked&&!hit&&x===last.choice;return btn(`<span class="letter">${hit?'✓':miss?'×':'ABCD'[i]}</span>${esc(x)}`,'pick:'+i,'opt'+(hit?' good':miss?' bad':''),marked?'disabled':'')}).join('');
const feedback=marked?`<div role="status" class="feedback ${last.ok?'good':'bad'}"><strong>${last.ok?'Correct · +10 XP':'Answer: '+esc(c.a)}</strong><p>${esc(c.w)}</p>${ref(c)}</div>${btn(n===k?'See results →':'Next question →','next')}`:'';
render(h+`<div class="panel"><div class="caps">${title}</div><h2>${esc(c.q)}</h2></div>${answers}${feedback}${sprint?`<p class="small">${n} of ${k} answered · Feedback after the round</p>`:''}</div>`);
if(marked)app.lastElementChild.lastElementChild.scrollIntoView({block:'nearest'});
if(sprint){const tick=()=>{const sec=Math.ceil((end-Date.now())/1000);if(sec<=0)return finish();document.querySelector('#time').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')};clock=setInterval(tick,300);tick()}}
function match(id){const r=db.run;if(!r.pick){r.msg='Choose a term on the left first.'}else if(r.pick!==id){if(!r.errors.includes(r.pick))r.errors.push(r.pick);r.msg='Not a match. Try another clue for '+byId[r.pick].a+'.'}else{const ok=!r.errors.includes(id);record(id,ok);r.hist.push({id,ok,choice:ok?byId[id].a:'Matched after a retry'});r.msg=(ok?'Matched · +10 XP':'Matched on retry')+' · '+byId[id].w;r.pick=null}save();play(true)}
function answer(i){const r=db.run;if(!r||r.marked)return;if(r.end&&Date.now()>=r.end)return finish();let n=r.hist.length,id=r.ids[n],choice=r.opts[n][i],ok=byId[id].a===choice;r.hist.push({id,ok,choice});record(id,ok);r.marked=!r.end;save();if(r.end&&n+1===r.ids.length)return finish();play()}
function finish(){const r=db.run;if(!r)return;const {hist,ids,m,topic}=r,score=hist.filter(x=>x.ok).length,perfect=score===ids.length;if(perfect&&m>0&&m<7&&!db.won.includes(m))db.won.push(m);db.rounds++;db.run=null;save();
let detail=ids.map(id=>{const c=byId[id],x=hist.find(t=>t.id===id);return `<details class="details" ${x?.ok?'':'open'}><summary>${x?.ok?'✓':x?'×':'–'} ${esc(c.a)}</summary><p>${esc(c.q)}</p>${x?.ok?'':`<b>${x?'Your try: '+esc(x.choice):'Unanswered'}</b>`}<p>${esc(c.w)}</p>${ref(c)}</details>`}).join('');
render(`<div class="play"><div class="panel center"><div class="caps">${modes[m][0]}</div><h1>${perfect?'Perfect round!':hist.length<ids.length?'Time’s up':'Round complete'}</h1><div class="score">${score} / ${ids.length}</div><p>+${score*10} XP ${perfect&&m>0&&m<7?'· ★ Game star':''}</p>${due().length?btn('Review queue ('+due().length+')','tab:1'):''}${m===7?btn('Play Daily five','start:0'):btn('Play again',m===8?'topic:'+topic:'start:'+m,'chip')}${btn('Back to arcade','home','link')}</div><div class="panel"><h2>Debrief</h2><p class="sub">Tap an answer for the explanation and further reading.</p>${detail}</div></div>`)}
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const [a,v]=b.dataset.do.split(':'),r=db.run;
replaceAllowed=false;
if((a==='topic'||a==='start')&&r){if(!askBefore(b,'Replace paused round? Your answers will be kept.'))return;replaceAllowed=true;}
switch(a){case 'share':sendLink();break;case 'install':install();break;case 'home':home();break;case 'tab':home(+v);break;case 'start':start(+v);break;case 'topic':start(8,+v);break;case 'resume':play();break;case 'term':r.pick=v;r.msg='Choose the clue for '+byId[v].a+'.';save();play(true);break;case 'clue':match(v);break;case 'pick':answer(+v);break;case 'next':r.marked=false;save();play();break;case 'finish':finish();break;case 'reset':if(askBefore(b,'Erase Orbit SE scores, reviews, stars and any paused game on this browser?')){db={log:{},days:{},won:[],rounds:0,run:null};save();home()}break}});
if(hosted && 'serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(reg=>{
    if(reg.scope===url && reg.active){document.body.classList.add('ready');}
  }).catch(()=>{});
}
save();home();

let replaceAllowed=false;
function askBefore(b,text){if(b.dataset.armed==='yes')return true;
 const old=b.innerHTML;b.dataset.armed='yes';b.textContent=text+' Tap again to confirm.';
 setTimeout(()=>{b.innerHTML=old;b.dataset.armed='no'},6500);return false}
