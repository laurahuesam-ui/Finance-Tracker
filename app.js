"use strict";
const APP_VERSION = 140;
const TR_RATE_V138 = 2.75;
const TR_RATE_FROM_V138 = "2026-12-23";
const STORAGE_KEY="finanzenPwaV49Clean";
const START_CAPITAL=2386.50;
const DEFAULTS={
 capitalHistory:[{"month":"2025-06","sparkasse":1500,"sparkasseInterest":1.81,"tradeRepublic":881.35,"trInterest":1.52,"dividend":0.02,"total":3.35},{"month":"2025-07","sparkasse":1520,"sparkasseInterest":1.01,"tradeRepublic":811.25,"trInterest":1.37,"dividend":0.37,"total":2.75},{"month":"2025-08","sparkasse":1525,"sparkasseInterest":1.02,"tradeRepublic":812.62,"trInterest":1.36,"dividend":0.21,"total":2.59},{"month":"2025-09","sparkasse":1530,"sparkasseInterest":1.02,"tradeRepublic":895.09,"trInterest":1.42,"dividend":0.1,"total":2.54},{"month":"2025-10","sparkasse":1500,"sparkasseInterest":1.0,"tradeRepublic":1297.71,"trInterest":1.81,"dividend":1.1,"total":3.91},{"month":"2025-11","sparkasse":1150,"sparkasseInterest":0.77,"tradeRepublic":1999.73,"trInterest":3.03,"dividend":0.21,"total":4.01},{"month":"2025-12","sparkasse":1460,"sparkasseInterest":0.97,"tradeRepublic":2227.86,"trInterest":2.71,"dividend":1.1,"total":4.78},{"month":"2026-01","sparkasse":885,"sparkasseInterest":0.6,"tradeRepublic":2231.61,"trInterest":3.79,"dividend":0,"total":4.39},{"month":"2026-02","sparkasse":465,"sparkasseInterest":0.35,"tradeRepublic":2235.61,"trInterest":3.43,"dividend":0.21,"total":3.99},{"month":"2026-03","sparkasse":665,"sparkasseInterest":0.5,"tradeRepublic":2169.92,"trInterest":3.72,"dividend":1.06,"total":5.28},{"month":"2026-04","sparkasse":475,"sparkasseInterest":0.32,"tradeRepublic":2174.81,"trInterest":3.58,"dividend":1.17,"total":5.07},{"month":"2026-05","sparkasse":635,"sparkasseInterest":0.42,"tradeRepublic":2655.5,"trInterest":4.27,"dividend":5.61,"total":10.3},{"month":"2026-06","sparkasse":5,"sparkasseInterest":0.11,"tradeRepublic":2562.05,"trInterest":4.46,"dividend":2.28,"total":6.85},{"month":"2026-07","sparkasse":655,"sparkasseInterest":0.49,"tradeRepublic":2567.7,"trInterest":4.91,"dividend":1.19,"total":6.59},{"month":"2026-08","sparkasse":655,"sparkasseInterest":0.49,"tradeRepublic":2622.61,"trInterest":5.01,"dividend":0,"total":5.5},{"month":"2026-09","sparkasse":null,"sparkasseInterest":0,"tradeRepublic":null,"trInterest":null,"dividend":null,"total":null}],
 incomeHistory:[{"month":"2025-06","salary":426.53,"bonus":50,"tips":150,"parents":105,"costs":-35.93,"total":795.6},{"month":"2025-07","salary":237.31,"bonus":50,"tips":125,"parents":105,"costs":-35.93,"total":596.38},{"month":"2025-08","salary":599.89,"bonus":50,"tips":200,"parents":105,"costs":-35.93,"total":1018.96},{"month":"2025-09","salary":617.17,"bonus":50,"tips":200,"parents":105,"costs":-60.93,"total":1011.24},{"month":"2025-10","salary":667.81,"bonus":50,"tips":250,"parents":105,"costs":-137.08,"total":1035.73},{"month":"2025-11","salary":719.6,"bonus":50,"tips":225,"parents":105,"costs":-920.42,"total":279.18},{"month":"2025-12","salary":761.84,"bonus":50,"tips":250,"parents":105,"costs":-181.42,"total":1070.42},{"month":"2026-01","salary":735.94,"bonus":50,"tips":225,"parents":105,"costs":-187.42,"total":928.52},{"month":"2026-02","salary":506.8,"bonus":50,"tips":125,"parents":105,"costs":-191.7,"total":595.1},{"month":"2026-03","salary":595.92,"bonus":50,"tips":225,"parents":105,"costs":-247.2,"total":728.72},{"month":"2026-04","salary":920.26,"bonus":50,"tips":250,"parents":105,"costs":-303.7,"total":1021.56},{"month":"2026-05","salary":1014.08,"bonus":50,"tips":325,"parents":105,"costs":-240.7,"total":1278.38},{"month":"2026-06","salary":514.92,"bonus":50,"tips":100,"parents":105,"costs":-215.7,"total":554.22},{"month":"2026-07","salary":560.75,"bonus":50,"tips":200,"parents":105,"costs":-240.7,"total":700.05},{"month":"2026-08","salary":852.75,"bonus":50,"tips":300,"parents":105,"costs":-215.7,"total":1092.05},{"month":"2026-09","salary":840,"bonus":50,"tips":300,"parents":105,"costs":-265.7,"total":1079.3},{"month":"2026-10","salary":840,"bonus":50,"tips":300,"parents":105,"costs":-247.2,"total":1079.3},{"month":"2026-11","salary":840,"bonus":50,"tips":300,"parents":105,"costs":-240.7,"total":1079.3},{"month":"2026-12","salary":840,"bonus":50,"tips":300,"parents":105,"costs":-215.7,"total":1079.3}],
 amexHistory:[{"month":"2025-05","expenses":-942.84},{"month":"2025-06","expenses":-332.81},{"month":"2025-07","expenses":-485.92},{"month":"2025-08","expenses":-556.42},{"month":"2025-09","expenses":-379.02},{"month":"2025-10","expenses":-354.97},{"month":"2025-11","expenses":-368.61},{"month":"2025-12","expenses":-1426.3},{"month":"2026-01","expenses":-633.6},{"month":"2026-02","expenses":-509.36},{"month":"2026-03","expenses":-602.85},{"month":"2026-04","expenses":-363.47},{"month":"2026-05","expenses":-781.81},{"month":"2026-06","expenses":-275.2},{"month":"2026-07","expenses":-586.81}],
 fixedCosts:[{"id":"netflix","name":"Netflix","amount":9.99,"day":31,"frequency":"monthly","when":"Ende des Monats"},{"id":"telekom","name":"Telekom","amount":19.95,"day":31,"frequency":"monthly","when":"Ende des Monats"},{"id":"spotify","name":"Spotify","amount":12.99,"day":1,"frequency":"monthly","when":"Anfang des Monats"},{"id":"versicherung","name":"Versicherung","amount":148.77,"day":14,"frequency":"monthly","when":"Mitte des Monats"},{"id":"cheer-month","name":"Cheerleading","amount":24,"day":1,"frequency":"monthly","when":"Anfang des Monats"},{"id":"fsv","name":"FSV","amount":31.5,"day":1,"frequency":"semiannual","months":[4,10],"when":"April & Oktober"},{"id":"hanse","name":"HanseMerkur","amount":25,"day":14,"frequency":"annual","months":[9],"when":"Mitte September"},{"id":"cheer-year","name":"Cheerleading Jahresbeitrag","amount":59,"day":1,"frequency":"annual","months":[4],"when":"April"},{"id":"reit","name":"Reitverein","amount":50,"day":1,"frequency":"annual","months":[3],"when":"März"},{"id":"friseur","name":"Friseur","amount":25,"day":1,"frequency":"bimonthly","months":[6,8,10,12],"when":"alle 2 Monate"}], assets:[{"id":"sparkasse-giro","name":"Sparkasse Girokonto","type":"bank","balance":0,"rate":0},{"id":"spk-tg1","name":"Sparkasse Tagesgeld 1","type":"savings","balance":645,"rate":0.88},{"id":"spk-tg2","name":"Sparkasse Tagesgeld 2","type":"savings","balance":10,"rate":0.88},{"id":"tr-cash","name":"Trade Republic Tagesgeld","type":"savings","balance":2622.61,"rate":2.75},{"id":"tr-stock","name":"Trade Republic Aktien","type":"stock","balance":789.98,"monthlyDividend":1.7,"costBasis":722.73}], priorityGoals:[[1,"Absicherung","Polster",10000,10000,null,null,null,null,39.36,39.36,4067.59],[2,"Bildung","Master",182.1,370,null,null,null,null,0,0,null],[3,"Haus","Dachzustand prüfen und reparieren",1500,5000,null,null,null,null,0,0,null],[4,"Haus","Treppenhaus sanieren",900,3063,null,null,null,null,0,0,null],[5,"Haus","Sanierung Bad Erdgeschoss",5000,10000,null,null,null,null,0,0,null],[6,"Haus","Renovierung Bad Wohnung",3000,7000,null,null,null,null,0,0,null],[7,"Haus","Sanierung Bad Opa",5000,10000,null,null,null,null,0,0,null],[8,"Bank","Kredit Deutsche Bildung",13440,13790,null,null,null,null,8.3,0,null],[9,"Bank","Raten Vorwerk",581.97,529.02,null,null,null,null,0,0,null],[10,"Bank","Kredit ING",52336.78,52336.78,7080,7080,590,590,0,0,null],[11,"Bank","Kredit Bulldog",45727.88,45727.88,7017.12,7017.12,584.76,584.76,0,0,null],[12,"Bank","Kredit Haus",51436.68,51436.68,10277.64,10277.64,856.47,856.47,0,0,null],[13,"Scheune","Wohnung in Scheune sanieren",180000,250000,null,null,null,null,0,0,null],[14,"Altes Haus","Architekten/Bauplaner beauftragen",18000,103500,null,null,null,null,0,0,null],[15,"Altes Haus","Grundsanierung",200000,690000,16800,22200,1400,1850,0,0,null],[16,"Altes Haus","Automat",1150,9200,534,7620,44.5,635,0,0,null],[17,"Altes Haus","Laden einrichten",3300,10000,null,null,null,null,0,0,null],[18,"Altes Haus","Ferienwohnung einrichten",12000,25000,null,null,null,null,0,0,null],[19,"Altes Haus","Eventraum einrichten",10000,22000,null,null,null,null,0,0,null],[20,"Altes Haus","Büro einrichten",3200,11200,null,null,null,null,0,0,null],[null,"Haus","Bodenbeläge Zimmer",2500,6000,null,null,null,null,0,0,null],[null,"Haus","Modernisierung Haus Isolation",37000,80000,null,null,null,null,0,0,null],[null,"Haus","Modernisierung Haus Heizung",8000,23000,2400,3600,200,300,0,0,null],[null,"Scheune","Stall bauen",4200,12900,null,null,null,null,0,0,null],[null,"Scheune","Werkstatt renovieren",4000,4800,null,null,null,null,0,0,null],[null,"Gewölbekeller","renovieren",13500,22500,null,null,null,null,0,0,null],[null,"Eckhaus","zurückkaufen",400000,480000,null,null,null,null,0,0,null],[null,"Garten","Gartenhaus renovieren",3000,5000,null,null,null,null,0,0,null],[null,"Haustier","Hund/e",150,400,600,1800,50,150,0,0,null],[null,"Haustier","Pferde",11000,24000,9600,13200,800,1100,0,0,null],[null,"Auto","Audi A3",22000,30000,2640,3600,220,300,0,0,null],[null,"Eltern","Versorgt",650000,1100000,null,null,null,null,0,0,null],[null,"Gnadenhof","Land kaufen & bauen",5913254.39,18394160,1218590,2768939,101549.17,230744.92,0,0,null],[null,"Strandhaus","kaufen",300000,2500000,null,null,null,null,0,0,null],[null,"Herrenhaus","kaufen",300000,1500000,null,null,null,null,0,0,null],[null,"Herrenhaus","sanieren",90000,700000,null,null,null,null,0,0,null],[null,"Schloss","kaufen",300000,4000000,null,null,null,null,0,0,null],[null,"Schloss","sanieren",480000,4500000,30000,135000,2500,11250,0,0,null]], fuelEntries:[{"id":"fuel-initial","date":"2026-07-01","amount":278.75,"note":"Bisheriger Stand"}],
 amexPaid:{}, goals:[], settings:{}
};
const clone=o=>JSON.parse(JSON.stringify(o));
const $=id=>document.getElementById(id);
const fmt=n=>new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(Number(n)||0);
const pct=n=>`${(Number(n)||0).toFixed(2).replace(".",",")} %`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const monthLabel=m=>{if(!m)return"–";const [y,mo]=m.split("-");return new Date(+y,+mo-1,1).toLocaleDateString("de-DE",{month:"long",year:"numeric"})};
const currentMonth=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`};
const daysInMonth=ym=>{const [y,m]=ym.split("-").map(Number);return new Date(y,m,0).getDate()};
function load(){try{const x=JSON.parse(localStorage.getItem(STORAGE_KEY));return x&&typeof x==='object'?{...clone(DEFAULTS),...x}:clone(DEFAULTS)}catch{return clone(DEFAULTS)}}
let data=load();
// Migrate only the former standard rate, once per data set. Never replace
// balances, history, savings goals or custom rates on app update.
function migrateTrRateV138(d){
  if(localDateKeyV110()<TR_RATE_FROM_V138||d.settings?.trRateMigrationV138)return false;
  const tr=(d.assets||[]).find(a=>a.id==="tr-cash"||/trade republic.*(?:tagesgeld|cash)/i.test(a.name||""));
  if(!tr)return false;
  if([2.25,2.5].includes(Number(tr.rate)))tr.rate=TR_RATE_V138;
  // The old fixed default in the planner now follows the account rate.
  if(d.futureV133&&Number(d.futureV133.trRate)===2.5)delete d.futureV133.trRate;
  d.settings={...(d.settings||{}),trRateMigrationV138:true};
  return true;
}
migrateTrRateV138(data);
// Persist the narrowly scoped migration against the original stored object,
// not the normalized runtime data (which contains other calculated values).
try{
  const raw=JSON.parse(localStorage.getItem(STORAGE_KEY));
  if(raw&&migrateTrRateV138(raw))localStorage.setItem(STORAGE_KEY,JSON.stringify(raw));
}catch(e){console.warn("TR-Zinsmigration",e);}


function financingSafetyBackupV81(reason="before-change"){
  try{
    const payload={
      createdAt:new Date().toISOString(),
      reason,
      storageKey:STORAGE_KEY,
      goalFinancingV74:clone(data.goalFinancingV74||{}),
      priorityGoals:clone(data.priorityGoals||[]),
      settings:clone(data.settings||{})
    };
    localStorage.setItem("finanzenPwaFinancingSafetyV81",JSON.stringify(payload));
  }catch(e){}
}

function normalizeRuntimeDataV64(){
  const arrayKeys=["capitalHistory","incomeHistory","amexHistory","fixedCosts","assets","priorityGoals","fuelEntries","goals"];
  arrayKeys.forEach(k=>{
    if(!Array.isArray(data[k])) data[k]=clone(DEFAULTS[k]||[]);
  });
  if(!data.amexPaid || typeof data.amexPaid!=="object" || Array.isArray(data.amexPaid)) data.amexPaid={};
  if(!data.settings || typeof data.settings!=="object" || Array.isArray(data.settings)) data.settings={};
  if(data.progressTrackingV59!=null){
    if(typeof data.progressTrackingV59!=="object" || Array.isArray(data.progressTrackingV59)){
      data.progressTrackingV59={baseline:null,snapshots:{},goalForecasts:{}};
    }else{
      if(!data.progressTrackingV59.snapshots || typeof data.progressTrackingV59.snapshots!=="object" || Array.isArray(data.progressTrackingV59.snapshots)) data.progressTrackingV59.snapshots={};
      if(!data.progressTrackingV59.goalForecasts || typeof data.progressTrackingV59.goalForecasts!=="object" || Array.isArray(data.progressTrackingV59.goalForecasts)) data.progressTrackingV59.goalForecasts={};
      if(data.progressTrackingV59.baseline!=null && typeof data.progressTrackingV59.baseline!=="object") data.progressTrackingV59.baseline=null;
    }
  }
}
normalizeRuntimeDataV64();

function normalizeGoalRatesV65(){
  // V80: Legacy per-goal rate fields were removed long ago.
  // IMPORTANT: indices 12+ are now used by financing linkage.
  // Never coerce, initialize, overwrite or otherwise modify them here.
  if(!Array.isArray(data.priorityGoals)) return;
}
normalizeGoalRatesV65();

function normalizeGlobalGoalRateV66(){
  if(!data.settings || typeof data.settings!=="object" || Array.isArray(data.settings)) data.settings={};
  data.settings.globalGoalRateV66=Math.max(0,Number(data.settings.globalGoalRateV66)||0);
  data.settings.globalGoalRateEndV66=String(data.settings.globalGoalRateEndV66||"");
}
normalizeGlobalGoalRateV66();




const fixedCostsFromMay2026V54 = {"2026-05": -240.7, "2026-06": -215.7, "2026-07": -240.7, "2026-08": -215.7, "2026-09": -265.7, "2026-10": -247.2, "2026-11": -240.7, "2026-12": -215.7};
function applyFixedCostsFromMay2026V54(){
  const rows = Array.isArray(data.incomeHistory)
    ? data.incomeHistory
    : (Array.isArray(data.v7?.incomeHistory) ? data.v7.incomeHistory : []);

  rows.forEach(row=>{
    if(Object.prototype.hasOwnProperty.call(fixedCostsFromMay2026V54,row.month)){
      row.costs = fixedCostsFromMay2026V54[row.month];
      row.total =
        Number(row.salary||0) +
        Number(row.bonus||0) +
        Number(row.tips||0) +
        Number(row.parents||0) +
        Number(row.costs||0);
    }
  });

  data.settings = data.settings || {};
  data.settings.fixedCostsFromMay2026Version = 54;
  // V81: Startup normalization is memory-only. Never rewrite the user's saved data just by loading an update.
}
// V138: Do not run legacy hard-coded income corrections on user data.


function normalizeDataV51(){
 if(!Array.isArray(data.assets))data.assets=[];
 if(!data.assets.some(a=>a.id==="sparkasse-giro"||String(a.name||"").toLowerCase()==="sparkasse girokonto"))data.assets.unshift({id:"sparkasse-giro",name:"Sparkasse Girokonto",type:"bank",balance:0,rate:0});
 // V81: Do not persist anything automatically during startup.
}
normalizeDataV51();

function save(){
  recordCentCrossingsV138();
  captureSnapshotOnDataChangeV61();
  recordMilestoneCrossingsV109();
  localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
  renderAll();
}
function localDateKeyV110(date=new Date()){
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function formatReachedDateV110(key){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(key||""))return "–";
  const [y,m,d]=key.split("-").map(Number);
  return new Date(y,m-1,d).toLocaleDateString("de-DE");
}
function recordMilestoneCrossingsV109(){
  const state=ensureProgressStateV59();
  if(!state.milestoneReachedV109)state.milestoneReachedV109={};
  const wealth=Number(totalWealth())||0;
  for(const target of WEALTH_MILESTONES_V59){
    const key=`wealth-${target}`;
    if(wealth<target){delete state.milestoneReachedV109[key];continue;}
    if(state.milestoneReachedV109[key]?.date)continue;
    // Explicitly confirmed first 5,000 EUR crossing on 10 November 2026.
    // Preserve any already recorded exact date if present.
    const old=state.milestoneReachedV109[key];
    state.milestoneReachedV109[key]={date:target===5000?"2026-11-10":localDateKeyV110(),
      month:target===5000?"2026-11":monthKeyV59()};
  }
  // When a new target becomes active, give it its OWN first forecast.
  const next=WEALTH_MILESTONES_V59.find(t=>t>wealth);
  if(next){
    const key=`wealth-${next}`;
    const date=forecastDateForWealthTargetV59(next);
    if(date&&!state.goalForecasts[key]){
      state.goalForecasts[key]={first:date.toISOString(),firstMonth:monthKeyV59()};
    }
  }
}
// One-time data migration: a saved reached 5,000 EUR milestone predates
// daily tracking. Only store the confirmed date, never change balances.
function migrateReachedMilestoneV110(){
  const state=ensureProgressStateV59();
  if(!state.milestoneReachedV109)state.milestoneReachedV109={};
  const key="wealth-5000";
  if(currentWealthV59()>=5000&&!state.milestoneReachedV109[key]?.date){
    state.milestoneReachedV109[key]={date:"2026-11-10",month:"2026-11"};
    const next=WEALTH_MILESTONES_V59.find(t=>t>currentWealthV59());
    if(next&&!state.goalForecasts[`wealth-${next}`]){
      const d=forecastDateForWealthTargetV59(next);
      if(d)state.goalForecasts[`wealth-${next}`]={first:d.toISOString(),firstMonth:monthKeyV59()};
    }
    localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
  }
}
function annualOccurrences(f){return f==='monthly'?12:f==='bimonthly'?6:f==='quarterly'?4:f==='semiannual'?2:1}
function fixedAnnual(){return data.fixedCosts.reduce((s,x)=>s+Math.abs(x.amount)*annualOccurrences(x.frequency),0)}
function fixedMonthly(){return fixedAnnual()/12}
function fixedDaily(){return fixedAnnual()/365}
function fixedForMonth(ym){const m=Number(ym.slice(5));return data.fixedCosts.filter(x=>x.frequency==='monthly'||(x.months||[]).includes(m))}
function interestForAsset(a,ym=currentMonth()){return ['savings','bank','cash'].includes(a.type)?a.balance*(a.rate||0)/100/365*daysInMonth(ym):0}
function dividendMonthly(){return data.assets.filter(a=>a.type==='stock').reduce((s,a)=>s+Number(a.monthlyDividend||0),0)}
function totalWealth(){return data.assets.reduce((s,a)=>s+Number(a.balance||0),0)}
function stockValue(){return data.assets.filter(a=>a.type==='stock').reduce((s,a)=>s+Number(a.balance||0),0)}
function stockProfit(){return data.assets.filter(a=>a.type==='stock').reduce((s,a)=>s+Number(a.balance||0)-Number(a.costBasis ?? a.balance ?? 0),0)}
function monthlyInterest(ym=currentMonth()){return data.assets.reduce((s,a)=>s+interestForAsset(a,ym),0)}
function passive(){const i=monthlyInterest(),d=dividendMonthly(),m=i+d,days=daysInMonth(currentMonth());return{interest:i,dividend:d,monthly:m,daily:m/days,annual:m*12,coverage:fixedMonthly()?m/fixedMonthly()*100:0}}
function currentIncome(){return data.incomeHistory.find(x=>x.month===currentMonth())||data.incomeHistory.at(-1)}
function currentAmex(){return data.amexHistory.find(x=>x.month===currentMonth())||data.amexHistory.at(-1)}
function monthsSinceStart(){const d=new Date();return Math.max(1,(d.getFullYear()-2025)*12+(d.getMonth()+1-6))}
function syncCurrentCapital(){let r=data.capitalHistory.find(x=>x.month===currentMonth());if(!r){r={month:currentMonth(),dividend:0};data.capitalHistory.push(r)};const spk=data.assets.filter(a=>a.type==='savings'&&a.name.toLowerCase().includes('sparkasse'));const tr=data.assets.find(a=>a.id==='tr-cash');r.sparkasse=spk.reduce((s,a)=>s+a.balance,0);r.sparkasseInterest=spk.reduce((s,a)=>s+interestForAsset(a),0);r.tradeRepublic=tr?.balance||0;r.trInterest=tr?trHistoryInterestV138(tr,r.month):0;r.total=r.sparkasseInterest+r.trInterest+Number(r.dividend||0)}
// The live passive forecast uses today's rate for the full run rate. The
// automatically calculated December history uses both calendar rates instead.
function trHistoryInterestV138(a,ym){
  if(ym==="2026-12"&&Number(a.rate)===TR_RATE_V138){
    return Number(a.balance||0)*(22*2.5+9*TR_RATE_V138)/100/365;
  }
  return interestForAsset(a,ym);
}
function capitalMetrics(){const wealth=totalWealth(),diff=wealth-START_CAPITAL;const hist=data.capitalHistory.filter(x=>x.month!==currentMonth());return{wealth,diff,growth:diff/START_CAPITAL*100,avg:diff/monthsSinceStart(),interestProfit:hist.reduce((s,r)=>s+Number(r.sparkasseInterest||0)+Number(r.trInterest||0),0)+data.assets.reduce((s,a)=>s+(a.id==="tr-cash"?trHistoryInterestV138(a,currentMonth()):interestForAsset(a)),0),dividendProfit:hist.reduce((s,r)=>s+Number(r.dividend||0),0)+Number(data.capitalHistory.find(x=>x.month===currentMonth())?.dividend||0)}}
function cumulativeAmex(){let sum=0;return new Map([...data.amexHistory].sort((a,b)=>a.month.localeCompare(b.month)).map((r,i)=>[r.month,(sum+=Math.abs(r.expenses))/(i+1)]))}
function avgSurplus(){const inc=new Map(data.incomeHistory.map(r=>[r.month,Number(r.total||0)]));const rows=data.amexHistory.filter(r=>inc.has(r.month));return rows.length?rows.reduce((s,r)=>s+inc.get(r.month)-Math.abs(r.expenses),0)/rows.length:0}
function set(id,v){const e=$(id);if(e)e.textContent=v}
function renderTabs(){document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.page)?.classList.add('active')})}
function renderDashboard(){const p=passive(),c=capitalMetrics(),inc=currentIncome(),am=currentAmex();set('headerMonth',new Date().toLocaleDateString('de-DE',{month:'long',year:'numeric'}));set('totalWealth',fmt(c.wealth));set('wealthChange',`${c.diff>=0?'+':''}${fmt(c.diff)} seit Juni 2025`);set('monthExpenses',fmt(fixedDaily()));set('monthIncome',fmt(inc?.total||0));set('monthBalance',`Monatsüberschuss: ${fmt((inc?.total||0)-Math.abs(am?.expenses||0))}`);set('passiveMonth',`${fmt(p.monthly)}/Monat`);set('passiveYear',`${fmt(p.daily)}/Tag · ${fmt(p.annual)}/Jahr`);set('breakEvenPassive',pct(p.coverage));set('breakEvenWithSalary',`Mit Einnahmen: ${pct(((inc?.total||0)+p.monthly)/fixedMonthly()*100)} der Fixkosten`);const bar=$('passiveProgress');if(bar)bar.style.width=`${Math.min(100,p.coverage)}%`;set('interestProfit',fmt(c.interestProfit));set('dailyInterest',`aktuell ${fmt(p.interest/daysInMonth(currentMonth()))}/Tag`);set('dividendProfit',fmt(c.dividendProfit));set('monthlyDividend',`durchschnittlich ${fmt(p.dividend)}/Monat`);set('stockProfit',fmt(stockProfit()));set('dashboardStockValue',`aktueller Aktienwert: ${fmt(stockValue())}`);set('capitalGrowth',pct(c.growth));set('capitalDelta',`${c.diff>=0?'+':''}${fmt(c.diff)} seit Juni 2025 · Ø ${fmt(c.avg)} pro Monat · aktuelles Vermögen ${fmt(c.wealth)}`);renderAssetSummary();renderNextFixed();renderDashboardHistory();renderAmexDashboard()}
function renderAssetSummary(){const e=$('assetSummary');if(e)e.innerHTML=data.assets.map(a=>`<div class="list-item"><span>${esc(a.name)}</span><strong>${fmt(a.balance)}</strong></div>`).join('')}
function nextDue(x){const d=new Date(),y=d.getFullYear(),m=d.getMonth()+1;let months=x.frequency==='monthly'?[m,m+1]:x.months||[];for(let add=0;add<14;add++){let mm=m+add,yy=y+Math.floor((mm-1)/12);mm=((mm-1)%12)+1;if(x.frequency==='monthly'||months.includes(mm)){let day=Math.min(x.day,new Date(yy,mm,0).getDate());let dt=new Date(yy,mm-1,day);if(dt>=new Date(y,m-1,d.getDate()))return dt}}return new Date(y+1,0,1)}
function renderNextFixed(){const e=$('nextFixedCosts');if(!e)return;e.innerHTML=[...data.fixedCosts].sort((a,b)=>nextDue(a)-nextDue(b)).slice(0,5).map(x=>`<div class="list-item next-fixed-item"><div class="next-fixed-main"><strong>${esc(x.name)}</strong><span>${nextDue(x).toLocaleDateString('de-DE')}</span></div><strong>${fmt(-x.amount)}</strong></div>`).join('')}
function renderAmexDashboard(){const sel=$('amexMonthSelect');if(!sel)return;sel.innerHTML=[...data.amexHistory].reverse().map(r=>`<option value="${r.month}">${monthLabel(r.month)}</option>`).join('');sel.value=currentAmex()?.month||'';const update=()=>{const r=data.amexHistory.find(x=>x.month===sel.value);set('amexMonthTotal',fmt(Math.abs(r?.expenses||0)));set('amexStatus',data.amexPaid[sel.value]?'Abgebucht':'Noch nicht als abgebucht markiert')};sel.onchange=update;$('toggleAmexPaid').onclick=()=>{data.amexPaid[sel.value]=!data.amexPaid[sel.value];save()};update()}
function renderDashboardHistory(){const e=$('financeHistoryBody');if(e)e.innerHTML=[...data.capitalHistory].sort((a,b)=>a.month.localeCompare(b.month)).map(r=>`<tr><td>${monthLabel(r.month)}</td><td>${r.sparkasse==null?'–':fmt(r.sparkasse)}</td><td>${fmt(r.sparkasseInterest)}</td><td>${r.tradeRepublic==null?'–':fmt(r.tradeRepublic)}</td><td>${r.trInterest==null?'–':fmt(r.trInterest)}</td><td>${r.dividend==null?'–':fmt(r.dividend)}</td><td>${r.total==null?'–':fmt(r.total)}</td></tr>`).join('');set('historyTotalProfit',fmt(data.capitalHistory.reduce((s,r)=>s+Number(r.total||0),0)))}
function trInterestRateV101(){
  const assets=Array.isArray(data.assets)?data.assets:[];
  const asset=assets.find(x=>x?.id==="tr-cash")
    ||assets.find(x=>String(x?.name||"").toLowerCase().includes("trade republic")
      && String(x?.name||"").toLowerCase().includes("tagesgeld"));
  return Math.max(0,Number(asset?.rate)||0);
}
function interestStepCapitalV99(){
  const rate=trInterestRateV101()/100;
  return rate>0 ? (0.01*365)/rate : 0;
}
function fmtInterestStepCapitalV99(){
  const n=interestStepCapitalV99();
  return n>0?n.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €":"–";
}
function interestGoalsV98(){
  const rate=trInterestRateV101()/100;
  if(rate<=0)return [];
  const goals=[];
  for(let cent=17;cent<=30;cent++){
    const daily=cent/100;
    const target=Math.ceil((daily*365/rate)*100-1e-8)/100;
    goals.push([cent,target]);
  }
  return goals;
}
function trCashV51(){const a=data.assets.find(x=>x.id==='tr-cash'||(String(x.name||'').toLowerCase().includes('trade republic')&&String(x.name||'').toLowerCase().includes('tagesgeld')));return Number(a?.balance||0)}
// V105: Recorded monthly interest is the historical evidence for daily cent milestones.
// A month-level record cannot establish an exact day, so never fabricate one.
function historicalCentMonthV138(cent){
  const records=[...(data.capitalHistory||[])].filter(r=>/^\d{4}-\d{2}$/.test(String(r.month||""))&&r.month<currentMonth())
    .sort((a,b)=>a.month.localeCompare(b.month));
  return records.find(r=>Number(r.trInterest)/daysInMonth(r.month)+1e-9>=cent/100)?.month||null;
}
function recordCentCrossingsV138(){
  const state=ensureProgressStateV59();
  const map=state.centReachedV138||(state.centReachedV138={});
  const cash=trCashV51(), rate=trInterestRateV101()/100;
  // V139: User confirmed 24–26 ct were first reached in December before
  // 23 December. Correct the synthetic V138 date once, not future crossings.
  if(!state.centDatesCorrectedV139 && currentMonth()>="2026-12"){
    for(const cent of [24,25,26]){
      const key=String(cent),old=map[key];
      const reached=rate>0&&cash*rate/365+1e-9>=cent/100;
      if(reached && (!old || (old.active && old.date==="2026-12-23"))){
        const historical=historicalCentMonthV138(cent);
        map[key]={...old,active:true,month:historical&&historical<"2026-12"?historical:"2026-12"};
        delete map[key].date;
      }
    }
    state.centDatesCorrectedV139=true;
  }
  for(let cent=17;cent<=30;cent++){
    const key=String(cent),old=map[key];
    const reached=rate>0&&cash*rate/365+1e-9>=cent/100;
    if(!reached){if(old?.active||!old)map[key]={active:false};continue;}
    if(old?.active)continue;
    const historical=old?null:historicalCentMonthV138(cent);
    map[key]=historical?{active:true,month:historical}:{active:true,date:localDateKeyV110()};
  }
}
function reachedInterestCentV105(cent){
  const rate=trInterestRateV101()/100;
  if(rate<=0||trCashV51()*rate/365+1e-9<cent/100)return null;
  const entry=data.progressTrackingV59?.centReachedV138?.[String(cent)];
  if(entry?.active)return entry;
  const historical=historicalCentMonthV138(cent);
  return historical?{month:historical}:{date:localDateKeyV110()};
}
function interestGoalForecastTextV105(cent,target,cash,reached){
  const state=ensureProgressStateV59();
  const raw=state.goalForecasts?.[`cent-${cent}`]?.first;
  const first=raw?new Date(raw):null;
  const firstText=first&&!Number.isNaN(first.getTime())?`Erste gespeicherte Prognose: ${fmtDateV59(first)}`:"Keine frühere Prognose gespeichert";
  if(reached)return firstText;
  const forecast=forecastDateForCapitalTargetV59(target,cash);
  return `${forecast?`Aktuell: ${fmtDateV59(forecast)}`:"Aktuell: keine Prognose"} · ${firstText}`;
}
function renderInterestGoalsV51(){
  const stepLabel=$("interestStepCapitalV99");
  set("interestGoalRateV138",pct(trInterestRateV101())+" p. a. · nur TR-Tagesgeld");
  if(stepLabel)stepLabel.textContent=`je 0,01 € täglich rund ${fmtInterestStepCapitalV99()} mehr Kapital`;
  const cash=trCashV51();
  const goals=interestGoalsV98();
  const a=$("interestGoalsBody");
  if(a)a.innerHTML=goals.map(([cent,t])=>{
    const reached=reachedInterestCentV105(cent);
    // V140: All cent goals display month/year, even if an exact day is
    // stored. Keep the existing achievement records and forecasts intact.
    const reachedMonth=reached?.month||reached?.date?.slice(0,7);
    const reachedText=reached?(reachedMonth?monthLabel(reachedMonth):"Erreicht"):"Noch nicht erreicht";
    const pctDone=t>0?Math.min(100,cash/t*100):0;
    return `<tr><td>${cent} Cent/Tag</td><td><div class="progress"><div class="progress-bar" style="width:${pctDone.toFixed(2)}%"></div></div><small>${pct(pctDone)}</small></td><td>${esc(interestGoalForecastTextV105(cent,t,cash,reached))}</td><td>${esc(reachedText)}</td><td>${fmt(t)}</td><td>${fmt(Math.max(0,t-cash))}</td></tr>`;
  }).join("");
  const b=$("interestTargetsBody");
  if(b)b.innerHTML=goals.map(([cent,t])=>`<tr><td>${cent} Cent/Tag</td><td>${fmt(Math.max(0,t-cash))}</td><td>${reachedInterestCentV105(cent)?"erreicht":"offen"}</td></tr>`).join("");
}

// V104: Each income month is already net of the fixed costs recorded in that row.
// Fixed costs are disclosed separately but must never be deducted a second time.
function fixedCostsForMonthV104(ym){
  const month=Number(ym.slice(5));
  return (data.fixedCosts||[]).reduce((sum,c)=>{
    const freq=String(c.frequency||"monthly");
    const months=Array.isArray(c.months)?c.months.map(Number):[];
    const occurs=freq==="monthly" || (months.length?months.includes(month):
      freq==="bimonthly"?month%2===0:
      freq==="quarterly"?month%3===0:
      freq==="semiannual"?month===1||month===7:
      freq==="annual"?month===1:false);
    return sum+(occurs?Math.abs(Number(c.amount)||0):0);
  },0);
}
function annualFinanceForecastV104(year=new Date().getFullYear()){
  const ym=currentMonth(),prefix=String(year)+"-";
  const incomes=new Map((data.incomeHistory||[]).filter(r=>r.month?.startsWith(prefix)).map(r=>[r.month,r]));
  const amex=new Map((data.amexHistory||[]).filter(r=>r.month?.startsWith(prefix)).map(r=>[r.month,Math.abs(Number(r.expenses)||0)]));
  const historicalAmex=[...amex].filter(([m])=>m<ym).map(([,v])=>v);
  const avgAmex=historicalAmex.length?historicalAmex.reduce((a,b)=>a+b,0)/historicalAmex.length:0;
  const history=new Map((data.capitalHistory||[]).filter(r=>r.month?.startsWith(prefix)).map(r=>[r.month,r]));
  const incomeRows=[],passiveRows=[];
  let projectedCash=Math.max(0,Number(trSavingsAssetV58()?.balance)||0);
  const assets=(data.assets||[]);
  const otherInterestAssets=assets.filter(a=>a.type!=="stock"&&a.id!=="tr-cash");
  const dividend=dividendMonthly();
  for(let m=1;m<=12;m++){
    const month=`${year}-${String(m).padStart(2,"0")}`;
    const inc=incomes.get(month);
    const income=inc?Number(inc.salary||0)+Number(inc.bonus||0)+Number(inc.tips||0)+Number(inc.parents||0)+Number(inc.costs||0):0;
    const amexExpense=amex.has(month)?amex.get(month):avgAmex;
    const fixedExpense=fixedCostsForMonthV104(month);
    incomeRows.push({month,income,amex:amexExpense,fixed:fixedExpense,
      expenseEstimated:!amex.has(month),incomeMissing:!inc});
    const h=history.get(month);
    if(month<ym && h){
      passiveRows.push({month,value:Number(h.sparkasseInterest||0)+Number(h.trInterest||0)+Number(h.dividend||0),source:"history"});
    }else if(month<ym){
      passiveRows.push({month,value:null,source:"missing"});
    }else{
      const tr=trSavingsAssetV58();
      const trInterest=tr?trHistoryInterestV138({...tr,balance:projectedCash},month):0;
      const otherInterest=otherInterestAssets.reduce((v,a)=>v+interestForAsset(a,month),0);
      const passive=trInterest+otherInterest+dividend;
      passiveRows.push({month,value:passive,source:"forecast"});
      // Existing savings projection convention: future net surplus flows into TR.
      // This is only used for subsequent months' interest, not booked as income twice.
      if(month>ym)projectedCash=Math.max(0,projectedCash+income-amexExpense+passive);
    }
  }
  const sum=(rows,key)=>rows.reduce((v,r)=>v+(Number(r[key])||0),0);
  const remaining=incomeRows.filter(r=>r.month>ym);
  const passiveKnown=passiveRows.filter(r=>r.value!==null);
  const passiveFuture=passiveRows.filter(r=>r.month>ym);
  const passiveMissing=passiveRows.filter(r=>r.value===null).length;
  const incomeTotal=sum(incomeRows,"income"),amexTotal=sum(incomeRows,"amex"),fixedTotal=sum(incomeRows,"fixed");
  return {year,incomeRows,passiveRows,incomeTotal,amexTotal,fixedTotal,expenseTotal:amexTotal+fixedTotal,
    passiveAnnual:sum(passiveKnown,"value"),passiveMissing,
    avgAmex,estimatedAmexMonths:incomeRows.filter(r=>r.expenseEstimated).length,
    missingIncomeMonths:incomeRows.filter(r=>r.incomeMissing).length,
    remaining,yearEndWealth:totalWealth()+sum(remaining,"income")-sum(remaining,"amex")+sum(passiveFuture,"value"),
    salaryTotal:(data.incomeHistory||[]).filter(r=>r.month?.startsWith(prefix)).reduce((v,r)=>v+Number(r.salary||0),0)};
}
// Keep old callers (salary history) aligned with the new shared yearly calculation.
function annualFinanceForecastV103(year=new Date().getFullYear()){return annualFinanceForecastV104(year)}
function renderOverview(){const p=passive(),c=capitalMetrics();set('v6TotalWealth',fmt(c.wealth));set('v6AvgSaving',fmt(avgSurplus()));const avgInc=data.incomeHistory.reduce((s,r)=>s+r.total,0)/(data.incomeHistory.length||1);set('v6SavingRate',pct(avgInc?avgSurplus()/avgInc*100:0));set('v6PassiveMonthly',fmt(p.monthly));set('v6FixedMonthly',fmt(fixedMonthly()));set('v6Coverage',pct(p.coverage));const ml=$('milestoneList');if(ml)ml.innerHTML=[5000,10000,25000,50000,100000].map(t=>{const progress=c.wealth/t*100,months=c.avg>0?Math.max(0,(t-c.wealth)/c.avg):Infinity,dt=new Date();if(Number.isFinite(months))dt.setMonth(dt.getMonth()+Math.ceil(months));return`<div class="milestone-row-v51"><strong>${fmt(t)}</strong><div class="progress"><div style="width:${Math.min(100,progress)}%"></div></div><span>${pct(progress)} · ${Number.isFinite(months)?dt.toLocaleDateString('de-DE'):'–'}</span></div>`}).join('');const yr=$('yearForecast');if(yr){const f=annualFinanceForecastV104();yr.innerHTML=`<div class="stat"><span>Einnahmen ${f.year} (nach Fixkosten)</span><strong>${fmt(f.incomeTotal)}</strong><small>Alle 12 Monate aus Einkommenshistorie: Ist + manuelle Planung${f.missingIncomeMonths?` · ${f.missingIncomeMonths} Monate ohne Eintrag`:""}</small></div><div class="stat"><span>Amex-Ausgaben ${f.year}</span><strong>${fmt(f.amexTotal)}</strong><small>Erfasste Monatswerte${f.estimatedAmexMonths?` · ${f.estimatedAmexMonths} fehlende Monate mit Ø ${fmt(f.avgAmex)} geschätzt`:""}</small></div><div class="stat"><span>Fixkosten ${f.year}</span><strong>${fmt(f.fixedTotal)}</strong><small>Aus Fixkosten-Stammdaten; bereits im Einkommen berücksichtigt, nicht nochmals abgezogen</small></div><div class="stat"><span>Ausgaben gesamt ${f.year}</span><strong>${fmt(f.expenseTotal)}</strong><small>Amex + Fixkosten (nur zur Übersicht; keine doppelte Abbuchung)</small></div><div class="stat"><span>Passiv ${f.year} (Ist + Prognose)</span><strong>${fmt(f.passiveAnnual)}</strong><small>Vergangene Monate: Vermögenshistorie · zukünftige: monatliche Zinsen und Dividenden${f.passiveMissing?` · ${f.passiveMissing} historische Monate ohne Ertragsdaten`:""}</small></div><div class="stat"><span>Vermögen Jahresende</span><strong>${fmt(f.yearEndWealth)}</strong><small>Aktuelles Vermögen + Netto-Einkommen der Folgemonate − deren Amex + prognostizierte passive Erträge; Fixkosten bereits im Einkommen abgezogen. Laufender Monat nicht doppelt gezählt.</small></div>`}}

let editingIncome=null;
function renderIncome(){
  // V108: Display the two 2026 figures from the same entered monthly records.
  // Never modify the records while rendering.
  const records2026=(data.incomeHistory||[]).filter(r=>String(r.month||"").startsWith("2026-"));
  const salary2026=records2026.reduce((sum,r)=>sum+(Number(r.salary)||0),0);
  const income2026=records2026.reduce((sum,r)=>
    sum+(Number(r.salary)||0)+(Number(r.bonus)||0)+(Number(r.tips)||0)
       +(Number(r.parents)||0)+(Number(r.costs)||0),0);
  set('salary2026',fmt(salary2026));
  set('income2026Net',fmt(income2026));
  set('taxAllowanceLeft',fmt(Math.max(0,12348-salary2026)));
  const b=$('incomeHistoryBody');
  if(!b)return;
  b.innerHTML=data.incomeHistory.map(r=>{
    const total=Number(r.salary||0)+Number(r.bonus||0)+Number(r.tips||0)+Number(r.parents||0)+Number(r.costs||0);
    if(editingIncome!==r.month){
      return `<tr>
        <td>${monthLabel(r.month)}</td>
        <td>${fmt(r.salary)}</td>
        <td>${fmt(r.bonus)}</td>
        <td>${fmt(r.tips)}</td>
        <td>${fmt(r.parents)}</td>
        <td>${fmt(r.costs)}</td>
        <td>${fmt(total)}</td>
        <td><button data-edit-income="${r.month}">Bearbeiten</button></td>
      </tr>`;
    }
    return `<tr>
      <td>${monthLabel(r.month)}</td>
      ${['salary','bonus','tips','parents','costs'].map(k=>`<td><input class="inline-input" type="number" step="0.01" data-income-field="${k}" value="${Number(r[k]||0)}"></td>`).join('')}
      <td>${fmt(total)}</td>
      <td>
        <button data-save-income="${r.month}">Speichern</button>
        <button data-cancel-income>Abbrechen</button>
      </td>
    </tr>`;
  }).join('');
}
let editingAmex=null;function renderAmex(){const av=cumulativeAmex(),cur=currentAmex();set('avgExpenses',fmt(Math.abs(cur?.expenses||0)));set('avgExpensesDaily',fmt(av.get(cur?.month)||0));set('avgIncomeDaily',monthLabel(cur?.month));set('avgMonthlySaving',fmt(avgSurplus()));const b=$('expenseHistoryBody');if(b)b.innerHTML=data.amexHistory.map(r=>editingAmex===r.month?`<tr><td>${monthLabel(r.month)}</td><td><input class="inline-input" id="amexEditValue" type="number" step="0.01" value="${r.expenses}"></td><td>${fmt(av.get(r.month))}</td><td><button data-save-amex="${r.month}">Speichern</button><button data-cancel-amex>Abbrechen</button></td></tr>`:`<tr><td>${monthLabel(r.month)}</td><td>${fmt(Math.abs(r.expenses))}</td><td>${fmt(av.get(r.month))}</td><td><button data-edit-amex="${r.month}">Bearbeiten</button></td></tr>`).join('');renderFuel()}
let editingFuel=null;
function renderFuel(){
  const rows=[...data.fuelEntries].sort((a,b)=>a.date.localeCompare(b.date));
  const total=rows.reduce((s,x)=>s+Number(x.amount||0),0);
  set('fuelCurrentTotal',fmt(total));
  set('fuelAvgEntry',rows.length?fmt(total/rows.length):'–');
  const months=new Set(rows.map(x=>x.date.slice(0,7)));
  set('fuelAvgMonth',months.size?fmt(total/months.size):'–');
  const gaps=[];
  for(let i=1;i<rows.length;i++)gaps.push((new Date(rows[i].date)-new Date(rows[i-1].date))/86400000);
  set('fuelAvgGap',gaps.length?`${(gaps.reduce((a,b)=>a+b,0)/gaps.length).toFixed(1).replace('.',',')} Tage`:'–');

  const b=$('fuelEntriesBody');
  if(!b)return;
  b.innerHTML=rows.map(x=>{
    if(editingFuel!==x.id){
      return `<tr>
        <td>${new Date(x.date+'T12:00').toLocaleDateString('de-DE')}</td>
        <td>${fmt(x.amount)}</td>
        <td>${esc(x.note||'')}</td>
        <td>
          <button data-edit-fuel="${x.id}">Bearbeiten</button>
          <button data-delete-fuel="${x.id}">Löschen</button>
        </td>
      </tr>`;
    }
    return `<tr>
      <td><input class="inline-input" type="date" data-fuel-field="date" value="${x.date||''}"></td>
      <td><input class="inline-input" type="number" step="0.01" data-fuel-field="amount" value="${Number(x.amount||0)}"></td>
      <td><input class="inline-input" type="text" data-fuel-field="note" value="${esc(x.note||'')}"></td>
      <td>
        <button data-save-fuel="${x.id}">Speichern</button>
        <button data-cancel-fuel>Abbrechen</button>
      </td>
    </tr>`;
  }).join('');
}
function renderFixed(){const p=passive();set('fixedMonthlyTotal',fmt(fixedMonthly()));set('fixedYearlyTotal',fmt(fixedAnnual()));set('nextFixedCount',fmt(fixedDaily()));set('fixedCostsPassiveCoverage',pct(p.coverage));set('fixedCostsDailyTotal',fmt(fixedDaily()));const b=$('fixedCostListV6');if(b)b.innerHTML=data.fixedCosts.map(x=>`<div class="list-item fixed-cost-item"><div><h3>${esc(x.name)}</h3><p>Tag ${x.day} · ${esc(x.when)}</p></div><div class="fixed-cost-values"><strong>${fmt(-x.amount)}</strong><small>${fmt(x.amount*annualOccurrences(x.frequency)/365)} pro Tag</small><button data-edit-fixed="${x.id}">Bearbeiten</button></div></div>`).join('')}
function renderAssets(){const c=capitalMetrics(),p=passive();set('assetTotal',fmt(c.wealth));const b=$('assetList');if(b)b.innerHTML=data.assets.map(a=>{const month=a.type==='stock'?Number(a.monthlyDividend||0):interestForAsset(a);const annual=month*12;return`<div class="list-item"><div><h3>${esc(a.name)}</h3><p>${a.type==='stock'?`Aktien · durchschnittliche Dividende: ${fmt(month)}/Monat · Rendite ${pct(a.balance?month*12/a.balance*100:0)}`:`Tagesgeldkonto · Zinssatz: ${pct(a.rate)}`}</p><small>Dynamisch übernommen: ${fmt(month)}/Monat · ${fmt(annual)}/Jahr</small></div><div><strong>${fmt(a.balance)}</strong><button data-edit-asset="${a.id}">Aktualisieren</button></div></div>`}).join('');const cards=[['Aktueller Vermögenswert',c.wealth],['Kapital t=0',START_CAPITAL],['Kapitaldifferenz',c.diff],['Steigerung Durchschnitt pro Monat',c.avg],['Kapitalsteigerung',pct(c.growth)],['Aktueller Aktienwert',stockValue()],['Gewinn Aktien',stockProfit()],['Gewinn Zinsen',c.interestProfit],['Gewinn Dividende',c.dividendProfit],['Zinsen aktueller Monat',p.interest],['Durchschnittliche Dividende pro Monat',p.dividend],['Passiv pro Tag',p.daily],['Passiv pro Monat',p.monthly],['Fixkosten gedeckt',pct(p.coverage)]];const cm=$('capitalMetricCards');if(cm)cm.innerHTML=cards.map(([k,v])=>`<div class="stat"><span>${k}</span><strong>${typeof v==='string'?v:fmt(v)}</strong></div>`).join('');renderCapitalTable()}
let editingCapital=null;function renderCapitalTable(){syncCurrentCapital();const b=$('capitalMasterBody');if(!b)return;b.innerHTML=[...data.capitalHistory].sort((a,b)=>a.month.localeCompare(b.month)).map(r=>{const current=r.month===currentMonth();if(editingCapital!==r.month)return`<tr><td>${monthLabel(r.month)}</td><td>${r.sparkasse==null?'–':fmt(r.sparkasse)}</td><td>${fmt(r.sparkasseInterest)}</td><td>${r.tradeRepublic==null?'–':fmt(r.tradeRepublic)}</td><td>${r.trInterest==null?'–':fmt(r.trInterest)}</td><td>${r.dividend==null?'–':fmt(r.dividend)}</td><td>${r.total==null?'–':fmt(r.total)}</td><td><button data-edit-capital="${r.month}">Bearbeiten</button></td></tr>`;const fields=current?['dividend']:['sparkasse','sparkasseInterest','tradeRepublic','trInterest','dividend'];return`<tr><td>${monthLabel(r.month)}</td>${['sparkasse','sparkasseInterest','tradeRepublic','trInterest','dividend'].map(k=>`<td>${fields.includes(k)?`<input class="inline-input" data-cap-field="${k}" value="${r[k]??''}" type="number" step="0.01">`:fmt(r[k])}</td>`).join('')}<td>${fmt(r.total)}</td><td><button data-save-capital="${r.month}">Speichern</button><button data-cancel-capital>Abbrechen</button></td></tr>`}).join('')}
function passiveProjectionV112(months, monthlyDeposit=0){
  const assets=(data.assets||[]).filter(a=>["savings","bank","cash"].includes(a.type))
    .map(a=>({balance:Math.max(0,Number(a.balance)||0),rate:Math.max(0,Number(a.rate)||0)/1200,
      tr:a===trSavingsAssetV58()}));
  const dividend=dividendMonthly();
  const tr=assets.find(a=>a.tr);
  for(let m=0;m<months;m++){
    if(tr)tr.balance+=Math.max(0,monthlyDeposit);
    for(const a of assets)a.balance*=1+a.rate;
  }
  const monthlyInterest=assets.reduce((sum,a)=>sum+a.balance*a.rate,0);
  return {monthly:monthlyInterest+dividend,interest:monthlyInterest,dividend};
}
function passiveGoalMonthsV112(targetMonthly,deposit){
  // One pass over months instead of recalculating all preceding months per goal.
  const trAsset=trSavingsAssetV58();
  const assets=(data.assets||[]).filter(a=>["savings","bank","cash"].includes(a.type))
    .map(a=>({balance:Math.max(0,Number(a.balance)||0),rate:Math.max(0,Number(a.rate)||0)/1200,
      tr:a===trAsset}));
  const dividend=dividendMonthly();
  const monthly=()=>assets.reduce((sum,a)=>sum+a.balance*a.rate,dividend);
  if(monthly()>=targetMonthly)return 0;
  const tr=assets.find(a=>a.tr);
  for(let m=1;m<=2400;m++){
    if(tr)tr.balance+=Math.max(0,deposit);
    for(const a of assets)a.balance*=1+a.rate;
    if(monthly()>=targetMonthly)return m;
  }
  return Infinity;
}
function passiveGoalDateV112(months){
  if(months===0)return 'bereits erreicht';
  if(!Number.isFinite(months))return 'mit diesen Annahmen nicht erreichbar';
  const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+months);
  return d.toLocaleDateString('de-DE');
}
function renderPassive(){
  const p=passive();
  set('passiveInterestMonth',fmt(p.interest));set('passiveDividendMonth',fmt(p.dividend));
  set('passiveTotalDay',fmt(p.daily));set('passiveTabMonth',fmt(p.monthly));
  set('passiveTabYear',fmt(p.annual));set('passiveCoverage',pct(p.coverage));
  set('passiveForecastStartWealth',fmt(totalWealth()));
  set('passiveForecastRate',pct(totalWealth()?p.annual/totalWealth()*100:0));
  set('passiveForecastStartPassive',fmt(p.monthly));set('passiveForecastStartCoverage',pct(p.coverage));
  const saving=Math.max(0,averageMonthlySavingV58());
  set('passiveForecastMonthlySaving',fmt(saving));
  const monthlyCosts=fixedMonthly();
  const b=$('passiveForecastBody');
  if(b)b.innerHTML=[5,10,25,50,75,100].map(t=>{
    const targetMonthly=monthlyCosts*t/100;
    const progress=targetMonthly?Math.min(100,p.monthly/targetMonthly*100):100;
    const noDeposit=passiveGoalMonthsV112(targetMonthly,0);
    const withDeposit=passiveGoalMonthsV112(targetMonthly,saving);
    return `<div class="list-item passive-forecast-item"><div class="passive-forecast-main">
      <strong>${t} % der Fixkosten</strong>
      <div class="progress"><div class="progress-bar" style="width:${progress}%"></div></div>
      <small>${fmt(targetMonthly)}/Monat nötig · aktuell ${fmt(p.monthly)}/Monat</small>
    </div><div class="passive-forecast-meta"><strong>${pct(progress)}</strong>
      <small>Nur Zinseszins: ${passiveGoalDateV112(noDeposit)}</small>
      <small>Mit Sparrate: ${passiveGoalDateV112(withDeposit)}</small>
    </div></div>`;
  }).join('');
}

function syncFirstGoal(){const g=data.priorityGoals[0];if(g){g[11]=totalWealth();g[9]=g[3]?g[11]/g[3]*100:0;g[10]=g[4]?g[11]/g[4]*100:0}}

function addMonthsSafeV64(date,months){
  const d=new Date(date.getFullYear(),date.getMonth(),1);
  d.setMonth(d.getMonth()+Math.max(0,Math.ceil(months)));
  return d;
}
function forecastGoalAmountV64(amount,monthlySaving){
  amount=Math.max(0,Number(amount)||0);
  monthlySaving=Number(monthlySaving)||0;
  if(amount<=0) return "bereits erreicht";
  if(monthlySaving<=0) return "–";
  return addMonthsSafeV64(new Date(),Math.ceil(amount/monthlySaving)).toLocaleDateString("de-DE");
}







function monthsFromCurrentInclusiveToV66(endMonth){
  if(!endMonth) return 0;
  const now=new Date();
  const [y,m]=String(endMonth).split("-").map(Number);
  if(!y||!m) return 0;
  return Math.max(0,(y-now.getFullYear())*12+((m-1)-now.getMonth())+1);
}
function parseGlobalRateEndV69(value){
  const raw=String(value||"").trim();
  if(!raw) return null;
  let y=0,m=0;
  if(/^\d{4}$/.test(raw)){
    y=Number(raw); m=12;
  }else if(/^\d{4}-\d{1,2}(?:-\d{1,2})?$/.test(raw)){
    const p=raw.split("-"); y=Number(p[0]); m=Number(p[1]);
  }else if(/^\d{1,2}\.\d{1,2}\.\d{4}$/.test(raw)){
    const p=raw.split("."); m=Number(p[1]); y=Number(p[2]);
  }else{
    return null;
  }
  if(!Number.isFinite(y)||!Number.isFinite(m)||y<1||m<1||m>12) return null;
  return {year:y,month:m};
}
function globalRateMonthsV69(){
  normalizeGlobalGoalRateV66();
  const parsed=parseGlobalRateEndV69(data.settings.globalGoalRateEndV66);
  if(!parsed) return 0;
  const now=new Date();
  const diff=(parsed.year-now.getFullYear())*12+((parsed.month-1)-now.getMonth())+1;
  return Math.max(0,diff);
}
function globalRateEndLabelV69(){
  const raw=String(data.settings.globalGoalRateEndV66||"").trim();
  const parsed=parseGlobalRateEndV69(raw);
  if(!parsed) return raw||"–";
  if(/^\d{4}$/.test(raw)) return String(parsed.year);
  return `${String(parsed.month).padStart(2,"0")}.${parsed.year}`;
}

function forecastWithGlobalRateV66(targetTotal,comparisonV102=null){
  normalizeGlobalGoalRateV66();
  const wealth=Math.max(0,Number(comparisonV102?.wealth??totalWealth())||0);
  const remaining=Math.max(0,(Number(targetTotal)||0)-wealth);
  if(remaining<=0) return "bereits erreicht";

  const saving=Math.max(0,Number(comparisonV102?.monthlySurplus??avgSurplus())||0);
  const rate=Math.max(0,Number(comparisonV102?.globalRate??data.settings.globalGoalRateV66)||0);
  const rateMonths=comparisonV102?Math.max(0,Number(comparisonV102.rateMonths)||0):globalRateMonthsV69();
  const combined=saving+(rateMonths>0?rate:0);

  let totalMonths=0;

  if(rateMonths>0 && combined>0){
    const coveredDuringRate=combined*rateMonths;
    if(remaining<=coveredDuringRate){
      totalMonths=Math.ceil(remaining/combined);
    }else{
      const rest=remaining-coveredDuringRate;
      if(saving<=0) return "–";
      totalMonths=rateMonths+Math.ceil(rest/saving);
    }
  }else{
    if(saving<=0) return "–";
    totalMonths=Math.ceil(remaining/saving);
  }

  const anchor=comparisonV102?.snapshotMonth;
  const d=/^\\d{4}-\\d{2}$/.test(anchor||"")
    ?new Date(Number(anchor.slice(0,4)),Number(anchor.slice(5,7))-1,1)
    :new Date();
  d.setDate(1);
  d.setMonth(d.getMonth()+totalMonths);
  return d.toLocaleDateString("de-DE");
}

function globalRateImpactV68(){
  normalizeGlobalGoalRateV66();
  const rate=Math.max(0,Number(data.settings.globalGoalRateV66)||0);
  const months=globalRateMonthsV69();
  if(rate<=0 || months<=0) return 0;
  return rate*months;
}

function renderGlobalGoalRateV66(){
  normalizeGlobalGoalRateV66();
  const rateInput=$("globalGoalRateV66");
  const endInput=$("globalGoalRateEndV66");
  const yearInput=$("globalGoalRateEndYearV69");

  if(rateInput) rateInput.value=data.settings.globalGoalRateV66||0;

  const raw=String(data.settings.globalGoalRateEndV66||"");
  if(endInput) endInput.value=/^\d{4}-\d{2}$/.test(raw)?raw:"";
  if(yearInput) yearInput.value=/^\d{4}$/.test(raw)?raw:"";

  const status=$("globalGoalRateStatusV66");
  if(status){
    const rate=Math.max(0,Number(data.settings.globalGoalRateV66)||0);
    const end=String(data.settings.globalGoalRateEndV66||"");
    const months=globalRateMonthsV69();

    if(rate>0 && end && months>0){
      status.textContent=`Aktiv: ${fmt(rate)} pro Monat bis ${globalRateEndLabelV69()} · ${months} Monate · insgesamt ${fmt(globalRateImpactV68())} in der Endprognose berücksichtigt`;
    }else if(rate>0 && end){
      status.textContent=`Rate gespeichert, aber Enddatum "${end}" liegt nicht in der Zukunft oder ist nicht lesbar.`;
    }else{
      status.textContent="Keine allgemeine Rate hinterlegt.";
    }
  }
}





function ensureGoalFinancingV74(){
  return !!financingStoreV81();
}
function financingStoreV81(){
  return (
    data.goalFinancingV74 &&
    typeof data.goalFinancingV74==="object" &&
    !Array.isArray(data.goalFinancingV74)
  ) ? data.goalFinancingV74 : null;
}
function financingPlanScoreV81(p,row=null){
  if(!p || typeof p!=="object" || Array.isArray(p)) return -1e9;
  let score=0;
  if(p.bindingCredit===true) score+=10000;
  const creditTotal=(p.credits||[]).reduce((sum,c)=>sum+Math.max(0,Number(c?.amount)||0),0);
  if((p.credits||[]).length) score+=500;
  if(row){
    const min=Math.max(0,Number(row?.[3])||0), max=Math.max(0,Number(row?.[4])||0);
    if(min>0 && Math.abs(creditTotal-min)<0.01) score+=50000;
    if(max>0 && Math.abs(creditTotal-max)<0.01) score+=40000;
    if(p.targetMode==="custom" && Math.abs(Number(p.customTarget||0)-min)<0.01) score+=5000;
  }
  if(Math.max(0,Number(p.equity)||0)>0) score+=50;
  if(Math.max(0,Number(p.equityPercent)||0)>0) score+=50;
  if(Math.max(0,Number(p.savingValue)||0)>0) score+=50;
  score+=(p.grants||[]).length*20+(p.once||[]).length*20;
  return score;
}
function financingIndexFromKeyV81(key){
  const k=String(key||"");
  let m=k.match(/^goal-(\d+)-(\d+)-/); if(m)return Number(m[2]);
  m=k.match(/^goal-v78-(\d+)-/); if(m)return Number(m[1]);
  m=k.match(/^goal-v79-(\d+)-(\d+)-/); if(m)return Number(m[2]);
  m=k.match(/^goal-v80-(\d+)-(\d+)-/); if(m)return Number(m[2]);
  m=k.match(/^goal-v81-(\d+)-(\d+)-/); if(m)return Number(m[2]);
  return null;
}
function goalFingerprintV81(row){
  return `${String(row?.[1]||"").trim()}|||${String(row?.[2]||"").trim()}`;
}
function financingKeyV81(i){
  const row=data.priorityGoals?.[i];
  const store=financingStoreV81();
  if(!row||!store)return null;

  // A valid direct link is authoritative and is only READ here.
  if(typeof row[12]==="string" && row[12] && store[row[12]]) return row[12];

  const keys=Object.keys(store);
  const fingerprint=goalFingerprintV81(row);

  // Saved identity metadata is the safest recovery path.
  const byRef=keys.filter(k=>store[k]?.goalRefV80===fingerprint || store[k]?.goalRefV81===fingerprint);
  if(byRef.length){
    byRef.sort((x,y)=>financingPlanScoreV81(store[y],row)-financingPlanScoreV81(store[x],row));
    return byRef[0];
  }

  // Strong content match: a legally binding loan whose principal exactly
  // equals this goal is much safer than relying on an old list index.
  const exact=keys.filter(k=>{
    const p=store[k];
    if(p?.bindingCredit!==true)return false;
    const total=(p.credits||[]).reduce((sum,c)=>sum+Math.max(0,Number(c?.amount)||0),0);
    const min=Math.max(0,Number(row?.[3])||0), max=Math.max(0,Number(row?.[4])||0);
    return (min>0&&Math.abs(total-min)<0.01)||(max>0&&Math.abs(total-max)<0.01);
  });
  if(exact.length===1)return exact[0];
  if(exact.length>1){
    exact.sort((x,y)=>financingPlanScoreV81(store[y],row)-financingPlanScoreV81(store[x],row));
    return exact[0];
  }

  // V95: Never attach financing by current list index.
  // A goal may move up/down or another goal above may be removed. In that case
  // an index-based fallback would silently give this goal the financing of a
  // different row. Only a direct saved id or a matching goal fingerprint may
  // resolve financing automatically.
  return null;
}

function financingLinkHealthV95(){
  const store=financingStoreV81();
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  if(!store)return {linked:0,invalid:0};
  let linked=0,invalid=0;
  rows.forEach(row=>{
    if(typeof row?.[12]==="string" && row[12]){
      if(store[row[12]])linked++;
      else invalid++;
    }
  });
  return {linked,invalid};
}
function financingPlanV74(i){
  const store=financingStoreV81();
  if(!store)return null;
  const key=financingKeyV81(i);
  return key?store[key]||null:null;
}
function financingIdForSaveV79(i){
  const row=data.priorityGoals?.[i];
  if(!row)return null;
  const recovered=financingKeyV81(i);
  if(recovered){
    // Repair ONLY on the user's explicit Save action.
    row[12]=recovered;
    return recovered;
  }
  if(!data.goalFinancingV74 || typeof data.goalFinancingV74!=="object" || Array.isArray(data.goalFinancingV74)){
    data.goalFinancingV74={};
  }
  let id=`goal-v81-${Date.now()}-${i}-${Math.random().toString(36).slice(2,9)}`;
  while(data.goalFinancingV74[id]) id=`goal-v81-${Date.now()}-${i}-${Math.random().toString(36).slice(2,9)}`;
  row[12]=id;
  return id;
}
function cloneFinancingV79(v){return v==null?null:JSON.parse(JSON.stringify(v));}
const financingDraftsV79={};
const financingDraftGoalKeysV95=new WeakMap();
let financingDraftGoalSeqV95=0;

function financingDraftKeyV95(i){
  const row=data.priorityGoals?.[i];
  if(!row)return null;

  // Once a financing id exists, it is the stable identity.
  if(typeof row[12]==="string" && row[12]){
    return `fin:${row[12]}`;
  }

  // Unsaved/new financing drafts follow the actual goal row object, never the
  // numeric list position. Moving/deleting another goal therefore cannot move
  // the draft to a neighbouring goal.
  if(!financingDraftGoalKeysV95.has(row)){
    financingDraftGoalKeysV95.set(row,`goalobj:${++financingDraftGoalSeqV95}`);
  }
  return financingDraftGoalKeysV95.get(row);
}
function deleteFinancingDraftV95(i){
  const key=financingDraftKeyV95(i);
  if(key)delete financingDraftsV79[key];
}
function setFinancingDraftV95(i,value){
  const key=financingDraftKeyV95(i);
  if(key)financingDraftsV79[key]=value;
}
function defaultFinancingV79(){
  return {targetMode:"min",customTarget:0,equityMode:"fixed",equity:0,equityPercent:0,savingMode:"fixed",savingValue:0,timingMode:"due",dueDate:"",bindingCredit:false,credits:[],grants:[],subsidies:[],once:[]};
}
function financingDraftV79(i){
  const key=financingDraftKeyV95(i);
  if(!key)return defaultFinancingV79();
  if(financingDraftsV79[key])return financingDraftsV79[key];
  financingDraftsV79[key]=cloneFinancingV79(financingPlanV74(i))||defaultFinancingV79();
  return financingDraftsV79[key];
}

function addMonthsV74(d,n){const x=new Date(d.getFullYear(),d.getMonth(),1);x.setMonth(x.getMonth()+n);return x}
function dateV74(d){return d instanceof Date&&!isNaN(d)?d.toLocaleDateString("de-DE"):"–"}


function normalGoalForecastDateV77(i){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  if(i<0 || i>=rows.length) return null;

  const wealth=Math.max(0,Number(totalWealth())||0);
  const monthlySaving=Math.max(0,Number(avgSurplus())||0);

  let cumulativeMin=0;
  for(let x=0;x<=i;x++){
    cumulativeMin+=Math.max(0,Number(rows[x]?.[3])||0);
  }

  const remaining=Math.max(0,cumulativeMin-wealth);
  const now=new Date();
  now.setDate(1);

  if(remaining<=0) return now;
  if(monthlySaving<=0) return null;

  return addMonthsV74(now,Math.ceil(remaining/monthlySaving));
}

function goalHasFinancingV77(i){return !!financingPlanV74(i);}


function priorityFinancingStartV76(i){
  const now=new Date();
  now.setDate(1);
  if(i<=0) return now;

  let latest=now;

  for(let x=0;x<i;x++){
    let completed=null;

    if(goalHasFinancingV77(x)){
      const plan=financingPlanV74(x);
      if(plan?.bindingCredit===true){
        // A legally binding financing is authoritative for the priority chain.
        // If it fully finances the target, completion is exactly its payoff date.
        // If it only finances part, financingSimulationV74 already combines
        // saving/equity/grants/credit and returns the resulting payoff date.
        const sim=financingSimulationV74(x);
        completed=sim?.paidOff||sim?.financeable||null;
      }else{
        // Draft/non-binding financing must not change the global priority forecast.
        completed=normalGoalForecastDateV77(x);
      }
    }else{
      completed=normalGoalForecastDateV77(x);
    }

    if(!completed) return null;
    if(completed>latest) latest=completed;
  }

  return latest;
}

function financingStartDateV76(i,plan){
  const now=new Date();
  now.setDate(1);
  if((plan?.timingMode||"due")==="priority"){
    return priorityFinancingStartV76(i);
  }
  return now;
}
function parseDateV76(v){
  const raw=String(v||"").trim();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const d=new Date(raw+"T12:00:00");
  return isNaN(d)?null:d;
}
function monthDiffV76(a,b){
  if(!(a instanceof Date)||!(b instanceof Date)) return null;
  return (a.getFullYear()-b.getFullYear())*12+(a.getMonth()-b.getMonth());
}



function grantModeV82(g){
  return g?.mode==="percent"?"percent":"amount";
}
function creditBindingV89(c,plan){
  if(c?.bindingCredit===true)return true;
  if(c?.bindingCredit===false)return false;
  return plan?.bindingCredit===true;
}
function bindingCreditsV89(plan){
  return (plan?.credits||[]).filter(c=>creditBindingV89(c,plan));
}
function normalizedGrantV82(g){
  const minValue=Math.max(0,Number(g?.minValue ?? g?.value ?? g?.amount)||0);
  const rawMax=g?.maxValue;
  const maxValue=(rawMax===undefined||rawMax===null||rawMax==="")
    ? minValue
    : Math.max(minValue,Number(rawMax)||0);
  return {
    ...g,
    name:String(g?.name||"Förderkredit"),
    mode:grantModeV82(g),
    value:minValue,
    minValue,
    maxValue,
    rate:Math.max(0,Number(g?.rate)||0),
    nominalRate:Math.max(0,Number(g?.nominalRate ?? g?.rate)||0),
    payment:Math.max(0,Number(g?.payment)||0),
    month:Math.max(0,Number(g?.month ?? g?.startMonth)||0),
    extraAnnual:Math.max(0,Number(g?.extraAnnual)||0),
    bindingGrant:g?.bindingGrant===true
  };
}
function grantValueV82(g,target,mode="min"){
  const x=normalizedGrantV82(g);
  const value=mode==="max"?x.maxValue:x.minValue;
  return x.mode==="percent"
    ? Math.max(0,Number(target)||0)*Math.min(100,value)/100
    : value;
}
function grantIsBindingV82(g){
  return g?.bindingGrant===true;
}
function normalizedSubsidyV89(g){
  const minValue=Math.max(0,Number(g?.minValue ?? g?.value ?? g?.amount)||0);
  const rawMax=g?.maxValue;
  const maxValue=(rawMax===undefined||rawMax===null||rawMax==="")
    ? minValue
    : Math.max(minValue,Number(rawMax)||0);
  return {
    ...g,
    name:String(g?.name||"Zuschuss"),
    mode:grantModeV82(g),
    minValue,
    maxValue,
    month:Math.max(0,Number(g?.month)||0),
    bindingSubsidy:g?.bindingSubsidy===true
  };
}
function subsidyValueV89(g,target,mode="min"){
  const x=normalizedSubsidyV89(g);
  const value=mode==="max"?x.maxValue:x.minValue;
  return x.mode==="percent"
    ? Math.max(0,Number(target)||0)*Math.min(100,value)/100
    : value;
}

function financingSimulationV74(i,planOverride=null,rangeModeOverride=null){
  const plan=planOverride||financingPlanV74(i), goal=data.priorityGoals?.[i];
  if(!plan||!goal) return null;

  const target=plan.targetMode==="max"
    ? Number(goal[4]||0)
    : plan.targetMode==="custom"
      ? Number(plan.customTarget||0)
      : Number(goal[3]||0);

  const rangeMode=rangeModeOverride||(plan.targetMode==="max"?"max":"min");
  const currentWealth=Math.max(0,Number(totalWealth())||0);

  let startingEquity=0;
  if(plan.equityMode==="wealth"){
    startingEquity=currentWealth;
  }else if(plan.equityMode==="wealthPercent"){
    startingEquity=currentWealth*Math.min(100,Math.max(0,Number(plan.equityPercent)||0))/100;
  }else{
    startingEquity=Math.max(0,Number(plan.equity||0));
  }

  let fund=startingEquity;

  // Finanzierung dieses Ziels:
  // Jede tatsächlich eingetragene positive Finanzierung wird berücksichtigt.
  // "rechtskräftig" steuert nur, ob sie auch die übergreifende Sparziel-
  // Prioritäten-/Endprognose verändert; sie darf die lokale Finanzierungsrechnung
  // nicht auf 0 setzen.
  const normalCredits=(plan.credits||[])
    .filter(c=>Math.max(0,Number(c?.amount)||0)>0)
    .map(c=>({
      ...c,
      loanType:"normal",
      amount:Math.max(0,Number(c.amount)||0),
      balance:Math.max(0,Number(c.amount)||0),
      interestPaid:0,
      startMonth:Math.max(0,Number(c.startMonth)||0)
    }));

  const fundingCredits=(plan.grants||[])
    .map(normalizedGrantV82)
    .map(g=>{
      const amount=grantValueV82(g,target,rangeMode);
      return {
        ...g,
        loanType:"funding",
        amount,
        balance:amount,
        interestPaid:0,
        startMonth:g.month
      };
    })
    .filter(g=>g.amount>0);

  const credits=[...normalCredits,...fundingCredits];

  const subsidies=(plan.subsidies||[])
    .map(normalizedSubsidyV89)
    .map(g=>({amount:subsidyValueV89(g,target,rangeMode),month:g.month}))
    .filter(g=>g.amount>0);

  const once=(plan.once||[]).map(x=>({
    amount:Math.max(0,Number(x.amount)||0),
    month:Math.max(0,Number(x.month)||0)
  }));

  const start=financingStartDateV76(i,plan);
  if(!start) return {
    target,financeable:null,paidOff:null,totalInterest:0,startingEquity,table:[],
    creditAmount:credits.filter(c=>c.loanType==="normal").reduce((x,c)=>x+Math.max(0,Number(c.amount)||0),0),
    fundingCreditAmount:credits.filter(c=>c.loanType==="funding").reduce((x,c)=>x+Math.max(0,Number(c.amount)||0),0),
    subsidyAmount:subsidies.reduce((x,g)=>x+Math.max(0,Number(g.amount)||0),0),
    remainingCredit:credits.reduce((x,c)=>x+c.balance,0),
    start:null,dueDate:parseDateV76(plan.dueDate),
    dueStatus:"Prioritäten-Prognose nicht berechenbar"
  };

  const dueDate=parseDateV76(plan.dueDate);
  let financeable=null,paidOff=null,totalInterest=0;
  const table=[];

  for(let m=0;m<2400;m++){
    let saving=0;
    if(plan.savingMode==="fixed") saving=Math.max(0,Number(plan.savingValue)||0);
    else if(plan.savingMode==="surplus") saving=Math.max(0,Number(avgSurplus())||0);
    else if(plan.savingMode==="percent") saving=Math.max(0,Number(avgSurplus())||0)*Math.max(0,Number(plan.savingValue)||0)/100;

    fund+=saving;
    subsidies.filter(x=>x.month===m).forEach(x=>fund+=x.amount);
    once.filter(x=>x.month===m).forEach(x=>fund+=x.amount);

    const disbursedCredit=credits.reduce((sum,c)=>{
      return sum+(m>=Math.max(0,Number(c.startMonth)||0)?Math.max(0,Number(c.amount)||0):0);
    },0);
    if(!financeable && fund+disbursedCredit>=target) financeable=addMonthsV74(start,m);

    let monthInterest=0,monthPayments=0;
    credits.forEach(c=>{
      if(c.balance<=0 || m<Math.max(0,Number(c.startMonth)||0))return;

      const annualRate=c.loanType==="funding"
        ? Math.max(0,Number(c.nominalRate)||0)
        : Math.max(0,Number(c.rate)||0);

      const interest=c.balance*annualRate/100/12;
      c.balance+=interest;
      c.interestPaid+=interest;
      totalInterest+=interest;
      monthInterest+=interest;

      const payment=Math.max(0,Number(c.payment)||0);
      const extra=(Number(c.extraAnnual)||0)>0 && m>0 && m%12===0
        ? Math.max(0,Number(c.extraAnnual)||0)
        : 0;
      const pay=Math.min(c.balance,payment+extra);
      c.balance-=pay;
      monthPayments+=pay;
    });

    if(m<360 || m%12===0){
      table.push({
        m,date:addMonthsV74(start,m),fund,
        credit:credits.reduce((x,c)=>x+c.balance,0),
        interest:monthInterest,payments:monthPayments
      });
    }

    if(financeable && credits.every(c=>c.balance<=0.005)){
      paidOff=addMonthsV74(start,m);
      break;
    }
  }

  let dueStatus="";
  if((plan.timingMode||"due")==="due" && dueDate){
    if(financeable){
      const diff=monthDiffV76(financeable,dueDate);
      dueStatus=diff<=0
        ?"Bis zur Fälligkeit finanzierbar"
        :`${diff} Monat${diff===1?"":"e"} nach Fälligkeit finanzierbar`;
    }else{
      dueStatus="Bis zur Fälligkeit nicht berechenbar";
    }
  }

  return {
    target,financeable,paidOff,totalInterest,startingEquity,table,
    creditAmount:credits.filter(c=>c.loanType==="normal").reduce((x,c)=>x+Math.max(0,Number(c.amount)||0),0),
    fundingCreditAmount:credits.filter(c=>c.loanType==="funding").reduce((x,c)=>x+Math.max(0,Number(c.amount)||0),0),
    subsidyAmount:subsidies.reduce((x,g)=>x+Math.max(0,Number(g.amount)||0),0),
    remainingCredit:credits.reduce((x,c)=>x+c.balance,0),
    start,dueDate,dueStatus
  };
}

function financingSummaryV74(i){
  const sim=financingSimulationV74(i);
  if(!sim) return {financeable:"",paidOff:""};
  return {financeable:sim.financeable?dateV74(sim.financeable):"–",paidOff:sim.paidOff?dateV74(sim.paidOff):"–"};
}
function escAttrV74(v){return esc(String(v??"")).replace(/"/g,"&quot;")}

function captureFinancingDraftV89(i){
  const p=financingDraftV79(i);
  if(!p)return null;

  const box=document.querySelector(`[data-finance-index="${i}"]`);
  if(!box)return p;

  const get=id=>$(id);

  if(get("finTimingModeV76"))p.timingMode=get("finTimingModeV76").value||"due";
  if(get("finDueDateV76"))p.dueDate=String(get("finDueDateV76").value||"");
  if(get("finTargetModeV74"))p.targetMode=get("finTargetModeV74").value;
  if(get("finCustomTargetV74"))p.customTarget=Number(get("finCustomTargetV74").value)||0;
  if(get("finEquityModeV75"))p.equityMode=get("finEquityModeV75").value||"fixed";
  if(get("finEquityV74"))p.equity=Math.max(0,Number(get("finEquityV74").value)||0);
  if(get("finEquityPercentV75"))p.equityPercent=Math.min(100,Math.max(0,Number(get("finEquityPercentV75").value)||0));
  if(get("finSavingModeV74"))p.savingMode=get("finSavingModeV74").value;
  if(get("finSavingValueV74"))p.savingValue=Number(get("finSavingValueV74").value)||0;
  if(get("finOnceV74"))p.once=parseTimedV74(get("finOnceV74").value);

  p.credits=p.credits||[];
  box.querySelectorAll("[data-fc]").forEach(inp=>{
    const j=Number(inp.dataset.fc),k=inp.dataset.k;
    if(!p.credits[j])return;
    if(k==="bindingCredit")p.credits[j][k]=inp.checked===true;
    else p.credits[j][k]=k==="name"?inp.value:(Number(inp.value)||0);
  });
  p.bindingCredit=p.credits.some(c=>c?.bindingCredit===true);

  p.grants=(p.grants||[]).map(normalizedGrantV82);
  box.querySelectorAll("[data-fg]").forEach(inp=>{
    const j=Number(inp.dataset.fg),k=inp.dataset.gk;
    if(!p.grants[j])return;
    if(k==="bindingGrant")p.grants[j][k]=inp.checked===true;
    else if(k==="name"||k==="mode")p.grants[j][k]=inp.value;
    else p.grants[j][k]=Math.max(0,Number(inp.value)||0);
  });

  p.subsidies=(p.subsidies||[]).map(normalizedSubsidyV89);
  box.querySelectorAll("[data-fs]").forEach(inp=>{
    const j=Number(inp.dataset.fs),k=inp.dataset.sk;
    if(!p.subsidies[j])return;
    if(k==="bindingSubsidy")p.subsidies[j][k]=inp.checked===true;
    else if(k==="name"||k==="mode")p.subsidies[j][k]=inp.value;
    else p.subsidies[j][k]=Math.max(0,Number(inp.value)||0);
  });

  return p;
}

function openFinancingV74(i){
  const goal=data.priorityGoals?.[i]; if(!goal)return;
  const p=financingDraftV79(i);
  if(!Array.isArray(p.subsidies))p.subsidies=[];
  const sim=financingSimulationV74(i,p);

  const credits=(p.credits||[]).map((c,j)=>`<tr>
    <td><input data-fc="${j}" data-k="name" value="${escAttrV74(c.name||`Kredit ${j+1}`)}"></td>
    <td><input type="number" step=".01" data-fc="${j}" data-k="amount" value="${Number(c.amount)||0}"></td>
    <td><input type="number" step=".01" data-fc="${j}" data-k="rate" value="${Number(c.rate)||0}"></td>
    <td><input type="number" step=".01" data-fc="${j}" data-k="payment" value="${Number(c.payment)||0}"></td>
    <td><input type="number" step="1" data-fc="${j}" data-k="startMonth" value="${Number(c.startMonth)||0}"></td>
    <td><input type="number" step=".01" data-fc="${j}" data-k="extraAnnual" value="${Number(c.extraAnnual)||0}"></td>
    <td class="finance-binding-v89"><label><input type="checkbox" data-fc="${j}" data-k="bindingCredit" ${creditBindingV89(c,p)?"checked":""}> rechtskräftig</label></td>
    <td><button type="button" data-remove-credit="${j}">×</button></td>
  </tr>`).join("");

  const grants=(p.grants||[]).map(normalizedGrantV82).map((g,j)=>`<tr>
    <td><input data-fg="${j}" data-gk="name" value="${escAttrV74(g.name||`Förderkredit ${j+1}`)}"></td>
    <td><select data-fg="${j}" data-gk="mode"><option value="amount" ${g.mode==="amount"?"selected":""}>Betrag €</option><option value="percent" ${g.mode==="percent"?"selected":""}>Anteil %</option></select></td>
    <td><input type="number" min="0" step=".01" data-fg="${j}" data-gk="minValue" value="${g.minValue}"></td>
    <td><input type="number" min="0" step=".01" data-fg="${j}" data-gk="maxValue" value="${g.maxValue}"></td>
    <td><input type="number" min="0" step=".01" data-fg="${j}" data-gk="rate" value="${g.rate}"></td>
    <td><input type="number" min="0" step=".01" data-fg="${j}" data-gk="nominalRate" value="${g.nominalRate}"></td>
    <td><input type="number" min="0" step=".01" data-fg="${j}" data-gk="payment" value="${g.payment}"></td>
    <td><input type="number" min="0" step="1" data-fg="${j}" data-gk="month" value="${g.month}"></td>
    <td><input type="number" min="0" step=".01" data-fg="${j}" data-gk="extraAnnual" value="${g.extraAnnual}"></td>
    <td class="finance-binding-v89"><label><input type="checkbox" data-fg="${j}" data-gk="bindingGrant" ${g.bindingGrant===true?"checked":""}> rechtskräftig</label></td>
    <td><button type="button" data-remove-grant="${j}">×</button></td>
  </tr>`).join("");

  const subsidies=(p.subsidies||[]).map(normalizedSubsidyV89).map((g,j)=>`<tr>
    <td><input data-fs="${j}" data-sk="name" value="${escAttrV74(g.name||`Zuschuss ${j+1}`)}"></td>
    <td><select data-fs="${j}" data-sk="mode"><option value="amount" ${g.mode==="amount"?"selected":""}>Betrag €</option><option value="percent" ${g.mode==="percent"?"selected":""}>Anteil %</option></select></td>
    <td><input type="number" min="0" step=".01" data-fs="${j}" data-sk="minValue" value="${g.minValue}"></td>
    <td><input type="number" min="0" step=".01" data-fs="${j}" data-sk="maxValue" value="${g.maxValue}"></td>
    <td><input type="number" min="0" step="1" data-fs="${j}" data-sk="month" value="${g.month}"></td>
    <td class="finance-binding-v89"><label><input type="checkbox" data-fs="${j}" data-sk="bindingSubsidy" ${g.bindingSubsidy===true?"checked":""}> rechtskräftig</label></td>
    <td><button type="button" data-remove-subsidy="${j}">×</button></td>
  </tr>`).join("");

  modal(`<div class="finance-v74" data-finance-index="${i}">
    <div class="panel-head"><div><h2>Finanzierung – ${esc(goal[1])}: ${esc(goal[2])}</h2><p class="muted">Alle eingetragenen Beträge werden in dieser Finanzierungsrechnung berücksichtigt. „rechtskräftig“ bedeutet zusätzlich, dass der Betrag auch die übergreifende Sparziel-/Prioritätenprognose verändern darf.</p></div><button type="button" data-close-modal>Schließen</button></div>
    <div class="finance-summary-v74">
      <div class="stat"><span>Ziel finanzierbar am</span><strong>${sim?.financeable?dateV74(sim.financeable):"–"}</strong></div>
      <div class="stat"><span>Alles abbezahlt am</span><strong>${sim?.paidOff?dateV74(sim.paidOff):"–"}</strong></div>
      <div class="stat"><span>Finanzierungsstart</span><strong>${sim?.start?dateV74(sim.start):"–"}</strong></div>
      <div class="stat"><span>Fälligkeit / Status</span><strong>${(p.timingMode||"due")==="priority"?"nach Prioritätenreihenfolge":(sim?.dueDate?dateV74(sim.dueDate):"–")}</strong><small>${sim?.dueStatus||""}</small></div>
      <div class="stat"><span>Simulierter Zielbetrag</span><strong>${fmt(sim?.target||0)}</strong></div>
      <div class="stat"><span>Verwendetes Eigenkapital</span><strong>${fmt(sim?.startingEquity||0)}</strong></div>
      <div class="stat"><span>Normale Kredite eingerechnet</span><strong>${fmt(sim?.creditAmount||0)}</strong></div>
      <div class="stat"><span>Förderkredite eingerechnet</span><strong>${fmt(sim?.fundingCreditAmount||0)}</strong></div>
      <div class="stat"><span>Zuschüsse eingerechnet</span><strong>${fmt(sim?.subsidyAmount||0)}</strong></div>
      <div class="stat"><span>Kreditzinsen gesamt</span><strong>${fmt(sim?.totalInterest||0)}</strong></div>
    </div>

    <h3>Grundlage</h3>
    <div class="form-grid">
      <label>Zeitplanung<select id="finTimingModeV76"><option value="due" ${(p.timingMode||"due")==="due"?"selected":""}>Fälligkeit festlegen</option><option value="priority" ${p.timingMode==="priority"?"selected":""}>Prioritätenreihenfolge folgen</option></select></label>
      <label>Fällig am<input id="finDueDateV76" type="date" value="${escAttrV74(p.dueDate||"")}"></label>
      <label>Zielbetrag<select id="finTargetModeV74"><option value="min" ${p.targetMode==="min"?"selected":""}>Min (${fmt(goal[3])})</option><option value="max" ${p.targetMode==="max"?"selected":""}>Max (${fmt(goal[4])})</option><option value="custom" ${p.targetMode==="custom"?"selected":""}>Eigener Betrag</option></select></label>
      <label>Eigener Zielbetrag<input id="finCustomTargetV74" type="number" step=".01" value="${Number(p.customTarget)||0}"></label>
      <label>Eigenkapital verwenden<select id="finEquityModeV75"><option value="fixed" ${(p.equityMode||"fixed")==="fixed"?"selected":""}>Fester Betrag</option><option value="wealth" ${p.equityMode==="wealth"?"selected":""}>Gesamtes aktuelles Vermögen</option><option value="wealthPercent" ${p.equityMode==="wealthPercent"?"selected":""}>Anteil vom aktuellen Vermögen</option></select></label>
      <label>Eigenkapital – fester Betrag<input id="finEquityV74" type="number" step=".01" value="${Number(p.equity)||0}"></label>
      <label>Eigenkapital – Anteil %<input id="finEquityPercentV75" type="number" min="0" max="100" step=".01" value="${Number(p.equityPercent)||0}"></label>
      <label>Sparen<select id="finSavingModeV74"><option value="fixed" ${p.savingMode==="fixed"?"selected":""}>Fester Betrag</option><option value="surplus" ${p.savingMode==="surplus"?"selected":""}>Ø Monatsüberschuss</option><option value="percent" ${p.savingMode==="percent"?"selected":""}>Anteil vom Ø Monatsüberschuss</option></select></label>
      <label>Sparbetrag / Anteil %<input id="finSavingValueV74" type="number" step=".01" value="${Number(p.savingValue)||0}"></label>
    </div>

    <h3>Kredite</h3>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Summe</th><th>Zins % p.a.</th><th>Rate p.m.</th><th>Start in Monaten</th><th>Sondertilgung/Jahr</th><th>Status</th><th></th></tr></thead><tbody>${credits||'<tr><td colspan="8" class="muted">Noch kein Kredit.</td></tr>'}</tbody></table></div>
    <button type="button" data-add-credit>Kredit hinzufügen</button>

    <h3>Förderkredite</h3>
    <div class="table-wrap"><table class="finance-grants-v89"><thead><tr><th>Name</th><th>Art</th><th>Min</th><th>Max</th><th>Zins %</th><th>Sollzins %</th><th>Rate p.m.</th><th>Start in Monaten</th><th>Sondertilgung/Jahr</th><th>Status</th><th></th></tr></thead><tbody>${grants||'<tr><td colspan="11" class="muted">Noch kein Förderkredit.</td></tr>'}</tbody></table></div>
    <button type="button" data-add-grant>Förderkredit hinzufügen</button>

    <h3>Zuschüsse</h3>
    <div class="table-wrap"><table class="finance-subsidies-v89"><thead><tr><th>Name</th><th>Art</th><th>Min</th><th>Max</th><th>Start in Monaten</th><th>Status</th><th></th></tr></thead><tbody>${subsidies||'<tr><td colspan="7" class="muted">Noch kein Zuschuss.</td></tr>'}</tbody></table></div>
    <button type="button" data-add-subsidy>Zuschuss hinzufügen</button>

    <h3>Einmalzahlungen</h3>
    <p class="muted">Optional: Betrag und Monat ab heute. Mehrere Einträge mit Semikolon trennen, z. B. 1000@6; 500@12.</p>
    <div class="form-grid"><label>Einmalzahlungen<input id="finOnceV74" value="${escAttrV74((p.once||[]).map(x=>`${x.amount}@${x.month}`).join("; "))}"></label></div>

    <p class="finance-safety-v81">Beim Hinzufügen oder Entfernen wird der komplette aktuelle Entwurf zuerst übernommen. Erst „Speichern &amp; simulieren“ schreibt dauerhaft; davor wird automatisch eine Finanzierungs-Sicherheitskopie erstellt.</p>
    <div class="finance-actions-v74"><button type="button" data-save-finance>Speichern & simulieren</button><button type="button" class="danger" data-delete-finance>Finanzierung löschen</button></div>

    ${sim?`<details><summary>Monatliche Simulation anzeigen</summary><div class="table-wrap"><table><thead><tr><th>Monat</th><th>Angespart</th><th>Restschuld Kredite</th><th>Zinsen</th><th>Kreditrate</th></tr></thead><tbody>${sim.table.map(x=>`<tr><td>${dateV74(x.date)}</td><td>${fmt(x.fund)}</td><td>${fmt(x.credit)}</td><td>${fmt(x.interest)}</td><td>${fmt(x.payments)}</td></tr>`).join("")}</tbody></table></div></details>`:""}
  </div>`);
}

function parseTimedV74(v){
  return String(v||"").split(";").map(x=>x.trim()).filter(Boolean).map(x=>{const [amount,month]=x.split("@");return {amount:Math.max(0,Number(String(amount).replace(",","."))||0),month:Math.max(0,Number(month)||0)}}).filter(x=>x.amount>0);
}




function bindingCreditAmountV81(i){
  const p=financingPlanV74(i);
  if(!p)return 0;
  return bindingCreditsV89(p).reduce((sum,c)=>sum+Math.max(0,Number(c?.amount)||0),0);
}
function bindingGrantAmountV82(i,goalAmount,mode="min"){
  const p=financingPlanV74(i);
  if(!p)return 0;
  return (p.grants||[]).map(normalizedGrantV82).filter(grantIsBindingV82).reduce((sum,g)=>sum+grantValueV82(g,goalAmount,mode),0);
}
function bindingSubsidyAmountV89(i,goalAmount,mode="min"){
  const p=financingPlanV74(i);
  if(!p)return 0;
  return (p.subsidies||[]).map(normalizedSubsidyV89).filter(g=>g.bindingSubsidy===true).reduce((sum,g)=>sum+subsidyValueV89(g,goalAmount,mode),0);
}
function bindingPaidOffDateV81(i,mode="min"){
  const p=financingPlanV74(i), goal=data.priorityGoals?.[i];
  if(!p||!goal)return null;
  const amount=Math.max(0,Number(goal?.[mode==="max"?4:3])||0);
  if(bindingCreditAmountV81(i)+bindingGrantAmountV82(i,amount,mode)<=0)return null;
  const simPlan=cloneFinancingV79(p);
  if(simPlan.targetMode!=="custom")simPlan.targetMode=mode;
  return financingSimulationV74(i,simPlan,mode)?.paidOff||null;
}
function savingsDateForCumulativeV81(cumulative){
  const now=new Date(); now.setDate(1);
  const wealth=Math.max(0,Number(totalWealth())||0);
  const saving=Math.max(0,Number(avgSurplus())||0);
  const remaining=Math.max(0,Number(cumulative||0)-wealth);
  if(remaining<=0)return now;
  if(saving<=0)return null;
  return addMonthsV74(now,Math.ceil(remaining/saving));
}
function maxDateV81(a,b){
  if(!a)return b||null;
  if(!b)return a||null;
  return a>b?a:b;
}
function goalForecastPlanV81(mode="min"){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const amountIndex=mode==="max"?4:3;
  let cumulativeSavings=0;
  let anyBindingSeen=false;
  const dates=[];
  const useEffective=[];

  rows.forEach((row,i)=>{
    const amount=Math.max(0,Number(row?.[amountIndex])||0);
    const principal=bindingCreditAmountV81(i);
    const funding=bindingGrantAmountV82(i,amount,mode);
    const subsidy=bindingSubsidyAmountV89(i,amount,mode);
    const bindingLoan=principal+funding;
    const binding=bindingLoan>0;

    const legallyCovered=Math.min(amount,bindingLoan+subsidy);
    const remainder=Math.max(0,amount-legallyCovered);
    cumulativeSavings+=remainder;

    const savingsDate=savingsDateForCumulativeV81(cumulativeSavings);
    const paidOff=binding?bindingPaidOffDateV81(i,mode):null;
    let completion=savingsDate;

    if(binding && bindingLoan>=amount && amount>0){
      completion=paidOff;
    }else if(binding){
      completion=maxDateV81(savingsDate,paidOff);
    }

    if(binding || subsidy>0)anyBindingSeen=true;
    dates.push(completion);
    useEffective.push(anyBindingSeen);
  });

  return {dates,useEffective,cumulativeSavings};
}
function dateTextV81(d){return d?dateV74(d):"–";}
function bindingTotalsV81(){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  let totalCredit=0,totalGrantMin=0,totalGrantMax=0,totalSubsidyMin=0,totalSubsidyMax=0,minCovered=0,maxCovered=0,latestPaidOff=null;
  rows.forEach((row,i)=>{
    const principal=bindingCreditAmountV81(i);
    const minAmount=Math.max(0,Number(row?.[3])||0);
    const maxAmount=Math.max(0,Number(row?.[4])||0);
    const grantMin=bindingGrantAmountV82(i,minAmount,"min");
    const grantMax=bindingGrantAmountV82(i,maxAmount,"max");
    const subsidyMin=bindingSubsidyAmountV89(i,minAmount,"min");
    const subsidyMax=bindingSubsidyAmountV89(i,maxAmount,"max");

    totalCredit+=principal;
    totalGrantMin+=grantMin;
    totalGrantMax+=grantMax;
    totalSubsidyMin+=subsidyMin;
    totalSubsidyMax+=subsidyMax;
    minCovered+=Math.min(minAmount,principal+grantMin+subsidyMin);
    maxCovered+=Math.min(maxAmount,principal+grantMax+subsidyMax);

    if(principal+grantMin>0)latestPaidOff=maxDateV81(latestPaidOff,bindingPaidOffDateV81(i,"min"));
    if(principal+grantMax>0)latestPaidOff=maxDateV81(latestPaidOff,bindingPaidOffDateV81(i,"max"));
  });
  return {totalCredit,totalGrantMin,totalGrantMax,totalSubsidyMin,totalSubsidyMax,minCovered,maxCovered,latestPaidOff};
}
function parseForecastDateV81(text){
  const m=String(text||"").match(/^(\d{1,2})\.(\d{1,2})\.(\d{4,6})$/);
  if(!m)return null;
  const d=new Date(Number(m[3]),Number(m[2])-1,Number(m[1]));
  return isNaN(d)?null:d;
}
function endForecastV81(mode="min",comparisonV102=null){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const ix=mode==="max"?4:3;
  const total=rows.reduce((sum,row)=>sum+Math.max(0,Number(row?.[ix])||0),0);
  const b=bindingTotalsV81();
  const covered=mode==="max"?b.maxCovered:b.minCovered;
  const remainingTarget=Math.max(0,total-covered);

  // This preserves the existing general-rate logic exactly, but applies it
  // to the complete remaining target after binding-credit coverage.
  const txt=forecastWithGlobalRateV66(remainingTarget,comparisonV102);
  let savingsEnd=parseForecastDateV81(txt);
  if(txt==="bereits erreicht"){
    savingsEnd=new Date(); savingsEnd.setDate(1);
  }
  const finalDate=maxDateV81(savingsEnd,b.latestPaidOff);
  return finalDate?dateTextV81(finalDate):(txt||"–");
}


function financingBindingStatusV91(i){
  const p=financingPlanV74(i);
  if(!p)return {has:false,all:false,any:false,parts:[]};

  const parts=[];

  (p.credits||[]).forEach(c=>{
    if(Math.max(0,Number(c?.amount)||0)>0){
      parts.push({
        type:"Kredit",
        name:String(c?.name||"Kredit"),
        binding:creditBindingV89(c,p)
      });
    }
  });

  (p.grants||[]).map(normalizedGrantV82).forEach(g=>{
    if(Math.max(0,Number(g.minValue)||0)>0 || Math.max(0,Number(g.maxValue)||0)>0){
      parts.push({
        type:"Förderkredit",
        name:String(g.name||"Förderkredit"),
        binding:g.bindingGrant===true
      });
    }
  });

  (p.subsidies||[]).map(normalizedSubsidyV89).forEach(g=>{
    if(Math.max(0,Number(g.minValue)||0)>0 || Math.max(0,Number(g.maxValue)||0)>0){
      parts.push({
        type:"Zuschuss",
        name:String(g.name||"Zuschuss"),
        binding:g.bindingSubsidy===true
      });
    }
  });

  return {
    has:parts.length>0,
    all:parts.length>0 && parts.every(x=>x.binding===true),
    any:parts.some(x=>x.binding===true),
    parts
  };
}

function financingBindingBadgeV91(i){
  const st=financingBindingStatusV91(i);
  if(!st.has){
    return '<span class="finance-bind-badge-v91 empty" title="Keine Finanzierung hinterlegt">–</span>';
  }

  const details=st.parts
    .map(x=>`${x.binding?"✓":"✗"} ${x.type}: ${x.name}`)
    .join(" · ");

  if(st.all){
    return `<span class="finance-bind-badge-v91 all" title="${escAttrV74(details)}"><span class="finance-bind-icon-v91">✓</span> rechtskräftig</span>`;
  }
  if(st.any){
    return `<span class="finance-bind-badge-v91 partial" title="${escAttrV74(details)}"><span class="finance-bind-icon-v91">◐</span> teilweise</span>`;
  }
  return `<span class="finance-bind-badge-v91 none" title="${escAttrV74(details)}"><span class="finance-bind-icon-v91">✗</span> nicht rechtskräftig</span>`;
}


function financingBindingActionIconV92(i){
  const st=financingBindingStatusV91(i);
  if(!st.has)return '';

  const details=st.parts
    .map(x=>`${x.binding?'✓':'✗'} ${x.type}: ${x.name}`)
    .join(' · ');

  const cls=st.all?'all':(st.any?'partial':'none');
  const icon=st.all?'✓':(st.any?'◐':'✗');
  const label=st.all?'Finanzierung vollständig rechtskräftig':(st.any?'Finanzierung teilweise rechtskräftig':'Finanzierung nicht rechtskräftig');

  return `<span class="finance-bind-action-v92 ${cls}" title="${escAttrV74(label+' · '+details)}" aria-label="${escAttrV74(label)}">${icon}</span>`;
}


let simulationSurplusV94=null;

function simulationSavingsDateV94(cumulative,saving){
  const now=new Date();now.setDate(1);
  const remaining=Math.max(0,Number(cumulative||0)-Math.max(0,Number(totalWealth())||0));
  if(remaining<=0)return now;
  saving=Math.max(0,Number(saving)||0);
  return saving>0?addMonthsV74(now,Math.ceil(remaining/saving)):null;
}
function simulationGoalForecastPlanV94(mode,saving){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const ix=mode==="max"?4:3;
  let cumulative=0;
  return rows.map((row,i)=>{
    const amount=Math.max(0,Number(row?.[ix])||0);
    const principal=bindingCreditAmountV81(i);
    const funding=bindingGrantAmountV82(i,amount,mode);
    const subsidy=bindingSubsidyAmountV89(i,amount,mode);
    const loan=principal+funding;
    cumulative+=Math.max(0,amount-Math.min(amount,loan+subsidy));
    const savingsDate=simulationSavingsDateV94(cumulative,saving);
    const paidOff=loan>0?bindingPaidOffDateV81(i,mode):null;
    if(loan>=amount&&amount>0)return paidOff;
    return loan>0?maxDateV81(savingsDate,paidOff):savingsDate;
  });
}
function simulationForecastWithGlobalRateV94(targetTotal,saving){
  normalizeGlobalGoalRateV66();
  const remaining=Math.max(0,(Number(targetTotal)||0)-Math.max(0,Number(totalWealth())||0));
  if(remaining<=0)return "bereits erreicht";
  saving=Math.max(0,Number(saving)||0);
  const rate=Math.max(0,Number(data.settings.globalGoalRateV66)||0);
  const rateMonths=globalRateMonthsV69();
  const combined=saving+(rateMonths>0?rate:0);
  let months=0;
  if(rateMonths>0&&combined>0){
    const first=combined*rateMonths;
    if(remaining<=first)months=Math.ceil(remaining/combined);
    else{
      if(saving<=0)return "–";
      months=rateMonths+Math.ceil((remaining-first)/saving);
    }
  }else{
    if(saving<=0)return "–";
    months=Math.ceil(remaining/saving);
  }
  const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+months);
  return d.toLocaleDateString("de-DE");
}
function simulationEndForecastV94(mode,saving){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const ix=mode==="max"?4:3;
  const total=rows.reduce((sum,row)=>sum+Math.max(0,Number(row?.[ix])||0),0);
  const b=bindingTotalsV81();
  const covered=mode==="max"?b.maxCovered:b.minCovered;
  const txt=simulationForecastWithGlobalRateV94(Math.max(0,total-covered),saving);
  let end=parseForecastDateV81(txt);
  if(txt==="bereits erreicht"){end=new Date();end.setDate(1)}
  return dateTextV81(maxDateV81(end,b.latestPaidOff));
}
function simulationFinancingTextV94(i){
  const row=data.priorityGoals?.[i], amount=Math.max(0,Number(row?.[3])||0);
  const c=bindingCreditAmountV81(i),g=bindingGrantAmountV82(i,amount,"min"),z=bindingSubsidyAmountV89(i,amount,"min");
  const x=[];if(c)x.push(`Kredit ${fmt(c)}`);if(g)x.push(`Förderkredit ${fmt(g)}`);if(z)x.push(`Zuschuss ${fmt(z)}`);
  return x.length?x.join(" · "):"–";
}
function renderSimulationV94(){
  const input=$("simulationSurplusV94");if(!input)return;
  const actual=Math.max(0,Number(avgSurplus())||0);
  if(simulationSurplusV94===null){simulationSurplusV94=actual;input.value=actual.toFixed(2)}
  const saving=Math.max(0,Number(simulationSurplusV94)||0);
  const mins=simulationGoalForecastPlanV94("min",saving),maxs=simulationGoalForecastPlanV94("max",saving);
  $("simulationSurplusResultV94").textContent=fmt(saving);
  $("simulationEndMinV94").textContent=simulationEndForecastV94("min",saving);
  $("simulationEndMaxV94").textContent=simulationEndForecastV94("max",saving);
  $("simulationBasisV94").textContent=`Aktueller echter Ø Monatsüberschuss: ${fmt(actual)} · verwendeter Simulationswert: ${fmt(saving)}.`;
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  $("simulationGoalsBodyV94").innerHTML=rows.map((r,i)=>{
    const fin=financingSummaryV74(i);
    return `<tr><td>${r[0]??""}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${r[3]==null?"–":fmt(r[3])}</td><td>${r[4]==null?"–":fmt(r[4])}</td><td>${simulationFinancingTextV94(i)}</td><td>${dateTextV81(mins[i])}</td><td>${dateTextV81(maxs[i])}</td><td>${fin.financeable||"–"}</td><td>${fin.paidOff||"–"}</td></tr>`;
  }).join("");
}
function bindSimulationV94(){
  const run=$("runSimulationV94"),reset=$("resetSimulationV94"),input=$("simulationSurplusV94");
  if(run)run.onclick=()=>{simulationSurplusV94=Math.max(0,Number(input?.value)||0);renderSimulationV94()};
  if(reset)reset.onclick=()=>{simulationSurplusV94=Math.max(0,Number(avgSurplus())||0);if(input)input.value=simulationSurplusV94.toFixed(2);renderSimulationV94()};
}

function renderGoals(){
  syncFirstGoal();
  normalizeGlobalGoalRateV66();
  renderGlobalGoalRateV66();

  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const wealth=Math.max(0,Number(totalWealth())||0);
  const monthlySaving=Math.max(0,Number(avgSurplus())||0);

  const normalForecasts=(()=>{
    let cumulativeMin=0;
    return rows.map(r=>{
      cumulativeMin+=Math.max(0,Number(r?.[3])||0);
      return forecastGoalAmountV64(Math.max(0,cumulativeMin-wealth),monthlySaving);
    });
  })();
  const effectiveMinV81=goalForecastPlanV81("min");
  const forecasts=rows.map((r,i)=>{
    return effectiveMinV81.useEffective[i]?dateTextV81(effectiveMinV81.dates[i]):normalForecasts[i];
  });

  const b=$("priorityGoalsBody");
  if(b)b.innerHTML=rows.map((r,i)=>`<tr>
    <td>${r[0]??""}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td>
    <td>${r[3]==null?"–":fmt(r[3])}</td><td>${r[4]==null?"–":fmt(r[4])}</td>
    <td>${r[5]==null?"–":fmt(r[5])}</td><td>${r[6]==null?"–":fmt(r[6])}</td>
    <td>${r[7]==null?"–":fmt(r[7])}</td><td>${r[8]==null?"–":fmt(r[8])}</td>
    <td>${pct(r[9])}</td><td>${pct(r[10])}</td><td>${r[11]==null?"–":fmt(r[11])}</td>
    <td>${forecasts[i]}</td>
    <td>${financingSummaryV74(i).financeable||""}</td>
    <td>${financingSummaryV74(i).paidOff||""}</td>
    <td class="goal-actions-v70">
      <button data-goal-up="${i}" ${i===0?"disabled":""} title="Nach oben">↑</button>
      <button data-goal-down="${i}" ${i===rows.length-1?"disabled":""} title="Nach unten">↓</button>
      <button data-edit-goal="${i}">Bearbeiten</button>
      ${financingBindingActionIconV92(i)}
      <button data-finance-goal="${i}">Finanzierung</button>
    </td>
  </tr>`).join("");

  const f=$("priorityGoalsFoot");
  if(f){
    const sums=[3,4,5,6,7,8,11].map(ix=>rows.reduce((s,r)=>s+Number(r?.[ix]||0),0));
    const totalMin=rows.reduce((s,r)=>s+Math.max(0,Number(r?.[3])||0),0);
    const totalMax=rows.reduce((s,r)=>s+Math.max(0,Number(r?.[4])||0),0);
    const bindingV79=bindingTotalsV81();
    const endMin=endForecastV81("min");
    const endMax=endForecastV81("max");

    f.innerHTML=`
      <tr class="total-row"><th colspan="3">Summe</th>
        ${sums.slice(0,6).map(x=>`<th>${fmt(x)}</th>`).join("")}
        <th>–</th><th>–</th><th>${fmt(sums[6])}</th><th>–</th><th></th><th></th><th></th>
      </tr>
      <tr class="goal-end-forecast-v64"><th colspan="12">Endprognose Min</th><th>${endMin}</th><th colspan="3"></th></tr>
      <tr class="goal-end-forecast-v64"><th colspan="12">Endprognose Max</th><th>${endMax}</th><th colspan="3"></th></tr>
      <tr class="goal-forecast-note-v64"><th colspan="16">Basis: Ø Monatsüberschuss ${fmt(monthlySaving)}${Number(data.settings.globalGoalRateV66)>0&&data.settings.globalGoalRateEndV66?` + Rate ${fmt(data.settings.globalGoalRateV66)} pro Monat bis ${data.settings.globalGoalRateEndV66} (= ${fmt(globalRateImpactV68())} zusätzlich berücksichtigt)`:""}. Die Zielbeträge selbst werden nicht verändert.${bindingV79.totalCredit>0?` Rechtskräftige Kredite: ${fmt(bindingV79.totalCredit)}. Rechtskräftige Förderkredite: ${fmt(bindingV79.totalGrantMin)} bezogen auf Min bzw. ${fmt(bindingV79.totalGrantMax)} bezogen auf Max. Rechtskräftige Zuschüsse: ${fmt(bindingV79.totalSubsidyMin)} bezogen auf Min bzw. ${fmt(bindingV79.totalSubsidyMax)} bezogen auf Max. Zusammen ersetzen sie ${fmt(bindingV79.minCovered)} der Min-Sparsumme bzw. ${fmt(bindingV79.maxCovered)} der Max-Sparsumme; nicht gedeckte Beträge bleiben vollständig in der Endprognose enthalten. Bei vollständiger Deckung ist die Prognose dieses Sparziels exakt das Kreditende. Alle folgenden Sparziele rechnen mit der um rechtskräftig gedeckte Beträge reduzierten kumulierten Sparsumme weiter. Die Endprognose enthält die vollständige Summe aller nicht durch rechtskräftige Kredite gedeckten Zielbeträge, die allgemeine Rate und endet nicht vor dem letzten rechtskräftigen Kredit.`:""}</th></tr>`;
  }

  renderDashboardSavingsGoalsV71();
}

const confirmedIncomeFixedCostsV55={
  "2026-05":-240.70,
  "2026-06":-215.70,
  "2026-07":-240.70,
  "2026-08":-215.70,
  "2026-09":-265.70,
  "2026-10":-247.20,
  "2026-11":-240.70,
  "2026-12":-215.70
};
function enforceConfirmedIncomeFixedCostsV55(){
  (data.incomeHistory||[]).forEach(r=>{
    if(Object.prototype.hasOwnProperty.call(confirmedIncomeFixedCostsV55,r.month)){
      r.costs=confirmedIncomeFixedCostsV55[r.month];
      r.total=Number(r.salary||0)+Number(r.bonus||0)+Number(r.tips||0)+Number(r.parents||0)+Number(r.costs||0);
    }
  });
}


function backupDateStampV57(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}


function trSavingsAssetV58(){
  return (data.assets||[]).find(a=>{
    const n=String(a.name||"").toLowerCase();
    return n.includes("trade republic") && (n.includes("tagesgeld") || n.includes("cash"));
  });
}
function averageMonthlySavingV58(){
  const inc=new Map((data.incomeHistory||[]).map(r=>[r.month,Number(r.total||0)]));
  const rows=(data.amexHistory||[]).filter(r=>inc.has(r.month));
  if(!rows.length) return 0;
  return rows.reduce((sum,r)=>sum+inc.get(r.month)-Math.abs(Number(r.expenses||0)),0)/rows.length;
}
function monthlyRateV58(){
  const a=trSavingsAssetV58();
  return Number(a?.rate||0)/100/12;
}
function projectBalanceMonthsV58(months){
  const a=trSavingsAssetV58();
  let balance=Number(a?.balance||0);
  const saving=Math.max(0,averageMonthlySavingV58());
  const r=monthlyRateV58();
  for(let i=0;i<months;i++){
    balance+=saving;
    balance*=1+r;
  }
  return balance;
}
function monthsToTargetV58(target){
  const a=trSavingsAssetV58();
  let balance=Number(a?.balance||0);
  if(balance>=target) return 0;
  const saving=Math.max(0,averageMonthlySavingV58());
  const r=monthlyRateV58();
  if(saving<=0 && r<=0) return Infinity;
  for(let m=1;m<=1200;m++){
    balance+=saving;
    balance*=1+r;
    if(balance>=target) return m;
  }
  return Infinity;
}
function addMonthsDateV58(months){
  const d=new Date();
  d.setMonth(d.getMonth()+months);
  return d.toLocaleDateString("de-DE");
}
function pctV58(v){
  return `${Number(v||0).toFixed(2).replace(".",",")} %`;
}
function renderInterestGoalsV58(){
  const body=$("interestGoalsBody");
  if(!body) return;
  const current=Number(trSavingsAssetV58()?.balance||0);
  const goals=interestGoalsV98();
  body.innerHTML=goals.map(([cent,target])=>{
    const progress=Math.min(100,current/target*100);
    const months=monthsToTargetV58(target);
    const date=months===0?"bereits erreicht":Number.isFinite(months)?addMonthsDateV58(months):"–";
    return `<tr>
      <td>${cent} Cent/Tag</td>
      <td>
        <div class="progress"><div class="progress-bar" style="width:${progress}%"></div></div>
        <small>${pctV58(progress)}</small>
      </td>
      <td>${date}</td>
      <td>${fmt(target)}</td>
      <td>${fmt(Math.max(0,target-current))}</td>
    </tr>`;
  }).join("");

  const next=goals.find(([,target])=>target>current);
  if(next){
    const [cent,target]=next;
    const months=monthsToTargetV58(target);
    set("nextInterestMilestone",`${cent} Cent pro Tag`);
    set("nextInterestMilestoneDetail",
      `${fmt(Math.max(0,target-current))} fehlen · ${Number.isFinite(months)?addMonthsDateV58(months):"keine Prognose"}`
    );
  }else{
    set("nextInterestMilestone","30 Cent pro Tag erreicht");
    set("nextInterestMilestoneDetail","Alle hinterlegten Zinsziele erreicht");
  }
}
function renderLongTermForecastV58(){
  const body=$("longTermForecastBody");
  if(!body) return;
  const a=trSavingsAssetV58();
  const annualRate=Number(a?.rate||0)/100;
  const rows=[[1,12],[3,36],[5,60],[10,120]];
  body.innerHTML=rows.map(([years,months])=>{
    const balance=projectBalanceMonthsV58(months);
    const monthInterest=balance*annualRate/365*31;
    return `<tr>
      <td>${years} ${years===1?"Jahr":"Jahre"}</td>
      <td>${fmt(balance)}</td>
      <td>${fmt(monthInterest)}</td>
    </tr>`;
  }).join("");
}


const SNAPSHOT_START_MONTH_V59="2026-08";
const WEALTH_T0_V59=2386.50;
const WEALTH_MILESTONES_V59=[5000,10000,25000,50000,100000];
const PASSIVE_MILESTONES_V59=[5,10,25,50,75,100];
function centGoalsV59(){return interestGoalsV98();}

function monthKeyV59(d=new Date()){
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
}
function monthsBetweenV59(fromYm,toYm){
  const [fy,fm]=fromYm.split("-").map(Number);
  const [ty,tm]=toYm.split("-").map(Number);
  return (ty-fy)*12+(tm-fm);
}
function ensureProgressStateV59(){
  if(!data.progressTrackingV59 || typeof data.progressTrackingV59!=="object" || Array.isArray(data.progressTrackingV59)){
    data.progressTrackingV59={baseline:null,snapshots:{},goalForecasts:{}};
  }
  const state=data.progressTrackingV59;
  if(!state.snapshots || typeof state.snapshots!=="object" || Array.isArray(state.snapshots)) state.snapshots={};
  if(!state.goalForecasts || typeof state.goalForecasts!=="object" || Array.isArray(state.goalForecasts)) state.goalForecasts={};
  if(!state.baseline || typeof state.baseline!=="object"){
    const monthsSinceT0=Math.max(1,monthsBetweenV59("2025-06",SNAPSHOT_START_MONTH_V59));
    const currentWealth=Number(typeof totalWealth==="function"?totalWealth():0);
    state.baseline={
      startMonth:SNAPSHOT_START_MONTH_V59,
      wealthAtStart:currentWealth,
      avgMonthlyGrowth:(currentWealth-WEALTH_T0_V59)/monthsSinceT0,
      t0:WEALTH_T0_V59
    };
  }
  return state;
}
function currentPassiveMonthlyV59(){
  if(typeof passive==="function") return Number(passive().monthly||0);
  if(typeof passiveDetails==="function") return Number(passiveDetails().monthly||0);
  return 0;
}
function currentFixedCoverageV59(){
  const p=typeof passive==="function"?passive():null;
  if(p && Number.isFinite(Number(p.coverage))) return Number(p.coverage);
  const monthly=typeof fixedMonthly==="function"?Number(fixedMonthly()||0):0;
  const passiveMonthly=currentPassiveMonthlyV59();
  return monthly?passiveMonthly/monthly*100:0;
}
function currentWealthV59(){
  return Number(typeof totalWealth==="function"?totalWealth():0);
}
function currentSavingGoalV59(){
  const rows=(data.priorityGoals||data.goals||[]);
  return rows && rows.length ? rows[0] : null;
}
function savingsGoalInfoV59(){
  const r=currentSavingGoalV59();
  if(!r) return null;
  // array format from existing master data
  if(Array.isArray(r)){
    return {
      name:`${r[1]||""}${r[2]?" – "+r[2]:""}`,
      min:Number(r[3]||0),
      available:Number(r[11]||currentWealthV59())
    };
  }
  return {
    name:r.name||r.title||r.subcategory||"Sparziel",
    min:Number(r.min||r.targetMin||r.target||0),
    available:Number(r.available||currentWealthV59())
  };
}
function forecastDateForCapitalTargetV59(target,currentCapital=null){
  const current=currentCapital==null?Number(trSavingsAssetV58()?.balance||0):Number(currentCapital||0);
  if(current>=target) return new Date();
  const monthlySaving=Math.max(0,typeof averageMonthlySavingV58==="function"?averageMonthlySavingV58():0);
  const monthlyRate=typeof monthlyRateV58==="function"?monthlyRateV58():0;
  if(monthlySaving<=0 && monthlyRate<=0) return null;
  let bal=current;
  for(let m=1;m<=1200;m++){
    bal+=monthlySaving;
    bal*=1+monthlyRate;
    if(bal>=target){
      const d=new Date();
      d.setMonth(d.getMonth()+m);
      return d;
    }
  }
  return null;
}
function forecastDateForWealthTargetV59(target){
  const current=currentWealthV59();
  if(current>=target) return new Date();
  const state=ensureProgressStateV59();
  const monthly=Math.max(0,Number(state.baseline?.avgMonthlyGrowth||0));
  if(monthly<=0) return null;
  const months=Math.ceil((target-current)/monthly);
  const d=new Date();
  d.setMonth(d.getMonth()+months);
  return d;
}
function forecastDateForPassiveCoverageV59(targetPct){
  const monthlyFixed=typeof fixedMonthly==="function"?Number(fixedMonthly()||0):0;
  const tr=trSavingsAssetV58?.();
  const annualRate=Number(tr?.rate||0)/100;
  const currentDiv=typeof dividendMonthly==="function"?Number(dividendMonthly()||0):0;
  const targetPassive=monthlyFixed*targetPct/100;
  if(targetPassive<=currentPassiveMonthlyV59()) return new Date();
  const neededInterest=Math.max(0,targetPassive-currentDiv);
  if(annualRate<=0) return null;
  const targetCapital=neededInterest*12/annualRate;
  return forecastDateForCapitalTargetV59(targetCapital,Number(tr?.balance||0));
}
function fmtDateV59(d){
  return d?d.toLocaleDateString("de-DE"):"–";
}
function diffDaysV59(a,b){
  if(!a||!b) return null;
  return Math.round((a-b)/86400000);
}
function humanTimeGainV59(days){
  if(days==null) return "–";
  const abs=Math.abs(days);
  if(abs<31) return `${days<0?"▲":"▼"} ${abs} Tage ${days<0?"schneller":"langsamer"}`;
  const months=Math.round(abs/30.4375);
  if(months<12) return `${days<0?"▲":"▼"} ${months} Mon. ${days<0?"schneller":"langsamer"}`;
  const years=Math.floor(months/12), rest=months%12;
  return `${days<0?"▲":"▼"} ${years} J.${rest?` ${rest} Mon.`:""} ${days<0?"schneller":"langsamer"}`;
}
function buildSnapshotV61(){
  const ym=monthKeyV59();
  const tr=Number(trSavingsAssetV58?.()?.balance||0);
  const wealth=currentWealthV59();
  const coverage=currentFixedCoverageV59();
  const nextWealth=WEALTH_MILESTONES_V59.find(x=>x>wealth)||WEALTH_MILESTONES_V59.at(-1);
  const nextPassive=PASSIVE_MILESTONES_V59.find(x=>x>coverage)||PASSIVE_MILESTONES_V59.at(-1);
  const centGoals=centGoalsV59();
  const nextCent=centGoals.find(([,target])=>target>tr+1e-8)||centGoals.at(-1)||[0,Infinity];
  const sg=savingsGoalInfoV59();
  return {
    month:ym,
    wealth,
    passiveMonthly:currentPassiveMonthlyV59(),
    fixedCoverage:coverage,
    trBalance:tr,
    forecasts:{
      wealth:forecastDateForWealthTargetV59(nextWealth)?.toISOString()||null,
      passive:forecastDateForPassiveCoverageV59(nextPassive)?.toISOString()||null,
      cent:forecastDateForCapitalTargetV59(nextCent[1],tr)?.toISOString()||null,
      savings:sg?.min?forecastDateForWealthTargetV59(sg.min)?.toISOString()||null:null
    },
    targets:{wealth:nextWealth,passive:nextPassive,cent:nextCent[0]},
    savingsOverviewV93:savingsOverviewSnapshotV93(),
    savingsOverviewV97:savingsOverviewSnapshotV97(),
    savingsOverviewV100:savingsOverviewSnapshotV100()
  };
}
function registerGoalFirstForecastsV61(snapshot){
  const state=ensureProgressStateV59();
  const pairs={
    [`wealth-${snapshot.targets.wealth}`]:snapshot.forecasts.wealth,
    [`passive-${snapshot.targets.passive}`]:snapshot.forecasts.passive,
    [`cent-${snapshot.targets.cent}`]:snapshot.forecasts.cent,
    "savings-0":snapshot.forecasts.savings
  };
  Object.entries(pairs).forEach(([k,v])=>{
    if(v && !state.goalForecasts[k]) state.goalForecasts[k]={first:v,firstMonth:snapshot.month};
  });
}
function ensureInitialAugustSnapshotV61(){
  const state=ensureProgressStateV59();
  if(monthKeyV59()===SNAPSHOT_START_MONTH_V59 && !state.snapshots[SNAPSHOT_START_MONTH_V59]){
    const snap=buildSnapshotV61();
    state.snapshots[SNAPSHOT_START_MONTH_V59]=snap;
    registerGoalFirstForecastsV61(snap);
    registerSavingsFirstForecastsV93(snap);
    localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
  }
}
function captureMonthlySnapshotV59(){
  ensureInitialAugustSnapshotV61();
}
function captureSnapshotOnDataChangeV61(){
  const ym=monthKeyV59();
  if(ym<SNAPSHOT_START_MONTH_V59) return;
  const state=ensureProgressStateV59();

  if(state.snapshots[ym]){
    // Existing historical fields are never overwritten.
    if(!state.snapshots[ym].savingsOverviewV93){
      state.snapshots[ym].savingsOverviewV93=savingsOverviewSnapshotV93();
      registerSavingsFirstForecastsV93(state.snapshots[ym]);
    }
    // V97 starts a clean, trustworthy forecast-history series. Old V93-V96
    // comparison values are not migrated because some were linked to the
    // wrong goal/index.
    if(!state.snapshots[ym].savingsOverviewV97){
      state.snapshots[ym].savingsOverviewV97=savingsOverviewSnapshotV97();
    }
    if(!state.snapshots[ym].savingsOverviewV100){
      state.snapshots[ym].savingsOverviewV100=savingsOverviewSnapshotV100();
    }
    return;
  }

  const snap=buildSnapshotV61();
  state.snapshots[ym]=snap;
  registerGoalFirstForecastsV61(snap);
  registerSavingsFirstForecastsV93(snap);
}
function previousSnapshotV59(){
  const state=ensureProgressStateV59();
  const keys=Object.keys(state.snapshots).sort();
  const current=monthKeyV59();
  const prevKeys=keys.filter(k=>k<current);
  return prevKeys.length?state.snapshots[prevKeys.at(-1)]:null;
}
function baselineExpectedWealthTodayV59(){
  const state=ensureProgressStateV59();
  const base=state.baseline;
  const months=Math.max(0,monthsBetweenV59(base.startMonth,monthKeyV59()));
  return Number(base.wealthAtStart||0)+Number(base.avgMonthlyGrowth||0)*months;
}
function forecastMetaV59(kind,key,currentDate){
  const state=ensureProgressStateV59();
  const first=state.goalForecasts[key]?.first?new Date(state.goalForecasts[key].first):null;
  const prev=previousSnapshotV59();
  const targetMatches=kind==="wealth"
    ? Number(prev?.targets?.wealth)===Number(key.split("-")[1])
    : kind==="passive"
      ? Number(prev?.targets?.passive)===Number(key.split("-")[1])
      : kind==="cent"
        ? Number(prev?.targets?.cent)===Number(key.split("-")[1])
        : false;
  const isPreviousCalendarMonth=prev?.month===(()=>{
    const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
  })();
  const prevDate=targetMatches&&isPreviousCalendarMonth&&prev?.forecasts?.[kind]
    ?new Date(prev.forecasts[kind]):null;
  const firstDiff=first&&currentDate?diffDaysV59(currentDate,first):null;
  const prevDiff=prevDate&&currentDate?diffDaysV59(currentDate,prevDate):null;
  const firstText=firstDiff==null||firstDiff===0?"":` · seit erster Prognose ${humanTimeGainV59(firstDiff)}`;
  const prevText=prevDiff==null||prevDiff===0?"":` · ${humanTimeGainV59(prevDiff)} als letzter Monatsstand`;
  return `${firstText}${prevText}`;
}
// V111: Identical, target-specific forecast details in milestones and dashboard.
function wealthMilestoneForecastMetaV111(target,forecast){
  const state=ensureProgressStateV59();
  const firstRaw=state.goalForecasts?.[`wealth-${target}`]?.first;
  const first=firstRaw?new Date(firstRaw):null;
  let result=`Aktuelle Prognose: ${fmtDateV59(forecast)}`;
  if(first&&!Number.isNaN(first.getTime())){
    result+=` · Erste Prognose: ${fmtDateV59(first)}`;
    const diff=forecast?diffDaysV59(forecast,first):null;
    if(diff!==null&&diff!==0)result+=` · ${humanTimeGainV59(diff)}`;
  }
  const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);
  const previousMonth=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
  const snap=state.snapshots?.[previousMonth];
  if(snap&&Number(snap.targets?.wealth)===Number(target)&&snap.forecasts?.wealth&&forecast){
    const prevDate=new Date(snap.forecasts.wealth);
    if(!Number.isNaN(prevDate.getTime())){
      const diff=diffDaysV59(forecast,prevDate);
      if(diff!==null&&diff!==0)result+=` · ${humanTimeGainV59(diff)} vs. letzter Stand dieses Ziels`;
    }
  }
  return result;
}
function renderProgressV59(){
  captureMonthlySnapshotV59();
  const state=ensureProgressStateV59();
  const prev=previousSnapshotV59();
  const wealth=currentWealthV59();
  const passiveMonthly=currentPassiveMonthlyV59();
  const tr=Number(trSavingsAssetV58?.()?.balance||0);
  const coverage=currentFixedCoverageV59();

  const wealthDelta=prev?wealth-Number(prev.wealth||0):null;
  const passiveDelta=prev?passiveMonthly-Number(prev.passiveMonthly||0):null;

  set("monthlyProgressHeadlineV59",prev?`Vergleich mit ${monthLabel(prev.month)}`:"Erster Monatsstand: August 2026");
  set("deltaWealthV59",wealthDelta==null?`${fmt(wealth)} · noch kein Vormonatsvergleich`:`${wealthDelta>=0?"+":""}${fmt(wealthDelta)}`);
  set("deltaPassiveV59",passiveDelta==null?`${fmt(passiveMonthly)} · noch kein Vormonatsvergleich`:`${passiveDelta>=0?"+":""}${fmt(passiveDelta)}`);

  const nextWealth=WEALTH_MILESTONES_V59.find(x=>x>wealth)||WEALTH_MILESTONES_V59.at(-1);
  const wealthDate=forecastDateForWealthTargetV59(nextWealth);
  set("nextWealthMilestoneV59",fmt(nextWealth));
  set("nextWealthMilestoneMetaV59",`${(wealth/nextWealth*100).toFixed(2).replace(".",",")} % · ${fmtDateV59(wealthDate)} · ${wealthMilestoneForecastMetaV111(nextWealth,wealthDate)}`);

  const nextPassive=PASSIVE_MILESTONES_V59.find(x=>x>coverage)||PASSIVE_MILESTONES_V59.at(-1);
  const passiveDate=forecastDateForPassiveCoverageV59(nextPassive);
  set("nextPassiveMilestoneV59",`${nextPassive} % der Fixkosten`);
  set("nextPassiveMilestoneMetaV59",`${coverage.toFixed(2).replace(".",",")} % aktuell · ${fmtDateV59(passiveDate)}${forecastMetaV59("passive",`passive-${nextPassive}`,passiveDate)}`);

  const centGoals=centGoalsV59();
  const nextCent=centGoals.find(([,target])=>target>tr+1e-8)||centGoals.at(-1)||[0,Infinity];
  const centDate=Number.isFinite(nextCent[1])?forecastDateForCapitalTargetV59(nextCent[1],tr):null;
  set("nextCentGoalV59",nextCent[0]? `${nextCent[0]} Cent/Tag`:"–");
  // V113: Show exactly the same cent-goal forecast and first saved forecast as in Passiv.
  // Do not create a separate dashboard forecast or compare unrelated cent targets.
  const centReached=reachedInterestCentV105(nextCent[0]);
  const centForecastInfo=interestGoalForecastTextV105(nextCent[0],nextCent[1],tr,centReached);
  if(!centGoals.length)set("nextCentGoalMetaV59","Kein positiver TR-Zinssatz");
  else if(centReached)set("nextCentGoalMetaV59","Alle hinterlegten Zinsziele erreicht");
  else set("nextCentGoalMetaV59",`${fmt(Math.max(0,nextCent[1]-tr))} fehlen · ${centForecastInfo}`);

  const sg=savingsGoalInfoV59();
  if(sg){
    const savingsDate=forecastDateForWealthTargetV59(sg.min);
    set("nextSavingsGoalV59",sg.name);
    set("nextSavingsGoalMetaV59",`${fmt(Math.max(0,sg.min-sg.available))} fehlen · ${fmtDateV59(savingsDate)}${forecastMetaV59("savings","savings-0",savingsDate)}`);
  }

  const expected=baselineExpectedWealthTodayV59();
  const lead=wealth-expected;
  set("baselineExpectedWealthV59",fmt(expected));
  set("actualWealthV59",fmt(wealth));
  set("wealthLeadV59",`${lead>=0?"+":""}${fmt(lead)}`);
  set("baselineMonthlyGrowthV59",fmt(state.baseline.avgMonthlyGrowth));
}


function renderVisibleForecastHistoryV60(){
  const state=ensureProgressStateV59();
  const prev=previousSnapshotV59();
  const wealth=currentWealthV59();
  const tr=Number(trSavingsAssetV58?.()?.balance||0);
  const coverage=currentFixedCoverageV59();

  // V109: One independent history per wealth milestone.
  // Reached dates come from an actual stored monthly wealth snapshot, never "today".
  const wealthTargets=WEALTH_MILESTONES_V59;
  const milestoneRoot=$("milestoneList");
  if(milestoneRoot){
    const snaps=Object.values(state.snapshots||{})
      .filter(s=>s&&/^\\d{4}-\\d{2}$/.test(s.month||""))
      .sort((a,b)=>a.month.localeCompare(b.month));
    [...milestoneRoot.children].forEach((item,i)=>{
      const target=wealthTargets[i];
      if(!target)return;
      const key=`wealth-${target}`;
      const reached=wealth>=target;
      const stored=state.milestoneReachedV109?.[key];
      const achievedDate=stored?.date || null;
      const forecast=reached?null:forecastDateForWealthTargetV59(target);
      const label=reached
        ? `${achievedDate?`Erreicht am ${formatReachedDateV110(achievedDate)}`:"Erreicht · Datum wird beim nächsten Speichern erfasst"}${state.goalForecasts[key]?.first?` · Erste Prognose: ${fmtDateV59(new Date(state.goalForecasts[key].first))}`:""}`
        : wealthMilestoneForecastMetaV111(target,forecast);
      const span=item.querySelector("span");
      if(span)span.textContent=`${pct(wealth/target*100)} · ${reached?(achievedDate?`erreicht am ${formatReachedDateV110(achievedDate)}`:"erreicht"):fmtDateV59(forecast)}`;
      let info=item.querySelector(".forecast-history-v60");
      if(!info){
        info=document.createElement("small");
        info.className="forecast-history-v60";
        item.appendChild(info);
      }
      info.textContent=label;
    });
  }

  // V105: Zinsziele are rendered directly by renderInterestGoalsV51; never overwrite actual dates.

  // Sparziel 1: visible forecast note in first row.
  const goalBody=$("priorityGoalsBody");
  const sg=savingsGoalInfoV59();
  if(goalBody && sg && goalBody.rows?.length){
    const row=goalBody.rows[0];
    const currentDate=forecastDateForWealthTargetV59(sg.min);
    const first=state.goalForecasts["savings-0"]?.first?new Date(state.goalForecasts["savings-0"].first):null;
    const prevDate=prev?.forecasts?.savings?new Date(prev.forecasts.savings):null;
    let note=row.querySelector(".forecast-history-v60");
    if(!note){
      const td=document.createElement("td");
      td.className="forecast-history-cell-v60";
      note=document.createElement("small");
      note.className="forecast-history-v60";
      td.appendChild(note);
      row.appendChild(td);
    }
    let text=`Prognose: ${fmtDateV59(currentDate)}`;
    if(first){const d=diffDaysV59(currentDate,first);text+=` · erste: ${fmtDateV59(first)}${d===0?"":` · ${humanTimeGainV59(d)}`}`;}
    if(prevDate) text+=` · ${humanTimeGainV59(diffDaysV59(currentDate,prevDate))} vs. letzter Monat`;
    note.textContent=text;
  }
}


function nextMissingAmexMonthV62(){
  const rows=(data.amexHistory||[]).slice().sort((a,b)=>a.month.localeCompare(b.month));
  const now=monthKeyV59();
  if(!rows.some(x=>x.month===now)) return now;
  const last=rows.at(-1)?.month||now;
  const [y,m]=last.split("-").map(Number);
  const d=new Date(y,m,1);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
}
function addAmexMonthV62(){
  const suggested=nextMissingAmexMonthV62();
  modal(`<h2>AMEX-Monat hinzufügen</h2>
    <label>Monat<input id="newAmexMonthV62" type="month" value="${suggested}"></label>
    <label>AMEX-Betrag<input id="newAmexAmountV62" type="number" step="0.01" min="0"></label>
    <div class="inline-actions">
      <button id="saveNewAmexV62" type="button">Speichern</button>
      <button id="cancelNewAmexV62" type="button">Abbrechen</button>
    </div>`);
  $("saveNewAmexV62").onclick=()=>{
    const month=$("newAmexMonthV62").value;
    const amount=Math.abs(Number($("newAmexAmountV62").value)||0);
    if(!month)return;
    if((data.amexHistory||[]).some(x=>x.month===month)){
      alert("Für diesen Monat gibt es bereits einen AMEX-Eintrag. Bitte bearbeite den vorhandenen Monat.");
      return;
    }
    data.amexHistory.push({month,expenses:-amount});
    data.amexHistory.sort((a,b)=>a.month.localeCompare(b.month));
    closeModal();
    save();
  };
  $("cancelNewAmexV62").onclick=closeModal;
}


function bindingTotalsThroughGoalV93(lastIndex,mode="min"){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const last=Math.min(Math.max(0,Number(lastIndex)||0),Math.max(0,rows.length-1));
  let covered=0,latestPaidOff=null;

  for(let i=0;i<=last;i++){
    const row=rows[i];
    const amount=Math.max(0,Number(row?.[mode==="max"?4:3])||0);
    const principal=bindingCreditAmountV81(i);
    const grant=bindingGrantAmountV82(i,amount,mode);
    const subsidy=bindingSubsidyAmountV89(i,amount,mode);
    covered+=Math.min(amount,principal+grant+subsidy);

    if(principal+grant>0){
      latestPaidOff=maxDateV81(latestPaidOff,bindingPaidOffDateV81(i,mode));
    }
  }
  return {covered,latestPaidOff};
}

function forecastThroughGoalV93(lastIndex,mode="min",comparisonV102=null){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  if(!rows.length)return "–";
  const last=Math.min(Math.max(0,Number(lastIndex)||0),rows.length-1);
  const ix=mode==="max"?4:3;
  let total=0;
  for(let i=0;i<=last;i++) total+=Math.max(0,Number(rows[i]?.[ix])||0);

  const b=bindingTotalsThroughGoalV93(last,mode);
  const remainingTarget=Math.max(0,total-b.covered);
  const txt=forecastWithGlobalRateV66(remainingTarget,comparisonV102);
  let savingsEnd=parseForecastDateV81(txt);
  if(txt==="bereits erreicht"){
    savingsEnd=new Date();
    savingsEnd.setDate(1);
  }
  const finalDate=maxDateV81(savingsEnd,b.latestPaidOff);
  return finalDate?dateTextV81(finalDate):(txt||"–");
}

function forecastIsoFromTextV93(text){
  const d=parseForecastDateV81(text);
  return d?d.toISOString():null;
}



function savingsComparisonInputsV100(){
  return {
    wealth:Math.max(0,Number(totalWealth())||0),
    monthlySurplus:Math.max(0,Number(avgSurplus())||0),
    globalRate:Math.max(0,Number(data.settings?.globalGoalRateV66)||0),
    globalRateEnd:String(data.settings?.globalGoalRateEndV66||""),
    rateMonths:globalRateMonthsV69()
  };
}

function forecastDateFromRemainingV100(remaining,monthlySurplus){
  remaining=Math.max(0,Number(remaining)||0);
  monthlySurplus=Math.max(0,Number(monthlySurplus)||0);
  if(remaining<=0){const d=new Date();d.setDate(1);return d}
  if(monthlySurplus<=0)return null;
  const d=new Date();d.setDate(1);
  d.setMonth(d.getMonth()+Math.ceil(remaining/monthlySurplus));
  return d;
}

function comparableForecastV102(kind,key,inputs){
  if(!inputs || !Number.isFinite(Number(inputs.wealth))
      || !Number.isFinite(Number(inputs.monthlySurplus))
      || !Number.isFinite(Number(inputs.rateMonths)))return null;
  let txt;
  if(kind==="total-min")txt=endForecastV81("min",inputs);
  else if(kind==="total-max")txt=endForecastV81("max",inputs);
  else{
    const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
    const index=rows.findIndex(r=>String(goalFingerprintV81(r))===key);
    if(index<0)return null;
    txt=forecastThroughGoalV93(index,kind==="through-max"?"max":"min",inputs);
  }
  return parseForecastDateV81(txt);
}

function forecastChangePartsV100(kind,key,currentText,oldActualIso,oldTarget,currentTarget,oldInputs){
  const current=parseForecastDateV81(currentText);
  const oldActual=oldActualIso?new Date(oldActualIso):null;
  if(!current || !oldActual || !oldInputs)return null;

  // Recalculate the old financial position using TODAY'S target total.
  // Difference current vs this date = financial progress under equal conditions.
  const oldComparable=comparableForecastV102(kind,key,oldInputs);
  const financialDays=oldComparable?diffDaysV59(current,oldComparable):null;

  // Overall change uses the actual historical forecast, including target changes.
  const overallDays=diffDaysV59(current,oldActual);
  const targetDelta=(Number(currentTarget)||0)-(Number(oldTarget)||0);

  return {financialDays,overallDays,targetDelta};
}

function targetDeltaTextV100(delta){
  delta=Number(delta)||0;
  if(Math.abs(delta)<0.005)return "Zielsumme unverändert";
  return `Zielsumme ${delta>0?"+":"−"}${fmt(Math.abs(delta))}`;
}

function safeRichSavingsForecastMetaV101(kind,key,currentText,currentTarget){
  try{return richSavingsForecastMetaV100(kind,key,currentText,currentTarget)}
  catch(e){console.error("Sparziel-Prognosenvergleich",e);return "Vergleich wird ab Version 101 neu aufgebaut"}
}

function richSavingsForecastMetaV100(kind,key,currentText,currentTarget){
  const state=ensureProgressStateV59();
  const currentMonth=monthKeyV59();
  const months=Object.keys(state.snapshots||{}).sort();

  const extract=(snap)=>{
    const o=snap?.savingsOverviewV100;
    if(!o)return null;
    if(kind==="total-min")return {iso:o.endMin,target:o.totalMin,inputs:o.inputs};
    if(kind==="total-max")return {iso:o.endMax,target:o.totalMax,inputs:o.inputs};
    const item=(o.through||[]).find(x=>x?.key===key);
    if(!item)return null;
    return kind==="through-min"
      ?{iso:item.min,target:item.cumulativeMin,inputs:o.inputs}
      :{iso:item.max,target:item.cumulativeMax,inputs:o.inputs};
  };

  const historical=months.filter(m=>m<currentMonth).map(m=>({month:m,s:state.snapshots[m]}));
  const first=historical.map(x=>({month:x.month,v:extract(x.s)})).find(x=>x.v?.iso&&x.v?.inputs);
  const prev=[...historical].reverse().map(x=>({month:x.month,v:extract(x.s)})).find(x=>x.v?.iso&&x.v?.inputs);

  const parts=[];
  if(first){
    const c=forecastChangePartsV100(kind,key,currentText,first.v.iso,first.v.target,currentTarget,{...first.v.inputs,snapshotMonth:first.month});
    if(c){
      if(c.financialDays!=null)parts.push(c.financialDays===0?"Finanzentwicklung (gleiche Ziele/Finanzierungen) seit erster Vergleichsbasis: unverändert":`Finanzentwicklung (gleiche Ziele/Finanzierungen) seit erster Vergleichsbasis: ${humanTimeGainV59(c.financialDays)}`);
      parts.push(c.overallDays===0?"Gesamtprognose seit erster Vergleichsbasis: unverändert":`Gesamtprognose seit erster Vergleichsbasis: ${humanTimeGainV59(c.overallDays)}`);
      parts.push(targetDeltaTextV100(c.targetDelta));
    }
  }else{
    parts.push("erste Vergleichsbasis wird mit diesem Monatsstand angelegt");
  }

  if(prev && (!first || prev.month!==first.month)){
    const c=forecastChangePartsV100(kind,key,currentText,prev.v.iso,prev.v.target,currentTarget,{...prev.v.inputs,snapshotMonth:prev.month});
    if(c){
      if(c.financialDays!=null)parts.push(c.financialDays===0?"Finanzentwicklung (gleiche Ziele/Finanzierungen) seit letztem Monatsstand: unverändert":`Finanzentwicklung (gleiche Ziele/Finanzierungen) seit letztem Monatsstand: ${humanTimeGainV59(c.financialDays)}`);
      parts.push(c.overallDays===0?"Gesamtprognose seit letztem Monatsstand: unverändert":`Gesamtprognose seit letztem Monatsstand: ${humanTimeGainV59(c.overallDays)}`);
      parts.push(`seit letztem Monatsstand ${targetDeltaTextV100(c.targetDelta).toLowerCase()}`);
    }
  }else if(prev){
    parts.push("erste Vergleichsbasis entspricht dem letzten vergleichbaren Monatsstand");
  }else{
    parts.push("noch kein früherer V100-Monatsstand für den Vergleich");
  }
  return parts.join(" · ");
}

function savingsOverviewSnapshotV100(){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const base=savingsOverviewSnapshotV97();
  let cumulativeMin=0,cumulativeMax=0;
  const through=rows.map((r,i)=>{
    cumulativeMin+=Math.max(0,Number(r?.[3])||0);
    cumulativeMax+=Math.max(0,Number(r?.[4])||0);
    return {
      key:String(goalFingerprintV81(r)||`goal-${i}`),
      cumulativeMin,cumulativeMax,
      min:forecastIsoFromTextV93(forecastThroughGoalV93(i,"min")),
      max:forecastIsoFromTextV93(forecastThroughGoalV93(i,"max"))
    };
  });
  return {
    calcVersion:100,
    totalMin:base.totalMin,totalMax:base.totalMax,
    endMin:base.endMin,endMax:base.endMax,
    inputs:savingsComparisonInputsV100(),
    through
  };
}

function savingsOverviewSnapshotV97(){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const wealth=Math.max(0,Number(totalWealth())||0);
  const totalMin=rows.reduce((x,r)=>x+Math.max(0,Number(r?.[3])||0),0);
  const totalMax=rows.reduce((x,r)=>x+Math.max(0,Number(r?.[4])||0),0);

  let cumulativeMin=0,cumulativeMax=0;
  const through=rows.map((r,i)=>{
    cumulativeMin+=Math.max(0,Number(r?.[3])||0);
    cumulativeMax+=Math.max(0,Number(r?.[4])||0);
    return {
      key:String(goalFingerprintV81(r)||`goal-${i}`),
      cumulativeMin,
      cumulativeMax,
      min:forecastIsoFromTextV93(forecastThroughGoalV93(i,"min")),
      max:forecastIsoFromTextV93(forecastThroughGoalV93(i,"max"))
    };
  });

  return {
    calcVersion:97,
    totalMin,
    totalMax,
    minPct:totalMin>0?wealth/totalMin*100:0,
    maxPct:totalMax>0?wealth/totalMax*100:0,
    endMin:forecastIsoFromTextV93(endForecastV81("min")),
    endMax:forecastIsoFromTextV93(endForecastV81("max")),
    through
  };
}

function savingsSnapshotHistoryV97(){
  const state=ensureProgressStateV59();
  return Object.keys(state.snapshots||{})
    .sort()
    .map(month=>state.snapshots[month])
    .filter(s=>s?.savingsOverviewV97?.calcVersion===97);
}

function firstSavingsForecastV97(kind,key,currentIso){
  const history=savingsSnapshotHistoryV97();
  for(const snap of history){
    const o=snap.savingsOverviewV97;
    if(kind==="total-min" && o.endMin)return o.endMin;
    if(kind==="total-max" && o.endMax)return o.endMax;
    if(kind==="through-min" || kind==="through-max"){
      const item=(o.through||[]).find(x=>x?.key===key);
      const v=kind==="through-min"?item?.min:item?.max;
      if(v)return v;
    }
  }
  // No trustworthy V97 baseline exists yet. The current correct forecast
  // becomes the baseline instead of reusing corrupted V93-V96 history.
  return currentIso||null;
}

function previousSavingsForecastV97(kind,key){
  const state=ensureProgressStateV59();
  const current=monthKeyV59();
  const months=Object.keys(state.snapshots||{}).sort().filter(m=>m<current).reverse();

  for(const month of months){
    const o=state.snapshots[month]?.savingsOverviewV97;
    if(!o || o.calcVersion!==97)continue;

    if(kind==="total-min" && o.endMin)return o.endMin;
    if(kind==="total-max" && o.endMax)return o.endMax;
    if(kind==="through-min" || kind==="through-max"){
      const item=(o.through||[]).find(x=>x?.key===key);
      const v=kind==="through-min"?item?.min:item?.max;
      if(v)return v;
    }
  }
  return null;
}

function savingsForecastMetaV97(kind,key,currentText){
  const current=parseForecastDateV81(currentText);
  if(!current)return "–";

  const currentIso=current.toISOString();
  const firstIso=firstSavingsForecastV97(kind,key,currentIso);
  const prevIso=previousSavingsForecastV97(kind,key);

  const first=firstIso?new Date(firstIso):null;
  const prev=prevIso?new Date(prevIso):null;
  const bits=[];

  if(first){
    const d=diffDaysV59(current,first);
    bits.push(d===0
      ?"seit erster korrekter Prognose unverändert"
      :`seit erster korrekter Prognose ${humanTimeGainV59(d)}`);
  }

  if(prev){
    const d=diffDaysV59(current,prev);
    bits.push(d===0
      ?"unverändert zum letzten Monatsstand"
      :`${humanTimeGainV59(d)} als letzter Monatsstand`);
  }else{
    bits.push("kein vergleichbarer Prognosewert im letzten Monatsstand");
  }

  return bits.join(" · ");
}


function ensureCurrentSavingsTrackingV100(){
  const state=ensureProgressStateV59();
  const current=state.snapshots?.[monthKeyV59()];
  if(current && !current.savingsOverviewV100){
    current.savingsOverviewV100=savingsOverviewSnapshotV100();
  }
}

function ensureCurrentSavingsTrackingV97(){
  const state=ensureProgressStateV59();
  const current=state.snapshots?.[monthKeyV59()];
  if(current && !current.savingsOverviewV97){
    // In-memory enrichment only. It is persisted on the next explicit save,
    // preserving the rule that startup must not rewrite the main data store.
    current.savingsOverviewV97=savingsOverviewSnapshotV97();
  }
}

function savingsOverviewSnapshotV93(){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const wealth=Math.max(0,Number(totalWealth())||0);
  const totalMin=rows.reduce((x,r)=>x+Math.max(0,Number(r?.[3])||0),0);
  const totalMax=rows.reduce((x,r)=>x+Math.max(0,Number(r?.[4])||0),0);
  const through=rows.map((r,i)=>({
    key:String(goalFingerprintV81(r)||`goal-${i}`),
    min:forecastIsoFromTextV93(forecastThroughGoalV93(i,"min")),
    max:forecastIsoFromTextV93(forecastThroughGoalV93(i,"max"))
  }));
  return {
    totalMin,
    totalMax,
    minPct:totalMin>0?wealth/totalMin*100:0,
    maxPct:totalMax>0?wealth/totalMax*100:0,
    endMin:forecastIsoFromTextV93(endForecastV81("min")),
    endMax:forecastIsoFromTextV93(endForecastV81("max")),
    through
  };
}

function registerSavingsFirstForecastsV93(snapshot){
  const overview=snapshot?.savingsOverviewV93;
  if(!overview)return;
  const state=ensureProgressStateV59();
  const month=snapshot.month||monthKeyV59();

  const pairs=[
    ["savings-total-min-v93",overview.endMin],
    ["savings-total-max-v93",overview.endMax]
  ];
  (overview.through||[]).forEach(x=>{
    pairs.push([`savings-through-${x.key}-min-v93`,x.min]);
    pairs.push([`savings-through-${x.key}-max-v93`,x.max]);
  });
  pairs.forEach(([k,v])=>{
    if(v && !state.goalForecasts[k])state.goalForecasts[k]={first:v,firstMonth:month};
  });
}

function selectedDashboardGoalIndexV93(){
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  if(!rows.length)return 0;
  const raw=Number(data.settings?.dashboardGoalForecastIndexV93);
  return Number.isInteger(raw)&&raw>=0&&raw<rows.length?raw:0;
}

function dashboardGoalKeyV93(i){
  const r=data.priorityGoals?.[i];
  // V96: Forecast history belongs to the savings goal itself, not to its
  // financing-link id. Using the financing id here caused the history key
  // to change as soon as financing was first saved/relinked.
  return String(goalFingerprintV81(r)||`goal-${i}`);
}

function savingsForecastMetaV93(key,currentText,previousIso=null){
  const current=parseForecastDateV81(currentText);
  const state=ensureProgressStateV59();
  const first=state.goalForecasts?.[key]?.first?new Date(state.goalForecasts[key].first):null;
  const prev=previousIso?new Date(previousIso):null;

  const bits=[];
  if(first && current){
    const d=diffDaysV59(current,first);
    bits.push(d===0?"seit erster Prognose unverändert":`seit erster Prognose ${humanTimeGainV59(d)}`);
  }
  if(prev && current){
    const d=diffDaysV59(current,prev);
    bits.push(d===0?"unverändert zum letzten Monatsstand":`${humanTimeGainV59(d)} als letzter Monatsstand`);
  }
  if(!bits.length){
    bits.push("noch kein gespeicherter Vergleichswert vorhanden");
  }else if(!prev && current){
    bits.push("kein Prognosewert im letzten Monatsstand gespeichert");
  }
  return bits.join(" · ");
}

function signedPointsV93(v){
  if(v==null || !Number.isFinite(Number(v)))return "–";
  const n=Number(v);
  const sign=n>0?"+":"";
  return `${sign}${n.toLocaleString("de-DE",{minimumFractionDigits:6,maximumFractionDigits:6})} Prozentpunkte`;
}


function backfillSavingsForecastKeysV96(snapshot){
  const overview=snapshot?.savingsOverviewV93;
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  if(!overview || !Array.isArray(overview.through))return;

  const state=ensureProgressStateV59();
  const month=snapshot.month||monthKeyV59();

  rows.forEach((r,i)=>{
    const item=overview.through[i];
    if(!item)return;
    const stableKey=String(goalFingerprintV81(r)||`goal-${i}`);
    item.key=stableKey;

    const minKey=`savings-through-${stableKey}-min-v93`;
    const maxKey=`savings-through-${stableKey}-max-v93`;

    if(item.min && !state.goalForecasts[minKey]){
      state.goalForecasts[minKey]={first:item.min,firstMonth:month};
    }
    if(item.max && !state.goalForecasts[maxKey]){
      state.goalForecasts[maxKey]={first:item.max,firstMonth:month};
    }
  });

  if(overview.endMin && !state.goalForecasts["savings-total-min-v93"]){
    state.goalForecasts["savings-total-min-v93"]={first:overview.endMin,firstMonth:month};
  }
  if(overview.endMax && !state.goalForecasts["savings-total-max-v93"]){
    state.goalForecasts["savings-total-max-v93"]={first:overview.endMax,firstMonth:month};
  }
}

function ensureCurrentSavingsTrackingV93(){
  const state=ensureProgressStateV59();
  const ym=monthKeyV59();
  const current=state.snapshots?.[ym];
  if(!current)return;

  if(!current.savingsOverviewV93){
    current.savingsOverviewV93=savingsOverviewSnapshotV93();
  }

  // V96: Always backfill missing goal forecast keys. Previously this ran
  // only when the whole V93 block was missing.
  registerSavingsFirstForecastsV93(current);
}

function renderDashboardSavingsGoalsV71(){
  try{ensureCurrentSavingsTrackingV100()}catch(e){console.error("Sparziel-Monatsstand",e)}
  const rows=Array.isArray(data.priorityGoals)?data.priorityGoals:[];
  const wealth=Math.max(0,Number(totalWealth())||0);
  const totalMin=rows.reduce((x,r)=>x+Math.max(0,Number(r?.[3])||0),0);
  const totalMax=rows.reduce((x,r)=>x+Math.max(0,Number(r?.[4])||0),0);
  const p=(x,t)=>t>0?(x/t*100):0;
  const six=x=>x.toLocaleString("de-DE",{minimumFractionDigits:6,maximumFractionDigits:6})+" %";

  const minPct=p(wealth,totalMin);
  const maxPct=p(wealth,totalMax);
  const endMin=endForecastV81("min");
  const endMax=endForecastV81("max");

  if($("dashGoalsMinPctV71"))$("dashGoalsMinPctV71").textContent=six(minPct);
  if($("dashGoalsMaxPctV71"))$("dashGoalsMaxPctV71").textContent=six(maxPct);
  if($("dashGoalsMinAmountsV71"))$("dashGoalsMinAmountsV71").textContent=`${fmt(wealth)} / ${fmt(totalMin)}`;
  if($("dashGoalsMaxAmountsV71"))$("dashGoalsMaxAmountsV71").textContent=`${fmt(wealth)} / ${fmt(totalMax)}`;
  if($("dashGoalsEndMinV71"))$("dashGoalsEndMinV71").textContent=endMin;
  if($("dashGoalsEndMaxV71"))$("dashGoalsEndMaxV71").textContent=endMax;

  const prev=previousSnapshotV59();
  if($("dashGoalsProgressHeadlineV93")){
    $("dashGoalsProgressHeadlineV93").textContent=prev
      ?`Vergleich mit ${monthLabel(prev.month)}`
      :"Noch kein vorheriger Monatsstand vorhanden";
  }

  // Progress can be compared to an older wealth snapshot immediately.
  // It is expressed against the current total target sums so the table structure
  // and existing historical snapshots do not need to be rewritten.
  const prevMinPct=prev&&totalMin>0?Number(prev.wealth||0)/totalMin*100:null;
  const prevMaxPct=prev&&totalMax>0?Number(prev.wealth||0)/totalMax*100:null;
  if($("dashGoalsMinChangeV93")){
    $("dashGoalsMinChangeV93").textContent=prevMinPct==null
      ?"noch kein Vormonatsvergleich"
      :`${signedPointsV93(minPct-prevMinPct)} seit letztem Monatsstand`;
  }
  if($("dashGoalsMaxChangeV93")){
    $("dashGoalsMaxChangeV93").textContent=prevMaxPct==null
      ?"noch kein Vormonatsvergleich"
      :`${signedPointsV93(maxPct-prevMaxPct)} seit letztem Monatsstand`;
  }

  if($("dashGoalsEndMinMetaV93")){
    $("dashGoalsEndMinMetaV93").textContent=safeRichSavingsForecastMetaV101(
      "total-min","",endMin,totalMin
    );
  }
  if($("dashGoalsEndMaxMetaV93")){
    $("dashGoalsEndMaxMetaV93").textContent=safeRichSavingsForecastMetaV101(
      "total-max","",endMax,totalMax
    );
  }

  const select=$("dashGoalForecastSelectV93");
  if(!rows.length){
    if(select)select.innerHTML="";
    return;
  }

  const selected=selectedDashboardGoalIndexV93();
  if(select){
    const wanted=String(selected);
    const signature=rows.map((r,i)=>`${i}:${r?.[0]}:${r?.[1]}:${r?.[2]}`).join("|");
    if(select.dataset.signature!==signature){
      select.innerHTML=rows.map((r,i)=>{
        const label=`${r?.[0]??i+1} · ${String(r?.[1]||"")}${r?.[2]?` – ${String(r[2])}`:""}`;
        return `<option value="${i}">${esc(label)}</option>`;
      }).join("");
      select.dataset.signature=signature;
    }
    select.value=wanted;
    select.onchange=()=>{
      const i=Math.min(Math.max(0,Number(select.value)||0),rows.length-1);
      if(!data.settings || typeof data.settings!=="object")data.settings={};
      data.settings.dashboardGoalForecastIndexV93=i;

      // This is an explicit user action. It may enrich the current monthly
      // snapshot with the new V93 forecast fields, but never rewrites old fields.
      ensureCurrentSavingsTrackingV93();
      localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
      renderDashboardSavingsGoalsV71();
    };
  }

  let cumulativeMin=0,cumulativeMax=0;
  for(let i=0;i<=selected;i++){
    cumulativeMin+=Math.max(0,Number(rows[i]?.[3])||0);
    cumulativeMax+=Math.max(0,Number(rows[i]?.[4])||0);
  }

  const throughMin=forecastThroughGoalV93(selected,"min");
  const throughMax=forecastThroughGoalV93(selected,"max");
  const key=dashboardGoalKeyV93(selected);

  if($("dashGoalThroughMinAmountV93"))$("dashGoalThroughMinAmountV93").textContent=fmt(cumulativeMin);
  if($("dashGoalThroughMaxAmountV93"))$("dashGoalThroughMaxAmountV93").textContent=fmt(cumulativeMax);
  if($("dashGoalThroughMinProgressV93"))$("dashGoalThroughMinProgressV93").textContent=`${six(p(wealth,cumulativeMin))} erreicht`;
  if($("dashGoalThroughMaxProgressV93"))$("dashGoalThroughMaxProgressV93").textContent=`${six(p(wealth,cumulativeMax))} erreicht`;
  if($("dashGoalThroughMinDateV93"))$("dashGoalThroughMinDateV93").textContent=throughMin;
  if($("dashGoalThroughMaxDateV93"))$("dashGoalThroughMaxDateV93").textContent=throughMax;

  if($("dashGoalThroughMinMetaV93")){
    $("dashGoalThroughMinMetaV93").textContent=safeRichSavingsForecastMetaV101(
      "through-min",key,throughMin,cumulativeMin
    );
  }
  if($("dashGoalThroughMaxMetaV93")){
    $("dashGoalThroughMaxMetaV93").textContent=safeRichSavingsForecastMetaV101(
      "through-max",key,throughMax,cumulativeMax
    );
  }
}
function renderAll(){syncCurrentCapital();migrateReachedMilestoneV110();renderTabs();renderDashboard();renderOverview();renderIncome();renderAmex();renderFixed();renderAssets();renderPassive();renderGoals();renderInterestGoalsV51()
renderDashboardSavingsGoalsV71();
renderSimulationV94();
}
function modal(html){$('modalContent').innerHTML=html;$('modal').classList.remove('hidden')}
function closeModal(){$('modal').classList.add('hidden')}
document.addEventListener('click',e=>{const d=e.target.dataset;if(d.editIncome){editingIncome=d.editIncome;renderIncome()}if(d.cancelIncome!==undefined){editingIncome=null;renderIncome()}if(d.saveIncome){
      const r=data.incomeHistory.find(x=>x.month===d.saveIncome);
      document.querySelectorAll('[data-income-field]').forEach(x=>r[x.dataset.incomeField]=Number(x.value)||0);
      r.total=Number(r.salary||0)+Number(r.bonus||0)+Number(r.tips||0)+Number(r.parents||0)+Number(r.costs||0);
      editingIncome=null;
      save();
    }if(d.editAmex){editingAmex=d.editAmex;renderAmex()}if(d.cancelAmex!==undefined){editingAmex=null;renderAmex()}if(d.saveAmex){data.amexHistory.find(x=>x.month===d.saveAmex).expenses=Number($('amexEditValue').value)||0;editingAmex=null;save()}if(d.editFuel){editingFuel=d.editFuel;renderFuel()}
if(d.cancelFuel!==undefined){editingFuel=null;renderFuel()}
if(d.saveFuel){
  const r=data.fuelEntries.find(x=>x.id===d.saveFuel);
  document.querySelectorAll('[data-fuel-field]').forEach(x=>{
    r[x.dataset.fuelField]=x.dataset.fuelField==='amount'?(Number(x.value)||0):x.value;
  });
  editingFuel=null;
  save();
}
if(d.deleteFuel){data.fuelEntries=data.fuelEntries.filter(x=>x.id!==d.deleteFuel);save()}if(d.editCapital){editingCapital=d.editCapital;renderCapitalTable()}if(d.cancelCapital!==undefined){editingCapital=null;renderCapitalTable()}if(d.saveCapital){const r=data.capitalHistory.find(x=>x.month===d.saveCapital);document.querySelectorAll('[data-cap-field]').forEach(x=>r[x.dataset.capField]=Number(x.value)||0);r.total=Number(r.sparkasseInterest||0)+Number(r.trInterest||0)+Number(r.dividend||0);editingCapital=null;save()}if(d.editFixed){const x=data.fixedCosts.find(v=>v.id===d.editFixed);modal(`<h2>${esc(x.name)} bearbeiten</h2><label>Tag<input id="mDay" type="number" min="1" max="31" value="${x.day}"></label><label>Betrag<input id="mAmount" type="number" step="0.01" value="${x.amount}"></label><button id="mSaveFixed">Speichern</button>`);$('mSaveFixed').onclick=()=>{x.day=Number($('mDay').value)||1;x.amount=Number($('mAmount').value)||0;closeModal();save()}}if(d.editAsset){const a=data.assets.find(v=>v.id===d.editAsset);const stock=a.type==='stock';modal(`<h2>${esc(a.name)} aktualisieren</h2><label>Neuer Stand<input id="mBal" type="number" step="0.01" value="${a.balance}"></label><label>${stock?'Dividende pro Monat':'Zinssatz p. a. (%)'}<input id="mYield" type="number" step="0.01" value="${stock?a.monthlyDividend:a.rate}"></label>${stock?`<p>Berechnete Dividendenrendite: <strong id="mRendite"></strong></p>`:''}<button id="mSaveAsset">Speichern</button>`);const upd=()=>{if(stock)set('mRendite',pct(Number($('mBal').value)?Number($('mYield').value)*12/Number($('mBal').value)*100:0))};if(stock){$('mBal').oninput=upd;$('mYield').oninput=upd;upd()}$('mSaveAsset').onclick=()=>{a.balance=Number($('mBal').value)||0;if(stock)a.monthlyDividend=Number($('mYield').value)||0;else a.rate=Number($('mYield').value)||0;closeModal();save()}}if(d.financeGoal!==undefined){openFinancingV74(Number(d.financeGoal));return}
if(d.closeModal!==undefined){
  const box=e.target.closest("[data-finance-index]");
  if(box) deleteFinancingDraftV95(Number(box.dataset.financeIndex));
  closeModal();return
}
if(d.addCredit!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;
  p.credits=p.credits||[];
  p.credits.push({name:`Kredit ${p.credits.length+1}`,amount:0,rate:0,payment:0,startMonth:0,extraAnnual:0,bindingCredit:false});
  openFinancingV74(i);
  return
}
if(d.removeCredit!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;
  p.credits=p.credits||[];
  p.credits.splice(Number(d.removeCredit),1);
  openFinancingV74(i);
  return
}
if(d.addGrant!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;
  p.grants=p.grants||[];
  p.grants.push({name:`Förderkredit ${p.grants.length+1}`,mode:"amount",minValue:0,maxValue:0,rate:0,nominalRate:0,payment:0,month:0,extraAnnual:0,bindingGrant:false});
  openFinancingV74(i);
  return
}
if(d.removeGrant!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;
  p.grants=p.grants||[];
  p.grants.splice(Number(d.removeGrant),1);
  openFinancingV74(i);
  return
}
if(d.addSubsidy!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;
  p.subsidies=p.subsidies||[];
  p.subsidies.push({name:`Zuschuss ${p.subsidies.length+1}`,mode:"amount",minValue:0,maxValue:0,month:0,bindingSubsidy:false});
  openFinancingV74(i);
  return
}
if(d.removeSubsidy!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;
  p.subsidies=p.subsidies||[];
  p.subsidies.splice(Number(d.removeSubsidy),1);
  openFinancingV74(i);
  return
}
if(d.saveFinance!==undefined){
  const box=e.target.closest("[data-finance-index]");
  const i=Number(box?.dataset.financeIndex);
  const p=captureFinancingDraftV89(i);
  if(!p)return;

  financingSafetyBackupV81("before-financing-save");
  const id=financingIdForSaveV79(i);
  if(!id)return;

  if(!data.goalFinancingV74 || typeof data.goalFinancingV74!=="object" || Array.isArray(data.goalFinancingV74)){
    data.goalFinancingV74={};
  }

  const goal=data.priorityGoals?.[i];
  const existing=(data.goalFinancingV74[id]&&typeof data.goalFinancingV74[id]==="object")
    ?data.goalFinancingV74[id]
    :{};

  const stored={...cloneFinancingV79(existing),...cloneFinancingV79(p)};
  stored.goalRefV80=existing.goalRefV80||goalFingerprintV81(goal);
  stored.goalRefV81=goalFingerprintV81(goal);
  data.goalFinancingV74[id]=stored;

  // Save the data first, exactly like the stable V82 logic.
  localStorage.setItem(STORAGE_KEY,JSON.stringify(data));

  // V95: financingIdForSaveV79 may have just added row[12], changing the
  // draft key from the temporary goal-object key to the stable financing id.
  // Store the saved draft only under the stable key.
  Object.keys(financingDraftsV79)
    .filter(k=>k.startsWith("goalobj:"))
    .forEach(k=>{
      const candidate=financingDraftsV79[k];
      if(candidate===p)delete financingDraftsV79[k];
    });
  setFinancingDraftV95(i,cloneFinancingV79(stored));

  try{renderAll()}catch(err){console.error("Anzeige nach Finanzierungsspeicherung:",err)}
  openFinancingV74(i);
  return
}
if(d.deleteFinance!==undefined){
  const box=e.target.closest("[data-finance-index]");const i=Number(box?.dataset.financeIndex);const goal=data.priorityGoals?.[i];if(!goal)return;
  if(confirm("Finanzierungsplanung für dieses Sparziel wirklich löschen?")){
    financingSafetyBackupV81("before-financing-delete");
    const key=financingKeyV81(i);
    if(data.goalFinancingV74 && key) delete data.goalFinancingV74[key];
    deleteFinancingDraftV95(i);
    save();closeModal()
  }return
}
if(d.goalUp!==undefined){
  const i=Number(d.goalUp);
  if(i>0){
    [data.priorityGoals[i-1],data.priorityGoals[i]]=[data.priorityGoals[i],data.priorityGoals[i-1]];
    data.priorityGoals.forEach((r,ix)=>r[0]=ix+1);
    save();
  }
  return;
}
if(d.goalDown!==undefined){
  const i=Number(d.goalDown);
  if(i>=0&&i<data.priorityGoals.length-1){
    [data.priorityGoals[i],data.priorityGoals[i+1]]=[data.priorityGoals[i+1],data.priorityGoals[i]];
    data.priorityGoals.forEach((r,ix)=>r[0]=ix+1);
    save();
  }
  return;
}
if(d.editGoal!==undefined){
  const r=data.priorityGoals[Number(d.editGoal)];
  const name=prompt('Unterkategorie',r[2]);if(name===null)return;r[2]=name;
  const min=prompt('Einmalige Kosten min',r[3]??'');if(min===null)return;r[3]=Number(String(min).replace(',','.'))||0;
  const max=prompt('Einmalige Kosten max',r[4]??'');if(max===null)return;r[4]=Number(String(max).replace(',','.'))||0;
  const lkMinPa=prompt('Laufende Kosten min p.a.',r[5]??'');if(lkMinPa===null)return;r[5]=Number(String(lkMinPa).replace(',','.'))||0;
  const lkMaxPa=prompt('Laufende Kosten max p.a.',r[6]??'');if(lkMaxPa===null)return;r[6]=Number(String(lkMaxPa).replace(',','.'))||0;
  const lkMinPm=prompt('Laufende Kosten min p.m.',r[7]??'');if(lkMinPm===null)return;r[7]=Number(String(lkMinPm).replace(',','.'))||0;
  const lkMaxPm=prompt('Laufende Kosten max p.m.',r[8]??'');if(lkMaxPm===null)return;r[8]=Number(String(lkMaxPm).replace(',','.'))||0;
  save()
}});
$('closeModal').onclick=closeModal;$('addFuelEntry').onclick=()=>{
  modal(`<h2>Tankvorgang hinzufügen</h2>
    <label>Datum<input id="newFuelDate" type="date" value="${new Date().toISOString().slice(0,10)}"></label>
    <label>Betrag<input id="newFuelAmount" type="number" step="0.01"></label>
    <label>Notiz<input id="newFuelNote" type="text"></label>
    <div class="inline-actions">
      <button id="saveNewFuel" type="button">Speichern</button>
      <button id="cancelNewFuel" type="button">Abbrechen</button>
    </div>`);
  $('saveNewFuel').onclick=()=>{
    const date=$('newFuelDate').value;
    const amount=Number($('newFuelAmount').value)||0;
    const note=$('newFuelNote').value||'';
    if(!date||!amount)return;
    data.fuelEntries.push({id:Date.now().toString(),date,amount,note});
    closeModal();
    save();
  };
  $('cancelNewFuel').onclick=closeModal;
};
$('exportBackup').onclick=()=>{const blob=new Blob([JSON.stringify({...data,statisticsArchiveV118:archiveDatesV118()},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`finanzen-backup-${backupDateStampV57()}.json`;a.click();URL.revokeObjectURL(a.href)};
$('importBackup').onchange=async e=>{
  const file=e.target.files?.[0];
  if(!file)return;

  if(!confirm('Möchtest du dieses Backup wirklich importieren? Die aktuellen Daten werden dadurch ersetzt.')){
    e.target.value='';
    return;
  }

  try{
    const x=JSON.parse(await file.text());
    if(!x || typeof x!=='object') throw new Error('Ungültiges Backup');
    if(Array.isArray(x.statisticsArchiveV118)){
      const a=readArchiveV118();for(const entry of x.statisticsArchiveV118){if(entry.date&&Array.isArray(entry.assets)&&!a.some(old=>old.id===entry.id))a.push(entry)}writeArchiveV118(a);
    }
    data={...clone(DEFAULTS),...x};delete data.statisticsArchiveV118;
    migrateTrRateV138(data);
    save();
    alert('Backup wurde erfolgreich importiert.');
  }catch{
    alert('Das Backup konnte nicht importiert werden.');
  }finally{
    e.target.value='';
  }
};
$('deleteAll').onclick=()=>{if(confirm('Alle Daten auf Stammdaten zurücksetzen?')){data=clone(DEFAULTS);localStorage.removeItem(HISTORY_KEY_V118);save()}};
bindSimulationV94();
recordCentCrossingsV138();
try{
  const raw=JSON.parse(localStorage.getItem(STORAGE_KEY));
  if(raw){
    raw.progressTrackingV59={...(raw.progressTrackingV59||{}),centReachedV138:clone(data.progressTrackingV59.centReachedV138),centDatesCorrectedV139:data.progressTrackingV59.centDatesCorrectedV139};
    localStorage.setItem(STORAGE_KEY,JSON.stringify(raw));
  }
}catch(e){console.warn("Zinsziele",e);}
renderAll();
// Service Worker disabled to prevent mixed-version cached assets.


const __renderAllV58=renderAll;
renderAll=function(){
  __renderAllV58();
  // V106: The legacy V58 renderer has only five columns and would
  // overwrite the six-column historical milestone table from V105.
  renderLongTermForecastV58();
};
setTimeout(()=>{
  renderInterestGoalsV51();
  renderLongTermForecastV58();
},0);

const __renderAllV59=renderAll;
renderAll=function(){
  __renderAllV59();
  renderProgressV59();
};
setTimeout(renderProgressV59,0);

const __renderAllV60=renderAll;
renderAll=function(){
  __renderAllV60();
  renderProgressV59();
  renderVisibleForecastHistoryV60();
};
setTimeout(()=>{
  renderProgressV59();
  renderVisibleForecastHistoryV60();
},0);

document.addEventListener("DOMContentLoaded",()=>{
  const btn=$("addAmexMonth");
  if(btn) btn.onclick=addAmexMonthV62;
});

document.addEventListener("DOMContentLoaded",()=>{
  const btn=$("saveGlobalGoalRateV66");
  const rateInput=$("globalGoalRateV66");
  const monthInput=$("globalGoalRateEndV66");
  const yearInput=$("globalGoalRateEndYearV69");

  const storeRate=()=>{
    normalizeGlobalGoalRateV66();
    const rate=Math.max(0,Number(rateInput?.value)||0);
    const month=String(monthInput?.value||"").trim();
    const year=String(yearInput?.value||"").trim();

    data.settings.globalGoalRateV66=rate;

    if(month){
      data.settings.globalGoalRateEndV66=month;
      if(yearInput) yearInput.value="";
    }else if(/^\d{4}$/.test(year)){
      data.settings.globalGoalRateEndV66=year;
    }else if(rate<=0){
      data.settings.globalGoalRateEndV66="";
    }

    localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
    renderGoals();
  };

  if(btn) btn.onclick=storeRate;
});


document.addEventListener("DOMContentLoaded",()=>{
  const form=$("priorityGoalFormV73");
  if(!form) return;

  form.addEventListener("submit",e=>{
    e.preventDefault();

    const text=id=>String($(id)?.value||"").trim();
    const num=id=>{
      const raw=String($(id)?.value??"").trim().replace(",",".");
      return raw===""?0:Math.max(0,Number(raw)||0);
    };

    const category=text("newGoalCategoryV73");
    const subcategory=text("newGoalSubcategoryV73");

    if(!category || !subcategory){
      alert("Bitte Kategorie und Unterkategorie eingeben.");
      return;
    }

    if(!Array.isArray(data.priorityGoals)) data.priorityGoals=[];

    const min=num("newGoalMinV73");
    const max=num("newGoalMaxV73");

    data.priorityGoals.push([
      data.priorityGoals.length+1,
      category,
      subcategory,
      min,
      max,
      num("newGoalLkMinPaV73"),
      num("newGoalLkMaxPaV73"),
      num("newGoalLkMinPmV73"),
      num("newGoalLkMaxPmV73"),
      0,
      0,
      null
    ]);

    // Prioritäten sicher fortlaufend halten.
    data.priorityGoals.forEach((r,i)=>r[0]=i+1);

    form.reset();
    ["newGoalLkMinPaV73","newGoalLkMaxPaV73","newGoalLkMinPmV73","newGoalLkMaxPmV73"].forEach(id=>{
      const el=$(id);
      if(el) el.value="0";
    });

    save();
  });
});


// V118: Independent local archive. Importing an ordinary backup never overwrites it.
const HISTORY_KEY_V118='finanzenPwaScenarioArchiveV118';
const SEED_SNAPSHOTS_V118=[{"id":"backup-2026-09-07","date":"2026-09-07","label":"Backup 2026-09-07","source":"Mitgeliefertes Backup","assets":[{"id":"sparkasse-giro","name":"Sparkasse Girokonto","type":"bank","balance":95,"rate":0},{"id":"spk-tg1","name":"Sparkasse Tagesgeld 1","type":"savings","balance":450,"rate":0.9},{"id":"spk-tg2","name":"Sparkasse Tagesgeld 2","type":"savings","balance":20,"rate":0.9},{"id":"tr-cash","name":"Trade Republic Tagesgeld","type":"savings","balance":2627.84,"rate":2.25},{"id":"tr-stock","name":"Trade Republic Aktien","type":"stock","balance":793.69,"monthlyDividend":1.7}],"saving":268.544},{"id":"backup-2026-11-07","date":"2026-11-07","label":"Backup 2026-11-07","source":"Mitgeliefertes Backup","assets":[{"id":"sparkasse-giro","name":"Sparkasse Girokonto","type":"bank","balance":111.77,"rate":0},{"id":"spk-tg1","name":"Sparkasse Tagesgeld 1","type":"savings","balance":650,"rate":0.9},{"id":"spk-tg2","name":"Sparkasse Tagesgeld 2","type":"savings","balance":30,"rate":0.9},{"id":"tr-cash","name":"Trade Republic Tagesgeld","type":"savings","balance":2942.95,"rate":2.5},{"id":"tr-stock","name":"Trade Republic Aktien","type":"stock","balance":834.62,"monthlyDividend":1.81}],"saving":247.36411765},{"id":"backup-2026-11-10","date":"2026-11-10","label":"Backup 2026-11-10","source":"Mitgeliefertes Backup","assets":[{"id":"sparkasse-giro","name":"Sparkasse Girokonto","type":"bank","balance":261.37,"rate":0},{"id":"spk-tg1","name":"Sparkasse Tagesgeld 1","type":"savings","balance":950,"rate":0.9},{"id":"spk-tg2","name":"Sparkasse Tagesgeld 2","type":"savings","balance":30,"rate":0.9},{"id":"tr-cash","name":"Trade Republic Tagesgeld","type":"savings","balance":2942.95,"rate":2.5},{"id":"tr-stock","name":"Trade Republic Aktien","type":"stock","balance":846.22,"monthlyDividend":1.83}],"saving":276.27722222},{"id":"backup-2026-11-11","date":"2026-11-11","label":"Backup 2026-11-11","source":"Mitgeliefertes Backup","assets":[{"id":"sparkasse-giro","name":"Sparkasse Girokonto","type":"bank","balance":237.37,"rate":0},{"id":"spk-tg1","name":"Sparkasse Tagesgeld 1","type":"savings","balance":950,"rate":0.9},{"id":"spk-tg2","name":"Sparkasse Tagesgeld 2","type":"savings","balance":30,"rate":0.9},{"id":"tr-cash","name":"Trade Republic Tagesgeld","type":"savings","balance":3442.95,"rate":2.5},{"id":"tr-stock","name":"Trade Republic Aktien","type":"stock","balance":847.03,"monthlyDividend":1.83}],"saving":274.77}];
function readArchiveV118(){try{const a=JSON.parse(localStorage.getItem(HISTORY_KEY_V118));return Array.isArray(a)?a:[]}catch{return []}}
function writeArchiveV118(a){try{localStorage.setItem(HISTORY_KEY_V118,JSON.stringify(a))}catch(e){alert('Der lokale Speicher ist voll. Bitte das Statistik-Archiv exportieren.')}}
function snapshotFromBackupV118(d,date,label,source){
 if(!d||!Array.isArray(d.assets)||!d.assets.length||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Ungültiges Datum oder fehlende Konten im Backup');
 const inc=new Map((d.incomeHistory||[]).map(x=>[x.month,Number(x.total)||0]));
 const rows=(d.amexHistory||[]).filter(x=>inc.has(x.month));
 const saving=rows.length?rows.reduce((v,x)=>v+inc.get(x.month)-Math.abs(Number(x.expenses)||0),0)/rows.length:0;
 return {id:'snap-'+date+'-'+Math.random().toString(36).slice(2,9),date,label,source,assets:d.assets.map(a=>({id:a.id,name:a.name,type:a.type,balance:Number(a.balance)||0,rate:Number(a.rate)||0,monthlyDividend:Number(a.monthlyDividend)||0})),saving};
}
function snapshotWealthV118(s){return (s.assets||[]).reduce((v,a)=>v+(Number(a.balance)||0),0)}
function initArchiveV118(){
 const a=readArchiveV118();let changed=false;
 for(const s of SEED_SNAPSHOTS_V118){if(!a.some(x=>x.id===s.id)){a.push(s);changed=true}}
 if(changed)writeArchiveV118(a);
}
function captureArchiveV118(){
 const date=localDateKeyV110();const a=readArchiveV118();const s=snapshotFromBackupV118(data,date,'Automatisch '+date,'Automatische Momentaufnahme');s.id='auto-'+date;
 const i=a.findIndex(x=>x.id===s.id);if(i>=0)a[i]=s;else a.push(s);
 writeArchiveV118(a);
}
// V119: Historical capital data are the primary monthly source. Never infer missing assets.
function historicSavingV120(month){
 const incomes=new Map((data.incomeHistory||[]).filter(x=>x.month<=month).map(x=>[x.month,Number(x.total)||0]));
 const rows=(data.amexHistory||[]).filter(x=>x.month<=month&&incomes.has(x.month));
 if(!rows.length)return null;
 return rows.reduce((v,x)=>v+incomes.get(x.month)-Math.abs(Number(x.expenses)||0),0)/rows.length;
}
function historicTrRateV121(month){const [y,m]=month.split('-').map(Number);const day=month===currentMonth()?localDateKeyV110():month+'-'+String(new Date(y,m,0).getDate()).padStart(2,'0');return trRateOnDateV122(day)}
// V122: Calendar-aware TR rate schedule. The latest known rate is a scenario assumption, not a guarantee.
function trRateOnDateV122(date){return date<'2026-06-17'?2:date<'2026-09-16'?2.25:date<TR_RATE_FROM_V138?2.5:TR_RATE_V138}
function isTrCashV122(a){return a.id==='tr-cash'||/trade republic.*tagesgeld/i.test(a.name||'')}
function nextTrRateBoundaryV122(date){if(date<'2026-06-17')return '2026-06-17';if(date<'2026-09-16')return '2026-09-16';if(date<TR_RATE_FROM_V138)return TR_RATE_FROM_V138;return null}
// V124: User-confirmed Sparkasse Tagesgeld rate schedule. Future 1% is a scenario assumption.
function sparkasseRateOnDateV124(date){return date<'2026-07-01'?0.8:date<'2026-09-20'?0.9:1.0}
function nextSparkasseBoundaryV124(date){if(date<'2026-07-01')return '2026-07-01';if(date<'2026-09-20')return '2026-09-20';return null}
function isSparkasseSavingsV124(a){return a.type==='savings'&&!isTrCashV122(a)&&(/sparkasse/i.test(a.name||'')||a.id==='capital-spk'||/^spk-tg/.test(a.id||''))}
function capitalSnapshotsV119(){
 return (data.capitalHistory||[]).filter(r=>/^\d{4}-\d{2}$/.test(String(r.month||''))&&(r.sparkasse!=null||r.tradeRepublic!=null)).map(r=>{
  const assets=[];
  // Historical interest is a monthly euro amount, not a rate. Annualise only when
  // both the balance and the recorded monthly interest are known and positive.
  const sp=Number(r.sparkasse),tr=Number(r.tradeRepublic);
  const spI=r.sparkasseInterest==null?null:Number(r.sparkasseInterest);
  const trI=r.trInterest==null?null:Number(r.trInterest);
  if(r.sparkasse!=null){assets.push({id:'capital-spk',name:'Sparkasse Tagesgeld',type:'savings',balance:sp,rate:sparkasseRateOnDateV124(r.month+'-01'),historicalRateScheduleV124:true});}
  if(r.tradeRepublic!=null)assets.push({id:'tr-cash',name:'Trade Republic Tagesgeld',type:'savings',balance:tr,rate:historicTrRateV121(r.month),historicalFixedRateV121:true});
  const saving=historicSavingV120(r.month);
  return {id:'capital-'+r.month,date:r.month+'-'+String(r.month===localDateKeyV110().slice(0,7)?Number(localDateKeyV110().slice(8)):new Date(Number(r.month.slice(0,4)),Number(r.month.slice(5,7)),0).getDate()).padStart(2,'0'),label:'Kapitalhistorie '+r.month,source:'Kapitalhistorie (Monatswert)',assets,saving:saving==null?0:saving,savingKnownV120:saving!=null,capitalOnlyV119:true,month:r.month,passive:Number(r.total)||0};
 });
}
function archiveDatesV118(){
 const archive=readArchiveV118().filter(s=>s.date&&Array.isArray(s.assets));
 const capital=capitalSnapshotsV119();
 return [...archive,...capital].sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
}
function monthEndArchiveV118(){
 const m=new Map();
 for(const s of archiveDatesV118()){
  const key=s.date.slice(0,7),prev=m.get(key);
  // Monthly history is the authoritative monthly series; full snapshots are kept as separate options.
  if(!prev||(!s.capitalOnlyV119&&prev.capitalOnlyV119)||(!s.capitalOnlyV119&&!prev.capitalOnlyV119&&s.date>=prev.date))m.set(key,s);
 }
 return [...m.values()].sort((a,b)=>a.date.localeCompare(b.date));
}
function projectAtV118(s,date,saving,savingAmount=null,savingStartDate=null,monthlyDividend=0){
 const start=new Date(s.date+'T12:00:00Z'),end=new Date(date+'T12:00:00Z');if(end<start)return null;
 // Apply interest month by month, splitting at historical TR rate changes.
 // A partial month earns prorated interest; completed months receive a saving contribution.
 const balances=(s.assets||[]).map(a=>Number(a.balance)||0);
 let cursor=new Date(start),iterations=0;
 while(cursor<end&&iterations++<1200){
  const nextMonth=new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+1,1,12));
  let stop=nextMonth<end?nextMonth:end;
  const boundary=nextTrRateBoundaryV122(cursor.toISOString().slice(0,10));
  if(boundary){const boundaryDate=new Date(boundary+'T12:00:00Z');if(boundaryDate<stop)stop=boundaryDate}
  const spBoundary=nextSparkasseBoundaryV124(cursor.toISOString().slice(0,10));
  if(spBoundary){const boundaryDate=new Date(spBoundary+'T12:00:00Z');if(boundaryDate<stop)stop=boundaryDate}
  const days=(stop-cursor)/86400000;
  const monthDays=new Date(Date.UTC(cursor.getUTCFullYear(),cursor.getUTCMonth()+1,0)).getUTCDate();
  for(let i=0;i<balances.length;i++){
   const a=s.assets[i];if(a.type!=='savings')continue;
   const currentDate=cursor.toISOString().slice(0,10);
   const rate=isTrCashV122(a)?trRateOnDateV122(currentDate):isSparkasseSavingsV124(a)?sparkasseRateOnDateV124(currentDate):(Number(a.rate)||0);
   balances[i]*=Math.pow(1+rate/1200,days/monthDays);
  }
  if(stop.getTime()===nextMonth.getTime()&&saving&&(!savingStartDate||stop.toISOString().slice(0,10)>savingStartDate)){
   const ix=s.assets.findIndex(isTrCashV122);
   if(ix>=0)balances[ix]=Math.max(0,balances[ix]+Number(savingAmount==null?s.saving:savingAmount||0)+Number(monthlyDividend||0));
  }
  cursor=stop;
 }
 return balances.reduce((a,b)=>a+b,0);
}
// V125: German presentation dates, ISO dates remain unchanged for calculations and storage.
function displayDateV125(iso){const m=String(iso||'').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);return m?(m[3]?`${m[3]}.${m[2]}.${m[1]}`:`${m[2]}.${m[1]}`):String(iso||'')}
// V130: derive net external flows from recorded Tagesgeld balances, not from income minus Amex.
// Interest and dividends are already included in the account balance; subtract both exactly once.
function netSavingsStatsV130(){
 // Use the full elapsed calendar interval, not just the number of adjacent
 // valid rows. Missing months must not silently inflate the monthly average.
 const history=(data.capitalHistory||[]).filter(r=>/^\d{4}-\d{2}$/.test(String(r.month||''))&&r.sparkasse!=null&&r.tradeRepublic!=null&&Number.isFinite(Number(r.sparkasse))&&Number.isFinite(Number(r.tradeRepublic))).sort((a,b)=>a.month.localeCompare(b.month));
 if(history.length<2)return {known:false,net:0,dividend:0,intervals:0,reason:'Mindestens zwei vollständige Monatsstände benötigt'};
 const first=history[0],last=history[history.length-1];
 const monthIndex=r=>Number(r.month.slice(0,4))*12+Number(r.month.slice(5,7))-1;
 const intervals=monthIndex(last)-monthIndex(first);
 if(intervals<=0)return {known:false,net:0,dividend:0,intervals:0,reason:'Kein vollständiger Vergleichszeitraum'};
 const byMonth=new Map(history.map(r=>[r.month,r]));
 let interest=0,dividend=0;
 for(let index=monthIndex(first)+1;index<=monthIndex(last);index++){
  const year=Math.floor(index/12),month=index%12+1,key=year+'-'+String(month).padStart(2,'0');
  const r=byMonth.get(key);
  if(!r||r.sparkasseInterest==null||r.trInterest==null||r.dividend==null||![r.sparkasseInterest,r.trInterest,r.dividend].every(v=>Number.isFinite(Number(v)))){
   return {known:false,net:0,dividend:0,intervals,reason:'Unvollständige Kontostände oder Erträge in '+displayDateV125(key)};
  }
  interest+=Number(r.sparkasseInterest)+Number(r.trInterest);
  dividend+=Number(r.dividend);
 }
 const start=Number(first.sparkasse)+Number(first.tradeRepublic);
 const end=Number(last.sparkasse)+Number(last.tradeRepublic);
 const totalNet=end-start-interest-dividend;
 return {known:true,net:totalNet/intervals,dividend:dividend/intervals,intervals,start,end,interest,dividendTotal:dividend,totalNet,first:first.month,last:last.month};
}
let compareSavingModeV125='net'; // 'none' | 'net' | 'growth' | 'same'
function selectedSavingV125(s){
 if(compareSavingModeV125==='none'||compareSavingModeV125==='growth')return 0;
 if(compareSavingModeV125==='net'){const n=netSavingsStatsV130();return n.known?n.net:0;}
 return Number(avgSurplus())||0;
}
function growthForecastV130(s,date,commonStartDate=null){
 const from=new Date((commonStartDate||s.date)+'T12:00:00Z'),to=new Date(date+'T12:00:00Z');
 if(to<from)return null;
 return snapshotWealthV118(s)+(to-from)/86400000/(365.2425/12)*Number(capitalMetrics().avg||0);
}
function scenarioForecastV130(s,date,savingStartDate){
 if(compareSavingModeV125==='growth')return growthForecastV130(s,date,savingStartDate);
 const stats=netSavingsStatsV130();
 return projectAtV118(s,date,compareSavingModeV125!=='none',selectedSavingV125(s),savingStartDate,compareSavingModeV125==='net'&&stats.known?stats.dividend:0);
}
let compareSelectedV118=[];
let compareModeV118='calendar';let compareScenarioV118='interest';let compareMonthsV118=120;let compareMonthlyV118=true;
function renderCompareV118(){
 syncCurrentCapital();
 const host=$('comparisonAreaV118');if(!host)return;
 const all=archiveDatesV118();const monthly=monthEndArchiveV118();const eligible=compareMonthlyV118?monthly:all;
 const allowed=new Set(eligible.map(s=>s.id));compareSelectedV118=compareSelectedV118.filter(id=>allowed.has(id));
 if(!compareSelectedV118.length&&eligible.length){compareSelectedV118=[eligible[0].id];if(eligible.length>1)compareSelectedV118.push(eligible[eligible.length-1].id)}
 const selected=eligible.filter(s=>compareSelectedV118.includes(s.id)).sort((a,b)=>a.date.localeCompare(b.date));
 const choices=`<div class="compare-picker-v121"><label>Weiteren Zeitpunkt hinzufügen<select id="compareAddV121"><option value="">Monat oder Backup auswählen …</option>${eligible.filter(s=>!compareSelectedV118.includes(s.id)).map(s=>`<option value="${esc(s.id)}">${esc(displayDateV125(s.capitalOnlyV119?s.month:s.date))} · ${fmt(snapshotWealthV118(s))} (${s.capitalOnlyV119?'Tagesgeld':'Gesamtvermögen'})</option>`).join('')}</select></label><button type="button" id="compareAddButtonV121" ${compareSelectedV118.length>=10?'disabled':''}>Hinzufügen</button></div><div class="compare-selected-v121">${selected.map((s,i)=>`<div class="compare-selected-item-v121" style="--compare-color:${['#0d9488','#2563eb','#c026d3','#d97706','#dc2626','#059669','#7c3aed','#475569','#0891b2','#be185d'][i]}"><div><strong>${esc(displayDateV125(s.capitalOnlyV119?s.month:s.date))}</strong><small>${fmt(snapshotWealthV118(s))} · ${s.capitalOnlyV119?'Tagesgeld':'Gesamtvermögen'}</small></div><button type="button" data-compare-remove="${esc(s.id)}" aria-label="${esc(displayDateV125(s.date))} entfernen">×</button></div>`).join('')}</div>`;
 const first=selected[0],last=selected[selected.length-1];
 const start=last?new Date(last.date+'T12:00:00Z'):new Date();
 const future=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+compareMonthsV118,Math.min(start.getUTCDate(),28),12));
 const futureDate=future.toISOString().slice(0,10);
 // For calendar comparisons, contributions must start on the same date for all snapshots.
 const commonSavingStartV126=compareModeV118==='calendar'&&last?last.date:null;
 const withSavingV126=compareSavingModeV125!=='none';
 const colors=['#0d9488','#2563eb','#c026d3','#d97706','#dc2626','#059669','#7c3aed','#475569','#0891b2','#be185d'];
 const plotStart=first?new Date(first.date+'T12:00:00Z'):start;
 const plotEnd=compareModeV118==='duration'?new Date(Date.UTC(2000,0,1+compareMonthsV118*30.4375,12)):future;
 const points=selected.map((s,i)=>{
  const series=[];for(let j=0;j<=100;j++){
   const end=compareModeV118==='duration'?new Date(Date.UTC(new Date(s.date+'T12:00:00Z').getUTCFullYear(),new Date(s.date+'T12:00:00Z').getUTCMonth()+Math.round(j*compareMonthsV118/100),Math.min(new Date(s.date+'T12:00:00Z').getUTCDate(),28),12)):new Date(plotStart.getTime()+(future-plotStart)*j/100);
   const ds=end.toISOString().slice(0,10);const val=scenarioForecastV130(s,ds,commonSavingStartV126);if(val===null)continue;
   const x=compareModeV118==='duration'?j/100:(end-plotStart)/(future-plotStart||1);
   series.push({x,y:val,date:ds});
  }return {s,color:colors[i],series};
 });
 const values=points.flatMap(x=>x.series.map(p=>p.y));const ymin=0,ymax=Math.max(...values,1)*1.06;
 const svg=points.length?`<svg viewBox="0 0 760 300" role="img" aria-label="Vergleich der Vermögensprognosen" style="width:100%;height:auto;overflow:visible"><line x1="55" y1="260" x2="740" y2="260" stroke="currentColor" opacity=".4"/><line x1="55" y1="15" x2="55" y2="260" stroke="currentColor" opacity=".4"/>${[0,.5,1].map(p=>`<text x="48" y="${264-235*p}" text-anchor="end" font-size="11" fill="currentColor">${esc(Math.round(ymin+(ymax-ymin)*p).toLocaleString('de-DE'))} €</text>`).join('')}${points.map(p=>`<polyline fill="none" stroke="${p.color}" stroke-width="2.5" points="${p.series.map(t=>`${(55+t.x*685).toFixed(1)},${(260-(t.y-ymin)/(ymax-ymin)*235).toFixed(1)}`).join(' ')}"/>`).join('')}<text x="55" y="285" fill="currentColor" font-size="12">${compareModeV118==='duration'?'Start':esc(displayDateV125(first.date))}</text><text x="740" y="285" text-anchor="end" fill="currentColor" font-size="12">${compareModeV118==='duration'?compareMonthsV118/12+' Jahre':esc(displayDateV125(futureDate))}</text></svg>`:'<p>Bitte Backups auswählen.</p>';
 const actualValues=selected.map(s=>snapshotWealthV118(s));const actualMax=Math.max(...actualValues,1);const actualChart=selected.length?`<h3>Ausgangswerte der ausgewählten Zeitpunkte</h3><svg viewBox="0 0 760 190" role="img" aria-label="Tatsächliche Vermögensstände der ausgewählten Backups" style="width:100%;height:auto">${selected.map((s,i)=>{const w=selected.length>1?Math.min(65,600/selected.length):65;const x=70+i*660/selected.length;const v=snapshotWealthV118(s),height=130*v/actualMax;return `<rect x="${x}" y="${145-height}" width="${w}" height="${height}" fill="${colors[i]}"/><text x="${x}" y="${140-height}" fill="currentColor" font-size="11">${Math.round(v).toLocaleString('de-DE')} €</text><text x="${x}" y="166" fill="currentColor" font-size="11">${esc(displayDateV125(s.date).slice(0,5))}</text>`}).join('')}</svg>`:'';
 // The latest selected snapshot is the reference (normally today's saved state).
 // Compare the same forecast horizon/mode for every row, not raw starting balances.
 const referenceSnapshotV127=last;
 const referenceTargetV127=referenceSnapshotV127?(compareModeV118==='duration'?new Date(Date.UTC(Number(referenceSnapshotV127.date.slice(0,4)),Number(referenceSnapshotV127.date.slice(5,7))-1+compareMonthsV118,Math.min(Number(referenceSnapshotV127.date.slice(8)),28),12)).toISOString().slice(0,10):futureDate):null;
 const referenceForecastV127=referenceSnapshotV127?scenarioForecastV130(referenceSnapshotV127,referenceTargetV127,commonSavingStartV126):null;
 const fmtDiffV127=value=>(value>0.005?'+':value< -0.005?'−':'')+fmt(Math.abs(value));
 const rows=selected.map((s,i)=>{
  const at=compareModeV118==='duration'?new Date(Date.UTC(Number(s.date.slice(0,4)),Number(s.date.slice(5,7))-1+compareMonthsV118,Math.min(Number(s.date.slice(8)),28),12)).toISOString().slice(0,10):futureDate;
  const total=scenarioForecastV130(s,at,commonSavingStartV126);const baseline=projectAtV118(s,at,false);const comparableFromV132=compareModeV118==='calendar'?last.date:s.date;const baselineAtStartV132=projectAtV118(s,comparableFromV132,false);const pureInterest=compareSavingModeV125==='growth'?0:baseline-baselineAtStartV132;const savingsEffectV132=compareSavingModeV125==='growth'?total-snapshotWealthV118(s):total-baseline;
  const interestAssumptions=(s.assets||[]).filter(a=>a.type==='savings').map(a=>esc(a.name)+': '+(isTrCashV122(a)?'2,00 → 2,25 → 2,50 → 2,75 %':isSparkasseSavingsV124(a)?'0,80 → 0,90 → 1,00 %':Number(a.rate||0).toFixed(2)+' %')).join(' · ');
  const statsV130=netSavingsStatsV130();const savingLabel=compareSavingModeV125==='none'?'Keine':compareSavingModeV125==='net'?(statsV130.known?fmt(statsV130.net)+'/Monat Nettozufluss + '+fmt(statsV130.dividend)+'/Monat Dividenden':'Nicht berechenbar: '+esc(statsV130.reason)):compareSavingModeV125==='growth'?fmt(capitalMetrics().avg)+'/Monat Vermögenszuwachs (linear, ohne zusätzliche Zinsen)':fmt(selectedSavingV125(s))+'/Monat rechnerischer Überschuss';
  return `<tr><td class="compare-date-v128"><span style="color:${colors[i]}">●</span> <strong>${esc(displayDateV125(s.capitalOnlyV119?s.month:s.date))}</strong><details class="compare-details-v128"><summary>Details</summary><section class="compare-detail-panel-v132"><div><b>Zieldatum:</b> ${esc(displayDateV125(at))}</div><div><b>Sparrate:</b> ${savingLabel}</div><div><b>Zinssätze:</b> ${interestAssumptions||'Keine Tagesgeldkonten'}</div><div><b>Datenbasis:</b> ${s.capitalOnlyV119?'Nur Tagesgeld':'Gesamtvermögen'}</div><div><b>Davon verzinstes Tagesgeld:</b> ${fmt((s.assets||[]).filter(a=>a.type==='savings').reduce((v,a)=>v+Number(a.balance||0),0))}</div></section></details></td><td>${fmt(snapshotWealthV118(s))}</td><td class="compare-forecast-v128"><strong>${fmt(total)}</strong></td><td>${fmt(pureInterest)}</td><td>${fmt(savingsEffectV132)}</td><td class="compare-difference-v128"><strong>${fmtDiffV127(referenceForecastV127-total)}</strong></td></tr>`;
 }).join('');
 const actual=first&&last&&compareModeV118==='calendar'?`<div class="stats-grid"><div class="stat"><span>Differenz der erfassten Ausgangsbeträge</span><strong>${fmt(snapshotWealthV118(last)-snapshotWealthV118(first))}</strong></div><div class="stat"><span>Zinsdifferenz ab gemeinsamem Vergleichsbeginn</span><strong>${fmt((projectAtV118(last,futureDate,false)-projectAtV118(last,last.date,false))-(projectAtV118(first,futureDate,false)-projectAtV118(first,last.date,false)))}</strong><small>Nur künftige Zinsen ab dem neuesten Vergleichsstichtag; keine Einzahlungen</small></div></div>`:'';
 host.innerHTML=`<div class="comparison-controls-v118"><label>Backups <select id="compareGroupingV118"><option value="monthly" ${compareMonthlyV118?'selected':''}>Letztes Backup je Monat</option><option value="all" ${!compareMonthlyV118?'selected':''}>Alle einzelnen Backups</option></select></label><label>Vergleich <select id="compareModeV118"><option value="calendar" ${compareModeV118==='calendar'?'selected':''}>Gleicher Kalenderstichtag</option><option value="duration" ${compareModeV118==='duration'?'selected':''}>Gleiche Laufzeit</option></select></label><label>Prognose / Sparrate <select id="compareSavingModeV125"><option value="none" ${compareSavingModeV125==='none'?'selected':''}>Ohne Sparrate (nur Zinsen)</option><option value="net" ${compareSavingModeV125==='net'?'selected':''}>Nettozufluss Tagesgeld + Dividenden</option><option value="growth" ${compareSavingModeV125==='growth'?'selected':''}>Ø tatsächliche Vermögenssteigerung</option><option value="same" ${compareSavingModeV125==='same'?'selected':''}>Ø rechnerische Sparrate (Einnahmen − Amex)</option></select></label><label>Zeitraum <select id="compareHorizonV118">${[1,3,5,10,20,30,40,50].map(n=>`<option value="${n*12}" ${compareMonthsV118===n*12?'selected':''}>${n} Jahre</option>`).join('')}</select></label></div><p class="muted">${compareSelectedV118.length}/10 Vergleichslinien · ${compareMonthlyV118?'Monatsletzter Stand':'Einzelne Stichtage'} · Kapitalhistorie automatisch enthalten. Pro Monat wird ein vollständiges Backup bevorzugt, falls vorhanden; sonst der Monatswert aus der Kapitalhistorie.</p>${choices}<h3>Zukunftsvergleich</h3><p class="muted">TR-Tagesgeld: zeitabhängige Zinsen – 2,00 % bis 16.06.2026, 2,25 % vom 17.06. bis 15.09.2026, 2,50 % vom 16.09. bis 22.12.2026 und 2,75 % ab 23.12.2026 (für die Zukunft als konstant angenommen). Sparkasse-Tagesgeld: 0,80 % bis 30.06.2026, 0,90 % vom 01.07. bis 19.09.2026 und 1,00 % ab 20.09.2026 (für die Zukunft als konstant angenommen). Vier Modelle: nur Zinsen, Nettozufluss aufs Tagesgeld mit separat berücksichtigten Dividenden, tatsächliche Ø Vermögenssteigerung (linear ohne zusätzliche Erträge) oder rechnerischer Ø Überschuss aus Einnahmen minus Amex. Bei gleichem Kalenderstichtag beginnen zusätzliche Einzahlungen bzw. die lineare Fortschreibung für alle Szenarien erst ab dem neuesten ausgewählten Stichtag; ältere Guthaben werden bis dahin nur verzinst. Nettozuflüsse und Dividenden werden monatlich auf TR-Tagesgeld gerechnet; bei negativer Nettoveränderung werden Entnahmen auf TR begrenzt. Dividenden werden im Nettozufluss einmal abgezogen und für die Prognose einmal hinzugefügt.</p><p class="muted"><strong>Aktuelles Szenario: ${compareSavingModeV125==='none'?'Nur Zinsen – ohne weitere Einzahlungen':compareSavingModeV125==='net'?'Nettozufluss Tagesgeld + durchschnittliche Dividenden':compareSavingModeV125==='growth'?'Tatsächliche Ø Vermögenssteigerung – linear ohne zusätzliche Zinsen':'Rechnerische Ø Sparrate (Einnahmen − Amex)'}</strong>${withSavingV126&&commonSavingStartV126?' · Gleicher Einzahlungsbeginn für alle: '+displayDateV125(commonSavingStartV126):''}</p>${compareSavingModeV125==='net'?(()=>{const n=netSavingsStatsV130();return n.known?`<p class="muted"><strong>Nachrechnung Nettozufluss:</strong> ${displayDateV125(n.first)} bis ${displayDateV125(n.last)} · ${n.intervals} Monate · Tagesgeld ${fmt(n.start)} → ${fmt(n.end)} · abzüglich ${fmt(n.interest)} Zinsen und ${fmt(n.dividendTotal)} Dividenden = ${fmt(n.totalNet)} Nettoeinzahlungen, Ø ${fmt(n.net)}/Monat + Ø ${fmt(n.dividend)}/Monat Dividenden.</p>`:`<p class="muted"><strong>Nettozufluss nicht zuverlässig berechenbar:</strong> ${esc(n.reason)}. Fehlende Monatswerte bitte ergänzen; es wird keine geschätzte Sparrate eingesetzt.</p>`})():''}${svg}<div class="comparison-legend-v118">${points.map(p=>`<span style="color:${p.color}">● ${esc(displayDateV125(p.s.date))}</span>`).join(' ')}</div>${actual}${actualChart}<p class="muted compare-table-intro-v128">Vergleich der vier Prognosemodelle · Zieldatum, Zinssätze und Sparrate unter „Details“. Auf kleinen Bildschirmen ist die Tabelle seitlich scrollbar.</p><div class="table-wrap compare-table-wrap-v128"><table class="compare-table-v128"><thead><tr><th>Stichtag</th><th>Startkapital</th><th>Prognose</th><th>${compareSavingModeV125==='growth'?'Zusätzliche Zinsen':'Zinsen im Vergleichszeitraum'}</th><th>${compareSavingModeV125==='growth'?'Vermögenszuwachs':'Sparraten-Effekt inkl. Zinsen'}</th><th>Differenz zu heute</th></tr></thead><tbody>${rows}</tbody></table></div><p class="muted">Differenz zu heute = Prognose des neuesten ausgewählten Stichtags minus jeweilige Prognose. Ein positiver Wert bedeutet, dass die heutige Prognose höher liegt; beim neuesten Stichtag ist die Differenz 0 €. Bei „Gleiche Laufzeit“ werden gleich lange Zeiträume, aber unterschiedliche Zieldaten verglichen. Der Nettozufluss ist eine Schätzung aus aufeinanderfolgenden Monatsständen abzüglich der dort verbuchten Zinsen und Dividenden; interne Umbuchungen und unvollständige Monate können die Aussagekraft einschränken. Bei gleichem Kalenderstichtag zeigt die Zinsspalte ausschließlich Zinsen ab dem neuesten ausgewählten Stichtag. Historische Zinsen davor sind in der Prognose enthalten, aber nicht als künftige Zinsen ausgewiesen. Das Gesamtvermögen enthält auch unverzinste Positionen. Unter „Details“ steht das verzinste Tagesgeld. Die Kapitalhistorie enthält keine Aktien oder Girokonten. Monatsenddaten sind Zuordnungen, keine nachgewiesenen Tagesstände. Aktien und Girokonten aus vollständigen Backups bleiben konstant. Die Prognosen sind Modellrechnungen, keine garantierten Erträge.</p>`;
 $('compareGroupingV118').onchange=e=>{compareMonthlyV118=e.target.value==='monthly';compareSelectedV118=[];renderCompareV118()};
 $('compareModeV118').onchange=e=>{compareModeV118=e.target.value;renderCompareV118()};
 
 $('compareSavingModeV125').onchange=e=>{compareSavingModeV125=e.target.value;renderCompareV118()};
 $('compareHorizonV118').onchange=e=>{compareMonthsV118=Number(e.target.value);renderCompareV118()};
 $('compareAddButtonV121').onclick=()=>{const id=$('compareAddV121').value;if(id&&!compareSelectedV118.includes(id)&&compareSelectedV118.length<10){compareSelectedV118.push(id);renderCompareV118()}};
 host.querySelectorAll('[data-compare-remove]').forEach(el=>el.onclick=()=>{compareSelectedV118=compareSelectedV118.filter(id=>id!==el.dataset.compareRemove);renderCompareV118()});
}
function downloadArchiveV118(){const a=document.createElement('a'),blob=new Blob([JSON.stringify({format:'finanzen-statistik-v118',snapshots:archiveDatesV118()},null,2)],{type:'application/json'});a.href=URL.createObjectURL(blob);a.download='finanzen-statistik-archiv-'+localDateKeyV110()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function bindArchiveV118(){
 $('importCompareV118').onchange=async e=>{const files=[...e.target.files];let count=0;const archive=readArchiveV118();for(const f of files){try{const d=JSON.parse(await f.text());if(d.format==='finanzen-statistik-v118'&&Array.isArray(d.snapshots)){for(const s of d.snapshots){if(s.date&&Array.isArray(s.assets)&&!archive.some(x=>x.id===s.id)){archive.push(s);count++}}continue}const match=f.name.match(/(20\d{2}-\d{2}-\d{2})/);if(!match){alert('Für '+f.name+' fehlt ein Datum im Dateinamen (JJJJ-MM-TT).');continue}const s=snapshotFromBackupV118(d,match[1],f.name,'Importiertes Backup');if(!archive.some(x=>x.date===s.date&&x.source==='Importiertes Backup'&&snapshotWealthV118(x)===snapshotWealthV118(s))){archive.push(s);count++}}catch(err){alert('Nicht lesbar: '+f.name+' – '+err.message)}}writeArchiveV118(archive);e.target.value='';renderCompareV118();alert(count+' Momentaufnahme(n) gespeichert. Die aktuellen Finanzdaten wurden nicht ersetzt.')};
 $('exportCompareV118').onclick=downloadArchiveV118;
 $('captureCompareV118').onclick=()=>{captureArchiveV118();renderCompareV118()};
}
initArchiveV118();captureArchiveV118();bindArchiveV118();renderCompareV118();
const __saveArchiveV118=save;save=function(){__saveArchiveV118();captureArchiveV118();renderCompareV118()};
const __renderAllArchiveV118=renderAll;renderAll=function(){__renderAllArchiveV118();renderCompareV118()};

// V133: independent planning assumptions, stored in the normal backup.
function futureNetV133(gross, contribution=21.75){
 const annual=gross*12, social=annual*contribution/100;
 const x=Math.max(0,annual-social-1230-36), y=(x-12348)/10000,z=(x-17799)/10000;
 const tax=x<=12348?0:x<=17799?(914.51*y+1400)*y:x<=69878?(173.1*z+2397)*z+1034.87:x<=277825?.42*x-11135.63:.45*x-19470.38;
 return Math.max(0,(annual-social-tax)/12);
}
function futureSimV133(p,h,salary,goals,until=null,override=null){
 const today=new Date();today.setHours(0,0,0,0);const end=new Date(p.end+'T00:00:00');end.setDate(end.getDate()+1);
 const start=Number(p.capital), assets=data.assets.filter(a=>a.type==='savings');
 const original=totalWealth(),scale=original>0?start/original:0;
 let accounts=assets.map(a=>({balance:Number(a.balance||0)*scale,rate:isTrCashV122(a)?p.trRate:isSparkasseSavingsV124(a)?p.spkRate:Number(a.rate||0),tr:isTrCashV122(a)}));
 if(!accounts.some(a=>a.tr))accounts.push({balance:0,rate:p.trRate,tr:true});
 let paidLoans=[],loans=[],tr=accounts.find(a=>a.tr),other=start-accounts.reduce((s,a)=>s+a.balance,0),interest=0,div=0,shifts=0,workdays=0,workhours=0,studentSaving=0,studyEnd=null,idx=0,reserved=0,results=[],d=new Date(today);
 const gross=salary*h/p.full/12,net=p.manualNet!==null&&h===p.hours&&salary===p[p.scenario]?p.manualNet:futureNetV133(gross,p.social),saving=override??(net+p.side-p.living-p.debt);
 const wealth=()=>other+accounts.reduce((s,a)=>s+a.balance,0);
 const withdraw=n=>{for(const a of [tr,...accounts.filter(a=>a!==tr)]){const take=Math.min(Math.max(0,a.balance),n);a.balance-=take;n-=take;}other-=n;};
 const hit=()=>{while(idx<goals.length&&wealth()+1e-7>=reserved+goals[idx].amount){const g=goals[idx];if(g.loan>0&&(g.payment+g.extra<=g.loan*p.loanRate/1200||d<end||saving+1e-7<loans.reduce((a,l)=>a+l.payment+l.extra,0)+g.payment+g.extra))break;idx++;if(g.keep)reserved+=g.amount;else withdraw(g.amount);if(g.loan>0)loans.push({name:g.name,balance:g.loan,payment:g.payment,rate:p.loanRate,interest:0,extra:g.extra});results.push({...g,date:localDateKeyV110(d),days:Math.round((d-today)/86400000),shifts,workdays,workhours,interest,div,wealth:wealth()});}};
 hit(); const limit=until?new Date(until+'T00:00:00'):new Date(9999,11,31);
 while(d<limit&&(d<end||idx<goals.length||(!until&&loans.length))){
  if(d>=end&&!loans.length&&idx<goals.length){const g=goals[idx];if(g.loan>0&&(saving+1e-7<g.payment+g.extra||g.payment+g.extra<=g.loan*p.loanRate/1200))break;const flow=saving+p.dividend;const growth=accounts.reduce((v,a)=>v+Math.max(0,a.balance)*Math.max(0,a.rate)/1200,0);if(wealth()<reserved+g.amount&&flow+growth<=0&&flow<=0)break;if(wealth()<reserved+g.amount&&flow<=0&&growth===0)break;}
  const student=d<end, next=new Date(d);next.setDate(next.getDate()+1);const fraction=1/new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
  for(const a of accounts){const i=Math.max(0,a.balance)*Math.expm1(Math.log1p(Math.max(0,a.rate)/100/12)*fraction);a.balance+=i;interest+=i;}
  let loanCost=0;for(const l of loans){const charge=l.balance*Math.max(0,l.rate)/1200*fraction;l.balance+=charge;l.interest+=charge;const pay=Math.min(l.balance,(l.payment+l.extra)*fraction);l.balance-=pay;loanCost+=pay;}for(const l of loans)if(l.balance<=0.000001)paidLoans.push({...l,date:localDateKeyV110(next)});loans=loans.filter(l=>l.balance>0.000001);const deposit=(student?p.student+p.studentSide:saving)*fraction-loanCost, dividend=p.dividend*fraction;div+=dividend;
  if(deposit+dividend>=0)tr.balance+=deposit+dividend;else withdraw(-deposit-dividend);
  if(student){shifts+=p.shifts*fraction;studentSaving+=deposit;}else{workdays+=p.days/7;workhours+=h/7;}
  d=next;hit();if(!studyEnd&&d>=end)studyEnd={wealth:wealth(),shifts,studentSaving,interest,div};
 }
 return {results,paidLoans,studyEnd:studyEnd||{wealth:wealth(),shifts,studentSaving,interest,div},gross,net,saving,all:idx===goals.length,wealth:wealth(),reserved,remaining:goals.slice(idx).reduce((s,g)=>s+g.amount,0)};
}
function loanPaymentV135(loan,p){if(!loan)return 0;const r=p.loanRate/1200,n=Math.max(1,p.loanYears*12);return p.loanMode==='years'?(r?loan*r/-Math.expm1(-n*Math.log1p(r)):loan/n):p.loanMode==='payment'?p.loanPayment:loan*(p.loanRate+Math.max(.01,p.repay))/1200;}
function loanDetailsV135(g,p){const r=p.loanRate/1200,a=g.payment+g.extra;if(!g.loan)return '';if(a<=g.loan*r)return ' · Nicht tilgbar';const n=r?-Math.log1p(-g.loan*r/a)/Math.log1p(r):g.loan/a;const k=Math.max(0,Math.ceil(n)-1);const rest=r?g.loan*Math.exp(k*Math.log1p(r))-a*Math.expm1(k*Math.log1p(r))/r:g.loan-a*k;return ' · Laufzeit ca. '+(n/12).toFixed(1)+' Jahre · Zinskosten ca. '+fmt(k*a+rest*(1+r)-g.loan);}
function renderFutureV133(){
 const host=$('futureHostV133');if(!host)return;
 const stored=data.futureV133||{},stats=netSavingsStatsV130();
 const defaults={end:'2027-09-30',shifts:7,student:stats.known?stats.net:avgSurplus(),studentSide:0,min:45000,avg:54737,max:65000,scenario:'avg',full:40,hours:28,days:5,manualNet:null,social:21.75,living:fixedMonthly()+(data.amexHistory||[]).reduce((s,r)=>s+Math.abs(Number(r.expenses||0)),0)/Math.max(1,data.amexHistory.length),debt:0,side:0,capital:totalWealth(),trRate:trInterestRateV101(),spkRate:0.9,dividend:dividendMonthly(),equity:20,loanRate:4.2,repay:2,loanMode:"repay",loanYears:20,loanPayment:1240,extraAnnual:0,fees:0,selected:{},targetDate:'2050-12-31',target:'all'};
 const p={...defaults,...stored};const rows=(data.priorityGoals||[]).map((g,i)=>({key:JSON.stringify([g[1],g[2]]),name:g[1]+' – '+g[2],min:Number(g[3])||0,max:Number(g[4])||0,i}));
 const goals=rows.filter(g=>p.selected[g.key]?.on).map(g=>{const a=p.selected[g.key],total=Math.max(0,a.amount??g[a.mode||'min']),finance=!!a.finance,loan=finance?total*(1-Math.min(100,p.equity)/100):0;return {...g,total,finance,loan,payment:loanPaymentV135(loan,p),extra:loan>0?p.extraAnnual/12:0,amount:finance?total-loan+total*p.fees/100:total,keep:!finance&&(a.keep??g.i===0)};});
 const field=(k,label,auto=false)=>`<label>${label}<input data-future="${k}" type="number" step="any" value="${esc(String(typeof p[k]==='number'?Math.round(p[k]*100)/100:p[k]??''))}" ${auto?'placeholder="Automatisch"':''}>${auto?`<button type="button" data-future-reset="${k}">Automatisch</button>`:''}</label>`;
 const select=(k,label,opts)=>`<label>${label}<select data-future="${k}">${opts.map(([v,t])=>`<option value="${esc(String(v))}" ${String(p[k])===String(v)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
 const result=futureSimV133(p,p.hours,p[p.scenario],goals);const study=result.studyEnd;
 const dateText=d=>d?d.split('-').reverse().join('.'):'Nicht erreichbar / Datumsgrenze' ;
 const cards=items=>`<div class="stats-grid">${items.map(([k,v])=>`<div class="stat"><span>${k}</span><strong>${v}</strong></div>`).join('')}</div>`;
 const dash=$('dashFutureV137');
 if(dash){
  const next=goals.find((g,i)=>!result.results[i]||result.results[i].days>0);
  const nextResult=next?result.results[goals.indexOf(next)]:null;
  dash.innerHTML=`<p class="muted">${p.hours} h/Woche · ${esc(({min:'Min',avg:'Durchschnitt',max:'Max'})[p.scenario]||p.scenario)} · ${goals.length} ausgewählte Sparziele</p>`+cards([
   ['Studienende',dateText(p.end)],['Verbleibende Minijob-Einsätze',Math.round(study.shifts)],['Vermögen zum Studienende',fmt(study.wealth)],['Sparrate im Beruf / Monat',fmt(result.saving)],['Nächstes geplantes Sparziel',next?esc(next.name)+' · '+dateText(nextResult?.date):goals.length?'Alle erreicht':'Keine ausgewählt'],['Alle ausgewählten Ziele',goals.length?dateText(result.all?result.results.at(-1)?.date:null):'–']
  ])+`<p class="muted">Prognose inkl. Zinsen und Dividenden; bei Finanzierung Anschaffung, nicht vollständige Tilgung.</p>`;
  $('dashFutureOpenV137').onclick=()=>document.querySelector('.tab[data-page="'+host.closest('.page').id+'"]')?.click();
 }
 const table=(headers,body)=>`<div class="table-wrap"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
 host.innerHTML=`<article class="card"><h3>1. Studium</h3><div class="future-grid"><label>Studienende<input type="date" data-future="end" value="${esc(p.end)}"></label>${field('shifts','Einsätze pro Monat')}${field('student','Monatliche Sparrate (€), ohne Erträge',true)}${field('studentSide','Nebeneinkommen netto / Monat (€)')}</div><p class="muted">Automatik: ${stats.known?`Nettozufluss ${fmt(stats.totalNet)} / ${stats.intervals} Monate = ${fmt(stats.net)}`:`Ø rechnerischer Überschuss ${fmt(avgSurplus())}`}; ohne Zinsen und Dividenden beim Nettozufluss.</p>${cards([['Verbleibende Einsätze (ca.)',Math.round(study.shifts)],['Zusätzlich gespart',fmt(study.studentSaving)],['Zinsen + Dividenden',fmt(study.interest+study.div)],['Vermögen zum Studienende',fmt(study.wealth)]])}</article>
 <article class="card"><h3>2. Berufseinstieg – konstante Arbeitszeit</h3><div class="future-grid">${field('min','Min Jahresbrutto Vollzeit')}${field('avg','Ø Jahresbrutto Vollzeit')}${field('max','Max Jahresbrutto Vollzeit')}${select('scenario','Gehaltsszenario',[['min','Min'],['avg','Durchschnitt'],['max','Max']])}${field('full','Vollzeitstunden pro Woche')}${select('hours','Wochenstunden',[[25,'25 h'],[28,'28 h'],[30,'30 h'],[35,'35 h']])}${field('days','Arbeitstage pro Woche')}${field('social','Geschätzter Sozialabgabenanteil (%)')}${field('manualNet','Netto manuell (€), leer = automatisch',true)}${field('living','Lebenshaltung inkl. Fixkosten (€)',true)}${field('debt','Kreditraten pro Monat (€)')}${field('side','Nebeneinkommen netto pro Monat (€)')}</div><p class="muted">Automatik: Fixkosten ${fmt(fixedMonthly())} + Ø Amex ${fmt(defaults.living-fixedMonthly())} (${(data.amexHistory||[]).length} Einträge). Überschneidungen ggf. manuell korrigieren.</p>${cards([['Brutto / Monat',fmt(result.gross)],['Netto / Monat (geschätzt)',fmt(result.net)],['Sparrate / Monat',fmt(result.saving)],['Sparrate / Jahr',fmt(result.saving*12)]])}<p class="muted">Netto-Näherung: Steuerklasse I, Tarif 2026, pauschale Sozialabgaben, ohne Kirchensteuer/Soli; keine verbindliche Lohnabrechnung. Manuelles Netto gilt für das gewählte Szenario und die gewählte Arbeitszeit.</p>${table(['Wochenstunden','Min brutto/netto mtl.','Ø brutto/netto mtl.','Max brutto/netto mtl.'],[25,28,30,35].map(h=>`<tr><td>${h} h</td>${['min','avg','max'].map(k=>{const b=p[k]*h/p.full/12;return `<td>${fmt(b)} / ${fmt(futureNetV133(b,p.social))}</td>`}).join('')}</tr>`).join(''))}</article>
 <article class="card"><h3>3. Vermögen und Erträge</h3><div class="future-grid">${field('capital','Startvermögen (€)',true)}${field('trRate','TR-Zins p.a. (%)',true)}${field('spkRate','Sparkasse-Zins p.a. (%)')}${field('dividend','Dividenden monatlich (€)',true)}</div><p class="muted">Kontenaufteilung aus aktuellen Daten, bei manuellem Startvermögen proportional skaliert. Neue Sparbeträge und Dividenden auf TR; Zinseszins monatlich, zeitanteilig gerechnet. Aktien/Giro ohne Kurswachstum; Ziele werden in Stammdaten-Reihenfolge finanziert. Bei Ausgaben werden zuerst Tagesgeld, dann übriges Vermögen verwendet. Bestehende manuelle Kreditraten sind laufende Ausgaben; neue Finanzierungen werden bis zur Tilgung simuliert.</p></article>
 <article class="card"><h3>4. Vorhandene Sparziele auswählen</h3><div class="future-grid">${field('equity','Eigenkapital (%)')}${field('loanRate','Kredit-Sollzins p.a. (%)')}${select('loanMode','Kreditberechnung',[['repay','Anfängliche Tilgung'],['years','Gewünschte Laufzeit'],['payment','Gewünschte Monatsrate']])}${p.loanMode==='years'?field('loanYears','Laufzeit (Jahre)'):p.loanMode==='payment'?field('loanPayment','Monatsrate (€)'):field('repay','Anfängliche Tilgung p.a. (%)')}${field('extraAnnual','Sondertilgung pro Jahr (€), monatlich verteilt')}${field('fees','Zusätzliche Nebenkosten (%)')}</div><p class="muted">Richtwerte Dezember 2026: 20–30 % Eigenkapital plus Kaufnebenkosten (Verbraucherzentrale), Bauzinsen rund 4–4,5 %. Modell: konstanter Sollzins bis Tilgung, keine Kreditzusage. Nebenkosten nur ergänzen, wenn nicht bereits im Zielbetrag enthalten. Finanzierung frühestens ab Berufseinstieg und bei ausreichendem laufendem Überschuss. Raten reduzieren die Sparrate für spätere Ziele bis zur Tilgung.</p><button id="futureAllV133">Alle auswählen</button> <button id="futureNoneV133">Auswahl löschen</button>${rows.map((g,i)=>{const a=p.selected[g.key]||{};return `<div class="future-goal"><label><input type="checkbox" data-fgoal="${i}" data-kind="on" ${a.on?'checked':''}> ${esc(g.name)}</label>${a.on?`<div class="future-grid"><select data-fgoal="${i}" data-kind="mode"><option value="min" ${a.mode!=='max'?'selected':''}>Min ${fmt(g.min)}</option><option value="max" ${a.mode==='max'?'selected':''}>Max ${fmt(g.max)}</option></select><input type="number" step="any" min="0" placeholder="Eigener Betrag" value="${a.amount??''}" data-fgoal="${i}" data-kind="amount"><label><input type="checkbox" data-fgoal="${i}" data-kind="keep" ${(a.keep??i===0)?'checked':''}> Betrag behalten / reservieren</label><label><input type="checkbox" data-fgoal="${i}" data-kind="finance" ${a.finance?'checked':''}> Mit Finanzierung</label></div>${a.finance?(()=>{const f=goals.find(x=>x.key===g.key);return `<p>Eigenmittel inkl. zusätzlicher Nebenkosten: ${fmt(f.amount)} · Darlehen: ${fmt(f.loan)} · Rate: ${fmt(f.payment)}/Monat + ${fmt(f.extra)} Sondertilgung${loanDetailsV135(f,p)}</p>`})():''}`:''}</div>`}).join('')}</article>
 <article class="card"><h3>5. Ergebnisse und Zeitstrahl</h3>${goals.length?table(['Sparziel','Eigenmittel / Betrag','Kredit / Rate','Datum','Dauer','Minijob-Einsätze','Berufstage / Stunden','Zinsen / Dividenden','Restvermögen'],goals.map((g,i)=>{const r=result.results[i];return `<tr><td>${esc(g.name)}</td><td>${fmt(g.amount)}</td><td>${g.finance?fmt(g.loan)+' / '+fmt(g.payment)+' mtl.':'–'}</td><td>${dateText(r?.date)}</td><td>${r?Math.round(r.days/30.4375)+' Mon.':'–'}</td><td>${r?Math.round(r.shifts):'–'}</td><td>${r?Math.round(r.workdays)+' / '+Math.round(r.workhours):'–'}</td><td>${r?fmt(r.interest)+' / '+fmt(r.div):'–'}</td><td>${r?fmt(r.wealth):'–'}</td></tr>`}).join('')):'Bitte Sparziele auswählen.'}<h4>Alle ausgewählten Ziele (bei Finanzierung: Anschaffung, nicht schuldenfrei): ${goals.length?dateText(result.all?result.results.at(-1)?.date:null):'–'}</h4><div class="future-timeline"><div>Heute · ${fmt(p.capital)}</div>${[...result.results.map(r=>({date:r.date,text:esc(r.name)+' · '+fmt(r.amount)})),...result.paidLoans.map(r=>({date:r.date,text:esc(r.name)+' – vollständig getilgt · Zinskosten '+fmt(r.interest)})),{date:p.end,text:'Studienende · '+fmt(study.wealth)}].sort((a,b)=>a.date.localeCompare(b.date)).map(r=>`<div><strong>${dateText(r.date)}</strong> · ${r.text}</div>`).join('')}</div><h4>Arbeitszeitvergleich – gleiche Arbeitszeit bis zum letzten Ziel</h4>${table(['Stunden/Woche','Sparrate/Monat',...goals.map(g=>esc(g.name)),'Alle Ziele'],[25,28,30,35].map(h=>{const r=futureSimV133(p,h,p[p.scenario],goals);return `<tr><td>${h}</td><td>${fmt(r.saving)}</td>${goals.map((g,i)=>`<td>${dateText(r.results[i]?.date)}</td>`).join('')}<td>${goals.length?dateText(r.all?r.results.at(-1)?.date:null):'–'}</td></tr>`}).join(''))}</article>
 <article class="card"><h3>6. Wunschdatum</h3><div class="future-grid"><label>Zieldatum<input type="date" data-future="targetDate" value="${esc(p.targetDate)}"></label>${select('target','Ziel',[['all','Alle ausgewählten Ziele'],...goals.map(g=>[g.key,g.name])])}</div><div id="futureReverseV133"></div></article>`;
 const update=(k,v)=>{data.futureV133={...(data.futureV133||{}),[k]:v};localStorage.setItem(STORAGE_KEY,JSON.stringify(data));renderFutureV133()};
 host.querySelectorAll('[data-future]').forEach(el=>el.onchange=()=>{const k=el.dataset.future;let v=el.value;if(el.type==='number'||['hours'].includes(k)){v=v===''?null:Number(v);if(v!==null&&!Number.isFinite(v))return;if(k==='full')v=Math.max(1,v||40);if(k==='days')v=Math.max(1,Math.min(7,v||5));if(k==='equity')v=Math.max(0,Math.min(100,v||0));if(k==='social')v=Math.max(0,Math.min(50,v||0));if(k!=='student'&&k!=='side'&&k!=='studentSide'&&v!==null)v=Math.max(0,v);if(v===null&&k!=='manualNet'){const next={...(data.futureV133||{})};delete next[k];data.futureV133=next;localStorage.setItem(STORAGE_KEY,JSON.stringify(data));renderFutureV133();return;}}if(v==='')return;update(k,v)});
 host.querySelectorAll('[data-future-reset]').forEach(el=>el.onclick=()=>{const next={...(data.futureV133||{})};delete next[el.dataset.futureReset];data.futureV133=next;localStorage.setItem(STORAGE_KEY,JSON.stringify(data));renderFutureV133()});
 host.querySelectorAll('[data-fgoal]').forEach(el=>el.onchange=()=>{const g=rows[Number(el.dataset.fgoal)],k=el.dataset.kind,a={...p.selected[g.key]};a[k]=el.type==='checkbox'?el.checked:k==='amount'?(el.value===''?null:Math.max(0,Number(el.value))):el.value;update('selected',{...p.selected,[g.key]:a})});
 $('futureAllV133').onclick=()=>update('selected',Object.fromEntries(rows.map(g=>[g.key,{...p.selected[g.key],on:true}])));$('futureNoneV133').onclick=()=>update('selected',{});
 const target=p.target==='all'?goals:goals.slice(0,goals.findIndex(g=>g.key===p.target)+1);const rev=$('futureReverseV133');
 if(target.length&&p.targetDate>=localDateKeyV110()){let lo=0,hi=1000000;const feasible=s=>futureSimV133(p,p.hours,p[p.scenario],target,p.targetDate,s).all;if(feasible(hi)){for(let i=0;i<32;i++){const m=(lo+hi)/2;if(feasible(m))hi=m;else lo=m;}const required=hi+p.living+p.debt-p.side;let a=0,b=1000000;for(let i=0;i<32;i++){const m=(a+b)/2;if(futureNetV133(m*p.hours/p.full/12,p.social)>=required)b=m;else a=m;}const options=[25,28,30,35].filter(h=>futureSimV133(p,h,p[p.scenario],target,p.targetDate).all);rev.innerHTML=`<p>Benötigte monatliche Sparrate im Beruf: <strong>${fmt(hi)}</strong> · benötigtes Netto: ${fmt(Math.max(0,required))} · geschätztes Vollzeit-Jahresbrutto bei ${p.hours} h: ${fmt(b)}.</p><p>Mit gewähltem Gehalt ausreichende Arbeitszeiten: ${options.length?options.join(', ')+' h':'Keine der vier Varianten'}.</p>`;}else rev.textContent='Mit diesen Annahmen bis zum Wunschdatum nicht erreichbar.';}else rev.textContent='Bitte Ziele und ein gültiges Wunschdatum wählen.';
}
const renderAllBeforeV133=renderAll;renderAll=function(){renderAllBeforeV133();renderFutureV133()};
renderFutureV133();
