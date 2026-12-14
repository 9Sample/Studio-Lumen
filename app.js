{
/* =========================================================================
   STUDIO LUMEN · PROJET 01 · prototype v0.2
   Couches séparées pour un portage natif (SwiftUI ou React Native/Expo) :
   0 utils · 1 icônes · 2 DATA (adaptateurs WHOOP / HealthKit / Calendrier / Météo, simulés)
   3 INSIGHTS (moteur de recommandations) · 4 AI (assistant, fournisseur local simulé)
   5 NOTIFICATIONS · 6 STORE (paramètres, stockage local) · 7 NAVIGATION
   8 COMPOSANTS (anneaux, graphiques) · 9 ÉCRANS · 10 ACTIONS
   ========================================================================= */

/* ---------- 0. UTILS ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const pad=n=>String(n).padStart(2,'0');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromKey=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const sod=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
const fmt=(d,o)=>new Intl.DateTimeFormat('fr-FR',o).format(d);
const hm=m=>{m=Math.round(m);if(Math.abs(m)<60)return `${m} min`;return `${Math.floor(m/60)} h ${pad(m%60)}`};
const clk=m=>{m=((Math.round(m)%1440)+1440)%1440;return `${pad(Math.floor(m/60))}:${pad(m%60)}`};
const clkF=m=>{m=((Math.round(m)%1440)+1440)%1440;return `${Math.floor(m/60)} h ${pad(m%60)}`};
const nf=(v,d=0)=>v.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0;
const sd=a=>{const m=avg(a);return Math.sqrt(avg(a.map(x=>(x-m)**2)))};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const NOW=()=>new Date();
const TODAY=sod(new Date());
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};

/* ---------- 1. ICONS (→ SF Symbols) ---------- */
const P={
 home:'<path d="M3.5 10.5 12 4l8.5 6.5V20H15v-5.5H9V20H3.5z"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
 bolt:'<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 spark:'<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 15.5c.2 1.5 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
 bell:'<path d="M6 9.5a6 6 0 1 1 12 0c0 5.5 2.5 7.5 2.5 7.5h-17S6 15 6 9.5z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 back:'<path d="m15 5-7 7 7 7"/>',chev:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',
 heart:'<path d="M12 20s-8-4.6-8-10.2A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>',
 pulse:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
 wave:'<path d="M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>',
 steps:'<path d="M8 3c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM6 15h4v2a2 2 0 0 1-4 0zM16 7c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM14 19h4v1a2 2 0 0 1-4 0z"/>',
 flame:'<path d="M12 21c-4 0-7-2.8-7-6.6 0-3.4 2.4-5.4 3.6-8.4.5 2 1.6 3 2.7 3.4C11.6 6.6 13.6 4 15.5 3c-.3 2.6.6 4.6 2 6.4 1.2 1.6 1.5 3 1.5 4.9C19 18.2 16 21 12 21z"/>',
 ball:'<circle cx="12" cy="12" r="9"/><path d="m12 7.5 4 2.9-1.5 4.6h-5L8 10.4z"/><path d="M12 7.5V3M16 10.4l4.3-1.4M14.5 15l2.7 3.7M9.5 15l-2.7 3.7M8 10.4 3.7 9"/>',
 dumb:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
 run:'<circle cx="14" cy="4.5" r="1.8"/><path d="M8 21l3-6 3 2v4M6 11l3-3h4l2 4 3 1M11 15l-1-4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
 cam:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
 cloud:'<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5 4.8 4.8 0 0 1 17.5 18z"/>',
 rain:'<path d="M7 15a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 5.5 4.8 4.8 0 0 1 17.5 15z"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/>',
 pcloud:'<path d="M8 4.5v1M3.5 9h1M4.8 5.8l.7.7M11.2 5.8l-.7.7"/><path d="M5.6 11.5A3 3 0 1 1 10.8 8"/><path d="M8.5 19a3.8 3.8 0 0 1-.4-7.6A5 5 0 0 1 17.8 11 4 4 0 0 1 17.5 19z"/>',
 nmoon:'<path d="M17 13.5A6 6 0 0 1 10.5 7 6 6 0 1 0 17 13.5z"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 send:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 down:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
 link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="8" r="1.2"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
 pin:'<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
 drop:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8h.01"/>',
 report:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
 shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/>',
 plug:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
 phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>'
};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;

/* ---------- 2. DATA LAYER ----------
   Chaque source est un adaptateur avec un statut. En production :
   WhoopAdapter → API WHOOP (OAuth, via backend), HealthKitAdapter → HealthKit (natif),
   CalendarAdapter → EventKit, WeatherAdapter → WeatherKit. Ici : générateur déterministe. */
const INTEGRATIONS=[
 {id:'whoop',name:'WHOOP',icon:'pulse',real:'Prévue en premier',reads:'Récupération, effort, FC, HRV, FC au repos, sommeil et phases, dette et besoin de sommeil, activités, calories',how:'Autorisation OAuth de ton compte WHOOP, gérée par le serveur sécurisé (Supabase). Le secret de l\'application ne quitte jamais le serveur.'},
 {id:'health',name:'Apple Santé',icon:'heart',real:'À venir',reads:'Pas, distance, énergie active, FC, sommeil, entraînements',how:'Apple ne permet l\'accès à HealthKit que depuis une app iPhone native. Une app web installée ne peut pas le lire : ce sera possible avec la version native.'},
 {id:'calendar',name:'Calendrier Apple',icon:'cal',real:'À venir',reads:'Événements du jour et des jours suivants',how:'Accès direct depuis l\'app native (EventKit), ou abonnement à un calendrier iCloud partagé en attendant.'},
 {id:'strava',name:'Strava',icon:'run',real:'À venir',reads:'Activités, parcours, segments',how:'Autorisation OAuth Strava via le serveur sécurisé.'},
 {id:'garmin',name:'Garmin',icon:'phone',real:'À venir',reads:'Activités, données cardio, sommeil',how:'Programme partenaire Garmin Connect, sur demande d\'accès.'},
 {id:'oura',name:'Oura',icon:'target',real:'À venir',reads:'Sommeil, préparation, température',how:'Autorisation OAuth Oura via le serveur sécurisé.'}
];
const MORE_SERVICES=[['Polar','Entraînements et cardio'],['Withings','Poids, composition corporelle, sommeil'],['Google Agenda','Événements'],['Fitbit','Activité et sommeil'],['Suunto','Entraînements outdoor']];
const ISTATE={sim:['mid','Simulé'],connected:['good','Connecté'],off:['','Non connecté'],soon:['acc','À venir']};
const integ=id=>S().integrations[id]||{state:'soon'};
const rel=ts=>{if(!ts)return 'jamais';const m=Math.round((Date.now()-ts)/6e4);if(m<1)return "à l'instant";if(m<60)return `il y a ${m} min`;const h=Math.round(m/60);if(h<24)return `il y a ${h} h`;return 'le '+fmt(new Date(ts),{day:'numeric',month:'short'})};
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function genStages(inBed,r){
 const segs=[];let t=0;const end=inBed-4;
 const push=(s,d)=>{if(t>=end)return;const b=Math.min(end,t+Math.max(2,Math.round(d)));const last=segs[segs.length-1];if(last&&last.s===s)last.b=b;else segs.push({s,a:t,b});t=b};
 push('awake',7+r()*12);
 for(let c=0;t<end;c++){
  const L=84+r()*16,deep=L*Math.max(.03,.33-c*.075+(r()-.5)*.08),rem=L*Math.min(.42,.13+c*.07+(r()-.5)*.06),light=L-deep-rem;
  push('light',light*.55);push('deep',deep);push('light',light*.45);push('rem',rem);
  if(r()<.32)push('awake',2+r()*7);
 }
 segs.push({s:'awake',a:end,b:inBed});
 return segs;
}

const DB=(()=>{
 const r=rng(20261214);
 const n=()=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const N=400,days=[],acts=[];
 let debt=25,prevStrain=10,prevMatch=false,hrvB=60,rhrB=54;
 for(let i=N;i>=0;i--){
  const date=addDays(TODAY,-i),dow=date.getDay(),key=dkey(date),isToday=i===0,tr=(N-i)/N;
  const lateNight=dow===6||dow===0; // nuit de ven→sam, sam→dim
  let bed=(lateNight?1450+n()*30:1392+n()*26-tr*12)+(prevMatch?28:0);
  let wake=(dow===0||dow===6)?520+n()*28:423+n()*9;
  if(isToday){bed=1447;wake=426}
  bed=Math.round(bed);wake=Math.round(wake)+1440;
  const inBed=wake-bed,segs=genStages(inBed,r);
  const tot={awake:0,light:0,deep:0,rem:0};segs.forEach(s=>tot[s.s]+=s.b-s.a);
  const asleep=inBed-tot.awake;
  const need=480+Math.max(0,prevStrain-10)*4+Math.min(debt*.3,35);
  const eff=asleep/inBed,deepP=tot.deep/asleep;
  const score=clamp(Math.round(asleep/need*88+(deepP-.16)*80+(eff-.88)*60+4),30,100);
  debt=clamp(Math.round(debt*.55+(480-asleep)*.8),0,240);
  const hrv=Math.round(hrvB+tr*7+n()*5-(prevStrain-11)*1.1+(score-80)*.2);
  const rhr=Math.round(rhrB-tr*2.5+n()*1.4+(prevStrain-11)*.35-(score-80)*.04);
  const rec=clamp(Math.round(52+(hrv-(hrvB+tr*7))*2.3-(rhr-(rhrB-tr*2.5))*2.6+(score-78)*.75+n()*4),6,99);
  // activités du jour
  const dayActs=[];
  const mk=(type,sub,start,dur,avgHR,maxHR,strain,dist)=>{
   const z=[.08,.18,.3,.28,.16].map((p,j)=>p+(avgHR-145)/100*(j-2)*.18).map(x=>Math.max(.02,x));const zs=z.reduce((a,b)=>a+b);
   const a={id:key+type,key,type,sub,start,dur:Math.round(dur),avgHR:Math.round(avgHR),maxHR:Math.round(maxHR),strain:+strain.toFixed(1),
    kcal:Math.round(dur*(avgHR-60)*.115),dist:dist?+dist.toFixed(1):null,zones:z.map(x=>Math.round(x/zs*dur))};
   a.load=Math.round(a.dur*(a.avgHR-55)/10);dayActs.push(a);acts.push(a);
  };
  if(!isToday){
   if((dow===2||dow===4)&&r()<.9)mk('foot','Entraînement',1170,86+r()*12,138+r()*10,176+r()*12,12.4+r()*2.6,5.6+r()*1.6);
   if(dow===6&&(i<=7||r()<.9))mk('foot','Match',900,92+r()*6,151+r()*9,186+r()*9,15+r()*3,8+r()*2);
   if(dow===3&&r()<.45)mk('gym','Renforcement',1110,48+r()*15,112+r()*10,150+r()*10,8.6+r()*2.4,null);
   if(dow===0&&r()<.35)mk('run','Course à pied',600,32+r()*14,148+r()*8,172+r()*8,10.8+r()*2,5.5+r()*2.5);
  }
  const maxA=dayActs.reduce((m,a)=>Math.max(m,a.strain),0);
  let strain=dayActs.length?Math.min(20.9,maxA+1.6+r()*1.8):5.2+r()*4;
  let steps=Math.round(6200+r()*4200+(dayActs.some(a=>a.type==='foot')?6800:0)+(dayActs.some(a=>a.type==='run')?6500:0));
  let p=1;
  if(isToday){p=clamp((nowMin()-420)/960,.06,1);strain=Math.max(.4,strain*p);steps=Math.round(steps*p)}
  const kcal=Math.round(1850*(isToday?Math.max(.3,p):1)+strain*58+n()*60);
  const dist=+(steps*.00074).toFixed(1);
  let energy=clamp(Math.round(rec*.55+score*.35-debt*.06+10),5,98);
  const d={key,date,dow,isToday,rec,hrv,rhr,strain:+strain.toFixed(1),steps,dist,kcal,energy,acts:dayActs,
   sleep:{bed,wake,inBed,asleep,need:Math.round(need),score,debt,eff,segs,...tot}};
  days.push(d);
  prevStrain=d.strain;prevMatch=dayActs.some(a=>a.sub==='Match');
 }
 // régularité (écart-type des couchers sur 7 nuits)
 days.forEach((d,i)=>{const w=days.slice(Math.max(0,i-6),i+1).map(x=>x.sleep.bed);d.sleep.reg=clamp(Math.round(100-sd(w)*1.05),35,99)});
 const byKey=Object.fromEntries(days.map(d=>[d.key,d]));
 const actById=Object.fromEntries(acts.map(a=>[a.id,a]));
 return {days,byKey,acts,actById};
})();
const day=k=>DB.byKey[k];
const today=()=>DB.days[DB.days.length-1];
const range=(endKey,n)=>{const i=DB.days.findIndex(d=>d.key===endKey);return DB.days.slice(Math.max(0,i-n+1),i+1)};
const baseline=(k,n=30,f)=>avg(range(k,n+1).slice(0,-1).map(f));

/* Calendrier simulé (→ EventKit) */
const CAL={
 events(date){
  const off=Math.round((sod(date)-TODAY)/864e5),dow=date.getDay();
  const E=(s,e,t,k,loc='')=>({s,e,t,k,loc});
  if(off===0)return[E(525,555,'Point équipe','work','Visio'),E(600,720,'Atelier design · Projet 01','work','Studio Lumen'),E(750,810,'Déjeuner avec Léa','perso','Centre-ville'),E(840,990,'Développement du prototype','work'),E(1020,1050,'Appel fournisseur','work'),E(1110,1155,'Récupération active · mobilité','sport','Maison')];
  if(off===1)return[E(510,570,'Rendez-vous client','work','Bureau'),E(600,720,'Atelier Studio Lumen','work'),E(750,810,'Déjeuner','perso'),E(840,1020,'Développement','work'),E(1230,1335,'Match de coupe','match','Stade municipal')];
  if(off===2)return[E(570,630,'Réunion Studio Lumen','work'),E(780,1020,'Développement','work'),E(1110,1170,'Renforcement léger','sport','Salle')];
  const ev=[];
  if(dow>=1&&dow<=5)ev.push(E(540,570,'Point équipe','work'),E(600,720,'Bloc de travail','work'),E(750,810,'Déjeuner','perso'),E(840,1050,'Développement','work'));
  if(dow===2||dow===4)ev.push(E(1170,1260,'Entraînement football','sport','Stade'));
  if(dow===6)ev.push(E(900,1005,'Match de championnat','match','Stade'));
  if(dow===0)ev.push(E(690,810,'Brunch en famille','perso'));
  return ev;
 }
};
const EVC={work:'var(--ink3)',perso:'#7aa7ff',sport:'var(--good)',match:'var(--acc)'};

/* Météo simulée (→ WeatherKit) */
const WX={
 at(date){const r=rng(date.getDate()*31+date.getMonth()*7);const base=Math.round(5+r()*6);const conds=['pcloud','cloud','sun','rain'];const c=conds[Math.floor(r()*4)];
  const lbl={pcloud:'Éclaircies',cloud:'Nuageux',sun:'Ensoleillé',rain:'Averses'}[c];
  return{temp:base,min:base-4,max:base+3,c,lbl,rain:c==='rain'?70:Math.round(r()*30),
   hours:[8,11,14,17,20,23].map((h,j)=>({h,t:base-2+Math.round(Math.sin((h-6)/18*Math.PI)*4),c:h>=18?'nmoon':conds[Math.floor(r()*3)]}))}}
};

/* ---------- 6. STORE (→ @Observable / Zustand ; Supabase plus tard) ---------- */
const KEY='lumen.p01.v1';
const DEF_INT=()=>{const t=Date.now();return{whoop:{state:'sim',lastSync:t-12*6e4},health:{state:'sim',lastSync:t-9*6e4},calendar:{state:'sim',lastSync:t-4*6e4},strava:{state:'soon'},garmin:{state:'soon'},oura:{state:'soon'}}};
const DEFAULTS={pseudo:'Mathis',firstName:'Mathis',lastName:'',avatar:{kind:'initials'},integrations:DEF_INT(),theme:'dark',moment:'auto',sleepGoal:480,sessionsGoal:3,stepsGoal:10000,
 notif:{wake:true,bed:true,act:true,week:true,actThreshold:12,weekTime:'19:00',bedLead:45},
 sim:[],read:[],chat:[]};
const store={
 s:(()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return v?{...DEFAULTS,...v,notif:{...DEFAULTS.notif,...(v.notif||{})},integrations:{...DEF_INT(),...(v.integrations||{})}}:structuredClone(DEFAULTS)}catch{return structuredClone(DEFAULTS)}})(),
 save(){try{localStorage.setItem(KEY,JSON.stringify(this.s));return true}catch{toast('Stockage plein : modification non enregistrée');return false}},
 set(patch){Object.assign(this.s,typeof patch==='function'?patch(this.s):patch);this.save()},
 wipe(){this.s={...structuredClone(DEFAULTS),integrations:DEF_INT()};try{localStorage.removeItem(KEY)}catch{}}
};
const S=()=>store.s;

