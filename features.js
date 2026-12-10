/* AbhayaSetu add-on: live zone map, smart case tracking, emergency alerts, central control dashboard.
   Load this file in index.html BEFORE i18n.js. No other change is needed. */
(function(){

/* ---------- zones (each zone has its own colour) ---------- */
const ZG={
 'Bus Stand Zone':   {x:8,  y:8,   w:100,h:70,col:'#8a76b0'},
 'Main Ghat':        {x:112,y:8,   w:100,h:70,col:'#1f6b50'},
 'Bridge Approach':  {x:216,y:8,   w:96, h:70,col:'#b8860b'},
 'Pushkar Ghat':     {x:8,  y:122, w:150,h:70,col:'#5385a3'},
 'Medical Camp Zone':{x:162,y:122, w:150,h:70,col:'#dc6e45'}
};
/* SAMPLE coordinates (demo only). Replace with real ghat coordinates for the event. */
const ZLL={'Main Ghat':[17.0005,81.7800],'Pushkar Ghat':[16.9990,81.7770],'Bridge Approach':[17.0050,81.7850],'Bus Stand Zone':[17.0030,81.7730],'Medical Camp Zone':[16.9960,81.7830]};
/* facilities on the public map: [x, y, zone] */
const FZ={'Medical camp':[240,165,'Medical Camp Zone'],'Drinking water':[135,40,'Main Ghat'],'Toilets':[85,165,'Pushkar Ghat'],'Help desk':[190,60,'Main Ghat'],'Parking':[260,45,'Bridge Approach'],'Shuttle stop':[40,60,'Bus Stand Zone']};

const TN={missing:'Search Team',emergency:'Response Team',special:'Assistance Team',voice:'Help Desk Team',other:'General Help Team'};
const ICON={missing:'🔍',emergency:'🚨',special:'♿',voice:'🗣️',other:'📝'};
const SC=['#5385a3','#b8860b','#8a76b0','#1f6b50','#6b7a76'];          /* colour of each status */
const DL=[3000,7000,9000,6000];                                          /* ms a case waits at step 0,1,2,3 before auto-update */
const TXT='fill:var(--ink);stroke:var(--card);stroke-width:2.5px;paint-order:stroke';
let AUTO=true;const NT=[];

/* ---------- 5 statuses for every service ---------- */
S.missing.st  =['New case','Assigned to team','Searching','Person found','Case closed'];
S.emergency.st=['New alert','Team assigned','Responding','Situation under control','Case closed'];
S.special.st  =['New request','Staff assigned','Assistance on the way','Assistance given','Case closed'];
S.voice.st    =['New request','Help staff assigned','Guidance in progress','Guidance given','Case closed'];

/* ---------- 6th service: any problem that is not in the five main services ---------- */
S.other={n:'Other Issue Help',i:'📝',c:'#2f8f9d',t:'General help team',
 d:'Facing a problem that is not listed? Tell us about it. We create a case ID and route it to the right team.',
 st:['New issue','Assigned to team','In progress','Issue resolved','Case closed']};
const OTH=['Lost belongings','Cleanliness / sanitation','Food / drinking water','Crowd / traffic','Safety concern','Parking / transport','Other'];

/* ---------- helpers ---------- */
const col=z=>ZG[z]?ZG[z].col:'#777';
const T=t=>new Date(t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});
const priorityOf=c=>{
 if(c.type==='emergency')return /Low\b/.test(c.extra||c.who)?'normal':'urgent';
 if(c.type==='missing')return /Child|Elderly/.test(c.extra||'')?'urgent':'normal';
 if(c.type==='other')return /Urgent/.test(c.extra||'')?'urgent':'normal';
 return 'normal'};
const teamFor=c=>{const i=Z.indexOf(c.zone);return (TN[c.type]||'Help Team')+(i<0?'':' '+'ABCDE'[i])};
const legend=()=>'<div class="chips" style="margin-top:8px">'+Z.map(z=>`<span class="chip"><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${col(z)};margin-right:6px"></i>${z}</span>`).join('')+'</div>';

function toast(msg){
 let b=document.getElementById('toasts');
 if(!b){b=document.createElement('div');b.id='toasts';document.body.appendChild(b)}
 const d=document.createElement('div');d.className='toast';d.textContent=msg;b.appendChild(d);
 while(b.children.length>3)b.firstChild.remove();
 setTimeout(()=>d.remove(),6000)}
function notify(c,msg,urgent){
 NT.unshift({t:Date.now(),team:c.team,msg,u:!!urgent});
 if(NT.length>30)NT.length=30;
 if(urgent)toast('🔔 '+c.team+' notified: '+msg)}

/* ---------- case life-cycle ---------- */
function move(c,s){
 c.step=s;c.at=Date.now();
 if(s===1)notify(c,c.id+' assigned to '+c.team+' ('+c.zone+').',false)}

function mk(type,who,zone,ch,step,extra){
 const c={id:'AS-'+String(++N).padStart(4,'0'),type,who,zone,ch,step:step||0,extra:extra||'',at:Date.now()};
 c.pr=priorityOf(c);c.team=teamFor(c);
 cases.unshift(c);
 if(c.pr==='urgent'&&c.step===0)notify(c,'🚨 URGENT '+S[type].n+' '+c.id+' in '+zone+'. Please respond now.',true);
 draw();return c}

function sub(type,who){
 const ex=$('#a2')?$('#a2').value:'';
 const c=mk(type,who,$('#fz').value,$('#fc').value,0,ex);
 $('#fm').hidden=true;trk(c)}

function adv(id){
 const c=cases.find(x=>x.id===id);
 if(c&&c.step<4){move(c,c.step+1);draw();if($('#trk')&&$('#trk').dataset.id===id)trk(c)}}

/* form for the 6th service */
function otherForm(){
 const s=S.other;
 $('#pb').innerHTML=`<h2>${s.i} ${s.n}</h2><p class="sub" style="font-size:14px">${s.d}</p><div class="note" style="margin-top:0"><b>In danger now?</b> Call 112 / 108 first.</div><div id="fm"><label>Type of problem</label><select id="a1">${opts(OTH)}</select><label>Describe the problem</label><textarea id="a3" rows="3" maxlength="200" placeholder="Tell us what happened and what help you need"></textarea><label>Landmark / exact place (optional)</label><input id="a4" maxlength="80"><label>How urgent is it?</label><select id="a2">${opts(['Normal','Urgent'])}</select>${base}<div id="oe" role="alert" style="color:var(--ter);margin-top:8px"></div><button class="btn" style="margin-top:16px;width:100%" onclick="submitOther()">Submit issue</button><div class="note">Only report genuine problems. Fake or prank reports delay help for others.</div></div><div id="rs"></div>`;
 $('#ov').hidden=false}
function submitOther(){
 const d=$('#a3').value.trim();
 if(d.length<5){$('#oe').textContent='Please describe the problem (at least 5 characters).';return}
 const lm=$('#a4').value.trim();
 sub('other',$('#a1').value+' · '+d+(lm?' @ '+lm:''))}
const op0=window.op;
function op2(k){if(k==='other')return otherForm();return op0(k)}

function ackAlert(id){const c=cases.find(x=>x.id===id);if(c){c.ack=true;draw()}}
function togAuto(){AUTO=!AUTO;draw()}

/* visitor's tracking popup */
function trk(c){
 const s=S[c.type];
 $('#rs').innerHTML=`<div id="trk" data-id="${c.id}"><div class="id">${c.id}</div><small style="color:var(--mut)">Owner: ${s.t}${c.step>=1?' · Team: '+esc(c.team):''}${c.type==='special'&&c.step>=2?' · Staff assigned: Asha (Telugu, Hindi)':''}</small><div class="steps">${s.st.map((t,i)=>`<div class="st ${i<c.step?'d':''} ${i===c.step?'c':''}"><i>${i<=c.step?'✓':i+1}</i>${t}</div>`).join('')}</div>${c.step<4?`<button class="btn" onclick="adv('${c.id}')">Simulate staff update</button><div><small style="color:var(--mut)">The status also updates automatically.</small></div>`:'<b style="color:var(--g)">Case closed ✓</b>'}</div>`}

/* ---------- map drawing (used by public map and supervisor map) ---------- */
function zoneSVG(o){
 let s='<svg class="map" viewBox="0 0 320 200" role="img" aria-label="Zone map">';
 s+='<path d="M0 85 Q40 78 80 85 T160 85 T240 85 T320 85 V115 Q280 122 240 115 T160 115 T80 115 T0 115Z" fill="#5385a3" opacity=".35"/>';
 s+='<rect x="246" y="80" width="12" height="40" fill="#8a8a8a" opacity=".7"/>';
 s+='<text x="150" y="104" font-size="9" font-style="italic" style="fill:var(--ink)" opacity=".6">Godavari River</text>';
 Z.forEach(z=>{
  const g=ZG[z],hl=o.hl===z;
  s+=`<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="8" fill="${g.col}" fill-opacity="${hl?.38:.22}" stroke="${g.col}" stroke-width="${hl?3:1.5}"/>`;
  s+=`<text x="${g.x+6}" y="${g.y+12}" font-size="9" font-weight="700" style="fill:var(--ink)">${z}</text>`;
  if(o.cases){
   const a=cases.filter(c=>c.zone===z&&c.step<4),m=a.filter(c=>c.type==='missing').length;
   s+=`<text x="${g.x+6}" y="${g.y+23}" font-size="7.5" style="fill:var(--ink)" opacity=".8">Open ${a.length} · Missing ${m}</text>`;
   a.slice(0,18).forEach((c,i)=>{
    const x=g.x+14+(i%6)*14,y=g.y+38+Math.floor(i/6)*12;
    s+=`<text x="${x}" y="${y}" font-size="10" text-anchor="middle" class="${c.pr==='urgent'&&c.step<3?'pulse':''}"><title>${c.id} · ${S[c.type].n} · ${esc(c.team)} · ${S[c.type].st[c.step]}</title>${c.step>=3?'✅':ICON[c.type]}</text>`});
   if(a.length>18)s+=`<text x="${g.x+g.w-6}" y="${g.y+g.h-4}" font-size="8" text-anchor="end" style="fill:var(--ink)">+${a.length-18} more</text>`}
 });
 if(o.you&&o.dest)s+=`<line x1="${o.you[0]}" y1="${o.you[1]}" x2="${o.dest[0]}" y2="${o.dest[1]}" stroke="#ffb300" stroke-width="2.5" stroke-dasharray="6 4"/>`;
 if(o.fac)Object.keys(FZ).forEach(n=>{
  const f=FZ[n],sel=o.sel===n;
  s+=`<circle cx="${f[0]}" cy="${f[1]}" r="${sel?7:4}" fill="${sel?'#c62828':'#fff'}" stroke="#17302b" stroke-width="1.5"><title>${n}</title></circle>`;
  if(sel){const e=f[0]>230;s+=`<text x="${f[0]+(e?-10:10)}" y="${f[1]+3}" text-anchor="${e?'end':'start'}" font-size="9" font-weight="700" style="${TXT}">${n}</text>`}});
 if(o.you){
  s+=`<circle cx="${o.you[0]}" cy="${o.you[1]}" r="7" fill="#1f6b50" stroke="#fff" stroke-width="2"/>`;
  s+=`<text x="${o.you[0]}" y="${o.you[1]+18}" text-anchor="middle" font-size="8" font-weight="700" style="${TXT}">You are here</text>`}
 return s+'</svg>'}

/* ---------- PUBLIC "Maps & Directions" popup (zone colours + live location) ---------- */
function mapv(h){
 $('#pb').innerHTML=h+`<label>Where are you?</label><div style="display:flex;gap:8px"><select id="mz" onchange="mp()" style="flex:1">${opts(Z)}</select><button class="btn sm" onclick="liveLoc()">📍 Live location</button></div><div id="ml"></div><label>Where do you want to go?</label><select id="mf" onchange="mp()">${opts(Object.keys(FZ))}</select><div id="mo"></div>`;
 $('#ov').hidden=false;mp()}

function mp(){
 const f=$('#mf').value,zn=$('#mz').value,fa=FZ[f],g=ZG[zn];
 const you=[g.x+g.w/2,g.y+g.h/2+10];
 $('#mo').innerHTML=zoneSVG({fac:true,you,dest:[fa[0],fa[1]],hl:zn,sel:f})+legend()+`<div class="say">✅ <b>Verified:</b> ${f} is in <b>${fa[2]}</b>. You are in <b>${zn}</b>. Follow the signs or ask the nearest staff member to guide you. (Sample map, not to scale.)</div>`}

function liveLoc(){
 const m=$('#ml');
 m.innerHTML='<div class="say">📍 Finding your live location…</div>';
 if(!navigator.geolocation){m.innerHTML='<div class="say">Live location is not supported on this device. Please choose your zone above.</div>';return}
 navigator.geolocation.getCurrentPosition(p=>{
  if(!$('#mz'))return;
  const la=p.coords.latitude,lo=p.coords.longitude;let best=Z[0],bd=1e9;
  Z.forEach(z=>{const d=Math.hypot((la-ZLL[z][0])*111,(lo-ZLL[z][1])*106);if(d<bd){bd=d;best=z}});
  $('#mz').value=best;mp();
  $('#ml').innerHTML=`<div class="say">📍 Location found (${la.toFixed(4)}, ${lo.toFixed(4)}). Nearest zone: <b>${best}</b>.${bd>5?' You seem to be far from the Pushkaralu area, so this demo shows the nearest sample zone.':''}</div>`;
 },()=>{if($('#ml'))$('#ml').innerHTML='<div class="say">Could not get your location. Please allow location access, or choose your zone above.</div>'},{enableHighAccuracy:true,timeout:10000})}

/* ---------- SUPERVISOR dashboard rendering ---------- */
function renderKPI(){
 const open=cases.filter(c=>c.step<4).length;
 $('#s1').textContent=cases.length;$('#s2').textContent=open;
 const res=cases.filter(c=>c.step>=3).length,pend=cases.filter(c=>c.step<3).length;
 const miss=cases.filter(c=>c.type==='missing').length;
 const teams=new Set(cases.filter(c=>c.step>=1&&c.step<=3).map(c=>c.team)).size;
 const urg=cases.filter(c=>c.pr==='urgent'&&c.step<3).length;
 const k=(n,l,st)=>`<div class="kpi"${st?' style="'+st+'"':''}><b>${n}</b><small>${l}</small></div>`;
 $('#kp').innerHTML=k(cases.length,'Total cases')+k(miss,'Missing cases')+k(res,'Resolved')+k(pend,'Pending')+k(teams,'Active teams')+k(urg,'Urgent now',urg?'background:rgba(198,40,40,.18)':'')}

function renderAlerts(){
 const a=cases.filter(c=>c.pr==='urgent'&&c.step<3&&!c.ack);
 $('#al').innerHTML=a.length?`<div class="alert"><b>🚨 EMERGENCY PRIORITY ALERTS (${a.length})</b>${a.map(c=>`<div class="ar"><span><b>${c.id}</b> · ${S[c.type].n} · ${esc(c.zone)} · ${esc(c.team)} · ${S[c.type].st[c.step]}</span><button class="btn sm" onclick="ackAlert('${c.id}')">Acknowledge</button></div>`).join('')}</div>`:''}

function renderFilters(){
 const ks=['all','urgent',...Object.keys(S).filter(k=>k!=='maps')];
 $('#fb').innerHTML=ks.map(k=>`<button class="f ${flt===k?'on':''}" onclick="flt='${k}';draw()">${k==='all'?'All':k==='urgent'?'🚨 Urgent':S[k].n}</button>`).join('')+`<button class="f" onclick="togAuto()">${AUTO?'⏸ Auto-update: ON':'▶ Auto-update: OFF'}</button>`}

function det(c){
 if(c.type!=='other')return nm(c);
 const t=c.who.length>70?c.who.slice(0,70)+'…':c.who;
 return `<span title="${esc(c.who)}">${esc(t)}</span>`}

function row(c){
 const s=S[c.type],urg=c.pr==='urgent'&&c.step<4;
 const team=c.step>=1?esc(c.team):(c.pr==='urgent'?esc(c.team)+' (alerted)':'Waiting for assignment');
 return `<tr class="${urg?'urg':''} ${urg&&!c.ack&&c.step<3?'blink':''}"><td><b>${c.id}</b>${c.pr==='urgent'?'<br><span class="tag" style="background:#c62828">🚨 URGENT</span>':''}</td><td><span class="tag" style="background:${s.c}">${s.n}</span></td><td><span class="tag" style="background:${col(c.zone)}">${esc(c.zone)}</span></td><td>${c.ch}</td><td>${det(c)}</td><td>${team}</td><td><div class="pr"><i style="width:${(c.step+1)*20}%"></i></div></td><td><span class="tag" style="background:${SC[c.step]}">${s.st[c.step]}</span></td><td>${c.step<4?`<button class="btn sm" onclick="adv('${c.id}')">Advance</button>`:'✓'}</td></tr>`}

function renderTable(){
 const rank=c=>c.step>=4?2:(c.pr==='urgent'?0:1);
 const list=cases.filter(c=>flt==='all'||(flt==='urgent'?c.pr==='urgent':c.type===flt))
  .map((c,i)=>[c,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0]);
 $('#tb').innerHTML=list.map(row).join('')||'<tr><td colspan="9">No cases yet.</td></tr>'}

function renderZones(){
 $('#zm').innerHTML=zoneSVG({cases:true});
 const ms=cases.filter(c=>c.type==='missing'&&c.step<4);
 $('#ml2').innerHTML='<b>Missing cases by zone</b>'+(ms.length?ms.map(c=>`<div style="margin-top:4px"><span class="tag" style="background:${col(c.zone)}">${esc(c.zone)}</span> ${c.id} → ${c.step>=1?esc(c.team):'awaiting team'} · ${S.missing.st[c.step]}</div>`).join(''):'<div style="margin-top:4px;color:var(--mut)">No open missing-person cases.</div>');
 const line=(label,a)=>{
  const tm=new Set(a.filter(c=>c.step>=1&&c.step<=3).map(c=>c.team)).size;
  return `<td>${label}</td><td>${a.length}</td><td>${a.filter(c=>c.type==='missing').length}</td><td>${a.filter(c=>c.step<3).length}</td><td>${a.filter(c=>c.step>=3).length}</td><td>${a.filter(c=>c.pr==='urgent'&&c.step<3).length}</td><td>${tm}</td>`};
 $('#zs').innerHTML='<table style="min-width:440px"><thead><tr><th>Zone</th><th>Total</th><th>Missing</th><th>Pending</th><th>Resolved</th><th>Urgent</th><th>Teams</th></tr></thead><tbody>'
  +Z.map(z=>'<tr>'+line(`<span class="tag" style="background:${col(z)}">${z}</span>`,cases.filter(c=>c.zone===z))+'</tr>').join('')
  +'<tr style="font-weight:700">'+line('All zones',cases)+'</tr></tbody></table>'}

function renderNotes(){
 $('#nl').innerHTML=NT.length?NT.slice(0,8).map(n=>`<div style="padding:5px 0;border-top:1px solid var(--line);font-size:13.5px${n.u?';color:#e53935;font-weight:700':''}">${T(n.t)} · <b>${esc(n.team)}</b> — ${esc(n.msg)}</div>`).join(''):'<small style="color:var(--mut)">No notifications yet.</small>'}

function draw(){
 renderKPI();renderAlerts();renderFilters();renderTable();renderZones();renderNotes()}

/* ---------- one-time set-up ---------- */
const st=document.createElement('style');
st.textContent=`
.urg td{background:rgba(198,40,40,.10)}
.urg td:first-child{border-left:4px solid #c62828}
.blink td{animation:blk 1.2s infinite}
@keyframes blk{50%{background:rgba(198,40,40,.28)}}
.alert{background:#c62828;color:#fff;border-radius:14px;padding:12px 14px;margin-bottom:12px;animation:ring 1.4s infinite}
@keyframes ring{50%{box-shadow:0 0 0 6px rgba(198,40,40,.3)}}
.alert .ar{display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:6px 0;border-top:1px solid rgba(255,255,255,.3);margin-top:6px;font-size:14px}
.alert .btn{background:#fff;color:#c62828}
textarea{width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;resize:vertical}
.pulse{animation:pl 1s infinite}
@keyframes pl{50%{opacity:.25}}
#toasts{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;flex-direction:column;gap:8px;max-width:min(340px,calc(100vw - 28px))}
.toast{background:#c62828;color:#fff;padding:10px 14px;border-radius:12px;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.3);animation:u .25s}`;
document.head.appendChild(st);

const kp=$('#kp');
const al=document.createElement('div');al.id='al';kp.before(al);
const cc=document.createElement('div');cc.id='cc';
cc.innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;margin-bottom:14px">
<div class="box"><h4>🗺️ Live zone map</h4><div id="zm"></div><div id="zl"></div><div id="ml2" style="font-size:13.5px;margin-top:10px"></div></div>
<div class="box"><h4>📊 Zone-wise statistics</h4><div class="tw" id="zs"></div></div></div>
<div class="box" style="margin-bottom:14px"><h4>🔔 Team notifications</h4><div id="nl"></div></div>`;
kp.after(cc);
$('#zl').innerHTML=legend();
$('#tb').closest('table').querySelector('thead').innerHTML='<tr><th>Case</th><th>Service</th><th>Zone</th><th>Channel</th><th>Details</th><th>Team</th><th>Progress</th><th>Status</th><th></th></tr>';

/* cases that were created before this file loaded */
cases.forEach(c=>{c.extra=c.extra||'';c.at=Date.now();c.pr=priorityOf(c);c.team=teamFor(c)});

/* make the page use the new versions */
Object.assign(window,{mk,sub,adv,trk,draw,mapv,mp,liveLoc,ackAlert,togAuto,submitOther});
window.op=op2;

/* show the 6th card next to the original five */
$('#sg').innerHTML=Object.keys(S).map((k,i)=>`<button class="card" onclick="op('${k}')"><div class="dot" style="background:${S[k].c}">${S[k].i}</div><h3>0${i+1} ${S[k].n}</h3><p>${S[k].d}</p><em>Try it →</em></button>`).join('');

/* smart tracking: statuses move forward automatically */
setInterval(()=>{
 if(!AUTO)return;
 const now=Date.now();let ch=false;
 cases.forEach(c=>{
  if(c.step<4&&now-c.at>=DL[c.step]*(c.pr==='urgent'?.5:1)){move(c,c.step+1);ch=true}});
 if(ch){draw();const t=$('#trk');if(t){const c=cases.find(x=>x.id===t.dataset.id);if(c)trk(c)}}
},1000);

draw();
})();