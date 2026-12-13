(() => {
"use strict";
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();try{tg.setHeaderColor("#09090D");tg.setBackgroundColor("#09090D")}catch(_){}}
const KEY="discipline-rpg-player-v2";
const initial={schemaVersion:2,profile:{displayName:"Путник Бездны",title:"Новичок"},progression:{level:1,totalXp:0,currentLevelXp:0,reserveStatPoints:0},history:[],stats:{strength:1,intelligence:1,discipline:1,energy:1},statPointsEarned:{strength:0,intelligence:0,discipline:0,energy:0},currency:{coins:0},inventory:{items:[],equipped:{helmet:null,armor:null,accessory:null,effect:null}},achievements:[],tasks:{dailyDate:"",weeklyKey:"",monthlyKey:"",daily:[],weekly:[],monthly:[]},quests:[],settings:{reducedMotion:false,permanentHabits:[],focus:"balanced",recentDailyTaskIds:[]}};
const taskPool={
daily:[
{id:"d-strength-1",title:"Разбуди силу",description:"Выполни короткую физическую тренировку по своему уровню.",stat:"strength",secondary:"discipline",difficulty:"easy",kind:"СИЛА"},
{id:"d-intelligence-1",title:"Пища для разума",description:"Прочитай несколько страниц книги или изучи новую тему.",stat:"intelligence",secondary:"discipline",difficulty:"medium",kind:"ИНТЕЛЛЕКТ"},
{id:"d-discipline-1",title:"Первый шаг",description:"Выбери одну отложенную задачу и доведи её до результата.",stat:"discipline",secondary:"intelligence",difficulty:"medium",kind:"ДИСЦИПЛИНА"},
{id:"d-discipline-2",title:"Час без отвлечений",description:"Удели важному делу время без переключения на постороннее.",stat:"discipline",secondary:"energy",difficulty:"easy",kind:"ДИСЦИПЛИНА"},
{id:"d-energy-1",title:"Заряд энергии",description:"Выйди на прогулку или выбери лёгкую активность для восстановления.",stat:"energy",secondary:"strength",difficulty:"easy",kind:"ЭНЕРГИЯ"}
],
weekly:[
{id:"w-strength-1",title:"Неделя движения",description:"Проведи три физические активности за неделю.",stat:"strength",secondary:"energy",difficulty:"hard",kind:"СИЛА"},
{id:"w-intelligence-1",title:"Новая глава",description:"Выдели время на обучение в три разных дня.",stat:"intelligence",secondary:"discipline",difficulty:"hard",kind:"ИНТЕЛЛЕКТ"},
{id:"w-discipline-1",title:"Порядок в делах",description:"Разбери одну важную отложенную задачу и заверши её.",stat:"discipline",secondary:"intelligence",difficulty:"medium",kind:"ДИСЦИПЛИНА"}
],
monthly:[
{id:"m-strength-1",title:"Испытание выносливости",description:"Сформируй и выполни личную цель по физической активности.",stat:"strength",secondary:"discipline",difficulty:"veryhard",kind:"СИЛА"},
{id:"m-intelligence-1",title:"Месяц развития",description:"Освой новую тему или навык и зафиксируй результат.",stat:"intelligence",secondary:"discipline",difficulty:"veryhard",kind:"ИНТЕЛЛЕКТ"}
]};
const habitCatalog=[{"id":"habit-walk","title":"Ежедневная прогулка","description":"Прогуляйся в комфортном темпе.","stat":"energy","secondary":"strength","difficulty":"easy","kind":"ЭНЕРГИЯ"},{"id":"habit-mobility","title":"Разминка и подвижность","description":"Сделай короткую разминку или упражнения на подвижность.","stat":"energy","secondary":"strength","difficulty":"easy","kind":"ЭНЕРГИЯ"},{"id":"habit-water","title":"Осознанное восстановление","description":"Устрой короткую паузу и восстановись без телефона.","stat":"energy","secondary":"discipline","difficulty":"easy","kind":"ЭНЕРГИЯ"},{"id":"habit-reading","title":"Чтение каждый день","description":"Прочитай несколько страниц книги.","stat":"intelligence","secondary":"discipline","difficulty":"easy","kind":"ИНТЕЛЛЕКТ"},{"id":"habit-learning","title":"Изучение нового","description":"Удели время изучению языка, темы или навыка.","stat":"intelligence","secondary":"discipline","difficulty":"medium","kind":"ИНТЕЛЛЕКТ"},{"id":"habit-notes","title":"Запиши полезную мысль","description":"Зафиксируй одну новую идею или вывод.","stat":"intelligence","secondary":"discipline","difficulty":"easy","kind":"ИНТЕЛЛЕКТ"},{"id":"habit-plan","title":"План на день","description":"Определи одну главную задачу и первый шаг к ней.","stat":"discipline","secondary":"intelligence","difficulty":"easy","kind":"ДИСЦИПЛИНА"},{"id":"habit-focus","title":"Фокус без отвлечений","description":"Поработай над важным делом без переключений.","stat":"discipline","secondary":"energy","difficulty":"medium","kind":"ДИСЦИПЛИНА"},{"id":"habit-tidy","title":"Порядок вокруг","description":"Наведи порядок в одной небольшой зоне.","stat":"discipline","secondary":"energy","difficulty":"easy","kind":"ДИСЦИПЛИНА"},{"id":"habit-workout","title":"Физическая активность","description":"Выполни короткую тренировку по своему уровню.","stat":"strength","secondary":"discipline","difficulty":"medium","kind":"СИЛА"},{"id":"habit-pushups","title":"Упражнения с собственным весом","description":"Сделай подходы простых упражнений по своим возможностям.","stat":"strength","secondary":"energy","difficulty":"easy","kind":"СИЛА"},{"id":"habit-stretch","title":"Лёгкая активность","description":"Добавь немного движения в течение дня.","stat":"strength","secondary":"energy","difficulty":"easy","kind":"СИЛА"}];
const rotatingTaskPool=[
{id:"r-strength-workout",title:"Тренировка по плану",description:"Выполни короткую силовую тренировку, подходящую твоему уровню.",stat:"strength",secondary:"discipline",difficulty:"medium",kind:"СИЛА"},
{id:"r-strength-bodyweight",title:"Сила собственного тела",description:"Сделай несколько подходов упражнений с собственным весом.",stat:"strength",secondary:"energy",difficulty:"easy",kind:"СИЛА"},
{id:"r-strength-cardio",title:"Проверка выносливости",description:"Добавь кардио-нагрузку в комфортном для себя темпе.",stat:"strength",secondary:"energy",difficulty:"hard",kind:"СИЛА"},
{id:"r-strength-progress",title:"Шаг к силовой цели",description:"Поработай над одним упражнением и зафиксируй личный прогресс.",stat:"strength",secondary:"discipline",difficulty:"medium",kind:"СИЛА"},
{id:"r-intelligence-reading",title:"Несколько страниц вперёд",description:"Прочитай выбранный материал и выдели одну важную мысль.",stat:"intelligence",secondary:"discipline",difficulty:"easy",kind:"ИНТЕЛЛЕКТ"},
{id:"r-intelligence-learning",title:"Новый навык",description:"Изучи небольшой новый фрагмент темы или практического навыка.",stat:"intelligence",secondary:"discipline",difficulty:"medium",kind:"ИНТЕЛЛЕКТ"},
{id:"r-intelligence-language",title:"Языковая практика",description:"Потренируй иностранный язык: слова, аудирование или разговор.",stat:"intelligence",secondary:"discipline",difficulty:"medium",kind:"ИНТЕЛЛЕКТ"},
{id:"r-intelligence-deep",title:"Глубокое изучение",description:"Разберись в сложной теме и запиши краткий конспект.",stat:"intelligence",secondary:"discipline",difficulty:"hard",kind:"ИНТЕЛЛЕКТ"},
{id:"r-discipline-plan",title:"Главный приоритет",description:"Определи самое важное дело и выполни первый конкретный шаг.",stat:"discipline",secondary:"intelligence",difficulty:"easy",kind:"ДИСЦИПЛИНА"},
{id:"r-discipline-focus",title:"Работа без переключений",description:"Проведи один сфокусированный рабочий отрезок без отвлечений.",stat:"discipline",secondary:"energy",difficulty:"medium",kind:"ДИСЦИПЛИНА"},
{id:"r-discipline-finish",title:"Закрой отложенное дело",description:"Выбери одно небольшое отложенное дело и доведи его до конца.",stat:"discipline",secondary:"intelligence",difficulty:"medium",kind:"ДИСЦИПЛИНА"},
{id:"r-discipline-order",title:"Наведи порядок",description:"Упорядочь рабочее пространство или список ближайших задач.",stat:"discipline",secondary:"energy",difficulty:"easy",kind:"ДИСЦИПЛИНА"},
{id:"r-energy-walk",title:"Прогулка для перезагрузки",description:"Выйди на прогулку и дай себе немного движения и свежего воздуха.",stat:"energy",secondary:"strength",difficulty:"easy",kind:"ЭНЕРГИЯ"},
{id:"r-energy-mobility",title:"Подвижность тела",description:"Сделай спокойную разминку или упражнения на подвижность.",stat:"energy",secondary:"strength",difficulty:"easy",kind:"ЭНЕРГИЯ"},
{id:"r-energy-sleep",title:"Подготовься к восстановлению",description:"Заранее убери один фактор, который мешает полноценному отдыху.",stat:"energy",secondary:"discipline",difficulty:"medium",kind:"ЭНЕРГИЯ"},
{id:"r-energy-outdoor",title:"Активное восстановление",description:"Выбери лёгкую активность, после которой почувствуешь себя бодрее.",stat:"energy",secondary:"strength",difficulty:"medium",kind:"ЭНЕРГИЯ"}
];
const xpBase={easy:5,medium:15,hard:25,veryhard:40,challenge:70};
const spBase={easy:1,medium:2,hard:3,veryhard:5,challenge:8};
const difficultyNames={easy:"Лёгкое",medium:"Среднее",hard:"Сложное",veryhard:"Очень сложное",challenge:"Испытание"};
const questRewardConfig={
 easy:{xp:10,sp:1,coins:10,drops:1},
 medium:{xp:30,sp:2,coins:20,drops:1},
 hard:{xp:50,sp:3,coins:35,drops:2},
 veryhard:{xp:80,sp:5,coins:55,drops:3},
 challenge:{xp:140,sp:8,coins:80,drops:4}
};
const questRarityOrder=["Обычный","Редкий","Сверхредкий","Эпический","Мифический","Легендарный"];
const questRarityBase=[50,25,12,7,4,2];
const questRarityItems=[
 {id:"relic-worn-mark",name:"Потрёпанный знак путника",rarity:"Обычный"},
 {id:"relic-silver-seal",name:"Серебряная печать",rarity:"Редкий"},
 {id:"relic-gloom-crystal",name:"Кристалл сумрачной силы",rarity:"Сверхредкий"},
 {id:"relic-ancient-shard",name:"Осколок древнего артефакта",rarity:"Эпический"},
 {id:"relic-crimson-heart",name:"Сердце багрового пламени",rarity:"Мифический"},
 {id:"relic-abyss-relic",name:"Реликвия Бездны",rarity:"Легендарный"}
];
const questDifficultyLootMods={
 easy:[1,1,1,1,1,1],
 medium:[.98,1.02,1.08,1.12,1.18,1.25],
 hard:[.92,1.05,1.18,1.35,1.6,1.9],
 veryhard:[.85,1,1.2,1.5,2,2.6],
 challenge:[.75,.95,1.25,1.7,2.5,3.5]
};
const questTypeLootMods={
 ordinary:[1,1,1,1,1,1],
 special:[.95,1,1.1,1.2,1.35,1.5],
 chain:[1,1.05,1.1,1.15,1.2,1.25],
 trial:[.9,.98,1.12,1.35,1.75,2.2]
};
const statNames={strength:"Сила",intelligence:"Интеллект",discipline:"Дисциплина",energy:"Энергия"};
function clone(v){return JSON.parse(JSON.stringify(v))}
function load(){
 try{
  const v=JSON.parse(localStorage.getItem(KEY)||"null");
  if(!v||v.schemaVersion!==2)return clone(initial);
  const p={...clone(initial),...v};
  p.progression={...initial.progression,...v.progression};
  p.stats={...initial.stats,...v.stats};
  p.statPointsEarned={...initial.statPointsEarned,...v.statPointsEarned};
  p.currency={...initial.currency,...v.currency};
  p.inventory={...initial.inventory,...v.inventory};
  p.inventory.items=Array.isArray(p.inventory.items)?p.inventory.items:[];
  p.inventory.equipped={...initial.inventory.equipped,...(v.inventory?.equipped||{})};
  p.achievements=Array.isArray(p.achievements)?p.achievements:[];
  p.tasks={...initial.tasks,...v.tasks};
  p.quests=Array.isArray(v.quests)?v.quests:[];
  p.history=Array.isArray(v.history)?v.history:[];
  p.settings={...initial.settings,...(v.settings||{})};
  p.settings.permanentHabits=Array.isArray(p.settings.permanentHabits)?p.settings.permanentHabits:[];
  p.settings.focus=["balanced","strength","intelligence","discipline","energy"].includes(p.settings.focus)?p.settings.focus:"balanced";
  p.settings.recentDailyTaskIds=Array.isArray(p.settings.recentDailyTaskIds)?p.settings.recentDailyTaskIds:[];
  return p;
 }catch(_){return clone(initial)}
}
const player=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(player))}catch(_){toast("Не удалось сохранить данные на устройстве")}}
window.addEventListener("pagehide",save);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")save()});
const screens=[...document.querySelectorAll("[data-screen]")],nav=[...document.querySelectorAll("[data-nav]")];
const titles={inventory:"Инвентарь",shop:"Магазин",achievements:"Достижения",statistics:"Статистика",profile:"Профиль",settings:"Настройки"};
function show(name){screens.forEach(s=>s.classList.toggle("is-active",s.dataset.screen===name));nav.forEach(n=>n.classList.toggle("is-active",n.dataset.nav===name));const sub=document.getElementById("subpage-view");if(sub)sub.hidden=true;if(name==="character")renderCharacter();window.scrollTo({top:0,behavior:"smooth"})}
nav.forEach(n=>n.addEventListener("click",()=>show(n.dataset.nav)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
document.querySelectorAll("[data-task-period]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-task-period]").forEach(x=>x.classList.toggle("is-selected",x===b));renderTasks(b.dataset.taskPeriod)}));
const taskFilters={stat:"all",difficulty:"all"};
document.getElementById("task-filter-stat")?.addEventListener("change",event=>{taskFilters.stat=event.target.value;const active=document.querySelector("[data-task-period].is-selected")?.dataset.taskPeriod||"daily";renderTasks(active)});
document.getElementById("task-filter-difficulty")?.addEventListener("change",event=>{taskFilters.difficulty=event.target.value;const active=document.querySelector("[data-task-period].is-selected")?.dataset.taskPeriod||"daily";renderTasks(active)});
let activeQuestType="ordinary",activeQuestStatus="available";
document.querySelectorAll("[data-quest-type]").forEach(b=>b.addEventListener("click",()=>{
 activeQuestType=b.dataset.questType;
 document.querySelectorAll("[data-quest-type]").forEach(x=>x.classList.toggle("is-selected",x===b));
 renderQuests();
}));
document.querySelectorAll("[data-quest-status]").forEach(b=>b.addEventListener("click",()=>{
 activeQuestStatus=b.dataset.questStatus;
 document.querySelectorAll("[data-quest-status]").forEach(x=>x.classList.toggle("is-selected",x===b));
 renderQuests();
}));
const sub=document.getElementById("subpage-view");
document.querySelectorAll("[data-subpage]").forEach(b=>b.addEventListener("click",()=>{
 document.getElementById("subpage-title").textContent=titles[b.dataset.subpage]||"Раздел";
 const activeSubpage=b.dataset.subpage;
 const settingsTools=document.getElementById("settings-tools");
 const genericEmpty=document.getElementById("generic-subpage-empty");
 const achievementsContent=document.getElementById("achievements-content");
 const inventoryContent=document.getElementById("inventory-content");
 const statsContent=document.getElementById("statistics-content");
 // Explicit display state prevents grid/flex CSS from exposing inactive subpages.
 if(settingsTools){const active=activeSubpage==="settings";settingsTools.hidden=!active;settingsTools.style.display=active?"flex":"none";}
 if(genericEmpty){const active=!["settings","statistics","inventory","achievements"].includes(activeSubpage);genericEmpty.hidden=!active;genericEmpty.style.display=active?"":"none";}
 if(achievementsContent){const active=activeSubpage==="achievements";achievementsContent.hidden=!active;achievementsContent.style.display=active?"grid":"none";}
 if(inventoryContent){const active=activeSubpage==="inventory";inventoryContent.hidden=!active;inventoryContent.style.display=active?"grid":"none";}
 if(statsContent){const active=activeSubpage==="statistics";statsContent.hidden=!active;statsContent.style.display=active?"grid":"none";}
 if(activeSubpage==="achievements"){updateAchievements();renderAchievements();}
 if(activeSubpage==="inventory")renderInventory();
 if(activeSubpage==="statistics")renderStatistics();
 sub.hidden=false;sub.scrollIntoView({behavior:"smooth",block:"start"})
}));
document.getElementById("subpage-back").addEventListener("click",()=>sub.hidden=true);
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}
function localDateKey(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")}
function difficultyRank(value){return ({easy:1,medium:2,hard:3,veryhard:4,challenge:5})[value]||1}
function maxDailyDifficulty(level){return level<5?2:level<15?2:level<40?3:level<70?3:4}
function stableHash(value){let hash=0;for(let i=0;i<value.length;i++)hash=(hash*31+value.charCodeAt(i))>>>0;return hash}
function chooseRotatingTasks(dateKey,count,excludedIds){
 const level=player.progression.level;
 const focus=player.settings.focus||"balanced";
 const recent=new Set(player.settings.recentDailyTaskIds||[]);
 const maxRank=maxDailyDifficulty(level);
 const stats=player.stats;
 const maxStat=Math.max(...Object.values(stats));
 const idealRank=level<5?1:level<15?1.7:level<40?2.3:level<70?3:3.5;
 const candidates=rotatingTaskPool.filter(t=>!excludedIds.has(t.id)&&difficultyRank(t.difficulty)<=maxRank);
 const chosen=[];
 const categoryCounts={strength:0,intelligence:0,discipline:0,energy:0};
 const seed=stableHash(dateKey);
 while(chosen.length<count&&candidates.length){
  let bestIndex=0,bestScore=-Infinity;
  candidates.forEach((task,index)=>{
   const rank=difficultyRank(task.difficulty);
   let score=0;
   score+=(maxStat-stats[task.stat])*.55;
   if(focus!=="balanced"&&task.stat===focus)score+=3.0;
   score-=categoryCounts[task.stat]*1.8;
   score-=Math.abs(rank-idealRank)*1.15;
   if(recent.has(task.id))score-=3.2;
   score+=((stableHash(task.id+"-"+seed)%1000)/100000);
   if(score>bestScore){bestScore=score;bestIndex=index}
  });
  const task=candidates.splice(bestIndex,1)[0];
  chosen.push({...task,completed:false,rotationKey:dateKey});
  categoryCounts[task.stat]++;
  excludedIds.add(task.id);
 }
 player.settings.recentDailyTaskIds=[...(player.settings.recentDailyTaskIds||[]),...chosen.map(t=>t.id)].slice(-14);
 return chosen;
}
function buildDailyTasks(dateKey){
 const selected=player.settings.permanentHabits.map(id=>habitCatalog.find(h=>h.id===id)).filter(Boolean).slice(0,2);
 const fixed=selected.map(h=>({...h,completed:false,rotationKey:dateKey}));
 const excluded=new Set(fixed.map(h=>h.id));
 const rotating=chooseRotatingTasks(dateKey,5-fixed.length,excluded);
 return [...fixed,...rotating];
}
function renderHabitPicker(){
 const root=document.getElementById("habit-options");
 if(!root)return;
 const chosen=player.settings.permanentHabits;
 root.querySelectorAll("[data-habit]").forEach(b=>{
  const active=selectedHabits.includes(b.dataset.habit);
  b.classList.toggle("is-selected",active);
  const mark=b.querySelector(".habit-option-check");if(mark)mark.textContent=active?"✓":"＋";
 });
 const count=document.getElementById("habit-count");
 if(count)count.textContent="Выбрано: "+selectedHabits.length+" / 2";
 const saveButton=document.getElementById("habit-save");
 if(saveButton)saveButton.disabled=selectedHabits.length!==2||selectedHabits.slice().sort().join("|")===chosen.slice().sort().join("|");
}
let selectedHabits=[...player.settings.permanentHabits];
document.getElementById("habit-options")?.addEventListener("click",e=>{
 const button=e.target.closest("[data-habit]");if(!button)return;
 const id=button.dataset.habit;
 if(selectedHabits.includes(id))selectedHabits=selectedHabits.filter(x=>x!==id);
 else if(selectedHabits.length<2)selectedHabits.push(id);
 renderHabitPicker();
});
document.getElementById("habit-save")?.addEventListener("click",()=>{
 if(selectedHabits.length!==2)return;
 player.settings.permanentHabits=[...selectedHabits];save();renderHabitPicker();
 toast("Привычки сохранены · вступят в силу завтра");
});
const focusSelect=document.getElementById("focus-select");
if(focusSelect){
 focusSelect.value=player.settings.focus||"balanced";
 focusSelect.addEventListener("change",()=>{
  player.settings.focus=focusSelect.value;
  save();
  toast("Акцент сохранён · новые задания появятся завтра");
 });
}
function ensureDaily(){
 const now=new Date(),today=localDateKey();
 const monday=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
 const weekKey=localDateKeyFrom(monday);
 const monthKey=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
 if(player.tasks.dailyDate!==today){player.tasks.dailyDate=today;player.tasks.daily=buildDailyTasks(today)}
 if(player.tasks.weeklyKey!==weekKey){player.tasks.weeklyKey=weekKey;player.tasks.weekly=taskPool.weekly.map(t=>({...t,completed:false}))}
 if(player.tasks.monthlyKey!==monthKey){player.tasks.monthlyKey=monthKey;player.tasks.monthly=taskPool.monthly.map(t=>({...t,completed:false}))}
 save();
}
function localDateKeyFrom(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")}
function requiredXp(level){return Math.round(150+(level-1)*(15000-150)/98)}
function distributeLevelUpPoints(points,earned){
 const keys=Object.keys(player.stats);
 const total=keys.reduce((sum,key)=>sum+(earned[key]||0),0);
 if(total<=0)return null;
 const units=Math.round(points*10);
 const shares=keys.map((key,index)=>{
  const exact=units*(earned[key]||0)/total;
  const base=Math.floor(exact);
  return {key,index,units:base,remainder:exact-base};
 });
 let left=units-shares.reduce((sum,item)=>sum+item.units,0);
 shares.slice().sort((a,b)=>b.remainder-a.remainder||a.index-b.index).slice(0,left).forEach(item=>{
  const target=shares.find(x=>x.key===item.key);
  target.units++;
 });
 return Object.fromEntries(shares.map(item=>[item.key,item.units/10]));
}
function awardTask(task,period){
 const before={level:player.progression.level,totalXp:player.progression.totalXp,stats:{...player.stats}};
 const xp=xpBase[task.difficulty],sp=spBase[task.difficulty];
 player.progression.totalXp+=xp;
 player.progression.currentLevelXp+=xp;
 const primary=Math.round(sp*.8*10)/10,secondary=Math.round(sp*.2*10)/10;
 player.stats[task.stat]=Math.round((player.stats[task.stat]+primary)*10)/10;
 player.stats[task.secondary]=Math.round((player.stats[task.secondary]+secondary)*10)/10;
 player.statPointsEarned[task.stat]=Math.round((player.statPointsEarned[task.stat]+primary)*10)/10;
 player.statPointsEarned[task.secondary]=Math.round((player.statPointsEarned[task.secondary]+secondary)*10)/10;
 let levels=0;
 while(player.progression.level<100&&player.progression.currentLevelXp>=requiredXp(player.progression.level)){
  player.progression.currentLevelXp-=requiredXp(player.progression.level);
  player.progression.level++;
  player.progression.reserveStatPoints=Math.round(((player.progression.reserveStatPoints||0)+2)*10)/10;
  const allocation=distributeLevelUpPoints(player.progression.reserveStatPoints,player.statPointsEarned);
  if(allocation){
   for(const key of Object.keys(player.stats)){
    player.stats[key]=Math.round((player.stats[key]+allocation[key])*10)/10;
    player.statPointsEarned[key]=0;
   }
   player.progression.reserveStatPoints=0;
  }
  levels++;
 }
 player.history.push({type:"task_completed",at:new Date().toISOString(),taskId:task.id,title:task.title,period:period||"daily",difficulty:task.difficulty,xp,sp,primaryStat:task.stat,secondaryStat:task.secondary,levelBefore:before.level,levelAfter:player.progression.level,totalXpBefore:before.totalXp,totalXpAfter:player.progression.totalXp,statsBefore:before.stats,statsAfter:{...player.stats}});
 save();
 return {xp,sp,primarySP:primary,secondarySP:secondary,levels};
}
function completeTask(id,period){
 const task=player.tasks[period]?.find(t=>t.id===id);
 if(!task||task.completed)return false;
 task.completed=true;
 const reward=awardTask(task,period);
 updateQuestProgress({type:"task_completed",stat:task.stat,secondaryStat:task.secondary,period,difficulty:task.difficulty,taskId:task.id});
 updateAchievements();
 task.reward={...reward,completedAt:new Date().toISOString()};
 save();
 renderTasks(period);renderPlayer();renderQuests();
 openTaskDetails(id,period);
 return true;
}
let activeTaskModal=null;
function escapeHTML(value){
 return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function openTaskDetails(id,period){
 const task=player.tasks[period]?.find(t=>t.id===id);
 if(!task)return;
 activeTaskModal={id,period};
 const modal=document.getElementById("task-modal");
 const title=document.getElementById("task-modal-title");
 const periodLabel=document.getElementById("task-modal-period");
 const content=document.getElementById("task-modal-content");
 const actions=document.getElementById("task-modal-actions");
 const completeButton=document.getElementById("task-modal-complete");
 const xp=xpBase[task.difficulty]||0,sp=spBase[task.difficulty]||0;
 const primarySP=Math.round(sp*.8*10)/10,secondarySP=Math.round(sp*.2*10)/10;
 const periodNames={daily:"ЕЖЕДНЕВНОЕ ЗАДАНИЕ",weekly:"НЕДЕЛЬНОЕ ЗАДАНИЕ",monthly:"МЕСЯЧНОЕ ЗАДАНИЕ"};
 title.textContent=task.title;
 periodLabel.textContent=periodNames[period]||"ПОДРОБНОСТИ ЗАДАНИЯ";
 let resultHTML="";
 if(task.completed){
  const reward=task.reward;
  resultHTML='<div class="task-detail-result"><span class="task-result-mark">✦</span><b>Задание выполнено</b><p>'+(reward?"Награды уже начислены на твой профиль.":"Это задание уже отмечено выполненным.")+'</p>'+
   (reward?'<div class="task-detail-rewards"><span>+'+reward.xp+' XP получено</span><span>+'+Number(reward.primarySP??0).toFixed(1)+' SP · '+escapeHTML(statNames[task.stat])+'</span><span>+'+Number(reward.secondarySP??0).toFixed(1)+' SP · '+escapeHTML(statNames[task.secondary])+'</span>'+(reward.levels?'<span>Новых уровней: '+reward.levels+'</span>':'')+'</div>':'')+'</div>';
 }else{
  resultHTML='<div class="task-detail-block"><span class="task-detail-label">ЧТО НУЖНО СДЕЛАТЬ</span><p>'+escapeHTML(task.description)+'</p></div>'+
   '<div class="task-detail-block"><span class="task-detail-label">СЛОЖНОСТЬ</span><p>'+escapeHTML(difficultyNames[task.difficulty]||"Обычное")+'</p></div>'+
   '<div class="task-detail-block"><span class="task-detail-label">ХАРАКТЕРИСТИКИ</span><p>'+escapeHTML(statNames[task.stat])+' — основная · '+escapeHTML(statNames[task.secondary])+' — дополнительная</p></div>'+
   '<div class="task-detail-block"><span class="task-detail-label">НАГРАДЫ</span><div class="task-detail-rewards"><span>+'+xp+' XP</span><span>+'+primarySP.toFixed(1)+' SP · '+escapeHTML(statNames[task.stat])+'</span><span>+'+secondarySP.toFixed(1)+' SP · '+escapeHTML(statNames[task.secondary])+'</span></div></div>'+
   '<p class="task-detail-note">Отмечай задание выполненным только после того, как действительно завершишь его. Награда начисляется один раз.</p>';
 }
 content.innerHTML=resultHTML;
 actions.hidden=task.completed;
 completeButton.textContent="Подтвердить выполнение";
 modal.hidden=false;
 document.body.classList.add("modal-open");
}
function closeTaskDetails(){
 const modal=document.getElementById("task-modal");
 if(modal)modal.hidden=true;
 document.body.classList.remove("modal-open");
 activeTaskModal=null;
}
document.querySelectorAll("[data-modal-close]").forEach(button=>button.addEventListener("click",closeTaskDetails));
document.getElementById("task-modal-complete")?.addEventListener("click",()=>{
 if(!activeTaskModal)return;
 const current={...activeTaskModal};
 completeTask(current.id,current.period);
});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeTaskDetails();closeQuestDetails()}});
function renderTasks(period="daily"){
 const tasks=player.tasks[period]||[];
 const done=tasks.filter(t=>t.completed).length;
 const count=period==="daily"?5:period==="weekly"?3:2;
 document.getElementById("task-progress").textContent=done+" / "+count;
 const filtered=tasks.filter(t=>(taskFilters.stat==="all"||t.stat===taskFilters.stat||t.secondary===taskFilters.stat)&&(taskFilters.difficulty==="all"||t.difficulty===taskFilters.difficulty));
 const list=document.getElementById("task-list");
 if(!filtered.length){
  list.innerHTML='<div class="task-empty">По выбранным фильтрам заданий нет. Измени характеристику или сложность.</div>';
  return;
 }
 list.innerHTML=filtered.map(t=>{
  const xp=xpBase[t.difficulty],sp=spBase[t.difficulty];
  return '<article class="task-card '+(t.completed?'is-complete':'')+'"><div class="task-card-top"><span class="task-kind">'+escapeHTML(t.kind)+'</span><span class="task-difficulty">'+escapeHTML(difficultyNames[t.difficulty]||"Обычное")+'</span></div><h3>'+escapeHTML(t.title)+'</h3><p>'+escapeHTML(t.description)+'</p><div class="task-rewards"><span>+'+xp+' XP</span><span>+'+sp+' SP</span><span>'+escapeHTML(statNames[t.stat])+' / '+escapeHTML(statNames[t.secondary])+'</span></div><button class="task-complete" data-details="'+escapeHTML(t.id)+'">'+(t.completed?'Посмотреть результат':'Подробнее о задании')+'</button></article>';
 }).join("");
 list.querySelectorAll("[data-details]").forEach(b=>b.addEventListener("click",()=>openTaskDetails(b.dataset.details,period)));
}
const questCatalog=[
 {id:"q-ordinary-first-step",type:"ordinary",title:"Первый рубеж",description:"Сделай первые последовательные шаги: выполни три ежедневных задания, одно из которых должно развивать дисциплину.",difficulty:"medium",rarity:"Обычный",stat:"discipline",secondary:"intelligence",rewardLabel:"XP · SP · монеты · добыча",requirement:"Доступен с 1 уровня",objectives:[
  {kind:"period_task_count",period:"daily",target:3,label:"Выполни 3 ежедневных задания"},
  {kind:"period_task_count",period:"daily",stat:"discipline",target:1,label:"Выполни хотя бы 1 ежедневное задание на дисциплину"}
 ]},
 {id:"q-special-inner-strength",type:"special",title:"Проверка характера",description:"Докажи стойкость: выполни два сложных или более трудных задания, направленных на развитие силы.",difficulty:"hard",rarity:"Редкий",stat:"strength",secondary:"discipline",rewardLabel:"XP · SP · монеты · добыча",requirement:"Сила не ниже 3.0",objectives:[
  {kind:"task_count",stat:"strength",minDifficulty:"hard",target:2,label:"Выполни 2 сложных (или выше) задания на силу"}
 ]},
 {id:"q-chain-path",type:"chain",title:"Путь становления",description:"Пройди три последовательные главы: начни с ежедневных усилий, затем выполни задания разных периодов и заверши путь развитием интеллекта.",difficulty:"medium",rarity:"Особая",stat:"intelligence",secondary:"discipline",rewardLabel:"Награды за главы · финальная добыча",requirement:"Главы открываются последовательно",stages:[
  {title:"Глава I · Первые шаги",objectives:[
   {kind:"period_task_count",period:"daily",target:2,label:"Выполни 2 ежедневных задания"}
  ]},
  {title:"Глава II · Постоянство",objectives:[
   {kind:"period_task_count",period:"weekly",target:1,label:"Выполни 1 еженедельное задание"},
   {kind:"period_task_count",period:"monthly",target:1,label:"Выполни 1 ежемесячное задание"}
  ]},
  {title:"Глава III · Ясность разума",objectives:[
   {kind:"task_count",stat:"intelligence",target:2,label:"Выполни 2 задания на интеллект"},
   {kind:"stat_threshold",stat:"intelligence",target:3,label:"Развей интеллект до 3.0"}
  ]}
 ]},
 {id:"q-trial-awakening",type:"trial",title:"Испытание пробуждения",description:"Комплексное испытание четырёх направлений. Докажи, что развиваешь не одну характеристику, а весь свой потенциал.",difficulty:"veryhard",rarity:"Эпическая",stat:"energy",secondary:"strength",rewardLabel:"XP · SP · монеты · добыча",requirement:"Все четыре характеристики не ниже 3.0",objectives:[
  {kind:"task_count",stat:"strength",minDifficulty:"hard",target:1,label:"Выполни 1 сложное (или выше) задание на силу"},
  {kind:"task_count",stat:"intelligence",minDifficulty:"hard",target:1,label:"Выполни 1 сложное (или выше) задание на интеллект"},
  {kind:"task_count",stat:"discipline",minDifficulty:"hard",target:1,label:"Выполни 1 сложное (или выше) задание на дисциплину"},
  {kind:"task_count",stat:"energy",minDifficulty:"hard",target:1,label:"Выполни 1 сложное (или выше) задание на энергию"}
 ]}
];
const questTypeNames={ordinary:"ОБЫЧНЫЙ КВЕСТ",special:"ОСОБЫЙ КВЕСТ",chain:"ЦЕПОЧКА КВЕСТОВ",trial:"ИСПЫТАНИЕ"};
const questLimits={ordinary:3,special:2,chain:1,trial:1};
function questLockReason(quest){
 if(quest.type==="special"&&player.stats[quest.stat]<3)return "Нужна характеристика «"+statNames[quest.stat]+"» не ниже 3.0";
 if(quest.type==="trial"&&["strength","intelligence","discipline","energy"].some(stat=>Number(player.stats[stat]||0)<3))return "Нужно развить все четыре характеристики до 3.0";
 return "";
}
function questStatus(id){
 const saved=player.quests.find(q=>q.id===id)?.status;
 if(saved)return saved;
 const quest=questCatalog.find(q=>q.id===id);
 return quest&&questLockReason(quest)?"locked":"available";
}
let activeQuestModalId=null;
function openQuestDetails(id){
 const quest=questCatalog.find(q=>q.id===id);if(!quest)return;
 activeQuestModalId=id;
 const record=player.quests.find(q=>q.id===id);
 const status=questStatus(id);
 const modal=document.getElementById("quest-modal");
 document.getElementById("quest-modal-type").textContent=questTypeNames[quest.type];
 document.getElementById("quest-modal-title").textContent=quest.title;
 const content=document.getElementById("quest-modal-content");
 const lockReason=questLockReason(quest);
 const objectiveState=record&&status==="active"?questObjectiveProgress(quest,record):[];
 const objectivesReady=!objectiveState.length||objectiveState.every(item=>item.done);
 const stateNote=status==="locked"?lockReason:status==="active"?(objectiveState.length?(objectivesReady?"Все условия выполнены. Можно завершить квест.":"Выполни все цели квеста, чтобы открыть завершение."):"Квест находится в активных. После выполнения подтверди завершение — запись появится в истории."):status==="completed"?"Квест завершён "+(record?.completedAt?new Date(record.completedAt).toLocaleString("ru-RU"):"")+".":"Ознакомься с описанием перед принятием квеста.";
 content.innerHTML='<div class="task-detail-block"><span class="task-detail-label">ОПИСАНИЕ</span><p>'+escapeHTML(quest.description)+'</p></div>'+
  '<div class="task-detail-block"><span class="task-detail-label">СЛОЖНОСТЬ И РЕДКОСТЬ</span><p>'+escapeHTML(difficultyNames[quest.difficulty])+' · '+escapeHTML(quest.rarity)+'</p></div>'+
  '<div class="task-detail-block"><span class="task-detail-label">ХАРАКТЕРИСТИКИ</span><p>'+escapeHTML(statNames[quest.stat])+' — основная · '+escapeHTML(statNames[quest.secondary])+' — дополнительная</p></div>'+
  '<div class="task-detail-block"><span class="task-detail-label">УСЛОВИЯ ДОСТУПА</span><p>'+escapeHTML(quest.requirement)+'</p></div>'+
  '<div class="task-detail-block"><span class="task-detail-label">КАТЕГОРИИ НАГРАД</span><p>'+escapeHTML(quest.rewardLabel)+'</p></div>'+renderQuestRewardSummary(quest,record,status)+(record&&status==="active"?renderQuestObjectiveProgress(quest,record):"")+
  '<p class="task-detail-note">'+escapeHTML(stateNote)+'</p>';
 const actions=document.getElementById("quest-modal-actions");
 const accept=document.getElementById("quest-modal-accept");
 actions.hidden=status!=="available"&&status!=="active";
 accept.hidden=status!=="available";
 const active=player.quests.filter(q=>q.status==="active");
 const totalLimit=Object.values(questLimits).reduce((a,b)=>a+b,0);
 const blocked=active.length>=totalLimit||active.filter(q=>q.type===quest.type).length>=questLimits[quest.type];
 accept.disabled=blocked;
 accept.textContent=blocked?"Лимит активных квестов":"Принять квест";
 let finish=document.getElementById("quest-modal-finish");
 if(!finish){
  finish=document.createElement("button");
  finish.type="button";finish.id="quest-modal-finish";finish.className="task-modal-primary";
  actions.appendChild(finish);
 }
 finish.hidden=status!=="active";
 finish.textContent="Подтвердить завершение квеста";
 finish.disabled=status==="active"&&objectiveState.length>0&&!objectivesReady;
 finish.onclick=()=>finishQuest(activeQuestModalId);
 modal.hidden=false;document.body.classList.add("modal-open");
}
function activeQuestObjectives(quest,record){
 if(Array.isArray(quest.stages)&&quest.stages.length){
  const stageIndex=Math.min(Math.max(0,Number(record.stageIndex)||0),quest.stages.length-1);
  return quest.stages[stageIndex].objectives||[];
 }
 return Array.isArray(quest.objectives)?quest.objectives:[];
}
function questObjectiveProgress(quest,record){
 const objectives=activeQuestObjectives(quest,record);
 return objectives.map((objective,index)=>{
  const target=Math.max(1,Number(objective.target)||1);
  const saved=objective.kind==="stat_threshold"&&Number(player.stats[objective.stat]||0)>=target?target:(record.objectiveProgress?.[index]||0);
  return {objective,index,current:Math.min(target,Math.max(0,Number(saved)||0)),target,done:(Number(saved)||0)>=target};
 });
}
function questDifficultyRank(value){return ({easy:1,medium:2,hard:3,veryhard:4,challenge:5})[value]||0}
function updateQuestProgress(event){
 if(!event||event.type!=="task_completed")return;
 let changed=false;
 player.quests.filter(record=>record.status==="active").forEach(record=>{
  const quest=questCatalog.find(item=>item.id===record.id);
  if(!quest)return;
  const objectives=activeQuestObjectives(quest,record);
  if(!objectives.length)return;
  if(!record.objectiveProgress)record.objectiveProgress={};
  objectives.forEach((objective,index)=>{
   if(record.objectiveProgress[index]>=objective.target)return;
   const statMatches=!objective.stat||objective.stat===event.stat;
   const periodMatches=!objective.period||objective.period===event.period;
   const difficultyMatches=!objective.minDifficulty||questDifficultyRank(event.difficulty)>=questDifficultyRank(objective.minDifficulty);
   let matches=false;
   if(objective.kind==="task_count")matches=statMatches&&difficultyMatches;
   if(objective.kind==="period_task_count")matches=periodMatches&&statMatches&&difficultyMatches;
   if(objective.kind==="stat_threshold")matches=Number(player.stats[objective.stat]||0)>=Number(objective.target);
   if(matches&&objective.kind!=="stat_threshold"){
    record.objectiveProgress[index]=Math.min(Number(objective.target)||1,(Number(record.objectiveProgress[index])||0)+1);
    changed=true;
   }else if(matches&&objective.kind==="stat_threshold"){
    record.objectiveProgress[index]=Number(objective.target)||1;
    changed=true;
   }
  });
  const progress=questObjectiveProgress(quest,record);
  record.progress=progress.length?Math.round(progress.filter(item=>item.done).length/progress.length*100):0;
  if(progress.some(item=>item.done))changed=true;
 });
 if(changed)save();
}
function renderQuestObjectiveProgress(quest,record){
 const progress=questObjectiveProgress(quest,record);
 if(!progress.length)return "";
 const stage=Array.isArray(quest.stages)?quest.stages[Math.min(Number(record.stageIndex)||0,quest.stages.length-1)]:null;
 return '<div class="task-detail-block"><span class="task-detail-label">'+(stage?escapeHTML(stage.title.toUpperCase()):"ПРОГРЕСС ЦЕЛЕЙ")+'</span>'+progress.map(item=>{
  const label=item.objective.label||"Цель квеста";
  return '<p>'+escapeHTML(label)+' · '+item.current+' / '+item.target+'</p><div class="history-breakdown-track"><i style="width:'+(item.current/item.target*100)+'%"></i></div>';
 }).join("")+'</div>';
}
function rollQuestLoot(quest){
 const difficultyMods=questDifficultyLootMods[quest.difficulty]||questDifficultyLootMods.medium;
 const typeMods=questTypeLootMods[quest.type]||questTypeLootMods.ordinary;
 const levelFactor=Math.max(0,Math.min(1,(player.progression.level-1)/99));
 const levelMods=[1,1+.1*levelFactor,1+.2*levelFactor,1+.35*levelFactor,1+.55*levelFactor,1+.8*levelFactor];
 const weights=questRarityBase.map((base,index)=>base*difficultyMods[index]*typeMods[index]*levelMods[index]);
 const total=weights.reduce((sum,value)=>sum+value,0);
 let roll=Math.random()*total;
 let selected=weights.length-1;
 for(let i=0;i<weights.length;i++){roll-=weights[i];if(roll<0){selected=i;break}}
 const template=questRarityItems[selected];
 return {...template,instanceId:"loot-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),type:"collection",sourceQuestId:quest.id,sourceQuestTitle:quest.title,obtainedAt:new Date().toISOString()};
}
function awardQuestReward(quest,record,options={}){
 const isChain=Array.isArray(quest.stages)&&quest.stages.length>0;
 const stageIndex=Number(options.stageIndex)||0;
 const stageOnly=!!options.chainStage;
 const config=questRewardConfig[quest.difficulty]||questRewardConfig.medium;
 const xp=stageOnly?15:config.xp;
 const sp=stageOnly?1:config.sp;
 const coins=stageOnly?10:config.coins;
 const dropCount=stageOnly?(options.finalStage?1:0):config.drops;
 const primary=Math.round(sp*.8*10)/10,secondary=Math.round(sp*.2*10)/10;
 player.progression.totalXp+=xp;
 player.progression.currentLevelXp+=xp;
 player.stats[quest.stat]=Math.round((Number(player.stats[quest.stat]||0)+primary)*10)/10;
 player.stats[quest.secondary]=Math.round((Number(player.stats[quest.secondary]||0)+secondary)*10)/10;
 player.statPointsEarned[quest.stat]=Math.round((Number(player.statPointsEarned[quest.stat]||0)+primary)*10)/10;
 player.statPointsEarned[quest.secondary]=Math.round((Number(player.statPointsEarned[quest.secondary]||0)+secondary)*10)/10;
 player.currency.coins=(Number(player.currency.coins)||0)+coins;
 let levels=0;
 while(player.progression.level<100&&player.progression.currentLevelXp>=requiredXp(player.progression.level)){
  player.progression.currentLevelXp-=requiredXp(player.progression.level);
  player.progression.level++;
  player.progression.reserveStatPoints=Math.round(((player.progression.reserveStatPoints||0)+2)*10)/10;
  const allocation=distributeLevelUpPoints(player.progression.reserveStatPoints,player.statPointsEarned);
  if(allocation){
   for(const key of Object.keys(player.stats)){
    player.stats[key]=Math.round((player.stats[key]+allocation[key])*10)/10;
    player.statPointsEarned[key]=0;
   }
   player.progression.reserveStatPoints=0;
  }
  levels++;
 }
 const drops=[];
 for(let i=0;i<dropCount;i++){
  const item=rollQuestLoot(quest);
  player.inventory.items.push(item);
  drops.push(item);
 }
 const reward={xp,sp,primarySP:primary,secondarySP:secondary,primaryStat:quest.stat,secondaryStat:quest.secondary,coins,drops,levels,at:new Date().toISOString(),stageIndex:stageOnly?stageIndex:null};
 if(!record.totalRewards)record.totalRewards={xp:0,sp:0,coins:0,drops:[]};
 record.totalRewards.xp+=xp;record.totalRewards.sp=Math.round((record.totalRewards.sp+sp)*10)/10;record.totalRewards.coins+=coins;
 record.totalRewards.drops.push(...drops);
 if(stageOnly){
  record.stageRewards=record.stageRewards||[];
  record.stageRewards[stageIndex]=reward;
 }else record.reward=reward;
 player.history.push({type:"quest_reward",questId:quest.id,title:quest.title,questType:quest.type,xp,sp,coins,drops:drops.map(item=>({name:item.name,rarity:item.rarity})),stageIndex:stageOnly?stageIndex:null,at:reward.at});
 return reward;
}
function renderQuestRewardSummary(quest,record,status){
 if(status==="completed"&&record?.totalRewards){
  const total=record.totalRewards;
  return '<div class="task-detail-block"><span class="task-detail-label">ПОЛУЧЕННЫЕ НАГРАДЫ</span><div class="task-detail-rewards"><span>+'+total.xp+' XP</span><span>+'+Number(total.sp).toFixed(1)+' SP</span><span>+'+total.coins+' монет</span><span>Находок: '+total.drops.length+'</span></div></div>'+
   (total.drops.length?'<div class="task-detail-block"><span class="task-detail-label">ДОБЫЧА</span>'+total.drops.map(item=>'<p>'+escapeHTML(item.name)+' · '+escapeHTML(item.rarity)+'</p>').join("")+'</div>':"");
 }
 if(Array.isArray(quest.stages)&&quest.stages.length){
  const count=quest.stages.length;
  return '<div class="task-detail-block"><span class="task-detail-label">НАГРАДА ЗА КАЖДУЮ ГЛАВУ</span><div class="task-detail-rewards"><span>+15 XP</span><span>+1.0 SP</span><span>+10 монет</span></div><p>За финальную главу дополнительно: 1 случайная находка.</p></div>';
 }
 const config=questRewardConfig[quest.difficulty]||questRewardConfig.medium;
 return '<div class="task-detail-block"><span class="task-detail-label">ГАРАНТИРОВАННАЯ НАГРАДА</span><div class="task-detail-rewards"><span>+'+config.xp+' XP</span><span>+'+config.sp+' SP</span><span>+'+config.coins+' монет</span><span>Дополнительные выпадения: '+config.drops+'</span></div><p>Редкость каждой находки определяется сложностью квеста, типом и уровнем персонажа.</p></div>';
}

const achievementCategories=[
 {id:"progress",name:"Прогресс"},
 {id:"characteristics",name:"Характеристики"},
 {id:"discipline",name:"Дисциплина"},
 {id:"trials",name:"Испытания"},
 {id:"collection",name:"Коллекция"},
 {id:"hidden",name:"Скрытые"}
];
const achievementRarities=["Обычное","Редкое","Сверхредкое","Эпическое","Мифическое","Легендарное"];
const achievementCatalog=[];
function addAchievement(def){achievementCatalog.push(def)}
function addMilestoneSeries(id,category,title,description,targets,rarities,rewardLabel){
 addAchievement({id,category,title,description,rarity:rarities[0],hidden:false,stages:targets.map((target,index)=>({id:id+"-"+target,target,rarity:rarities[index]||rarities[rarities.length-1],rewardLabel}))});
}
addMilestoneSeries("tasks-total","progress","Путь действий","Общее количество выполненных заданий.",[10,50,100,500,1000],achievementRarities, "XP · монеты · особая награда");
[5,10,20,30,40,50,60,70,80,90,100].forEach((level,index)=>addAchievement({id:"level-"+level,category:"progress",title:"Уровень "+level,description:"Достигни "+level+" уровня персонажа.",target:level,metric:"level",rarity:level>=100?"Легендарное":level>=70?"Мифическое":level>=40?"Эпическое":level>=20?"Сверхредкое":level>=10?"Редкое":"Обычное",hidden:false,rewardLabel:"XP · титул"}));
const statAchievementNames={strength:"Несокрушимая сила",intelligence:"Острый разум",discipline:"Железная воля",energy:"Неиссякаемая энергия"};
Object.entries(statAchievementNames).forEach(([stat,title])=>addMilestoneSeries("stat-"+stat,"characteristics",title,"Развей характеристику «"+statNames[stat]+"» до указанных значений.",[3,5,10,15,20],achievementRarities,"XP · титул · особая награда"));
addMilestoneSeries("discipline-tasks","discipline","Стальная дисциплина","Количество выполненных заданий, направленных на дисциплину.",[10,50,100,500],achievementRarities,"XP · монеты · титул");
addMilestoneSeries("trials-completed","trials","Закалённый испытаниями","Количество завершённых квестов типа «Испытание».",[1,5,10],["Редкое","Эпическое","Легендарное"],"XP · редкий предмет · титул");
addMilestoneSeries("collection-items","collection","Собиратель","Количество предметов в коллекции.",[1,10,25,50],achievementRarities,"Редкие предметы · косметика");
addAchievement({id:"hidden-mythic",category:"hidden",title:"Красная звезда",description:"Обнаружь мифическую реликвию.",metric:"mythic",rarity:"Мифическое",hidden:true,rewardLabel:"Уникальная косметика"});
addAchievement({id:"hidden-legendary",category:"hidden",title:"Прикосновение легенды",description:"Найди легендарную реликвию.",metric:"legendary",rarity:"Легендарное",hidden:true,rewardLabel:"Особая награда"});
addAchievement({id:"hidden-trials",category:"hidden",title:"За гранью возможного",description:"Заверши десять испытаний.",metric:"hiddenTrials",target:10,rarity:"Легендарное",hidden:true,rewardLabel:"Уникальный титул"});
function achievementMetric(def){
 const events=Array.isArray(player.history)?player.history:[];
 const taskEvents=events.filter(event=>event.type==="task_completed");
 if(def.metric==="level")return player.progression.level;
 if(def.metric==="mythic")return (player.inventory.items||[]).some(item=>item.rarity==="Мифический")?1:0;
 if(def.metric==="legendary")return (player.inventory.items||[]).some(item=>item.rarity==="Легендарный")?1:0;
 if(def.metric==="hiddenTrials")return player.quests.filter(q=>q.type==="trial"&&q.status==="completed").length;
 return 0;
}
function achievementProgress(def){
 const events=Array.isArray(player.history)?player.history:[];
 const taskEvents=events.filter(event=>event.type==="task_completed");
 if(def.id==="tasks-total")return taskEvents.length;
 if(def.id.startsWith("level-"))return player.progression.level;
 if(def.id.startsWith("stat-")){
  const stat=def.id.slice(5);
  return Number(player.stats[stat])||0;
 }
 if(def.id==="discipline-tasks")return taskEvents.filter(event=>event.primaryStat==="discipline").length;
 if(def.id==="trials-completed")return player.quests.filter(q=>q.type==="trial"&&q.status==="completed").length;
 if(def.id==="collection-items")return (player.inventory.items||[]).length;
 return achievementMetric(def);
}
function achievementStageRecords(def){
 const unlocked=new Set(player.achievements||[]);
 return (def.stages||[]).map(stage=>({...stage,unlocked:unlocked.has(stage.id)}));
}
function updateAchievements(){
 const unlocked=new Set(player.achievements||[]);
 const newly=[];
 achievementCatalog.forEach(def=>{
  const value=achievementProgress(def);
  if(def.stages){
   def.stages.forEach(stage=>{if(value>=stage.target&&!unlocked.has(stage.id)){unlocked.add(stage.id);newly.push({id:stage.id,title:def.title,rarity:stage.rarity,rewardLabel:stage.rewardLabel})}});
  }else if(value>=(def.target||1)&&!unlocked.has(def.id)){
   unlocked.add(def.id);newly.push({id:def.id,title:def.title,rarity:def.rarity,rewardLabel:def.rewardLabel});
  }
 });
 player.achievements=[...unlocked];
 if(newly.length){
  newly.forEach(item=>player.history.push({type:"achievement_unlocked",achievementId:item.id,title:item.title,rarity:item.rarity,at:new Date().toISOString()}));
  save();
  const first=newly[0];
  toast("Достижение открыто: "+first.title+" · "+first.rarity+(newly.length>1?" (ещё "+(newly.length-1)+")":""));
 }
 return newly;
}
let activeAchievementCategory="all",activeAchievementRarity="all",showLockedHidden=false;
function renderAchievements(){
 const root=document.getElementById("achievements-content");if(!root)return;
 const unlocked=new Set(player.achievements||[]);
 const entries=[];
 achievementCatalog.forEach(def=>{
  if(def.stages){
   const value=achievementProgress(def);
   def.stages.forEach(stage=>entries.push({id:stage.id,parent:def,title:def.title,description:def.description,rarity:stage.rarity,rewardLabel:stage.rewardLabel,progress:value,target:stage.target,unlocked:unlocked.has(stage.id),hidden:false,category:def.category}));
  }else{
   const value=achievementProgress(def);
   const isUnlocked=unlocked.has(def.id);
   entries.push({...def,progress:value,target:def.target||1,unlocked:isUnlocked,category:def.category});
  }
 });
 const visible=entries.filter(item=>(activeAchievementCategory==="all"||item.category===activeAchievementCategory)&&(activeAchievementRarity==="all"||item.rarity===activeAchievementRarity));
 // Group achievements by rarity, from legendary down to ordinary; keep catalog order within each rarity.
 const rarityRank=item=>achievementRarities.indexOf(item.rarity);
 visible.sort((a,b)=>rarityRank(b)-rarityRank(a));
 const count=unlocked.size;
 const categoryOptions=[{id:"all",name:"Все категории"},...achievementCategories];
 const rarityOptions=[{id:"all",name:"Любая редкость"},...achievementRarities.map(name=>({id:name,name}))];
 root.innerHTML='<div class="achievement-summary"><b>Открыто достижений: '+count+'</b><span>Показывается прогресс всех доступных ступеней.</span></div>'+
  '<div class="achievement-filters"><label>Категория<select id="achievement-category-filter">'+categoryOptions.map(item=>'<option value="'+item.id+'" '+(activeAchievementCategory===item.id?"selected":"")+'>'+item.name+'</option>').join("")+'</select></label><label>Редкость<select id="achievement-rarity-filter">'+rarityOptions.map(item=>'<option value="'+item.id+'" '+(activeAchievementRarity===item.id?"selected":"")+'>'+item.name+'</option>').join("")+'</select></label></div>'+
  '<div class="achievement-list">'+(visible.length?visible.map(item=>{
   const hiddenUnknown=item.hidden&&!item.unlocked;
   const percent=Math.min(100,item.target?item.progress/item.target*100:0);
   return '<article class="achievement-card rarity-'+achievementRarities.indexOf(item.rarity)+(item.unlocked?" is-unlocked":"")+'"><div class="achievement-card-top"><span>'+escapeHTML(item.rarity)+'</span><span>'+(item.unlocked?"ОТКРЫТО":"ЗАКРЫТО")+'</span></div><h3>'+(hiddenUnknown?"Неизвестное достижение":escapeHTML(item.title))+'</h3><p>'+(hiddenUnknown?"Условия открытия скрыты.":escapeHTML(item.description))+'</p><div class="achievement-progress"><i style="width:'+percent+'%"></i></div><div class="achievement-card-bottom"><span>'+(hiddenUnknown?"???":item.unlocked?"Выполнено":Math.min(item.progress,item.target)+" / "+item.target)+'</span><small>'+(hiddenUnknown?"Скрыто": "Категория награды: "+escapeHTML(item.rewardLabel||"Особая награда"))+'</small></div></article>';
  }).join(""):'<div class="empty-panel"><b>Здесь пока пусто</b><p>Для выбранных фильтров достижений нет.</p></div>')+'</div>';
 document.getElementById("achievement-category-filter")?.addEventListener("change",event=>{activeAchievementCategory=event.target.value;renderAchievements()});
 document.getElementById("achievement-rarity-filter")?.addEventListener("change",event=>{activeAchievementRarity=event.target.value;renderAchievements()});
}
let activeInventoryTab="collection";
const equipmentSlots={helmet:"Шлем",armor:"Броня",accessory:"Аксессуар",effect:"Визуальный эффект"};
function renderInventory(){
 const root=document.getElementById("inventory-content");if(!root)return;
 const items=player.inventory.items||[];
 const groups={
  equipment:items.filter(item=>item.type==="equipment"),
  consumables:items.filter(item=>item.type==="consumable"),
  collection:items.filter(item=>!["equipment","consumable"].includes(item.type))
 };
 const tabs=[["equipment","Экипировка"],["consumables","Расходники"],["collection","Коллекция"]];
 const current=groups[activeInventoryTab]||groups.collection;
 const counts={};groups.collection.forEach(item=>counts[item.rarity]=(counts[item.rarity]||0)+1);
 const summary=activeInventoryTab==="collection"
  ?'<span>'+questRarityOrder.map(rarity=>(counts[rarity]?escapeHTML(rarity)+': '+counts[rarity]:'')).filter(Boolean).join(' · ')+'</span>'
  :'<span>Предметы появятся здесь по мере получения.</span>';
 const content=current.length
  ?'<div class="inventory-list">'+current.slice().reverse().map(item=>{
    const slotLabel=item.slot&&equipmentSlots[item.slot]?equipmentSlots[item.slot]:"Экипировка";
    const equipped=activeInventoryTab==="equipment"&&player.inventory.equipped?.[item.slot]===item.instanceId;
    const action=activeInventoryTab==="equipment"&&equipmentSlots[item.slot]
      ?'<button class="inventory-equip-action" type="button" data-equip-item="'+escapeHTML(item.instanceId)+'">'+(equipped?"Надето":"Надеть")+'</button>'
      :"";
    return '<article class="inventory-item rarity-'+questRarityOrder.indexOf(item.rarity)+'"><div><span class="inventory-rarity">'+escapeHTML(item.rarity||"Обычный")+'</span><h3>'+escapeHTML(item.name||"Предмет")+'</h3><p>'+(activeInventoryTab==="equipment"?escapeHTML(slotLabel):activeInventoryTab==="consumables"?"Расходуемый предмет":'Получено за квест «'+escapeHTML(item.sourceQuestTitle||"Квест")+'»')+'</p></div><div class="inventory-item-actions"><span class="inventory-item-mark">✦</span>'+action+'</div></article>';
   }).join("")+'</div>'
  :'<div class="empty-panel"><span class="empty-glyph">✧</span><b>'+(activeInventoryTab==="equipment"?"Экипировки пока нет":activeInventoryTab==="consumables"?"Расходников пока нет":"Коллекция пока пуста")+'</b><p>'+(activeInventoryTab==="collection"?"Находки из завершённых квестов появятся здесь.":activeInventoryTab==="equipment"?"Полученную экипировку можно будет надеть на персонажа.":"Расходуемые предметы будут отображаться в этом разделе.")+'</p></div>';
 root.innerHTML='<div class="inventory-summary"><b>Предметов: '+items.length+'</b>'+summary+'</div><div class="inventory-tabs">'+tabs.map(([id,label])=>'<button type="button" class="inventory-tab '+(activeInventoryTab===id?"is-selected":"")+'" data-inventory-tab="'+id+'">'+label+' <small>'+groups[id].length+'</small></button>').join("")+'</div>'+content;
 root.querySelectorAll("[data-inventory-tab]").forEach(button=>button.addEventListener("click",()=>{activeInventoryTab=button.dataset.inventoryTab;renderInventory()}));
 root.querySelectorAll("[data-equip-item]").forEach(button=>button.addEventListener("click",()=>{
  const item=player.inventory.items.find(entry=>entry.instanceId===button.dataset.equipItem);
  if(!item||item.type!=="equipment"||!equipmentSlots[item.slot])return;
  player.inventory.equipped[item.slot]=item.instanceId;
  save();renderInventory();renderCharacter();
  toast("Экипировка обновлена");
 }));
}
function renderCharacter(){
 const level=document.getElementById("character-level");if(level)level.textContent="Уровень "+player.progression.level;
 const title=document.getElementById("character-title");if(title)title.textContent=player.profile.title||"Путник Бездны";
 const statRoot=document.getElementById("character-stats");if(statRoot)statRoot.querySelectorAll("[data-character-stat]").forEach(node=>{const key=node.dataset.characterStat;node.textContent=(Number(player.stats[key])||0).toFixed(1)});
 Object.entries(equipmentSlots).forEach(([slot,label])=>{
  const node=document.querySelector('[data-equipment-slot="'+slot+'"] small');if(!node)return;
  const item=player.inventory.items.find(entry=>entry.instanceId===player.inventory.equipped?.[slot]);
  node.textContent=item?item.name:"Пусто";
 });
}
function finishQuest(id){
 const quest=questCatalog.find(q=>q.id===id);
 const record=player.quests.find(q=>q.id===id);
 if(!quest||!record||record.status!=="active")return;
 const objectives=questObjectiveProgress(quest,record);
 if(objectives.length&&!objectives.every(item=>item.done)){
  toast("Сначала выполни все цели квеста");
  openQuestDetails(id);
  return;
 }
 if(!window.confirm("Подтвердить выполнение текущих условий квеста «"+quest.title+"»?"))return;
 if(Array.isArray(quest.stages)&&quest.stages.length){
  const currentStage=Math.max(0,Number(record.stageIndex)||0);
  if(currentStage<quest.stages.length-1){
   const stageReward=awardQuestReward(quest,record,{chainStage:true,stageIndex:currentStage,finalStage:false});
   updateAchievements();
   record.stageIndex=currentStage+1;
   record.objectiveProgress={};
   record.progress=0;
   record.stageCompletedAt=record.stageCompletedAt||[];
   record.stageCompletedAt[currentStage]=new Date().toISOString();
   save();renderQuests();renderPlayer();openQuestDetails(id);
   toast("Глава завершена: +"+stageReward.xp+" XP · +"+stageReward.sp+" SP · +"+stageReward.coins+" монет. Открыта следующая глава.");
   return;
  }
 }
 const finalReward=Array.isArray(quest.stages)&&quest.stages.length
  ?awardQuestReward(quest,record,{chainStage:true,stageIndex:Math.max(0,Number(record.stageIndex)||0),finalStage:true})
  :awardQuestReward(quest,record);
 updateAchievements();
 const completedAt=new Date().toISOString();
 record.status="completed";
 record.completedAt=completedAt;
 updateAchievements();
 player.history.push({type:"quest_completed",questId:quest.id,title:quest.title,questType:quest.type,at:completedAt,totalRewards:record.totalRewards});
 save();
 renderQuests();renderPlayer();renderInventory();
 openQuestDetails(id);
 const dropText=finalReward.drops.length?" · находок: "+finalReward.drops.length:"";
 toast("Квест завершён: +"+finalReward.xp+" XP · +"+finalReward.sp+" SP · +"+finalReward.coins+" монет"+dropText);
}
function closeQuestDetails(){
 const modal=document.getElementById("quest-modal");if(modal)modal.hidden=true;
 document.body.classList.remove("modal-open");activeQuestModalId=null;
}
document.querySelectorAll("[data-quest-modal-close]").forEach(button=>button.addEventListener("click",closeQuestDetails));
document.getElementById("quest-modal-accept")?.addEventListener("click",()=>{
 if(!activeQuestModalId)return;
 const quest=questCatalog.find(q=>q.id===activeQuestModalId);if(!quest||questStatus(quest.id)!=="available")return;
 const active=player.quests.filter(q=>q.status==="active");
 const totalLimit=Object.values(questLimits).reduce((a,b)=>a+b,0);
 if(active.length>=totalLimit||active.filter(q=>q.type===quest.type).length>=questLimits[quest.type]){toast("Достигнут лимит активных квестов");return}
 player.quests.push({id:quest.id,type:quest.type,status:"active",acceptedAt:new Date().toISOString(),progress:0,stageIndex:0,objectiveProgress:{}});
 save();closeQuestDetails();renderQuests();toast("Квест добавлен в активные");
});
function renderQuests(){
 const list=document.getElementById("quest-list");if(!list)return;
 const active=player.quests.filter(q=>q.status==="active");
 const totalLimit=Object.values(questLimits).reduce((a,b)=>a+b,0);
 const capacity=document.getElementById("quest-capacity-count");
 if(capacity)capacity.textContent=active.length+" / "+totalLimit;
 const items=questCatalog.filter(q=>q.type===activeQuestType&&(activeQuestStatus==="available"?["available","locked"].includes(questStatus(q.id)):questStatus(q.id)===activeQuestStatus));
 if(!items.length){list.innerHTML='<div class="quest-empty">'+(activeQuestStatus==="available"?"Пока нет доступных квестов этой категории.":"В этой категории пока нет квестов в выбранном разделе.")+'</div>';return}
 list.innerHTML=items.map(q=>{
  const status=questStatus(q.id),count=active.filter(a=>a.type===q.type).length;
  const disabled=status==="available"&&(count>=questLimits[q.type]||active.length>=totalLimit);
  const label=status==="active"?"Квест принят":status==="completed"?"Завершён":disabled?"Лимит активных квестов":"Принять квест";
  const lock=questLockReason(q);
  const record=player.quests.find(item=>item.id===q.id);
  const objectiveProgress=status==="active"&&record?questObjectiveProgress(q,record):[];
  const progressMarkup=objectiveProgress.length?'<div class="quest-card-progress"><div class="quest-card-progress-label"><span>ПРОГРЕСС</span><b>'+objectiveProgress.filter(item=>item.done).length+' / '+objectiveProgress.length+' целей</b></div><div class="history-breakdown-track"><i style="width:'+Math.round(objectiveProgress.filter(item=>item.done).length/objectiveProgress.length*100)+'%"></i></div></div>':"";
   return '<article class="quest-card '+(status==="locked"?"is-locked":"")+'"><div class="quest-card-top"><span class="quest-type-label">'+questTypeNames[q.type]+'</span><span class="quest-rarity">'+escapeHTML(q.rarity)+'</span></div><h3>'+escapeHTML(q.title)+'</h3><p>'+escapeHTML(q.description)+'</p><div class="quest-meta"><span>'+escapeHTML(difficultyNames[q.difficulty])+'</span><span>'+escapeHTML(statNames[q.stat])+' / '+escapeHTML(statNames[q.secondary])+'</span><span>'+escapeHTML(q.rewardLabel)+'</span></div>'+(lock?'<p class="quest-lock-note">⌑ '+escapeHTML(lock)+'</p>':'')+progressMarkup+'<button class="quest-action" data-quest-details="'+escapeHTML(q.id)+'">'+(status==="locked"?"Условия не выполнены":status==="active"?"Открыть активный квест":status==="completed"?"Посмотреть результат":"Подробнее о квесте")+'</button></article>';
 }).join("");
 list.querySelectorAll("[data-quest-details]").forEach(button=>button.addEventListener("click",()=>openQuestDetails(button.dataset.questDetails)));
}
function renderStatistics(){
 const root=document.getElementById("statistics-content");if(!root)return;
 const periods=[player.tasks.daily,player.tasks.weekly,player.tasks.monthly];
 const completed=periods.map(items=>items.filter(t=>t.completed).length);
 const total=periods.map(items=>items.length);
 const activeQuests=player.quests.filter(q=>q.status==="active").length;
 const completedQuests=player.quests.filter(q=>q.status==="completed").length;
 const statRows=[["Сила","strength"],["Интеллект","intelligence"],["Дисциплина","discipline"],["Энергия","energy"]];
 const history=Array.isArray(player.history)?player.history:[];
 const taskEvents=history.filter(event=>event.type==="task_completed");
 const questRewardEvents=history.filter(event=>event.type==="quest_reward");
 const loggedXp=taskEvents.reduce((sum,event)=>sum+(Number(event.xp)||0),0);
 const gainedSP={strength:0,intelligence:0,discipline:0,energy:0};
 const difficultyCounts={easy:0,medium:0,hard:0,veryhard:0,challenge:0};
 taskEvents.forEach(event=>{
  const sp=Number(event.sp)||0;
  if(gainedSP[event.primaryStat]!==undefined)gainedSP[event.primaryStat]+=sp*.8;
  if(gainedSP[event.secondaryStat]!==undefined)gainedSP[event.secondaryStat]+=sp*.2;
  if(difficultyCounts[event.difficulty]!==undefined)difficultyCounts[event.difficulty]++;
 });
 const totalSP=Object.values(gainedSP).reduce((sum,value)=>sum+value,0);
 const statProgress=statRows.map(([name,key])=>{
  const value=gainedSP[key],percent=totalSP?value/totalSP*100:0;
  return '<div class="history-breakdown-row"><div><span>'+name+'</span><b>'+value.toFixed(1)+' SP</b></div><div class="history-breakdown-track"><i style="width:'+percent+'%"></i></div></div>';
 }).join("");
 const difficultyProgress=Object.entries(difficultyCounts).filter(([,count])=>count>0).map(([key,count])=>'<div class="stats-overview-row"><span>'+difficultyNames[key]+'</span><b>'+count+'</b></div>').join("")||'<p class="settings-hint">Пока нет выполненных заданий в журнале.</p>';
 const dayKey=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
 const days=[];
 for(let offset=6;offset>=0;offset--){
  const date=new Date();date.setHours(0,0,0,0);date.setDate(date.getDate()-offset);
  const key=dayKey(date);
  const events=taskEvents.filter(event=>{const d=new Date(event.at);return !Number.isNaN(d.getTime())&&dayKey(d)===key});
  days.push({key,label:date.toLocaleDateString("ru-RU",{weekday:"short"}),xp:events.reduce((sum,event)=>sum+(Number(event.xp)||0),0),count:events.length});
 }
 const maxXp=Math.max(1,...days.map(day=>day.xp));
 const bars=days.map(day=>'<div class="history-bar-column"><div class="history-bar-value">'+(day.xp?day.xp+' XP':'')+'</div><div class="history-bar-track"><div class="history-bar-fill" style="height:'+Math.max(day.xp?5:0,day.xp/maxXp*100)+'%"></div></div><span>'+day.label+'</span></div>').join("");
 const recent=taskEvents.slice(-8).reverse();
 const eventRows=recent.length?recent.map(event=>{
  const date=new Date(event.at);
  const when=Number.isNaN(date.getTime())?"":date.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
  return '<div class="history-event"><div><b>'+escapeHTML(event.title||"Выполненное задание")+'</b><small>'+when+' · '+escapeHTML(difficultyNames[event.difficulty]||"Задание")+'</small></div><strong>+'+(Number(event.xp)||0)+' XP</strong></div>';
 }).join(""):'<p class="settings-hint">История начнёт заполняться после выполнения новых заданий. Старые действия задним числом не добавляются.</p>';
 root.innerHTML='<div class="stats-overview-grid">'+
  '<article class="stats-overview-card"><span>Общий опыт</span><b>'+player.progression.totalXp.toLocaleString("ru-RU")+' XP</b></article>'+
  '<article class="stats-overview-card"><span>Уровень</span><b>'+player.progression.level+' / 100</b></article>'+
  '<article class="stats-overview-card"><span>Монеты</span><b>'+player.currency.coins.toLocaleString("ru-RU")+'</b></article>'+
  '<article class="stats-overview-card"><span>Квесты</span><b>'+activeQuests+' активных · '+completedQuests+' завершено</b></article>'+
  '<article class="stats-overview-card"><span>Награды за квесты</span><b>'+questRewardEvents.length+' начислений</b></article>'+
  '<article class="stats-overview-card"><span>Заданий в истории</span><b>'+taskEvents.length+'</b></article>'+
  '<article class="stats-overview-card"><span>XP из журнала</span><b>'+loggedXp.toLocaleString("ru-RU")+' XP</b></article></div>'+
  '<section class="stats-overview-section"><h3>Характеристики</h3>'+statRows.map(([name,key])=>'<div class="stats-overview-row"><span>'+name+'</span><b>'+player.stats[key].toFixed(1)+'</b></div>').join("")+'</section>'+
  '<section class="stats-overview-section"><h3>Распределение заработанных SP</h3>'+(totalSP?statProgress:'<p class="settings-hint">Данные появятся после выполнения заданий в этой версии.</p>')+'</section>'+
  '<section class="stats-overview-section"><h3>Задания по сложности</h3>'+difficultyProgress+'</section>'+
  '<section class="stats-overview-section"><h3>Выполнение заданий в текущем периоде</h3>'+
  [['Ежедневные',0],['Недельные',1],['Месячные',2]].map(([name,index])=>'<div class="stats-overview-row"><span>'+name+'</span><b>'+completed[index]+' / '+total[index]+'</b></div>').join("")+'</section>'+
  '<section class="stats-overview-section"><h3>Опыт за последние 7 дней</h3><div class="history-chart">'+bars+'</div><p class="settings-hint">График учитывает завершённые задания с момента установки журнала истории.</p></section>'+
  '<section class="stats-overview-section"><h3>Последние события</h3><div class="history-events">'+eventRows+'</div></section>';
}
function renderPlayer(){
 const lvl=player.progression.level,need=requiredXp(lvl);
 document.getElementById("hero-name").textContent=player.profile.displayName;
 document.getElementById("hero-level").textContent=String(lvl).padStart(2,"0");
 document.getElementById("hero-xp").textContent=player.progression.currentLevelXp+" / "+need+" XP";
 document.getElementById("hero-xp-bar").style.width=Math.min(100,player.progression.currentLevelXp/need*100)+"%";
 const homeStats=document.querySelectorAll(".stats-grid .stat-card strong");
 ["strength","intelligence","discipline","energy"].forEach((k,i)=>{if(homeStats[i])homeStats[i].textContent=player.stats[k].toFixed(1)});
 const charStats=document.querySelectorAll(".character-stats b");
 ["strength","intelligence","discipline","energy"].forEach((k,i)=>{if(charStats[i])charStats[i].textContent=player.stats[k].toFixed(1)});
 const heroTitle=document.getElementById("hero-title");
 if(heroTitle)heroTitle.textContent=player.profile.title+" · Путь продолжается";
 const homeProgress=document.getElementById("home-task-progress");
 if(homeProgress)homeProgress.textContent=player.tasks.daily.filter(t=>t.completed).length+" / 5";
}
function exportBackup(){
 const backup={format:"discipline-rpg-backup",version:2,createdAt:new Date().toISOString(),player:clone(player)};
 const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");a.href=url;a.download="discipline-rpg-backup-"+localDateKey()+".json";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 toast("Резервная копия подготовлена");
}
function importBackup(file){
 if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const backup=JSON.parse(String(reader.result||""));
   const p=backup?.player;
   if(backup?.format!=="discipline-rpg-backup"||![1,2].includes(backup?.version)||!p||p.schemaVersion!==2||
      !p.progression||!p.stats||!p.tasks||!p.currency)throw new Error("Файл не распознан");
   if(!Number.isFinite(p.progression.level)||p.progression.level<1||p.progression.level>100||
      !Number.isFinite(p.progression.totalXp)||!Number.isFinite(p.progression.currentLevelXp)||
      !["strength","intelligence","discipline","energy"].every(k=>Number.isFinite(p.stats[k])))throw new Error("Некорректные данные");
   if(!confirm("Заменить текущий прогресс данными из резервной копии? Текущий прогресс будет перезаписан."))return;
   localStorage.setItem(KEY,JSON.stringify(p));
   location.reload();
  }catch(e){toast(e.message==="Файл не распознан"||e.message==="Некорректные данные"?e.message:"Не удалось прочитать резервную копию")}
 };
 reader.onerror=()=>toast("Не удалось открыть файл");
 reader.readAsText(file);
}
document.getElementById("backup-export")?.addEventListener("click",exportBackup);
document.getElementById("backup-import-trigger")?.addEventListener("click",()=>document.getElementById("backup-import-file").click());
document.getElementById("backup-import-file")?.addEventListener("change",e=>{importBackup(e.target.files?.[0]);e.target.value=""});
ensureDaily();
updateAchievements();
renderHabitPicker();
renderTasks();
renderQuests();
renderPlayer();
save();
window.DisciplineRPG={showScreen:show,savePlayer:save,getPlayer:()=>clone(player),completeTask};
})();