/* ---------- 3. INSIGHTS ENGINE (règles explicables ; remplaçable par un modèle) ---------- */
const recState=v=>v>=67?['good','Élevée','var(--good)']:v>=34?['mid','Moyenne','var(--mid)']:['low','Faible','var(--low)'];
const strainTarget=(rec,match)=>{const t=rec>=67?[14,17]:rec>=34?[10,13]:[6,9];return match?[Math.min(t[0],8),Math.min(t[1],11)]:t};
const momentNow=()=>{const m=S().moment;if(m!=='auto')return m;const h=new Date().getHours();return h<12?'morning':h<18?'afternoon':'evening'};
const firstEvent=date=>CAL.events(date).sort((a,b)=>a.s-b.s)[0];
const nextEvent=()=>{const t=nowMin();const ev=CAL.events(TODAY).filter(e=>e.e>t).sort((a,b)=>a.s-b.s);if(ev.length)return{...ev[0],date:TODAY};const tm=addDays(TODAY,1);const f=firstEvent(tm);return f?{...f,date:tm}:null};
const hasMatch=date=>CAL.events(date).find(e=>e.k==='match');
function bedPlan(key){
 const d=day(key),date=fromKey(key),tm=addDays(date,1),fe=firstEvent(tm),match=hasMatch(tm);
 const wake=fe?Math.min(fe.s-75,465):480;
 const debtBonus=Math.min(Math.round(d.sleep.debt*.5),40);
 const strainBonus=d.strain>14?15:d.strain>12?8:0;
 const matchBonus=match?15:0;
 const need=S().sleepGoal+debtBonus+strainBonus+matchBonus;
 let bed=wake+1440-need-15;bed=Math.round(bed/5)*5;
 const reasons=[[`Objectif de sommeil`,hm(S().sleepGoal)]];
 if(debtBonus)reasons.push([`Rattrapage de dette`,`+${debtBonus} min`]);
 if(strainBonus)reasons.push([`Effort du jour (${nf(d.strain,1)})`,`+${strainBonus} min`]);
 if(matchBonus)reasons.push([`Match demain`,`+${matchBonus} min`]);
 reasons.push(['Endormissement moyen','15 min']);
 return{bed,wake,need,reasons,fe,match,tm};
}
function sleepAnalysis(d){
 const s=d.sleep,goal=S().sleepGoal,diff=s.asleep-goal,b=baseline(d.key,14,x=>x.sleep.deep),deepDiff=s.deep-b;
 let t=`Tu as dormi <b>${hm(s.asleep)}</b> cette nuit, soit ${diff<0?`<b>${hm(-diff)} de moins</b> que`:`${hm(diff)} de plus que`} ton objectif. `;
 t+=Math.abs(deepDiff)<8?`Ton sommeil profond (${hm(s.deep)}) est proche de ta moyenne. `:deepDiff<0?`Ton sommeil profond est également <b>inférieur à ta moyenne</b> habituelle (${hm(s.deep)} contre ${hm(b)}). `:`Ton sommeil profond est supérieur à ta moyenne (${hm(s.deep)} contre ${hm(b)}), bon signe pour la récupération physique. `;
 if(s.debt>45)t+=`Ta dette de sommeil atteint ${hm(s.debt)}. `;
 t+=d.rec<50?`Privilégie une journée moins intense si tu ressens de la fatigue.`:`Tu peux aborder la journée normalement en restant attentif à ton énergie.`;
 return t;
}
function mainReco(){
 const d=today(),m=momentNow(),[,st]=recState(d.rec),tm=addDays(TODAY,1),match=hasMatch(tm),tg=strainTarget(d.rec,match),bp=bedPlan(d.key);
 if(m==='morning')return `Récupération ${st.toLowerCase()} (${d.rec} %) après ${hm(d.sleep.asleep)} de sommeil. ${match?`Ton match est demain à ${clkF(match.s)} : garde de l'énergie, vise un effort entre ${tg[0]} et ${tg[1]} aujourd'hui.`:`Vise un effort entre ${tg[0]} et ${tg[1]} aujourd'hui.`}`;
 if(m==='afternoon')return `Tu es à ${nf(d.strain,1)} d'effort. ${match?`Garde ta séance de mobilité de ${clkF(1110)} légère : le match de demain compte davantage.`:`Il te reste de la marge jusqu'à ${tg[1]}.`} Une courte pause au calme aiderait ton énergie, aujourd'hui estimée à ${d.energy} %.`;
 return `Commence à ralentir vers ${clkF(bp.bed-60)} : écrans en mode nuit, lumière tamisée. Couche-toi à ${clkF(bp.bed)} pour dormir ${hm(bp.need)} ${match?'avant ton match':'cette nuit'}.`;
}
function dayRecos(d){
 const r=[],tm=addDays(fromKey(d.key),1),match=hasMatch(tm),tg=strainTarget(d.rec,match),bp=bedPlan(d.key);
 if(match)r.push(['ball',`Match demain à ${clkF(match.s)}. Évite les efforts intenses aujourd'hui et garde ta séance de mobilité légère.`]);
 r.push(['bolt',`Effort conseillé : entre ${tg[0]} et ${tg[1]} (actuel ${nf(d.strain,1)}).`]);
 if(d.sleep.debt>40)r.push(['moon',`Dette de sommeil de ${hm(d.sleep.debt)} : un coucher à ${clkF(bp.bed)} t'aide à la réduire.`]);
 r.push(['drop','Hydrate-toi régulièrement, surtout avant 18 h, pour éviter les réveils nocturnes.']);
 if(d.rec<50)r.push(['pause','Planifie une pause de 15 min au calme en début d\'après-midi.']);
 return r.filter(x=>P[x[0]]||x[0]==='pause').map(x=>x[0]==='pause'?['clock',x[1]]:x);
}
function actReport(a){
 const same=DB.acts.filter(x=>x.type===a.type&&x.sub===a.sub&&x.key<a.key).slice(-5);
 const avgS=avg(same.map(x=>x.strain));const rel=a.strain>avgS+.7?'élevé':a.strain<avgS-.7?'plus modéré':'comparable';
 const recH=Math.round(clamp((a.strain-7)*3.2+(100-day(a.key).rec)*.15,8,48));
 const name=a.type==='foot'?`Ta ${a.sub==='Match'?'séance de match':'séance de football'}`:a.type==='gym'?'Ta séance de renforcement':'Ta course';
 return{recH,rel,avgS,text:`${name} a duré <b>${hm(a.dur)}</b>. Ton effort (${nf(a.strain,1)}) a été <b>${rel}</b> par rapport à tes ${same.length} dernières séances (${nf(avgS,1)} en moyenne). ${a.strain>13?'Surveille ta récupération et privilégie une bonne nuit de sommeil avant ton prochain entraînement.':'La charge reste raisonnable, une nuit normale suffira.'}`};
}
function load(k){const a=avg(range(k,7).map(d=>d.strain)),c=avg(range(k,28).map(d=>d.strain));return{acute:a,chronic:c,ratio:a/c}}
function weekData(sunKey){
 const w=range(sunKey,7),prev=range(dkey(addDays(fromKey(sunKey),-7)),7);
 const acts=w.flatMap(d=>d.acts);
 const o={w,prev,acts,sleep:avg(w.map(d=>d.sleep.asleep)),sleepP:avg(prev.map(d=>d.sleep.asleep)),rec:avg(w.map(d=>d.rec)),recP:avg(prev.map(d=>d.rec)),
  strain:w.reduce((s,d)=>s+d.strain,0),strainP:prev.reduce((s,d)=>s+d.strain,0),hrv:avg(w.map(d=>d.hrv)),hrvP:avg(prev.map(d=>d.hrv)),
  reg:avg(w.map(d=>d.sleep.reg)),late:w.filter(d=>d.sleep.bed>1410).length};
 o.pos=[];o.neg=[];
 if(o.rec>=o.recP)o.pos.push(`Récupération en hausse (${Math.round(o.rec)} % contre ${Math.round(o.recP)} %).`);else o.neg.push(`Récupération en baisse (${Math.round(o.rec)} % contre ${Math.round(o.recP)} %).`);
 if(o.sleep>=o.sleepP)o.pos.push(`Plus de sommeil que la semaine précédente (+${hm(o.sleep-o.sleepP)} par nuit).`);else o.neg.push(`Moins de sommeil que la semaine précédente (${hm(o.sleepP-o.sleep)} de moins par nuit).`);
 o.pos.push(`${acts.length} séance${acts.length>1?'s':''} réalisée${acts.length>1?'s':''}, dont ${acts.filter(a=>a.type==='foot').length} de football.`);
 if(o.late>=2)o.neg.push(`${o.late} couchers après 23 h 30, surtout le week-end.`);
 if(o.hrv>o.hrvP)o.pos.push(`HRV moyenne en progression (${Math.round(o.hrv)} ms).`);
 o.goals=[`Te coucher avant 23 h au moins 5 soirs sur 7.`,`Garder ${S().sessionsGoal} séances, avec une journée calme la veille du match.`,`Atteindre ${hm(S().sleepGoal)} de sommeil en moyenne.`];
 return o;
}
const lastSunday=()=>{const d=TODAY.getDay();return addDays(TODAY,d===0?-7:-d)};
function correlations(n=90){
 const ds=DB.days.slice(-n-1,-1);
 const g=(f)=>{const a=ds.filter(f),b=ds.filter(x=>!f(x));return[avg(a.map(x=>x.rec)),avg(b.map(x=>x.rec)),a.length,b.length]};
 const prevHigh=ds.filter((x,i)=>i>0&&ds[i-1].strain>15);
 return{
  early:g(x=>x.sleep.bed<=1380),long:g(x=>x.sleep.asleep>=450),
  afterHigh:[avg(prevHigh.map(x=>x.rec)),avg(ds.map(x=>x.rec)),prevHigh.length]
 };
}

/* ---------- 4. AI ASSISTANT ----------
   Fournisseur actuel : 'local-mock' (règles + données fictives, rien ne quitte l'appareil).
   Plus tard : appel à un modèle via un backend (clé API côté serveur uniquement), après validation
   des coûts, du consentement et du traitement des données de santé. */
