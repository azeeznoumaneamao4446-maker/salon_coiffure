"use strict";
(() => {
const $ = id => document.getElementById(id);
const icons = {scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.2 8.2 11.6 11.6M14 10l6-6M8.2 15.8 12 12"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',users:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 3a4 4 0 0 1 0 8M22 21v-3a7 7 0 0 0-4-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m5 12 4 4L19 6"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',chevron:'<path d="m9 5 7 7-7 7"/>'};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.scissors}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const euro = n => Number(n).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key = 'sike-studio-html-v1';
const stylists = ['Sarah','Emma','Lucas','Jade','Nina','Adam','Léa'].map((name,i)=>({id:String(i+1),name}));
const services = [{id:'1',name:'Coupe & brushing',price:45},{id:'2',name:'Coloration',price:85},{id:'3',name:'Coupe homme',price:25},{id:'4',name:'Balayage',price:120},{id:'5',name:'Soin profond',price:35}];
function sample(){
 const now=new Date();const at=(month,day,hour)=>new Date(now.getFullYear(),now.getMonth()+month,day,hour).toISOString();
 return {appointments:[{id:'a1',client:'Camille Martin',service:'1',stylist:'1',when:at(0,now.getDate()+1,10),amount:45,status:'todo'},{id:'a2',client:'Julie Bernard',service:'2',stylist:'2',when:at(0,now.getDate(),14),amount:85,status:'in_progress'},{id:'a3',client:'Thomas Dubois',service:'3',stylist:'3',when:at(0,Math.max(1,now.getDate()-1),11),amount:25,status:'done'},...[-4,-3,-2,-1,0].map((m,i)=>({id:'demo'+i,client:['Alice','Chloé','Manon','Paul','Lucie'][i],service:'4',stylist:String(i+1),when:at(m,1,10),amount:[210,280,320,360,420][i],status:'done'}))],expenses:[{id:'e1',label:'Produits et fournitures',amount:215},{id:'e2',label:'Entretien du salon',amount:90}]};
}
let state=sample(),filter=null,all=false,upcoming=false;
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Array.isArray(saved.appointments)&&Array.isArray(saved.expenses))state=saved;}catch{}
let toastTimer;
function toast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3500);}
function save(){try{localStorage.setItem(key,JSON.stringify(state));return true;}catch{toast('Sauvegarde indisponible : exporte tes données avant de fermer.');return false;}}
function avatar(name,i){const initials=name.split(' ').map(n=>n.charAt(0)).slice(0,2).join('');return `<span class="avatar"><svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="var(--${['sand','brand-soft','rose','surface'][i%4]})"/><text x="24" y="29" text-anchor="middle" font-family="Poppins,sans-serif" font-size="14" fill="var(--ink)">${escape(initials)}</text></svg></span>`;}
$('stylists').innerHTML=stylists.map((s,i)=>`<button type="button" data-stylist="${s.id}" title="${s.name}" aria-label="Filtrer : ${s.name}" aria-pressed="false">${avatar(s.name,i)}</button>`).join('');
$('service').innerHTML=services.map(s=>`<option value="${s.id}">${s.name} — ${euro(s.price)}</option>`).join('');
$('stylist').innerHTML=stylists.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
function render(){
 const done=state.appointments.filter(a=>a.status==='done');const revenue=done.reduce((sum,a)=>sum+Number(a.amount),0);const expense=state.expenses.reduce((sum,e)=>sum+Number(e.amount),0);const now=new Date();
 const months=Array.from({length:5},(_,i)=>{const date=new Date(now.getFullYear(),now.getMonth()-4+i,1);return {date,value:0,label:date.toLocaleDateString('fr-FR',{month:'short'}).replace('.','')};});
 done.forEach(a=>{const d=new Date(a.when);const month=months.find(m=>m.date.getFullYear()===d.getFullYear()&&m.date.getMonth()===d.getMonth());if(month)month.value+=Number(a.amount);});
 const previous=months[3].value,current=months[4].value;const growth=previous?Math.round((current-previous)/previous*100):(current?100:0);const maximum=Math.max(1,...months.map(m=>m.value));
 $('revenue').textContent=euro(revenue);$('growth').textContent=`${growth>=0?'↑':'↓'} ${growth}%`;
 $('bars').innerHTML=months.map(m=>`<div class="bar-col" title="${euro(m.value)}"><div class="bar" style="height:${8+m.value/maximum*26}px"></div><span>${m.label}</span></div>`).join('');
 const next=state.appointments.filter(a=>a.status!=='done').sort((a,b)=>a.when.localeCompare(b.when))[0];
 $('next').innerHTML=next?`<div class="service">${icon('scissors')}<span>${escape(services.find(s=>s.id===next.service)?.name||'Prestation')}</span></div><p class="time">${new Date(next.when).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</p><p class="date">${new Date(next.when).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})} · ${escape(stylists.find(s=>s.id===next.stylist)?.name||'')}</p><p class="client"><strong>${escape(next.client)}</strong><strong>${euro(next.amount)}</strong></p>`:'<p class="empty">Aucun rendez-vous prévu</p>';
 const count=state.appointments.length;const percent=count?done.length/count:0;const progress=count?state.appointments.filter(a=>a.status==='in_progress').length/count:0;
 $('done-percent').textContent=Math.round(percent*100)+'%';$('arc-done').setAttribute('stroke-dasharray',`${percent*125.664} 251.328`);$('arc-progress').setAttribute('stroke-dasharray',`${(percent+progress)*125.664} 251.328`);
 const ep=expense+revenue?Math.round(expense/(expense+revenue)*100):0;const ip=expense+revenue?100-ep:0;
 $('expense-percent').textContent=ep+'%';$('income-percent').textContent=ip+'%';$('expense-bar').style.flex=String(Math.max(ep,1));$('income-bar').style.flex=String(Math.max(ip,1));$('expense-total').textContent=euro(expense)+' de dépenses';
 const query=$('search').value.trim().toLocaleLowerCase('fr');
 let list=state.appointments.filter(a=>(!filter||a.stylist===filter)&&(!upcoming||a.status!=='done')&&a.client.toLocaleLowerCase('fr').includes(query)).sort((a,b)=>b.when.localeCompare(a.when));
 const total=list.length;if(!all)list=list.slice(0,3);
 $('list-title').textContent=(upcoming?'Rendez-vous à venir':all?'Tous les rendez-vous':'Derniers rendez-vous')+(filter?' · '+stylists.find(s=>s.id===filter).name:'');
 $('appointments').innerHTML=list.length?list.map((a,i)=>`<li class="appointment">${avatar(a.client,i)}<div class="details"><strong>${escape(a.client)}</strong><small>${escape(services.find(s=>s.id===a.service)?.name||'Prestation')} · ${new Date(a.when).toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'})}</small></div><span class="amount">${euro(a.amount)}</span>${a.status==='done'?`<span class="finished" title="Terminé" aria-label="Terminé">${icon('check')}</span>`:`<button class="complete" data-complete="${escape(a.id)}" title="Marquer terminé" aria-label="Terminer le rendez-vous de ${escape(a.client)}">${icon('check')}</button>`}</li>`).join(''):'<li class="empty">Aucun rendez-vous.</li>';
 $('show-all').hidden=total<=3;$('show-all').textContent=all?'Voir moins':'Tout voir';
 document.querySelectorAll('[data-stylist]').forEach(b=>{b.classList.toggle('selected',b.dataset.stylist===filter);b.setAttribute('aria-pressed',String(b.dataset.stylist===filter));});
}
function openAppointment(){const d=new Date(Date.now()+3600000);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());$('when').value=d.toISOString().slice(0,16);$('appointment-dialog').showModal();}
['add','calendar','studio-add'].forEach(id=>$(id).addEventListener('click',openAppointment));
['expense','add-expense'].forEach(id=>$(id).addEventListener('click',()=>$('expense-dialog').showModal()));
document.querySelectorAll('.close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
$('stylists').addEventListener('click',e=>{const b=e.target.closest('[data-stylist]');if(b){filter=filter===b.dataset.stylist?null:b.dataset.stylist;render();}});
$('search').addEventListener('input',render);
$('show-all').addEventListener('click',()=>{all=!all;render();});
$('home').addEventListener('click',()=>{filter=null;all=false;upcoming=false;$('search').value='';render();});
$('clients').addEventListener('click',()=>{all=true;upcoming=false;filter=null;render();$('appointments').scrollIntoView({block:'center',behavior:'smooth'});});
$('team').addEventListener('click',()=>{filter=null;render();$('stylists').scrollIntoView({block:'center',behavior:'smooth'});});
$('notifications').addEventListener('click',()=>{upcoming=!upcoming;all=true;render();$('appointments').scrollIntoView({block:'center',behavior:'smooth'});});
$('appointments').addEventListener('click',e=>{const b=e.target.closest('[data-complete]');if(!b)return;const a=state.appointments.find(a=>a.id===b.dataset.complete);if(a){a.status='done';save();render();toast('Rendez-vous terminé.');}});
$('appointment-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);const client=String(data.get('client')).trim();if(!client){toast('Renseigne le nom du client.');return;}const service=services.find(s=>s.id===data.get('service'));const when=new Date(String(data.get('when')));if(!service||!Number.isFinite(when.getTime()))return;state.appointments.push({id:'a'+Date.now()+Math.random().toString(36).slice(2),client,service:service.id,stylist:String(data.get('stylist')),when:when.toISOString(),amount:service.price,status:'todo'});const persisted=save();filter=null;upcoming=false;all=true;$('search').value='';render();$('appointment-dialog').close();e.target.reset();if(persisted)toast('Rendez-vous enregistré.');});
$('expense-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);const amount=Number(data.get('amount')),label=String(data.get('label')).trim();if(!label||!Number.isFinite(amount)||amount<=0)return;state.expenses.push({id:'e'+Date.now(),label,amount});const persisted=save();render();$('expense-dialog').close();e.target.reset();if(persisted)toast('Dépense enregistrée.');});
$('export').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({...state,stylists,services},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='sike-studio-donnees.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
render();
})();
