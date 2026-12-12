(() => {
"use strict";
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();try{tg.setHeaderColor("#09090D");tg.setBackgroundColor("#09090D")}catch(_){}}
const KEY="discipline-rpg-player-v2";
const initial={schemaVersion:2,profile:{displayName:"Путник Бездны",title:"Новичок"},progression:{level:1,totalXp:0,currentLevelXp:0},stats:{strength:1,intelligence:1,discipline:1,energy:1},currency:{coins:0},settings:{reducedMotion:false}};
function clone(v){return JSON.parse(JSON.stringify(v))}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||"null");return v?.schemaVersion===2?{...clone(initial),...v}:clone(initial)}catch(_){return clone(initial)}}
const player=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(player))}catch(_){toast("Не удалось сохранить данные на устройстве")}}
const screens=[...document.querySelectorAll("[data-screen]")],nav=[...document.querySelectorAll("[data-nav]")];
const titles={inventory:"Инвентарь",shop:"Магазин",achievements:"Достижения",statistics:"Статистика",profile:"Профиль",settings:"Настройки"};
function show(name){screens.forEach(s=>s.classList.toggle("is-active",s.dataset.screen===name));nav.forEach(n=>n.classList.toggle("is-active",n.dataset.nav===name));const sub=document.getElementById("subpage-view");if(sub)sub.hidden=true;window.scrollTo({top:0,behavior:"smooth"})}
nav.forEach(n=>n.addEventListener("click",()=>show(n.dataset.nav)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
document.querySelectorAll("[data-task-period]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-task-period]").forEach(x=>x.classList.toggle("is-selected",x===b));document.getElementById("task-progress").textContent=({daily:"0 / 5",weekly:"0 / 3",monthly:"0 / 2"})[b.dataset.taskPeriod]}));
document.querySelectorAll(".quest-type").forEach(b=>b.addEventListener("click",()=>document.querySelectorAll(".quest-type").forEach(x=>x.classList.toggle("is-selected",x===b))));
const sub=document.getElementById("subpage-view");
document.querySelectorAll("[data-subpage]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("subpage-title").textContent=titles[b.dataset.subpage]||"Раздел";sub.hidden=false;sub.scrollIntoView({behavior:"smooth",block:"start"})}));
document.getElementById("subpage-back").addEventListener("click",()=>sub.hidden=true);
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}
document.getElementById("hero-name").textContent=player.profile.displayName;
document.getElementById("hero-level").textContent=String(player.progression.level).padStart(2,"0");
document.getElementById("hero-xp").textContent=player.progression.currentLevelXp+" / 150 XP";
document.getElementById("hero-xp-bar").style.width=Math.min(100,player.progression.currentLevelXp/150*100)+"%";
save();
window.DisciplineRPG={showScreen:show,savePlayer:save,getPlayer:()=>clone(player)};
})();