const M='<span class="src">Mesuré</span>',E='<span class="src e">Estimé</span>';
const DISC='<p class="disc">Informations indicatives, pas un avis médical.</p>';
const AI={
 provider:'local-mock',
 suggestions:['Pourquoi suis-je fatigué aujourd\'hui ?','Est-ce que je devrais m\'entraîner ce soir ?','À quelle heure dois-je me coucher ?','Comment améliorer ma récupération ?','Comment préparer mon prochain match ?','Est-ce que mon sommeil s\'améliore ?','Quelles sont mes mauvaises habitudes ?','Fais-moi un bilan de mon mois.','Compare mes deux dernières semaines.','Comment organiser ma journée de demain ?'],
 intents:[
  [/fatigu|crev|épuis/i,'fatigue'],[/entra[iî]n|séance ce soir|sport ce soir/i,'train'],[/couch|dormir à|heure.*lit/i,'bed'],
  [/am[ée]liorer.*r[ée]cup|r[ée]cup[ée]r(er)? mieux/i,'recovery'],[/match/i,'match'],[/sommeil.*(am[ée]lior|progress)|dors.*mieux/i,'sleeptrend'],
  [/habitude/i,'habits'],[/mois/i,'month'],[/compar|semaine/i,'weeks'],[/demain|organis/i,'tomorrow'],[/hrv|variabilit/i,'hrv'],[/bonjour|salut|hello/i,'hello']
 ],
 answer(q){const it=this.intents.find(([re])=>re.test(q));return this.h[it?it[1]:'fallback'](q)},
 h:{
  fatigue(){const d=today(),s=d.sleep,y=DB.days[DB.days.length-2],bH=baseline(d.key,30,x=>x.hrv),bR=baseline(d.key,30,x=>x.rhr);
   const f=[];if(s.asleep<S().sleepGoal-30)f.push(`<li>Nuit courte : <b>${hm(s.asleep)}</b> ${M} pour un objectif de ${hm(S().sleepGoal)}. Coucher à ${clk(s.bed)}, plus tard que d'habitude.</li>`);
   if(s.debt>30)f.push(`<li>Dette de sommeil accumulée : ${hm(s.debt)} ${E}.</li>`);
   if(y.strain>13)f.push(`<li>Effort élevé hier : ${nf(y.strain,1)} ${M}.</li>`);
   if(d.hrv<bH-3)f.push(`<li>HRV à ${d.hrv} ms ${M}, sous ta moyenne de 30 jours (${Math.round(bH)} ms).</li>`);
   if(d.rhr>bR+1)f.push(`<li>FC au repos à ${d.rhr} bpm ${M}, au-dessus de ta moyenne (${Math.round(bR)} bpm).</li>`);
   if(!f.length)f.push('<li>Tes indicateurs sont proches de tes moyennes. La fatigue peut venir de facteurs que je ne mesure pas (stress, alimentation, hydratation).</li>');
   return `<p>Plusieurs signaux peuvent l'expliquer :</p><ul>${f.join('')}</ul><p>Ta récupération est de <b>${d.rec} %</b> ${M} et ton énergie estimée à ${d.energy} % ${E}. Ces éléments vont dans le même sens, sans que je puisse affirmer lequel est la cause principale.</p>${DISC}`},
  train(){const d=today(),m=hasMatch(addDays(TODAY,1)),tg=strainTarget(d.rec,m);
   return `<p>Récupération : <b>${d.rec} %</b> ${M}. Effort déjà accumulé : ${nf(d.strain,1)} ${M}.</p><p>${m?`Tu as un <b>match demain à ${clkF(m.s)}</b>. Je te conseille de t'en tenir à ta séance de mobilité de ${clkF(1110)}, 30 à 45 minutes à faible intensité, sans dépasser un effort de ${tg[1]} sur la journée.`:d.rec>=67?`Tu peux t'entraîner normalement, avec un effort cible entre ${tg[0]} et ${tg[1]}.`:`Privilégie une séance légère ou technique, effort cible entre ${tg[0]} et ${tg[1]}.`}</p>${DISC}`},
  bed(){const bp=bedPlan(today().key);return `<p>Ce soir, vise un coucher à <b>${clkF(bp.bed)}</b> ${E} pour un réveil à <b>${clkF(bp.wake)}</b>${bp.fe?`, avant « ${esc(bp.fe.t)} » à ${clkF(bp.fe.s)}`:''}.</p><ul>${bp.reasons.map(([a,b])=>`<li>${a} : ${b}</li>`).join('')}</ul><p>Soit ${hm(bp.need)} de sommeil visé.</p>`},
  recovery(){const c=correlations();
   return `<p>Sur tes 90 derniers jours, j'observe ces corrélations ${M} :</p><ul><li>Coucher avant 23 h : récupération moyenne de <b>${Math.round(c.early[0])} %</b>, contre ${Math.round(c.early[1])} % sinon (${c.early[2]} nuits contre ${c.early[3]}).</li><li>7 h 30 de sommeil ou plus : <b>${Math.round(c.long[0])} %</b> contre ${Math.round(c.long[1])} %.</li><li>Le lendemain d'un effort supérieur à 15 : ${Math.round(c.afterHigh[0])} % en moyenne (${c.afterHigh[2]} jours).</li></ul><p>Ce sont des corrélations, pas forcément des causes. Les leviers les plus prometteurs pour toi : un coucher plus régulier et plus tôt, surtout le week-end, et une soirée calme après les matchs.</p>${DISC}`},
  match(){const m=hasMatch(addDays(TODAY,1));const bp=bedPlan(today().key);
   return `<p>${m?`Ton prochain match est <b>demain à ${clkF(m.s)}</b> (${esc(m.loc)}).`:'Pas de match dans les prochaines 24 h. Voici le protocole habituel.'}</p><ul><li><b>Ce soir</b> : coucher à ${clkF(bp.bed)} ${E}, repas riche en glucides, pas d'écran 45 min avant.</li><li><b>Demain matin</b> : réveil régulier, 10 min de marche à la lumière du jour.</li><li><b>Journée</b> : effort léger, hydratation régulière, collation 2 à 3 h avant le coup d'envoi.</li><li><b>Après le match</b> : retour au calme et étirements, puis vise 8 h 30 de sommeil.</li></ul>${DISC}`},
  sleeptrend(){const a=DB.days.slice(-14),b=DB.days.slice(-28,-14);const x=avg(a.map(d=>d.sleep.asleep)),y=avg(b.map(d=>d.sleep.asleep)),sx=avg(a.map(d=>d.sleep.score)),sy=avg(b.map(d=>d.sleep.score)),rx=avg(a.map(d=>d.sleep.reg)),ry=avg(b.map(d=>d.sleep.reg));
   return `<p>Comparaison des 14 dernières nuits avec les 14 précédentes ${M} :</p><ul><li>Durée moyenne : <b>${hm(x)}</b> contre ${hm(y)} (${x>=y?'+':'−'}${hm(Math.abs(x-y))}).</li><li>Score de sommeil : ${Math.round(sx)} contre ${Math.round(sy)}.</li><li>Régularité : ${Math.round(rx)} contre ${Math.round(ry)}.</li></ul><p>${x>=y&&sx>=sy?'Oui, ton sommeil progresse légèrement.':'Pas d\'amélioration nette pour l\'instant.'} La régularité des horaires reste ton principal axe de progrès.</p>`},
  habits(){const ds=DB.days.slice(-30);const late=ds.filter(d=>d.sleep.bed>1410),wk=ds.filter(d=>d.dow===0||d.dow===6),shift=avg(wk.map(d=>d.sleep.bed))-avg(ds.filter(d=>d.dow>1&&d.dow<6).map(d=>d.sleep.bed));
   return `<p>Sur les 30 derniers jours, trois habitudes pèsent probablement sur ta récupération :</p><ul><li><b>${late.length} couchers après 23 h 30</b> ${M}.</li><li>Un décalage de <b>${hm(shift)}</b> de ton heure de coucher le week-end ${M}, une sorte de « jet-lag social ».</li><li>Des couchers plus tardifs après les matchs du samedi, alors que c'est là que ton corps a le plus besoin de sommeil.</li></ul><p>Ce sont des tendances observées. Je n'ai pas accès à ton alimentation ni à ta caféine, qui peuvent aussi jouer.</p>`},
  month(){const ds=DB.days.slice(-30),p=DB.days.slice(-60,-30),acts=ds.flatMap(d=>d.acts);
   return `<p>Bilan des 30 derniers jours ${M} :</p><ul><li>Sommeil moyen : <b>${hm(avg(ds.map(d=>d.sleep.asleep)))}</b> (${hm(avg(p.map(d=>d.sleep.asleep)))} le mois précédent).</li><li>Récupération moyenne : <b>${Math.round(avg(ds.map(d=>d.rec)))} %</b> (${Math.round(avg(p.map(d=>d.rec)))} %).</li><li>HRV moyenne : ${Math.round(avg(ds.map(d=>d.hrv)))} ms · FC repos : ${Math.round(avg(ds.map(d=>d.rhr)))} bpm.</li><li>${acts.length} séances dont ${acts.filter(a=>a.sub==='Match').length} matchs et ${acts.filter(a=>a.sub==='Entraînement').length} entraînements.</li><li>${nf(avg(ds.map(d=>d.steps)),0)} pas par jour en moyenne.</li></ul>`},
  weeks(){const a=weekData(dkey(lastSunday()));const t=(l,x,y,f)=>`<li>${l} : <b>${f(x)}</b> contre ${f(y)}</li>`;
   return `<p>Semaine dernière contre la précédente ${M} :</p><ul>${t('Sommeil moyen',a.sleep,a.sleepP,hm)}${t('Récupération',a.rec,a.recP,v=>Math.round(v)+' %')}${t('Effort cumulé',a.strain,a.strainP,v=>nf(v,1))}${t('HRV',a.hrv,a.hrvP,v=>Math.round(v)+' ms')}</ul><p>${a.pos[0]||''} ${a.neg[0]||''}</p>`},
  tomorrow(){const tm=addDays(TODAY,1),ev=CAL.events(tm),bp=bedPlan(today().key);
   return `<p>Demain, ${fmt(tm,{weekday:'long',day:'numeric',month:'long'})} :</p><ul><li>Réveil conseillé : <b>${clkF(bp.wake)}</b> ${E}</li>${ev.map(e=>`<li>${clkF(e.s)} · ${esc(e.t)}</li>`).join('')}</ul><p>${hasMatch(tm)?'La journée est chargée avec un match en soirée. Garde la fin d\'après-midi légère, prévois une collation vers 17 h 30 et une heure de calme avant de partir au stade.':'Journée sans contrainte sportive : bon moment pour une séance si ta récupération le permet.'}</p>`},
  hrv(){const d=today();return `<p>Ta HRV ce matin : <b>${d.hrv} ms</b> ${M}, pour une moyenne de ${Math.round(baseline(d.key,30,x=>x.hrv))} ms sur 30 jours. Elle reflète l'équilibre de ton système nerveux : plus elle est haute par rapport à ta propre moyenne, mieux tu es récupéré.</p>`},
  hello(){return `<p>Bonjour ${esc(S().pseudo)} ! Je connais ton sommeil, ta récupération, tes séances et ton agenda (données simulées pour l'instant). Que veux-tu savoir ?</p>`},
  fallback(){return `<p>Je ne sais pas encore répondre à cette question dans ce prototype. Je peux t'aider sur ta fatigue, ton heure de coucher, tes entraînements, ton prochain match, tes habitudes, ou te faire un bilan de la semaine ou du mois.</p>`}
 }
};

/* ---------- 5. NOTIFICATIONS ----------
   Prod : déclenchées côté serveur (webhooks WHOOP, tâches planifiées) puis APNs.
   Ici : centre de simulation + historique reconstruit à partir des données. */
const NT={
 wake:{icon:'sun',name:'Réveil',desc:'Après le réveil, quand le sommeil est synchronisé'},
 bed:{icon:'moon',name:'Sommeil',desc:'Heure calculée selon ton besoin et ta journée de demain'},
 act:{icon:'ball',name:'Après une activité',desc:'Dès qu\'une séance dépasse le seuil d\'effort'},
 week:{icon:'report',name:'Bilan hebdomadaire',desc:'Chaque dimanche à l\'heure choisie'}
};
function notifContent(n){
 if(n.type==='wake'){const d=day(n.ref),fe=firstEvent(fromKey(n.ref));return{title:`Récupération ${d.rec} % · ${recState(d.rec)[1].toLowerCase()}`,body:`${hm(d.sleep.asleep)} de sommeil (score ${d.sleep.score}). Effort conseillé ${strainTarget(d.rec,hasMatch(addDays(fromKey(n.ref),1))).join(' à ')}.${fe?` Premier rendez-vous : ${fe.t} à ${clkF(fe.s)}.`:''}`}}
 if(n.type==='bed'){const bp=bedPlan(n.ref),d=day(n.ref);return{title:`Au lit vers ${clkF(bp.bed)}`,body:`Réveil conseillé ${clkF(bp.wake)} · dette ${hm(d.sleep.debt)}.${bp.match?` Demain : ${bp.match.t} à ${clkF(bp.match.s)}.`:bp.fe?` Demain : ${bp.fe.t} à ${clkF(bp.fe.s)}.`:''}`}}
 if(n.type==='act'){const a=DB.actById[n.ref],r=actReport(a);return{title:`${a.type==='foot'?'Football · '+a.sub:a.sub} terminé`,body:`${hm(a.dur)} · effort ${nf(a.strain,1)} · ${a.kcal} kcal. Récupération estimée : ${r.recH} h. Vise ${hm(S().sleepGoal+30)} de sommeil cette nuit.`}}
 const w=weekData(n.ref);return{title:'Ton bilan de la semaine',body:`Sommeil moyen ${hm(w.sleep)} · récupération ${Math.round(w.rec)} % (${w.rec>=w.recP?'+':''}${Math.round(w.rec-w.recP)}) · ${w.acts.length} séances.`};
}
function notifHistory(){
 const out=[],N=S().notif,now=Date.now();
 DB.days.slice(-21).forEach(d=>{
  const base=fromKey(d.key).getTime(),mm=m=>base+m*60000;
  if(N.wake){const t=mm(d.sleep.wake-1440+12);if(t<now)out.push({id:'w'+d.key,type:'wake',ref:d.key,ts:t})}
  if(N.bed&&!d.isToday){const t=mm(bedPlan(d.key).bed-N.bedLead);if(t<now)out.push({id:'b'+d.key,type:'bed',ref:d.key,ts:t})}
  if(N.act)d.acts.filter(a=>a.strain>=N.actThreshold).forEach(a=>out.push({id:'a'+a.id,type:'act',ref:a.id,ts:mm(a.start+a.dur+25)}));
  if(N.week&&d.dow===0&&!d.isToday){const[h,m]=N.weekTime.split(':').map(Number);out.push({id:'k'+d.key,type:'week',ref:d.key,ts:mm(h*60+m)})}
 });
 return [...out,...S().sim].sort((a,b)=>b.ts-a.ts);
}
const unread=()=>notifHistory().filter(n=>n.ts>TODAY.getTime()-864e5&&!S().read.includes(n.id)).length;
function simulate(type){
 let ref;
 if(type==='wake'||type==='bed')ref=today().key;
 else if(type==='week')ref=dkey(lastSunday());
 else{const a=[...DB.acts].reverse().find(x=>x.strain>=S().notif.actThreshold);if(!a){toast('Aucune séance au-dessus du seuil');return}ref=a.id}
 const n={id:'s'+Date.now(),type,ref,ts:Date.now(),sim:true};
 store.set(s=>({sim:[...s.sim,n].slice(-30)}));
 showBanner(n);
}

/* ---------- 7. NAVIGATION (→ TabView + NavigationStack) ---------- */
const TABS=[['home','Accueil','home'],['sleep','Sommeil','moon'],['ai','Assistant','spark'],['sport','Sport','bolt'],['daily','Quotidien','cal']];
const nav={tab:'home',stacks:{home:[{n:'home'}],sleep:[{n:'sleep'}],ai:[{n:'ai'}],sport:[{n:'sport'}],daily:[{n:'daily'}]},scroll:{}};
const topS=()=>{const s=nav.stacks[nav.tab];return s[s.length-1]};
const skey=()=>nav.tab+nav.stacks[nav.tab].length;
function saveScroll(){const el=$('.screen');if(el)nav.scroll[skey()]=el.scrollTop}
function push(n,p={}){saveScroll();nav.stacks[nav.tab].push({n,p});render('push')}
function pop(){const s=nav.stacks[nav.tab];if(s.length>1){s.pop();render('pop')}}
function goTab(t){saveScroll();if(nav.tab===t){if(nav.stacks[t].length>1){nav.stacks[t].length=1;render('pop')}else $('.screen')?.scrollTo({top:0,behavior:'smooth'});return}nav.tab=t;render('fade')}
function openFromNotif(n){
 const s=S();if(!s.read.includes(n.id))store.set(x=>({read:[...x.read,n.id].slice(-200)}));
 const target=n.type==='act'?{n:'activity',p:{id:n.ref}}:{n:'report',p:{type:n.type,key:n.ref}};
 saveScroll();nav.tab='home';nav.stacks.home=[{n:'home'},target];render('push');
}

/* ---------- 8. COMPONENTS ---------- */
const ring=(v,max,{size=96,w=9,color='var(--acc)',big=26,label='',txt}={})=>{
 const r=(size-w)/2,len=2*Math.PI*r,off=len*(1-clamp(v/max,0,1));
 return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}"><circle class="tr" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${w}"/><circle class="v" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}" style="--len:${len};--off:${off}"/></svg><div class="in"><b class="num" style="font-size:${big}px">${txt??v}</b>${label?`<small>${label}</small>`:''}</div></div>`};
function bars(items,{sel=-1,h=150,goal=null,goalLbl='',max,gap,id='b'}={}){
 const mx=max??(Math.max(...items.map(x=>x.v),goal||0)*1.08||1);
 return `<div class="bars ${sel>=0?'has-sel':''}" style="--bh:${h}px;${gap?`--gap:${gap}px`:''}">${goal!=null?`<div class="goal" style="bottom:${19+(h-19)*goal/mx}px"><span>${goalLbl}</span></div>`:''}${items.map((it,i)=>`<button class="bar ${i===sel?'sel':''}" data-a="bar" data-g="${id}" data-i="${i}" aria-label="${esc(it.aria||it.l)}" style="--k:${i};--c:${it.c||'var(--ink3)'}"><i style="--h:${Math.max(2,(h-19)*it.v/mx)}px"></i><small>${it.l||''}</small></button>`).join('')}</div>`}
function stackBars(ds,{sel=-1,h=150,goal}={}){
 const mx=Math.max(...ds.map(d=>d.sleep.inBed),goal)*1.05;
 return `<div class="bars stack3 ${sel>=0?'has-sel':''}" style="--bh:${h}px">${goal?`<div class="goal" style="bottom:${19+(h-19)*goal/mx}px"><span>objectif</span></div>`:''}${ds.map((d,i)=>{const s=d.sleep,H=(h-19)/mx;return `<button class="bar ${i===sel?'sel':''}" data-a="bar" data-g="sl" data-i="${i}" style="--k:${i}" aria-label="${fmt(d.date,{weekday:'long',day:'numeric'})} ${hm(s.asleep)}"><i style="--h:${s.inBed*H}px;height:${s.inBed*H}px"><em style="height:${s.deep*H}px;background:var(--deep)"></em><em style="height:${s.rem*H}px;background:var(--rem)"></em><em style="height:${s.light*H}px;background:var(--light)"></em><em style="height:${s.awake*H}px;background:var(--awake);opacity:.6"></em></i><small>${fmt(d.date,{weekday:'narrow'})}</small></button>`}).join('')}</div>`}
