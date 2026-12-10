'use strict';
(()=>{
const topics=['Systems & context','Life cycles & agreements','Needs to design','Integration & evidence','Technical management','Methods & support','Final orbit'];
const tips=['Find the boundary first. A system can exchange information with something outside it. Ask what happens only when the parts work together.','A stage describes where you are in the life cycle. A process describes work you may repeat in several stages. A gate is a decision, not a date.','Trace a need to a technical obligation and then to evidence. A viewpoint sets the rules for a view, which shows the actual design.','Ask what the evidence is compared with: a technical limit or a real user task? The same test can serve both purposes.','A baseline identifies the approved state. Measure what matters to a decision and check how uncertainty could change the preferred option.','Reliability concerns failure-free service. Maintainability concerns restoration by design. Availability also depends on support delays.','Choose one answer per question. Aim for a minute each. You can pause and change answers before submitting. Results appear only at the end.'];
const games={G:['Go or hold','Approve or challenge a decision','#ffeadb','#a94817','M4 12l5 5L20 6'],X:['Pick two','Find both correct answers','#e9e4ff','#6242dc','M2 7l3 3 5-6M2 16l3 3 5-6M13 7h9M13 16h9'],O:['Trace builder','Tap events in order','#dff0ff','#1666ab','M3 4h6v6H3zM15 14h6v6h-6zM9 7h9v7'],N:['Flight math','Calculate mission margins','#ffdfeb','#b42962','M4 7h6M7 4v6M14 7h6M5 15l5 5m0-5-5 5m9-4h6m-6 3h6'],Q:['Field cases','Choose the best response']};
const ids=['G','X','O','N'];
const bank={};
const sets=fieldNotes.map((s,d)=>rows(s).map(([tag,q,...o],i)=>{
 const w=o.pop(),k={'+':'G','-':'G','*':'X','>':'O','#':'N','?':'Q'}[tag[0]],id='week'+d+'_'+i;
 const unit=k==='N'?o.pop():'',a=k==='G'?[+(tag[0]==='-')]:k==='O'?o.map((_,j)=>j):k==='X'?[0,1]:[0];
 if(k==='G')o=['Go','Hold'];
 bank[id]={id,q,k,o,a,w,unit,ref:'4e §'+tag.slice(1),d};return id;
}));
const pool=Object.values(bank),W=()=>db.week??={days:[],stars:{},long:false,sec:Array(7).fill(0)};
const dayLen=d=>W().long?120:d===6?24:16;
const ticks=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const B=(t,a,cl='cta',attr='')=>btn(t,'w:'+a,cl,attr);
const score=r=>r.items.filter(x=>x.ok).length;
const done=()=>W().days.filter(r=>r?.done).length;
const nextDay=()=>sets.findIndex((_,i)=>!W().days[i]?.done);
const dueList=()=>pool.filter(c=>db.log[c.id]?.due<=today());
const missed=()=>pool.filter(c=>db.log[c.id]?.chain===0);
const rank=c=>{const x=db.log[c.id];return !x?2:x.chain===0?0:x.due<=today()?1:3+x.n};
const select=(list,n)=>shuffle(list).sort((a,b)=>rank(a)-rank(b)).slice(0,n).map(x=>x.id);
const objURL='https://www.incose.org/wp-content/uploads/2025/11/2025sehandbooklearningobjectivesflyer.pdf';
const notice=`<p class="muted">Independent exercises, not an exam prediction. Reading numbers refer to Walden et al., INCOSE Systems Engineering Handbook, 4th ed. (2015). The exam uses the ${link('5th edition',exam)}. ${link('Learning objectives',objURL)}</p>`;
function create(list,name,day=-1,final=false,type=''){
 const items=list.map(id=>{const c=bank[id]||byId[id],o=bank[id]?c.o:choices(c);let order=o.map((_,i)=>i);if(!['G','N'].includes(c.k))order=shuffle(order);if(c.k==='O'&&order.every((v,i)=>v===i))order.push(order.shift());return {id,order,pick:[],value:'',opts:bank[id]?null:o}});
 return {items,name,day,final,type,i:0};
}
const daily=d=>W().days[d]??=create(sets[d],topics[d],d,d===6);
const free=()=>W().free;
const total=()=>W().sec.reduce((a,b)=>a+b,0);
function dayLabel(i){const r=W().days[i];return r?.done?'✓ '+score(r)+'/'+r.items.length:r?'Resume':'Start'}
function plan(){
 const w=W(),i=nextDay(),n=done();
 render(`<div class="play"><div class="row">${B('‹ Arcade','back','back')}<b>${n}/7 days</b></div><h1>One-week plan</h1><p>Choose a time budget. Your answers stay saved when you switch.</p><div class="pair pace">${[false,true].map((x,j)=>B(j?'2 h per day':'2 h total','pace'+j,w.long===x?'chip selected':'chip',`aria-pressed="${w.long===x}"`)).join('')}</div><p class="sub">${w.long?'Aim for six 20-minute blocks each day. Finish the core, then use extra practice for recall and corrections.':'Six 16-minute sessions and a 24-minute final. Pause between rounds or stop at your time target.'}</p><div class="row"><small>Study time · ${ticks(total())} / ${w.long?840:120} min</small><small>${n} complete</small></div>${bar(Math.min(n,7),7)}${i<0?'<h2>Week complete!</h2><p>Revisit mistakes or try the final again.</p>':''}${w.free?B('Resume '+esc(w.free.name),'resume','chip'):''}${sets.map((s,j)=>`<button class="day ${i===j?'selected':''}" data-do="w:day${j}"><span class="num">${j+1}</span><span>${topics[j]}<small>${dayLen(j)} min target · ${ticks(w.sec[j])} studied</small></span><span class="action">${dayLabel(j)}</span></button>`).join('')}${reviewBox()}${notice}</div>`);
}
function reviewBox(){const a=dueList().length;return a?B('Review week questions · '+a+' due','review','chip'):''}
function day(d){const r=daily(d);save();if(r.done)return result(r);
 const n=r.items.length;
 render(`<div class="play">${B('‹ Week plan','plan','back')}<div class="caps">Day ${d+1} of 7 · ${dayLen(d)} min target</div><h1>${topics[d]}</h1><p>${tips[d]}</p><div class="panel"><div class="row"><b>${r.items.filter(x=>x.ready).length} / ${n} answered</b><small>${ticks(W().sec[d])} studied</small></div>${bar(r.items.filter(x=>x.ready).length,n)}${r.final?'<p>24 single-answer questions. Time is a guide, not a cutoff.</p>':r.items.filter((_,j)=>j%4===0).map((x,j)=>`<p class="row sub"><b>${j+1}. ${games[bank[x.id].k][0]}</b><span>${r.items.slice(j*4,j*4+4).filter(v=>v.ready).length} / 4</span></p>`).join('')}${B(r.items.some(x=>x.ready)?'Continue →':'Start round →','run'+d)}</div><p class="sub">The study clock runs only on open questions and their feedback. Tap Pause to take a break. ${W().long?'After the core, choose Extra practice for more rounds.':''}</p>${notice}</div>`)
}
let active=null;
function drill(list,name,d=-1,type=''){
 if(!list.length)return plan();
 W().free=create(list,name,d,false,type);save();run(free());
}
function extend(d){
 const bankPool=pool.filter(c=>d===6||c.d<=d),old=all.filter(c=>d===6||[[0,6,7],[1],[3],[3],[2],[4,5,6]][d].includes(c.d));
 const list=select([...bankPool,...old],8);drill(list,'Extra practice',d);
}
function card(x){const c=bank[x.id];if(c)return c;const old=byId[x.id];return {...old,k:'Q',o:x.opts,a:[x.opts.indexOf(old.a)],ref:''}}
const val=(c,ar)=>ar.map(i=>c.o[i]).join(c.k==='O'?' → ':' + ')+(c.unit?' '+c.unit:'');
const equal=(c,x)=>c.k==='N'?x.value.trim()!==''&&Number(x.value.replace(',','.'))===Number(c.o[0]):c.a.join()===(c.k==='X'?[...x.pick].sort():x.pick).join();
function mark(x){if(x.ok!==undefined)return;x.ok=equal(card(x),x);record(x.id,x.ok)}
const reason=x=>{const c=card(x);return `<div class="feedback ${x.ok?'good':'bad'}" role="status"><strong>${x.ok?'Correct · +10 XP':'Correct answer: '+esc(val(c,c.a))}</strong><p>${esc(c.w)}</p>${c.ref?`<small>Further reading · Handbook ${c.ref}</small>`:ref(c)}</div>`};
function run(r,keep=false){
 active=r;save();if(r.done)return result(r);if(r.confirming)return confirmFinal(r);
 const d=r.day,n=r.items.length,x=r.items[r.i],c=card(x),locked=x.ready&&!r.final,need=c.a.length;
 let content='';
 if(c.k==='N')content=`<label class="math"><input id="num" placeholder="Your answer" aria-label="Your answer in ${esc(c.unit)}" inputmode="decimal" maxlength="12" value="${esc(x.value)}" ${locked?'disabled':''}>${esc(c.unit)}</label>`;
 else content=x.order.map((v,j)=>{const p=x.pick.indexOf(v),ch=p>=0,ok=c.a.includes(v);return B(`<span class="letter">${c.k==='O'?(ch?p+1:'·'):c.k==='X'?(ch?'✓':'○'):'ABCD'[j]}</span>${esc(c.o[v])}`,'pick'+v,'opt'+(locked&&c.k!=='O'&&ok?' good':ch?(locked&&!x.ok?' bad':' selected'):''),locked?'disabled':`aria-pressed="${ch}"`)}).join('');
 const valid=c.k==='N'?/^\d+(?:[.,]\d+)?$/.test(x.value.trim()):x.pick.length===need;
 const hint={X:'Choose exactly two. Tap again to deselect.',O:'Tap from first to last. Tap a number to remove it.',G:'Go = sound decision. Hold = reconsider.',N:'Enter a number without units or commas for thousands.',Q:'Choose one answer.'}[c.k];
 render(`<div class="play"><div class="row">${B('‹ Pause','pause','back')}<b>${r.i+1} / ${n}</b><span id="watch" class="sub"></span></div>${bar(r.i+(locked?1:0),n)}<div class="caps">${d>=0?'Day '+(d+1)+' · ':''}${r.final?'Final orbit':games[c.k][0]}</div><h2 class="ask">${esc(c.q)}</h2><p class="sub">${hint}</p>${content}${locked?reason(x)+B(r.i===n-1?'See results →':r!==free()&&(r.i+1)%4===0?'Finish round →':'Next →','next'):B(r.final?(r.i===n-1||r.edit?'Check answers →':'Next →'):'Check answer','check','cta',valid?'':'disabled')}${r.final&&r.i?B('Previous question','prev','link'):''}<small id="budget"></small></div>`,false,keep);
 const input=document.querySelector('#num');if(input&&!locked){input.oninput=()=>{x.value=input.value;app.querySelector('[data-do="w:check"]').disabled=!/^\d+(?:[.,]\d+)?$/.test(x.value.trim());save()};input.onkeydown=e=>{if(e.key==='Enter')app.querySelector('[data-do="w:check"]').click()}}
 if(locked)app.querySelector('.cta').scrollIntoView({block:'nearest'});
 let last=performance.now();function tick(){const t=performance.now(),dt=(t-last)/1000;last=t;if(document.hidden||dt>3)return;
 if(d<0){document.getElementById('watch').textContent='Practice';return}
 const w=W(),limit=60*dayLen(d),old=w.sec[d];w.sec[d]+=dt;if(Math.floor(old/5)!==Math.floor(w.sec[d]/5))save();document.getElementById('watch').textContent=ticks(w.sec[d])+' / '+dayLen(d)+'m';
 const m=document.getElementById('budget');if(w.sec[d]>=limit)m.textContent='Time target reached. Pause now or keep playing.';else if(w.long)m.textContent='Block '+(1+Math.floor(w.sec[d]/1200))+' of 6 · Take a break every 20 minutes.'}
 tick();clock=setInterval(tick,500);
}
window.addEventListener('pagehide',()=>{if(document.getElementById('watch'))save()});
function confirmFinal(r){r.confirming=true;save();render(`<div class="play">${B('‹ Pause','pause','back')}<h1>Check your answers</h1><p>Tap a question to change your selection. Submit when you are ready for your score.</p>${B('Submit all 24','submit')}${r.items.map((x,i)=>{const c=card(x);return B(`${i+1}. ${esc(c.q)}<small>${esc(val(c,x.pick))}</small>`,'edit'+i,'day edit')}).join('')}${B('Submit all 24','submit')}</div>`)}
function end(r){if(!r.done){r.items.forEach(mark);r.done=true;db.rounds++;if(r.type&&score(r)===r.items.length)W().stars[r.type]=true;if(r===free())W().free=null;save()}result(r)}
function result(r){active=r;const d=r.day,n=r.items.length,s=score(r),wrong=r.items.filter(x=>!x.ok),extra=d>=0&&W().sec[d]<dayLen(d)*60;
 render(`<div class="play">${B('‹ Week plan','plan','back')}<div class="panel center"><div class="caps">${esc(r.name)}</div><div class="score">${s} / ${n}</div><b>${s===n?'Perfect round!':(n-s)+' to revisit'} · +${10*s} XP</b>${d>=0?`<p>${ticks(W().sec[d])} studied · ${dayLen(d)} min target</p>`:''}${wrong.length?B('Retry mistakes · '+wrong.length,'retry'):''}${d>=0?B('Extra practice · 8 questions','extra'+d,extra&&W().long?'cta':'chip'):''}${r.type?B('Play again','game'+r.type,'chip'):''}${W().days[d]===r?B(r.final?'Replay final':'Repeat day '+(d+1),'again','chip'):''}${B('Back to arcade','back','link')}</div><h2>Answer review</h2><p>Misses appear first. Tap an item for the explanation.</p>${[...wrong,...r.items.filter(x=>x.ok)].map(x=>{const c=card(x);return `<details class="panel" ${x.ok?'':'open'}><summary>${x.ok?'✓':'×'} ${esc(c.q)}</summary><p>Your answer: ${esc(c.k==='N'?x.value+' '+c.unit:val(c,x.pick))}</p>${reason(x)}</details>`}).join('')}</div>`)}
function move(r){const count=++r.i;if(count===r.items.length)return end(r);save();if(count%4||r===free())return run(r);const hits=r.items.slice(count-4,count).filter(x=>x.ok).length;render(`<div class="play panel center"><div class="caps">Day ${r.day+1} · Round ${count/4} of 4</div><div class="score">${hits} / 4</div><h2>Next: ${games[card(r.items[count]).k][0]}</h2><p>${ticks(W().sec[r.day])} studied. Your place is saved.</p>${B('Start next round','run'+r.day)}${B('Pause here','plan','chip')}</div>`)}
app.addEventListener('click',e=>{const b=e.target.closest('button[data-do^="w:"]');if(!b||b.disabled)return;e.stopImmediatePropagation();const [,a,v]=b.dataset.do.match(/^w:([a-z]+)(.*)$/),w=W(),r=active,x=r?.items[r.i];
 if(free()&&['extra','retry','review','game'].includes(a)&&!askBefore(b,'Replace your extra practice round?'))return;
 switch(a){
 case 'back':return home();case 'pause':save();return plan();case 'plan':return plan();case 'day':return day(+v);case 'pace':w.long=!!+v;save();return plan();case 'run':return run(daily(+v));case 'resume':return run(free());
 case 'game':return drill(select(pool.filter(c=>c.k===v),4),games[v][0],-1,v);
 case 'review':return drill(select(dueList(),8),'Week review');case 'retry':return drill(r.items.filter(t=>!t.ok).map(t=>t.id),'Retry mistakes',r.day);
 case 'extra':return extend(+v);case 'again':if(askBefore(b,'Replace this result but keep XP and time?')){w.days[r.day]=null;day(r.day)}return;
 case 'edit':r.edit=true;r.i=+v;r.confirming=false;return run(r);case 'prev':r.i--;return run(r);case 'submit':return end(r);
 case 'pick':{const c=card(x),p=x.pick;if(['X','O'].includes(c.k)){if(p.includes(+v))p.splice(p.indexOf(+v),1);else if(p.length<c.a.length)p.push(+v)}else x.pick=[+v];return run(r,true)}
 case 'check':x.ready=true;if(r.final){if(r.edit||r.i+1===r.items.length)return confirmFinal(r);r.i++}else mark(x);return run(r);
 case 'next':return move(r);
 }
},true);
const previous=home;
home=function(i=0){previous(i);const w=W(),d=nextDay(),nav=app.querySelector('nav');
 if(!i){const h=app.querySelector('.hero'),grid=app.querySelector('.grid');h.outerHTML=`<section class="hero">${document.querySelector('#sky').innerHTML}<div class="caps">One-week plan</div><h1>${d<0?'Week complete':`Day ${d+1} of 7`}</h1><p>${d<0?'Review your results':topics[d]+' · '+dayLen(d)+' min'}</p>${B(d<0?'See week →':(w.days[d]?'Continue':'Start day '+(d+1))+' →',d<0?'plan':'day'+d,'')}</section><div class="pair">${B('View week','plan','chip')}${btn(db.run?'Resume arcade':'Daily five',db.run?'resume':'start:0','chip')}</div>${free()?B('Resume '+esc(free().name),'resume','chip'):''}${reviewBox()}`;
 grid.insertAdjacentHTML('afterbegin',ids.map(k=>{const [name,desc,bg,fg,path]=games[k];return B(`<span class="row"><span class="icon" style="--bg:${bg};--fg:${fg}">${icon(path)}</span><small>${w.stars[k]?'★ ':''}4 Q</small></span><strong>${name}</strong><small>${desc}</small>`,'game'+k,'tile')}).join(''));
 }else if(i===1){nav.insertAdjacentHTML('afterend',`<section class="panel"><h2>Week review</h2><p>${missed().length} missed · ${dueList().length} due in total</p>${reviewBox()}${B('View week','plan','link')}</section>`);app.querySelector('h1').textContent='Classic review'}
 else if(i===2){const wstars=Object.keys(w.stars).length;app.querySelectorAll('.stat')[2].textContent=(db.won.length+wstars)+'/10';app.querySelector('p').textContent='Earn a star with a perfect round launched from any arcade tile.';nav.insertAdjacentHTML('afterend',`<div class="panel"><h2>One-week plan</h2><p>${done()} of 7 days complete · ${ticks(total())} studied</p>${sets.map((z,j)=>{const hits=z.filter(id=>db.log[id]?.chain>0).length;return `<div class="row sub">${topics[j]}<small>${hits} / ${z.length}</small></div>${bar(hits,z.length)}`}).join('')}<small>New prompts answered correctly on the latest try. Classic topic coverage is separate.</small>${B('View week','plan','chip')}</div>`)}
 else{nav.insertAdjacentHTML('afterend',`<section class="panel"><h2>Study for one week</h2><p>Open View week for 120 new questions. Start with a decision, select two answers, build a chain or solve a calculation, then tackle a case. The final shows your score and explanations after submission. Time targets are flexible.</p>${B('View week','plan')}${notice}</section>`);app.querySelectorAll('p').forEach(p=>{if(p.textContent.startsWith('All six games'))p.textContent='Open online first. Once the games are saved offline you can play without a connection. Reference links require internet access.'})}
};
if(location.pathname.endsWith('/week.html')||location.hash==='#week')plan();else home();
})();
