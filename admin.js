import {connectFirebase} from './firebase-config.js';
const $=id=>document.getElementById(id);let connection,rows=[];
const avg=r=>(r.room1Score+r.room3Score)/2;
const date=r=>r.createdAt?.toDate().toLocaleString()||'';
function clear(){rows=[];$('records').replaceChildren();$('metrics').textContent='';$('demographics').replaceChildren();$('performance').replaceChildren();$('dashboard').hidden=true;$('loginPanel').hidden=false;}
function filtered(){const q=$('search').value.toLowerCase();return rows.filter(r=>[r.username,r.ageGroup,r.education,r.field,r.feedback].join(' ').toLowerCase().includes(q));}
function render(){ $('records').replaceChildren();for(const r of filtered()){const tr=document.createElement('tr');for(const v of [r.username,r.ageGroup||'Not recorded',r.education||'Not recorded',r.field||'Not recorded',r.room1Score+'%',r.room2Score+'%',r.room3Score+'%',avg(r)+'%',r.rating+'/5',r.feedback,date(r)]){const td=document.createElement('td');td.textContent=v;tr.append(td);}const td=document.createElement('td'),b=document.createElement('button');b.textContent='Delete';b.className='analytics-delete';b.onclick=async()=>{if(!confirm('Permanently delete this submission?'))return;try{await connection.db.deleteDoc(connection.db.doc(connection.store,'submissions',r.id));await load();}catch{$('adminStatus').textContent='Deletion failed.';}};td.append(b);tr.append(td);$('records').append(tr);}if(!filtered().length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=12;td.className='analytics-empty';td.textContent=rows.length?'No matching submissions.':'No submissions yet.';tr.append(td);$('records').append(tr);}}
async function load(){const {db,store,authentication}=connection;if(!authentication.currentUser||authentication.currentUser.isAnonymous){clear();return;}try{const snap=await db.getDocsFromServer(db.query(db.collection(store,'submissions'),db.orderBy('createdAt','desc')));rows=snap.docs.map(d=>({...d.data(),id:d.id}));$('dashboard').hidden=false;$('loginPanel').hidden=true;const metrics=$('metrics');metrics.replaceChildren();for(const [label,value] of [['Total submissions',String(rows.length)],['Average quiz score',rows.length?(rows.reduce((n,r)=>n+avg(r),0)/rows.length).toFixed(1)+'%':'—'],['Average rating',rows.length?(rows.reduce((n,r)=>n+r.rating,0)/rows.length).toFixed(1)+'/5':'—']]){const card=document.createElement('div'),name=document.createElement('span'),number=document.createElement('strong');card.className='analytics-stat';name.textContent=label;number.textContent=value;card.append(name,number);metrics.append(card);}$('adminStatus').textContent='';renderCharts();render();}catch{clear();await connection.auth.signOut(authentication);$('adminStatus').textContent='Access denied or database unavailable.';}}
$('adminLogin').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;try{connection ||= await connectFirebase();await connection.auth.signInWithEmailAndPassword(connection.authentication,$('email').value,$('password').value);$('password').value='';await load();}catch(err){clear();$('adminStatus').textContent=err.message==='Firebase is not configured yet.'?err.message:'Sign-in failed. Check credentials or contact the project owner.';}finally{b.disabled=false;}};
$('logout').onclick=async()=>{clear();await connection.auth.signOut(connection.authentication);$('adminStatus').textContent='Signed out.';};$('refresh').onclick=load;$('search').oninput=render;
$('export').onclick=()=>{const escape=v=>{let s=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};const data=[['Username','Age group','Education','Field of study','Room 1','Room 2','Room 3','Quiz average','Rating','Review','Submitted'],...filtered().map(r=>[r.username,r.ageGroup||'Not recorded',r.education||'Not recorded',r.field||'Not recorded',r.room1Score,r.room2Score,r.room3Score,avg(r),r.rating,r.feedback,date(r)])].map(r=>r.map(escape).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='privacy-escape-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};

// Aggregate consenting submissions; missing legacy demographics remain visible.
function chart(parent,title,items){
 const card=document.createElement('article');card.className='analytics-chart';
 const h=document.createElement('h3');h.textContent=title;card.append(h);
 if(!items.length){const p=document.createElement('p');p.textContent='No submissions yet.';card.append(p);}
 for(const [label,value,percent] of items){const line=document.createElement('div'),text=document.createElement('p'),bar=document.createElement('progress');text.textContent=label+' — '+value;bar.max=100;bar.value=percent;bar.setAttribute('aria-label',label+' '+value);line.append(text,bar);card.append(line);}
 parent.append(card);
}
function renderCharts(){
 const demographics=$('demographics'),performance=$('performance');demographics.replaceChildren();performance.replaceChildren();
 for(const [key,title] of [['ageGroup','Age distribution'],['education','Educational level'],['field','Field of study']]){
  const counts=new Map();for(const r of rows){const v=r[key]||'Not recorded';counts.set(v,(counts.get(v)||0)+1);}
  chart(demographics,title,[...counts].sort((a,b)=>b[1]-a[1]).map(([label,n])=>[label,n+' ('+(100*n/rows.length).toFixed(1)+'%)',100*n/rows.length]));
 }
 for(const [key,title] of [['room1Score','Room 1 — Quiz'],['room2Score','Room 2 — Privacy Score'],['room3Score','Room 3 — Quiz']]){
  const values=rows.map(r=>r[key]).filter(Number.isFinite);const mean=values.length?values.reduce((a,b)=>a+b,0)/values.length:0;
  chart(performance,title,values.length?[['Average',mean.toFixed(1)+'%',mean]]:[]);
 }
}