function lineChart(vals,{h=140,color='var(--acc)',avgLine=true,inv=false}={}){
 const W=300,mn=Math.min(...vals),mx=Math.max(...vals),pd=(mx-mn)*.15||1,lo=mn-pd,hi=mx+pd;
 const y=v=>h-(v-lo)/(hi-lo)*h,x=i=>i/(vals.length-1)*W;
 const d=vals.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
 const a=avg(vals);const id='lg'+Math.random().toString(36).slice(2,7);
 return `<div class="line" style="height:${h}px;padding:0 var(--sp)"><svg viewBox="0 0 ${W} ${h}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="${d} L${W} ${h} L0 ${h}Z" fill="url(#${id})"/>${avgLine?`<path d="M0 ${y(a)} H${W}" stroke="var(--ink3)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`:''}<path class="ln" d="${d}" stroke="${color}"/></svg></div>`}
function hypno(s){
 const row={awake:0,rem:1,light:2,deep:3},col={awake:'var(--awake)',rem:'var(--rem)',light:'var(--light)',deep:'var(--deep)'};
 const W=s.inBed,H=4;
 const rects=s.segs.map(g=>`<rect x="${g.a}" y="${row[g.s]+.12}" width="${Math.max(1,g.b-g.a)}" height=".76" rx="0" fill="${col[g.s]}"/>`).join('');
 const lines=s.segs.slice(1).map((g,i)=>{const p=s.segs[i];return `<line x1="${g.a}" x2="${g.a}" y1="${row[p.s]+.5}" y2="${row[g.s]+.5}" stroke="var(--ink3)" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".5"/>`}).join('');
 const ticks=[];for(let m=Math.ceil(s.bed/120)*120;m<s.wake;m+=120)ticks.push(m);
 return `<div class="hyp"><div style="display:grid;grid-template-columns:52px 1fr;gap:8px"><div style="display:grid;grid-template-rows:repeat(4,1fr);font-size:11px;color:var(--ink2);height:150px;align-items:center"><span>Éveil</span><span>Paradoxal</span><span>Léger</span><span>Profond</span></div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Hypnogramme">${lines}${rects}</svg></div><div class="ax" style="margin-left:60px"><span>${clk(s.bed)}</span>${ticks.map(t=>`<span>${clk(t)}</span>`).join('')}<span>${clk(s.wake)}</span></div></div>`}
const topBar=(sub,title)=>{const u=unread();return `<div class="top"><div class="t"><small>${sub}</small><b>${title}</b></div><button class="ib" data-a="go" data-n="history" aria-label="Historique">${ic('chart')}</button><button class="ib" data-a="go" data-n="notifs" aria-label="Notifications">${ic('bell')}${u?`<span class="badge">${u}</span>`:''}</button><button class="ib" data-a="go" data-n="profile" aria-label="Profil et paramètres">${avatarHTML()}</button></div>`};
const navBar=(t,right='')=>`<div class="nav"><button class="ib" data-a="back" aria-label="Retour">${ic('back')}</button><h2>${t}</h2>${right||'<span class="ib"></span>'}</div>`;
const initials=()=>{const f=(S().firstName||'').trim(),l=(S().lastName||'').trim();if(f&&l)return (f[0]+l[0]).toUpperCase();const p=(f||S().pseudo||'M').trim();const w=p.split(/\s+/);return (w.length>1?w[0][0]+w[1][0]:p.slice(0,2)).toUpperCase()};
const AVATARS=[
 {id:'orb',bg:'radial-gradient(circle at 35% 30%,#ffc7a8,#ff5a1f 55%,#7a1d00)'},
 {id:'ball',bg:'linear-gradient(140deg,#ff5a1f,#ff2e00)',i:'ball'},
 {id:'moon',bg:'linear-gradient(140deg,#2c2c31,#0c0c0d)',i:'moon',fg:'#ffb38a'},
 {id:'bolt',bg:'linear-gradient(140deg,#ffb020,#ff5a1f)',i:'bolt'},
 {id:'wave',bg:'linear-gradient(140deg,#3ddc97,#16704d)',i:'wave'},
 {id:'pulse',bg:'#f3f0ea',i:'pulse',fg:'#ff5a1f'},
 {id:'run',bg:'linear-gradient(140deg,#3a3a40,#141416)',i:'run',fg:'#f3f0ea'},
 {id:'spark',bg:'linear-gradient(160deg,#ff9a5c,#ff5a1f 60%,#b83200)',i:'spark'}
];
function avatarHTML(cls='',id=''){const a=S().avatar||{},at=id?` id="${id}"`:'';
 if(a.kind==='photo'&&a.photo)return `<span class="av ${cls}"${at}><img src="${a.photo}" alt="Photo de profil"></span>`;
 const p=a.kind==='preset'&&AVATARS.find(x=>x.id===a.preset);
 if(p)return `<span class="av ${cls}"${at} style="background:${p.bg};color:${p.fg||'#fff'}">${p.i?ic(p.i):''}</span>`;
 return `<span class="av ${cls}"${at}>${esc(initials())}</span>`}
async function photoToDataURL(file){
 const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();
  const sz=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement('canvas');c.width=c.height=320;
  const g=c.getContext('2d');g.drawImage(img,(img.naturalWidth-sz)/2,(img.naturalHeight-sz)/2,sz,sz,0,0,320,320);
  return c.toDataURL('image/jpeg',.85)}finally{URL.revokeObjectURL(url)}}
const delta=(v,b,unit='',good=1,dec=0,suf='vs moy.',f)=>{const d=v-b;if(Math.abs(d)<(dec?.1:1))return `<span>≈ ${suf==='vs moy.'?'moyenne':'stable'}</span>`;const ok=(d>0)===(good>0);return `<span class="${ok?'up':'down'}">${d>0?'↑':'↓'} ${f?f(Math.abs(d)):nf(Math.abs(d),dec)+unit}</span> <span>${suf}</span>`};

/* metrics registry (chaque indicateur → écran d'analyse) */
const MET={
 rec:{l:'Récupération',u:'%',src:'WHOOP',m:1,g:d=>d.rec,f:v=>Math.round(v)+' %',c:v=>recState(v)[2],good:1,info:'Calculée chaque matin à partir de ta HRV, de ta fréquence cardiaque au repos et de ton sommeil, comparés à ta propre moyenne. Plus elle est haute, plus ton corps est prêt à encaisser un effort.'},
 sleep:{l:'Score de sommeil',u:'',src:'WHOOP',m:1,g:d=>d.sleep.score,f:v=>Math.round(v),c:()=>'var(--rem)',good:1,info:'Compare le sommeil obtenu à ton besoin de la nuit, en tenant compte de l\'efficacité et de la part de sommeil profond.'},
 dur:{l:'Durée de sommeil',u:'',src:'WHOOP',m:1,g:d=>d.sleep.asleep,f:v=>hm(v),c:()=>'var(--rem)',good:1,goal:()=>S().sleepGoal,info:'Temps réellement endormi, hors périodes d\'éveil.'},
 strain:{l:'Effort',u:'/21',src:'WHOOP',m:1,g:d=>d.strain,f:v=>nf(v,1),c:()=>'var(--acc)',good:0,info:'Charge cardiovasculaire de la journée sur une échelle de 0 à 21. Au-delà de 14, l\'effort est considéré comme élevé.'},
 energy:{l:'Énergie',u:'%',src:'Projet 01',m:0,g:d=>d.energy,f:v=>Math.round(v)+' %',c:()=>'var(--mid)',good:1,info:'Estimation maison qui combine récupération, sommeil et dette de sommeil. Ce n\'est pas une mesure directe.'},
 rhr:{l:'FC au repos',u:'bpm',src:'WHOOP',m:1,g:d=>d.rhr,f:v=>Math.round(v)+' bpm',c:()=>'#ff7a7a',good:-1,info:'Fréquence cardiaque mesurée pendant le sommeil profond. Une valeur plus haute que d\'habitude signale souvent fatigue, stress ou début de maladie.'},
 hrv:{l:'HRV',u:'ms',src:'WHOOP',m:1,g:d=>d.hrv,f:v=>Math.round(v)+' ms',c:()=>'var(--good)',good:1,info:'Variabilité de la fréquence cardiaque. Elle reflète l\'équilibre du système nerveux : compare-la toujours à ta propre moyenne, jamais à celle des autres.'},
 steps:{l:'Pas',u:'',src:'Apple Santé',m:1,g:d=>d.steps,f:v=>nf(v),c:()=>'var(--ink)',good:1,goal:()=>S().stepsGoal,info:'Nombre de pas comptés par ton iPhone et ta montre.'},
 kcal:{l:'Calories',u:'kcal',src:'WHOOP',m:1,g:d=>d.kcal,f:v=>nf(v)+' kcal',c:()=>'var(--acc2)',good:0,info:'Dépense énergétique totale estimée par le capteur sur la journée.'},
 debt:{l:'Dette de sommeil',u:'',src:'WHOOP',m:0,g:d=>d.sleep.debt,f:v=>hm(v),c:()=>'var(--low)',good:-1,info:'Sommeil manquant accumulé sur les dernières nuits par rapport à ton besoin.'},
 bed:{l:'Heure de coucher',u:'',src:'WHOOP',m:1,g:d=>d.sleep.bed,f:v=>clk(v),c:()=>'var(--rem)',good:-1,info:'Heure d\'endormissement. La régularité compte autant que la durée.'}
};

/* ---------- 9. SCREENS (une fonction = une View) ---------- */
const V={};

V.home=()=>{
 const d=today(),m=momentNow(),[rc,rl,rcol]=recState(d.rec),bp=bedPlan(d.key),ne=nextEvent();
 const hi={morning:'Bonjour',afternoon:'Bon après-midi',evening:'Bonsoir'}[m];
 const bH=baseline(d.key,30,x=>x.hrv),bR=baseline(d.key,30,x=>x.rhr);
 const T={
  energy:`<button class="tile" data-a="metric" data-m="energy"><div class="ti"><span class="lbl">Énergie <span class="src e">Estimé</span></span>${ic('bolt')}</div><span class="v num">${d.energy}<small>%</small></span><span class="d">${d.energy>=65?'Bonne réserve':d.energy>=40?'Réserve moyenne':'Réserve basse'}</span></button>`,
  rhr:`<button class="tile" data-a="metric" data-m="rhr"><div class="ti"><span class="lbl">FC au repos</span>${ic('heart')}</div><span class="v num">${d.rhr}<small>bpm</small></span><span class="d">${delta(d.rhr,bR,'',-1)}</span></button>`,
  hrv:`<button class="tile" data-a="metric" data-m="hrv"><div class="ti"><span class="lbl">HRV</span>${ic('wave')}</div><span class="v num">${d.hrv}<small>ms</small></span><span class="d">${delta(d.hrv,bH,'',1)}</span></button>`,
  steps:`<button class="tile" data-a="metric" data-m="steps"><div class="ti"><span class="lbl">Activité</span>${ic('steps')}</div><span class="v num">${nf(d.steps)}</span><span class="d">pas · ${nf(d.dist,1)} km · ${nf(d.kcal)} kcal</span></button>`,
  next:ne?`<button class="tile" data-a="tab" data-t="daily"><div class="ti"><span class="lbl">Prochain événement</span>${ic('cal')}</div><b style="font-size:16px;line-height:1.25">${esc(ne.t)}</b><span class="d">${ne.date===TODAY?"Aujourd'hui":'Demain'} · ${clkF(ne.s)}${ne.loc?' · '+esc(ne.loc):''}</span></button>`:'',
  bed:`<button class="tile" data-a="report" data-type="bed" data-k="${d.key}"><div class="ti"><span class="lbl">Coucher recommandé</span>${ic('moon')}</div><span class="v num">${clk(bp.bed)}</span><span class="d">Réveil ${clk(bp.wake)} · ${hm(bp.need)}</span></button>`
 };
 const bedHero=`<div class="sec"><h3>Ce soir</h3></div><button class="card cpad bed" style="width:calc(100% - 2*var(--sp))" data-a="report" data-type="bed" data-k="${d.key}"><div><span class="lbl">Coucher recommandé</span><div class="big num">${clk(bp.bed)}</div><span class="lbl">Réveil ${clk(bp.wake)} · ${hm(bp.need)} de sommeil visé</span></div><div class="moon"></div></button>`;
 const order=m==='morning'?['energy','next','rhr','hrv','steps','bed']:m==='afternoon'?['next','energy','steps','bed','rhr','hrv']:['energy','steps','rhr','hrv','next'];
 return `${topBar(cap(fmt(TODAY,{weekday:'long',day:'numeric',month:'long'})),'Projet 01')}
 <div class="hello"><h1>${hi} ${esc(S().pseudo)}.<br><span>Voici ce que ton corps te dit aujourd'hui.</span></h1>
 <div class="chips moment" style="padding:0;margin-top:12px">${[['morning','Matin'],['afternoon','Après-midi'],['evening','Soirée']].map(([k,l])=>`<button class="chip" data-a="moment" data-v="${k}" aria-pressed="${m===k}">${l}</button>`).join('')}</div></div>
 <div class="hero">
  <button data-a="metric" data-m="sleep">${ring(d.sleep.score,100,{size:84,w:7,color:'var(--rem)',big:22})}<span class="cap">Sommeil</span></button>
  <button data-a="metric" data-m="rec">${ring(d.rec,100,{size:150,w:12,color:rcol,big:46,label:'RÉCUPÉRATION',txt:d.rec+'<small style="display:inline;font-size:20px;margin:0">%</small>'})}</button>
  <button data-a="metric" data-m="strain">${ring(d.strain,21,{size:84,w:7,color:'var(--acc)',big:22,txt:nf(d.strain,1)})}<span class="cap">Effort</span></button>
  <p class="state">Récupération <b style="color:${rcol}">${rl.toLowerCase()}</b> · ${hm(d.sleep.asleep)} de sommeil</p>
 </div>
 <div class="ai-card"><div class="k">${ic('spark')}Recommandation du jour</div><p>${mainReco()}</p><button data-a="ask" data-q="${m==='evening'?'À quelle heure dois-je me coucher ?':'Est-ce que je devrais m\'entraîner ce soir ?'}">Approfondir avec l'assistant ${ic('chev')}</button></div>
 ${m==='evening'?bedHero:''}
 <div class="sec"><h3>Indicateurs</h3><button class="more" data-a="go" data-n="history">Historique</button></div>
 <div class="grid2">${order.map(k=>T[k]).join('')}</div>
 <div class="sources">${INTEGRATIONS.slice(0,3).map(x=>{const st=integ(x.id).state;return `<button class="pill ${ISTATE[st][0]}" data-a="go" data-n="accounts"><i></i>${x.name} · ${ISTATE[st][1].toLowerCase()}</button>`}).join('')}<span class="pill mid"><i></i>Météo · simulé</span></div>
 <p class="note">Prototype · données fictives réalistes. Informations indicatives, pas un avis médical.</p>`;
};

V.metric=({m})=>{
 const M_=MET[m],d=today(),ds=DB.days.slice(-30),vals=ds.map(M_.g),v=M_.g(d),b=baseline(d.key,30,M_.g);
 const per=ui.metricSel[m]??vals.length-1,sd_=ds[per];
 const c=correlations();
 const extra={rec:`<li>Coucher avant 23 h : ${Math.round(c.early[0])} % en moyenne, contre ${Math.round(c.early[1])} % sinon.</li><li>Après un effort supérieur à 15 : ${Math.round(c.afterHigh[0])} % en moyenne.</li>`,
  sleep:`<li>Nuits de 7 h 30 et plus : récupération de ${Math.round(c.long[0])} % contre ${Math.round(c.long[1])} %.</li>`};
 return `${navBar(M_.l)}
 <div style="padding:14px var(--sp) 0;display:flex;gap:8px;flex-wrap:wrap"><span class="pill ${M_.m?'':'acc'}">${M_.m?'Mesuré':'Estimé'}</span><span class="pill mid"><i></i>${M_.src}${M_.src==='Projet 01'?'':' · simulé'}</span></div>
 <div class="bigv"><b class="num">${M_.f(v)}</b></div>
 <p class="lead" style="padding-top:8px">${d.isToday?"Aujourd'hui":''} · moyenne 30 jours : ${M_.f(b)}</p>
 <div class="sec"><h3>30 derniers jours</h3></div>
 <div class="readout"><div><b class="num">${M_.f(vals[per])}</b><small>${fmt(sd_.date,{weekday:'long',day:'numeric',month:'long'})}</small></div><button class="more" style="color:var(--acc);font-weight:600;font-size:14px" data-a="report" data-type="wake" data-k="${sd_.key}">Rapport du jour</button></div>
 ${bars(ds.map((x,i)=>({v:m==='bed'?M_.g(x)-1200:M_.g(x),c:M_.c(M_.g(x)),l:i%5===4?fmt(x.date,{day:'numeric'}):'',aria:fmt(x.date,{day:'numeric',month:'long'})+' '+M_.f(M_.g(x))})),{sel:per,h:170,gap:3,id:'met:'+m,goal:M_.goal?M_.goal():null,goalLbl:M_.goal?M_.f(M_.goal()):''})}
 <div class="stat3"><div><small>Minimum</small><b>${M_.f(Math.min(...vals))}</b></div><div><small>Moyenne</small><b>${M_.f(avg(vals))}</b></div><div><small>Maximum</small><b>${M_.f(Math.max(...vals))}</b></div></div>
 <div class="sec"><h3>Comprendre</h3></div>
 <div class="card cpad txt">${M_.info}${extra[m]?`<ul style="margin:12px 0 0;padding-left:18px;color:var(--ink2);font-size:14.5px">${extra[m]}</ul><p style="font-size:12.5px;color:var(--ink3);margin-top:8px">Corrélations observées sur 90 jours, pas forcément des causes.</p>`:''}</div>
 <div style="padding:16px var(--sp) 0"><button class="btn sec2" data-a="history-m" data-m="${m}">${ic('chart')}Voir l'historique complet</button></div>`;
};

V.sleep=()=>{
 const d=today(),s=d.sleep,bp=bedPlan(d.key),last=DB.days.slice(-14),sel=ui.sleepSel??13,sd_=last[sel];
 const pct=x=>Math.round(x/s.asleep*100);
 return `${topBar('Dernière nuit','Sommeil')}
 <div style="display:flex;align-items:center;gap:18px;padding:14px var(--sp) 0">
  ${ring(s.asleep,S().sleepGoal,{size:120,w:10,color:'var(--rem)',big:24,txt:hm(s.asleep).replace(' h ','h'),label:'sur '+hm(S().sleepGoal)})}
  <div style="flex:1;display:grid;gap:10px"><div><span class="lbl">Endormissement</span><b style="display:block;font-size:22px" class="num">${clk(s.bed+ (s.segs[0].b))}</b></div><div><span class="lbl">Réveil</span><b style="display:block;font-size:22px" class="num">${clk(s.wake)}</b></div></div>
 </div>
 <div class="sec"><h3>Phases du sommeil</h3><span class="lbl">${hm(s.inBed)} au lit</span></div>
 ${hypno(s)}
 <div class="legend">${[['deep','Profond'],['rem','Paradoxal'],['light','Léger'],['awake','Éveillé']].map(([k,l])=>`<div><i style="background:var(--${k})"></i><b>${hm(s[k])}</b><small>${l}${k!=='awake'?' · '+pct(s[k])+' %':''}</small></div>`).join('')}</div>
 <div class="sec"><h3>Analyse</h3><span class="pill acc">${ic('spark').replace('<svg','<svg style="width:13px;height:13px"')}IA</span></div>
 <div class="card cpad txt">${sleepAnalysis(d)}</div>
 <div class="sec"><h3>Indicateurs</h3></div>
 <div class="kv">
  <button data-a="metric" data-m="sleep" style="background:var(--s1);padding:12px"><b>${s.score}</b><small>Score</small></button>
  <button data-a="metric" data-m="debt" style="background:var(--s1);padding:12px"><b>${hm(s.debt)}</b><small>Dette</small></button>
  <div><b>${s.reg}</b><small>Régularité</small></div>
  <div><b>${Math.round(s.eff*100)} %</b><small>Efficacité</small></div>
  <button data-a="metric" data-m="rec" style="background:var(--s1);padding:12px"><b style="color:${recState(d.rec)[2]}">${d.rec} %</b><small>Récupération</small></button>
  <div><b>${hm(s.need)}</b><small>Besoin</small></div>
 </div>
 <div class="sec"><h3>Cette nuit</h3></div>
 <button class="card cpad" style="width:calc(100% - 2*var(--sp));display:block" data-a="report" data-type="bed" data-k="${d.key}">
  <div class="bed"><div><span class="lbl">Coucher recommandé <span class="src e">Estimé</span></span><div class="big num">${clk(bp.bed)}</div></div><div style="text-align:right"><span class="lbl">Réveil conseillé</span><div style="font-size:26px;font-weight:700" class="num">${clk(bp.wake)}</div><span class="lbl">${hm(bp.need)} nécessaires</span></div></div>
 </button>
 <div class="sec"><h3>Préparer la nuit</h3></div>
 <div class="tips">${[['clock',`Écrans en mode nuit à partir de ${clkF(bp.bed-60)}.`],['drop','Dernier grand verre d\'eau avant 21 h pour limiter les réveils.'],['nmoon','Chambre fraîche (18 °C environ) et lumière tamisée.'],['bolt','Pas d\'effort intense dans les 2 h avant le coucher.']].map(([i,t])=>`<div>${ic(i)}<span>${t}</span></div>`).join('')}</div>
 <div class="sec"><h3>14 dernières nuits</h3><button class="more" data-a="history-m" data-m="dur">Historique</button></div>
 <div class="readout"><div><b class="num">${hm(sd_.sleep.asleep)}</b><small>${fmt(sd_.date,{weekday:'long',day:'numeric',month:'short'})} · score ${sd_.sleep.score}</small></div><button class="more" style="color:var(--acc);font-weight:600;font-size:14px" data-a="report" data-type="wake" data-k="${sd_.key}">Détails</button></div>
 ${stackBars(last,{sel,h:160,goal:S().sleepGoal})}
 <p class="note">Sources : WHOOP et Apple Santé (simulés). Informations indicatives, pas un avis médical.</p>`;
};

V.sport=()=>{
 const d=today(),L=load(d.key),acts=[...DB.acts].reverse(),f=ui.sportF;
 const list=acts.filter(a=>f==='all'||a.type===f).slice(0,f==='all'?8:10);
 const weeks=Array.from({length:8},(_,i)=>{const end=addDays(lastSunday(),-7*(7-i)+7);const w=range(dkey(end>TODAY?TODAY:end),7);return{v:w.reduce((s,x)=>s+x.strain,0),l:fmt(addDays(end,-6),{day:'numeric',month:'numeric'})}});
 const matches=DB.acts.filter(a=>a.sub==='Match').slice(-10);
 const lastFoot=[...DB.acts].reverse().find(a=>a.type==='foot');
 const rr=actReport(lastFoot);
 const recH=Math.max(0,Math.round(rr.recH-(Date.now()-fromKey(lastFoot.key).getTime()-(lastFoot.start+lastFoot.dur)*60000)/36e5));
 const ratioP=clamp((L.ratio-.4)/(1.8-.4),0,1)*100;
 const zone=L.ratio<.8?['','Sous-charge']:L.ratio<=1.3?['good','Zone optimale']:L.ratio<=1.5?['mid','Charge élevée']:['low','Surcharge'];
 const month=DB.acts.filter(a=>a.type==='foot'&&a.key>dkey(addDays(TODAY,-30)));
 return `${topBar('Performances','Sport et récupération')}
 <div class="grid3" style="margin-top:12px">
  <button class="tile" style="align-items:center;min-height:auto" data-a="metric" data-m="rec">${ring(d.rec,100,{size:78,w:7,color:recState(d.rec)[2],big:20,txt:d.rec+'%'})}<span class="lbl">Récupération</span></button>
  <button class="tile" style="align-items:center;min-height:auto" data-a="metric" data-m="strain">${ring(d.strain,21,{size:78,w:7,big:20,txt:nf(d.strain,1)})}<span class="lbl">Effort</span></button>
  <div class="tile" style="align-items:center;min-height:auto">${ring(Math.min(48,recH),48,{size:78,w:7,color:'var(--mid)',big:20,txt:recH+'h'})}<span class="lbl">Récup. restante <span class="src e">Est.</span></span></div>
 </div>
 <div class="sec"><h3>Football</h3><span class="lbl">30 derniers jours</span></div>
 <button class="foot" style="width:calc(100% - 2*var(--sp));display:block" data-a="activity" data-id="${lastFoot.id}">
  <svg class="pitch" viewBox="0 0 100 70" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="96" height="66"/><path d="M50 2v66"/><circle cx="50" cy="35" r="10"/><rect x="2" y="20" width="14" height="30"/><rect x="84" y="20" width="14" height="30"/></svg>
  <div style="display:flex;gap:18px;position:relative">
   <div><b style="font-size:30px;font-weight:700" class="num">${month.length}</b><span class="lbl" style="display:block">séances</span></div>
   <div><b style="font-size:30px;font-weight:700" class="num">${month.filter(a=>a.sub==='Match').length}</b><span class="lbl" style="display:block">matchs</span></div>
   <div><b style="font-size:30px;font-weight:700" class="num">${nf(avg(month.map(a=>a.strain)),1)}</b><span class="lbl" style="display:block">effort moyen</span></div>
  </div>
  <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line);position:relative;text-align:left"><span class="pill acc" style="margin-bottom:8px">Dernier rapport · ${lastFoot.sub}</span><p class="txt" style="font-size:14.5px">${rr.text}</p></div>
 </button>
 <div class="sec"><h3>Charge physique</h3><span class="pill ${zone[0]}">${zone[1]}</span></div>
 <div class="gauge" style="--p:${ratioP}%"><div class="tr"><i></i></div><div class="ax"><span>0,4</span><span>0,8</span><span>1,3</span><span>1,8</span></div></div>
 <p class="lead" style="font-size:14px">Ratio charge 7 jours / 28 jours : <b style="color:var(--ink)">${nf(L.ratio,2)}</b> ${E}. Entre 0,8 et 1,3, la progression est la plus sûre.</p>
 <div class="sec"><h3>Effort hebdomadaire</h3></div>
 ${bars(weeks.map((w,i)=>({v:w.v,l:w.l,c:i===7?'var(--acc)':'var(--ink3)'})),{h:140,id:'wk',sel:ui.wkSel??-1})}
 ${ui.wkSel!=null?`<p class="lead" style="font-size:14px;text-align:center">Semaine du ${weeks[ui.wkSel].l} : effort cumulé <b style="color:var(--ink)">${nf(weeks[ui.wkSel].v,1)}</b></p>`:''}
 <div class="sec"><h3>Intensité des matchs</h3><span class="lbl">10 derniers</span></div>
 ${lineChart(matches.map(a=>a.strain),{h:120})}
 <div class="stat3"><div><small>FC moy.</small><b>${Math.round(avg(matches.map(a=>a.avgHR)))} bpm</b></div><div><small>FC max</small><b>${Math.max(...matches.map(a=>a.maxHR))} bpm</b></div><div><small>Distance moy.</small><b>${nf(avg(matches.map(a=>a.dist)),1)} km</b></div></div>
 <div class="sec"><h3>Activités récentes</h3></div>
 <div class="chips" style="margin-bottom:10px">${[['all','Toutes'],['foot','Football'],['gym','Renforcement'],['run','Course']].map(([k,l])=>`<button class="chip" data-a="sportf" data-v="${k}" aria-pressed="${f===k}">${l}</button>`).join('')}</div>
 <div class="list">${list.map(actRow).join('')||'<div class="empty">Aucune activité</div>'}</div>
 <p class="note">Recommandations informatives, jamais un diagnostic médical.</p>`;
};
const actIcon=a=>a.type==='foot'?'ball':a.type==='gym'?'dumb':'run';
const actRow=a=>`<button class="act" data-a="activity" data-id="${a.id}"><span class="ic ${a.type==='foot'?'f':''}">${ic(actIcon(a))}</span><span class="t"><b>${a.type==='foot'?'Football · ':''}${a.sub}</b><small>${fmt(fromKey(a.key),{weekday:'short',day:'numeric',month:'short'})} · ${hm(a.dur)} · ${a.kcal} kcal</small></span><span class="s"><b class="num" style="color:${a.strain>=14?'var(--acc)':'var(--ink)'}">${nf(a.strain,1)}</b><small>effort</small></span></button>`;

V.activity=({id})=>{
 const a=DB.actById[id],r=actReport(a),zc=['#5d5b56','#7aa7ff','var(--good)','var(--mid)','var(--acc)'];
 const zmax=Math.max(...a.zones);
 return `${navBar(a.type==='foot'?'Rapport de '+a.sub.toLowerCase():a.sub)}
 <div style="padding:16px var(--sp) 0;display:flex;align-items:center;gap:14px"><span class="ic" style="width:56px;height:56px;border-radius:18px;background:var(--acc);color:#fff;display:grid;place-items:center">${ic(actIcon(a)).replace('<svg','<svg style="width:28px;height:28px"')}</span><div><b style="font-size:22px;letter-spacing:-.02em;display:block">${a.type==='foot'?'Football · ':''}${a.sub}</b><span class="lbl">${fmt(fromKey(a.key),{weekday:'long',day:'numeric',month:'long'})} · ${clkF(a.start)}</span></div></div>
 <div class="grid3" style="margin-top:16px">
  <div class="tile" style="min-height:auto"><span class="lbl">Durée</span><span class="v num" style="font-size:22px">${hm(a.dur)}</span></div>
  <div class="tile" style="min-height:auto"><span class="lbl">Effort</span><span class="v num" style="font-size:22px;color:var(--acc)">${nf(a.strain,1)}</span></div>
  <div class="tile" style="min-height:auto"><span class="lbl">Calories</span><span class="v num" style="font-size:22px">${a.kcal}</span></div>
  <div class="tile" style="min-height:auto"><span class="lbl">FC moy.</span><span class="v num" style="font-size:22px">${a.avgHR}</span></div>
  <div class="tile" style="min-height:auto"><span class="lbl">FC max</span><span class="v num" style="font-size:22px">${a.maxHR}</span></div>
  <div class="tile" style="min-height:auto"><span class="lbl">${a.dist?'Distance':'Charge'}</span><span class="v num" style="font-size:22px">${a.dist?nf(a.dist,1)+'<small>km</small>':a.load}</span></div>
 </div>
 <div class="sec"><h3>Rapport</h3><span class="pill acc">${ic('spark').replace('<svg','<svg style="width:13px;height:13px"')}IA</span></div>
 <div class="card cpad txt">${r.text}<p style="margin-top:10px;color:var(--ink2);font-size:14px">Récupération estimée : <b>${r.recH} h</b> ${E}. Vise ${hm(S().sleepGoal+30)} de sommeil la nuit suivante.</p></div>
 <div class="sec"><h3>Zones cardiaques</h3></div>
 <div class="zones">${a.zones.map((z,i)=>`<div class="zone"><span>Z${i+1}</span><div class="tr"><i style="--w:${z/zmax*100}%;background:${zc[i]}"></i></div><span>${z} min</span></div>`).join('')}</div>
 <div class="sec"><h3>Par rapport aux séances similaires</h3></div>
 ${(()=>{const s=DB.acts.filter(x=>x.type===a.type&&x.sub===a.sub&&x.key<=a.key).slice(-8);return bars(s.map(x=>({v:x.strain,l:fmt(fromKey(x.key),{day:'numeric',month:'numeric'}),c:x.id===a.id?'var(--acc)':'var(--ink3)'})),{h:130,id:'sim'})})()}
 <p class="note">Données WHOOP et Apple Santé simulées. Pas un avis médical.</p>`;
};

V.daily=()=>{
 const d=today(),wx=WX.at(TODAY),ev=CAL.events(TODAY).sort((a,b)=>a.s-b.s),t=nowMin(),bp=bedPlan(d.key),tm=addDays(TODAY,1),tev=CAL.events(tm),match=hasMatch(tm);
 const [rc,rl]=recState(d.rec),tg=strainTarget(d.rec,match);
 let tl='',placed=false;
 ev.forEach(e=>{if(!placed&&e.s>t){tl+=`<div class="nowline"><span>${clk(t)}</span><i></i></div>`;placed=true}tl+=`<div class="ev ${e.e<t?'past':''}"><span class="h">${clk(e.s)}</span><div class="b" style="--c:${EVC[e.k]}"><b>${esc(e.t)}</b><small>${clk(e.s)} – ${clk(e.e)}${e.loc?' · '+esc(e.loc):''}</small></div></div>`});
 if(!placed)tl+=`<div class="nowline"><span>${clk(t)}</span><i></i></div>`;
 const mob=ev.find(e=>e.k==='sport');
 const goals=[
  ['Pas',`${nf(d.steps)} / ${nf(S().stepsGoal)}`,d.steps/S().stepsGoal,'var(--acc)'],
  ['Effort dans la cible',`${nf(d.strain,1)} · cible ${tg[0]} à ${tg[1]}`,d.strain/tg[0],'var(--good)'],
  ['Mobilité 15 min',mob?`${clkF(mob.s)} · ${t>mob.e?'faite':'prévue'}`:'—',mob&&t>mob.e?1:0,'var(--mid)'],
  [`Coucher avant ${clk(bp.bed)}`,'Vérifié demain matin',0,'var(--rem)']
 ];
 const msg=match?`Tu as un match demain soir et une journée chargée. Ta récupération est ${rl.toLowerCase()} aujourd'hui. Évite les efforts supplémentaires trop intenses et essaie de te coucher vers <b>${clkF(bp.bed)}</b>.`:mainReco();
 return `${topBar(cap(fmt(TODAY,{weekday:'long',day:'numeric',month:'long'})),'Quotidien')}
 <div class="grid2" style="margin-top:12px">
  <div class="tile wide" style="min-height:auto"><div class="wx">${ic(wx.c,'big')}<div style="flex:1"><div class="temp num">${wx.temp}°</div><span class="lbl">${wx.lbl} · ${wx.min}° / ${wx.max}° · pluie ${wx.rain} %</span></div><span class="pill mid"><i></i>Simulé</span></div>
  <div class="hours">${wx.hours.map(h=>`<div><span>${h.h} h</span>${ic(h.c)}<b>${h.t}°</b></div>`).join('')}</div></div>
 </div>
 <div class="ai-card" style="margin-top:12px"><div class="k">${ic('spark')}Ta journée</div><p>${msg.replace(/<\/?b>/g,'')}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button data-a="metric" data-m="rec">Récupération ${d.rec} %</button><button data-a="ask" data-q="Comment organiser ma journée de demain ?">Planifier demain ${ic('chev')}</button></div></div>
 <div class="sec"><h3>Agenda du jour</h3><span class="pill mid"><i></i>Calendrier · simulé</span></div>
 <div class="timeline">${tl}</div>
 <div class="sec"><h3>Objectifs du jour</h3><span class="lbl">Suivi automatique</span></div>
 <div class="list">${goals.map(([l,s,p,c])=>`<div class="goalrow"><span class="dot ${p>=1?'on':''}">${p>=1?ic('check'):''}</span><div class="t"><b style="font-size:15px">${l}</b><small>${s}</small><div class="pb"><i style="--w:${clamp(p,0,1)*100}%;--c:${c}"></i></div></div></div>`).join('')}</div>
 <div class="sec"><h3>Recommandations</h3></div>
 <div class="tips">${dayRecos(d).map(([i,t])=>`<div>${ic(i)}<span>${t}</span></div>`).join('')}</div>
 <div class="sec"><h3>Heure de coucher idéale</h3></div>
 <button class="card cpad bed" style="width:calc(100% - 2*var(--sp))" data-a="report" data-type="bed" data-k="${d.key}"><div><div class="big num">${clk(bp.bed)}</div><span class="lbl">pour ${hm(bp.need)} de sommeil · réveil ${clk(bp.wake)}</span></div><div class="moon"></div></button>
 <div class="sec"><h3>Demain</h3><span class="lbl">${fmt(tm,{weekday:'long',day:'numeric'})}</span></div>
 <div class="list">${tev.map(e=>`<div class="li"><span class="ic" style="${e.k==='match'?'background:var(--acc);color:#fff':''}">${ic(e.k==='match'?'ball':e.k==='sport'?'bolt':e.k==='perso'?'user':'cal')}</span><span class="t">${esc(e.t)}<small>${clk(e.s)} – ${clk(e.e)}${e.loc?' · '+esc(e.loc):''}</small></span></div>`).join('')}</div>
 <p class="note">Bientôt : l'assistant pourra proposer des créneaux et réorganiser ta journée selon ta récupération.</p>`;
};

V.ai=()=>{
 const c=S().chat;
 const body=c.length?`<div class="chat">${c.map(m=>`<div class="msg ${m.r}">${m.r==='me'?esc(m.t):m.t}</div>`).join('')}${ui.typing?'<div class="msg ai typing"><i></i><i></i><i></i></div>':''}</div>`
 :`<div class="aihead"><div class="orb"></div><h1 style="font-size:26px;font-weight:700;letter-spacing:-.03em">Que veux-tu savoir, ${esc(S().pseudo)} ?</h1><p class="lead" style="padding:8px 0 0">J'analyse ton sommeil, ta récupération, tes séances et ton agenda pour te répondre.</p></div>
  <div class="sugg">${AI.suggestions.map(q=>`<button data-a="ask" data-q="${esc(q)}">${q}${ic('chev')}</button>`).join('')}</div>`;
 return `<div class="top"><div class="t"><small>Réponses simulées · données fictives</small><b>Assistant</b></div>${c.length?`<button class="ib" data-a="clearchat" aria-label="Nouvelle conversation">${ic('refresh')}</button>`:''}<button class="ib" data-a="go" data-n="profile" aria-label="Profil">${avatarHTML()}</button></div>
 ${body}${c.length?`<div class="chips" style="padding-bottom:70px">${AI.suggestions.slice(0,6).map(q=>`<button class="chip" data-a="ask" data-q="${esc(q)}">${q}</button>`).join('')}</div>`:'<div style="height:70px"></div>'}`;
};

V.report=({type,key})=>{
 const d=day(key),date=fromKey(key);
 if(type==='week'){const w=weekData(key);
  return `${navBar('Bilan hebdomadaire')}
  <div style="padding:16px var(--sp) 0"><span class="lbl">Du ${fmt(w.w[0].date,{day:'numeric',month:'long'})} au ${fmt(date,{day:'numeric',month:'long'})}</span><h1 style="font-size:30px;font-weight:700;letter-spacing:-.03em;margin-top:4px">Ta semaine en un coup d'œil</h1></div>
  <div class="grid2" style="margin-top:16px">
   <div class="tile"><span class="lbl">Sommeil moyen</span><span class="v num">${hm(w.sleep)}</span><span class="d">${delta(w.sleep,w.sleepP,'',1,0,'vs sem. préc.',hm)}</span></div>
   <div class="tile"><span class="lbl">Récupération</span><span class="v num">${Math.round(w.rec)}<small>%</small></span><span class="d">${delta(w.rec,w.recP,' pts',1,0,'vs sem. préc.')}</span></div>
   <div class="tile"><span class="lbl">Charge (effort cumulé)</span><span class="v num">${nf(w.strain,1)}</span><span class="d">${delta(w.strain,w.strainP,'',1,1,'vs sem. préc.')}</span></div>
   <div class="tile"><span class="lbl">Séances</span><span class="v num">${w.acts.length}</span><span class="d">${w.acts.filter(a=>a.type==='foot').length} de football</span></div>
  </div>
  <div class="sec"><h3>Évolution de la récupération</h3></div>
  ${bars(w.w.map(x=>({v:x.rec,c:recState(x.rec)[2],l:fmt(x.date,{weekday:'narrow'})})),{h:130,max:100,id:'wr'})}
  <div class="sec"><h3>Activités</h3></div>
  <div class="list">${w.acts.map(actRow).join('')||'<div class="empty">Aucune séance</div>'}</div>
  <div class="sec"><h3>Points positifs</h3></div><div class="tips">${w.pos.map(t=>`<div>${ic('check')}<span>${t}</span></div>`).join('')}</div>
  <div class="sec"><h3>À améliorer</h3></div><div class="tips">${(w.neg.length?w.neg:['Rien de notable cette semaine.']).map(t=>`<div>${ic('info')}<span>${t}</span></div>`).join('')}</div>
  <div class="sec"><h3>Objectifs de la semaine</h3></div><div class="tips">${w.goals.map(t=>`<div>${ic('target')}<span>${t}</span></div>`).join('')}</div>
  <p class="note">Rapport généré à partir de données simulées.</p>`}
 if(type==='bed'){const bp=bedPlan(key),tev=CAL.events(bp.tm);
  return `${navBar('Plan pour la nuit')}
  <div style="padding:26px var(--sp) 0;text-align:center"><div class="moon" style="margin:0 auto 18px;width:72px;height:72px"></div><span class="lbl">Coucher recommandé</span><div class="num" style="font-size:68px;font-weight:700;letter-spacing:-.06em;line-height:1">${clk(bp.bed)}</div><p class="lead" style="padding-top:8px">Réveil conseillé à <b style="color:var(--ink)">${clk(bp.wake)}</b> · ${hm(bp.need)} de sommeil</p></div>
  <div class="sec"><h3>Comment c'est calculé</h3><span class="pill acc">Estimé</span></div>
  <div class="list">${bp.reasons.map(([a,b])=>`<div class="li"><span class="t">${a}</span><span class="r">${b}</span></div>`).join('')}</div>
  <div class="grid2" style="margin-top:12px"><div class="tile" style="min-height:auto"><span class="lbl">Dette de sommeil</span><span class="v num" style="font-size:24px">${hm(d.sleep.debt)}</span></div><div class="tile" style="min-height:auto"><span class="lbl">Besoin de récupération</span><span class="v num" style="font-size:24px">${d.rec<50?'Élevé':d.rec<67?'Modéré':'Faible'}</span></div></div>
  <div class="sec"><h3>Demain</h3></div>
  <div class="list">${tev.map(e=>`<div class="li"><span class="ic">${ic(e.k==='match'?'ball':'cal')}</span><span class="t">${esc(e.t)}<small>${clk(e.s)}${e.loc?' · '+esc(e.loc):''}</small></span></div>`).join('')||'<div class="empty">Aucun événement</div>'}</div>
  <div class="sec"><h3>Routine du soir</h3></div>
  <div class="tips">${[[bp.bed-90,'Dernier repas léger terminé'],[bp.bed-60,'Lumières tamisées, écrans en mode nuit'],[bp.bed-30,'Lecture, étirements doux ou respiration'],[bp.bed,'Au lit']].map(([m,t])=>`<div>${ic('clock')}<span><b style="color:var(--ink)">${clk(m)}</b> · ${t}</span></div>`).join('')}</div>`}
 // wake / day report
 const s=d.sleep,[,rl,rcol]=recState(d.rec),ev=CAL.events(date);
 return `${navBar(d.isToday?'Rapport du matin':'Rapport du jour')}
 <div style="padding:14px var(--sp) 0"><span class="lbl">${fmt(date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span></div>
 <div class="hero" style="margin-top:10px">
  <button data-a="noop">${ring(s.score,100,{size:80,w:7,color:'var(--rem)',big:21})}<span class="cap">Sommeil</span></button>
  <button data-a="noop">${ring(d.rec,100,{size:130,w:11,color:rcol,big:38,label:'RÉCUPÉRATION',txt:d.rec+'%'})}</button>
  <button data-a="noop">${ring(d.strain,21,{size:80,w:7,big:21,txt:nf(d.strain,1)})}<span class="cap">Effort</span></button>
 </div>
 <div class="sec"><h3>Sommeil</h3><span class="lbl">${clk(s.bed)} → ${clk(s.wake)}</span></div>
 ${hypno(s)}
 <div class="kv" style="margin-top:14px"><div><b>${hm(s.asleep)}</b><small>Durée</small></div><div><b>${hm(s.deep)}</b><small>Profond</small></div><div><b>${hm(s.rem)}</b><small>Paradoxal</small></div><div><b>${hm(s.debt)}</b><small>Dette</small></div><div><b>${d.hrv} ms</b><small>HRV</small></div><div><b>${d.rhr} bpm</b><small>FC repos</small></div></div>
 <div class="sec"><h3>Analyse</h3></div>
 <div class="card cpad txt">${sleepAnalysis(d).replace('cette nuit','cette nuit-là')}</div>
 <div class="sec"><h3>Recommandations</h3></div>
 <div class="tips">${dayRecos(d).slice(0,3).map(([i,t])=>`<div>${ic(i)}<span>${t}</span></div>`).join('')}</div>
 ${d.acts.length?`<div class="sec"><h3>Activités</h3></div><div class="list">${d.acts.map(actRow).join('')}</div>`:''}
 <div class="sec"><h3>Agenda</h3></div>
 <div class="list">${ev.map(e=>`<div class="li"><span class="ic">${ic(e.k==='match'?'ball':'cal')}</span><span class="t">${esc(e.t)}<small>${clk(e.s)} – ${clk(e.e)}</small></span></div>`).join('')||'<div class="empty">Journée libre</div>'}</div>
 <div class="grid2" style="margin-top:12px"><div class="tile" style="min-height:auto"><span class="lbl">Pas</span><span class="v num" style="font-size:22px">${nf(d.steps)}</span></div><div class="tile" style="min-height:auto"><span class="lbl">Calories</span><span class="v num" style="font-size:22px">${nf(d.kcal)}</span></div></div>
 <p class="note">Données simulées · pas un avis médical.</p>`;
};

V.history=()=>{
 const H=ui.hist,M_=MET[H.m],anchor=H.date;
 const ad=fromKey(anchor);
 let items=[],title='',vals=[],openKey=null,canNext=anchor<today().key;
 if(H.p==='day'){
  return `${navBar('Historique')}${histHead()}${V.report({type:'wake',key:anchor}).replace(/^[\s\S]*?<\/div>\s*<div style="padding:14px var\(--sp\) 0">[\s\S]*?<\/div>/,'')}`;
 }
 if(H.p==='week'||H.p==='month'){
  const n=H.p==='week'?7:30,ds=range(anchor,n);
  vals=ds.map(M_.g);
  items=ds.map((x,i)=>({v:H.m==='bed'?M_.g(x)-1200:M_.g(x),c:M_.c(M_.g(x)),l:n===7?fmt(x.date,{weekday:'short'}).replace('.',''):(i%5===4?fmt(x.date,{day:'numeric'}):''),key:x.key,aria:fmt(x.date,{day:'numeric',month:'long'})}));
  title=`${fmt(ds[0].date,{day:'numeric',month:'short'})} – ${fmt(ad,{day:'numeric',month:'short'})}`;
 }else{
  for(let i=11;i>=0;i--){const m0=new Date(ad.getFullYear(),ad.getMonth()-i,1),m1=new Date(ad.getFullYear(),ad.getMonth()-i+1,0);const ds=DB.days.filter(x=>x.date>=m0&&x.date<=m1);if(!ds.length)continue;const v=avg(ds.map(M_.g));vals.push(v);items.push({v:H.m==='bed'?v-1200:v,c:M_.c(v),l:fmt(m0,{month:'narrow'}),key:dkey(m1>TODAY?TODAY:m1),month:true,aria:fmt(m0,{month:'long',year:'numeric'})})}
  title=`12 mois · ${fmt(ad,{month:'short',year:'numeric'})}`;
 }
 const sel=H.sel!=null&&H.sel<items.length?H.sel:items.length-1,it=items[sel];
 const prevVals=(()=>{if(H.p==='year')return null;const n=H.p==='week'?7:30;return range(dkey(addDays(ad,-n)),n).map(M_.g)})();
 return `${navBar('Historique')}${histHead()}
 <div class="daynav"><button class="ib" data-a="hshift" data-v="-1" aria-label="Période précédente">${ic('left')}</button><label>${ic('cal')}<span>${title}</span><input type="date" id="hdate" value="${anchor}" min="${DB.days[0].key}" max="${today().key}" aria-label="Choisir une date"></label><button class="ib" data-a="hshift" data-v="1" aria-label="Période suivante" ${canNext?'':'disabled style="opacity:.3"'}>${ic('right')}</button></div>
 <div class="readout"><div><b class="num">${M_.f(vals[sel])}</b><small>${it?esc(it.aria):''}${it&&it.month?' · moyenne':''}</small></div>${it?`<button class="more" style="color:var(--acc);font-weight:600;font-size:14px" data-a="${it.month?'hmonth':'hday'}" data-k="${it.key}">${it.month?'Voir le mois':'Rapport du jour'}</button>`:''}</div>
 ${bars(items,{sel,h:180,gap:H.p==='month'?3:6,id:'hist',goal:M_.goal&&H.m!=='bed'?M_.goal():null,goalLbl:M_.goal?M_.f(M_.goal()):''})}
 <div class="stat3"><div><small>Moyenne</small><b>${M_.f(avg(vals))}</b></div><div><small>Min · Max</small><b style="font-size:14px">${M_.f(Math.min(...vals))} · ${M_.f(Math.max(...vals))}</b></div><div><small>vs période préc.</small><b style="font-size:15px">${prevVals?delta(avg(vals),avg(prevVals),'',M_.good,H.m==='strain'?1:0,'',['dur','debt','bed'].includes(H.m)?hm:null):'—'}</b></div></div>
 ${H.m==='bed'?`<div class="sec"><h3>Habitudes</h3></div><div class="tips"><div>${ic('moon')}<span>${Math.round(DB.days.slice(-30).filter(x=>x.sleep.bed<=1380).length/30*100)} % de couchers avant 23 h sur 30 jours (${Math.round(DB.days.slice(-60,-30).filter(x=>x.sleep.bed<=1380).length/30*100)} % le mois précédent).</span></div><div>${ic('clock')}<span>Régularité moyenne : ${Math.round(avg(DB.days.slice(-30).map(x=>x.sleep.reg)))} / 100.</span></div></div>`:''}
 <div class="sec"><h3>Rapports</h3></div>
 <div class="list"><button class="li" data-a="report" data-type="week" data-k="${dkey(lastSunday())}"><span class="ic o">${ic('report')}</span><span class="t">Dernier bilan hebdomadaire<small>Semaine se terminant le ${fmt(lastSunday(),{day:'numeric',month:'long'})}</small></span>${ic('chev','chev')}</button><button class="li" data-a="go" data-n="notifs"><span class="ic">${ic('bell')}</span><span class="t">Toutes les notifications et rapports</span>${ic('chev','chev')}</button></div>
 <p class="note">${DB.days.length} jours d'historique simulé.</p>`;
};
const histHead=()=>{const H=ui.hist;return `<div style="padding:12px 0 0"><div class="seg">${[['day','Jour'],['week','Semaine'],['month','Mois'],['year','Année']].map(([k,l])=>`<button data-a="hp" data-v="${k}" aria-pressed="${H.p===k}">${l}</button>`).join('')}</div></div>
 ${H.p!=='day'?`<div class="chips" style="margin-top:12px">${[['dur','Sommeil'],['rec','Récupération'],['strain','Effort'],['rhr','FC repos'],['hrv','HRV'],['steps','Activité'],['debt','Dette'],['bed','Habitudes']].map(([k,l])=>`<button class="chip" data-a="hm" data-v="${k}" aria-pressed="${H.m===k}">${l}</button>`).join('')}</div>`:`<div class="daynav"><button class="ib" data-a="hshift" data-v="-1" aria-label="Jour précédent">${ic('left')}</button><label>${ic('cal')}<span>${cap(fmt(fromKey(H.date),{weekday:'long',day:'numeric',month:'long'}))}</span><input type="date" id="hdate" value="${H.date}" min="${DB.days[0].key}" max="${today().key}" aria-label="Choisir une date"></label><button class="ib" data-a="hshift" data-v="1" aria-label="Jour suivant" ${H.date<today().key?'':'disabled style="opacity:.3"'}>${ic('right')}</button></div>`}`};

V.notifs=()=>{
 const list=notifHistory(),groups={};
 list.forEach(n=>{const k=dkey(new Date(n.ts));(groups[k]=groups[k]||[]).push(n)});
 const lbl=k=>k===today().key?"Aujourd'hui":k===dkey(addDays(TODAY,-1))?'Hier':cap(fmt(fromKey(k),{weekday:'long',day:'numeric',month:'long'}));
 return `${navBar('Notifications',`<button class="ib" data-a="readall" aria-label="Tout marquer comme lu">${ic('check')}</button>`)}
 <div class="card cpad" style="margin-top:14px;display:flex;gap:12px;align-items:flex-start"><span style="color:var(--mid);flex:none">${ic('info').replace('<svg','<svg style="width:20px;height:20px"')}</span><p style="font-size:14px;color:var(--ink2)">Prototype : ces notifications sont <b style="color:var(--ink)">simulées</b>. Elles ne sont pas encore envoyées automatiquement sur ton iPhone.</p></div>
 <div class="sec"><h3>Simuler</h3><button class="more" data-a="go" data-n="profile">Réglages</button></div>
 <div class="sim">${Object.entries(NT).map(([k,t])=>`<button data-a="sim" data-v="${k}">${ic(t.icon)}<span><b>${t.name}</b><small>${t.desc}</small></span></button>`).join('')}</div>
 ${Object.entries(groups).map(([k,ns])=>`<div class="sec"><h3 style="font-size:16px">${lbl(k)}</h3></div><div class="list">${ns.map(n=>{const c=notifContent(n),ur=!S().read.includes(n.id)&&n.ts>TODAY.getTime()-864e5;return `<button class="notif ${ur?'unread':''}" data-a="opennotif" data-id="${n.id}"><span class="ic">${ic(NT[n.type].icon)}</span><span class="t"><div><span>${NT[n.type].name}${n.sim?' · simulée':''}</span><span>${clk(new Date(n.ts).getHours()*60+new Date(n.ts).getMinutes())}</span></div><b>${esc(c.title)}</b><p>${esc(c.body)}</p></span></button>`}).join('')}</div>`).join('')}
 <p class="note">Historique des 21 derniers jours.</p>`;
};

V.accounts=()=>{
 const B=window.LumenBackend||{};
 const card=x=>{const st=integ(x.id),[pc,pl]=ISTATE[st.state];const soon=st.state==='soon';
  const btns=soon?`<button class="btn sec2 sm" disabled>À venir</button>`
   :st.state==='off'?`<button class="btn sm" data-a="iconn" data-id="${x.id}">Connecter</button>`
   :`<button class="btn sec2 sm" data-a="isync" data-id="${x.id}">${ic('refresh')}Synchroniser</button>${x.id==='whoop'?`<button class="btn danger sm" data-a="idisc" data-id="${x.id}">Déconnecter</button>`:''}`;
  return `<div class="icard"><div class="ih"><span class="ii ${x.id==='whoop'?'o':''}">${ic(x.icon)}</span><div class="t"><b>${x.name}</b><small>${soon?'Connexion prévue plus tard':'Dernière synchronisation : '+rel(st.lastSync)}</small></div><span class="pill ${pc}"><i></i>${pl}</span></div>
  <p class="real"><span class="${x.id==='whoop'?'acc':''}">Connexion réelle : ${x.real.toLowerCase()}</span> · <button data-a="iinfo" data-id="${x.id}">Détails</button></p>
  <div class="ia">${btns}</div></div>`};
 return `${navBar('Comptes associés')}
 <p class="lead" style="padding-top:14px">Tes services alimentent l'assistant automatiquement, sans saisie. Pour l'instant, toutes les données sont <b style="color:var(--ink)">simulées</b> : aucune donnée réelle n'est lue ni envoyée.</p>
 <div class="card cpad" style="margin-top:14px;display:flex;gap:12px;align-items:center"><span class="ii">${ic('shield')}</span><div style="flex:1"><b style="font-size:15px">${B.configured?'Serveur sécurisé configuré':'Serveur sécurisé : non configuré'}</b><small style="display:block;color:var(--ink2);font-size:13px">${B.configured?'Supabase · les secrets restent côté serveur':'Mode démo · étape 5 du guide pour l\'activer'}</small></div><span class="pill ${B.configured?'good':''}">${B.mode==='live'?'Réel':'Démo'}</span></div>
 <div class="sec"><h3>Première intégration</h3></div>
 <div style="padding:0 var(--sp)">${card(INTEGRATIONS[0])}</div>
 <div class="sec"><h3>Autres services</h3></div>
 <div style="padding:0 var(--sp);display:grid;gap:10px">${INTEGRATIONS.slice(1).map(card).join('')}</div>
 <div style="padding:16px var(--sp) 0"><button class="btn sec2" data-a="addsvc">${ic('plus')}Ajouter un service</button></div>
 <p class="note">Les autorisations réelles seront demandées une par une, avec ton accord explicite.</p>`;
};

V.profile=()=>{
 const s=S(),N=s.notif;
 const st=(lbl,key,val,step,min,max,f)=>`<div class="li"><span class="t">${lbl}</span><div class="stepper"><button data-a="step" data-k="${key}" data-v="${-step}" data-min="${min}" data-max="${max}" aria-label="Diminuer">${ic('minus')}</button><b>${f(val)}</b><button data-a="step" data-k="${key}" data-v="${step}" data-min="${min}" data-max="${max}" aria-label="Augmenter">${ic('plus')}</button></div></div>`;
 return `${navBar('Profil et paramètres')}
 <div class="card pcard" style="margin-top:14px">
  <button class="pav" data-a="avatar" aria-label="Changer la photo de profil">${avatarHTML('xl','pav')}<span class="edit">${ic('cam')}</span></button>
  <button class="more" data-a="avatar" style="color:var(--acc);font-weight:600;font-size:14px;min-height:36px">Modifier la photo</button>
  <div class="fields">
   <label><span class="lbl">Prénom</span><input id="fname" value="${esc(s.firstName||'')}" maxlength="30" autocomplete="given-name"></label>
   <label><span class="lbl">Nom</span><input id="lname" value="${esc(s.lastName||'')}" maxlength="40" autocomplete="family-name" placeholder="Facultatif"></label>
   <label style="grid-column:1/-1"><span class="lbl">Pseudo affiché sur l'accueil</span><input id="pseudo" value="${esc(s.pseudo)}" maxlength="24" autocomplete="nickname"></label>
  </div>
  <p class="saved" id="saved">${ic('check')}Enregistré sur cet appareil</p>
 </div>
 <p class="note" style="padding-top:8px;text-align:left">Footballeur · iPhone · WHOOP bientôt · objectif : mieux dormir, mieux récupérer, mieux s'organiser.</p>
 <div class="sec"><h3>Objectifs</h3></div>
 <div class="list">${st('Sommeil par nuit','sleepGoal',s.sleepGoal,15,360,600,hm)}${st('Séances par semaine','sessionsGoal',s.sessionsGoal,1,1,7,v=>v)}${st('Pas par jour','stepsGoal',s.stepsGoal,500,4000,20000,v=>nf(v))}</div>
 <div class="sec"><h3>Notifications intelligentes</h3></div>
 <div class="list">
  ${Object.entries(NT).map(([k,t])=>`<div class="li"><span class="ic">${ic(t.icon)}</span><span class="t">${t.name}<small>${t.desc}</small></span><button class="switch" role="switch" data-a="ntog" data-k="${k}" aria-checked="${N[k]}" aria-label="${t.name}"></button></div>`).join('')}
  <div class="li" style="flex-wrap:wrap"><span class="t">Seuil d'effort après activité<small>Notification si l'effort de la séance atteint ce niveau</small></span><b class="num" id="thv" style="color:var(--acc)">${nf(N.actThreshold,0)}</b><input type="range" id="thr" min="6" max="18" step="1" value="${N.actThreshold}" aria-label="Seuil d'effort"></div>
  <div class="li"><span class="t">Bilan du dimanche<small>Heure d'envoi</small></span><select id="wtime" aria-label="Heure du bilan">${['08:00','10:00','12:00','18:00','19:00','20:00','21:00'].map(t=>`<option ${t===N.weekTime?'selected':''}>${t}</option>`).join('')}</select></div>
  <div class="li"><span class="t">Rappel de coucher<small>Avant l'heure recommandée</small></span><select id="blead" aria-label="Avance du rappel">${[15,30,45,60,90].map(t=>`<option value="${t}" ${t===N.bedLead?'selected':''}>${t} min</option>`).join('')}</select></div>
 </div>
 <div class="sec"><h3>Comptes associés</h3></div>
 <div class="list"><button class="li" data-a="go" data-n="accounts"><span class="ic o">${ic('plug')}</span><span class="t">Intégrations<small>WHOOP · Apple Santé · Strava · Garmin · Oura · Calendrier Apple</small></span><span class="pill mid">${INTEGRATIONS.filter(x=>integ(x.id).state==='sim').length} simulées</span>${ic('chev','chev')}</button></div>
 <div class="sec"><h3>Application</h3></div>
 <div class="list"><button class="li" data-a="install"><span class="ic">${ic('phone')}</span><span class="t">Installer sur l'iPhone<small>${isStandalone()?'Installée sur l\'écran d\'accueil':'Plein écran, icône sur l\'écran d\'accueil, hors ligne'}</small></span>${isStandalone()?'<span class="pill good">Installée</span>':ic('chev','chev')}</button></div>
 <div class="sec"><h3>Apparence</h3></div>
 <div class="seg">${[['dark','Sombre'],['light','Clair'],['system','Système']].map(([k,l])=>`<button data-a="theme" data-v="${k}" aria-pressed="${s.theme===k}">${l}</button>`).join('')}</div>
 <div class="sec"><h3>Démo</h3></div>
 <div class="list"><div class="li"><span class="t">Moment de la journée<small>Change le tableau de bord pour tester</small></span><select id="momentSel" aria-label="Moment de la journée">${[['auto','Automatique'],['morning','Matin'],['afternoon','Après-midi'],['evening','Soirée']].map(([k,l])=>`<option value="${k}" ${s.moment===k?'selected':''}>${l}</option>`).join('')}</select></div>
 <button class="li" data-a="resetdemo"><span class="ic">${ic('refresh')}</span><span class="t">Réinitialiser les données de démonstration<small>Conversation, notifications simulées, réglages</small></span></button></div>
 <div class="sec"><h3>Données et confidentialité</h3></div>
 <div class="list">
  <button class="li" data-a="privacy"><span class="ic">${ic('shield')}</span><span class="t">Confidentialité</span>${ic('chev','chev')}</button>
  <button class="li" data-a="export"><span class="ic">${ic('down')}</span><span class="t">Exporter mes données<small>Format JSON</small></span>${ic('chev','chev')}</button>
  <button class="li" data-a="wipe"><span class="ic" style="color:var(--low)">${ic('trash')}</span><span class="t" style="color:var(--low)">Supprimer mes données</span></button>
 </div>
 <p class="note">Projet 01 · Studio Lumen · v${(window.LUMEN_CONFIG||{}).version||'0.2.0'} · ${window.LumenBackend?.configured?'serveur configuré':'mode démo'}<br>Assistant : fournisseur « ${AI.provider} », aucune donnée envoyée à un service externe.</p>`;
};

/* ---------- RENDER ---------- */
const ui={metricSel:{},sleepSel:null,sportF:'all',wkSel:null,typing:false,hist:{p:'week',m:'dur',date:today().key,sel:null}};
const NOTAB=new Set([]);
const isStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch{return false}};
function render(anim){
 const t=topS();
 const html=V[t.n](t.p||{});
 $('#app').innerHTML=`<div class="stack"><section class="screen ${anim&&anim!=='keep'?anim:''}">${html}</section></div>
 ${nav.tab==='ai'&&nav.stacks.ai.length===1?`<div class="composer"><form id="cf"><input id="ci" placeholder="Pose ta question…" autocomplete="off" enterkeyhint="send" aria-label="Message"><button aria-label="Envoyer">${ic('send')}</button></form></div>`:''}
 <nav class="tabbar" role="tablist">${TABS.map(([k,l,i])=>k==='ai'?`<button class="tab ai" role="tab" data-a="tab" data-t="ai" aria-selected="${nav.tab===k}" aria-label="${l}"><span class="orb">${ic(i)}</span></button>`:`<button class="tab" role="tab" data-a="tab" data-t="${k}" aria-selected="${nav.tab===k}">${ic(i)}${l}</button>`).join('')}</nav>`;
 const sc=$('.screen');
 if(anim==='pop'||anim==='fade')sc.scrollTop=nav.scroll[skey()]||0;
 if(nav.tab==='ai'&&nav.stacks.ai.length===1&&S().chat.length)sc.scrollTop=sc.scrollHeight;
 bindInputs();
}
function rerender(){const st=$('.screen')?.scrollTop||0;render('keep');const sc=$('.screen');if(!(nav.tab==='ai'&&topS().n==='ai'))sc.scrollTop=st}
function bindInputs(){
 const flash=()=>{const el=$('#saved');if(el){el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}};
 [['pseudo','pseudo'],['fname','firstName'],['lname','lastName']].forEach(([id,k])=>{const el=$('#'+id);if(el)el.addEventListener('input',e=>{let v=e.target.value.trim();if(k==='pseudo'&&!v)v=S().firstName||'Mathis';store.set({[k]:v});const pv=$('#pav');if(pv&&(S().avatar||{}).kind!=='photo'&&(S().avatar||{}).kind!=='preset')pv.textContent=initials();window.LumenBackend?.saveProfile({firstName:S().firstName,lastName:S().lastName,pseudo:S().pseudo});flash()})});
 const th=$('#thr');if(th)th.addEventListener('input',e=>{store.set(s=>({notif:{...s.notif,actThreshold:+e.target.value}}));$('#thv').textContent=e.target.value});
 const wt=$('#wtime');if(wt)wt.addEventListener('change',e=>{store.set(s=>({notif:{...s.notif,weekTime:e.target.value}}));toast('Bilan programmé le dimanche à '+e.target.value)});
 const bl=$('#blead');if(bl)bl.addEventListener('change',e=>{store.set(s=>({notif:{...s.notif,bedLead:+e.target.value}}));toast('Rappel '+e.target.value+' min avant le coucher')});
 const ms=$('#momentSel');if(ms)ms.addEventListener('change',e=>{store.set({moment:e.target.value});toast('Moment : '+e.target.selectedOptions[0].text)});
 const hd=$('#hdate');if(hd)hd.addEventListener('change',e=>{if(!e.target.value)return;let k=e.target.value;if(k>today().key)k=today().key;if(k<DB.days[0].key)k=DB.days[0].key;ui.hist.date=k;ui.hist.sel=null;rerender()});
 const cf=$('#cf');if(cf)cf.addEventListener('submit',e=>{e.preventDefault();const v=$('#ci').value.trim();if(v)ask(v)});
}

/* ---------- overlays ---------- */
let tT;
function toast(m){clearTimeout(tT);$('.toast')?.remove();const e=document.createElement('div');e.className='toast';e.textContent=m;$('#device').append(e);tT=setTimeout(()=>e.remove(),2200)}
function sheet(h){closeSheet();const w=document.createElement('div');w.id='sh';w.innerHTML=`<div class="scrim" data-a="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${h}</div>`;$('#device').append(w)}
function closeSheet(){$('#sh')?.remove()}
let bT;
function showBanner(n){
 $('.banner')?.remove();clearTimeout(bT);const c=notifContent(n);
 const b=document.createElement('button');b.className='banner';b.dataset.a='banner';b.dataset.id=n.id;
 b.innerHTML=`<span class="app">01</span><span class="bt"><div><span>PROJET 01 · ${NT[n.type].name.toUpperCase()}</span><span>maintenant</span></div><b>${esc(c.title)}</b><p>${esc(c.body)}</p></span>`;
 $('#device').append(b);
 bT=setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),320)},6500);
 if(topS().n==='notifs')rerender();else{const bd=$('.top .badge');if(bd)bd.textContent=unread();}
}
function applyTheme(){const t=S().theme;const dark=t==='system'?matchMedia('(prefers-color-scheme: dark)').matches:t==='dark';document.documentElement.dataset.mode=dark?'dark':'light';$('meta[name=theme-color]').content=dark?'#050506':'#f1efeb'}

/* assistant flow */
function ask(q){
 if(nav.tab!=='ai'){saveScroll();nav.tab='ai';nav.stacks.ai=[{n:'ai'}]}
 store.set(s=>({chat:[...s.chat,{r:'me',t:q}].slice(-40)}));ui.typing=true;render('keep');
 setTimeout(()=>{const a=AI.answer(q);ui.typing=false;store.set(s=>({chat:[...s.chat,{r:'ai',t:a}].slice(-40)}));render('keep')},650+Math.random()*500);
}

/* ---------- 10. ACTIONS (→ intents du ViewModel) ---------- */
const A={
 tab:e=>goTab(e.dataset.t),back:()=>pop(),noop:()=>{},
 go:e=>{const n=e.dataset.n;if(n==='history'){ui.hist={...ui.hist,date:today().key,sel:null}}push(n)},
 metric:e=>push('metric',{m:e.dataset.m}),
 report:e=>push('report',{type:e.dataset.type,key:e.dataset.k}),
 activity:e=>push('activity',{id:e.dataset.id}),
 moment:e=>{store.set({moment:e.dataset.v});rerender()},
 ask:e=>ask(e.dataset.q),
 clearchat:()=>{store.set({chat:[]});rerender()},
 bar:e=>{const g=e.dataset.g,i=+e.dataset.i;
  if(g.startsWith('met:')){ui.metricSel[g.slice(4)]=i;rerender()}
  else if(g==='sl'){ui.sleepSel=i;rerender()}
  else if(g==='wk'){ui.wkSel=ui.wkSel===i?null:i;rerender()}
  else if(g==='hist'){ui.hist.sel=i;rerender()}},
 sportf:e=>{ui.sportF=e.dataset.v;rerender()},
 'history-m':e=>{ui.hist={p:'month',m:e.dataset.m==='sleep'?'dur':e.dataset.m==='energy'||e.dataset.m==='kcal'?'strain':e.dataset.m,date:today().key,sel:null};push('history')},
 hp:e=>{ui.hist.p=e.dataset.v;ui.hist.sel=null;rerender()},
 hm:e=>{ui.hist.m=e.dataset.v;rerender()},
 hshift:e=>{const H=ui.hist,n={day:1,week:7,month:30,year:365}[H.p]*+e.dataset.v;let k=dkey(addDays(fromKey(H.date),n));if(k>today().key)k=today().key;if(k<DB.days[0].key)k=DB.days[0].key;H.date=k;H.sel=null;rerender()},
 hday:e=>{ui.hist.p='day';ui.hist.date=e.dataset.k;rerender();$('.screen').scrollTop=0},
 hmonth:e=>{ui.hist.p='month';ui.hist.date=e.dataset.k;ui.hist.sel=null;rerender()},
 sim:e=>simulate(e.dataset.v),
 banner:e=>{const n=notifHistory().find(x=>x.id===e.dataset.id);e.remove();if(n)openFromNotif(n)},
 opennotif:e=>{const n=notifHistory().find(x=>x.id===e.dataset.id);if(n){store.set(s=>({read:[...s.read,n.id].slice(-200)}));push(n.type==='act'?'activity':'report',n.type==='act'?{id:n.ref}:{type:n.type,key:n.ref})}},
 readall:()=>{store.set(s=>({read:[...s.read,...notifHistory().map(n=>n.id)].slice(-300)}));rerender();toast('Tout est marqué comme lu')},
 step:e=>{const k=e.dataset.k;store.set(s=>({[k]:clamp(s[k]+ +e.dataset.v,+e.dataset.min,+e.dataset.max)}));rerender()},
 ntog:e=>{const k=e.dataset.k;store.set(s=>({notif:{...s.notif,[k]:!s.notif[k]}}));e.setAttribute('aria-checked',S().notif[k])},
 theme:e=>{store.set({theme:e.dataset.v});applyTheme();rerender()},
 avatar:()=>sheet(`<h3>Photo de profil</h3><p class="lbl" style="margin-bottom:14px">Importe une photo ou choisis un avatar. Elle reste sur cet appareil.</p>
  <label class="btn" style="cursor:pointer">${ic('cam')}Choisir dans la galerie<input type="file" id="photoIn" accept="image/*" style="display:none"></label>
  <p class="lbl" style="margin:18px 0 10px">Avatars</p>
  <div class="avgrid">${AVATARS.map(p=>`<button data-a="setav" data-v="${p.id}" aria-label="Avatar ${p.id}" aria-pressed="${(S().avatar||{}).preset===p.id&&S().avatar.kind==='preset'}"><span class="av" style="background:${p.bg};color:${p.fg||'#fff'}">${p.i?ic(p.i):''}</span></button>`).join('')}</div>
  <div style="display:grid;gap:10px;margin-top:16px"><button class="btn sec2" data-a="setav" data-v="initials">Utiliser mes initiales (${esc(initials())})</button></div>`),
 setav:e=>{const v=e.dataset.v;store.set({avatar:v==='initials'?{kind:'initials'}:{kind:'preset',preset:v}});closeSheet();rerender();toast('Avatar mis à jour')},
 install:()=>sheet(isStandalone()?`<h3>Application installée</h3><p class="txt" style="color:var(--ink2)">Projet 01 tourne en plein écran depuis ton écran d'accueil. Tes réglages sont enregistrés sur cet iPhone.</p><button class="btn sec2" style="margin-top:18px" data-a="close">Fermer</button>`:
  `<h3>Installer sur l'iPhone</h3><div class="steps">${[['Ouvre l\'adresse de l\'application dans <b>Safari</b> (pas depuis Claude).'],['Touche le bouton <b>Partager</b>, le carré avec une flèche vers le haut.'],['Choisis <b>Sur l\'écran d\'accueil</b>, puis <b>Ajouter</b>.'],['Lance <b>Projet 01</b> depuis son icône : plein écran, sans barre Safari.']].map((t,i)=>`<div><span>${i+1}</span><p>${t[0]}</p></div>`).join('')}</div><p class="lbl" style="margin-top:14px">L'app installée garde ses propres données, séparées de Safari.</p><button class="btn sec2" style="margin-top:18px" data-a="close">Compris</button>`),
 isync:async e=>{const id=e.dataset.id;e.disabled=true;e.innerHTML=`<span class="spin"></span>Synchronisation…`;
  try{if(window.LumenBackend?.mode==='live'&&id==='whoop'&&integ(id).state==='connected')await window.LumenBackend.whoop.sync();else await new Promise(r=>setTimeout(r,1100))}catch{toast('Échec de la synchronisation');rerender();return}
  store.set(s=>({integrations:{...s.integrations,[id]:{...s.integrations[id],lastSync:Date.now()}}}));rerender();toast(`${INTEGRATIONS.find(x=>x.id===id).name} synchronisé${integ(id).state==='sim'?' (données simulées)':''}`)},
 idisc:e=>{const x=INTEGRATIONS.find(y=>y.id===e.dataset.id);sheet(`<h3>Déconnecter ${x.name} ?</h3><p class="txt" style="color:var(--ink2);margin-bottom:18px">L'application n'utilisera plus ce compte. ${x.id==='whoop'?'Avec une vraie connexion, l\'autorisation serait aussi révoquée côté serveur.':''} Les données de démonstration restent affichées.</p><div style="display:grid;gap:10px"><button class="btn danger" data-a="dodisc" data-id="${x.id}">Déconnecter</button><button class="btn sec2" data-a="close">Annuler</button></div>`)},
 dodisc:async e=>{const id=e.dataset.id;try{if(window.LumenBackend?.mode==='live'&&id==='whoop')await window.LumenBackend.whoop.disconnect()}catch{}
  store.set(s=>({integrations:{...s.integrations,[id]:{state:'off',lastSync:s.integrations[id].lastSync}}}));closeSheet();rerender();toast('Compte déconnecté')},
 iconn:async e=>{const id=e.dataset.id,x=INTEGRATIONS.find(y=>y.id===id);
  if(id==='whoop'&&window.LumenBackend?.mode==='live'){try{await window.LumenBackend.whoop.connect()}catch{toast('Connexion impossible pour le moment')}return}
  sheet(`<h3>Connecter ${x.name}</h3><span class="pill ${id==='whoop'?'mid':'acc'}">${id==='whoop'?'Bientôt disponible':'À venir'}</span><p class="txt" style="margin:14px 0">${x.how}</p>${id==='whoop'?`<p class="txt" style="color:var(--ink2);font-size:14.5px">La connexion réelle s'activera quand le serveur Supabase et ton application WHOOP Developer seront configurés (étapes 5 et 6 du guide). En attendant, tu peux réactiver les données simulées.</p>`:''}<div style="display:grid;gap:10px;margin-top:18px"><button class="btn" data-a="dosim" data-id="${id}">Utiliser les données simulées</button><button class="btn sec2" data-a="close">Fermer</button></div>`)},
 dosim:e=>{const id=e.dataset.id;store.set(s=>({integrations:{...s.integrations,[id]:{state:'sim',lastSync:Date.now()}}}));closeSheet();rerender();toast('Données simulées activées')},
 iinfo:e=>{const x=INTEGRATIONS.find(y=>y.id===e.dataset.id);sheet(`<h3>${x.name}</h3><p class="lbl" style="margin-bottom:6px">Données prévues</p><p class="txt" style="font-size:14.5px;color:var(--ink2)">${x.reads}.</p><p class="lbl" style="margin:14px 0 6px">Comment la connexion fonctionnera</p><p class="txt" style="font-size:14.5px;color:var(--ink2)">${x.how}</p><button class="btn sec2" style="margin-top:18px" data-a="close">Fermer</button>`)},
 addsvc:()=>sheet(`<h3>Ajouter un service</h3><p class="txt" style="color:var(--ink2);margin-bottom:14px">L'architecture accepte de nouveaux services sans changer l'interface : chacun devient un module de connexion. Pistes pour plus tard :</p><div class="list" style="margin:0">${MORE_SERVICES.map(([n,d])=>`<div class="li"><span class="ic">${ic('plug')}</span><span class="t">${n}<small>${d}</small></span><span class="pill acc">À venir</span></div>`).join('')}</div><button class="btn sec2" style="margin-top:18px" data-a="close">Fermer</button>`),
 privacy:()=>sheet(`<h3>Confidentialité</h3><div class="tips" style="margin:12px 0 0">${['Tes données de santé restent sur ton appareil dans ce prototype (stockage local du navigateur).','Aucune donnée n\'est envoyée à un service tiers, y compris l\'assistant, qui fonctionne en local.','Avant toute connexion réelle (WHOOP, IA en ligne, base de données), ton accord explicite sera demandé.','Tu peux exporter ou supprimer tes données à tout moment.'].map(t=>`<div>${ic('shield')}<span>${t}</span></div>`).join('')}</div><button class="btn sec2" style="margin-top:18px" data-a="close">Fermer</button>`),
 export:()=>{const data={app:'Projet 01',exportedAt:new Date().toISOString(),profile:{firstName:S().firstName,lastName:S().lastName,pseudo:S().pseudo,avatar:(S().avatar||{}).kind},integrations:Object.fromEntries(Object.entries(S().integrations).map(([k,v])=>[k,v.state])),settings:{sleepGoal:S().sleepGoal,sessionsGoal:S().sessionsGoal,stepsGoal:S().stepsGoal,notifications:S().notif},last7days:DB.days.slice(-7).map(d=>({date:d.key,recovery:d.rec,hrv:d.hrv,rhr:d.rhr,strain:d.strain,steps:d.steps,sleep:{asleepMin:d.sleep.asleep,deepMin:d.sleep.deep,remMin:d.sleep.rem,score:d.sleep.score,debtMin:d.sleep.debt}}))};
  ui.exportTxt=JSON.stringify(data,null,2);sheet(`<h3>Exporter mes données</h3><p class="lbl" style="margin-bottom:10px">Aperçu : réglages et 7 derniers jours</p><pre>${esc(ui.exportTxt)}</pre><button class="btn" style="margin-top:14px" data-a="copyexport">${ic('down')}Copier le JSON</button>`)},
 copyexport:()=>{try{navigator.clipboard.writeText(ui.exportTxt).then(()=>toast('Copié dans le presse-papiers'),()=>toast('Copie refusée par le navigateur'))}catch{toast('Copie indisponible')}},
 wipe:()=>sheet(`<h3>Supprimer mes données ?</h3><p class="txt" style="color:var(--ink2);margin-bottom:18px">Pseudo, objectifs, réglages, conversation et notifications seront effacés de cet appareil.</p><div style="display:grid;gap:10px"><button class="btn danger" data-a="dowipe">Supprimer</button><button class="btn sec2" data-a="close">Annuler</button></div>`),
 dowipe:()=>{store.wipe();applyTheme();closeSheet();rerender();toast('Données supprimées')},
 resetdemo:()=>sheet(`<h3>Réinitialiser la démo ?</h3><p class="txt" style="color:var(--ink2);margin-bottom:18px">La conversation, les notifications simulées et les réglages reviennent à leur état d'origine.</p><div style="display:grid;gap:10px"><button class="btn" data-a="dowipe">Réinitialiser</button><button class="btn sec2" data-a="close">Annuler</button></div>`),
 close:()=>closeSheet()
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=A[el.dataset.a];if(f){e.preventDefault();f(el)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#sh'))closeSheet();else pop()}});
let sx=null,sy=0;
document.addEventListener('touchstart',e=>{const t=e.touches[0],r=$('#device').getBoundingClientRect();sx=t.clientX-r.left<22?t.clientX:null;sy=t.clientY},{passive:true});
document.addEventListener('touchend',e=>{if(sx==null)return;const t=e.changedTouches[0];if(t.clientX-sx>70&&Math.abs(t.clientY-sy)<70&&!$('#sh'))pop();sx=null},{passive:true});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(S().theme==='system')applyTheme()});
const tick=()=>{const n=new Date();const c=$('#clock');if(c)c.textContent=`${n.getHours()}:${pad(n.getMinutes())}`};tick();setInterval(tick,30000);

function isStandaloneFn(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch{return false}}
document.addEventListener('change',async e=>{if(e.target.id!=='photoIn'||!e.target.files[0])return;
 try{const url=await photoToDataURL(e.target.files[0]);const prev=S().avatar;store.set({avatar:{kind:'photo',photo:url}});if(!store.save()){store.set({avatar:prev})}closeSheet();rerender();toast('Photo de profil mise à jour')}catch{toast('Impossible de lire cette image')}});
if(isStandaloneFn())document.documentElement.classList.add('standalone');
try{if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&window.top===window)navigator.serviceWorker.register('./sw.js').catch(()=>{});navigator.storage?.persist?.()}catch{}
applyTheme();
render('fade');
}
