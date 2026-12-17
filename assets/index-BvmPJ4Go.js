(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[`food`,`wood`,`stone`,`gold`],t=[`tent`,`house`,`farm`,`lumberCamp`,`mill`,`miningCamp`,`market`,`watchtower`,`palisade`,`barracks`,`tower`,`storehouse`,`manor`,`wonder`],n={T:{type:`townCenter`},".":{type:`plain`},",":{type:`plain`,scenery:`tufts`},"*":{type:`plain`,scenery:`flowers`},o:{type:`plain`,scenery:`rocks`},h:{type:`plain`,scenery:`hill`},n:{type:`plain`,river:`n`},e:{type:`plain`,river:`e`},s:{type:`plain`,river:`s`},w:{type:`plain`,river:`w`},B:{type:`node`,resource:`food`},F:{type:`node`,resource:`wood`},Q:{type:`node`,resource:`stone`},G:{type:`node`,resource:`gold`},"~":{type:`terrain`,terrain:`water`},"^":{type:`terrain`,terrain:`mountain`},R:{type:`ruins`},b:{type:`node`,resource:`food`,rich:!0},f:{type:`node`,resource:`wood`,rich:!0},q:{type:`node`,resource:`stone`,rich:!0},g:{type:`node`,resource:`gold`,rich:!0}};function r(e){let t=e.rows.length,r=t===0?0:e.rows[0].length,i,a=e.rows.map((e,t)=>{if(e.length!==r)throw Error(`Map row ${t} has length ${e.length}, expected ${r}`);return[...e].map((e,r)=>{let a=n[e];if(!a)throw Error(`Unknown map character '${e}' at ${r},${t}`);if(a.type===`townCenter`){if(i)throw Error(`Map has more than one Town Center`);i={x:r,y:t}}return a})});if(!i)throw Error(`Map has no Town Center`);return{width:r,height:t,contents:a,townCenter:i,grewFrom:e.grewFrom}}var i=(e,{x:t,y:n})=>t>=0&&n>=0&&t<e.width&&n<e.height,a={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]},o={n:`s`,s:`n`,e:`w`,w:`e`},s=({x:e,y:t})=>`${e},${t}`,c=e=>{let[t,n]=e.split(`,`).map(Number);return{x:t,y:n}},l=[`firstGather`,`secondWorker`,`twoHarvesting`,`firstExpand`,`firstImprove`,`fiveWorkers`,`axes`,`firstTents`,`territory25`,`findStone`,`baskets`,`stone50`,`tenWorkers`,`woodIncome`,`findGold`,`pickaxes`,`level4`,`territory150`,`fifteenWorkers`,`gold500`];function u(e,t){return{version:14,savedAt:t,amounts:{...e.amounts},discovered:[...e.discovered],territory:[...e.territory].map(e=>{let{x:t,y:n}=c(e);return[t,n]}),workers:structuredClone(e.workers),nextWorkerId:e.nextWorkerId,hires:e.hires,levels:[...e.levels].map(([e,t])=>{let{x:n,y:r}=c(e);return[n,r,t]}),unlocks:{...e.unlocks},claimedGoals:[...e.claimedGoals],latchedGoals:[...e.latchedGoals],trades:e.trades,age:e.age,advancing:e.advancing,ruinsFound:e.ruinsFound,gathers:e.gathers,training:{...e.training},researching:e.researching&&{...e.researching},improving:[...e.improving].map(([e,t])=>{let{x:n,y:r}=c(e);return[n,r,t]}),buildings:[...e.buildings].map(([e,t])=>{let{x:n,y:r}=c(e);return t.stoneWall?[n,r,t.type,t.remaining,!0]:[n,r,t.type,t.remaining]}),combat:structuredClone(e.combat)}}var d=class extends Error{};function f(e,t){let n=h(e.unlocks)?{...e.unlocks}:{},r=_(n.tents)?n.tents:0;delete n.tents;let i=h(e.researching)&&e.researching.upgrade===`tents`?null:e.researching,a=Array.isArray(e.buildings)?[...e.buildings]:[],o=new Set(a.filter(Array.isArray).map(e=>`${e[0]},${e[1]}`)),s=t.townCenter,c=(Array.isArray(e.territory)?e.territory:[]).filter(e=>Array.isArray(e)&&t.contents[e[1]]?.[e[0]]?.type===`plain`&&!o.has(`${e[0]},${e[1]}`)).sort((e,t)=>Math.abs(e[0]-s.x)+Math.abs(e[1]-s.y)-(Math.abs(t[0]-s.x)+Math.abs(t[1]-s.y)));for(let[e,t]of c.slice(0,r))a.push([e,t,`tent`,0]);return{...e,unlocks:n,researching:i,buildings:a}}function p(e,t){let n=t.grewFrom;if(!n||e.version>=n.beforeSaveVersion)return e;let{x:r,y:i}=n.offset,a=e=>Array.isArray(e)?[e[0]+r,e[1]+i,...e.slice(2)]:e,o=e=>h(e)&&typeof e.x==`number`&&typeof e.y==`number`?{...e,x:e.x+r,y:e.y+i}:e,s=e=>h(e)?`node`in e?{...e,node:o(e.node)}:`site`in e?{...e,site:o(e.site)}:e:e;return{...e,territory:Array.isArray(e.territory)?e.territory.map(a):e.territory,levels:Array.isArray(e.levels)?e.levels.map(a):e.levels,buildings:Array.isArray(e.buildings)?e.buildings.map(a):e.buildings,workers:Array.isArray(e.workers)?e.workers.map(e=>h(e)?{...o(e),task:s(e.task)}:e):e.workers}}function m(e,t){if(!e)throw new d(t)}var h=e=>typeof e==`object`&&!!e&&!Array.isArray(e),g=e=>typeof e==`number`&&Number.isFinite(e),_=e=>Number.isInteger(e)&&e>=0;function v(e,t,n,r=new Set){try{return{ok:!0,...y(e,t,n,r)}}catch(e){return e instanceof d?{ok:!1,error:e.message}:{ok:!1,error:`Unreadable save: ${String(e)}`}}}function y(n,r,a,o){m(h(n),`Save is not an object`),m([1,2,3,4,5,6,7,8,9,10,11,12,13,14].includes(n.version),`Unknown save version: ${String(n.version)}`);let u=n.version===14?void 0:n.version,v=n;if(v.version===1&&(v={...v,version:2,goalsClaimed:0,goalComplete:!1,gathers:0}),v.version===2&&(v={...v,version:3,buildings:[]}),v.version===3){m(_(v.goalsClaimed),`Bad goalsClaimed`);let{goalsClaimed:e,goalComplete:t,...n}=v,r=e;v={...n,version:4,claimedGoals:l.slice(0,r),latchedGoal:t===!0?l[r]??null:null,trades:0}}if(v.version===4&&(v={...v,version:5,age:0,advancing:null}),v.version===5&&(v={...p(v,r),version:6}),v.version===6){let e=Array.isArray(v.territory)?v.territory:[],t=new Set(e.filter(e=>Array.isArray(e)&&r.contents[e[1]]?.[e[0]]?.type===`ruins`).map(String)).size;v={...v,version:7,ruinsFound:t}}if(v.version===7&&(v={...v,version:8,training:{queued:0,left:0},researching:null,improving:[]}),v.version===8&&(v={...f(v,r),version:9}),v.version===9){let{latchedGoal:e,...t}=v;v={...t,version:10,latchedGoals:typeof e==`string`?[e]:[],combat:b}}if(v.version===10&&(v={...v,version:11,combat:S(v.combat)}),v.version===11&&h(v.combat)){let e=v.combat.raid;v={...v,version:12,combat:{...v.combat,raidersRepelled:0,raid:h(e)?{...e,enemy:`wolves`}:e}}}v.version===12&&h(v.combat)&&(v={...v,version:13,combat:{...v.combat,siegesRepelled:0}}),v.version===13&&h(v.combat)&&(v={...v,version:14,combat:{...v.combat,wonderStage:0}}),m(g(v.savedAt),`Missing savedAt`),m(h(v.amounts),`Missing amounts`);let y={};for(let t of e){let e=v.amounts[t];m(g(e)&&e>=0,`Bad amount for ${t}`),y[t]=e}m(Array.isArray(v.discovered),`Missing discovered`);let C=new Set;for(let t of v.discovered)m(e.includes(t),`Unknown Resource: ${String(t)}`),C.add(t);let w=e=>{m(Array.isArray(e)&&Number.isInteger(e[0])&&Number.isInteger(e[1]),`Bad tile`);let t={x:e[0],y:e[1]};return m(i(r,t),`Tile off the map: ${s(t)}`),t};m(Array.isArray(v.territory)&&v.territory.length>0,`Missing territory`);let T=new Set(v.territory.map(e=>s(w(e))));m(T.has(s(r.townCenter)),`Territory lacks the Town Center`);for(let e of T){let{x:t,y:n}=c(e);m(r.contents[n][t].type!==`terrain`,`Territory on a lake or mountain: ${e}`)}for(let e of T){let{x:t,y:n}=c(e),i=r.contents[n][t];m(i.type!==`node`||C.has(i.resource),`Revealed ${i.type===`node`?i.resource:``} Node but its Resource isn't Discovered`)}let E=e=>{if(!i(r,e)||!T.has(s(e)))return!1;if(r.contents[e.y][e.x].type===`node`)return!0;let t=O.get(s(e));return t!==void 0&&t.remaining===0&&a.has(t.type)},D=e=>{m(h(e)&&Number.isInteger(e.x)&&Number.isInteger(e.y),`Bad Node reference`);let t={x:e.x,y:e.y};return m(E(t),`No Resource Node in the Territory at ${s(t)}`),t};m(Array.isArray(v.buildings),`Missing buildings`);let O=new Map;for(let e of v.buildings){m(Array.isArray(e)&&t.includes(e[2])&&g(e[3])&&e[3]>=0,`Bad Building`);let n=w(e.slice(0,2)),i=r.contents[n.y][n.x].type;m(T.has(s(n))&&(i===`plain`||i===`ruins`),`Building on an unbuildable tile: ${s(n)}`),m(!O.has(s(n)),`Two Buildings on ${s(n)}`),m(e[4]===void 0||e[4]===!0&&e[2]===`palisade`&&e[3]===0,`Bad Stone Wall`),O.set(s(n),{...e[4]?{stoneWall:!0}:{},type:e[2],remaining:e[3]})}let k=new Set,A=e=>{m(h(e)&&Number.isInteger(e.x)&&Number.isInteger(e.y),`Bad construction site reference`);let t={x:e.x,y:e.y};return m((O.get(s(t))?.remaining??0)>0,`No construction site at ${s(t)}`),m(!k.has(s(t)),`Two builders on ${s(t)}`),k.add(s(t)),t},j=e=>{switch(m(h(e),`Bad Worker task`),e.type){case`idle`:case`walkingHome`:return{type:e.type};case`walkingToNode`:case`harvesting`:return{type:e.type,node:D(e.node)};case`building`:return{type:`building`,site:A(e.site)};case`soldier`:{m(h(e.post)&&Number.isInteger(e.post.x)&&Number.isInteger(e.post.y),`Bad Soldier post`);let t={x:e.post.x,y:e.post.y},n=O.get(s(t));return m(g(e.drill)&&e.drill>=0,`Bad Soldier drill`),!n||n.remaining!==0||!o.has(n.type)?{type:`walkingHome`}:{type:`soldier`,post:t,drill:e.drill}}default:throw new d(`Unknown Worker task: ${String(e.type)}`)}};m(Array.isArray(v.workers),`Missing workers`);let ee=new Set,M=v.workers.map(e=>(m(h(e)&&Number.isInteger(e.id)&&g(e.x)&&g(e.y),`Bad Worker`),m(!ee.has(e.id),`Duplicate Worker id ${String(e.id)}`),ee.add(e.id),{id:e.id,x:e.x,y:e.y,task:j(e.task)}));m(Number.isInteger(v.nextWorkerId)&&M.every(e=>e.id<v.nextWorkerId),`Bad nextWorkerId`),m(_(v.hires),`Bad hires`),m(Array.isArray(v.levels),`Missing levels`);let N=new Map;for(let e of v.levels){m(Array.isArray(e)&&Number.isInteger(e[2])&&e[2]>=1,`Bad Level`);let t=w(e.slice(0,2));m(E(t),`Level for a tile that isn't a revealed Node: ${s(t)}`),N.set(s(t),e[2])}m(h(v.unlocks),`Missing unlocks`);let te={};for(let[e,t]of Object.entries(v.unlocks))m(_(t),`Bad Unlock count for ${e}`),te[e]=t;m(Array.isArray(v.claimedGoals)&&v.claimedGoals.every(e=>typeof e==`string`),`Bad claimedGoals`),m(Array.isArray(v.latchedGoals)&&v.latchedGoals.every(e=>typeof e==`string`),`Bad latchedGoals`),m(_(v.trades),`Bad trades`),m(_(v.age),`Bad age`),m(_(v.ruinsFound),`Bad ruinsFound`),m(v.advancing===null||g(v.advancing)&&v.advancing>0,`Bad advancing`),m(_(v.gathers),`Bad gathers`);let P=v.training;m(h(P)&&_(P.queued)&&g(P.left)&&P.left>=0,`Bad training`);let ne=v.researching;m(ne===null||h(ne)&&typeof ne.upgrade==`string`&&g(ne.left)&&ne.left>=0,`Bad researching`),m(Array.isArray(v.improving),`Missing improving`);let re=new Map;for(let e of v.improving){m(Array.isArray(e)&&g(e[2])&&e[2]>=0,`Bad improving`);let t=w(e.slice(0,2));m(E(t),`Improving a tile that isn't a revealed Node: ${s(t)}`),re.set(s(t),e[2])}let ie=x(v.combat,e=>w(e));return ie.damaged&&m(O.get(s(ie.damaged))?.remaining===0,`Missing damaged Building`),{savedAt:v.savedAt,migratedFrom:u,state:{amounts:y,discovered:C,territory:T,workers:M,nextWorkerId:v.nextWorkerId,hires:v.hires,levels:N,unlocks:te,claimedGoals:new Set(v.claimedGoals),latchedGoals:new Set(v.latchedGoals),trades:v.trades,age:v.age,advancing:v.advancing,ruinsFound:v.ruinsFound,gathers:v.gathers,training:{queued:P.queued,left:P.left},researching:ne===null?null:{upgrade:ne.upgrade,left:ne.left},improving:re,buildings:O,combat:ie}}}var b={wonderStage:0,nextRaid:null,raid:null,raidsFaced:0,raidsRepelled:0,raidersRepelled:0,siegesRepelled:0,lastBattle:null,log:[],dens:[],nextDen:null,densCleared:0};function x(t,n){m(h(t),`Missing combat`);let r=e=>(m(h(e),`Bad Raid tile`),n([e.x,e.y])),i=t=>{m(h(t),`Bad Raid amounts`);let n={};for(let[r,i]of Object.entries(t))m(e.includes(r)&&g(i)&&i>=0,`Bad Raid amount`),n[r]=i;return n},a=e=>e===void 0?{}:(m(e===50||e===100,`Bad Wonder milestone`),{milestone:e}),o=e=>(m(h(e)&&_(e.id)&&(e.enemy===`wolves`||e.enemy===`raiders`||e.enemy===`siege`)&&typeof e.won==`boolean`&&g(e.strength)&&g(e.defence),`Bad battle`),{...a(e.milestone),id:e.id,enemy:e.enemy,won:e.won,strength:e.strength,defence:e.defence,...e.damaged===void 0?{}:{damaged:r(e.damaged)},from:r(e.from),target:r(e.target),loot:i(e.loot),lost:i(e.lost),saved:i(e.saved)});m(t.nextRaid===null||g(t.nextRaid)&&t.nextRaid>=0,`Bad nextRaid`),m(t.nextDen===null||g(t.nextDen)&&t.nextDen>=0,`Bad nextDen`),m(_(t.siegesRepelled)&&_(t.raidersRepelled)&&_(t.raidsFaced)&&_(t.raidsRepelled)&&_(t.densCleared),`Bad Raid counts`);let s=null;if(t.raid!==null){let e=t.raid;m(h(e)&&g(e.left)&&e.left>=0&&g(e.strength)&&e.strength>=0,`Bad Raid`),m(g(e.total)&&e.total>=0,`Bad Raid warning`),m(e.enemy===`wolves`||e.enemy===`raiders`||e.enemy===`siege`,`Bad Raid enemy`),s={...a(e.milestone),enemy:e.enemy,from:r(e.from),target:r(e.target),left:e.left,strength:e.strength,total:e.total,den:e.den===null?null:r(e.den)}}return m(t.wonderStage===0||t.wonderStage===50||t.wonderStage===100,`Bad Wonder stage`),m(Array.isArray(t.log)&&Array.isArray(t.dens),`Bad Raid log or Dens`),{...t.damaged===void 0?{}:{damaged:r(t.damaged)},wonderStage:t.wonderStage,nextRaid:t.nextRaid,raid:s,siegesRepelled:t.siegesRepelled,raidersRepelled:t.raidersRepelled,raidsFaced:t.raidsFaced,raidsRepelled:t.raidsRepelled,lastBattle:t.lastBattle===null?null:o(t.lastBattle),log:t.log.map(o),dens:t.dens.map(r),nextDen:t.nextDen,densCleared:t.densCleared}}function S(e){if(!h(e))return e;let t=h(e.raid)?{...e.raid,total:0,den:null}:e.raid;return{...e,raid:t,log:e.lastBattle?[e.lastBattle]:[],dens:[],nextDen:null,densCleared:0}}var C=(e,t)=>e.x===t.x&&e.y===t.y,w=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function T(e,t){let n={};for(let[r,i]of Object.entries(e))n[r]=Math.round(i*t);return n}var E=e=>e.task.type===`idle`||e.task.type===`walkingHome`,D=e=>e.task.type===`walkingToNode`||e.task.type===`harvesting`?e.task.node:void 0,O=6,k=1e-9;function A(e,t){return ee(r(e),t,void 0)}function j(e,n,i){let a=r(e),o=v(i,a,new Set(t.filter(e=>n.buildings[e].actsAsNode!==void 0)),new Set(t.filter(e=>(n.buildings[e].garrison??0)>0)));if(!o.ok)return o;if(o.migratedFrom!==void 0){let e=[...o.state.buildings.values()].find(e=>e.type===`wonder`);e&&(o.state.combat.wonderStage=e.remaining===0?100:e.remaining<=n.buildings.wonder.buildSeconds/2?50:0)}return{ok:!0,game:ee(a,n,o.state,{skipMetGoals:o.migratedFrom===1}),savedAt:o.savedAt}}function ee(n,r,a,{skipMetGoals:o=!1}={}){let{width:l,height:d,contents:f,townCenter:p}=n,m=e=>i(n,e),h=e=>f[e.y][e.x].type===`terrain`,g=0,_=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n={x:p.x+t,y:p.y+e};m(n)&&!h(n)&&_.push(n)}let v=a??{amounts:{...r.startingResources},discovered:new Set,territory:new Set,workers:[],nextWorkerId:1,hires:0,levels:new Map,unlocks:{},claimedGoals:new Set,latchedGoals:new Set,trades:0,age:0,advancing:null,ruinsFound:0,gathers:0,training:{queued:0,left:0},researching:null,improving:new Map,buildings:new Map,combat:{wonderStage:0,nextRaid:null,raid:null,raidsFaced:0,raidsRepelled:0,raidersRepelled:0,siegesRepelled:0,lastBattle:null,log:[],dens:[],nextDen:null,densCleared:0}},y=Object.keys(r.upgrades),b=e=>{if(e===void 0)return!0;let t=r.ages.findIndex(t=>t.id===e);return t>=0&&v.age>=t},x=e=>e===void 0?{}:{requiredAge:e},S=e=>v.unlocks[e]??0;function A(){v.workers.push({id:v.nextWorkerId++,x:p.x,y:p.y,task:{type:`idle`}})}let j=()=>{let e=r.startingPopulationCap;for(let t of y)e+=r.upgrades[t].populationCapGain*S(t);for(let t of v.buildings.values())t.remaining===0&&(e+=r.buildings[t.type].populationCapGain);return e},ee=e=>Object.keys(r.buildings[e].cost).every(e=>v.discovered.has(e)),M=e=>[...v.buildings.values()].filter(t=>t.type===e).length,N=e=>[...v.buildings.values()].filter(t=>t.type===e&&t.remaining===0).length,te=e=>v.workers.find(t=>t.task.type===`building`&&C(t.task.site,e)),P=e=>v.workers.filter(E).sort((t,n)=>w(t,e)-w(n,e)||t.id-n.id)[0];function ne(){if(!v.workers.some(E))return;for(let[e,t]of v.buildings){let n=c(e);if(t.remaining===0||te(n))continue;let r=P(n);if(!r)return;r.task={type:`building`,site:n}}let e;do{e=!1;for(let t of v.workers){if(t.task.type!==`building`)continue;let{site:n}=t.task,r=w(t,n);if(r<=k)continue;let i=P(n);!i||w(i,n)>=r-k||(t.task={type:`walkingHome`},i.task={type:`building`,site:n},e=!0)}}while(e)}let re=()=>[...v.buildings].filter(([e,t])=>t.remaining>0&&!te(c(e))).map(([e])=>e);function ie(e){if(e.task.type!==`building`)return 1/0;let t=v.buildings.get(s(e.task.site)),n=r.buildings.wonder.buildSeconds/2,i=t.type===`wonder`&&t.remaining>n+k?t.remaining-n:t.remaining;return w(e,e.task.site)/r.walkSpeed+i}function ae(){v.advancing=null,v.age++,g++}let oe=e=>e.requirements.map(e=>{let[t,n]=It(e);return{condition:e,progress:Math.min(t,n),target:n,met:t>=n}}),se=r.hire.lateTraining,ce=()=>se&&v.workers.length>=se.fromWorkers?Math.min(se.maxSeconds,Math.round(se.seconds*se.growth**(v.workers.length-se.fromWorkers))):r.hire.trainSeconds??0,le=e=>{let{baseCost:t,growth:n,maxFoodCost:i=1/0}=r.hire;return Math.min(i,Math.round(t*n**e))},ue=e=>{if(v.workers.length+e>=j())return{code:`atPopulationCap`};let t=r.hire.maxQueue;if(t!==void 0&&e>=t)return{code:`trainingQueueFull`}},de=()=>{let e=0;for(;!ue(v.training.queued+e)&&e<1e3;)e++;return e},fe=e=>r.upgrades[e].researchSeconds??0,pe=e=>(r.improve.seconds??0)*(r.improve.secondsGrowth??1)**(e-1);function me(){for(;v.training.queued>0&&v.training.left<=k;)v.training.queued--,A(),v.training.left=v.training.queued>0?v.training.left+ce():0;if(v.researching&&v.researching.left<=k){let e=v.researching.upgrade;v.unlocks[e]=S(e)+1,v.researching=null}for(let[e,t]of v.improving)t>k||(v.improving.delete(e),v.levels.set(e,yt(c(e))+1),g++)}function he(e,{offline:t=!1}={}){let n=e;for(!t&&We()&&Ge(0);n>0;){let e=n;for(let t of v.workers)e=Math.min(e,ie(t));v.advancing!==null&&(e=Math.min(e,v.advancing)),v.training.queued>0&&(e=Math.min(e,v.training.left)),v.researching&&(e=Math.min(e,v.researching.left));for(let t of v.improving.values())e=Math.min(e,t);if(!t&&F){v.combat.nextRaid!==null&&(e=Math.min(e,v.combat.nextRaid)),v.combat.nextDen!==null&&(e=Math.min(e,v.combat.nextDen)),v.combat.raid&&(e=Math.min(e,v.combat.raid.left));let t=De();t!==void 0&&t>k&&(e=Math.min(e,t))}for(let t of v.workers)z(t,e);n-=e,v.advancing!==null&&(v.advancing-=e,v.advancing<=k&&ae()),v.training.queued>0&&(v.training.left-=e),v.researching&&(v.researching.left-=e);for(let[t,n]of v.improving)v.improving.set(t,n-e);me(),t||Ge(e),ne()}}let F=r.combat,ge=e=>e.task.type===`soldier`&&e.task.drill<=k&&C(e,e.task.post),_e=e=>v.workers.filter(t=>t.task.type===`soldier`&&C(t.task.post,e)),ve=()=>[...v.buildings].filter(([,e])=>e.remaining===0&&(r.buildings[e.type].garrison??0)>0).map(([e,t])=>{let n=c(e);return{at:n,room:r.buildings[t.type].garrison-_e(n).length}}),ye=()=>F?.barracks&&N(`barracks`)?F.barracks:void 0,be=()=>(F?.soldier.strength??0)+(ye()?.strengthBonus??0),xe=e=>e?F?.stoneWall?.bonus??0:0,Se=()=>{let e=0;for(let t of v.buildings.values())t.remaining===0&&(e+=(r.buildings[t.type].defence??0)+xe(t.stoneWall));return e},Ce=()=>Se()+v.workers.filter(ge).length*be(),we=e=>!e?.startsAfterGoal||v.claimedGoals.has(e.startsAfterGoal),Te=()=>v.combat.raidsFaced>0&&b(`town`)&&we(F?.raiders)?F?.raiders:void 0,Ee=()=>v.combat.raidsFaced>0&&b(`city`)&&we(F?.siege)?F?.siege:void 0;function De(){let e=F,t=e?.siege?.repairSeconds;if(v.combat.damaged&&t!==void 0)return v.combat.nextRaid===null?0:Math.max(0,v.combat.nextRaid-(e.raidInterval-t))}function Oe(){v.combat.damaged&&(delete v.combat.damaged,g++)}let ke=()=>Ee()?`siege`:Te()?`raiders`:`wolves`,Ae=e=>!!v.combat.damaged&&C(e,v.combat.damaged);function je(e){if(!v.combat.damaged)return[...v.buildings].filter(([,e])=>!e.remaining&&r.buildings[e.type].boostResources.length).map(([e])=>c(e)).sort((t,n)=>w(t,e)-w(n,e))[0]}let Me=()=>{let e=v.combat.log.findIndex(e=>!e.won);return e<0?v.combat.log.length:e},Ne=()=>{let e=F,t=e.wolves,n=Math.ceil(t.baseStrength+t.strengthPerWorker*v.workers.length-k);if(v.combat.raidsFaced===0)return Math.max(e.firstRaidStrength,Math.floor(n*(e.firstRaidShare??0)+k));let r=Ee()??Te();if(r)return Math.ceil(r.baseStrength+r.strengthPerWorker*v.workers.length-k);let i=1+(t.boldPerWin??0)*Math.min(Me(),t.boldMaxWins??0);return Math.ceil(n*i*(Ve()?I.straysFactor:1)-k)},I=F?.dens,Pe=e=>v.combat.dens.some(t=>C(t,e)),Fe=e=>v.combat.dens.find(t=>Math.max(Math.abs(t.x-e.x),Math.abs(t.y-e.y))<=1),Ie=()=>Math.ceil((F.wolves.baseStrength+F.wolves.strengthPerWorker*v.workers.length)*I.strengthFactor-k),L=()=>v.workers.filter(ge).length*be(),Le=()=>{let t={};for(let n of e)v.discovered.has(n)&&(t[n]=Math.max(I.rewardMin,Math.round(I.rewardSeconds*B(n))));return t};function R(){let e=I,t=new Map,n=[...v.territory].map(c);for(let e of n)t.set(s(e),0);for(let r=1;r<=e.maxDistance&&n.length;r++){let e=[];for(let i of n)for(let n of[{x:i.x+1,y:i.y},{x:i.x-1,y:i.y},{x:i.x,y:i.y+1},{x:i.x,y:i.y-1}])!m(n)||h(n)||t.has(s(n))||(t.set(s(n),r),e.push(n));n=e}return[...t].filter(([t,n])=>{if(n<e.minDistance)return!1;let r=c(t);return f[r.y][r.x].type===`plain`&&!v.combat.dens.some(e=>Math.abs(e.x-r.x)+Math.abs(e.y-r.y)<6)}).map(([e])=>c(e)).sort((e,t)=>e.y-t.y||e.x-t.x)}function Re(){let e=R();if(!e.length)return;let t=v.combat.densCleared+v.combat.dens.length,n=t*Math.PI/2+.6,r=e=>Math.atan2(p.y-e.y,e.x-p.x),i=e=>Math.abs(Math.atan2(Math.sin(r(e)-n),Math.cos(r(e)-n))),a=Math.min(...e.map(i)),o=e.filter(e=>i(e)<=a+.35);v.combat.dens.push(o[(t*7+3)%o.length]),g++}let ze={revision:-1,raids:!1,dens:!1};function Be(){if(ze.revision!==g){let e=!Ue();ze={revision:g,raids:e,dens:e||!!I&&!R().length}}return{raids:!v.combat.raid&&ze.raids,dens:!v.combat.dens.length&&(!I||ze.dens)}}let Ve=()=>!!I&&!v.combat.dens.length&&v.combat.raidsFaced>0;function He(){if(!I)return;let e=v.combat;e.dens.length>=I.max?e.nextDen=null:e.nextDen===null&&(e.nextDen=I.respawnSeconds)}function Ue(){let e=[];for(let t of[...v.territory].sort()){let n=c(t);if(C(n,p))continue;let r=[{x:n.x,y:n.y-1},{x:n.x+1,y:n.y},{x:n.x,y:n.y+1},{x:n.x-1,y:n.y}].filter(e=>m(e)&&!h(e)&&!v.territory.has(s(e)));for(let i of r)e.push({from:i,target:n,worth:gt(n)!==void 0||v.buildings.has(t)})}if(!e.length)return;let t=v.combat.dens;if(ke()===`wolves`&&I&&t.length){let n=t[v.combat.raidsFaced%t.length],r=e=>Math.abs(e.from.x-n.x)+Math.abs(e.from.y-n.y),i=Math.min(...e.map(r)),a=e.filter(e=>r(e)<=i+1),o=a.filter(e=>e.worth).sort((e,t)=>r(e)-r(t))[0]??a.sort((e,t)=>r(e)-r(t))[0];return{from:o.from,target:o.target,den:{...n}}}let n=e.filter((t,n)=>e.findIndex(e=>C(e.target,t.target))===n),r=n.filter(e=>e.worth),i=ke()===`raiders`?n.filter(({target:e})=>[`gold`,`stone`].includes(gt(e)??``)):[],a=i.length?i:r.length?r:n,{from:o,target:l}=a[(v.combat.raidsFaced*7+3)%a.length];return{from:o,target:l,den:null}}function We(){if(!F?.wonderSieges||!Ee()||v.combat.wonderStage===100||v.combat.raid)return;let e=[...v.buildings.values()].find(e=>e.type===`wonder`);if(e){if(v.combat.wonderStage===0&&e.remaining<=r.buildings.wonder.buildSeconds/2+k)return 50;if(e.remaining===0)return 100}}function Ge(e){let t=F;if(!t)return;let n=v.combat;n.nextDen!==null&&(n.nextDen-=e,n.nextDen<=k&&(n.nextDen=null,Re(),He()));let r=De();if(r!==void 0&&r-e<=k&&Oe(),n.raid){if(n.raid.left-=e,n.raid.left<=k&&qe(),n.raid)return;e=0}let i=We();if(n.nextRaid!==null&&(n.nextRaid-=e,i||n.nextRaid<=k)){n.nextRaid=null;let e=Ue();if(e){let r=ft().has(s(e.from))||e.den!==null&&ft().has(s(e.den)),a=(Ee()?.warningSeconds??Te()?.warningSeconds??t.warningSeconds)+(r?t.watchtowerWarning??0:0),o=Ne(),c=i?i===50?t.wonderSieges.halfwayBonus:t.wonderSieges.finalBonus:0;i&&(n.wonderStage=i),n.raid={...i?{milestone:i}:{},enemy:ke(),...e,left:a,total:a,strength:o+c}}}}let Ke=e=>Math.max(k*10,Math.min(F?.battleSeconds??0,e/2));function qe(){let e=F,t=v.combat,n=t.raid,r=Ce(),i=r>=n.strength,a={},o={},s={},c=!i&&n.enemy===`siege`?je(n.target):void 0;if(i){if(n.enemy===`siege`&&e.siege)for(let t of[`wood`,`stone`])a[t]=Math.round(e.siege.salvageSeconds*B(t)),v.amounts[t]+=a[t];a[e.loot.resource]=Math.max(e.loot.min,Math.round(e.loot.seconds*B(e.loot.resource))),v.amounts[e.loot.resource]+=a[e.loot.resource],t.raidsRepelled++,n.enemy===`raiders`&&t.raidersRepelled++,n.enemy===`siege`&&t.siegesRepelled++}else{let t=n.strength>0?Math.min(1,(1-r/n.strength)*e.lossPerShortfall):1;for(let r of n.enemy===`wolves`?e.raided:[`gold`,`stone`]){let n=Math.floor(Math.min(e.lossShare*v.amounts[r],Math.max(e.lossFloor,e.lossCapSeconds*B(r)))),i=Math.min(v.amounts[r],Math.floor(n*t));i>0&&(o[r]=i),n-i>0&&(s[r]=n-i),v.amounts[r]-=i}}c&&(t.damaged=c,g++),t.raidsFaced++,t.lastBattle={...n.milestone?{milestone:n.milestone}:{},id:t.raidsFaced,enemy:n.enemy,won:i,strength:n.strength,defence:r,...c?{damaged:c}:{},from:n.from,target:n.target,loot:a,lost:o,saved:s},t.log=[t.lastBattle,...t.log].slice(0,O),t.raid=null,t.nextRaid=e.raidInterval}let Je=e=>vt(e).sort((e,t)=>Number(t.task.type===`walkingToNode`)-Number(e.task.type===`walkingToNode`)||t.id-e.id)[0];function Ye(){let e=F,t=v.combat;e&&(!t.raid&&t.nextRaid===null&&t.raidsFaced===0&&v.claimedGoals.has(e.startsAfterGoal)&&(t.nextRaid=e.firstRaidDelay,I&&!t.dens.length&&Re()),t.raid&&!(t.raid.total>0)&&(t.raid.total=Math.max(t.raid.left,e.warningSeconds)),(t.nextRaid!==null||t.raid||t.raidsFaced>0)&&He())}let Xe=(e,t)=>({remainingSeconds:Math.max(0,e),progress:t>0?Math.min(1,Math.max(0,1-e/t)):1}),Ze=e=>y.reduce((t,n)=>{let i=r.upgrades[n];return i.resources.includes(e)?t*i.harvestMultiplier**S(n):t},1),Qe=e=>r.gatherAmount*Ze(e),$e=e=>r.upgrades[e].resources.some(e=>v.discovered.has(e));function et(e){let t={};for(let[n,r]of Object.entries(e)){let e=r-v.amounts[n];e>0&&(t[n]=Math.ceil(e))}return Object.keys(t).length?t:void 0}function tt(e){for(let[t,n]of Object.entries(e))v.amounts[t]-=n}function nt(e,t){let n=et(e);return n?{rejection:{code:`cannotAfford`,shortfall:n}}:{apply:()=>{tt(e),t()}}}function rt(e){let t=v.buildings.get(e);if(!t||t.type===`wonder`)return;let{cost:n,costGrowth:i}=r.buildings[t.type],a=T(n,i**(M(t.type)-1));if(t.stoneWall&&F?.stoneWall)for(let[e,t]of Object.entries(F.stoneWall.cost))a[e]=(a[e]??0)+t;let o=t.remaining>0?1:.5,s={};for(let[e,t]of Object.entries(a))s[e]=Math.floor(t*o);return s}function it(){if(v.training.queued!==0&&v.hires!==0)return{food:le(v.hires-1)}}let at,ot;function st(e){switch(e.type){case`hire`:{let t=e.count??1;if(!Number.isInteger(t)||t<1)return;let n=0;for(let e=0;e<t;e++)n+=le(v.hires+e);return{food:n}}case`expand`:{if(!m(e.tile)||v.territory.has(s(e.tile))||h(e.tile))return;let t=Math.abs(e.tile.x-p.x)+Math.abs(e.tile.y-p.y);return T({wood:r.expand.baseCost},r.expand.growth**(t-1))}case`expandMany`:{let t={};for(let n of e.tiles){let e=st({type:`expand`,tile:n});if(!e)return;for(let[n,r]of Object.entries(e))t[n]=(t[n]??0)+r}return e.tiles.length?t:void 0}case`improve`:{let t=_t(e.node);return`rejection`in t?void 0:T(r.improve.baseCost[t.resource],r.improve.growth**(yt(e.node)-1))}case`unlock`:{if(!Object.hasOwn(r.upgrades,e.upgrade))return;let t=r.upgrades[e.upgrade];return T(t.cost,t.repeatable?t.costGrowth**S(e.upgrade):1)}case`trade`:{if(!Object.hasOwn(r.market,e.trade))return;let{give:t}=r.market[e.trade];return{[t.resource]:t.amount*(e.lots??1)}}case`advanceAge`:{let e=r.ages[v.age+1];return e?{...e.cost}:void 0}case`build`:return T(r.buildings[e.building].cost,r.buildings[e.building].costGrowth**M(e.building));case`upgradeWall`:return F?.stoneWall?{...F.stoneWall.cost}:void 0;case`trainSoldier`:return r.combat?{...r.combat.soldier.cost}:void 0;case`clearDen`:case`repair`:case`dismissSoldier`:case`claimGoal`:case`cancelHire`:case`demolish`:case`gather`:case`helpBuild`:case`assign`:case`unassign`:return}}function ct(e){let t=F?.guardians;if(t&&f[e.y][e.x].type===`ruins`&&Math.abs(e.x-p.x)+Math.abs(e.y-p.y)>=t.distance)return t.strength}function lt(e){if(e.length===0)return{rejection:{code:`notFog`}};let t=new Set;for(let n of e){if(!m(n))return{rejection:{code:`offMap`}};if(h(n))return{rejection:{code:`impassable`}};if(v.territory.has(s(n))||t.has(s(n)))return{rejection:{code:`notFog`}};let e=Fe(n);if(e)return{rejection:{code:`denNearby`,den:{...e}}};t.add(s(n))}let n=e=>v.territory.has(e)||r.has(e),r=new Set,i=[],a=e.map(e=>({x:e.x,y:e.y}));for(;a.length;){let e=a.filter(({x:e,y:t})=>[s({x:e+1,y:t}),s({x:e-1,y:t}),s({x:e,y:t+1}),s({x:e,y:t-1})].some(n));if(!e.length)return{rejection:{code:`notEdgeAdjacent`}};for(let t of e)r.add(s(t)),i.push(t);a=a.filter(e=>!r.has(s(e)))}for(let e of i){let t=ct(e);if(t&&L()<t)return{rejection:{code:`guardianTooStrong`,strength:t,defence:L()}}}return{tiles:i}}function ut(e){if(dt({...e}),f[e.y][e.x].type!==`ruins`)return;let t=Math.abs(e.x-p.x)+Math.abs(e.y-p.y),n=T(r.ruins.baseReward,r.ruins.growthPerDistance**t);for(let[e,t]of Object.entries(n))v.amounts[e]+=t;v.ruinsFound++,at??={};for(let[e,t]of Object.entries(n))at[e]=(at[e]??0)+t}function dt(e){v.territory.add(s(e)),g++;let t=f[e.y][e.x];t.type===`node`&&v.discovered.add(t.resource)}if(v.age>=r.ages.length-1&&(v.age=r.ages.length-1,v.advancing=null),v.researching&&!Object.hasOwn(r.upgrades,v.researching.upgrade)&&(v.researching=null),v.researching){let e=r.upgrades[v.researching.upgrade],t=v.unlocks[v.researching.upgrade]??0;(!e.repeatable&&t>0||e.maxUnlocks!==void 0&&t>=e.maxUnlocks)&&(v.researching=null)}if(!a){A();for(let e of _)dt(e)}function ft(){let e=new Set;for(let[t,n]of v.buildings){let i=r.buildings[n.type].scoutRadius;if(!i||n.remaining>0)continue;let a=c(t);for(let t=-i;t<=i;t++)for(let n=-i;n<=i;n++)e.add(s({x:a.x+n,y:a.y+t}))}return e}let pt=(e,t=ft())=>{let n=f[e.y][e.x];if(n.type===`terrain`)return{kind:`terrain`,terrain:n.terrain};if(v.territory.has(s(e)))return{kind:`territory`,content:n};let r=ct(e),i=Pe(e)?{den:!0}:r&&(t.has(s(e))||mt(e))?{guardian:r}:{};return t.has(s(e))?{kind:`scouted`,content:n,...i}:(n.type===`node`||n.type===`ruins`)&&mt(e)?{kind:`fog`,glint:!0,...i}:{kind:`fog`,...i}},mt=({x:e,y:t})=>v.territory.has(s({x:e+1,y:t}))||v.territory.has(s({x:e-1,y:t}))||v.territory.has(s({x:e,y:t+1}))||v.territory.has(s({x:e,y:t-1})),ht=e=>e.kind===`fog`||e.kind===`scouted`;function gt(e){if(!m(e)||!v.territory.has(s(e)))return;let t=f[e.y][e.x];if(t.type===`node`)return t.resource;let n=v.buildings.get(s(e));return n&&n.remaining===0?r.buildings[n.type].actsAsNode:void 0}function _t(e){if(!m(e))return{rejection:{code:`offMap`}};if(!v.territory.has(s(e)))return{rejection:{code:h(e)?`notANode`:`fog`}};let t=gt(e);return t?{resource:t}:{rejection:{code:`notANode`}}}let vt=e=>v.workers.filter(t=>{let n=D(t);return n!==void 0&&C(n,e)}),yt=e=>v.levels.get(s(e))??1,bt=e=>r.baseCapacity+r.improve.capacityGain*(e-1),xt=e=>{let t=[];for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i={x:e.x+r,y:e.y+n};(r||n)&&m(i)&&t.push(i)}return t},St=(e,t)=>r.buildings[e].boostMultiplier!==1&&r.buildings[e].boostResources.includes(t);function Ct(e){let t=At(e),n=1;for(let i of xt(e)){let e=v.buildings.get(s(i));e&&e.remaining===0&&!Ae(i)&&St(e.type,t)&&(n*=r.buildings[e.type].boostMultiplier)}return n}let wt=e=>{let t=f[e.y][e.x];return t.type===`node`&&t.rich===!0},Tt=(e,t)=>{let n=At(e);return(wt(e)?r.richMultiplier:1)*r.harvestRate[n]*(1+r.improve.harvestBonusPerLevel*(t-1))*Ze(n)*Ct(e)*r.ages[v.age].harvestMultiplier},Et=e=>bt(yt(e)),Dt=e=>Tt(e,yt(e));function Ot(e){let t=_t(e);if(`rejection`in t)return;let n=vt(e),r=yt(e),i=Dt(e);return{resource:t.resource,level:r,assigned:n.length,capacity:bt(r),harvestRatePerWorker:i,harvestRate:i*n.filter(e=>e.task.type===`harvesting`).length,buildingBonus:Ct(e),rich:wt(e),gatherAmount:Qe(t.resource),...v.improving.has(s(e))?{improving:Xe(v.improving.get(s(e)),pe(r))}:{},nextLevel:{capacity:bt(r+1),harvestRatePerWorker:Tt(e,r+1)}}}function kt(e,t,n){let i=w(e,t),a=r.walkSpeed*n;if(a>=i)return e.x=t.x,e.y=t.y,n-i/r.walkSpeed;e.x+=(t.x-e.x)/i*a,e.y+=(t.y-e.y)/i*a}function At(e){let t=gt(e);if(!t)throw Error(`No Resource Node at ${s(e)}`);return t}function jt(e,t){v.amounts[At(e)]+=Dt(e)*t}function z(e,t){let n=e.task;switch(n.type){case`idle`:return;case`walkingToNode`:{let r=kt(e,n.node,t);if(r===void 0)return;e.task={type:`harvesting`,node:n.node},jt(n.node,r);return}case`harvesting`:jt(n.node,t);return;case`walkingHome`:kt(e,p,t)!==void 0&&(e.task={type:`idle`});return;case`building`:{let i=kt(e,n.site,t);if(i===void 0)return;let a=v.buildings.get(s(n.site));if(i<a.remaining-k){a.remaining-=i;return}let o=i-a.remaining;a.remaining=0,r.buildings[a.type].scoutRadius&&g++,e.task={type:`walkingHome`},z(e,Math.max(0,o));return}case`soldier`:{let r=kt(e,n.post,t);r!==void 0&&(n.drill=Math.max(0,n.drill-r));return}}}function B(e){let t=0;for(let n of v.workers)n.task.type===`harvesting`&&At(n.task.node)===e&&(t+=Dt(n.task.node));return t}let Mt=e=>v.discovered.has(e.give.resource)&&v.discovered.has(e.get.resource);function Nt(e){switch(e.type){case`gather`:{let t=_t(e.node);if(`rejection`in t)return t;let n=Qe(t.resource);return{apply:()=>{v.amounts[t.resource]+=n,v.gathers++}}}case`helpBuild`:{if(!m(e.site))return{rejection:{code:`offMap`}};let t=v.buildings.get(s(e.site));if(!t||t.remaining<=0)return{rejection:{code:`notASite`}};let n=r.buildings[t.type].buildSeconds,i=te(e.site)?0:n*(1-r.helpBuild.soloShare);return t.remaining<=i+k?{rejection:{code:`needsBuilder`}}:{apply:()=>{t.remaining=Math.max(i,t.remaining-r.helpBuild.seconds),t.remaining<=k&&(t.remaining=0),t.remaining===0&&r.buildings[t.type].scoutRadius&&g++}}}case`assign`:{let t=_t(e.node);if(`rejection`in t)return t;if(vt(e.node).length>=Et(e.node))return{rejection:{code:`nodeAtCapacity`}};let n=P(e.node);return n?{apply:()=>n.task={type:`walkingToNode`,node:{...e.node}}}:{rejection:{code:`noIdleWorker`}}}case`unassign`:{let t=_t(e.node);if(`rejection`in t)return t;let n=Je(e.node);return n?{apply:()=>n.task={type:`walkingHome`}}:{rejection:{code:`noAssignedWorker`}}}case`expand`:{let t=lt([e.tile]);return`rejection`in t?t:nt(st(e),()=>ut(e.tile))}case`expandMany`:{let t=lt(e.tiles);return`rejection`in t?t:nt(st(e),()=>t.tiles.forEach(ut))}case`improve`:{let t=_t(e.node);if(`rejection`in t)return t;let n=s(e.node);return v.improving.has(n)?{rejection:{code:`alreadyImproving`}}:nt(st(e),()=>{v.improving.set(n,pe(yt(e.node))),me()})}case`unlock`:{let t=e.upgrade;if(!Object.hasOwn(r.upgrades,t))return{rejection:{code:`unknownUpgrade`}};let n=r.upgrades[t];if(!b(n.requiredAge))return{rejection:{code:`ageRequired`,age:n.requiredAge}};if(n.requiresWonder&&N(`wonder`)===0)return{rejection:{code:`wonderRequired`}};if(!$e(t))return{rejection:{code:`upgradeUnavailable`}};if(v.researching)return{rejection:{code:`alreadyResearching`}};if(!r.upgrades[t].repeatable&&S(t)>0)return{rejection:{code:`alreadyOwned`}};let i=r.upgrades[t].maxUnlocks;return i!==void 0&&S(t)>=i?{rejection:{code:`upgradeMaxed`}}:nt(st(e),()=>{v.researching={upgrade:t,left:fe(t)},me()})}case`claimGoal`:{let e=Rt();return e?e.complete?{apply:()=>{for(let[t,n]of Object.entries(e.reward))v.amounts[t]+=n;v.claimedGoals.add(e.id),v.latchedGoals.delete(e.id),Ye()}}:{rejection:{code:`goalIncomplete`}}:{rejection:{code:`noGoal`}}}case`build`:{let{tile:t,building:n}=e;if(!m(t))return{rejection:{code:`offMap`}};let i=pt(t);if(i.kind===`terrain`)return{rejection:{code:`impassable`}};if(ht(i))return{rejection:{code:`fog`}};if(i.content.type!==`plain`)return{rejection:{code:`notBuildable`}};if(v.buildings.has(s(t)))return{rejection:{code:`occupied`}};let a=r.buildings[n].requiredAge;if(!b(a))return{rejection:{code:`ageRequired`,age:a}};let o=r.buildings[n].maxCount;return o!==void 0&&M(n)>=o?{rejection:{code:`buildingMaxed`}}:ee(n)?nt(st(e),()=>{v.buildings.set(s(t),{type:n,remaining:r.buildings[n].buildSeconds}),g++}):{rejection:{code:`buildingUnavailable`}}}case`demolish`:{let{tile:t}=e;if(!m(t))return{rejection:{code:`offMap`}};let n=s(t),i=v.buildings.get(n);if(!i)return{rejection:{code:`notABuilding`}};if(i.type===`wonder`)return{rejection:{code:`cannotDemolish`}};let a=i.remaining===0?r.buildings[i.type].populationCapGain:0;if(j()-a<v.workers.length+v.training.queued)return{rejection:{code:`housingNeeded`}};let o=rt(n);return{apply:()=>{for(let[e,t]of Object.entries(o))v.amounts[e]+=t;for(let e of v.workers){let n=e.task.type===`building`?e.task.site:e.task.type===`soldier`?e.task.post:D(e);n&&C(n,t)&&(e.task={type:`walkingHome`})}v.levels.delete(n),v.improving.delete(n),Ae(t)&&delete v.combat.damaged,v.buildings.delete(n),g++}}}case`trade`:{let t=e.lots??1;if(!Object.hasOwn(r.market,e.trade)||!Number.isInteger(t)||t<1)return{rejection:{code:`notTradable`}};let n=r.market[e.trade];return N(`market`)===0?{rejection:{code:`noMarket`}}:Mt(n)?nt(st(e),()=>{v.amounts[n.get.resource]+=n.get.amount*t,v.trades++}):{rejection:{code:`notDiscovered`}}}case`advanceAge`:{let t=r.ages[v.age+1];if(!t)return{rejection:{code:`lastAge`}};if(v.advancing!==null)return{rejection:{code:`alreadyAdvancing`}};let n=oe(t).filter(e=>!e.met).map(e=>e.condition);return n.length?{rejection:{code:`requirementsUnmet`,unmet:n}}:nt(st(e),()=>{v.advancing=t.advanceSeconds,v.advancing<=0&&ae()})}case`repair`:return Ae(e.tile)?{apply:Oe}:{rejection:{code:`notDamaged`}};case`upgradeWall`:{let t=v.buildings.get(s(e.tile));return b(`town`)?!F?.stoneWall||t?.type!==`palisade`||t.remaining||t.stoneWall?{rejection:{code:`needsWoodenWall`}}:nt(st(e),()=>{t.stoneWall=!0,g++}):{rejection:{code:`ageRequired`,age:`town`}}}case`trainSoldier`:{let t=F,n=ve();if(!t||!n.length)return{rejection:{code:`needsPalisade`}};let r=n.filter(e=>e.room>0);if(!r.length)return{rejection:{code:`garrisonFull`}};let i;if(e.from){let t=_t(e.from);if(`rejection`in t)return t;if(i=Je(e.from),!i)return{rejection:{code:`noAssignedWorker`}}}else if(i=P(p),!i)return{rejection:{code:`noIdleWorker`}};let a=i,o=r.sort((e,t)=>w(a,e.at)-w(a,t.at)||t.room-e.room)[0].at;return nt(st(e),()=>{let e=n.find(({at:e})=>v.buildings.get(s(e))?.type===`barracks`)?.at??o,r=C(e,o)?p:o,i=.55/w(e,r);a.x=e.x+(r.x-e.x)*i,a.y=e.y+(r.y-e.y)*i,a.task={type:`soldier`,post:{...o},drill:ye()?.drillSeconds??t.soldier.drillSeconds}})}case`clearDen`:{if(!m(e.den))return{rejection:{code:`offMap`}};let t=v.combat.dens.findIndex(t=>C(t,e.den));if(!I||t<0)return{rejection:{code:`noDen`}};let n=Ie(),r=L();if(r<n)return{rejection:{code:`denTooStrong`,strength:n,defence:r}};let i=Le();return{apply:()=>{for(let[e,t]of Object.entries(i))v.amounts[e]+=t;v.combat.dens.splice(t,1),v.combat.densCleared++,He(),g++,ot=i}}}case`dismissSoldier`:{let e=v.workers.filter(e=>e.task.type===`soldier`).sort((e,t)=>t.id-e.id)[0];return e?{apply:()=>e.task={type:`walkingHome`}}:{rejection:{code:`noSoldier`}}}case`hire`:{let t=e.count??1;if(!Number.isInteger(t)||t<1)return{rejection:{code:`badCount`}};for(let e=0;e<t;e++){let t=ue(v.training.queued+e);if(t)return{rejection:t}}return nt(st(e),()=>{v.hires+=t,v.training.queued===0&&(v.training.left=ce()),v.training.queued+=t,me()})}case`cancelHire`:{let e=it();return e?{apply:()=>{v.amounts.food+=e.food??0,v.hires--,v.training.queued--,v.training.queued===0&&(v.training.left=0)}}:{rejection:{code:`nothingTraining`}}}}}let Pt,Ft=()=>{let e=0;for(let t of v.buildings.values())t.remaining===0&&e++;let t=`${v.territory.size}:${e}`;return Pt?.key!==t&&(Pt={key:t,nodes:[...v.territory].map(c).filter(e=>gt(e)!==void 0)}),Pt.nodes};function It(e){switch(e.type){case`gathers`:return[v.gathers,e.count];case`workers`:return[v.workers.length,e.count];case`harvesting`:return[v.workers.filter(e=>e.task.type===`harvesting`).length,e.count];case`territory`:return[v.territory.size,e.count];case`expanded`:return[Math.max(0,v.territory.size-_.length),e.count];case`discovered`:return[+!!v.discovered.has(e.resource),1];case`nodeLevel`:return[Math.max(1,...Ft().filter(t=>!e.resource||At(t)===e.resource).map(yt)),e.level];case`unlocked`:return[Math.min(1,S(e.upgrade)),1];case`populationCap`:return[j(),e.count];case`amount`:return[v.amounts[e.resource],e.amount];case`income`:return[B(e.resource),e.perSecond];case`buildings`:return[N(e.building),e.count];case`buildingsStarted`:return[[...v.buildings.values()].filter(t=>t.type===e.building).length,e.count];case`buildProgress`:{let t=r.buildings[e.building].buildSeconds,n=0;for(let r of v.buildings.values())r.type===e.building&&(n=Math.max(n,r.remaining===0||t<=0?100:Math.floor(100*(1-r.remaining/t))));return[n,e.percent]}case`trades`:return[v.trades,e.count];case`boostedNodes`:return[Ft().filter(e=>Ct(e)>1).length,e.count];case`age`:return[+!!b(e.age),1];case`ruinsFound`:return[v.ruinsFound,e.count];case`richNodes`:return[Ft().filter(wt).length,e.count];case`soldiers`:return[v.workers.filter(ge).length,e.count];case`stoneWalls`:return[[...v.buildings.values()].filter(e=>e.stoneWall).length,e.count];case`raidsRepelled`:{let t=v.combat,n=e.enemy===`siege`?t.siegesRepelled:e.enemy===`raiders`?t.raidersRepelled+t.siegesRepelled:t.raidsRepelled;return[Be().raids?Math.max(n,e.count):n,e.count]}case`densCleared`:return[Be().dens?Math.max(v.combat.densCleared,e.count):v.combat.densCleared,e.count]}}let Lt=()=>r.goals.find(e=>!v.claimedGoals.has(e.id));function Rt(){let e=Lt();if(!e)return;let[t,n]=It(e.condition),i=v.latchedGoals.has(e.id)||t>=n;return{id:e.id,index:r.goals.filter(e=>v.claimedGoals.has(e.id)).length,total:r.goals.length,progress:i?n:t,target:n,complete:i,reward:{...e.reward}}}function zt(){let e=Rt();e?.complete&&v.latchedGoals.add(e.id)}if(o)for(let e=Lt();e&&(e.condition.type===`gathers`||Rt().complete);e=Lt())v.claimedGoals.add(e.id);Ye(),ne(),zt();function Bt(e){let t=v.buildings.get(s(e));if(!t)return;let n=te(e),i=r.buildings[t.type],a=i.buildSeconds,o=t.remaining===0&&i.garrison?_e(e):void 0,c=o?.filter(ge).length??0,l=(i.defence??0)+xe(t.stoneWall)+(c?c*be():0),u=o&&t.type===`barracks`?(v.workers.filter(ge).length-c)*(ye()?.strengthBonus??0):0,d=t.remaining>0&&!n?re().indexOf(s(e))+1:0;return{type:t.type,...Ae(e)?{damaged:!0}:{},x:e.x,y:e.y,finished:t.remaining===0,remainingSeconds:t.remaining,progress:a>0?Math.min(1,Math.max(0,1-t.remaining/a)):1,...n?{builder:n.id}:{},builderArrived:n!==void 0&&C(n,e),...d?{queuePosition:d}:{},...t.type===`palisade`&&b(`town`)&&F?.stoneWall?{stoneWall:!!t.stoneWall,wallBonus:F.stoneWall.bonus}:{},...o?{defenders:{posted:o.length,defence:l,lostOnDemolition:l+u}}:{}}}let Vt=e=>`rejection`in e?{ok:!1,rejection:e.rejection}:{ok:!0};return{width:l,height:d,townCenter:{...p},get mapRevision(){return g},tiles(){let e=[],t=ft();for(let n=0;n<d;n++)for(let r=0;r<l;r++)e.push({x:r,y:n,view:pt({x:r,y:n},t)});return e},tile(e,t){return m({x:e,y:t})?pt({x:e,y:t}):void 0},isDiscovered(e){return v.discovered.has(e)},resources(){return e.filter(e=>v.discovered.has(e)).map(e=>({id:e,amount:v.amounts[e],income:B(e)}))},goal(){return Rt()},combat(){let e=v.combat,t=e.raid,n=v.workers.filter(e=>e.task.type===`soldier`),i=n.filter(ge).length,a=1/0;for(let e of n)e.task.type===`soldier`&&!ge(e)&&(a=Math.min(a,w(e,e.task.post)/r.walkSpeed+e.task.drill));return{started:e.raidsFaced>0||e.raid!==null||e.nextRaid!==null,...De()===void 0?{}:{repairIn:De()},...F&&Be().raids?{noRaids:!0}:{},...F&&Be().dens?{noDens:!0}:{},...e.nextRaid!==null&&!Be().raids?{nextEnemy:ke(),nextRaidIn:e.nextRaid,nextStrength:Ne()}:{},...t&&F?{raid:{...t.milestone?{milestone:t.milestone}:{},enemy:t.enemy,from:{...t.from},target:{...t.target},strength:t.strength,first:e.raidsFaced===0,...t.den?{den:{...t.den}}:{},spotted:t.total>(t.enemy===`wolves`?F.warningSeconds:F[t.enemy]?.warningSeconds??F.warningSeconds),strays:t.enemy===`wolves`&&!!I&&t.den===null&&e.raidsFaced>0,...Xe(t.left,t.total),arrivesIn:Math.max(0,t.left-Ke(t.total)),...t.left<=Ke(t.total)?{fight:Math.min(1,1-t.left/Ke(t.total))}:{}}}:{},defence:{defence:Ce(),soldiers:i,drilling:n.length-i,...Number.isFinite(a)?{nextReadyIn:a}:{},garrison:ve().reduce((e,t)=>e+t.room,0)+n.length,soldierStrength:be(),fromBuildings:Se()},...e.lastBattle?{lastBattle:structuredClone(e.lastBattle)}:{},log:structuredClone(e.log),dens:I?e.dens.map(e=>({x:e.x,y:e.y,strength:Ie(),reward:Le()})):[],...e.nextDen===null?{}:{nextDenIn:e.nextDen},densCleared:e.densCleared,soldierDefence:L(),raidsFaced:e.raidsFaced,raidsRepelled:e.raidsRepelled}},age(){let e=r.ages[v.age],t=r.ages[v.age+1];return{current:{id:e.id,index:v.age,harvestMultiplier:e.harvestMultiplier},...t?{next:{id:t.id,cost:{...t.cost},advanceSeconds:t.advanceSeconds,harvestMultiplier:t.harvestMultiplier,requirements:oe(t)}}:{},...v.advancing!==null&&t?{advancing:{remainingSeconds:v.advancing,progress:t.advanceSeconds>0?1-v.advancing/t.advanceSeconds:1}}:{}}},node(e){return Ot(e)},upgrades(){return y.map(e=>{let t=r.upgrades[e];return{id:e,available:$e(e),owned:S(e),repeatable:t.repeatable,resources:[...t.resources],harvestMultiplier:t.harvestMultiplier,populationCapGain:t.populationCapGain,...t.maxUnlocks===void 0?{}:{maxUnlocks:t.maxUnlocks},...x(t.requiredAge),ageReached:b(t.requiredAge),...t.requiresWonder?{requiresWonder:!0}:{},wonderReached:!t.requiresWonder||N(`wonder`)>0}})},buildings(){return[...v.buildings.keys()].map(e=>Bt(c(e)))},building(e){return Bt(e)},buildingTypes(){return t.map(e=>({id:e,available:ee(e),buildSeconds:r.buildings[e].buildSeconds,populationCapGain:r.buildings[e].populationCapGain,boostResources:[...r.buildings[e].boostResources],boostMultiplier:r.buildings[e].boostMultiplier,...x(r.buildings[e].requiredAge),ageReached:b(r.buildings[e].requiredAge),...r.buildings[e].maxCount===void 0?{}:{maxCount:r.buildings[e].maxCount},count:M(e),...r.buildings[e].defence?{defence:r.buildings[e].defence}:{},...r.buildings[e].garrison?{garrison:r.buildings[e].garrison}:{}}))},ruinsFound(){return v.ruinsFound},training(){let e=r.hire.maxQueue;return{queued:v.training.queued,...e===void 0?{}:{maxQueue:e},room:de(),...v.training.queued>0?Xe(v.training.left,ce()):{remainingSeconds:0,progress:0}}},research(){let e=v.researching;return e?{upgrade:e.upgrade,...Xe(e.left,fe(e.upgrade))}:null},wonderFinished(){return N(`wonder`)>0},trades(){return Object.entries(r.market).map(([e,t])=>({id:e,give:{...t.give},get:{...t.get},available:Mt(t)}))},wouldBoost(e,t){return xt(e).filter(e=>{let n=gt(e);return n!==void 0&&St(t,n)})},workers(){return v.workers.map(e=>structuredClone(e))},workforce(){return{workers:v.workers.length,idle:v.workers.filter(E).length,populationCap:j()}},price(e){return st(e)},cancelHireRefund(){return it()},demolishRefund(e){return m(e)?rt(s(e)):void 0},dispatch(e){let t=Nt(e);return`apply`in t?(at=void 0,ot=void 0,t.apply(),e.type===`helpBuild`&&We()&&Ge(0),ne(),zt(),{ok:!0,...at?{found:at}:{},...ot?{cleared:ot}:{}}):Vt(t)},check(e){return Vt(Nt(e))},advance(e){he(e),zt()},save(e){return u(v,e)},applyOfflineProgress(t){let n=Math.max(0,t),i=Math.min(n,r.offlineCapSeconds);for(let e of v.workers)e.task.type===`walkingToNode`?(Object.assign(e,e.task.node),e.task={type:`harvesting`,node:e.task.node}):e.task.type===`building`?Object.assign(e,e.task.site):e.task.type===`walkingHome`?(Object.assign(e,p),e.task={type:`idle`}):e.task.type===`soldier`&&Object.assign(e,e.task.post);ne();let a=De();a!==void 0&&a<=i+k&&Oe();let o={...v.amounts},s=v.age,c=N(`wonder`)>0,l=Math.min(i,r.offlineFullSeconds??i),u=i-l,d=r.offlineRate??1;if(he(l,{offline:!0}),u>0)for(let t of e)v.amounts[t]+=B(t)*d*u;zt();let f={};for(let t of e)v.amounts[t]>o[t]&&(f[t]=v.amounts[t]-o[t]);return{secondsAway:n,secondsCredited:i,...u>0?{secondsReduced:u,rate:d}:{},gained:f,...v.age>s?{advancedTo:r.ages[v.age].id}:{},...!c&&N(`wonder`)>0?{wonderFinished:!0}:{}}}}}var M={grewFrom:{offset:{x:10,y:10},beforeSaveVersion:6},rows:`o.,..........,...,.,.,.,..,,.......h~,...(o.Q.,........................,.,,q~~~~...(..o..,.F.,,o....,....o,.......o.,.~~~~~*,(....o.......,...,o......,....,..oq.~~~~..(,*..F......,.....^,.h...o.**,Ro.Q.Q~~.q*.(*BFFf.....,......^^,h^^^o..h.oh,.Qhq,o...(.*..f..f..,.....s^^h.^^^,..^^^..hh^^^.oR.(o,F..f,......swww.^^^h..o..^h...h^^^^^..F(......,.....sw...h,ho...swww.,.,ho.h^s,..(.....,F.,...s.,..o,....,s..o.......sww...(.,..,~~.*,.hsh......G,**s.........,s,....(,..~~~~~..,,s..,.,...*.*s.,F,..,..~~.,...(..~~~~~~**.sw...,,....**s......*.~~~~....(R*~~~~~~~wwwF.......o,..eeeees..~~~~~....(**~~~~~~.,...,......o..Bo.,..s..~~~~...,.(*,*~~~~~o...........Q.o......s...~~~,....(.**..~~,.....B*.,..o.oF.,.,o.s,..,s......(.*..~~...,,.,......F..,..o...s....sRh....(..,~~~..,..,,..o.,*.....,.swww...,es...,R(..~~~~~...........,B....Qsw,..,....ees...(.,.~~~hh.,........,.T...sw,B,...,...Fs,..(..o~~~^....,.....o...F.os......,...R.s...(,..,*hoh........F.o,.**.s...,........s...(.,.hhh,.....,...,Q...***s....G.,...sww.,,(....^..,......B.......*,s..o....,..s.,...(..o^^hR..,.....o,,......sF..,,.,...s...,,(.,h^^^s..,............,.s,.......,.s.G,..(G.o.sww,....G....,..*B..s..........s.,.,,(.o.~~..,....,....F,,,.,.s....o,..,.s..,..(..~~~~,.,...........,,,.s.,......o.s,,.,.(.,~~~~~.,...,.**,.,.*..,eeees....,.s..,oq(.,~~~~.,.,.,,,*....o**...,.os,....,es..~~(,,R,~.,..,,.,.,.....,.,.....s.....,.s.~~~(,,..hh..........,.hh.,..,..,s...G..ge~~~~(.....b.....,.,...,,....,,..bs.,..F,.G~~~~(..*B,h..,..,.............,*~~......F..~~~(.***hh*..,..........,.,.,~~~~~.,.G.,..~~~(*.*.b...bb....,,.........~~~~~~....,.,.~~(.***,.,f...,.,.....R,..,~~~~~~~.g........(....G,..b,..........,...~~~~~~...,...,.,.(...,.,..**.....,,......*.~~~~~....,,...R.`.split(`(`)},N={startingResources:{food:0,wood:0,stone:0,gold:0},gatherAmount:1,startingPopulationCap:5,hire:{baseCost:10,growth:1.15,maxFoodCost:3e3,trainSeconds:6,maxQueue:10,lateTraining:{fromWorkers:44,seconds:30,growth:1.08,maxSeconds:600}},baseCapacity:2,harvestRate:{food:.5,wood:.4,stone:.25,gold:.15},walkSpeed:1.2,helpBuild:{seconds:.2,soloShare:.5},expand:{baseCost:12,growth:1.25},improve:{baseCost:{food:{wood:30},wood:{food:30},stone:{food:40,wood:40},gold:{wood:60,stone:30}},growth:1.8,capacityGain:1,seconds:8,secondsGrowth:1.35,harvestBonusPerLevel:.25},upgrades:{baskets:{resources:[`food`],cost:{wood:60},repeatable:!1,costGrowth:1,harvestMultiplier:1.5,populationCapGain:0,researchSeconds:15},axes:{resources:[`wood`],cost:{food:60,wood:30},repeatable:!1,costGrowth:1,harvestMultiplier:1.5,populationCapGain:0,researchSeconds:15},pickaxes:{resources:[`stone`,`gold`],cost:{food:80,wood:100},repeatable:!1,costGrowth:1,harvestMultiplier:1.5,populationCapGain:0,researchSeconds:15},heavyPlow:{resources:[`food`],cost:{food:400,wood:300},repeatable:!1,costGrowth:1,harvestMultiplier:1.4,populationCapGain:0,requiredAge:`village`,researchSeconds:40},bowSaw:{resources:[`wood`],cost:{food:400,wood:300},repeatable:!1,costGrowth:1,harvestMultiplier:1.4,populationCapGain:0,requiredAge:`village`,researchSeconds:40},stoneMining:{resources:[`stone`],cost:{food:300,wood:300,stone:200},repeatable:!1,costGrowth:1,harvestMultiplier:1.4,populationCapGain:0,requiredAge:`village`,researchSeconds:40},goldMining:{resources:[`gold`],cost:{food:300,wood:400,gold:100},repeatable:!1,costGrowth:1,harvestMultiplier:1.4,populationCapGain:0,requiredAge:`village`,researchSeconds:40},cropRotation:{resources:[`food`],cost:{food:1500,wood:1e3,gold:300},repeatable:!1,costGrowth:1,harvestMultiplier:1.5,populationCapGain:0,requiredAge:`town`,researchSeconds:75},twoManSaw:{resources:[`wood`],cost:{food:1200,wood:1200,gold:300},repeatable:!1,costGrowth:1,harvestMultiplier:1.5,populationCapGain:0,requiredAge:`town`,researchSeconds:75},shaftMining:{resources:[`stone`,`gold`],cost:{food:1200,wood:1200,stone:800,gold:400},repeatable:!1,costGrowth:1,harvestMultiplier:1.5,populationCapGain:0,requiredAge:`town`,researchSeconds:75},guilds:{resources:[`food`,`wood`,`stone`,`gold`],cost:{food:8e4,gold:2e4},repeatable:!0,costGrowth:1.4,harvestMultiplier:1.1,populationCapGain:0,requiredAge:`city`,requiresWonder:!0,researchSeconds:60},aqueducts:{resources:[`food`,`wood`,`stone`,`gold`],cost:{food:1e4,stone:3e4},repeatable:!0,costGrowth:1.5,harvestMultiplier:1,populationCapGain:3,requiredAge:`city`,requiresWonder:!0,researchSeconds:60},stoneRoads:{resources:[`food`,`wood`],cost:{stone:45e3},repeatable:!0,costGrowth:1.6,harvestMultiplier:1.08,populationCapGain:0,requiredAge:`city`,requiresWonder:!0,researchSeconds:60},timberShoring:{resources:[`stone`,`gold`],cost:{wood:6e4},repeatable:!0,costGrowth:1.6,harvestMultiplier:1.08,populationCapGain:0,requiredAge:`city`,requiresWonder:!0,researchSeconds:60}},offlineCapSeconds:7200,offlineFullSeconds:300,offlineRate:.25,offlineSummaryMinSeconds:30,buildings:{tent:{cost:{wood:35},costGrowth:1.35,buildSeconds:8,populationCapGain:2,boostResources:[],boostMultiplier:1},house:{cost:{wood:50,stone:30},costGrowth:1.45,buildSeconds:20,populationCapGain:3,boostResources:[],boostMultiplier:1},farm:{cost:{wood:60},costGrowth:1.25,buildSeconds:20,populationCapGain:0,boostResources:[],boostMultiplier:1,actsAsNode:`food`},watchtower:{cost:{wood:150},costGrowth:1.3,buildSeconds:25,populationCapGain:0,boostResources:[],boostMultiplier:1,scoutRadius:4},tower:{cost:{wood:1200,stone:3e3,gold:500},costGrowth:1.8,buildSeconds:55,populationCapGain:0,boostResources:[],boostMultiplier:1,requiredAge:`city`,defence:5,garrison:2},barracks:{cost:{wood:500,stone:300,gold:100},costGrowth:1,buildSeconds:35,populationCapGain:0,boostResources:[],boostMultiplier:1,requiredAge:`town`,maxCount:1,defence:1,garrison:6},palisade:{cost:{wood:100},costGrowth:1.4,buildSeconds:20,populationCapGain:0,boostResources:[],boostMultiplier:1,defence:1,garrison:3},lumberCamp:{cost:{wood:45},costGrowth:1.4,buildSeconds:15,populationCapGain:0,boostResources:[`wood`],boostMultiplier:1.25},mill:{cost:{wood:45},costGrowth:1.4,buildSeconds:15,populationCapGain:0,boostResources:[`food`],boostMultiplier:1.25},miningCamp:{cost:{wood:60,stone:30},costGrowth:1.4,buildSeconds:20,populationCapGain:0,boostResources:[`stone`,`gold`],boostMultiplier:1.3},market:{cost:{wood:80,stone:50},costGrowth:2,buildSeconds:30,populationCapGain:0,boostResources:[],boostMultiplier:1},storehouse:{cost:{wood:300,stone:200},costGrowth:1.5,buildSeconds:40,populationCapGain:0,boostResources:[`food`,`wood`,`stone`,`gold`],boostMultiplier:1.2,requiredAge:`village`},manor:{cost:{wood:600,stone:500,gold:100},costGrowth:1.6,buildSeconds:60,populationCapGain:8,boostResources:[],boostMultiplier:1,requiredAge:`town`},wonder:{cost:{food:2e4,wood:7e4,stone:2e5,gold:9e4},costGrowth:1,buildSeconds:1800,populationCapGain:0,boostResources:[],boostMultiplier:1,requiredAge:`city`,maxCount:1}},ages:[{id:`settlement`,cost:{},requirements:[],advanceSeconds:0,harvestMultiplier:1},{id:`village`,cost:{food:500,wood:600,stone:300},requirements:[{type:`buildings`,building:`house`,count:2},{type:`workers`,count:10}],advanceSeconds:60,harvestMultiplier:1.25},{id:`town`,cost:{food:2e3,wood:5e3,stone:8e3,gold:2e3},requirements:[{type:`buildings`,building:`house`,count:5},{type:`buildings`,building:`storehouse`,count:1},{type:`workers`,count:20}],advanceSeconds:120,harvestMultiplier:1.6},{id:`city`,cost:{food:4e3,wood:1e4,stone:35e3,gold:16e3},requirements:[{type:`buildings`,building:`manor`,count:2},{type:`buildings`,building:`storehouse`,count:3},{type:`workers`,count:30}],advanceSeconds:180,harvestMultiplier:2}],richMultiplier:2,combat:{startsAfterGoal:`firstSoldier`,firstRaidDelay:40,firstRaidStrength:2,firstRaidShare:.5,battleSeconds:6,raidInterval:300,warningSeconds:45,barracks:{strengthBonus:1,drillSeconds:5},stoneWall:{cost:{stone:400},bonus:3},wonderSieges:{halfwayBonus:5,finalBonus:10},guardians:{distance:23,strength:15},siege:{baseStrength:10,strengthPerWorker:.26,warningSeconds:150,salvageSeconds:90,startsAfterGoal:`tower`,repairSeconds:120},raiders:{baseStrength:6,strengthPerWorker:.22,warningSeconds:60,startsAfterGoal:`stoneWall`},wolves:{baseStrength:2,strengthPerWorker:.2,boldPerWin:.1,boldMaxWins:4},soldier:{cost:{food:30,wood:20},drillSeconds:10,strength:2},raided:[`food`,`wood`,`stone`,`gold`],lossShare:.2,lossPerShortfall:2,lossCapSeconds:60,lossFloor:30,loot:{resource:`food`,seconds:20,min:25},watchtowerWarning:30,dens:{max:2,minDistance:3,maxDistance:5,respawnSeconds:480,straysFactor:.75,strengthFactor:1,rewardSeconds:60,rewardMin:60}},ruins:{baseReward:{food:60,wood:60,stone:40,gold:30},growthPerDistance:1.15},market:{foodForWood:{give:{resource:`food`,amount:100},get:{resource:`wood`,amount:30}},stoneForWood:{give:{resource:`stone`,amount:50},get:{resource:`wood`,amount:30}},goldForWood:{give:{resource:`gold`,amount:20},get:{resource:`wood`,amount:40}},woodForFood:{give:{resource:`wood`,amount:200},get:{resource:`food`,amount:40}},woodForGold:{give:{resource:`wood`,amount:400},get:{resource:`gold`,amount:40}}},goals:[{id:`firstGather`,condition:{type:`gathers`,count:5},reward:{food:5}},{id:`secondWorker`,condition:{type:`workers`,count:2},reward:{food:10}},{id:`twoHarvesting`,condition:{type:`harvesting`,count:2},reward:{wood:10}},{id:`firstExpand`,condition:{type:`expanded`,count:1},reward:{wood:15}},{id:`firstImprove`,condition:{type:`nodeLevel`,level:2,resource:`wood`},reward:{food:20,wood:20}},{id:`fiveWorkers`,condition:{type:`workers`,count:5},reward:{food:30}},{id:`firstCamp`,condition:{type:`boostedNodes`,count:1},reward:{wood:40}},{id:`firstFarm`,condition:{type:`buildings`,building:`farm`,count:1},reward:{food:60}},{id:`axes`,condition:{type:`unlocked`,upgrade:`axes`},reward:{wood:30}},{id:`firstTents`,condition:{type:`populationCap`,count:7},reward:{food:40}},{id:`territory25`,condition:{type:`territory`,count:25},reward:{wood:50}},{id:`findStone`,condition:{type:`discovered`,resource:`stone`},reward:{stone:25}},{id:`baskets`,condition:{type:`unlocked`,upgrade:`baskets`},reward:{wood:60}},{id:`firstHouse`,condition:{type:`buildings`,building:`house`,count:1},reward:{stone:40}},{id:`stone50`,condition:{type:`amount`,resource:`stone`,amount:50},reward:{food:100}},{id:`tenWorkers`,condition:{type:`workers`,count:10},reward:{food:150,wood:100}},{id:`woodIncome`,condition:{type:`income`,resource:`wood`,perSecond:3},reward:{stone:80}},{id:`threeBoosted`,condition:{type:`boostedNodes`,count:3},reward:{wood:120}},{id:`market`,condition:{type:`buildings`,building:`market`,count:1},reward:{food:150}},{id:`firstTrade`,condition:{type:`trades`,count:1},reward:{stone:60}},{id:`watchtower`,condition:{type:`buildings`,building:`watchtower`,count:1},reward:{wood:120}},{id:`palisade`,condition:{type:`buildings`,building:`palisade`,count:1},reward:{wood:100}},{id:`firstSoldier`,condition:{type:`soldiers`,count:1},reward:{food:80}},{id:`repelRaid`,condition:{type:`raidsRepelled`,count:1},reward:{food:150,wood:150}},{id:`territory60`,condition:{type:`territory`,count:60},reward:{wood:150}},{id:`villageAge`,condition:{type:`age`,age:`village`},reward:{food:300,wood:300}},{id:`findGold`,condition:{type:`discovered`,resource:`gold`},reward:{gold:25}},{id:`pickaxes`,condition:{type:`unlocked`,upgrade:`pickaxes`},reward:{wood:150}},{id:`clearDen`,condition:{type:`densCleared`,count:1},reward:{stone:100,gold:50}},{id:`threeHouses`,condition:{type:`buildings`,building:`house`,count:3},reward:{stone:150}},{id:`level4`,condition:{type:`nodeLevel`,level:4},reward:{stone:150}},{id:`miningCamp`,condition:{type:`buildings`,building:`miningCamp`,count:1},reward:{gold:50}},{id:`territory150`,condition:{type:`territory`,count:100},reward:{wood:300}},{id:`storehouse`,condition:{type:`buildings`,building:`storehouse`,count:1},reward:{stone:300}},{id:`goldIncome`,condition:{type:`income`,resource:`gold`,perSecond:1.5},reward:{wood:500}},{id:`fifteenWorkers`,condition:{type:`workers`,count:15},reward:{food:400,wood:200}},{id:`gold500`,condition:{type:`amount`,resource:`gold`,amount:500},reward:{stone:400}},{id:`twentyWorkers`,condition:{type:`workers`,count:20},reward:{food:800,wood:400}},{id:`townAge`,condition:{type:`age`,age:`town`},reward:{gold:500}},{id:`barracks`,condition:{type:`buildings`,building:`barracks`,count:1},reward:{stone:400}},{id:`stoneWall`,condition:{type:`stoneWalls`,count:1},reward:{wood:300}},{id:`repelRaiders`,condition:{type:`raidsRepelled`,enemy:`raiders`,count:1},reward:{gold:300}},{id:`manor`,condition:{type:`buildings`,building:`manor`,count:1},reward:{food:2e3}},{id:`twoManors`,condition:{type:`buildings`,building:`manor`,count:2},reward:{stone:2e3}},{id:`threeStorehouses`,condition:{type:`buildings`,building:`storehouse`,count:3},reward:{gold:1e3}},{id:`fortyWorkers`,condition:{type:`workers`,count:40},reward:{gold:1e3}},{id:`shaftMining`,condition:{type:`unlocked`,upgrade:`shaftMining`},reward:{stone:1500}},{id:`cityAge`,condition:{type:`age`,age:`city`},reward:{stone:5e3,gold:2e3}},{id:`tower`,condition:{type:`buildings`,building:`tower`,count:1},reward:{stone:1500}},{id:`holdSiege`,condition:{type:`raidsRepelled`,enemy:`siege`,count:1},reward:{food:1e3}},{id:`tenBoosted`,condition:{type:`boostedNodes`,count:8},reward:{gold:3e3}},{id:`gold50k`,condition:{type:`amount`,resource:`gold`,amount:5e4},reward:{food:5e3,wood:5e3}},{id:`wonderStarted`,condition:{type:`buildingsStarted`,building:`wonder`,count:1},reward:{stone:5e3,gold:3e3}},{id:`wonderHalf`,condition:{type:`buildProgress`,building:`wonder`,percent:50},reward:{food:8e3,wood:8e3}},{id:`wonder`,condition:{type:`buildings`,building:`wonder`,count:1},reward:{food:1e4,wood:1e4,stone:1e4,gold:1e4}},{id:`greatWork`,condition:{type:`unlocked`,upgrade:`guilds`},reward:{gold:5e3}},{id:`firstRuins`,condition:{type:`ruinsFound`,count:1},reward:{gold:2e3}},{id:`richNode`,condition:{type:`richNodes`,count:1},reward:{stone:5e3}},{id:`territory400`,condition:{type:`territory`,count:400},reward:{wood:2e4}},{id:`threeRuins`,condition:{type:`ruinsFound`,count:3},reward:{gold:8e3}},{id:`fiveRich`,condition:{type:`richNodes`,count:5},reward:{food:3e4}},{id:`territory800`,condition:{type:`territory`,count:800},reward:{gold:2e4}},{id:`allRuins`,condition:{type:`ruinsFound`,count:10},reward:{food:5e4,wood:5e4,stone:5e4,gold:5e4}}],autosaveIntervalSeconds:15},te=1e3,P=1001,ne=1002,re=1003,ie=1004,ae=1005,oe=1006,se=1007,ce=1008,le=1009,ue=1010,de=1011,fe=1012,pe=1013,me=1014,he=1015,F=1016,ge=1017,_e=1018,ve=1020,ye=35902,be=35899,xe=1021,Se=1022,Ce=1023,we=1026,Te=1027,Ee=1028,De=1029,Oe=1030,ke=1031,Ae=1033,je=33776,Me=33777,Ne=33778,I=33779,Pe=35840,Fe=35841,Ie=35842,L=35843,Le=36196,R=37492,Re=37496,ze=37488,Be=37489,Ve=37490,He=37491,Ue=37808,We=37809,Ge=37810,Ke=37811,qe=37812,Je=37813,Ye=37814,Xe=37815,Ze=37816,Qe=37817,$e=37818,et=37819,tt=37820,nt=37821,rt=36492,it=36494,at=36495,ot=36283,st=36284,ct=36285,lt=36286,ut=2300,dt=2301,ft=2302,pt=2303,mt=2400,ht=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Dt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ot(){let e=Dt(`canvas`);return e.style.display=`block`,e}var kt={};function At(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function jt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=jt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=jt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Mt(...e){let t=e.join(` `);t in kt||(kt[t]=!0,z(...e))}function Nt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Pt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ft=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},It=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Lt=1234567,Rt=Math.PI/180,zt=180/Math.PI;function Bt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(It[e&255]+It[e>>8&255]+It[e>>16&255]+It[e>>24&255]+`-`+It[t&255]+It[t>>8&255]+`-`+It[t>>16&15|64]+It[t>>24&255]+`-`+It[n&63|128]+It[n>>8&255]+`-`+It[n>>16&255]+It[n>>24&255]+It[r&255]+It[r>>8&255]+It[r>>16&255]+It[r>>24&255]).toLowerCase()}function Vt(e,t,n){return Math.max(t,Math.min(n,e))}function Ht(e,t){return(e%t+t)%t}function Ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Wt(e,t,n){return e===t?0:(n-e)/(t-e)}function Gt(e,t,n){return(1-n)*e+n*t}function Kt(e,t,n,r){return Gt(e,t,1-Math.exp(-n*r))}function qt(e,t=1){return t-Math.abs(Ht(e,t*2)-t)}function Jt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Yt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Xt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Zt(e,t){return e+Math.random()*(t-e)}function Qt(e){return e*(.5-Math.random())}function $t(e){e!==void 0&&(Lt=e);let t=Lt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function en(e){return e*Rt}function tn(e){return e*zt}function nn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function rn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function an(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function on(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cn(e,t){if(t.constructor===Float32Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ln(e,t){if(t.constructor===Float32Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var un={DEG2RAD:Rt,RAD2DEG:zt,generateUUID:Bt,clamp:Vt,euclideanModulo:Ht,mapLinear:Ut,inverseLerp:Wt,lerp:Gt,damp:Kt,pingpong:qt,smoothstep:Jt,smootherstep:Yt,randInt:Xt,randFloat:Zt,randFloatSpread:Qt,seededRandom:$t,degToRad:en,radToDeg:tn,isPowerOfTwo:nn,ceilPowerOfTwo:rn,floorPowerOfTwo:an,setQuaternionFromProperEuler:on,normalize:ln,denormalize:cn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new H,pn=new dn,mn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Mt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return Mt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return Mt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new mn,gn=new mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vn(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}var yn=vn();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=Dt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Dt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=Bt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Dn=0,On=new H,kn=class e extends Ft{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=P,i=P,a=oe,o=ce,s=Ce,c=le,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dn++}),this.uuid=Bt(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(On).x}get height(){return this.source.getSize(On).y}get depth(){return this.source.getSize(On).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case te:e.x-=Math.floor(e.x);break;case P:e.x=e.x<0?0:1;break;case ne:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case te:e.y-=Math.floor(e.y);break;case P:e.y=e.y<0?0:1;break;case ne:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null,kn.DEFAULT_MAPPING=300,kn.DEFAULT_ANISOTROPY=1;var An=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jn=class extends Ft{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new An(0,0,e,t),this.scissorTest=!1,this.viewport=new An(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new kn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mn=class extends jn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nn=class extends kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=P,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pn=class extends kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=P,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Fn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/In.setFromMatrixColumn(e,0).length(),i=1/In.setFromMatrixColumn(e,1).length(),a=1/In.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rn,e,zn)}lookAt(e,t,n){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Bn.crossVectors(n,Hn),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Bn.crossVectors(n,Hn)),Bn.normalize(),Vn.crossVectors(Hn,Bn),r[0]=Bn.x,r[4]=Vn.x,r[8]=Hn.x,r[1]=Bn.y,r[5]=Vn.y,r[9]=Hn.y,r[2]=Bn.z,r[6]=Vn.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=In.set(r[0],r[1],r[2]).length(),o=In.set(r[4],r[5],r[6]).length(),s=In.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ln.copy(this);let c=1/a,l=1/o,u=1/s;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=l,Ln.elements[5]*=l,Ln.elements[6]*=l,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},In=new H,Ln=new Fn,Rn=new H(0,0,0),zn=new H(1,1,1),Bn=new H,Vn=new H,Hn=new H,Un=new Fn,Wn=new dn,Gn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Vt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Un.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Un,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wn.setFromEuler(this),this.setFromQuaternion(Wn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER=`XYZ`;var Kn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},qn=0,Jn=new H,Yn=new dn,Xn=new Fn,Zn=new H,Qn=new H,$n=new H,er=new dn,tr=new H(1,0,0),nr=new H(0,1,0),rr=new H(0,0,1),ir={type:`added`},ar={type:`removed`},or={type:`childadded`,child:null},sr={type:`childremoved`,child:null},cr=class e extends Ft{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qn++}),this.uuid=Bt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Gn,r=new dn,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fn},normalMatrix:{value:new mn}}),this.matrix=new Fn,this.matrixWorld=new Fn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(e,t){return Yn.setFromAxisAngle(e,t),this.quaternion.premultiply(Yn),this}rotateX(e){return this.rotateOnAxis(tr,e)}rotateY(e){return this.rotateOnAxis(nr,e)}rotateZ(e){return this.rotateOnAxis(rr,e)}translateOnAxis(e,t){return Jn.copy(e).applyQuaternion(this.quaternion),this.position.add(Jn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tr,e)}translateY(e){return this.translateOnAxis(nr,e)}translateZ(e){return this.translateOnAxis(rr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zn.copy(e):Zn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Qn,Zn,this.up):Xn.lookAt(Zn,Qn,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),Yn.setFromRotationMatrix(Xn),this.quaternion.premultiply(Yn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ir),or.child=e,this.dispatchEvent(or),or.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ar),sr.child=e,this.dispatchEvent(sr),sr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ir),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,e,$n),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};cr.DEFAULT_UP=new H(0,1,0),cr.DEFAULT_MATRIX_AUTO_UPDATE=!0,cr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends cr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},lr={type:`move`},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fr={h:0,s:0,l:0},pr={h:0,s:0,l:0};function mr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var hr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=Ht(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mr(i,r,e+1/3),this.g=mr(i,r,e),this.b=mr(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=dr[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return yn.workingToColorSpace(gr.copy(this),e),Math.round(Vt(gr.r*255,0,255))*65536+Math.round(Vt(gr.g*255,0,255))*256+Math.round(Vt(gr.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(gr.copy(this),t);let n=gr.r,r=gr.g,i=gr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(gr.copy(this),t),e.r=gr.r,e.g=gr.g,e.b=gr.b,e}getStyle(e=vt){yn.workingToColorSpace(gr.copy(this),e);let t=gr.r,n=gr.g,r=gr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(pr);let n=Gt(fr.h,pr.h,t),r=Gt(fr.s,pr.s,t),i=Gt(fr.l,pr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gr=new hr;hr.NAMES=dr;var _r=class extends cr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vr=new H,yr=new H,br=new H,xr=new H,Sr=new H,Cr=new H,wr=new H,Tr=new H,Er=new H,Dr=new H,Or=new An,kr=new An,Ar=new An,jr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vr.subVectors(e,t),r.cross(vr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vr.subVectors(r,t),yr.subVectors(n,t),br.subVectors(e,t);let a=vr.dot(vr),o=vr.dot(yr),s=vr.dot(br),c=yr.dot(yr),l=yr.dot(br),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xr)!==null&&xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xr.x),s.addScaledVector(a,xr.y),s.addScaledVector(o,xr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Or.setScalar(0),kr.setScalar(0),Ar.setScalar(0),Or.fromBufferAttribute(e,t),kr.fromBufferAttribute(e,n),Ar.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Or,i.x),a.addScaledVector(kr,i.y),a.addScaledVector(Ar,i.z),a}static isFrontFacing(e,t,n,r){return vr.subVectors(n,t),yr.subVectors(e,t),vr.cross(yr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vr.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),vr.cross(yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Sr.subVectors(r,n),Cr.subVectors(i,n),Tr.subVectors(e,n);let s=Sr.dot(Tr),c=Cr.dot(Tr);if(s<=0&&c<=0)return t.copy(n);Er.subVectors(e,r);let l=Sr.dot(Er),u=Cr.dot(Er);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Sr,a);Dr.subVectors(e,i);let f=Sr.dot(Dr),p=Cr.dot(Dr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Sr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Pr):Pr.fromBufferAttribute(r,t),Pr.applyMatrix4(e.matrixWorld),this.expandByPoint(Pr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pr),Pr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Ur.subVectors(this.max,Hr),Ir.subVectors(e.a,Hr),Lr.subVectors(e.b,Hr),Rr.subVectors(e.c,Hr),zr.subVectors(Lr,Ir),Br.subVectors(Rr,Lr),Vr.subVectors(Ir,Rr);let t=[0,-zr.z,zr.y,0,-Br.z,Br.y,0,-Vr.z,Vr.y,zr.z,0,-zr.x,Br.z,0,-Br.x,Vr.z,0,-Vr.x,-zr.y,zr.x,0,-Br.y,Br.x,0,-Vr.y,Vr.x,0];return!Kr(t,Ir,Lr,Rr,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Kr(t,Ir,Lr,Rr,Ur))?!1:(Wr.crossVectors(zr,Br),t=[Wr.x,Wr.y,Wr.z],Kr(t,Ir,Lr,Rr,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nr=[new H,new H,new H,new H,new H,new H,new H,new H],Pr=new H,Fr=new Mr,Ir=new H,Lr=new H,Rr=new H,zr=new H,Br=new H,Vr=new H,Hr=new H,Ur=new H,Wr=new H,Gr=new H;function Kr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Gr.fromArray(e,a);let o=i.x*Math.abs(Gr.x)+i.y*Math.abs(Gr.y)+i.z*Math.abs(Gr.z),s=t.dot(Gr),c=n.dot(Gr),l=r.dot(Gr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var qr=new H,Jr=new V,Yr=0,Xr=class extends Ft{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=he,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix4(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyNormalMatrix(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.transformDirection(e),this.setXYZ(t,qr.x,qr.y,qr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.round(e*t)}},Zr=class extends Xr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qr=class extends Xr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},$r=class extends Xr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ei=new Mr,ti=new H,ni=new H,ri=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ei.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ti.subVectors(e,this.center);let t=ti.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ti,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ni.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ti.copy(e.center).add(ni)),this.expandByPoint(ti.copy(e.center).sub(ni))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ii=0,ai=new Fn,oi=new cr,si=new H,ci=new Mr,li=new Mr,ui=new H,di=class e extends Ft{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=Bt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?Qr:Zr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new mn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return oi.lookAt(e),oi.updateMatrix(),this.applyMatrix4(oi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new $r(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ci.setFromBufferAttribute(n),this.morphTargetsRelative?(ui.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(ui),ui.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(ui)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];li.setFromBufferAttribute(n),this.morphTargetsRelative?(ui.addVectors(ci.min,li.min),ci.expandByPoint(ui),ui.addVectors(ci.max,li.max),ci.expandByPoint(ui)):(ci.expandByPoint(li.min),ci.expandByPoint(li.max))}ci.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ui.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ui));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ui.fromBufferAttribute(a,t),o&&(si.fromBufferAttribute(e,t),ui.add(si)),r=Math.max(r,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Xr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Xr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Xr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ct,this.updateRanges=[],this.version=0,this.uuid=Bt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Bt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var mi=new H,hi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyMatrix4(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.applyNormalMatrix(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mi.fromBufferAttribute(this,t),mi.transformDirection(e),this.setXYZ(t,mi.x,mi.y,mi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){At(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Xr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){At(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.round(e*t)}},gi=new H,_i=new H,vi=new mn,yi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gi.subVectors(n,t).cross(_i.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vi.getNormalMatrix(e),r=this.coplanarPoint(gi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bi=0,xi=class extends Ft{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bi++}),this.uuid=Bt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new hr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Si=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new hr(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ci,wi=new H,Ti=new H,Ei=new H,Di=new V,Oi=new V,ki=new Fn,Ai=new H,ji=new H,Mi=new H,Ni=new V,Pi=new V,Fi=new V,Ii=class extends cr{constructor(e=new Si){if(super(),this.isSprite=!0,this.type=`Sprite`,Ci===void 0){Ci=new di;let e=new fi(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute(`position`,new hi(e,3,0,!1)),Ci.setAttribute(`uv`,new hi(e,2,3,!1))}this.geometry=Ci,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ti.setFromMatrixScale(this.matrixWorld),ki.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ei.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-Ei.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Li(Ai.set(-.5,-.5,0),Ei,a,Ti,r,i),Li(ji.set(.5,-.5,0),Ei,a,Ti,r,i),Li(Mi.set(.5,.5,0),Ei,a,Ti,r,i),Ni.set(0,0),Pi.set(1,0),Fi.set(1,1);let o=e.ray.intersectTriangle(Ai,ji,Mi,!1,wi);if(o===null&&(Li(ji.set(-.5,.5,0),Ei,a,Ti,r,i),Pi.set(0,1),o=e.ray.intersectTriangle(Ai,Mi,ji,!1,wi),o===null))return;let s=e.ray.origin.distanceTo(wi);s<e.near||s>e.far||t.push({distance:s,point:wi.clone(),uv:jr.getInterpolation(wi,Ai,ji,Mi,Ni,Pi,Fi,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Li(e,t,n,r,i,a){Di.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Oi.copy(Di):(Oi.x=a*Di.x-i*Di.y,Oi.y=i*Di.x+a*Di.y),e.copy(t),e.x+=Oi.x,e.y+=Oi.y,e.applyMatrix4(ki)}var Ri=new H,zi=new H,Bi=new H,Vi=new H,Hi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zi.copy(e).add(t).multiplyScalar(.5),Bi.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(zi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Bi),o=Vi.dot(this.direction),s=-Vi.dot(Bi),c=Vi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zi).addScaledVector(Bi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,re=E-te*D,ie=O-N*A,ae=k-te*A,oe=j-N*M,se=ee-te*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=P*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new hr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wi=new Fn,Gi=new Hi,Ki=new ri,qi=new H,Ji=new H,Yi=new H,Xi=new H,Zi=new H,Qi=new H,$i=new H,ea=new H,ta=class extends cr{constructor(e=new di,t=new Ui){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Qi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Zi.fromBufferAttribute(s,e),a?Qi.addScaledVector(Zi,r):Qi.addScaledVector(Zi.sub(t),r))}t.add(Qi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ki.copy(n.boundingSphere),Ki.applyMatrix4(i),Gi.copy(e.ray).recast(e.near),Ki.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Ki,qi)===null||Gi.origin.distanceToSquared(qi)>(e.far-e.near)**2)||(Wi.copy(i).invert(),Gi.copy(e.ray).applyMatrix4(Wi),(n.boundingBox===null||Gi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ra(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ra(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ra(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ra(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function na(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ea.copy(s),ea.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ea);return l<n.near||l>n.far?null:{distance:l,point:ea.clone(),object:e}}function ra(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ji),e.getVertexPosition(c,Yi),e.getVertexPosition(l,Xi);let u=na(e,t,n,r,Ji,Yi,Xi,$i);if(u){let e=new H;jr.getBarycoord($i,Ji,Yi,Xi,e),i&&(u.uv=jr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=jr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=jr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};jr.getNormal(Ji,Yi,Xi,t.normal),u.face=t,u.barycoord=e}return u}var ia=class extends kn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=re,l=re,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},aa=class extends Xr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new Fn,sa=new Fn,ca=[],la=new Mr,ua=new Fn,da=new ta,fa=new ri,pa=class extends ta{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ua)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),la.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(la)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),fa.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oa),sa.multiplyMatrices(n,oa),da.matrixWorld=sa,da.raycast(e,ca);for(let e=0,n=ca.length;e<n;e++){let n=ca[e];n.instanceId=i,n.object=this,t.push(n)}ca.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(r*this.count),r,this.count,Ee,he));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ma=new ri,ha=new V(.5,.5),ga=new H,_a=class{constructor(e=new yi,t=new yi,n=new yi,r=new yi,i=new yi,a=new yi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ma.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ma.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ma)}intersectsSprite(e){return ma.center.set(0,0,0),ma.radius=.7071067811865476+ha.distanceTo(e.center),ma.applyMatrix4(e.matrixWorld),this.intersectsSphere(ma)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ga.x=r.normal.x>0?e.max.x:e.min.x,ga.y=r.normal.y>0?e.max.y:e.min.y,ga.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},va=new Fn,ya=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];va.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _a),n[e].setFromProjectionMatrix(va,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _a),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ba=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new hr(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xa=new H,Sa=new H,Ca=new Fn,wa=new Hi,Ta=new ri,Ea=new H,Da=new H,Oa=class extends cr{constructor(e=new di,t=new ba){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xa.fromBufferAttribute(t,e-1),Sa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xa.distanceTo(Sa);e.setAttribute(`lineDistance`,new $r(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Ta.radius+=i,e.ray.intersectsSphere(Ta)===!1)return;Ca.copy(r).invert(),wa.copy(e.ray).applyMatrix4(Ca);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ka(this,e,wa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ka(this,e,wa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ka(this,e,wa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ka(this,e,wa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ka(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xa.fromBufferAttribute(s,i),Sa.fromBufferAttribute(s,a),n.distanceSqToSegment(xa,Sa,Ea,Da)>r)return;Ea.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ea);if(!(c<t.near||c>t.far))return{distance:c,point:Da.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Aa=new H,ja=new H,Ma=class extends Oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Aa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Aa.distanceTo(ja);e.setAttribute(`lineDistance`,new $r(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Na=class extends kn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends kn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends kn{constructor(e,t,n=me,r,i,a,o=re,s=re,c,l=we,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Fa{constructor(e,t=me,n=301,r,i,a=re,o=re,s,c=we){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},W=class e extends di{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new $r(c,3)),this.setAttribute(`normal`,new $r(l,3)),this.setAttribute(`uv`,new $r(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ra=class e extends di{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new $r(a,3)),this.setAttribute(`normal`,new $r(o,3)),this.setAttribute(`uv`,new $r(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},za=class e extends di{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new $r(u,3)),this.setAttribute(`normal`,new $r(d,3)),this.setAttribute(`uv`,new $r(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class e extends za{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class e extends di{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new $r(i,3)),this.setAttribute(`normal`,new $r(i.slice(),3)),this.setAttribute(`uv`,new $r(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ha=class e extends Va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ua=new H,Wa=new H,Ga=new H,Ka=new jr,qa=class extends di{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Rt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Ka;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Ka.getNormal(Ga),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Ka[c[e]],o=Ka[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Ga.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Ga.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Ua.fromBufferAttribute(a,t),Wa.fromBufferAttribute(a,n),d.push(Ua.x,Ua.y,Ua.z),d.push(Wa.x,Wa.y,Wa.z)}this.setAttribute(`position`,new $r(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ja=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new Fn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Vt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Vt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends Ja{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends Ya{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Za(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Qa=new H,$a=new H,eo=new Za,to=new Za,no=new Za,ro=class extends Ja{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:($a.subVectors(r[0],r[1]).add(r[0]),c=$a);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Qa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Qa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),eo.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),to.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),no.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(eo.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),to.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),no.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(eo.calc(s),to.calc(s),no.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function io(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ao(e,t){let n=1-e;return n*n*t}function oo(e,t){return 2*(1-e)*e*t}function so(e,t){return e*e*t}function co(e,t,n,r){return ao(e,t)+oo(e,n)+so(e,r)}function lo(e,t){let n=1-e;return n*n*n*t}function uo(e,t){let n=1-e;return 3*n*n*e*t}function fo(e,t){return 3*(1-e)*e*e*t}function po(e,t){return e*e*e*t}function mo(e,t,n,r,i){return lo(e,t)+uo(e,n)+fo(e,r)+po(e,i)}var ho=class extends Ja{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mo(e,r.x,i.x,a.x,o.x),mo(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Ja{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mo(e,r.x,i.x,a.x,o.x),mo(e,r.y,i.y,a.y,o.y),mo(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Ja{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Ja{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Ja{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(co(e,r.x,i.x,a.x),co(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Ja{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(co(e,r.x,i.x,a.x),co(e,r.y,i.y,a.y),co(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Ja{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(io(o,s.x,c.x,l.x,u.x),io(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},So=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:ro,CubicBezierCurve:ho,CubicBezierCurve3:go,EllipseCurve:Ya,LineCurve:_o,LineCurve3:vo,QuadraticBezierCurve:yo,QuadraticBezierCurve3:bo,SplineCurve:xo}),Co=class extends Ja{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new So[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new So[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wo=class extends Co{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yo(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ho(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ya(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},To=class extends wo{constructor(e){super(e),this.uuid=Bt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wo().fromJSON(n))}return this}};function Eo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Do(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Po(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ko(a,o,n,s,c,l,0),o}function Do(e,t,n,r,i){let a;if(i===is(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ts(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ts(i/r|0,e[i],e[i+1],a);return a&&qo(a,a.next)&&(ns(a),a=a.next),a}function Oo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(qo(n,n.next)||Ko(n.prev,n,n.next)===0)){if(ns(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ko(e,t,n,r,i,a,o){if(!e)return;!o&&a&&zo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?jo(e,r,i,a):Ao(e))t.push(c.i,e.i,l.i),ns(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Mo(Oo(e),t),ko(e,t,n,r,i,a,2)):o===2&&No(e,t,n,r,i,a):ko(Oo(e),t,n,r,i,a,1);break}}}function Ao(e){let t=e.prev,n=e,r=e.next;if(Ko(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Wo(i,s,a,c,o,l,m.x,m.y)&&Ko(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ko(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Vo(p,m,t,n,r),v=Vo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wo(s,u,c,d,l,f,y.x,y.y)&&Ko(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wo(s,u,c,d,l,f,b.x,b.y)&&Ko(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wo(s,u,c,d,l,f,y.x,y.y)&&Ko(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wo(s,u,c,d,l,f,b.x,b.y)&&Ko(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Mo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!qo(r,i)&&Jo(r,n,n.next,i)&&Qo(r,i)&&Qo(i,r)&&(t.push(r.i,n.i,i.i),ns(n),ns(n.next),n=e=i),n=n.next}while(n!==e);return Oo(n)}function No(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Go(o,e)){let s=es(o,e);o=Oo(o,o.next),s=Oo(s,s.next),ko(o,t,n,r,i,a,0),ko(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Po(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Do(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ho(o))}i.sort(Fo);for(let e=0;e<i.length;e++)n=Io(i[e],n);return n}function Fo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Io(e,t){let n=Lo(e,t);if(!n)return t;let r=es(n,e);return Oo(r,r.next),Oo(n,n.next)}function Lo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(qo(e,n))return n;do{if(qo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Uo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Qo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ro(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ro(e,t){return Ko(e.prev,e,t.prev)<0&&Ko(t.next,e,e.next)<0}function zo(e,t,n,r){let i=e;do i.z===0&&(i.z=Vo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Bo(i)}function Bo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Vo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ho(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Uo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Wo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Uo(e,t,n,r,i,a,o,s)}function Go(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Zo(e,t)&&(Qo(e,t)&&Qo(t,e)&&$o(e,t)&&(Ko(e.prev,e,t.prev)||Ko(e,t.prev,t))||qo(e,t)&&Ko(e.prev,e,e.next)>0&&Ko(t.prev,t,t.next)>0)}function Ko(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qo(e,t){return e.x===t.x&&e.y===t.y}function Jo(e,t,n,r){let i=Xo(Ko(e,t,n)),a=Xo(Ko(e,t,r)),o=Xo(Ko(n,r,e)),s=Xo(Ko(n,r,t));return!!(i!==a&&o!==s||i===0&&Yo(e,n,t)||a===0&&Yo(e,r,t)||o===0&&Yo(n,e,r)||s===0&&Yo(n,t,r))}function Yo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Xo(e){return e>0?1:e<0?-1:0}function Zo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Jo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qo(e,t){return Ko(e.prev,e,e.next)<0?Ko(e,t,e.next)>=0&&Ko(e,e.prev,t)>=0:Ko(e,t,e.prev)<0||Ko(e,e.next,t)<0}function $o(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function es(e,t){let n=rs(e.i,e.x,e.y),r=rs(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ts(e,t,n,r){let i=rs(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ns(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rs(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function is(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var as=class{static triangulate(e,t,n=2){return Eo(e,t,n)}},os=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ss(e),cs(n,e);let a=e.length;t.forEach(ss);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cs(n,t[e]);let o=as.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ss(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cs(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ls=class e extends di{constructor(e=new To([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new $r(r,3)),this.setAttribute(`uv`,new $r(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?us:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!os.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];os.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=os.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=os.triangulateShape(e,t)}let P=te.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ds(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new So[i.type]().fromJSON(i)),new e(r,t.options)}},us={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function ds(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var fs=class e extends Va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ps=class e extends Va{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ms=class e extends di{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new $r(p,3)),this.setAttribute(`normal`,new $r(m,3)),this.setAttribute(`uv`,new $r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class e extends di{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new $r(s,3)),this.setAttribute(`normal`,new $r(c,3)),this.setAttribute(`uv`,new $r(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gs=class e extends di{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new $r(p,3)),this.setAttribute(`normal`,new $r(m,3)),this.setAttribute(`uv`,new $r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_s=class e extends di{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new $r(c,3)),this.setAttribute(`normal`,new $r(l,3)),this.setAttribute(`uv`,new $r(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bs(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ys(e){let t={};for(let n=0;n<e.length;n++){let r=vs(e[n]);for(let e in r)t[e]=r[e]}return t}function bs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ss(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var Cs={clone:vs,merge:ys},ws=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ts=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Es=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ws,this.fragmentShader=Ts,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=xs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new hr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new An().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new mn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Fn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ds=class extends Es{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Os=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new hr(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new hr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ks=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new hr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new hr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},As=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},js=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ns(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Fs=class extends Ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Is=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ls=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rs=class extends Ps{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Vs(n,t,g,y,r);i[p]=zs(x,o,_,b,m)}return i}};function zs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Bs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Vs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=zs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Bs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Hs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ns(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ns(this.settings)&&(Us(this.settings.inTangents,e),Us(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ns(this.settings)&&(Ws(this.settings.inTangents,e),Ws(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ns(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Us(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ws(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Hs.prototype.ValueTypeName=``,Hs.prototype.TimeBufferType=Float32Array,Hs.prototype.ValueBufferType=Float32Array,Hs.prototype.DefaultInterpolation=dt;var Gs=class extends Hs{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName=`bool`,Gs.prototype.ValueBufferType=Array,Gs.prototype.DefaultInterpolation=ut,Gs.prototype.InterpolantFactoryMethodLinear=void 0,Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}};Ks.prototype.ValueTypeName=`color`;var qs=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}};qs.prototype.ValueTypeName=`number`;var Js=class extends Ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ys=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Js(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName=`quaternion`,Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Hs{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName=`string`,Xs.prototype.ValueBufferType=Array,Xs.prototype.DefaultInterpolation=ut,Xs.prototype.InterpolantFactoryMethodLinear=void 0,Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Hs{constructor(e,t,n,r){super(e,t,n,r)}};Zs.prototype.ValueTypeName=`vector`;var Qs=class extends cr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new hr(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$s=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new hr(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ec=new Fn,tc=new H,nc=new H,rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=le,this.map=null,this.mapPass=null,this.matrix=new Fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new An(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ec,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=new H,ac=new dn,oc=new H,sc=class extends cr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Fn,this.projectionMatrix=new Fn,this.projectionMatrixInverse=new Fn,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,ac,oc),oc.x===1&&oc.y===1&&oc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,ac,oc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ic,ac,oc),oc.x===1&&oc.y===1&&oc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,ac,oc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cc=new H,lc=new V,uc=new V,dc=class extends sc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zt*2*Math.atan(Math.tan(Rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cc.x,cc.y).multiplyScalar(-e/cc.z),cc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cc.x,cc.y).multiplyScalar(-e/cc.z)}getViewSize(e,t){return this.getViewBounds(e,lc,uc),t.subVectors(uc,lc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fc=class extends sc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pc=class extends rc{constructor(){super(new fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mc=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cr.DEFAULT_UP),this.updateMatrix(),this.target=new cr,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hc=-90,gc=1,_c=class extends cr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dc(hc,gc,e,t);r.layers=this.layers,this.add(r);let i=new dc(hc,gc,e,t);i.layers=this.layers,this.add(i);let a=new dc(hc,gc,e,t);a.layers=this.layers,this.add(a);let o=new dc(hc,gc,e,t);o.layers=this.layers,this.add(o);let s=new dc(hc,gc,e,t);s.layers=this.layers,this.add(s);let c=new dc(hc,gc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vc=class extends dc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yc=`\\[\\]\\.:\\/`,bc=RegExp(`[\\[\\]\\.:\\/]`,`g`),xc=`[^\\[\\]\\.:\\/]`,Sc=`[^`+yc.replace(`\\.`,``)+`]`,Cc=`((?:WC+[\\/:])*)`.replace(`WC`,xc),wc=`(WCOD+)?`.replace(`WCOD`,Sc),Tc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xc),Ec=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xc),Dc=RegExp(`^`+Cc+wc+Tc+Ec+`$`),Oc=[`material`,`materials`,`bones`,`map`],kc=class{constructor(e,t,n){let r=n||Ac.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ac=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bc,``)}static parseTrackName(e){let t=Dc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Oc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ac.Composite=kc,Ac.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ac.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ac.prototype.GetterByBindingType=[Ac.prototype._getValue_direct,Ac.prototype._getValue_array,Ac.prototype._getValue_arrayElement,Ac.prototype._getValue_toArray],Ac.prototype.SetterByBindingTypeAndVersioning=[[Ac.prototype._setValue_direct,Ac.prototype._setValue_direct_setNeedsUpdate,Ac.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ac.prototype._setValue_array,Ac.prototype._setValue_array_setNeedsUpdate,Ac.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ac.prototype._setValue_arrayElement,Ac.prototype._setValue_arrayElement_setNeedsUpdate,Ac.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ac.prototype._setValue_fromArray,Ac.prototype._setValue_fromArray_setNeedsUpdate,Ac.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jc=new Fn,Mc=class{constructor(e,t,n=0,r=1/0){this.ray=new Hi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Kn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,n=[]){return Pc(e,this,n,t),n.sort(Nc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Pc(e[r],this,n,t);return n.sort(Nc),n}};function Nc(e,t){return e.distance-t.distance}function Pc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Pc(r[e],t,n,!0)}}var Fc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,z(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ic(e,t,n,r){let i=Lc(r);switch(n){case xe:return e*t;case Ee:case De:return e*t/i.components*i.byteLength;case Oe:case ke:return e*t*2/i.components*i.byteLength;case Se:return e*t*3/i.components*i.byteLength;case Ce:case Ae:return e*t*4/i.components*i.byteLength;case je:case Me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ne:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fe:case L:return Math.max(e,16)*Math.max(t,8)/4;case Pe:case Ie:return Math.max(e,8)*Math.max(t,8)/2;case Le:case R:case ze:case Be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Re:case Ve:case He:case Ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case We:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ze:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rt:case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Lc(e){switch(e){case le:case ue:return{byteLength:1,components:1};case fe:case de:case F:return{byteLength:2,components:1};case ge:case _e:return{byteLength:2,components:4};case me:case pe:case he:return{byteLength:4,components:1};case ye:case be:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Rc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function zc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Bc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},G={common:{diffuse:{value:new hr(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mn}},envmap:{envMap:{value:null},envMapRotation:{value:new mn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mn},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hr(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new hr(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0},uvTransform:{value:new mn}},sprite:{diffuse:{value:new hr(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}}},Vc={basic:{uniforms:ys([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Bc.meshbasic_vert,fragmentShader:Bc.meshbasic_frag},lambert:{uniforms:ys([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new hr(0)},envMapIntensity:{value:1}}]),vertexShader:Bc.meshlambert_vert,fragmentShader:Bc.meshlambert_frag},phong:{uniforms:ys([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new hr(0)},specular:{value:new hr(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bc.meshphong_vert,fragmentShader:Bc.meshphong_frag},standard:{uniforms:ys([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new hr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bc.meshphysical_vert,fragmentShader:Bc.meshphysical_frag},toon:{uniforms:ys([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new hr(0)}}]),vertexShader:Bc.meshtoon_vert,fragmentShader:Bc.meshtoon_frag},matcap:{uniforms:ys([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Bc.meshmatcap_vert,fragmentShader:Bc.meshmatcap_frag},points:{uniforms:ys([G.points,G.fog]),vertexShader:Bc.points_vert,fragmentShader:Bc.points_frag},dashed:{uniforms:ys([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bc.linedashed_vert,fragmentShader:Bc.linedashed_frag},depth:{uniforms:ys([G.common,G.displacementmap]),vertexShader:Bc.depth_vert,fragmentShader:Bc.depth_frag},normal:{uniforms:ys([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Bc.meshnormal_vert,fragmentShader:Bc.meshnormal_frag},sprite:{uniforms:ys([G.sprite,G.fog]),vertexShader:Bc.sprite_vert,fragmentShader:Bc.sprite_frag},background:{uniforms:{uvTransform:{value:new mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bc.background_vert,fragmentShader:Bc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mn}},vertexShader:Bc.backgroundCube_vert,fragmentShader:Bc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bc.cube_vert,fragmentShader:Bc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bc.equirect_vert,fragmentShader:Bc.equirect_frag},distance:{uniforms:ys([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bc.distance_vert,fragmentShader:Bc.distance_frag},shadow:{uniforms:ys([G.lights,G.fog,{color:{value:new hr(0)},opacity:{value:1}}]),vertexShader:Bc.shadow_vert,fragmentShader:Bc.shadow_frag}};Vc.physical={uniforms:ys([Vc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mn},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mn},sheen:{value:0},sheenColor:{value:new hr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mn},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mn},attenuationDistance:{value:0},attenuationColor:{value:new hr(0)},specularColor:{value:new hr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mn},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mn}}]),vertexShader:Bc.meshphysical_vert,fragmentShader:Bc.meshphysical_frag};var Hc={r:0,b:0,g:0},Uc=new Fn,Wc=new mn;Wc.set(-1,0,0,0,1,0,0,0,1);function Gc(e,t,n,r,i,a){let o=new hr(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ta(new W(1,1,1),new Es({name:`BackgroundCubeMaterial`,uniforms:vs(Vc.backgroundCube.uniforms),vertexShader:Vc.backgroundCube.vertexShader,fragmentShader:Vc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Uc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wc),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ta(new ms(2,2),new Es({name:`BackgroundMaterial`,uniforms:vs(Vc.background.uniforms),vertexShader:Vc.background.vertexShader,fragmentShader:Vc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Hc,Ss(e)),n.buffers.color.setClear(Hc.r,Hc.g,Hc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Kc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function qc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Jc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Yc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yi,s=new mn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Xc=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new W(5,5,5),i=new Es({name:`CubemapFromEquirect`,uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ta(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=oe),new _c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Zc=256,Qc=3,$c=20,el=256,tl=16,nl=3,rl=new H,il=new hr,al=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _c(1,10,null),this._boxMesh=new ta(new W(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(il));let h=new _c(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,an(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ol(e,!1,!1),n=Math.log2(e)-Qc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cl(),this._integrationMaterial=ll());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(el*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ul());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ol(e,t,n){return new Xc(e,{minFilter:ce,generateMipmaps:t,type:F,colorSpace:yt,depthBuffer:n})}function sl(e,t,n){return new Es({name:e,uniforms:t,vertexShader:Bc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cl(){return sl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${el}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ll(){return sl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ul(){return sl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$c}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function dl(){return sl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fl(){return sl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Xc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new al(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new al(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ml(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Mt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Qr:Zr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function gl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _l(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function vl(e,t,n){let r=new WeakMap,i=new An;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Nn(h,p,m,u);g.type=he,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function yl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var bl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xl(e,t,n,r,i,a){let o=new Mn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new di;u.setAttribute(`position`,new $r([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new $r([0,2,0,0,2,0],2));let d=new Ds({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ta(u,d),p=new fc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Mn(t,n,{type:F,depthBuffer:!1,stencilBuffer:!1}),c=new Mn(t,n,{type:F,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Fa(t,n),a===!0&&(l.format=Te,l.type=ve)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Sl=new kn,Cl=new Fa(1,1),wl=new Ia(1),Tl=new Nn,El=new Pn,Dl=new Na,Ol=[],kl=[],Al=new Float32Array(16),jl=new Float32Array(9),Ml=new Float32Array(4);function Nl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ol[i];if(a===void 0&&(a=new Float32Array(i),Ol[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Pl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Fl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Il(e,t){let n=kl[t];n===void 0&&(n=new Int32Array(t),kl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Pl(n,t))return;e.uniform2fv(this.addr,t),Fl(n,t)}}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Pl(n,t))return;e.uniform3fv(this.addr,t),Fl(n,t)}}function Bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Pl(n,t))return;e.uniform4fv(this.addr,t),Fl(n,t)}}function Vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Pl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Fl(n,t)}else{if(Pl(n,r))return;Ml.set(r),e.uniformMatrix2fv(this.addr,!1,Ml),Fl(n,r)}}function Hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Pl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Fl(n,t)}else{if(Pl(n,r))return;jl.set(r),e.uniformMatrix3fv(this.addr,!1,jl),Fl(n,r)}}function Ul(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Pl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Fl(n,t)}else{if(Pl(n,r))return;Al.set(r),e.uniformMatrix4fv(this.addr,!1,Al),Fl(n,r)}}function Wl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Pl(n,t))return;e.uniform2iv(this.addr,t),Fl(n,t)}}function Kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Pl(n,t))return;e.uniform3iv(this.addr,t),Fl(n,t)}}function ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Pl(n,t))return;e.uniform4iv(this.addr,t),Fl(n,t)}}function Jl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Pl(n,t))return;e.uniform2uiv(this.addr,t),Fl(n,t)}}function Xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Pl(n,t))return;e.uniform3uiv(this.addr,t),Fl(n,t)}}function Zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Pl(n,t))return;e.uniform4uiv(this.addr,t),Fl(n,t)}}function Ql(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function $l(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ql(Cl):Sl,n.setTexture2D(t||a,i)}function eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||El,i)}function tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ql(wl):Dl,n.setTextureCube(t||a,i)}function nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Tl,i)}function ru(e){switch(e){case 5126:return Ll;case 35664:return Rl;case 35665:return zl;case 35666:return Bl;case 35674:return Vl;case 35675:return Hl;case 35676:return Ul;case 5124:case 35670:return Wl;case 35667:case 35671:return Gl;case 35668:case 35672:return Kl;case 35669:case 35673:return ql;case 5125:return Jl;case 36294:return Yl;case 36295:return Xl;case 36296:return Zl;case 35678:case 36198:case 36298:case 36306:case 35682:return $l;case 35679:case 36299:case 36307:return eu;case 35680:case 36300:case 36308:case 36293:return tu;case 36289:case 36303:case 36311:case 36292:return nu}}function iu(e,t){e.uniform1fv(this.addr,t)}function au(e,t){let n=Nl(t,this.size,2);e.uniform2fv(this.addr,n)}function ou(e,t){let n=Nl(t,this.size,3);e.uniform3fv(this.addr,n)}function su(e,t){let n=Nl(t,this.size,4);e.uniform4fv(this.addr,n)}function cu(e,t){let n=Nl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lu(e,t){let n=Nl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function uu(e,t){let n=Nl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function du(e,t){e.uniform1iv(this.addr,t)}function fu(e,t){e.uniform2iv(this.addr,t)}function pu(e,t){e.uniform3iv(this.addr,t)}function mu(e,t){e.uniform4iv(this.addr,t)}function hu(e,t){e.uniform1uiv(this.addr,t)}function gu(e,t){e.uniform2uiv(this.addr,t)}function _u(e,t){e.uniform3uiv(this.addr,t)}function vu(e,t){e.uniform4uiv(this.addr,t)}function yu(e,t,n){let r=this.cache,i=t.length,a=Il(n,i);Pl(r,a)||(e.uniform1iv(this.addr,a),Fl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ql(Cl):Sl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bu(e,t,n){let r=this.cache,i=t.length,a=Il(n,i);Pl(r,a)||(e.uniform1iv(this.addr,a),Fl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||El,a[e])}function xu(e,t,n){let r=this.cache,i=t.length,a=Il(n,i);Pl(r,a)||(e.uniform1iv(this.addr,a),Fl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ql(wl):Dl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Su(e,t,n){let r=this.cache,i=t.length,a=Il(n,i);Pl(r,a)||(e.uniform1iv(this.addr,a),Fl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Tl,a[e])}function Cu(e){switch(e){case 5126:return iu;case 35664:return au;case 35665:return ou;case 35666:return su;case 35674:return cu;case 35675:return lu;case 35676:return uu;case 5124:case 35670:return du;case 35667:case 35671:return fu;case 35668:case 35672:return pu;case 35669:case 35673:return mu;case 5125:return hu;case 36294:return gu;case 36295:return _u;case 36296:return vu;case 35678:case 36198:case 36298:case 36306:case 35682:return yu;case 35679:case 36299:case 36307:return bu;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return Su}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ru(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cu(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Ou(e,t){e.seq.push(t),e.map[t.id]=t}function ku(e,t,n){let r=e.name,i=r.length;for(Du.lastIndex=0;;){let a=Du.exec(r),o=Du.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ou(n,l===void 0?new wu(s,e,t):new Tu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Eu(s),Ou(n,e)),n=e}}}var Au=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ku(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ju(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Mu=37297,Nu=0;function Pu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Fu=new mn;function Iu(e){yn._getMatrix(Fu,yn.workingColorSpace,e);let t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Lu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Pu(e.getShaderSource(t),r)}return i}function Ru(e,t){let n=Iu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var zu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Bu(e,t){let n=zu[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vu=new H;function Hu(){return yn.getLuminanceCoefficients(Vu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vu.x.toFixed(4)}, ${Vu.y.toFixed(4)}, ${Vu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Uu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ku).join(`
`)}function Wu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ku(e){return e!==``}function qu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ju(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(e){return e.replace(Yu,Zu)}function Zu(e,t){let n=Bc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Xu(n)}var Qu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(e){return e.replace(Qu,ed)}function ed(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function td(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var nd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function rd(e){return nd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var id={302:`ENVMAP_MODE_REFRACTION`};function ad(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:id[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var od={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:od[e.combine]||`ENVMAP_BLENDING_NONE`}function cd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=rd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ad(n),d=sd(n),f=Uu(n),p=Wu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ku).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ku).join(`
`),g.length>0&&(g+=`
`)):(h=[td(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ku).join(`
`),g=[td(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Bc.tonemapping_pars_fragment,n.toneMapping===0?``:Bu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Bc.colorspace_pars_fragment,Ru(`linearToOutputTexel`,n.outputColorSpace),Hu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ku).join(`
`)),o=Xu(o),o=qu(o,n),o=Ju(o,n),s=Xu(s),s=qu(s,n),s=Ju(s,n),o=$u(o),s=$u(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ju(i,i.VERTEX_SHADER,v),x=ju(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Lu(i,b,`vertex`),n=Lu(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Au(i,m),w=Gu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Mu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ld=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dd(e),t.set(e,n)),n}},dd=class{constructor(e){this.id=ld++,this.code=e,this.usedTimes=0}};function fd(e){return e===1030||e===37490||e===36285}function pd(e,t,n,r,i,a){let o=new Kn,s=new ud,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Vc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,F=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,Se=pe&&!!i.diffuseRoughnessMap,Ce=F&&!!i.iridescenceMap,we=F&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&fd(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:fe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:F,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Vc[t];n=Cs.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new cd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function md(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function hd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _d(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||hd),r.length>1&&r.sort(t||gd),i.length>1&&i.sort(t||gd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function vd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _d,e.set(t,[i])):n>=r.length?(i=new _d,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new hr};break;case`SpotLight`:n={position:new H,direction:new H,color:new hr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new hr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new hr,groundColor:new hr};break;case`RectAreaLight`:n={color:new hr,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function bd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xd=0;function Sd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cd(e){let t=new yd,n=bd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new Fn,o=new Fn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Sd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=xd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function wd(e){let t=new Cd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Td(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wd(e),t.set(n,[a])):r>=i.length?(a=new wd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ed=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Od=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],kd=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ad=new Fn,jd=new H,Md=new H;function Nd(e,t,n){let r=new _a,i=new V,a=new V,o=new An,s=new As,c=new js,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Ed,fragmentShader:Dd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new di;m.setAttribute(`position`,new Xr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ta(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Mn(i.x,i.y,{format:Oe,type:F,minFilter:oe,magFilter:oe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Fa(i.x,i.y,he),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=we,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re}else l.isPointLight?(d.map=new Xc(i.x),d.map.depthTexture=new Ia(i.x,me)):(d.map=new Mn(i.x,i.y),d.map.depthTexture=new Fa(i.x,i.y,me)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=we,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),jd.setFromMatrixPosition(l.matrixWorld),e.position.copy(jd),Md.copy(e.position),Md.add(Od[t]),e.up.copy(kd[t]),e.lookAt(Md),e.updateMatrixWorld(),n.makeTranslation(-jd.x,-jd.y,-jd.z),Ad.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ad,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Mn(i.x,i.y,{format:Oe,type:F}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Pd(e,t){function n(){let t=!1,n=new An,r=null,i=new An(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Pt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new hr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new An().fromArray(re),oe=new An().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),le(e.CULL_FACE),F(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function xe(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new hr(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:F,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:Re}}function Fd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Dt(`canvas`)}function v(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[te]:e.REPEAT,[P]:e.CLAMP_TO_EDGE,[ne]:e.MIRRORED_REPEAT},pe={[re]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[ae]:e.NEAREST_MIPMAP_LINEAR,[oe]:e.LINEAR,[se]:e.LINEAR_MIPMAP_NEAREST,[ce]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function F(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=F(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=o.colorSpace===``?null:yn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ke(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Te,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&_e(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ic(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ic(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ae(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ae(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=F(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=yn.getPrimaries(yn.workingColorSpace),r=o.colorSpace===``?null:yn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ke(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);he(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Te,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ae(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function De(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&De(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=De,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Id(e,t){function n(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Es({vertexShader:Ld,fragmentShader:Rd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ta(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends Ft{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new zd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new dc;T.viewport=new An;let E=new dc;E.viewport=new An;let D=[T,E],O=new vc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ur,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ur,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ur,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Te:we,a=_.stencil?ve:me);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Mn(d.textureWidth,d.textureHeight,{format:Ce,type:le,depthTexture:new Fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Ce,type:le,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=zt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new dc,o.layers.enable(n),o.viewport=new An,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new La,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new Rc;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Vd=new Fn,Hd=new mn;Hd.set(-1,0,0,0,1,0,0,0,1);function Ud(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ss(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Vd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Hd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Gd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kd=null;function qd(){return Kd===null&&(Kd=new ia(Gd,16,16,Oe,F),Kd.name=`DFG_LUT`,Kd.minFilter=oe,Kd.magFilter=oe,Kd.wrapS=P,Kd.wrapT=P,Kd.generateMipmaps=!1,Kd.needsUpdate=!0),Kd}var Jd=class{constructor(e={}){let{canvas:t=Ot(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=le}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ae,ke,De]),g=new Set([le,me,fe,ve,ge,_e]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=vt;let j=0,ee=0,M=null,N=-1,te=null,P=new An,ne=new An,re=null,ie=new hr(0),ae=0,oe=t.width,se=t.height,ue=1,de=null,pe=null,he=new An(0,0,oe,se),ye=new An(0,0,oe,se),be=!1,xe=new _a,Se=new ya,Ce=!1,we=!1,Te=new Fn,Ee=new H,Oe=new An,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return M===null?ue:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),B(`WebGLRenderer: `+e.message),e}function nt(){Fe=new ml(I),Fe.init(),$e=new Id(I,Fe),Ie=new Jc(I,Fe,e,$e),L=new Pd(I,Fe),Ie.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Le=new _l(I),R=new md,Re=new Fd(I,Fe,L,R,Ie,$e,Le),ze=new pl(T),Be=new zc(I),et=new Kc(I,Be),Ve=new hl(I,Be,Le,et),He=new yl(I,Ve,Be,et,Le),Xe=new vl(I,Ie,Re),qe=new Yc(R),Ue=new pd(T,ze,Fe,Ie,et,qe),We=new Ud(T,R),Ge=new vd,Ke=new Td(Fe),Ye=new Gc(T,ze,L,He,p,s),Je=new Nd(T,He,Ie),tt=new Wd(I,Le,Ie,L),Ze=new qc(I,Fe,Le),Qe=new gl(I,Fe,Le),Le.programs=Ue.programs,T.capabilities=Ie,T.extensions=Fe,T.properties=R,T.renderLists=Ge,T.shadowMap=Je,T.state=L,T.info=Le}m!==1009&&(w=new xl(m,t.width,t.height,o,r,i));let rt=new Bd(T,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){rt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ue,se*ue).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),L.viewport(P.copy(he).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),L.scissor(ne.copy(ye).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){L.setScissorTest(be=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),Re.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),et.dispose(),tt.dispose(),Ue.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,pt),rt.removeEventListener(`sessionend`,mt),ht.stop()};function it(e){e.preventDefault(),At(`WebGLRenderer: Context Lost.`),E=!0}function at(){At(`WebGLRenderer: Context Restored.`),E=!1;let e=Le.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;nt(),Le.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ot(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),R.remove(e)}function lt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=Be.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ce===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ke.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),we=this.localClippingEnabled,Ce=qe.init(this.clippingPlanes,we),Ce===!0&&qe.setGlobalState(this.clippingPlanes,t),D!==null&&Je.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Rc;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,rt.setAnimationLoop(e),e===null?ht.stop():ht.start()},rt.addEventListener(`sessionstart`,pt),rt.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ke.get(e,C.length),x.init(t),x.state.textureUnits=Re.getTextureUnits(),C.push(x),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,wt,t.reversedDepth),we=this.localClippingEnabled,Ce=qe.init(this.clippingPlanes,we),b=Ge.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,T.sortObjects)}gt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,pe),Me=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Me&&Ye.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&qe.beginShadows();let i=x.state.shadowsArray;if(Je.render(i,e,t),Ce===!0&&qe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Me&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(b,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Me&&Ye.render(e),_t(b,e,t)}M!==null&&ee===0&&(Re.updateMultisampleRenderTarget(M),Re.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),et.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],Re.setTextureUnits(x.state.textureUnits),Ce===!0&&qe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=He.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&b.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ce===!0&&qe.setGlobalState(T.clippingPlanes,n),r&&L.viewport(P.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Mn(1,1,{generateMipmaps:!0,type:e?F:le,minFilter:ce,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(0xffffff,.5),T.clear(),Me&&Ye.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ce===!0&&qe.setGlobalState(T.clippingPlanes,r),bt(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Ue.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Dt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Au.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=je),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:yn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(Ce===!0&&(we===!0||e!==te)){let t=e===te&&r.id===N;qe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Tt(r,t,i,s,h):Ct(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,Ee.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,Re),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,Re),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,Re),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,Re)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,Re),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,Re),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,Re));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Xe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=qd()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&jt(j,k),a&&r.fog===!0&&We.refreshFogUniforms(j,a),We.refreshMaterialUniforms(j,r,ue,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Au.upload(I,Et(v),j,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Au.upload(I,Et(v),j,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,w),tt.bind(n,w)}}return w}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(P),L.scissor(ne),L.setScissorTest(re),N=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(he).multiplyScalar(ue).floor(),ne.copy(ye).multiplyScalar(ue).floor(),re=be;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(P),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}N=-1};function Pt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nt(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},Yd={flareSeconds:.64,minCycle:3.2,maxAtOnce:3};function Xd(e){return Math.max(Yd.minCycle,e*Yd.flareSeconds/Yd.maxAtOnce)}function Zd(e,t,n,r=Xd(n)){let i=((e-t/Math.max(1,n)*r)%r+r)%r;return i<Yd.flareSeconds?Math.sin(i/Yd.flareSeconds*Math.PI):0}function Qd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new di;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=$d(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=$d(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function $d(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Xr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ef=.7,tf=.9,nf=.15,rf=.06,af=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0));function of(e){let t=af(e);return Math.min(1,nf+.85*Math.sqrt(t/ef))}function sf(e,t){let n=af(e);return n<=.7?0:Math.min(t,Math.ceil((n-ef)/.20000000000000007*t))}function cf(e){let t=af(e);return t<=.9?0:(t-tf)/.09999999999999998}function lf(e){return 1-.8*af(e)}function uf(e,t){let n=af(e);return n<=0?0:Math.max(Math.ceil(rf*t),Math.min(t,Math.round(n*t)))}var K=(e,t={})=>new Os({color:e,flatShading:!0,roughness:.9,...t}),q={grass:K(7317583),grassAlt:K(6791242),fog:K(1843499,{roughness:1}),fogFrontier:K(2896964,{roughness:1}),fogScouted:K(3423308,{roughness:1}),water:K(3899320,{roughness:.25,metalness:.1}),waterDeep:K(2975126,{roughness:.3}),rock:K(9078144),rockDark:K(7170147),snow:K(0xf2f4f7),ghost:new Os({color:0xaab4c4,transparent:!0,opacity:.45,roughness:1,depthWrite:!1}),dirt:K(8018490),trunk:K(7029798),leaves:K(3107631),leavesDark:K(2382374),bush:K(4164154),berry:K(0xc2263b),stone:K(0x9a9a9e),stoneDark:K(7829372),gold:K(0xf2c230,{metalness:.6,roughness:.35}),richGem:new Os({color:0xffe066,emissive:0xffb300,emissiveIntensity:.9,roughness:.2}),richGemGhost:new Os({color:0xffe066,emissive:0xffb300,emissiveIntensity:.5,transparent:!0,opacity:.55,depthWrite:!1}),wall:K(0xd9c7a3),roof:K(0xa8402f),flag:K(3829718),timber:K(0x9c6b3f),thatch:K(0xd8b860),plank:K(0xb88a55),door:K(5125152),awningRed:K(0xc8463c),awningCream:K(0xf1e4c4),tuft:K(5212730),tuftLight:K(8829018),stem:K(4160050),petalWhite:K(0xf5f1e6),petalYellow:K(0xf2cf3a),petalPink:K(0xe07aa8),boulder:K(9075298),boulderDark:K(7299664),moss:K(6130236),hill:K(8830300),hillDark:K(6263875),glint:new Ui({color:0xfff3c4,transparent:!0,opacity:.95,depthWrite:!1}),bronze:K(0xb87333,{metalness:.5,roughness:.45}),silver:K(0xd5dbe3,{metalness:.6,roughness:.35}),wheat:K(0xe8c14f),rail:K(5592412,{metalness:.5,roughness:.5}),rope:K(0xcbb17a),lantern:new Os({color:0xffd36b,emissive:0xffa31a,emissiveIntensity:.8,roughness:.4}),royal:K(6963125),marble:K(0xeeeae2,{roughness:.5}),glowGold:new Os({color:0xffd54a,emissive:0xffb300,emissiveIntensity:.75,metalness:.4,roughness:.3}),ember:new Os({color:0xff7a1a,emissive:0xff5a00,emissiveIntensity:1.1,roughness:.6})},df={value:0};function ff(e){df.value=e}q.water.onBeforeCompile=e=>{e.uniforms.uWaterTime=df,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vWaterXZ;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
      vec4 waterWorld = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        waterWorld = instanceMatrix * waterWorld;
      #endif
      vWaterXZ = (modelMatrix * waterWorld).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vWaterXZ;
uniform float uWaterTime;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      vec2 wp = vWaterXZ;
      // A broad, slow swell drifting across the Lake, and short, crisp wave crests that all run one way,
      // catching the light only where the swell lifts them.
      float swell = sin(wp.x * 0.9 + uWaterTime * 0.3) * sin(wp.y * 0.8 - uWaterTime * 0.25);
      float crestA = smoothstep(0.93, 0.96, sin(dot(wp, vec2(5.0, 1.2)) + uWaterTime * 0.55))
        * smoothstep(0.5, 0.6, sin(dot(wp, vec2(-1.0, 4.2)) + uWaterTime * 0.2));
      float crestB = smoothstep(0.94, 0.97, sin(dot(wp, vec2(3.6, 1.3)) + uWaterTime * 0.4 + 1.7))
        * smoothstep(0.5, 0.6, sin(dot(wp, vec2(-1.3, 3.4)) - uWaterTime * 0.15 + 0.8));
      float glimmer = max(crestA, crestB * 0.7) * smoothstep(0.15, 0.6, swell);
      diffuseColor.rgb *= 0.95 + swell * 0.07;
      totalEmissiveRadiance += vec3(0.55, 0.75, 0.92) * glimmer * 0.22;`)};var pf=0,mf=.3,hf=.18,gf=new W(.97,mf,.97),_f=new W(.99,hf,.99);function vf(e){return e.traverse(e=>{e instanceof ta&&(e.castShadow=!0,e.receiveShadow=!0)}),e}function yf(e){let t=!1;if(e.traverse(n=>{n!==e&&n.name&&(t=!0)}),t)return e;e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert(),r=new Map;e.traverse(e=>{if(!(e instanceof ta)||Array.isArray(e.material))return;let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);t.applyMatrix4(new Fn().multiplyMatrices(n,e.matrixWorld));let i=r.get(e.material)??[];i.push(t),r.set(e.material,i)});let i=new U;i.position.copy(e.position),i.rotation.copy(e.rotation),i.scale.copy(e.scale);for(let[e,t]of r){let n=Qd(t);if(!n)continue;let r=new ta(n,e);r.castShadow=!0,r.receiveShadow=!0,r.userData.ownsGeometry=!0,i.add(r)}return i}function bf(e){e.traverse(e=>{e instanceof ta&&e.userData.ownsGeometry&&e.geometry.dispose()})}function J(e,t,n=0,r=0,i=0){let a=new ta(e,t);return a.position.set(n,r,i),a}function xf(e,t,n){let r=(r,i,a)=>{let o=new pa(r,i,e);return o.receiveShadow=!0,o.frustumCulled=!1,o.boundingSphere=new ri(t.clone(),n),o.count=0,{mesh:o,baseY:a}},i=new W(.99,.2,.99);return{fog:r(_f,q.fog,-.21),fogFrontier:r(_f,q.fogFrontier,-.21),fogScouted:r(_f,q.fogScouted,-.21),grass:r(gf,q.grass,pf-mf/2),grassAlt:r(gf,q.grassAlt,pf-mf/2),water:r(i,[q.waterDeep,q.waterDeep,q.water,q.waterDeep,q.waterDeep,q.waterDeep],-.18)}}function Sf(e){let t=new U;return t.add(J(new W(.98,mf,.98),q.rockDark,0,pf-mf/2,0)),[[0,0,.42,.62],[-.24,.2,.26,.34],[.24,-.18,.28,.4]].forEach(([n,r,i,a],o)=>{let s=J(new Ba(i,a,5),o%2?q.rockDark:q.rock,n,a/2,r);s.rotation.y=e*1.3+o,t.add(s)}),t.add(J(new Ba(.16,.2,5),q.snow,0,.53,0)),vf(t)}function Cf(e=0){let t=new U,n=e>=1?.08:0;e>=1&&t.add(J(new W(.74,.08,.74),q.stone,0,.04,0)),t.add(J(new W(.62,.38,.62),e>=2?q.stone:q.wall,0,n+.19,0));let r=n+.38;e>=1&&(t.add(J(new W(.46,.2,.46),q.wall,0,r+.1,0)),r+=.2);let i=J(new Ba(e>=1?.4:.52,.34,4),q.roof,0,r+.17,0);if(i.rotation.y=Math.PI/4,t.add(i),e>=2){t.add(J(new W(.18,.75,.18),q.stoneDark,.3,.375,-.3));let e=J(new Ba(.15,.2,4),q.roof,.3,.85,-.3);e.rotation.y=Math.PI/4,t.add(e)}if(e>=3){let e=new W(.94,.12,.05);for(let[n,r,i]of[[0,.45,0],[0,-.45,0],[.45,0,Math.PI/2],[-.45,0,Math.PI/2]]){let a=J(e,q.stone,n,.06,r);a.rotation.y=i,t.add(a)}for(let[e,n]of[[-.45,.45],[.45,.45],[-.45,-.45]])t.add(J(new za(.06,.07,.3,6),q.stone,e,.15,n)),t.add(J(new W(.1,.07,.01),q.flag,e+.06,.42,n)),t.add(J(new za(.008,.008,.18,4),q.trunk,e,.38,n))}return t.add(J(new za(.015,.015,.4,5),q.trunk,-.24,r+.22,.24)),t.add(J(new W(.16,.09,.01),q.flag,-.16,r+.36,.24)),vf(t)}function wf(e,t,n,r,i){let a=new To;a.moveTo(-t/2,0),a.lineTo(t/2,0),a.lineTo(0,n),a.closePath();let o=new ls(a,{depth:e,bevelEnabled:!1});o.translate(0,0,-e/2);let s=new ta(o,r);return s.rotation.y=Math.PI/2,s.position.y=i,s}function Tf(){let e=new U;return e.add(J(new W(.5,.26,.38),q.timber,0,.13,0)),e.add(wf(.58,.48,.22,q.thatch,.26)),e.add(J(new W(.1,.15,.01),q.door,.08,.075,.195)),e.add(J(new W(.06,.12,.06),q.stoneDark,-.15,.42,-.06)),vf(e)}function Ef(){let e=new U,t=J(new Ba(.26,.36,4),q.awningCream,0,.18,0);t.rotation.y=Math.PI/4,e.add(t),e.add(J(new W(.02,.1,.02),q.trunk,0,.4,0));let n=J(new W(.1,.13,.01),q.door,0,.065,.165);return n.rotation.x=-.4,e.add(n),e.add(J(new W(.07,.04,.005),q.awningRed,.035,.43,0)),vf(e)}function Df(){let e=new U,t=new W(.04,.3,.04);for(let[n,r]of[[-.24,-.16],[.24,-.16],[-.24,.16],[.24,.16]])e.add(J(t,q.timber,n,.15,r));e.add(wf(.6,.44,.14,q.plank,.3));let n=new za(.045,.045,.42,7);for(let[t,r]of[[.05,-.06],[.05,.04],[.13,-.01]]){let i=J(n,q.trunk,0,t,r);i.rotation.z=Math.PI/2,e.add(i)}return vf(e)}function Of(){let e=new U;e.add(J(new za(.13,.17,.42,8),q.wall,0,.21,0)),e.add(J(new Ba(.17,.16,8),q.roof,0,.5,0));let t=new U,n=new W(.05,.3,.01);for(let e=0;e<4;e++){let r=J(n,q.plank,0,.15,0),i=new U;i.add(r),i.rotation.z=e*Math.PI/2+Math.PI/4,t.add(i)}return t.position.set(0,.36,.15),t.name=`sails`,e.add(t),vf(e)}function kf(){let e=new U;return e.add(J(new W(.66,.06,.42),q.stone,0,.03,0)),e.add(J(new W(.6,.24,.36),q.timber,0,.18,0)),e.add(wf(.7,.46,.16,q.roof,.3)),e.add(J(new W(.14,.18,.01),q.door,0,.15,.185)),e.add(J(new W(.1,.1,.1),q.trunk,.3,.05,.27)),e.add(J(new W(.08,.08,.08),q.plank,.2,.04,.3)),vf(e)}function Af(){let e=new U;e.add(J(new W(.6,.24,.44),q.stone,0,.12,0)),e.add(J(new W(.56,.2,.4),q.wall,0,.34,0)),e.add(wf(.66,.52,.22,q.roof,.44)),e.add(J(new W(.07,.2,.07),q.stoneDark,.2,.62,-.08)),e.add(J(new W(.1,.16,.01),q.door,0,.08,.225));for(let t of[-.18,.18])e.add(J(new W(.08,.07,.01),q.gold,t,.34,.205));return vf(e)}function jf(){let e=new U,t=[[1.1,.16,q.stone],[.86,.16,q.wall],[.64,.16,q.stone],[.44,.16,q.wall]],n=0;for(let[r,i,a]of t)e.add(J(new W(r,i,r),a,0,n+i/2,0)),n+=i;return e.add(J(new W(.2,.18,.2),q.gold,0,n+.09,0)),e.add(J(new ps(.1,0),q.gold,0,n+.3,0)),e.add(J(new W(.16,.5,.06),q.stoneDark,0,.25,.56)),vf(e)}function Mf(){let e=new U;e.add(J(new W(.8,.03,.8),q.stone,0,.015,0));let t=new za(.06,.07,1,7);for(let[n,r,i]of[[-.28,-.28,.42],[.28,-.28,.22],[-.28,.28,.3]]){let a=J(t,q.wall,n,i/2+.03,r);a.scale.y=i,e.add(a)}let n=J(t,q.wall,.15,.09,.22);return n.scale.y=.4,n.rotation.z=Math.PI/2,n.rotation.y=.6,e.add(n),e.add(J(new W(.14,.08,.1),q.stoneDark,.22,.07,.02)),e.add(J(new W(.1,.06,.12),q.stoneDark,-.05,.06,-.08)),vf(e)}function Nf(){let e=new U,t=new W(.05,.62,.05);for(let[n,r]of[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]])e.add(J(t,q.timber,n,.31,r));e.add(J(new W(.42,.04,.42),q.plank,0,.62,0)),e.add(J(new W(.42,.09,.03),q.plank,0,.68,.2)),e.add(J(new W(.42,.09,.03),q.plank,0,.68,-.2));let n=J(new Ba(.3,.26,4),q.roof,0,.88,0);return n.rotation.y=Math.PI/4,e.add(n),e.add(J(new W(.1,.06,.01),q.flag,.06,1.06,0)),e.add(J(new za(.008,.008,.16,4),q.trunk,0,1.03,0)),vf(e)}var Pf=new ps(.11,0);function Ff(e=!1){let t=new U,n=J(Pf,e?q.richGemGhost:q.richGem,0,.78,0);return n.castShadow=!e,n.name=`sparkle`,t.add(n),t}function If(e){return e.traverse(e=>{e instanceof ta&&(e.material=q.ghost,e.castShadow=!1)}),e}function Lf(e=1){let t=new U;if(e>1)return gp(t,e),vf(t);t.add(J(new W(.86,.02,.86),q.dirt,0,.01,0));let n=new W(.74,.07,.08);for(let e=0;e<5;e++)t.add(J(n,e%2?q.thatch:q.bush,0,.055,-.3+e*.15));let r=new W(.88,.03,.02);for(let e of[-.43,.43])t.add(J(r,q.plank,0,.09,e));for(let[e,n]of[[-.43,-.43],[.43,-.43],[-.43,.43],[.43,.43]])t.add(J(new W(.03,.12,.03),q.timber,e,.06,n));return vf(t)}function Rf(){let e=new U;e.add(J(new W(.4,.22,.3),q.timber,-.05,.11,-.04)),e.add(wf(.46,.38,.13,q.stoneDark,.22)),e.add(J(new W(.16,.08,.11),q.trunk,.2,.08,.2));let t=new za(.035,.035,.02,8);for(let n of[.15,.25]){let r=J(t,q.stoneDark,n,.035,.26);r.rotation.x=Math.PI/2,e.add(r)}return e.add(J(new Ha(.04,0),q.stone,.2,.14,.2)),vf(e)}function zf(){let e=new U;e.add(J(new W(.5,.14,.24),q.plank,0,.07,.04));let t=new W(.03,.36,.03);for(let[n,r]of[[-.24,-.12],[.24,-.12],[-.24,.18],[.24,.18]])e.add(J(t,q.timber,n,.18,r));let n=new W(.1,.02,.38);for(let t=0;t<5;t++){let r=J(n,t%2?q.awningCream:q.awningRed,-.2+t*.1,.37,.03);r.rotation.x=-.18,e.add(r)}return e.add(J(new W(.1,.06,.08),q.berry,-.12,.17,.04)),e.add(J(new W(.1,.06,.08),q.gold,.12,.17,.04)),e.add(J(new W(.12,.1,.12),q.trunk,.3,.05,-.22)),vf(e)}var Bf=.24,Vf=.04,Hf=4,Uf=.17,Wf=.2,Gf=48,Kf=[.37,.47],qf=Math.PI/4,Jf={pad:new W(.66,.02,.54),footing:new W(.56,.04,.44),piles:Qd([new W(.16,.05,.1).translate(.22,.025,.34),new W(.07,.05,.07).translate(-.24,.025,.35),new W(.07,.05,.07).translate(-.16,.025,.36)]),walls:(()=>{let e=.035,t=Bf;return Qd([new W(.5,t,e).translate(0,t/2,.19-e/2),new W(.5,t,e).translate(0,t/2,-.1725),new W(e,t,.38-2*e).translate(.25-e/2,t/2,0),new W(e,t,.38-2*e).translate(-.23249999999999998,t/2,0)])})(),poles:Qd([[-.29,-.25],[.29,-.25],[-.29,.25],[.29,.25]].map(([e,t])=>new W(.028,1,.028).translate(e,.5,t))),deck:Qd([new W(.62,.015,.06).translate(0,0,.225),new W(.62,.015,.06).translate(0,0,-.225)]),ridge:new W(.5,.035,.035).translate(0,Uf,0),roof:(()=>{let e=Math.hypot(Uf,Wf)+.04,t=Math.atan2(Uf,Wf);return Qd([1,-1].map(n=>new W(.56,.02,e).translate(.28,0,0).rotateX(n*t).translate(0,.10500000000000001,n*Wf/2)))})(),ringTrack:new hs(Kf[0],Kf[1],Gf,1).rotateX(Math.PI/2)},Yf={freshTimber:K(0xc8955a),scaffold:K(0x9a8f7d),ring:new Ui({color:0xffcc33,transparent:!0,opacity:.95,depthWrite:!1,side:2}),ringTrack:new Ui({color:724500,transparent:!0,opacity:.45,depthWrite:!1,side:2})};function Xf(){let e=Math.hypot(Uf,Wf),t=Math.atan2(Uf,Wf),n=[];for(let r=0;r<Hf;r++){let i=-.22+.44*r/3;for(let r of[1,-1]){let a=new W(.035,.035,e).toNonIndexed();a.rotateX(r*t),a.translate(i,Uf/2,r*Wf/2),n.push(a)}}let r=Qd(n);return{geometry:r,verticesPerPair:r.getAttribute(`position`).count/Hf|0}}function Zf(){let e=new U;e.add(J(Jf.pad,q.dirt,0,.01,0)),e.add(J(Jf.footing,q.stone,0,.02,0));let t=yf(vf(e)),n=.27999999999999997,r=J(Jf.walls,Yf.freshTimber,0,Vf,0),i=J(Jf.poles,Yf.scaffold),a=J(Jf.deck,Yf.scaffold),o=J(Jf.piles,q.plank),s=Xf(),c=J(s.geometry,q.timber,0,n,0);c.userData.ownsGeometry=!0;let l=J(Jf.ridge,q.timber,0,n,0),u=J(Jf.roof,q.roof,-.28,n,0);t.add(vf(r),vf(i),vf(a),vf(o),vf(c),vf(l),vf(u));let d=J(Jf.ringTrack,Yf.ringTrack,0,.006,0),f=J(new hs(Kf[0],Kf[1],Gf,1,qf).rotateX(Math.PI/2),Yf.ring,0,.008,0);f.userData.ownsGeometry=!0,d.renderOrder=1,f.renderOrder=2,t.add(d,f);let p=-1;return{group:t,setProgress(e){if(e===p)return;p=e;let t=Vf+Bf*of(e);r.scale.y=of(e);let n=Math.min(.31999999999999995,t+.06);i.scale.y=n,a.position.y=n,o.scale.set(1,lf(e),1);let d=sf(e,Hf);c.geometry.setDrawRange(0,d*s.verticesPerPair),l.visible=d>0,l.scale.x=d/Hf;let m=cf(e);u.visible=m>0,u.scale.x=Math.max(.001,m),f.geometry.setDrawRange(0,uf(e,Gf)*6)}}}function Qf(){let e=new U,t=new fs(.2,0),n=new fs(.045,0);for(let[n,r,i]of[[-.14,.16,-.08],[.13,.15,.06],[0,.2,.14]])e.add(J(t,q.bush,n,r,i));for(let[t,r,i]of[[-.22,.24,.05],[.05,.34,.12],[.26,.2,.12],[-.05,.22,.32],[.12,.3,-.06],[-.18,.3,-.16]])e.add(J(n,q.berry,t,r,i));return e}function $f(){let e=new U,t=new za(.035,.045,.16,5),n=new Ba(.16,.42,6);return[[-.2,-.18,1],[.18,-.12,.85],[-.08,.2,.95],[.24,.24,.75]].forEach(([r,i,a],o)=>{let s=new U;s.add(J(t,q.trunk,0,.08,0)),s.add(J(n,o%2?q.leavesDark:q.leaves,0,.36,0)),s.position.set(r,0,i),s.scale.setScalar(a),e.add(s)}),e}function ep(){let e=new U;e.add(J(new za(.4,.42,.03,7),q.dirt,0,.015,0));for(let[t,n,r,i]of[[-.14,-.1,.2,0],[.15,.02,.16,1],[-.02,.2,.13,0],[.2,-.22,.1,1]]){let a=J(new Ha(r,0),i?q.stoneDark:q.stone,t,r*.7,n);a.rotation.set(t*5,n*7,0),e.add(a)}return e}function tp(){let e=new U,t=J(new Ha(.3,0),q.stoneDark,0,.2,0);t.scale.set(1.1,.8,1),e.add(t);let n=new ps(.07,0);for(let[t,r,i]of[[.2,.32,.12],[-.12,.4,.18],[.05,.46,-.1],[.3,.08,-.16],[-.28,.1,.2]])e.add(J(n,q.gold,t,r,i));return e}var np={food:Qf,wood:$f,stone:ep,gold:tp};function rp(e,t=1){let n=np[e]();return t>1&&hp[e](n,t),t>1&&ap(n,t),e===`food`&&t>=10&&ip(n,q.berry,q.glowGold),vf(n)}function ip(e,t,n){e.traverse(e=>{e instanceof ta&&e.material===t&&(e.material=n)})}function ap(e,t){let n=-.4,r=-.4;if(t<=5){let i=t>=4?q.gold:t===3?q.silver:q.bronze;e.add(J(new za(.012,.014,.5,5),q.trunk,n,.25,r)),e.add(J(new W(.16,.09,.008),i,-.315,.44,r)),t>=5&&e.add(J(Pf,q.richGem,n,.53,r));return}let i=t>=7,a=i?.15:.11,o=t>=8?.3:i?.25:.19,s=t>=8?.74:.66;e.add(J(new za(.014,.017,s,5),t>=9?q.gold:q.trunk,n,s/2,r)),e.add(J(Y(a+.04,.016,.016),q.gold,n+a/2,s-.03,r));let c=t>=9?q.royal:q.awningRed;if(e.add(J(Y(a,o,.008),c,n+a/2+.01,s-.04-o/2,r)),i&&e.add(J(Y(a,.025,.01),q.gold,n+a/2+.01,s-.04-o+.012,r)),t>=10){let t=s+.05;e.add(J(new za(.085,.07,.07,10,1,!0),q.glowGold,n,t,r));for(let i=0;i<5;i++){let a=i/5*Math.PI*2;e.add(J(new Ba(.022,.07,4),q.glowGold,n+Math.cos(a)*.078,t+.065,r+Math.sin(a)*.078))}}else t>=8&&e.add(J(Pf,q.richGem,n,s+.06,r))}var Y=(e,t,n)=>new W(e,t,n),op=(e,t,n)=>(e.position.x=t,e.position.z=n,e);function sp(e,t){if(e.add(J(new za(.08,.06,.08,7),q.thatch,.3,.04,.3)),e.add(J(new fs(.06,0),q.berry,.3,.09,.3)),t>=3){let t=new fs(.15,0);e.add(J(t,q.bush,.3,.14,-.28));for(let[t,n,r]of[[.24,.24,-.2],[.38,.2,-.3],[.3,.27,-.36]])e.add(J(new fs(.04,0),q.berry,t,n,r));for(let t of[.16,.44])e.add(J(Y(.02,.28,.02),q.timber,t,.14,-.28))}if(t>=4){for(let t=0;t<5;t++)e.add(J(Y(.025,.12,.025),q.timber,-.4+t*.2,.06,.44));e.add(J(Y(.84,.02,.015),q.plank,0,.1,.44)),e.add(J(new fs(.13,0),q.bush,-.32,.12,.24));for(let[t,n,r]of[[-.36,.2,.3],[-.26,.22,.2]])e.add(J(new fs(.04,0),q.berry,t,n,r))}if(t>=5){for(let[t,n]of[[.24,.06],[.44,.06],[.24,.22],[.44,.22]])e.add(J(Y(.02,.26,.02),q.timber,t,.13,n));e.add(J(Y(.26,.02,.2),q.awningRed,.34,.27,.14)),e.add(J(Y(.27,.021,.06),q.awningCream,.34,.272,.14))}}function cp(e,t){let n=new za(.035,.035,.26,6);e.add(J(new za(.06,.07,.08,7),q.trunk,.36,.04,0));let r=J(Y(.015,.14,.015),q.timber,.36,.14,0);r.rotation.z=.5,e.add(r),e.add(J(Y(.05,.035,.01),q.stoneDark,.33,.13,0));for(let[t,r]of[[.035,.36],[.035,.43]]){let i=J(n,q.trunk,.05,t,r);i.rotation.z=Math.PI/2,e.add(i)}if(t>=3){for(let[t,r]of[[.035,.29],[.095,.33],[.095,.4]]){let i=J(n,q.plank,.05,t,r);i.rotation.z=Math.PI/2,e.add(i)}for(let t of[-.36,-.24]){let n=J(Y(.015,.14,.12),q.timber,t,.07,.36);e.add(n)}e.add(J(Y(.18,.02,.03),q.plank,-.3,.14,.36))}if(t>=4){let t=new za(.04,.05,.2,5),n=new Ba(.17,.55,6);for(let[r,i]of[[.38,-.38],[-.02,-.42]])e.add(J(t,q.trunk,r,.1,i)),e.add(J(n,q.leavesDark,r,.46,i))}t>=5&&(e.add(J(Y(.22,.16,.18),q.timber,-.33,.08,.08)),e.add(op(wf(.28,.24,.1,q.plank,.16),-.33,.08)),e.add(J(Y(.06,.1,.01),q.door,-.33,.05,.175)))}function lp(e,t){let n=Y(.1,.07,.1);for(let[t,r,i]of[[.32,.035,.3],[.43,.035,.3],[.375,.105,.3]])e.add(J(n,q.stone,t,r,i));if(t>=3){for(let t of[-.34,-.26])e.add(J(Y(.015,.32,.015),q.timber,t,.16,.3));for(let t=0;t<4;t++)e.add(J(Y(.09,.012,.012),q.plank,-.3,.05+t*.08,.3));e.add(J(Y(.4,.02,.08),q.plank,0,.03,.42))}if(t>=4){for(let t of[-.06,.06]){let n=J(Y(.025,.5,.025),q.timber,.36,.24,-.3+t);n.rotation.x=t*2.2,e.add(n)}let t=J(Y(.42,.025,.025),q.timber,.2,.47,-.3);t.rotation.z=-.25,e.add(t),e.add(J(Y(.006,.2,.006),q.rope,.02,.4,-.3)),e.add(J(Y(.08,.06,.08),q.stone,.02,.27,-.3))}if(t>=5){let[t,n]=[-.36,.02];e.add(J(Y(.13,.08,.2),q.plank,t,.09,n));for(let r of[-.075,.075]){let i=J(new za(.045,.045,.02,8),q.timber,t+r,.045,n);i.rotation.z=Math.PI/2,e.add(i)}for(let[r,i]of[[t,n-.04],[t+.01,n+.05]])e.add(J(new Ha(.05,0),q.stoneDark,r,.16,i))}}function up(e,t){e.add(J(Y(.2,.18,.04),q.door,0,.09,.3));for(let t of[-.11,.11])e.add(J(Y(.035,.22,.035),q.timber,t,.11,.32));if(e.add(J(Y(.28,.035,.04),q.timber,0,.22,.32)),t>=3){for(let t of[-.05,.05])e.add(J(Y(.012,.012,.2),q.rail,t,.01,.42));e.add(J(Y(.13,.07,.1),q.rail,0,.06,.44)),e.add(J(new ps(.04,0),q.gold,0,.11,.44))}if(t>=4)for(let t of[-.24,.24])e.add(J(Y(.02,.3,.02),q.timber,t,.15,.38)),e.add(J(Y(.05,.06,.05),q.lantern,t,.31,.38));if(t>=5){for(let t of[-.07,.07]){let n=J(Y(.025,.6,.025),q.timber,.34+t,.3,-.3);n.rotation.z=-t*2,e.add(n)}let t=J(new _s(.08,.012,5,12),q.rail,.34,.6,-.3);e.add(t)}}function dp(e,t){for(let[t,n,r]of[[-.38,.045,-.06],[-.38,.045,.06],[-.38,.135,0]])e.add(J(Y(.1,.08,.1),q.plank,t,n,r)),e.add(J(Y(.08,.012,.08),q.berry,t,n+.042,r));if(t>=7){e.add(J(Y(.14,.06,.1),q.timber,.06,.07,.32)),e.add(J(new fs(.055,0),q.berry,.06,.12,.32));let t=J(new za(.035,.035,.02,8),q.trunk,.15,.035,.32);t.rotation.x=Math.PI/2,e.add(t);for(let t of[-.04,.04])e.add(J(Y(.12,.012,.012),q.timber,-.04,.08,.32+t))}if(t>=8){for(let t of[-.22,.12])e.add(J(Y(.025,.42,.025),q.timber,t,.21,-.42));e.add(J(Y(.38,.03,.04),q.timber,-.05,.43,-.42));for(let t of[-.16,-.02,.08])e.add(J(new fs(.06,0),q.bush,t,.45,-.42));for(let t of[-.1,.04])e.add(J(new fs(.03,0),q.berry,t,.4,-.39))}t>=9&&(e.add(J(Y(.94,.08,.05),q.stone,0,.04,-.47)),e.add(J(Y(.05,.08,.94),q.stone,-.47,.04,0)),e.add(J(Y(.96,.02,.06),q.stoneDark,0,.09,-.47)))}function fp(e,t){for(let t=0;t<3;t++)e.add(J(Y(.2,.025,.09),t%2?q.plank:q.timber,.3,.015+t*.027,.32));if(t>=7){for(let t of[.08,.27])e.add(J(Y(.02,.2,.02),q.timber,.42,.1,t));let t=new za(.025,.025,.2,5);for(let[n,r]of[[.03,0],[.03,-.05],[.08,-.025],[.13,0]]){let i=J(t,q.trunk,.42+r,n,.175);i.rotation.x=Math.PI/2,e.add(i)}}if(t>=8){for(let[t,n]of[[.28,-.26],[.46,-.26],[.28,-.12],[.46,-.12]])e.add(J(Y(.02,.2,.02),q.timber,t,.1,n));e.add(op(wf(.24,.2,.08,q.plank,.2),.37,-.19));let t=J(new za(.07,.07,.008,12),q.silver,.37,.1,-.19);t.rotation.x=Math.PI/2,e.add(t)}t>=9&&(e.add(J(Y(.26,.05,.22),q.stone,-.33,.025,.08)),e.add(J(Y(.05,.16,.05),q.stoneDark,-.4,.27,.04))),t>=10&&(e.add(J(new za(.05,.07,.24,6),q.trunk,.14,.12,-.3)),[[.24,.42,.36],[.19,.36,.6],[.13,.3,.8]].forEach(([t,n,r])=>e.add(J(new Ba(t,n,7),q.leavesDark,.14,r,-.3))),e.add(J(Pf,q.glowGold,.14,.97,-.3)))}function pp(e,t){e.add(J(Y(.16,.02,.1),q.plank,.38,.1,.05));for(let t of[-.06,.06])e.add(J(Y(.02,.1,.08),q.timber,.38+t,.05,.05));if(e.add(J(Y(.07,.05,.06),q.marble,.38,.135,.05)),t>=7){let t=Y(.09,.065,.09);for(let[n,r,i]of[[.12,.033,.28],[.21,.033,.28],[.165,.1,.28],[.165,.165,.28]])e.add(J(t,q.stone,n,r,i))}if(t>=8){for(let t of[-.42,-.2])e.add(J(Y(.06,.34,.06),q.marble,t,.17,-.3));e.add(J(Y(.3,.06,.08),q.marble,-.31,.37,-.3))}t>=9&&(e.add(J(Y(.1,.04,.1),q.stoneDark,-.08,.02,-.42)),e.add(J(new za(.03,.045,.5,4),q.marble,-.08,.29,-.42).rotateY(Math.PI/4)),e.add(J(new Ba(.035,.06,4),q.gold,-.08,.57,-.42).rotateY(Math.PI/4))),t>=10&&(e.add(J(Y(.12,.08,.12),q.marble,0,.42,.02)),e.add(J(new za(.035,.05,.18,6),q.marble,0,.55,.02)),e.add(J(new gs(.035,6,5),q.marble,0,.67,.02)),e.add(J(new _s(.03,.008,4,8),q.glowGold,0,.71,.02).rotateX(Math.PI/2)))}function mp(e,t){if(e.add(J(Y(.12,.08,.09),q.timber,.38,.04,.16)),e.add(J(Y(.125,.02,.095),q.gold,.38,.09,.16)),t>=7){for(let t of[.12,.2])e.add(J(Y(.2,.012,.012),q.rail,-.34,.01,t));e.add(J(Y(.12,.07,.1),q.rail,-.36,.06,.16)),e.add(J(new ps(.04,0),q.gold,-.36,.11,.16))}if(t>=8&&(e.add(J(new za(.09,.11,.2,8),q.stoneDark,-.3,.1,-.3)),e.add(J(Y(.06,.05,.02),q.ember,-.3,.06,-.205)),e.add(J(new za(.03,.035,.22,6),q.stone,-.3,.31,-.3))),t>=9){let t=Y(.07,.025,.035);for(let[n,r,i]of[[.38,.013,-.02],[.38,.013,.02],[.38,.038,0]])e.add(J(t,q.gold,n,r,i))}if(t>=10)for(let[t,n,r,i]of[[0,.5,0,1.4],[.08,.44,.06,1],[-.08,.44,-.04,1]]){let a=J(new ps(.06,0),q.glowGold,t,n,r);a.scale.set(i*.8,i*1.4,i*.8),e.add(a)}}var hp={food:(e,t)=>(sp(e,t),t>=6&&dp(e,t)),wood:(e,t)=>(cp(e,t),t>=6&&fp(e,t)),stone:(e,t)=>(lp(e,t),t>=6&&pp(e,t)),gold:(e,t)=>(up(e,t),t>=6&&mp(e,t))};function gp(e,t){e.add(J(Y(.86,.02,.86),q.dirt,0,.01,0));let n=Y(.74,.09,.08),r=t>=8?3:t>=4?4:5,i=t>=10?q.glowGold:q.wheat;for(let a=0;a<r;a++)e.add(J(n,a%2?i:q.bush,t>=4?-.1:0,.065,-.3+a*.15));let a=Y(.88,.03,.02);for(let t of[-.43,.43])e.add(J(a,q.plank,0,.09,t));for(let[t,n]of[[-.43,-.43],[.43,-.43],[-.43,.43],[.43,.43]])e.add(J(Y(.03,.12,.03),q.timber,t,.06,n));if(e.add(J(Y(.02,.34,.02),q.timber,.12,.17,0)),e.add(J(Y(.2,.02,.02),q.timber,.12,.26,0)),e.add(J(Y(.08,.1,.05),q.awningRed,.12,.23,0)),e.add(J(new Ba(.06,.06,6),q.thatch,.12,.36,0)),t>=3&&(e.add(J(Y(.24,.06,.08),q.plank,-.2,.05,.36)),e.add(J(Y(.21,.01,.06),q.water,-.2,.08,.36))),t>=4&&(e.add(J(Y(.2,.2,.3),q.awningRed,.33,.1,-.18)),e.add(op(wf(.26,.36,.1,q.roof,.2),.33,-.18)),e.add(J(Y(.01,.12,.1),q.door,.225,.06,-.18))),t>=5&&(e.add(J(new za(.08,.08,.42,8),q.silver,.33,.21,.2)),e.add(J(new Ba(.09,.09,8),q.roof,.33,.465,.2))),t>=6)for(let[t,n,r]of[[-.22,-.38,1],[-.08,-.4,.8]])e.add(J(new za(.06*r,.07*r,.08*r,7),q.thatch,t,.04*r,n)),e.add(J(new Ba(.065*r,.07*r,7),q.thatch,t,.115*r,n));if(t>=7){e.add(J(Y(.13,.09,.11),q.plank,.36,.06,.38)),e.add(op(wf(.17,.14,.06,q.roof,.105),.36,.38));for(let t of[.31,.41])e.add(J(Y(.015,.03,.015),q.timber,t,.008,.38))}if(t>=8){e.add(J(new za(.06,.085,.4,8),q.stone,-.36,.2,.2)),e.add(J(new Ba(.08,.1,8),q.roof,-.36,.45,.2));for(let t=0;t<4;t++){let n=new U;n.add(J(Y(.035,.2,.008),q.plank,0,.1,0)),n.rotation.z=t*Math.PI/2+Math.PI/4,n.position.set(-.36,.36,.28),e.add(n)}}if(t>=9){e.add(J(new za(.06,.06,.07,8),q.stone,.06,.035,.3));for(let t of[-.05,.05])e.add(J(Y(.012,.14,.012),q.timber,.06+t,.1,.3));e.add(op(wf(.08,.14,.05,q.roof,.17),.06,.3))}t>=10&&(e.add(J(Y(.012,.1,.012),q.glowGold,.33,.35,-.18)),e.add(J(Y(.08,.025,.006),q.glowGold,.34,.39,-.18))),ap(e,t)}var _p=new za(.05,.07,.16,6),vp=new gs(.05,8,6),yp={tunic:K(3829718),skin:K(0xe8b88a)};function bp(){let e=new U;return e.rotation.order=`YXZ`,e.add(J(_p,yp.tunic,0,.08,0)),e.add(J(vp,yp.skin,0,.21,0)),vf(e)}function xp({color:e=0xffe066,lineOpacity:t=1,glowOpacity:n=.18}={}){let r=new U,i=new Ma(new qa(new W(1,.32,1)),new ba({color:e,transparent:t<1,opacity:t}));i.position.y=-.13999999999999999,r.add(i);let a=new ta(new ms(1,1),new Ui({color:e,transparent:!0,opacity:n,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=.005,r.add(a),r.visible=!1,r}function Sp(e,t,n,r){e.position.set(t,r?-.12:0,n),e.scale.y=r?.6249999999999999:1}function Cp(e){let t=e*0x9e3779b1;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var wp=new Ba(.04,.24,4),Tp=new fs(.032,0),Ep=new za(.01,.01,.1,3),Dp=new Ha(.13,0),Op=new gs(.5,9,5,0,Math.PI*2,0,Math.PI/2);function kp(e,t){let n=new U,r=Cp(t),i=(e=.36)=>[(r()*2-1)*e,(r()*2-1)*e];switch(e){case`tufts`:for(let e=0;e<3;e++){let[e,t]=i(.32);for(let i=0;i<4;i++){let a=J(wp,i%2?q.tuft:q.tuftLight,e+(r()-.5)*.09,.1,t+(r()-.5)*.09);a.rotation.set((r()-.5)*.6,0,(r()-.5)*.6),a.scale.y=.6+r()*.6,n.add(a)}}break;case`flowers`:{let e=[q.petalWhite,q.petalYellow,q.petalPink],t=e[Math.floor(r()*e.length)],a=2+Math.floor(r()*2);for(let o=0;o<a;o++){let[a,o]=i(.3);for(let i=0;i<4;i++){let i=a+(r()-.5)*.14,s=o+(r()-.5)*.14;n.add(J(Ep,q.stem,i,.04,s));let c=J(Tp,r()<.75?t:e[Math.floor(r()*e.length)],i,.09,s);c.scale.y=.5,n.add(c)}}return n}case`rocks`:for(let e=0;e<3;e++){let[t,a]=i(.3),o=e===0?.8+r()*.2:.4+r()*.4,s=J(Dp,r()<.5?q.boulder:q.boulderDark,t,.04*o,a);if(s.scale.set(o,o*.7,o),s.rotation.set(0,r()*3,0),n.add(s),e===0){let e=J(Dp,q.moss,t,.04*o+.035*o,a);e.scale.set(o*.85,o*.4,o*.85),e.rotation.copy(s.rotation),n.add(e)}}break;case`hill`:{let e=J(Op,q.hill,0,0,0);e.scale.set(.95,.5,.95),e.rotation.y=r()*Math.PI,n.add(e);let[t,a]=i(.2),o=J(Op,q.hillDark,t,0,a);o.scale.set(.55,.75,.55),n.add(o);break}}return vf(n)}function Ap(e,t=64){let n=document.createElement(`canvas`);n.width=n.height=t,e(n.getContext(`2d`),t);let r=new Pa(n);return r.colorSpace=vt,r}var jp=(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.5,`rgba(255,255,255,0.55)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)},Mp=(e,t)=>{let n=t/2;e.translate(n,n),e.fillStyle=`#fff`;for(let[t,r]of[[n*.98,n*.13],[n*.7,n*.11]])e.beginPath(),e.moveTo(0,-t),e.quadraticCurveTo(r*.4,-r*.4,r,0),e.quadraticCurveTo(r*.4,r*.4,0,t),e.quadraticCurveTo(-r*.4,r*.4,-r,0),e.quadraticCurveTo(-r*.4,-r*.4,0,-t),e.fill(),e.rotate(Math.PI/2);let r=e.createRadialGradient(0,0,0,0,0,n*.3);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(-n,-n,t,t)},Np;function Pp(){Np??={star:new Si({map:Ap(Mp,128),color:0xfff4cc,transparent:!0,depthWrite:!1}),halo:new Si({map:Ap(jp),color:0xffc94d,transparent:!0,opacity:.55,depthWrite:!1,blending:2})};let e=new U,t=new Ii(Np.halo);t.name=`halo`;let n=new Ii(Np.star);n.name=`glint`;for(let r of[t,n])r.position.y=.14,e.add(r);return e}var Fp;function Ip(e){Fp??=Ap(jp);let t=new Si({map:Fp,color:0xa4aec2,transparent:!0,opacity:0,depthWrite:!1}),n=new U,r=Cp(e),i=3+Math.floor(r()*3);for(let e=0;e<i;e++){let a=new Ii(t);a.position.set((e-(i-1)/2)*.7+(r()-.5)*.3,(r()-.5)*.1,(r()-.5)*.6);let o=1.6+r()*1;a.scale.set(o,o*.55,1),n.add(a)}return{group:n,material:t}}var Lp=(e,t={})=>new Os({color:e,flatShading:!0,roughness:.9,...t}),X={stake:Lp(9067058),stakeTip:Lp(0xc49a63),rope:Lp(0xcbb17a),banner:Lp(0xb8322a),pole:Lp(7029798),tunic:Lp(0xb8322a),skin:Lp(0xe8b88a),helmet:Lp(0x9aa3ad,{metalness:.5,roughness:.45}),shield:Lp(9067058),boss:Lp(0xd9b04a,{metalness:.5,roughness:.4}),spear:Lp(0xc5d1d8,{metalness:.6,roughness:.35}),wolf:Lp(7304056),wolfDark:Lp(5001045),wolfBelly:Lp(0xb4b2aa),eye:new Ui({color:0xffd34d}),rock:Lp(6052439),rockLight:Lp(7828591),cave:Lp(1315087),bone:Lp(0xe9e2cf)};function Z(e,t,n=0,r=0,i=0){let a=new ta(e,t);return a.position.set(n,r,i),a.castShadow=!0,a.receiveShadow=!0,a}var Rp=new za(.035,.04,.3,5),zp=new Ba(.04,.08,5);function Bp(){let e=new U,t=.38,n=.076;[[-.38,-.38,1,0],[t,-.38,0,1],[t,t,-1,0],[-.38,t,0,-1]].forEach(([t,r,i,a],o)=>{for(let s=0;s<10;s++){if(o===2&&(s===4||s===5))continue;let c=t+i*s*n,l=r+a*s*n,u=.17+(s*7+o*3)%4*.012,d=Z(Rp,X.stake,c,u/2,l);d.scale.y=u/.3,e.add(d),e.add(Z(zp,X.stakeTip,c,u+.04,l))}let s=Z(new W(i?.76:.012,.012,a?.76:.012),X.rope,t+i*.38,.11,r+a*.38);e.add(s)});for(let n of[-.08,.08]){let r=Z(Rp,X.pole,n,.13,t);r.scale.y=.85,e.add(r)}return e.add(Z(new W(.22,.03,.04),X.pole,0,.26,t)),e.add(Z(new za(.012,.012,.56,5),X.pole,-.24,.28,-.24)),e.add(Z(new W(.16,.11,.012),X.banner,-.16,.49,-.24)),e}var Vp=new za(.05,.07,.16,6),Hp=new gs(.05,8,6),Up=new gs(.055,8,4,0,Math.PI*2,0,Math.PI/2),Wp=new za(.007,.007,.36,4),Gp=new Ba(.016,.05,4),Kp=new za(.06,.06,.014,8);function qp(){let e=new U;e.add(Z(Vp,X.tunic,0,.08,0)),e.add(Z(Hp,X.skin,0,.21,0)),e.add(Z(Up,X.helmet,0,.225,0)),e.add(Z(Wp,X.pole,.075,.18,.01)),e.add(Z(Gp,X.spear,.075,.385,.01));let t=Z(Kp,X.shield,-.065,.1,.03);t.rotation.z=Math.PI/2,e.add(t);let n=Z(new gs(.018,6,4),X.boss,-.075,.1,.03);return e.add(n),e}function Jp(){let e=new U,t=Z(new W(.11,.1,.26),X.wolf,0,.14,0);e.add(t),e.add(Z(new W(.09,.04,.2),X.wolfBelly,0,.09,0)),e.add(Z(new W(.1,.09,.1),X.wolf,0,.2,.16)),e.add(Z(new W(.05,.045,.08),X.wolfDark,0,.18,.24));for(let t of[-.03,.03])e.add(Z(new Ba(.018,.05,4),X.wolfDark,t,.27,.15)),e.add(Z(new W(.012,.012,.004),X.eye,t,.215,.212));for(let[t,n]of[[-.035,.09],[.035,.09],[-.035,-.09],[.035,-.09]])e.add(Z(new W(.03,.1,.03),X.wolfDark,t,.05,n));let n=Z(new Ba(.03,.14,5),X.wolf,0,.18,-.17);return n.rotation.x=-Math.PI/3,e.add(n),e}function Yp(){let e=new U;for(let[t,n,r]of[[0,.1,1.1],[-.2,-.08,.9],[.2,-.12,.95]]){let i=Jp();i.position.set(t,0,n),i.scale.setScalar(r),e.add(i)}return e}function Xp(){let e=new U,t=new Ui({color:0xff4a3d,transparent:!0,opacity:.85,depthWrite:!1}),n=new ta(new hs(.36,.46,32),t);n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n);let r=new Ui({color:0xff4a3d,transparent:!0,opacity:.18,depthWrite:!1}),i=new ta(new Ra(.46,32),r);return i.rotation.x=-Math.PI/2,i.position.y=.015,e.add(i),{group:e,setPulse(e){let r=1+.08*Math.sin(e*Math.PI*2);n.scale.set(r,r,1),t.opacity=.6+.35*Math.abs(Math.sin(e*Math.PI*2))}}}function Zp(){let e=new U,t=Z(new Ha(.34,0),X.rock,0,.1,-.05);t.scale.set(1.15,.7,1),e.add(t);let n=Z(new Ha(.18,0),X.rockLight,-.1,.3,-.1);e.add(n);for(let[t,n,r]of[[.28,-.2,.1],[-.3,.05,.12],[.22,.18,.08]])e.add(Z(new Ha(r,0),X.rockLight,t,r*.6,n));let r=Z(new Ra(.13,10,0,Math.PI),X.cave,0,.04,.27);r.rotation.x=-.25,e.add(r);for(let t of[-.04,.04])e.add(Z(new W(.022,.014,.004),X.eye,t,.1,.285));for(let[t,n,r]of[[-.18,.33,.4],[.16,.36,-.7],[.02,.4,1.2]]){let i=Z(new za(.012,.012,.12,4),X.bone,t,.012,n);i.rotation.z=Math.PI/2,i.rotation.y=r,e.add(i)}return e}function Qp(){let e=new U,t=Lp(6829140);for(let[n,r]of[[0,.19],[-.22,-.12],[.22,-.19]]){let i=new U;for(let e of[-1,1])i.add(Z(new W(.055,.1,.08),X.wolfDark,e*.05,.05,e*.025));i.add(Z(new za(.065,.126,.21,7),t,0,.18,0)),i.add(Z(new Ha(.116),t,0,.33,0)),i.add(Z(new W(.13,.08,.05),X.cave,0,.33,.08));for(let e of[-1,1])i.add(Z(new W(.03,.015,.01),X.eye,e*.03,.34,.108));if(i.add(Z(new za(.104,.085,.06,7),X.banner,0,.28,.023)),i.add(Z(new Ha(.076),X.stakeTip,-.09,.17,-.05)),n===0){i.add(Z(new za(.012,.012,.63,5),X.pole,.14,.33,0));for(let e of[.52,.6])i.add(Z(new W(.17,.06,.018),X.banner,.23,e,0))}i.position.set(n,0,r),e.add(i)}return e}function $p(){let e=new U;for(let t=0;t<4;t++){let n=new U;n.rotation.y=t*Math.PI/2;for(let e=-3;e<=3;e++){if(t===0&&e===0)continue;let r=e*.11;for(let t=0;t<3;t++)n.add(Z(new W(.109,.092,.11),(e+t)%2?X.rockLight:X.rock,r,.047+t*.094,.385));e%2&&n.add(Z(new W(.105,.078,.12),X.helmet,r,.32,.385))}e.add(n)}return e.add(Z(new W(.32,.07,.13),X.stake,0,.27,.385)),e.add(Z(new za(.014,.014,.65,6),X.pole,-.24,.325,-.24)),e.add(Z(new W(.21,.13,.014),X.banner,-.14,.57,-.24)),e}function em(){let e=new U;e.add(Z(new W(.84,.1,.62),X.rock,0,.05,-.08)),e.add(Z(new W(.78,.29,.56),X.stakeTip,0,.225,-.08));for(let t of[-1,1]){let n=Z(new W(.9,.055,.42),X.banner,0,.44,-.08+t*.166);n.rotation.x=t*.58,e.add(n);for(let n of[-.35,-.12,.12,.35])e.add(Z(new W(.042,.29,.045),X.pole,n,.22,-.08+t*.28));e.add(Z(new W(.11,.1,.02),X.cave,t*.23,.24,.2))}return e.add(Z(new W(.2,.26,.04),X.cave,0,.19,.205)),e.add(Z(new W(.29,.035,.06),X.boss,0,.325,.21)),e.add(Z(new W(.3,.05,.14),X.rockLight,0,.025,.29)),e.add(Z(new za(.012,.012,.29,5),X.pole,-.28,.66,-.08)),e.add(Z(new W(.22,.1,.014),X.boss,-.17,.75,-.08)),e}function tm(){let e=new U;for(let t of[-.21,.21])for(let n of[-.15,.15]){let r=Z(new za(.108,.108,.066,10),X.wolfDark,t,.108,n);r.rotation.z=Math.PI/2,e.add(r,Z(new Ha(.046),X.boss,t*1.12,.108,n))}for(let t=0;t<6;t++)e.add(Z(new W(.4-t*.018,.079,.46-t*.018),t%2?X.stake:X.pole,0,.19+t*.08,0));for(let t of[.23,.5,.66])e.add(Z(new W(.43,.04,.49),X.rockLight,0,t,0));for(let t of[-1,1])e.add(Z(new W(.09,.1,.48),X.stake,t*.16,.72,0)),e.add(Z(new W(.016,.26,.18),X.banner,t*.22,.52,0));return e.add(Z(new W(.15,.26,.018),X.banner,0,.52,.25)),e.add(Z(new ps(.064),X.boss,0,.52,.26)),e}function nm(){let e=new U;for(let t of[-1,1]){let n=Z(new W(.09,.43,.09),X.banner,0,.93,0);n.rotation.z=t*Math.PI/4,e.add(n)}return e}function rm(){let e=new U;for(let[t,n,r]of[[.07,.69,.14],[.44,.52,.63],[.78,.67,.13]])e.add(Z(new W(n,r,n),t===.44?X.rockLight:X.rock,0,t,0));e.add(Z(new W(.68,.038,.68),X.boss,0,.81,0));for(let t=0;t<4;t++){let n=new U;n.rotation.y=t*Math.PI/2,n.add(Z(new W(.062,.19,.015),X.cave,0,.57,.262));for(let e of[-.26,0])n.add(Z(new W(.14,.15,.14),X.helmet,e,.91,.26));t===0&&n.add(Z(new W(.17,.26,.025),X.pole,0,.26,.26)),e.add(n)}return e.add(Z(new za(.014,.014,.49,5),X.pole,-.12,1.05,0)),e.add(Z(new W(.29,.16,.018),X.banner,.02,1.2,0)),e.add(Z(new ps(.053),X.boss,.02,1.2,0)),e}function im(){let e=new U,t=new Ui({color:6352862});e.add(Z(new za(.34,.41,.14,8),X.rock,0,.07,0)),e.add(Z(new za(.25,.19,.3,6),X.rockLight,0,.29,0)),e.add(Z(new W(.38,.33,.32),X.rock,0,.6,0)),e.add(Z(new W(.43,.06,.37),X.boss,0,.73,0)),e.add(Z(new ps(.084),t,0,.78,.13));for(let n of[-1,1])e.add(Z(new Ha(.15),X.rockLight,n*.27,.4,0)),e.add(Z(new W(.105,.044,.025),t,n*.087,.61,.16));return e}var am=Object.keys(a);function om(e,t,n,r){let i=n=>r(e+a[n][0],t+a[n][1]),s=e=>e?.kind===`terrain`&&e.terrain===`water`,c=am.filter(e=>{let t=i(e);return e!==n&&t?.kind===`territory`&&t.content.type===`plain`&&t.content.river===o[e]});return c.length===0&&(c=am.filter(e=>e!==n&&s(i(e)))),{inflows:c,mouth:s(i(n))}}var sm=.32,cm=.006,lm=.014,um=.022,dm=-.08,fm=new hr(7236412),pm=new hr(3899320),mm=new hr(2975126),hm=new Os({vertexColors:!0,flatShading:!0,roughness:.35,metalness:.05}),gm=new Ui({color:0xdcecf8,transparent:!0,opacity:.55,depthWrite:!1}),_m;function vm(){if(_m)return _m;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=bm(7);t.lineCap=`round`;for(let e=0;e<9;e++){let e=8+n()*48,r=n()*64,i=8+n()*14;t.strokeStyle=`rgba(255,255,255,${.45+n()*.45})`,t.lineWidth=2+n()*2;for(let n of[0,-64])t.beginPath(),t.moveTo(e,r+n),t.lineTo(e,r+n+i),t.stroke()}let r=new Pa(e);return r.colorSpace=vt,r.wrapS=r.wrapT=te,_m=new Ui({map:r,color:0xe4f4ff,transparent:!0,opacity:.5,depthWrite:!1}),_m}function ym(e){_m?.map&&(_m.map.offset.y=-e*.45)}function bm(e){let t=Math.max(1,Math.floor(e))%0x7fffffff;return()=>((t=t*16807%0x7fffffff)-1)/0x7ffffffe}var xm=class{positions=[];uvs=[];colors=[];vertex(e,t,n,r,i,a){this.positions.push(e,t,n),this.uvs.push(r,i),this.colors.push(a.r,a.g,a.b)}ribbon(e,t,n,r,i,a){let o=e.map((n,r)=>{let i=e[Math.max(0,r-1)],a=e[Math.min(e.length-1,r+1)],o=new V(a.x-i.x,a.y-i.y).normalize();return new V(o.y,-o.x).multiplyScalar(t/2)});for(let t=0;t<e.length-1;t++){let[s,c]=[e[t],e[t+1]],[l,u]=[r+(i-r)*t/(e.length-1),r+(i-r)*(t+1)/(e.length-1)],d=[[s.x+o[t].x,s.y+o[t].y,0,l],[s.x-o[t].x,s.y-o[t].y,1,l],[c.x-o[t+1].x,c.y-o[t+1].y,1,u],[c.x+o[t+1].x,c.y+o[t+1].y,0,u]],f=(e,t,n)=>(t[1]-e[1])*(n[0]-e[0])-(t[0]-e[0])*(n[1]-e[1])>0;for(let[e,t,r]of[[0,1,2],[0,2,3]]){let i=f(d[e],d[t],d[r])?[e,t,r]:[e,r,t];for(let e of i)this.vertex(d[e][0],n,d[e][1],d[e][2],d[e][3],a)}}}disc(e,t,n,r,i,a=i){for(let o=0;o<12;o++){let s=o/12*Math.PI*2,c=(o+1)/12*Math.PI*2;this.vertex(e,n,t,.5,.5,a),this.vertex(e+Math.cos(c)*r,n,t+Math.sin(c)*r,.5,.5,i),this.vertex(e+Math.cos(s)*r,n,t+Math.sin(s)*r,.5,.5,i)}}wall(e,t,n,r,i,a,o,s){let c=[[e.x,n,e.y,0,a],[e.x,r,e.y,0,o],[t.x,r,t.y,1,o],[t.x,n,t.y,1,a]],l=[c[1][0]-c[0][0],c[1][1]-c[0][1],c[1][2]-c[0][2]],u=[c[2][0]-c[0][0],c[2][1]-c[0][1],c[2][2]-c[0][2]],d=l[1]*u[2]-l[2]*u[1],f=l[0]*u[1]-l[1]*u[0],p=d*i.x+f*i.y>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let e of p)this.vertex(c[e][0],c[e][1],c[e][2],c[e][3],c[e][4],s)}geometry(){let e=new di;return e.setAttribute(`position`,new $r(this.positions,3)),e.setAttribute(`uv`,new $r(this.uvs,2)),e.setAttribute(`color`,new $r(this.colors,3)),e.computeVertexNormals(),e}},Sm=e=>new V(a[e][0],a[e][1]),Cm=.5,wm=8;function Tm(e,t,n,r,i=new V){return Array.from({length:9},(a,o)=>{let s=o/wm,c=1-s,l=Math.sin(Math.PI*s)**2;return new V(c*c*c*e.x+3*c*c*s*t.x+3*c*s*s*n.x+s*s*s*r.x+i.x*l,c*c*c*e.y+3*c*c*s*t.y+3*c*s*s*n.y+s*s*s*r.y+i.y*l)})}function Em(e,t,n){let r=new xm,i=new xm,a=new xm,o=bm(n*7919+13),s=Sm(e),c=s.clone().multiplyScalar(Cm),l=(e,t,n)=>{r.ribbon(e,.48,cm,t,n,fm),r.ribbon(e,sm,lm,t,n,pm),i.ribbon(e,sm*.8,um,t,n,pm)};t.inflows.length===0&&(l(Tm(new V(0,0),s.clone().multiplyScalar(.15),s.clone().multiplyScalar(.35),c),.5,1),r.disc(0,0,cm,.448,fm),r.disc(0,0,lm,sm*1.15,pm,mm));for(let e of t.inflows){let t=Sm(e),n=t.clone().multiplyScalar(Cm),r=t.x===-s.x&&t.y===-s.y?new V(-s.y,s.x).multiplyScalar((o()-.5)*.36):new V;l(Tm(n,n.clone().multiplyScalar(.45),c.clone().multiplyScalar(.45),c,r),0,1)}if(t.mouth){let e=new V(-s.y,s.x).multiplyScalar(sm/2),t=c.clone().add(e),n=c.clone().sub(e);r.wall(t,n,lm,dm,s,1,1.1,pm),i.wall(t.clone().addScaledVector(s,.004),n.clone().addScaledVector(s,.004),lm,dm,s,1,1.1,pm);let o=s.clone().multiplyScalar(.64);a.disc(o.x,o.y,-.074,.13,pm)}let u=new U,d=new ta(r.geometry(),hm);d.receiveShadow=!0;let f=new ta(i.geometry(),vm());if(f.renderOrder=1,u.add(d,f),t.mouth){let e=new ta(a.geometry(),gm);e.renderOrder=1,u.add(e)}for(let e of u.children)e.userData.ownsGeometry=!0;return u}function Dm(e){return Math.max(1,Math.min(10,Math.floor(e)))}var Om=1.5,km=2.5,Am=.3;function jm(e){return e.den?e.den:{x:e.from.x+(e.from.x-e.target.x)*2,y:e.from.y+(e.from.y-e.target.y)*2}}function Mm(e){return{x:e.target.x+(e.from.x-e.target.x)*Am,y:e.target.y+(e.from.y-e.target.y)*Am}}var Nm=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),Pm=(e,t)=>Math.atan2(t.x-e.x,t.y-e.y);function Fm(e){let t=[jm(e),e.from,Mm(e)];return t.filter((e,n)=>n===0||Nm(e,t[n-1])>1e-6)}function Im(e){let t=Fm(e),n=0;for(let e=1;e<t.length;e++)n+=Nm(t[e-1],t[e]);return Math.max(km,n/Om)}function Lm(e,t){let n=0;for(let t=1;t<e.length;t++)n+=Nm(e[t-1],e[t]);let r=Math.min(1,Math.max(0,t))*n;for(let t=1;t<e.length;t++){let n=Nm(e[t-1],e[t]);if(r<=n||t===e.length-1){let i=n>0?Math.min(1,r/n):1;return{x:e[t-1].x+(e[t].x-e[t-1].x)*i,y:e[t-1].y+(e[t].y-e[t-1].y)*i,heading:Pm(e[t-1],e[t])}}r-=n}return{...e[0],heading:0}}function Rm(e,t){let n=Fm(e),r=Pm(e.from,e.target);if(e.fight!==void 0){let n=Mm(e),i=Math.max(0,Math.sin(t*7))*.12;return{x:n.x+Math.sin(r)*i,y:n.y+Math.cos(r)*i,heading:r,mode:`fight`}}let i=Im(e);if(e.arrivesIn<=i){let t=1-e.arrivesIn/i,r=Lm(n,(t<.15?t*t/.3:t-.075)/.925);return{x:r.x,y:r.y,heading:r.heading,mode:`run`}}let a=n[0],o=t*.9,s=.16;return{x:a.x+Math.cos(o)*s,y:a.y+Math.sin(o)*s,heading:Math.atan2(-Math.sin(o),Math.cos(o)),mode:`lurk`}}function zm(e,t,n){let r=Mm(e),i=Math.atan2(e.target.x-e.from.x,e.target.y-e.from.y),a=Math.min(Math.PI*.9,.5*Math.max(0,n-1)),o=i+(n>1?-a/2+a*t/(n-1):0),s=.3+.12*Math.floor(t/8);return{x:r.x+Math.sin(o)*s,y:r.y+Math.cos(o)*s}}function Bm(e,t,n){let r=t/Math.max(1,n)*Math.PI*2+.4,i=.42;return{x:e.x+Math.sin(r)*i,y:e.y+Math.cos(r)*i}}var Vm=new fs(.1,0),Hm=new hs(.85,1,48);function Um(e){let t=e;return()=>(t=t*16807%0x7fffffff,(t-1)/0x7ffffffe)}function Wm(e){let t=new U;e.add(t);let n=[],r=0;function i(e,i,a,o,s){let c=Um(++r*7919+13);for(let r=0;r<s.count;r++){let r=new ks({color:s.color,transparent:!0,opacity:s.opacity,depthWrite:!1,flatShading:!0}),l=new ta(Vm,r),u=c()*Math.PI*2,d=s.spread*(.4+c()*.6),f=Math.cos(u)*d,p=Math.sin(u)*d,m=s.rise*(.6+c()*.8),h=.6+c()*.6,g=s.seconds*(.7+c()*.5);l.position.set(e,i,a),l.rotation.set(c()*3,c()*3,0),t.add(l),n.push({object:l,start:o,seconds:g,step(t){let n=1-(1-t)*(1-t);l.position.set(e+f*n,i+.04+m*n,a+p*n),l.scale.setScalar(h*(1+s.grow*n)),r.opacity=s.opacity*(1-t)},dispose:()=>r.dispose()})}}return{dust(e,t,n,r){i(e,t,n,r,{count:3,color:0xb59a74,seconds:.7,spread:.22,rise:.12,grow:1.2,opacity:.7})},smoke(e,t,n,r){i(e,t,n,r,{count:12,color:7301734,seconds:1.8,spread:.55,rise:.7,grow:3,opacity:.85}),i(e,t,n,r,{count:6,color:9073752,seconds:.9,spread:.7,rise:.15,grow:1.5,opacity:.9})},ring(e,r,i,a,o){let s=new Ui({color:0xffd866,transparent:!0,opacity:.9,depthWrite:!1,side:2}),c=new ta(Hm,s);c.rotation.x=-Math.PI/2,c.position.set(e,r+.03,i),t.add(c),n.push({object:c,start:o,seconds:1.1,step(e){let t=1-(1-e)**3;c.scale.setScalar(.25+(a-.25)*t),s.opacity=.9*(1-e)},dispose:()=>s.dispose()})},update(e){for(let r=n.length-1;r>=0;r--){let i=n[r],a=(e-i.start)/i.seconds;a>=1?(t.remove(i.object),i.dispose(),n.splice(r,1)):i.step(Math.max(0,a))}}}}var Gm=e=>e===`fog`||e===`scouted`,Km=11,qm=.6,Jm=2.5,Ym=5,Xm=new H(1,1,1).normalize().multiplyScalar(40);function Zm(e,t,n){let r=new Jd({antialias:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=2,e.appendChild(r.domElement);let i=new _r;i.background=new hr(1053724);let a=new fc(-1,1,1,-1,.1,200),o=new H(t.townCenter.x,0,t.townCenter.y),s=()=>{a.position.copy(o).add(Xm),a.lookAt(o)};s(),i.add(new $s(0xdfeaff,3813926,.9));let c=new mc(0xfff1d6,2.2),l=new H((t.width-1)/2,0,(t.height-1)/2);c.position.copy(l).add(new H(-12,22,8)),c.target.position.copy(l),c.castShadow=!0,c.shadow.mapSize.set(2048,2048);let u=Math.max(t.width,t.height)*.8;Object.assign(c.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:1,far:80}),c.shadow.bias=-5e-4,i.add(c,c.target);let d=new U;i.add(d);let f=new Map,p,m=-1,h=(e,t,n,r=1)=>g(e,t,n,r)+((e.kind===`fog`||e.kind===`scouted`)&&e.den?`:den`:`guardian`in e&&e.guardian?`:guardian`:``),g=(e,t,n,r=1)=>e.kind===`terrain`?`terrain:${e.terrain}`:e.kind===`scouted`?`scouted:${n}:${e.content.type===`node`?e.content.resource+(e.content.rich?`:rich`:``):e.content.type}`:e.kind===`fog`?n?`fog:frontier${e.glint?`:glint`:``}`:`fog`:e.content.type===`node`?`node:${e.content.resource}${e.content.rich?`:rich`:``}:L${r}`:e.content.type===`townCenter`?`townCenter:${t}`:e.content.type===`plain`&&e.content.river?`plain:river:${e.content.river}`:e.content.type===`plain`&&e.content.scenery?`plain:${e.content.scenery}`:e.content.type,_=new U;i.add(_);let v=xf(t.width*t.height,new H((t.width-1)/2,0,(t.height-1)/2),Math.hypot(t.width,t.height));for(let[e,t]of Object.entries(v))t.mesh.userData.blockKind=e,_.add(t.mesh);let y=Array(t.width*t.height).fill(null),b=new Fn,x=(e,n)=>n*t.width+e,S=Object.fromEntries(Object.keys(v).map(e=>[e,[]])),C=new Map;function w(e,t){let n=v[e].mesh,r=S[e],i=C.get(t),a=r.length-1;i!==a&&(n.getMatrixAt(a,b),n.setMatrixAt(i,b),r[i]=r[a],C.set(r[i],i)),r.pop(),C.delete(t),n.count=r.length,n.instanceMatrix.needsUpdate=!0}function T(e,t,n,r=0){let i=x(e,t),a=y[i];if(a&&a!==n&&w(a,i),y[i]=n,!n)return;let o=v[n].mesh,s=C.get(i);(s===void 0||a!==n)&&(s=S[n].length,S[n].push(i),C.set(i,s),o.count=S[n].length),b.makeTranslation(e,v[n].baseY+r,t),o.setMatrixAt(s,b),o.instanceMatrix.needsUpdate=!0}let E=(e,t,n,r)=>n.kind===`terrain`?n.terrain===`water`?`water`:null:n.kind===`scouted`?r?`fogFrontier`:`fogScouted`:n.kind===`fog`?r?`fogFrontier`:`fog`:(e+t)%2==0?`grassAlt`:`grass`;function D(e,t,n,r,i,a=!1,o,s=1){let c=new U;if(c.position.set(e,0,t),c.userData.tile={x:e,y:t},T(e,t,E(e,t,n,i)),n.kind===`terrain`)return n.terrain===`mountain`&&c.add(yf(Sf(e*7+t*13))),c;if(`guardian`in n&&n.guardian){let e=yf(im());return e.position.y=-.12,c.add(e),c}if((n.kind===`scouted`||n.kind===`fog`)&&n.den){let e=yf(Zp());return e.position.y=-.12,c.add(e),c}if(n.kind===`scouted`){let e=n.content.type===`node`?rp(n.content.resource):n.content.type===`ruins`?Mf():null;if(e){let t=yf(If(e));t.position.y=-.12,c.add(t)}return n.content.type===`node`&&n.content.rich&&k(c,!0),c}return n.kind===`fog`?(n.glint&&M(c,e,t),c):(n.kind===`territory`&&(n.content.type===`plain`&&n.content.river&&o&&!a?c.add(Em(n.content.river,o,e*41+t*7)):n.content.type===`plain`&&n.content.scenery&&!a?c.add(yf(kp(n.content.scenery,e*41+t*7))):n.content.type===`townCenter`?c.add(yf(Cf(r))):n.content.type===`ruins`&&!a?c.add(yf(Mf())):n.content.type===`node`&&(c.add(yf(rp(n.content.resource,s))),n.content.rich&&k(c,!1))),c)}let O=new Set;function k(e,t){let n=Ff(t);O.add(n),e.add(n)}function A(){let e=ye.getElapsedTime();for(let t of O)t.parent?.parent?(t.rotation.y=e*1.6,t.position.y=Math.sin(e*2)*.04):O.delete(t)}let j=new Map,ee=!1;function M(e,t,n){let r=Pp(),i=(t*73856093^n*19349663)>>>0;j.set(e,{star:r.getObjectByName(`glint`),halo:r.getObjectByName(`halo`),order:i,turn:0}),ee=!0,e.add(r)}function N(){let e=ye.getElapsedTime();for(let e of j.keys())e.parent!==d&&(j.delete(e),ee=!0);ee&&=([...j.values()].sort((e,t)=>e.order-t.order).forEach((e,t)=>e.turn=t),!1);let t=Xd(j.size);for(let{star:n,halo:r,order:i,turn:a}of j.values()){let o=Zd(e,a,j.size,t),s=.5+.5*Math.sin(e*2.2+i%628/100);r.scale.setScalar(.42+s*.1+o*.25),n.scale.setScalar(.3+o*.45)}}let te=new U;i.add(te);let P=new Uint8Array(t.width*t.height),ne=Math.round(t.width*t.height/55),re=new H(.22,0,.09),ie=Array.from({length:ne},(e,n)=>{let{group:r,material:i}=Ip(n+1);return r.position.set(Math.random()*(t.width+6)-3,.75+n%3*.12,Math.random()*(t.height+6)-3),r.rotation.y=Math.random()*Math.PI,te.add(r),{group:r,material:i}}),ae=[-2.5,0,2.5].flatMap(e=>[-2.5,0,2.5].map(t=>[e,t])),oe=(e,n)=>e<0||n<0||e>=t.width||n>=t.height||P[x(e,n)]===1,se=0;function ce(){let e=ye.getElapsedTime(),n=Math.min(.1,e-se);se=e;let r=t.width+6,i=t.height+6;for(let{group:e,material:a}of ie){let o=e.position;o.addScaledVector(re,n),o.x>t.width+3&&(o.x-=r),o.z>t.height+3&&(o.z-=i),o.x<-3&&(o.x+=r),o.z<-3&&(o.z+=i);let s=ae.every(([e,t])=>oe(Math.round(o.x+e),Math.round(o.z+t)))?.22:0;a.opacity+=(s-a.opacity)*Math.min(1,n*2.5),e.visible=a.opacity>.01}}let le=new Map;function ue(){let e=ye.getElapsedTime();for(let[t,n]of le){let r=(e-n)/.28;if(r>=1||!t.parent){t.scale.set(1,1,1),le.delete(t);continue}let i=Math.sin(r*Math.PI);t.scale.set(1+.16*i,1-.14*i,1+.16*i)}}let de=new Map;function fe(){let e=ye.getElapsedTime();for(let[t,n]of de){let r=Math.min(1,(e-n)/.45),i=1-(1-r)**3,a=r>=1?0:-.35*(1-i)+Math.sin(r*Math.PI)*.04;t.position.y=a;let{x:o,y:s}=t.userData.tile;T(o,s,y[x(o,s)],a),r>=1&&de.delete(t)}}function pe(e){let t=e.age().current.index,n=e.tiles(),r=new Set(n.filter(e=>e.view.kind===`territory`).map(e=>`${e.x},${e.y}`)),i=(e,t)=>r.has(`${e+1},${t}`)||r.has(`${e-1},${t}`)||r.has(`${e},${t+1}`)||r.has(`${e},${t-1}`),a=Array(e.width*e.height);for(let{x:e,y:t,view:r}of n)a[x(e,t)]=r;let o=(t,n)=>t<0||n<0||t>=e.width||n>=e.height?void 0:a[x(t,n)];for(let{x:r,y:a,view:s}of n){let n=`${r},${a}`,c=(s.kind===`fog`||s.kind===`scouted`)&&i(r,a);P[x(r,a)]=+(s.kind===`fog`&&!c);let l=s.kind===`territory`&&(s.content.type===`ruins`||s.content.type===`plain`&&(!!s.content.scenery||!!s.content.river))&&e.building({x:r,y:a})!==void 0,u=s.kind===`territory`&&s.content.type===`plain`&&s.content.river?om(r,a,s.content.river,o):void 0,p=s.kind===`territory`&&s.content.type===`node`?Dm(e.node({x:r,y:a})?.level??1):1,m=h(s,t,c,p)+(l?`:built`:``)+(u?`:${u.inflows.join(``)}:${u.mouth}`:``),g=f.get(n);if(g?.signature===m)continue;g&&(d.remove(g.group),bf(g.group));let _=D(r,a,s,t,c,l,u,p);g&&g.signature.split(`:L`)[0]===m.split(`:L`)[0]&&g.signature!==m&&le.set(_,ye.getElapsedTime()),(g?.signature.startsWith(`fog`)||g?.signature.startsWith(`scouted`))&&s.kind===`territory`&&(_.position.y=-.35,T(r,a,y[x(r,a)],-.35),de.set(_,ye.getElapsedTime())),d.add(_),f.set(n,{signature:m,group:_})}}let me=new U;i.add(me);let he=new Map,F=new Set,ge=.36;function _e(e,t){switch(e.task.type){case`walkingToNode`:case`harvesting`:return e.task.node;case`building`:return e.task.site;case`soldier`:return e.task.post;default:return t}}function ve(e,t){let n=_e(e,t),r=e.id*2.39996,i=Math.max(0,1-Math.hypot(e.x-n.x,e.y-n.y)/.6),a=e.task.type===`soldier`?ge*.55:ge;return{x:e.x+Math.cos(r)*a*i,y:e.y+Math.sin(r)*a*i}}let ye=new Fc,be=new Map,xe=0;function Se(e,t){let n=new Map,r=e.combat().raid,i=Ie&&t-Ie.start<Pe?Ie:null;if(r?.fight===void 0&&!i)return n;let a=e.workers().filter(e=>e.task.type===`soldier`&&e.task.drill<=1e-6&&e.x===e.task.post.x&&e.y===e.task.post.y);return a.forEach((e,t)=>{r?.fight===void 0?i&&n.set(e.id,{slot:Bm(i.den,t,a.length),face:i.den}):n.set(e.id,{slot:zm(r,t,a.length),face:Mm(r)})}),n}function Ce(e,t,n){return Gm(e.tile(Math.round(t),Math.round(n))?.kind)?Ae:0}function we(e){let t=new Set,n=ye.getElapsedTime(),r=Math.min(.1,Math.max(0,n-xe));xe=n;let i=Se(e,n);for(let a of e.workers()){t.add(a.id);let o=he.get(a.id),s=a.task.type===`soldier`;o&&s!==F.has(a.id)&&(me.remove(o),bf(o),o=void 0),o||(o=yf(s?qp():bp()),s?F.add(a.id):F.delete(a.id),o.rotation.order=`YXZ`,he.set(a.id,o),me.add(o));let{x:c,y:l}=ve(a,e.townCenter),u=c-o.position.x,d=l-o.position.z,f=a.id*1.7,p=0,m=0,h=_e(a,e.townCenter);a.task.type===`harvesting`||a.task.type===`building`&&a.x===h.x&&a.y===h.y?(o.rotation.y=Math.atan2(h.x-c,h.y-l),m=Math.max(0,Math.sin(n*(a.task.type===`building`?8:5)+f))*.45):s&&a.x===h.x&&a.y===h.y?(o.rotation.y=0,p=a.task.type===`soldier`&&a.task.drill>0?Math.abs(Math.sin(n*6+f))*.03:0):a.task.type!==`idle`&&(u*u+d*d>1e-6&&(o.rotation.y=Math.atan2(u,d)),p=Math.abs(Math.sin(n*11+f))*.04);let g=i.get(a.id),_=s?be.get(a.id):void 0;if(s&&(g||_)){let t=g?.slot??{x:c,y:l},i=g?`${t.x.toFixed(2)},${t.y.toFixed(2)}`:`home`,s=_??{x:o.position.x,y:o.position.z,speed:0,dest:``},u=Math.hypot(t.x-s.x,t.y-s.y);s.dest!==i&&(s.dest=i,s.speed=Math.max(2.5,u/(g?1.4:1.8)));let d=s.speed*r;u<=d||u<1e-4?(s.x=t.x,s.y=t.y):(s.x+=(t.x-s.x)/u*d,s.y+=(t.y-s.y)/u*d,o.rotation.y=Math.atan2(t.x-s.x,t.y-s.y));let p=u<=d||u<1e-4;!g&&p?be.delete(a.id):be.set(a.id,s);let m=Math.abs(Math.sin(n*13+f))*.05,h=0;g&&p&&(o.rotation.y=Math.atan2(g.face.x-s.x,g.face.y-s.y),h=Math.max(0,Math.sin(n*9+f))*.5,m=0),o.rotation.x=h,o.position.set(s.x,Ce(e,s.x,s.y)+m,s.y)}else o.rotation.x=m,o.position.set(c,p,l)}for(let e of be.keys())t.has(e)||be.delete(e);for(let[e,n]of he)t.has(e)||(me.remove(n),bf(n),he.delete(e),F.delete(e))}let Te=new U;i.add(Te);let Ee=Wm(i),De=null,Oe=null,ke=t.combat().lastBattle?.id??0,Ae=-.12;function je(){De&&=(Te.remove(De.marker.group),bf(De.marker.group),null)}function Me(){Oe&&=(Te.remove(Oe.pack),bf(Oe.pack),null)}function Ne(e){let t=ye.getElapsedTime(),n=e.combat(),r=n.raid,i=n.lastBattle;if(i&&i.id!==ke&&(ke=i.id,De)){Me(),Oe={pack:De.pack,start:t,won:i.won,from:i.from,target:i.target,scale:De.scale};let e=Mm(i);Ee.dust(e.x,0,e.y,t),De.pack=new U,je()}let a=r?`${r.milestone??0}:${r.enemy}:${r.from.x},${r.from.y}>${r.target.x},${r.target.y}`:``;if(De&&De.key!==a&&(Te.remove(De.pack),bf(De.pack),je()),I(e,t),!r)return;if(!De){let e=Xp();e.group.position.set(r.target.x,0,r.target.y);let t=yf(r.enemy===`siege`?tm():r.enemy===`raiders`?Qp():Yp()),n=r.milestone?1.9:1.5;t.scale.setScalar(n),Te.add(e.group,t),De={key:a,marker:e,pack:t,scale:n,heading:0,fighting:!1,dustAt:0}}De.marker.setPulse(t*(r.fight===void 0?.8:2.4)%1);let o=Rm(r,t),s=De.pack,c=Ce(e,o.x,o.y),l=o.mode===`run`?Math.abs(Math.sin(t*14))*.05:o.mode===`fight`?Math.abs(Math.sin(t*7))*.04:Math.abs(Math.sin(t*5))*.01;if(s.position.set(o.x,c+l,o.y),s.rotation.y=o.heading,o.mode===`fight`&&(De.fighting||(De.fighting=!0,Re(.05,.25)),t-De.dustAt>.3)){De.dustAt=t;let e=Mm(r),n=Math.sin(t*17.3);Ee.dust(e.x+n*.2,0,e.y+Math.cos(t*11.1)*.2,t)}}function I(e,t){if(!Oe)return;let n=(t-Oe.start)/2.2;if(n>=1){Me();return}let{from:r,target:i,pack:a}=Oe,o=Mm({from:r,target:i}),s=jm({from:r,target:i}),c,l,u;if(!Oe.won&&n<.25){let e=n/.25;c=o.x+(i.x-o.x)*e,l=o.y+(i.y-o.y)*e,u=Math.atan2(i.x-r.x,i.y-r.y)}else{let e=Oe.won?n:(n-.25)/.75,t=Oe.won?o:i;c=t.x+(s.x-t.x)*e,l=t.y+(s.y-t.y)*e,u=Math.atan2(s.x-t.x,s.y-t.y)}a.position.set(c,Ce(e,c,l)+Math.abs(Math.sin(t*16))*.05,l),a.rotation.y=u,a.scale.setScalar(Oe.scale*Math.min(1,(1-n)/.35))}let Pe=3.6,Fe=1.9,Ie=null;function L(){Ie&&=(Te.remove(Ie.ghost),bf(Ie.ghost),null)}function Le(e){if(!Ie)return;let{ghost:t,den:n}=Ie,r=e-Ie.start;if(r>=Pe){L();return}if(r<Fe){let n=Math.max(0,(r-.9)/.9999999999999999)*.06;t.rotation.set(Math.sin(e*40)*n,0,Math.cos(e*37)*n);return}Ie.fell||(Ie.fell=!0,Ee.smoke(n.x,-.06999999999999999,n.y,e),Re(.09,.4));let i=Math.min(1,(r-Fe)/.5),a=Math.max(0,(r-3.1)/.5);if(t.rotation.set(.25*i,0,-.15*i),t.scale.set(1+.25*i,Math.max(.02,(1-.8*i)*(1-a)),1+.25*i),t.position.y=Ae-.06*i,r-Fe>.3&&!t.userData.ringed){t.userData.ringed=!0,Ee.ring(n.x,Ae,n.y,1.7,e);for(let t=-1;t<=1;t++)for(let r=-1;r<=1;r++){let i=f.get(`${n.x+r},${n.y+t}`);i&&le.set(i.group,e)}}}let R=null;function Re(e,t){window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||(R={start:ye.getElapsedTime(),amp:e,seconds:t})}function ze(){if(!R)return;let e=(ye.getElapsedTime()-R.start)/R.seconds;if(s(),e>=1)R=null;else{let t=R.amp*(1-e)*(1-e),n=ye.getElapsedTime();a.position.x+=Math.sin(n*71)*t,a.position.y+=Math.sin(n*53+1)*t*.6,a.position.z+=Math.cos(n*67)*t}a.updateMatrixWorld()}let Be=new U;i.add(Be);let Ve=new Map,He={tent:Ef,house:Tf,farm:Lf,lumberCamp:Df,mill:Of,miningCamp:Rf,market:zf,watchtower:Nf,palisade:Bp,barracks:em,tower:rm,storehouse:kf,manor:Af,wonder:jf};function Ue(e){let t=new Set;for(let n of e.buildings()){let r=`${n.x},${n.y}`;t.add(r);let i=n.stoneWall?2:n.finished&&n.type===`farm`?Dm(e.node(n)?.level??1):1,a=`${n.type}:${n.finished}:${!!n.damaged}:L${i}`,o=Ve.get(r);if(o?.signature!==a){let e=!!o&&o.signature.split(`:L`)[0]===a.split(`:L`)[0];if(o&&(Be.remove(o.group),bf(o.group)),n.finished)o={signature:a,group:yf(n.stoneWall?$p():n.type===`farm`?Lf(i):He[n.type]())};else if(n.type===`wonder`){let e=jf();o={signature:a,group:e,setProgress:t=>e.scale.set(1,Math.max(.04,t),1)}}else{let e=Zf();o={signature:a,group:e.group,setProgress:e.setProgress}}n.damaged&&o.group.add(nm()),o.group.position.set(n.x,0,n.y),Be.add(o.group),e&&le.set(o.group,ye.getElapsedTime()),Ve.set(r,o)}o.setProgress?.(n.progress);let s=o.group.getObjectByName(`sails`);s&&(s.rotation.z=ye.getElapsedTime()*1.2)}for(let[e,n]of Ve)t.has(e)||(Be.remove(n.group),bf(n.group),Ve.delete(e))}let We=xp();i.add(We);let Ge=xp({color:0xffffff,lineOpacity:.45,glowOpacity:.07});i.add(Ge);let Ke=[];function qe(e,t){for(;Ke.length<t.length;){let e=xp({color:0xffd54f,lineOpacity:.9,glowOpacity:.34});i.add(e),Ke.push(e)}Ke.forEach((n,r)=>{let i=t[r];n.visible=!!i,i&&Sp(n,i.x,i.y,Gm(e.tile(i.x,i.y)?.kind))})}let Je=null;function Ye(){let t=e.clientWidth,n=e.clientHeight;r.setSize(t,n);let i=t/n;a.left=-11*i/2,a.right=Km*i/2,a.top=Km/2,a.bottom=-5.5,a.updateProjectionMatrix()}Ye(),new ResizeObserver(Ye).observe(e);let Xe=r.domElement,Ze=new Mc,Qe=new yi(new H(0,1,0),0);function $e(e){let t=Xe.getBoundingClientRect();return new V((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}function et(e){return Ze.setFromCamera($e(e),a),Ze.ray.intersectPlane(Qe,new H)}let tt=null,nt=null,rt=e=>e.shiftKey||e.ctrlKey||e.metaKey,it=null,at=0;function ot(){let e=ye.getElapsedTime(),t=Math.min(e-at,.1);at=e,it&&(o.lerp(it,1-Math.exp(-t*8)),o.distanceTo(it)<.01&&(o.copy(it),it=null),s(),a.updateMatrixWorld())}Xe.addEventListener(`pointerdown`,e=>{if(e.button!==0)return;if(it=null,n.onPlanTile&&rt(e)){let t=st(e);if(!t)return;nt={pointerId:e.pointerId,start:t,last:t,painting:!1},Xe.setPointerCapture(e.pointerId);return}let t=et(e);t&&(tt={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,anchor:t,moved:!1},Xe.setPointerCapture(e.pointerId))}),Xe.addEventListener(`pointerleave`,()=>{tt||(Je=null)}),Xe.addEventListener(`pointermove`,e=>{if(nt&&e.pointerId===nt.pointerId){let t=st(e);if(Je=t,!t||t.x===nt.last.x&&t.y===nt.last.y)return;nt.painting||n.onPlanTile?.(nt.start,`add`),nt.painting=!0,nt.last=t,n.onPlanTile?.(t,`add`);return}if(tt||(Je=st(e)),!tt||e.pointerId!==tt.pointerId||(Je=null,!tt.moved&&Math.hypot(e.clientX-tt.startX,e.clientY-tt.startY)<Ym))return;tt.moved=!0,Xe.style.cursor=`grabbing`;let r=et(e);r&&(o.add(tt.anchor.clone().sub(r)),o.x=un.clamp(o.x,0,t.width-1),o.z=un.clamp(o.z,0,t.height-1),s(),a.updateMatrixWorld())}),Xe.addEventListener(`pointerup`,e=>{if(nt&&e.pointerId===nt.pointerId){nt.painting||n.onPlanTile?.(nt.start,`toggle`),nt=null;return}if(!tt||e.pointerId!==tt.pointerId)return;let t=!tt.moved;tt=null,Xe.style.cursor=``,t&&lt(e)}),Xe.addEventListener(`pointercancel`,()=>{tt=null,nt=null,Xe.style.cursor=``});function st(e){Ze.setFromCamera($e(e),a);for(let e of Ze.intersectObjects([...d.children,..._.children],!0)){let n=e.object.userData.blockKind;if(n&&e.instanceId!==void 0){let r=S[n][e.instanceId];return{x:r%t.width,y:Math.floor(r/t.width)}}let r=e.object;for(;r&&!r.userData.tile;)r=r.parent;if(r)return r.userData.tile}return null}let ct=null;Xe.addEventListener(`contextmenu`,e=>{if(!n.onInspect||e.button!==2||(e.preventDefault(),nt))return;ct=null,it=null;let t=st(e);t&&n.onInspect(t)});function lt(e){let t=st(e);if(!t){ct=null,n.onEmptyClick?.();return}let r={x:e.clientX,y:e.clientY};n.onTileClick(t,r);let i=performance.now(),a=!!ct&&ct.x===t.x&&ct.y===t.y&&i-ct.at<400&&Math.hypot(e.clientX-ct.clientX,e.clientY-ct.clientY)<12;ct=a?null:{...t,at:i,clientX:e.clientX,clientY:e.clientY},a&&n.onTileDoubleClick?.(t,r)}return Xe.addEventListener(`pointerleave`,()=>Je=null),Xe.addEventListener(`wheel`,e=>{e.preventDefault(),a.zoom=un.clamp(a.zoom*Math.exp(-e.deltaY*.0015),qm,Jm),a.updateProjectionMatrix()},{passive:!1}),{hovered(){return Je},drawCalls(){return r.info.render.calls},pulse(e){let t=f.get(`${e.x},${e.y}`);t&&le.set(t.group,ye.getElapsedTime())},focus(e){it=new H(e.x,0,e.y),at=ye.getElapsedTime()},gliding(){return it!==null},stormDen(e){L();let t=yf(Zp());return t.position.set(e.x,Ae,e.y),Te.add(t),Ie={den:{...e},start:ye.getElapsedTime(),ghost:t,fell:!1},Fe},project(e,t=0){let n=new H(e.x,t,e.y).project(a),r=Xe.getBoundingClientRect();return{x:r.left+(n.x+1)/2*r.width,y:r.top+(1-n.y)/2*r.height}},render(e,t,n=[]){(p!==e||m!==e.mapRevision)&&(pe(e),p=e,m=e.mapRevision),fe(),A(),N(),ff(ye.getElapsedTime()),ce(),ym(ye.getElapsedTime()),ue(),we(e),Ue(e),Ne(e),Le(ye.getElapsedTime()),Ee.update(ye.getElapsedTime()),t?(We.visible=!0,Sp(We,t.x,t.y,Gm(e.tile(t.x,t.y)?.kind))):We.visible=!1,qe(e,n);let o=Je&&!(t&&Je.x===t.x&&Je.y===t.y);Ge.visible=!!o,Je&&o&&Sp(Ge,Je.x,Je.y,Gm(e.tile(Je.x,Je.y)?.kind)),ot(),ze(),r.render(i,a)}}}var Qm=(e,t)=>`<path fill="#${e}" d="${t}"/>`,$m=e=>Qm(`a96339`,e),eh=e=>Qm(`ffcf72`,e),th=e=>Qm(`c5e1e7`,e),nh=e=>Qm(`413039`,e),rh=e=>Qm(`ed7350`,e),ih=(e,t)=>`<g transform="${e}">${t}</g>`,ah=(e,t,n)=>Qm(t,`M3 29 13 12 31 8 45 25 37 39 12 41Z`)+Qm(e,`M3 29 13 12 31 8 24 24Z`)+Qm(n,`M24 24 31 8 45 25 37 39 12 41Z`),oh=ah(`eef7ff`,`a6bacb`,`70859e`),sh=ah(`fff5ad`,`ffcf44`,`dc8426`),ch=$m(`M3 29 32 9 43 13 46 23 17 43Z`)+eh(`M3 29 14 30 19 38 15 44 5 42 1 35Z`)+$m(`M6 32 12 33 14 39 8 39Z`)+Qm(`754330`,`M19 38 46 18 46 24 16 44Z`),lh=Qm(`e74550`,`M4 22 14 16 24 22 23 34 12 39 3 32Z`)+Qm(`ff9a82`,`M4 22 14 16 12 25 3 28Z`),uh=lh+ih(`translate(20 -4)`,lh)+ih(`translate(10 6)`,lh)+Qm(`92ca60`,`M24 21 6 12 5 4 20 8 24 17 30 5 44 3 39 13Z`),dh=eh(`M6 23H42V40H6Z`)+$m(`M29 23H42V40H29Z`)+rh(`M1 26 17 7H33L47 26Z`)+Qm(`ad4140`,`M17 7H33L47 26H32Z`)+nh(`M13 40V29H22V40ZM33 29H38V35H33Z`),fh=th(`M12 41 16 15H32L36 41Z`)+nh(`M21 19H27V30H21Z`)+rh(`M4 16 24 2 44 16Z`),ph=$m(`M3 41 31 10 36 15 8 46Z`)+th(`M10 4 25 5 39 13 46 34 31 18Z`),mh=`<circle cx="24" cy="24" r="16" fill="none" stroke="#ffcd65" stroke-width="5"/>`+eh(`M21 7H27V41H21ZM7 21H41V27H7Z`),hh=e=>ih(`translate(14 16) scale(.7)`,e)+ph,gh=th(`M5 23H43V33L38 30 34 35 29 30 24 35 19 30 14 35 9 30 5 34Z`),_h=e=>Qm(e,`M3 44V14L7 6 11 14V44ZM14 44V10L18 2 22 10V44ZM26 44V10L30 2 34 10V44ZM37 44V14L41 6 45 14V44Z`),vh=Qm(`a96339`,`M8 8H40V24Q40 38 24 46Q8 38 8 24Z`)+Qm(`754330`,`M24 8H40V24Q40 38 24 46Z`)+Qm(`ffcf44`,`M19 22H29V32H19Z`),yh=eh(`M8 44V3H12V44Z`)+rh(`M12 4H44L35 14 44 24H12Z`),bh={food:uh,wood:ch,stone:oh,gold:sh,tent:eh(`M2 41 22 5 46 41Z`)+$m(`M22 5 46 41H31Z`)+nh(`M12 41 21 21 25 41Z`),house:dh,townCenter:ih(`translate(16) scale(.65)`,yh)+ih(`translate(1 10) scale(.94 .86)`,dh),farm:Qm(`99bd50`,`M1 31 25 17 47 30 23 45Z`)+eh(`M6 33 29 20 33 22 10 36ZM16 39 39 26 43 28 20 42Z`)+ih(`scale(.65)`,dh),lumberCamp:dh+ih(`translate(16 16) scale(.7)`,ch),miningCamp:nh(`M7 41V12H41V41Z`)+$m(`M4 41 9 8H39L44 41H36L32 15H16L12 41Z`)+ih(`translate(12 18) scale(.6)`,oh),mill:fh+ih(`translate(0 -5) rotate(45 24 24)`,eh(`M20 4H28V44H20ZM4 20H44V28H4Z`)+nh(`M21 21H27V27H21Z`)),market:$m(`M6 40V16H10V31H38V16H42V40Z`)+rh(`M2 22 9 7H39L46 22Z`)+eh(`M11 22 15 7H21L19 22ZM29 22 27 7H33L37 22Z`),watchtower:fh+$m(`M7 29H41V34H7Z`),palisade:_h(`a96339`)+Qm(`754330`,`M3 30H45V34H3Z`)+Qm(`e74550`,`M18 44V30H30V44Z`),soldier:th(`M14 16Q14 4 24 4Q34 4 34 16Z`)+Qm(`ffcd9a`,`M17 16H31V24H17Z`)+Qm(`e74550`,`M8 44 11 30 18 26H30L37 30 40 44Z`)+$m(`M41 2H44V46H41Z`)+th(`M39 0H46L42.5 8Z`)+ih(`translate(2 22) scale(.5)`,vh),tower:th(`M6 4H14V11H20V4H28V11H34V4H42V17L37 22 41 44H7L11 22 6 17Z`)+Qm(`58677c`,`M24 18H41L37 22 41 44H24Z`)+nh(`M15 24H19V33H15ZM28 24H32V33H28Z`)+eh(`M7 15H41V19H7Z`),guardian:th(`M5 9 24 2 43 9 40 36 24 46 8 36Z`)+nh(`M10 18 24 22 38 18 34 31 24 37 14 31Z`)+Qm(`60efde`,`M12 21 21 24V28L15 26ZM36 21 27 24V28L33 26Z`)+eh(`M19 11 24 5 29 11 24 18Z`),siege:$m(`M8 40 13 12H35L40 40Z`)+th(`M7 7H15V12H21V7H27V12H33V7H41V18H7Z`)+Qm(`ba392c`,`M16 18H32V32L24 39 16 32Z`)+eh(`M20 25 24 20 28 25 24 30Z`),repair:$m(`M6 39 29 13 35 19 12 45Z`)+th(`M18 9 26 2 45 21 38 28Z`)+eh(`M3 8H9V2H13V8H19V12H13V18H9V12H3Z`),stoneWall:Qm(`b9c4ce`,`M3 9H12V16H20V9H28V16H36V9H45V41H3Z`)+Qm(`647587`,`M3 22H45V25H3ZM3 32H45V35H3ZM13 24H16V34H13ZM32 24H35V34H32ZM23 34H26V41H23Z`),barracks:Qm(`ad784b`,`M5 23H43V42H5Z`)+Qm(`b8322a`,`M1 25 12 10H36L47 25Z`)+Qm(`583a32`,`M18 42V29H30V42ZM8 29H14V35H8ZM34 29H40V35H34Z`)+Qm(`ffd36a`,`M23 4H38L33 8 38 12H25V18H23Z`),raiders:Qm(`683454`,`M3 42 9 17 24 3 39 17 45 42 24 36Z`)+Qm(`321d34`,`M10 24 24 13 38 24 33 38 15 38Z`)+Qm(`ffca58`,`M13 23 22 26V29L14 27ZM35 23 26 26V29L34 27Z`)+Qm(`cf5445`,`M10 30 24 34 38 30 24 46Z`),wolves:Qm(`8b8f96`,`M6 44 4 24 10 4 18 16H30L38 4 44 24 42 44 24 38Z`)+Qm(`5f636a`,`M24 38 42 44 44 24 38 4 30 16H24Z`)+Qm(`ffcf44`,`M14 24H19V28H14ZM29 24H34V28H29Z`)+nh(`M20 34H28L24 40Z`),defence:vh,den:Qm(`5f636a`,`M2 44Q6 14 24 10Q42 14 46 44Z`)+Qm(`8b8f96`,`M2 44Q6 14 24 10V44Z`)+nh(`M14 44Q16 26 24 25Q32 26 34 44Z`)+Qm(`ffcf44`,`M19 34H22V37H19ZM26 34H29V37H26Z`)+eh(`M36 40 44 36 45 38 37 42Z`),storehouse:dh+$m(`M7 28H28V41H7Z`)+eh(`M7 28H12L28 39V42H23L7 31Z`),manor:ih(`scale(.65 1)`,fh)+ih(`translate(17) scale(.65 1)`,fh)+ih(`translate(7 13) scale(.7)`,dh),wonder:eh(`M2 43V37H8V32H14L20 9 24 2 28 9 34 32H40V37H46V43Z`)+$m(`M24 2 28 9 34 32H24Z`),baskets:mh+$m(`M3 20H45L38 42H10Z`)+eh(`M5 24H43L42 28H6ZM8 33H40L39 37H9Z`),axes:$m(`M4 41 33 5 38 9 9 46Z`)+th(`M17 7 39 12 46 23 33 28 23 15 13 13Z`),pickaxes:ih(`translate(48) scale(-1 1)`,ph)+ph,bowSaw:$m(`M4 25 10 7H38L44 25H39L34 12H14L9 25Z`)+gh,heavyPlow:ih(`translate(0 20) scale(.55)`,mh)+$m(`M4 6H13L32 32H44V37H28Z`)+th(`M24 32 46 24 38 44Z`),stoneMining:hh(oh),goldMining:hh(sh),twoManSaw:ih(`rotate(-24 24 24)`,gh+$m(`M2 12H8V37H2ZM40 12H46V37H40Z`)),cropRotation:ih(`translate(9 10) scale(.6)`,uh)+eh(`M2 26Q1 4 24 3V0L35 7 24 14V10Q10 10 2 26ZM46 22Q47 44 24 45V48L13 41 24 34V38Q38 38 46 22Z`),shaftMining:nh(`M5 4H43V44H5Z`)+eh(`M11 3H16V45H11ZM32 3H37V45H32ZM16 10H32V15H16ZM16 22H32V27H16ZM16 34H32V39H16Z`),guilds:mh+ih(`translate(11 9) scale(.56)`,dh),aqueducts:th(`M2 11H46V41H40V26Q34 14 27 26V41H21V26Q14 14 8 26V41H2Z`)+Qm(`53bcec`,`M2 6H46V12H2Z`),stoneRoads:th(`M18 5H30L33 14H15ZM14 17H34L37 26H11ZM10 29H38L44 43H4Z`),timberShoring:$m(`M4 43V6H44V43H37V24L26 13H22L11 24V43Z`)+eh(`M1 5H47V11H1Z`),hire:eh(`M15 9 24 4 33 9V19L24 25 15 19Z`)+Qm(`70bde3`,`M4 43 8 30 19 25 24 31 29 25 40 30 44 43Z`),expand:yh,build:$m(`M4 40 29 10 35 16 10 46Z`)+th(`M17 9 24 2 46 21 39 29Z`),gather:ih(`translate(7 -2) scale(.7)`,uh)+eh(`M2 26 19 33 45 24 40 34 18 43 2 37Z`),improve:eh(`M3 25 24 3 45 25H33V43H15V25Z`),lock:th(`M10 24V15A14 14 0 0 1 38 15V24H32V15A8 8 0 0 0 16 15V24Z`)+eh(`M5 20H43V44H5Z`)+nh(`M21 27H27V37H21Z`)};function Q(e){return`<svg class="glyph" aria-hidden="true" viewBox="0 0 48 48">${bh[e]??bh.improve}</svg>`}function xh(e,t){let n=document.createElement(`div`);n.className=`command-tip`,n.hidden=!0,e.after(n);let r=e=>e?.closest(`.command`),i=()=>{n.hidden=!0};function a(t){let r=document.getElementById(t.getAttribute(`aria-describedby`));if(!r)return i();n.innerHTML=r.innerHTML,n.hidden=!1;let a=t.getBoundingClientRect();n.style.left=Math.max(6,e.getBoundingClientRect().left-n.offsetWidth-8)+`px`,n.style.top=Math.max(6,Math.min(innerHeight-n.offsetHeight-6,a.top))+`px`}return e.addEventListener(`pointerover`,e=>{if(e.pointerType!==`mouse`)return;let t=r(e.target);t?a(t):i()}),e.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&i()}),e.addEventListener(`focusin`,e=>{let t=r(e.target);t?.matches(`:focus-visible`)&&a(t)}),e.addEventListener(`focusout`,i),e.addEventListener(`scroll`,i),document.addEventListener(`pointerdown`,i,!0),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&i()}),e.addEventListener(`contextmenu`,e=>{r(e.target)&&e.preventDefault()}),e.addEventListener(`pointerdown`,e=>{let n=r(e.target);if(!n||e.pointerType===`mouse`||!e.isPrimary)return;let i=()=>r(document.elementFromPoint(e.clientX,e.clientY)),o=!1,s=window.setTimeout(()=>{o=!0;let e=i();e&&e.dataset.action===n.dataset.action&&a(e)},450),c=new AbortController,l=r=>{if(r.pointerId!==e.pointerId)return;clearTimeout(s),c.abort();let a=i();!o&&r.type===`pointerup`&&a&&a.dataset.action===n.dataset.action&&t(a)};for(let t of[`pointerup`,`pointercancel`,`pointermove`])document.addEventListener(t,n=>{(t!==`pointermove`||Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY)>10)&&l(n)},{signal:c.signal})}),i}var Sh={settlement:`Settlement Age`,village:`Village Age`,town:`Town Age`,city:`City Age`},Ch={settlement:`Settlement`,village:`Village`,town:`Town`,city:`City`},wh={food:`Food`,wood:`Wood`,stone:`Stone`,gold:`Gold`},Th={baskets:`Baskets`,axes:`Axes`,pickaxes:`Pickaxes`,bowSaw:`Bow Saw`,heavyPlow:`Heavy Plow`,stoneMining:`Stone Mining`,goldMining:`Gold Mining`,twoManSaw:`Two-Man Saw`,cropRotation:`Crop Rotation`,shaftMining:`Shaft Mining`,guilds:`Guilds`,aqueducts:`Aqueducts`,stoneRoads:`Stone Roads`,timberShoring:`Timber Shoring`},Eh={tufts:`Grassland`,flowers:`Meadow`,rocks:`Rocky ground`,hill:`Hill`},Dh=e=>e?.type===`plain`?e.river?`River`:e.scenery?Eh[e.scenery]:`Open ground`:`Open ground`,Oh={food:`Berry Bush`,wood:`Forest`,stone:`Quarry`,gold:`Gold Mine`},kh={tent:`Tent`,house:`House`,farm:`Farm`,lumberCamp:`Lumber Camp`,mill:`Mill`,miningCamp:`Mining Camp`,market:`Market`,watchtower:`Watchtower`,palisade:`Palisade`,barracks:`Barracks`,tower:`Tower`,storehouse:`Storehouse`,manor:`Manor`,wonder:`Wonder`},Ah={barracks:`All Soldiers gain +1 Defence. New recruits drill in half the time.`,market:`Trade surplus Resources: Food, Stone or Gold for Wood, or spare Wood for Food and Gold.`,farm:`Once built, Workers Harvest Food here just like a Berry Bush. Mills speed it up.`,watchtower:`Reveals what lies under the Fog nearby, so you can choose where to Expand.`,wonder:`A monument for the ages. Build it to win the game, then keep playing.`},jh=[[1e9,`B`],[1e6,`M`],[1e3,`k`]],Mh=(e,t)=>Math.floor(e*10**t)/10**t;function Nh(e){if(e<1e4)return Math.floor(e).toLocaleString(`en-US`);for(let[t,n]of jh)if(e>=t){let r=e/t;return`${Mh(r,r>=100?0:r>=10?1:2)}${n}`}return Math.floor(e).toLocaleString(`en-US`)}function Ph(e){return e<10?`${Number(e.toFixed(2))}/s`:e<100?`${Number(e.toFixed(1))}/s`:`${Nh(e)}/s`}function Fh(e){let t=e%100;return`${e}${t>=11&&t<=13?`th`:[`th`,`st`,`nd`,`rd`][e%10]??`th`}`}var Ih=(e,t,n=`${t}s`)=>`${Nh(e)} ${e===1?t:n}`;function Lh(e){switch(e.type){case`gathers`:return Ih(e.count,`Gather`);case`workers`:return Ih(e.count,`Worker`);case`harvesting`:return`${Ih(e.count,`Worker`)} Harvesting`;case`territory`:return`${Ih(e.count,`tile`)} of Territory`;case`expanded`:return`${Ih(e.count,`tile`)} Expanded into`;case`discovered`:return`${wh[e.resource]} Discovered`;case`nodeLevel`:return`${e.resource?`A ${Oh[e.resource]}`:`A Node`} at Level ${e.level}`;case`unlocked`:return`${Th[e.upgrade]} Unlocked`;case`populationCap`:return`Population Cap ${e.count}`;case`amount`:return`${Nh(e.amount)} ${wh[e.resource]}`;case`income`:return`${e.perSecond} ${wh[e.resource]} per second`;case`stoneWalls`:return Ih(e.count,`Stone Wall`);case`buildings`:return Ih(e.count,kh[e.building]);case`buildingsStarted`:return`${Ih(e.count,kh[e.building])} started`;case`buildProgress`:return`${kh[e.building]} ${e.percent}% built`;case`trades`:return Ih(e.count,`Trade`);case`boostedNodes`:return`${Ih(e.count,`Node`)} with a Building bonus`;case`age`:return`The ${Sh[e.age]}`;case`ruinsFound`:return Ih(e.count,`Ruins`,`Ruins`)+` explored`;case`richNodes`:return`${Ih(e.count,`Rich Node`)} in your Territory`;case`soldiers`:return`${Ih(e.count,`Soldier`)} ready`;case`raidsRepelled`:return`${Ih(e.count,e.enemy===`siege`?`Siege`:e.enemy?`Raider band`:`Raid`)} driven off`;case`densCleared`:return`${Ih(e.count,`Wolf Den`)} cleared`}}var Rh={territory:[`tile`,`tiles`],expanded:[`tile`,`tiles`]};function zh(e,t,n,r){if(e?.type===`income`)return`${Ph(t)} of ${Ph(n)}`;if(e?.type===`nodeLevel`)return`Level ${Nh(t)} / ${Nh(n)}`;let i=e&&Rh[e.type];return i?`${Nh(t)} / ${Nh(n)} ${n===1?i[0]:i[1]}`:n===1?r?`Done`:`Not yet`:`${Nh(t)} / ${Nh(n)}`}function Bh(e){return Object.entries(e).map(([e,t])=>`${Nh(Math.ceil(t))} ${wh[e]}`).join(`, `)}function Vh(e){switch(e.code){case`offMap`:return`That tile is off the map.`;case`fog`:return`That tile is still covered in Fog.`;case`notANode`:return`There is no Resource Node here.`;case`notASite`:return`There is no Building under construction here.`;case`needsBuilder`:return`Half built: a Builder has to finish it. Free up a Worker (or Hire one) and they will walk over.`;case`cannotAfford`:return`Need ${Bh(e.shortfall)} more.`;case`atPopulationCap`:return`At the Population Cap. Build Tents or Houses to raise it.`;case`nodeAtCapacity`:return`This Node is at Capacity. Improve it to make room.`;case`noIdleWorker`:return`No Idle Worker. Hire one at the Town Center or Unassign one from a Node.`;case`noAssignedWorker`:return`No Worker is assigned here.`;case`notFog`:return`This tile is already part of your Territory.`;case`notEdgeAdjacent`:return`Expand next to your Territory first: this tile shares no edge with it.`;case`upgradeUnavailable`:return`Discover one of its Resources first.`;case`alreadyOwned`:return`Already Unlocked.`;case`goalIncomplete`:return`This Goal is not complete yet.`;case`noGoal`:return`Every Goal is complete.`;case`notBuildable`:return`You can only Build on open ground in your Territory.`;case`occupied`:return`There is already a Building here.`;case`buildingUnavailable`:return`Discover every Resource it needs first.`;case`upgradeMaxed`:return`Unlocked as many times as it can be. Build Houses instead.`;case`noMarket`:return`Build a Market first.`;case`notDiscovered`:return`Discover both Resources first.`;case`notTradable`:return`The Market does not buy that.`;case`requirementsUnmet`:return`Still needed: ${e.unmet.map(Lh).join(`, `)}.`;case`alreadyAdvancing`:return`Already Advancing to the next Age.`;case`lastAge`:return`Your colony is in its final Age.`;case`ageRequired`:return`Needs the ${Sh[e.age]}.`;case`wonderRequired`:return`Finish the Wonder first.`;case`trainingQueueFull`:return`The Town Center is Training as many Workers as it can. Wait for one to finish.`;case`alreadyResearching`:return`The Town Center is already Researching. Wait for it to finish.`;case`alreadyImproving`:return`This Node is already being Improved.`;case`unknownUpgrade`:return`There is no such Upgrade.`;case`buildingMaxed`:return`Your colony already has as many of these as it can.`;case`impassable`:return`Lakes and mountains cannot be Expanded into or Built on.`;case`notABuilding`:return`There is no Building here to Demolish.`;case`cannotDemolish`:return`The Wonder stands for good.`;case`badCount`:return`Hire at least one.`;case`nothingTraining`:return`Nobody is in training.`;case`housingNeeded`:return`Your Workers live here: Build more housing first, or this would leave them without a home.`;case`needsPalisade`:return`Build a Palisade or the Town Barracks to post Soldiers.`;case`notDamaged`:return`This Building needs no repairs.`;case`needsWoodenWall`:return`Select a finished wooden Palisade.`;case`garrisonFull`:return`All posts are full. Build a Palisade, Barracks or City Tower.`;case`noSoldier`:return`There is no Soldier to stand down.`;case`noDen`:return`There is no Wolf Den here.`;case`guardianTooStrong`:return`Guarded Ruins need ${e.strength} Soldier Defence. You have ${e.defence}. Train more Soldiers before Expanding.`;case`denTooStrong`:return`The Den has Strength ${e.strength}; your ready Soldiers bring ${e.defence}. Train more Soldiers (Palisade walls stay home).`;case`denNearby`:return`A Wolf Den lies right there. Clear it with your Soldiers before Expanding next to it.`}}var Hh={firstGather:{title:`Gather Food`,hint:`Click the Berry Bush next to the Town Center. Each click Gathers Food.`},secondWorker:{title:`Hire a second Worker`,hint:`Click the Town Center and press Hire Worker.`},twoHarvesting:{title:`Put two Workers to work`,hint:`Click a Resource Node and press the + beside Workers. They walk out and Harvest.`},firstExpand:{title:`Expand into the Fog`,hint:`Gather some Wood (click the Forest), then click a dark Fog tile next to your Territory and press Expand above it, or double-click the tile.`},firstImprove:{title:`Improve the Forest`,hint:`Click the Forest and press Improve. It costs Food, and Wood is what almost everything costs.`},fiveWorkers:{title:`Grow to five Workers`,hint:`Each Hire costs a little more than the last.`},axes:{title:`Unlock Axes`,hint:`The Town Center lists Upgrades. Axes speed up every Forest.`},firstTents:{title:`Raise the Population Cap`,hint:`Build a Tent on open ground to make room for more Workers.`},territory25:{title:`Grow your Territory to 25 tiles`,hint:`Tiles farther from the Town Center cost more Wood to Expand.`},findStone:{title:`Discover Stone`,hint:`Quarries lie 5 or more tiles out in the Fog. Push your edge outward.`},baskets:{title:`Unlock Baskets`,hint:`Baskets speed up every Berry Bush.`},stone50:{title:`Stockpile 50 Stone`,hint:`Assign Workers to a Quarry.`},tenWorkers:{title:`Grow to ten Workers`,hint:`Keep Hiring. At the Population Cap, Build a Tent or a House on open ground.`},woodIncome:{title:`Reach 3 Wood per second`,hint:`Improve your Forests (spare Food pays for it) and staff them fully.`},findGold:{title:`Discover Gold`,hint:`Gold Mines lie 10 or more tiles out. Push one edge outward rather than Expanding all around.`},pickaxes:{title:`Unlock Pickaxes`,hint:`Pickaxes speed up Quarries and Gold Mines.`},level4:{title:`Improve a Node to Level 4`,hint:`Concentrate on your best Node.`},territory150:{title:`Grow your Territory to 100 tiles`,hint:`Shift-click several Fog tiles to Expand together. Leave open ground beside a Gold Mine for a Storehouse.`},fifteenWorkers:{title:`Grow to fifteen Workers`,hint:`Houses make room for more Workers.`},gold500:{title:`Stockpile 500 Gold`,hint:`Staff your Gold Mines.`},firstCamp:{title:`Build a Camp next to a Node`,hint:`Click open ground beside your Forest or Berry Bush and Build a Lumber Camp or Mill.`},firstHouse:{title:`Build a House`,hint:`Houses raise the Population Cap. Click open ground and Build one.`},threeBoosted:{title:`Speed up three Nodes with Camps`,hint:`Each Camp speeds up every matching Node around it.`},market:{title:`Build a Market`,hint:`A Market Trades surplus Food, Stone and Gold for Wood.`},firstTrade:{title:`Make a Trade`,hint:`Click your finished Market and pick a trade.`},threeHouses:{title:`Build three Houses`,hint:`Each House costs a little more than the last.`},miningCamp:{title:`Build a Mining Camp`,hint:`Build it beside a Quarry or Gold Mine.`},goldIncome:{title:`Reach 1.5 Gold per second`,hint:`Fill the Worker slots at a Gold Mine. Improve it for another slot and faster Harvests.`},twentyWorkers:{title:`Grow to twenty Workers`,hint:`Keep Building Houses.`},territory60:{title:`Grow your Territory to 60 tiles`,hint:`Gold lies far out in the Fog. Push your Territory outward.`},villageAge:{title:`Advance to the Village Age`,hint:`At the Town Center: meet the requirements, pay, and wait for the Advance.`},storehouse:{title:`Build a Storehouse`,hint:`Build beside a Gold Mine to speed it up. Look for a spot that also touches another busy Node.`},barracks:{title:`Build the Barracks`,hint:`Choose open ground. The Barracks adds six posts, strengthens every Soldier and halves drill time for new recruits.`},stoneWall:{title:`Raise a Stone Wall`,hint:`Select a finished Palisade and upgrade it. Its Soldiers stay on duty and the wall adds 3 Defence.`},repelRaiders:{title:`Repel the Raiders`,hint:`Raiders target Gold and Stone. Match their Strength with Defence before they arrive. Holding a City Siege also counts.`},townAge:{title:`Advance to the Town Age`,hint:`Check its requirements at the Town Center.`},manor:{title:`Build a Manor`,hint:`Manors make room for many more Workers.`},twoManors:{title:`Build two Manors`,hint:`The City Age needs two. Each one makes room for eight Workers.`},threeStorehouses:{title:`Build three Storehouses`,hint:`The City Age needs three. Put them beside your busiest Nodes.`},fortyWorkers:{title:`Grow to forty Workers`,hint:`Manors and Houses make room.`},shaftMining:{title:`Unlock Shaft Mining`,hint:`A Town Age Upgrade at the Town Center: faster Quarries and Gold Mines for the City Age’s Stone and Gold.`},tower:{title:`Build a Tower`,hint:`Choose open ground. A Tower adds 5 Defence even when empty, with room for two Soldiers.`},holdSiege:{title:`Hold a Siege`,hint:`Match the Siege Strength to win Wood and Stone. If a Building loses its bonus, select the repair notice to fix it for free.`},cityAge:{title:`Advance to the City Age`,hint:`The last Age. Then the Wonder awaits.`},gold50k:{title:`Stockpile 50,000 Gold`,hint:`The Wonder costs a fortune, Gold most of all. Staff and Improve every Gold Mine.`},wonderStarted:{title:`Start the Wonder`,hint:`Choose open ground and Build the Wonder. One Worker needs 30 minutes.`},wonderHalf:{title:`Build the Wonder halfway`,hint:`Keep your Builder on site. A stronger Siege comes at halfway. Build Towers or train Soldiers to prepare.`},wonder:{title:`Build the Wonder`,hint:`Completion opens Great Works and draws the Last Siege. Even a breach cannot undo your victory.`},firstFarm:{title:`Build a Farm`,hint:`Food is scarce: a Farm on open ground is a Food Node you can put Workers on.`},watchtower:{title:`Build a Watchtower`,hint:`It lets you see into the Fog around it, so you know where to Expand.`},palisade:{title:`Build a Palisade`,hint:`Wolves roam the Fog. A Palisade on open ground adds to your Defence, and Soldiers are posted there.`},firstSoldier:{title:`Train a Soldier`,hint:`Click your Palisade and press Train. An Idle Worker (or, with none Idle, one from a Node) takes up a spear and drills there.`},clearDen:{title:`Clear a Wolf Den`,hint:`Packs come from Dens out in the Fog. Click one: with enough ready Soldiers, they clear it for a reward, and you can Expand there again.`},repelRaid:{title:`Drive off the Wolves`,hint:`A pack is coming. When it arrives, your Defence meets its Strength: match it and they flee, leaving loot.`},greatWork:{title:`Found the Guilds`,hint:`With the Wonder standing, Great Works at the Town Center turn your riches into ever more Harvest.`},firstRuins:{title:`Explore Ruins`,hint:`Ruins lie far out in the Fog. Watchtowers help you find them.`},richNode:{title:`Claim a Rich Node`,hint:`Rich Nodes (marked with a golden gem) far from home Harvest twice as fast.`},territory400:{title:`Grow your Territory to 400 tiles`,hint:`The world is wide. Keep Expanding.`},threeRuins:{title:`Explore three Ruins`,hint:`Each one holds more treasure the farther out it lies.`},fiveRich:{title:`Claim five Rich Nodes`,hint:`Use Watchtowers to spot them across the Fog.`},territory800:{title:`Grow your Territory to 800 tiles`,hint:`Lakes and mountains shape the way.`},allRuins:{title:`Explore all ten Ruins`,hint:`Far Ruins have guardians. Bring enough ready Soldiers to clear them as you Expand.`},tenBoosted:{title:`Speed up eight Nodes with Camps`,hint:`Fill the open ground around your Nodes with Camps and Storehouses.`}},Uh={food:`More Food: Build a Farm on open ground (it costs Wood) and put Workers on it.`,wood:`More Wood: Improve your Forests (paid in Food) and keep them staffed.`,stone:`More Stone: put Workers on your Quarries and Improve them.`,gold:`More Gold: put Workers on your Gold Mines and Improve them.`},Wh=`More Wood: Improve your Forests (paid in Food), or Trade what you have spare at your Market.`,Gh={stone:5,gold:10};function Kh(e,t){if(e.type===`amount`)return qh({...t,price:{[e.resource]:e.amount}});if(e.type===`buildProgress`){let n=t.buildings.find(t=>t.type===e.building&&!t.finished);if(!n)return;if(n.builder===void 0)return{kind:`waiting`,building:n.type};let r=e.percent/100,i=(r-n.progress)/(1-n.progress);return{kind:`progress`,label:`Building`,progress:Math.min(1,n.progress/r),remainingSeconds:Math.max(0,n.remainingSeconds*i)}}if(e.type===`age`)return Xh(e.age,t);if(e.type===`unlocked`){let n=t.research;return n?.upgrade===e.upgrade?{kind:`progress`,label:`Researching`,progress:n.progress,remainingSeconds:n.remainingSeconds}:qh(t)??(t.price?{kind:`affordable`,action:`unlock`,...n?{busy:n.upgrade}:{}}:void 0)}if(e.type===`discovered`){let n=t.discoverDistance?.[e.resource];return!n||t.reach===void 0?void 0:{kind:`reach`,reach:t.reach,distance:n,progress:Math.min(t.reach/n,.95)}}let n=e.type===`buildings`||e.type===`buildingsStarted`?{types:[e.building],single:e.count===1}:e.type===`boostedNodes`?{types:t.campTypes??[],single:e.count===1}:void 0;if(!n)return;let r=t.buildings.filter(e=>n.types.includes(e.type)&&!e.finished),i=r.find(e=>e.builder===void 0);if(i)return{kind:`waiting`,building:i.type};let a=r[0];if(a&&n.single)return{kind:`progress`,label:`Building`,progress:a.progress,remainingSeconds:a.remainingSeconds};if(!a&&n.single&&e.type!==`boostedNodes`&&t.price)return qh(t)??{kind:`affordable`,action:`build`}}function qh({price:e,resources:t}){if(!e)return;let n=[],r=[];for(let[i,a]of Object.entries(e)){if(!(a>0))continue;let e=t.find(e=>e.id===i)?.amount??0;r.push(Math.min(e/a,1)),e<a&&n.push({resource:i,short:Math.ceil(a-e)})}if(n.length)return{kind:`saving`,needs:n,fraction:r.reduce((e,t)=>e+t,0)/r.length,...Jh(n,t)}}function Jh(e,t){let n=0;for(let r of e){let e=t.find(e=>e.id===r.resource)?.income??0;if(!(e>0))return{stalled:r.resource};n=Math.max(n,r.short/e)}return{wait:n}}function Yh(e){let t=e<60?5:e<600?10:60;return Math.max(t,Math.ceil(e/t)*t)}function Xh(e,{age:t,resources:n}){let r=t.next;if(!r||r.id!==e)return;if(t.advancing)return{kind:`progress`,label:`Advancing`,progress:t.advancing.progress,remainingSeconds:t.advancing.remainingSeconds};let i=[],a=[];for(let e of r.requirements)a.push(e.met?1:Math.min(e.progress/e.target,1)),e.met||i.push({condition:e.condition,progress:e.progress,target:e.target});for(let[e,t]of Object.entries(r.cost)){let r=n.find(t=>t.id===e)?.amount??0;a.push(t>0?Math.min(r/t,1):1),r<t&&i.push({resource:e,short:Math.ceil(t-r)})}if(!i.length)return{kind:`ready`};let o=a.reduce((e,t)=>e+t,0)/a.length,s=i.filter(e=>`resource`in e);return{kind:`needs`,needs:i,fraction:o,...s.length?Jh(s,n):{}}}function Zh(e){let t=new Map(e.resources().map(e=>[e.id,e.income])),n=e.townCenter,r=e=>Math.hypot(e.x-n.x,e.y-n.y);return e.tiles().flatMap(({x:n,y:r})=>{let i=e.node({x:n,y:r});return i&&e.check({type:`assign`,node:{x:n,y:r}}).ok?[{tile:{x:n,y:r},income:t.get(i.resource)??0}]:[]}).sort((e,t)=>e.income-t.income||r(e.tile)-r(t.tile)||e.tile.y-t.tile.y||e.tile.x-t.tile.x).map(e=>e.tile)}function Qh(e,t){let n=Zh(e);if(n.length)return n[((t?n.findIndex(e=>e.x===t.x&&e.y===t.y):-1)+1)%n.length]}function $h(e){let t=e.goal();return!t||t.index>0}function eg(e){let t=0;for(let{x:n,y:r}of e.tiles()){let i=e.node({x:n,y:r});i&&(t+=Math.max(0,i.capacity-i.assigned))}return Math.max(0,t-e.workforce().idle-e.training().queued)}function tg(e){let t=e.training().room,n=t=>{let n={type:`hire`,count:t};return{action:n,count:t,price:e.price(n)??{},ok:e.check(n).ok}},r=0;for(let n=t;n>=1;n--)if(e.check({type:`hire`,count:n}).ok){r=n;break}return{...t>=5?{five:n(5)}:{},...r>=2?{max:n(r)}:{}}}function ng(e){return e.buildings().filter(e=>!e.finished&&e.builder===void 0).sort((e,t)=>(e.queuePosition??1/0)-(t.queuePosition??1/0))}function rg(e){let t=new Map(e.resources().map(e=>[e.id,e.income]));return e.tiles().flatMap(({x:n,y:r})=>{let i=e.node({x:n,y:r});return i&&i.assigned>0&&e.check({type:`unassign`,node:{x:n,y:r}}).ok?[{tile:{x:n,y:r},assigned:i.assigned,income:t.get(i.resource)??0}]:[]}).sort((e,t)=>t.assigned-e.assigned||t.income-e.income||e.tile.y-t.tile.y||e.tile.x-t.tile.x).map(e=>e.tile)[0]}function ig(e){let t=new Map(e.resources().map(e=>[e.id,e.amount/Math.max(e.income,.01)]));return e.tiles().flatMap(({x:n,y:r})=>{let i=e.node({x:n,y:r});return i&&i.assigned>0&&e.check({type:`unassign`,node:{x:n,y:r}}).ok?[{tile:{x:n,y:r},assigned:i.assigned,saved:t.get(i.resource)??0}]:[]}).sort((e,t)=>t.saved-e.saved||t.assigned-e.assigned||e.tile.y-t.tile.y||e.tile.x-t.tile.x).map(e=>e.tile)[0]}function ag(e,t,n){if(t?.type!==`age`)return;let r=e.age(),i=r.next;if(!i||i.id!==t.age||r.advancing)return;let a=i.requirements.filter(e=>!e.met).map(e=>e.condition);if(n.type===`hire`&&a.some(e=>e.type===`workers`)||n.type===`build`&&a.some(e=>e.type===`buildings`&&e.building===n.building))return;let o=e.price(n);if(!o)return;let s=new Map(e.resources().map(e=>[e.id,e.amount])),c=Object.entries(o).filter(([e,t])=>t>0&&(i.cost[e]??0)>0&&(s.get(e)??0)-t<i.cost[e]).map(([e])=>e);return c.length?{age:i.id,resources:c}:void 0}function og(e,t){let n=t&&sg(e,t);if(!n)return;let r=new Map(e.resources().map(e=>[e.id,e.amount])),i;for(let[e,t]of Object.entries(n)){let n=t>0?(t-(r.get(e)??0))/t:0;n>0&&n>(i?.missing??0)&&(i={resource:e,missing:n})}return i?.resource}function sg(e,t){let n=e.townCenter;switch(t.type){case`expanded`:case`territory`:case`discovered`:case`ruinsFound`:case`richNodes`:{let t;for(let n of e.tiles()){if(n.view.kind!==`fog`&&n.view.kind!==`scouted`)continue;let r={x:n.x,y:n.y},i=e.check({type:`expand`,tile:r});if(!i.ok&&i.rejection.code!==`cannotAfford`)continue;let a=e.price({type:`expand`,tile:r});a&&(a.wood??0)<(t?.wood??1/0)&&(t=a)}return t}case`buildings`:case`buildingsStarted`:return e.price({type:`build`,tile:n,building:t.building});case`boostedNodes`:return e.price({type:`build`,tile:n,building:`lumberCamp`});case`unlocked`:return e.price({type:`unlock`,upgrade:t.upgrade});case`workers`:return e.price({type:`hire`});case`nodeLevel`:return lg(e).filter(n=>!t.resource||e.node(n).resource===t.resource).flatMap(t=>e.price({type:`improve`,node:t})??[]).sort((e,t)=>cg(e)-cg(t))[0];case`age`:{let n=e.age().next;return n&&n.id===t.age&&!e.age().advancing?n.cost:void 0}default:return}}var cg=e=>Object.values(e).reduce((e,t)=>e+(t??0),0);function lg(e){return e.tiles().flatMap(({x:t,y:n})=>e.node({x:t,y:n})?[{x:t,y:n}]:[])}function ug(e,t){let n=e.townCenter;return lg(e).map(t=>({tile:t,node:e.node(t)})).filter(({node:e})=>e.resource===t).sort((e,t)=>Number(t.node.assigned<t.node.capacity)-Number(e.node.assigned<e.node.capacity)||e.node.level-t.node.level||Math.hypot(e.tile.x-n.x,e.tile.y-n.y)-Math.hypot(t.tile.x-n.x,t.tile.y-n.y)).map(({tile:e})=>e)[0]}function dg(e){let t=e.buildingTypes().filter(e=>e.boostMultiplier!==1&&e.boostResources.length>0&&e.available&&e.ageReached),n=e=>`${e.x},${e.y}`,r=new Set;for(let i of e.buildings())if(!i.finished&&t.some(e=>e.id===i.type))for(let t of e.wouldBoost(i,i.type))r.add(n(t));let i=t=>!r.has(n(t))&&(e.node(t)?.buildingBonus??1)===1,a=e.townCenter,o;for(let n of e.tiles()){if(n.view.kind!==`territory`||n.view.content.type!==`plain`||e.building(n))continue;let r={x:n.x,y:n.y},s=Math.hypot(r.x-a.x,r.y-a.y);for(let n of t){let t=e.wouldBoost(r,n.id).filter(i).length;t>0&&(!o||t>o.nodes||t===o.nodes&&s<o.distance)&&(o={tile:r,building:n.id,nodes:t,distance:s})}}return o&&{tile:o.tile,building:o.building,nodes:o.nodes}}var fg=[`east`,`north-east`,`north`,`north-west`,`west`,`south-west`,`south`,`south-east`];function pg(e,t){let n=e.x-t.x,r=t.y-e.y;return!n&&!r?`centre`:fg[(Math.round(Math.atan2(r,n)/(Math.PI/4))+8)%8]}function mg(e){let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function hg(e,t){return{holds:e>=t,short:Math.max(0,t-e)}}var gg=(e,t)=>`${Nh(e)} ${t}${e===1?``:`s`}`;function _g(e){let t=[];return e.soldiers&&t.push(`${gg(e.soldiers,`Soldier`)} (+${Nh(e.soldiers*e.soldierStrength)})`),e.fromBuildings&&t.push(`Buildings (+${Nh(e.fromBuildings)})`),t.length?t.join(` and `):`No Defence yet: build a Palisade and train Soldiers.`}function vg(e){return e.raid?.strength??(e.nextRaidIn===void 0?void 0:e.nextStrength)}function yg(e,t){let n=t-e.defence;if(n<=0)return;if(!e.garrison)return`Build a Palisade and train Soldiers there.`;let r=e.drilling*e.soldierStrength;if(r>=n)return`${e.drilling===1?`The Soldier drilling covers it`:`The Soldiers drilling cover it`} once ready.`;let i=Math.ceil((n-r)/Math.max(1,e.soldierStrength)),a=e.garrison-e.soldiers-e.drilling,o=`train ${gg(i,`more Soldier`)}`;return a>=i?`${o[0].toUpperCase()}${o.slice(1)} at a Palisade.`:`Build another Palisade for more posts, then ${o}.`}function bg(e,t){let n=t-e.defence-e.drilling*e.soldierStrength;if(t-e.defence<=0||n<=0)return;let r=Math.ceil(n/Math.max(1,e.soldierStrength));return e.garrison-e.soldiers-e.drilling>=r?`Train ${gg(r,`Soldier`)}`:`Build a Palisade`}function xg(e,t){let n=e.enemy===`siege`?`Siege`:e.enemy===`raiders`?`Raiders`:`Wolves`,r=`${e.milestone?`Wonder `+e.milestone+`% · `:``}Defence ${Nh(e.defence)} against Strength ${Nh(e.strength)}`,i=t&&vg(t),a=t&&i!==void 0?yg(t.defence,i):void 0,o=i===void 0?``:a?` The next ${e.enemy===`wolves`?`pack`:`attack`} will have Strength ${Nh(i)}. ${a}`:e.id===1?` Packs grow as your colony does; your Defence holds the next one (Strength ${Nh(i)}).`:``;if(e.won)return{title:e.enemy===`siege`?`Siege lifted!`:`${n} driven off!`,body:`${r}. Loot: ${Bh(e.loot)||`nothing`}.${e.id===1&&a?` Packs grow as your colony does.`:``}${o}`};let s=Bh(e.lost),c=Bh(e.saved);return{title:e.enemy===`siege`?`The City was breached`:`The ${n} got through`,body:`${r}. They carried off ${s||`nothing`}.`+(c?` Your Defence kept ${c} safe.`:``)+(e.damaged?` A Building lost its Harvest bonus. Select Show to repair it for free${Sg()}.`:t?o:` Train more Soldiers before the next Raid.`)}}function Sg(){let e=N.combat?.siege?.repairSeconds;if(e===void 0)return``;let t=Math.max(1,Math.round(e/60));return`, or it fixes itself in ${t} minute${t===1?``:`s`}`}function Cg(e,t){if(e.raid){let{holds:n,short:r}=hg(e.defence.defence,e.raid.strength),i=pg(e.raid.target,t),a=e.raid.milestone===100?`Last Siege`:e.raid.milestone===50?`Wonder Siege`:e.raid.enemy===`siege`?`Siege`:e.raid.enemy===`raiders`?`Raiders`:`Wolves`;return e.raid.fight===void 0?`${a} from the ${i} in ${mg(e.raid.arrivesIn)} (Strength ${Nh(e.raid.strength)}). `+(n?`Your Defence will hold.`:`Your Defence is ${Nh(r)} short. ${yg(e.defence,e.raid.strength)}`):`${a} at the ${i} edge: your Defence ${Nh(e.defence.defence)} is fighting Strength ${Nh(e.raid.strength)}. ${n?`It is holding.`:`It is giving way.`}`}if(e.nextRaidIn!==void 0){let t=`${e.nextEnemy===`siege`?`Next Siege`:e.nextEnemy===`raiders`?`Raiders`:`Next pack`} in about ${mg(e.nextRaidIn)}`;if(e.nextStrength===void 0)return`Quiet for now. ${t}.`;let n=yg(e.defence,e.nextStrength);return n?`${t}: Strength ${Nh(e.nextStrength)} against your ${Nh(e.defence.defence)}. ${n}`:`Quiet for now. ${t} (Strength ${Nh(e.nextStrength)}): your Defence will hold.`}}var $=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),wg=Nh;function Tg(e){let t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=Math.floor(e%60);return t?n?`${t}h ${n}m`:`${t}h`:n?r?`${n}m ${r}s`:`${n}m`:`${r}s`}function Eg(e,t){if(e.dataset.html!==t){let n=e.contains(document.activeElement)?document.activeElement?.getAttribute(`aria-describedby`):null;e.innerHTML=t,e.dataset.html=t,n&&e.querySelector(`[aria-describedby="${CSS.escape(n)}"]`)?.focus({preventScroll:!0})}}var Dg=new Set([`cannotAfford`,`requirementsUnmet`,`noAssignedWorker`,`alreadyOwned`,`upgradeMaxed`,`goalIncomplete`,`ageRequired`,`wonderRequired`,`alreadyResearching`,`alreadyImproving`]);function Og(e,t){let n=Math.round(t.progress*100);return`<div class="timer"><div class="timer-head"><span>${e}</span><span class="timer-left">${Tg(Math.ceil(t.remainingSeconds))}</span></div><div class="goal-bar"><span style="width:${n}%"></span></div></div>`}function kg(e){let t=e.training();if(!t.queued)return``;let n=t.queued-1,r=t.maxQueue===void 0?t.queued:Math.max(t.maxQueue,t.queued),i=Array.from({length:r},(e,n)=>`<span class="pip${n===0?` training`:n<t.queued?` queued`:``}"${n===0?` style="--p:${Math.round(t.progress*100)}%"`:``}></span>`).join(``),a=e.cancelHireRefund(),{attrs:o}=Ig(e,{type:`cancelHire`},`Cancel the last Hire in line, getting back ${a?Bh(a):`nothing`}`);return`<div class="hire-line">`+Og(`Training a Worker${n?` <span class="muted-small">+${n} waiting</span>`:``}`,t)+`<div class="hire-line-foot"><span class="pips" role="img" aria-label="${t.queued} in line${t.maxQueue===void 0?``:` of ${t.maxQueue}`}">${i}</span><span class="muted-small">${t.queued} in line${t.room?` · room for ${t.room} more`:``}</span><button class="hire-cancel" ${o}>Cancel last <span class="refund">+${a?jg(e,a):``}</span></button></div></div>`}function Ag(e){let{five:t,max:n}=tg(e),r=(t,n)=>{let{attrs:r}=Ig(e,t.action,`Hire ${t.count} Workers for ${Bh(t.price)}`);return`<button class="hire-more" ${r}><span class="label">${n}</span><span class="cost">${jg(e,t.price)}</span></button>`};return!t&&!n?``:`<div class="hire-more-row">${t?r(t,`×5`):``}${n?r(n,`Max ×${n.count}`):``}</div>`}function jg(e,t){let n=new Map(e.resources().map(e=>[e.id,e.amount])),r=(t,r)=>e.isDiscovered(t)?(n.get(t)??0)<r?` short`:``:` unfound`;return Object.entries(t).map(([t,n])=>`<span class="part${r(t,n)}"${e.isDiscovered(t)?``:` title="${$(wh[t])}: not found yet"`}>${Q(t)}${wg(Math.ceil(n))}<span class="unit"> ${$(wh[t])}</span></span>`).join(``)}var Mg=(e,t)=>Object.keys(t).filter(n=>(t[n]??0)>0&&!e.isDiscovered(n));function Ng(e,t){let n=t?Mg(e,t).map(e=>wh[e]):[];return n.length?`Costs ${Gg(n)}, which you haven't found yet.`:``}function Pg(e,t){return e&&!Dg.has(e.code)?`<p class="reason">${$(t??Vh(e))}</p>`:``}function Fg(e,t,n){if(t.type===`trainSoldier`&&n.code===`noIdleWorker`){let t=e.training();if(t.queued)return`No Idle Worker. Next hire finishes in ${Tg(Math.ceil(t.remainingSeconds))}.`}if(n.code===`cannotAfford`){let r=Object.fromEntries(Object.entries(n.shortfall).filter(([t])=>e.isDiscovered(t))),i=Ng(e,e.price(t));if(i)return Object.keys(r).length?`${Vh({code:`cannotAfford`,shortfall:r})} ${i}`:i}return Vh(n)}function Ig(e,t,n){let r=e.check(t),i=r.ok?void 0:r.rejection,a=i&&Fg(e,t,i),o=a?` title="${$(a)}"`:``,s=n?` aria-label="${$(n)}"`:``;return{attrs:`data-action="${$(JSON.stringify(t))}"${i?` disabled`:``}${o}${s}`,rejection:i,message:a}}function Lg(e,t,n,r=!1,i=``){let{attrs:a,rejection:o,message:s}=Ig(e,t),c=e.price(t),l=c?Object.keys(c).length:0,u=c?`<span class="cost">${jg(e,c)}</span>`:i?`<span class="cost aside">${i}</span>`:``,d=[r?`primary`:``,l>2||t.type===`upgradeWall`?`stacked`:``].filter(Boolean).join(` `),f=t.type===`expandMany`?`expand`:t.type,p=f===`repair`?Q(`repair`):f===`upgradeWall`?Q(`stoneWall`):f===`trainSoldier`?Q(`soldier`):[`hire`,`gather`,`expand`].includes(f)?Q(f):``,m=d?` class="${d}"`:``,h=Ng(e,c),g=h?o?.code===`cannotAfford`&&s?s:h:``;return`<div class="action"><button${m} ${a}><span class="label">${p}${$(n)}</span>${u}</button>${Pg(o,s)}`+(g?`<p class="unfound-note">${$(g)}</p>`:``)+`${zg(e,t,o)}</div>`}function Rg(e,t,n,r,i,a){let o=e.check(t),s=o.ok?void 0:o.rejection,c=s?.code===`ageRequired`||s?.code===`wonderRequired`,l=t.type===`build`?t.building:t.type===`unlock`?t.upgrade:`improve`,u=e.price(t),d=Bg(e,t,s),f=s&&!c?Fg(e,t,s):void 0,p=Ng(e,u),m=`<strong>${$(r)}</strong> ${i}${a}`+(u?`<div class="price">${jg(e,u)}</div>`:``)+(f?`<p class="${f===p?`unfound-note`:`warn`}">${$(f)}</p>`:p?`<p class="unfound-note">${$(p)}</p>`:``);return`<button class="command${c?` sealed`:``}" data-action="${$(JSON.stringify(t))}" aria-label="${$(n+` `+r)}" aria-disabled="${!!s}" aria-describedby="tip-${l}">`+Q(l)+(c?`<span class="seal">${Q(`lock`)}</span>`:d?`<span class="seal">⏳</span>`:``)+`<span class="price">${u?jg(e,u):``}</span></button><div hidden class="details" id="tip-${l}">${m}</div>`}function zg(e,t,n){let r=Bg(e,t,n);return r?`<p class="saving">Uses ${$(Gg(r.resources.map(e=>wh[e])))} you're saving for the ${$(Sh[r.age])}.</p>`:``}function Bg(e,t,n){return n?void 0:ag(e,N.goals.find(t=>t.id===e.goal()?.id)?.condition,t)}function Vg(e,t){let n=t.flatMap(t=>{let n=Bg(e,t,e.check(t).ok?void 0:{});return n?[n]:[]});return n.length?`<p class="saving"><span class="saving-mark">⏳</span> marks what spends the ${$(Gg([...new Set(n.flatMap(e=>e.resources))].map(e=>wh[e])))} you're saving for the ${$(Sh[n[0].age])}.</p>`:``}function Hg(e,t,n,r){return`<div class="resource ${e}"><span class="resource-name">${r?Q(r):``}${$(t)}</span><span class="resource-amount">${n}</span></div>`}function Ug(e,t){let{workers:n,idle:r,populationCap:i}=e.workforce();return`<div class="resource resource-age"><span class="resource-name">Age</span><span class="resource-amount age-name">${$(Ch[e.age().current.id])}</span></div><div class="divider"></div>`+e.resources().map(e=>Hg(`resource-${e.id}`,wh[e.id],`${wg(e.amount)}<small class="income"> +${Ph(e.income)}</small>`,e.id)).join(``)+`<div class="divider"></div>`+Hg(`resource-workers`,`Workers`,`${n}${e.training().queued?`<small class="in-training"> +${e.training().queued}</small>`:``}<small> / ${i}</small>`,`hire`)+Wg(e,r,t)}function Wg(e,t,n){if(!t&&$h(e)){let t=ng(e)[0];if(t){let e=!!n&&n.x===t.x&&n.y===t.y,r=`No Idle Worker to build your ${kh[t.type]}: show the site. Shortcut: the . key`;return`<button class="resource resource-idle find-work needs-builder${e?` showing`:``}" data-find-work title="${r}" aria-label="${r}"><span class="resource-name">Idle${e?``:` <span class="find-hint">· site waiting</span>`}</span><span class="resource-amount">0</span></button>`}}if(!t||!$h(e))return Hg(`resource-idle`,`Idle`,String(t));let r=Zh(e);if(!r.length)return`<div class="resource resource-idle" title="Every Node is at Capacity. Improve a Node, Build a Farm or Expand to make room."><span class="resource-name">Idle</span><span class="resource-amount">${t}</span></div>`;let i=!!n&&r.some(e=>e.x===n.x&&e.y===n.y),a=i?r.length>1?`next ›`:``:`find work`,o=`${t} Idle: ${i?`show the next Node with room`:`find work (show a Node with room)`}. Shortcut: the . key`;return`<button class="resource resource-idle find-work${i?` showing`:``}" data-find-work title="${o}" aria-label="${o}"><span class="resource-name">Idle${a?` <span class="find-hint">· ${a}</span>`:``}</span><span class="resource-amount">${t}</span></button>`}var Gg=(e,t=`and`)=>e.length<=1?e[0]??``:`${e.slice(0,-1).join(`, `)} ${t} ${e[e.length-1]}`;function Kg(e){let t=[];if(e.harvestMultiplier!==1&&e.resources.length===4)t.push(`Every Resource Harvested and Gathered ${e.harvestMultiplier}× faster.`);else if(e.harvestMultiplier!==1){let n=Gg(e.resources.map(e=>`every ${Oh[e]}`));t.push(`${Gg(e.resources.map(e=>wh[e]))} Harvested and Gathered ${e.harvestMultiplier}× faster at ${n}.`)}return e.populationCapGain&&t.push(`+${e.populationCapGain} Population Cap.`),t.join(` `)}function qg(e){let t=e.age();if(!t.next)return`<h3>${$(Sh[t.current.id])}</h3><p class="effect">The latest Age.</p>`;let n=t.next,r=Math.round((n.harvestMultiplier/t.current.harvestMultiplier-1)*100),i;if(t.advancing){let e=Math.round(t.advancing.progress*100);i=`<p class="effect">Advancing to the ${$(Sh[n.id])}…</p><div class="goal-bar"><span style="width:${e}%"></span></div><div class="goal-foot"><span>${e}%</span><span>${Tg(Math.ceil(t.advancing.remainingSeconds))} left</span></div>`}else if(Mg(e,n.cost).length)return i=`<p class="age-later">${$(Ng(e,n.cost))} Follow the Goals: they lead the way.</p>`,`<div class="age-box folded"><div class="upgrade-head"><strong>Next: ${$(Sh[n.id])}</strong></div><p class="effect">Every Harvest ${r}% faster, and new things to Build and Unlock.</p>`+i+`</div>`;else i=`<ul class="requirements">${n.requirements.map(e=>`<li class="${e.met?`met`:``}">${e.met?`✓`:`○`} ${Qg(e.condition)} ${$(Lh(e.condition))}`+(e.met||e.target===1?``:` <span class="muted-small">(${wg(e.progress)} / ${wg(e.target)})</span>`)+`</li>`).join(``)}</ul>`+Lg(e,{type:`advanceAge`},`Advance · ${Tg(n.advanceSeconds)}`,!0);return`<div class="age-box"><div class="upgrade-head"><strong>Next: ${$(Sh[n.id])}</strong></div><p class="effect">Every Harvest ${r}% faster, and new things to Build and Unlock.</p>`+i+`</div>`}function Jg(e){return!e.ageReached&&e.requiredAge?`<span class="badge locked">${$(Sh[e.requiredAge])}</span>`:e.wonderReached===!1?`<span class="badge locked">Wonder</span>`:``}function Yg(e){let t=e.upgrades().filter(e=>e.available),n=t.filter(e=>!e.requiresWonder),r=t.filter(e=>e.requiresWonder&&e.ageReached);return Xg(e,`Upgrades`,n)+Xg(e,`Great Works`,r)}function Xg(e,t,n){if(!n.length)return``;let r=e=>!e.repeatable&&e.owned>0||e.maxUnlocks!==void 0&&e.owned>=e.maxUnlocks,i=e=>Th[e.id]??e.id,a=e=>!e.ageReached,o=n.filter(e=>!r(e)).sort((e,t)=>Number(a(e))-Number(a(t))).map(t=>{let n=e.research();if(n?.upgrade===t.id)return`<div class="research">`+Q(t.id)+Og(`Researching <strong>${$(i(t))}</strong>`,n)+`<p class="effect">${$(Kg(t))}</p></div>`;let r=t.maxUnlocks===void 0?t.owned?`×${t.owned}`:``:`${t.owned} / ${t.maxUnlocks}`,a=(r?`<span class="badge">${r}</span>`:``)+Jg(t);return Rg(e,{type:`unlock`,upgrade:t.id},`Unlock`,i(t),a,`<p class="effect">${$(Kg(t))}</p>`)}).join(``),s=Vg(e,n.filter(t=>!r(t)&&!a(t)&&e.research()?.upgrade!==t.id).map(e=>({type:`unlock`,upgrade:e.id}))),c=n.filter(r);return`<h3>${t}</h3>${s}<div class="commands">${o}</div>${c.length?`<div class="owned-list"><span class="owned-title">Owned · ${c.length}</span>`+c.map(e=>{let t=$(`${i(e)} · ${Kg(e)}`);return`<span role="img" aria-label="${t}" title="${t}">${Q(e.id)}</span>`}).join(``)+`</div>`:``}`}function Zg(e){if(!e.check({type:`hire`}).ok||eg(e)>0)return``;let t=e.combat().defence;return t.garrison>t.soldiers+t.drilling?`<p class="reason">No spare harvesting jobs. Train a Soldier at a Palisade or Barracks.</p>`:`<p class="reason">No spare harvesting jobs. Build a Farm or Improve a Node.</p>`}function Qg(e){if(!e)return``;if(`building`in e)return Q(e.building);if(`upgrade`in e)return Q(e.upgrade);if(`resource`in e&&e.resource)return Q(e.resource);switch(e.type){case`gathers`:case`harvesting`:return Q(`gather`);case`workers`:return Q(`hire`);case`expanded`:case`territory`:case`ruinsFound`:case`richNodes`:return Q(`expand`);case`nodeLevel`:case`age`:return Q(`improve`);case`trades`:return Q(`market`);case`populationCap`:return Q(`house`);case`boostedNodes`:return Q(`build`);case`stoneWalls`:return Q(`stoneWall`);case`soldiers`:return Q(`soldier`);case`raidsRepelled`:return Q(e.enemy??`wolves`);case`densCleared`:return Q(`den`);default:return``}}function $g(e,t){let n=e.age();if(n.current.index===0||e.wonderFinished())return``;let r=n.next;if(r&&t?.type===`age`&&t.age===r.id||!r&&(t?.type===`buildingsStarted`||t?.type===`buildings`)&&t.building===`wonder`)return``;let i=r?{type:`age`,age:r.id}:{type:`buildings`,building:`wonder`,count:1},a=Kh(i,{age:n,resources:e.resources(),buildings:e.buildings(),price:sg(e,i)}),o=r?Sh[r.id]:`Wonder completion`,s=Tg(r?.advanceSeconds??N.buildings.wonder.buildSeconds),c;if(a?.kind===`needs`||a?.kind===`saving`){let t=a.needs.filter(t=>!(`resource`in t)||e.isDiscovered(t.resource)),n=r?Mg(e,r.cost).map(e=>`${wh[e]} (not found yet)`):[];c=`Need `+Gg([...t.map(c_),...n])+(n.length?``:n_(a)),c+=r?` · ${s} to advance`:` · ${s} to build`}else c=a?.kind===`progress`?`${a.label} · ${Tg(Math.ceil(a.remainingSeconds))} left`:a?.kind===`waiting`?`Select the Wonder site and Send a Worker.`:r?`Advance at the Town Center · ${s}`:`Build on open ground · ${s}`;return`<div class="milestone"><div class="goal-head">${o}</div>${c}</div>`}function e_(e){let t=e.goal();if(!t)return`<div class="goal-head">Goals</div><strong>All Goals complete!</strong><p>Keep growing at the Town Center. Repeat Guilds for faster Harvests or Aqueducts for more Workers.</p>`;let n=Object.entries(t.reward).map(([e,t])=>`<span class="part">${Q(e)}${Nh(Math.ceil(t))} ${wh[e]}</span>`).join(` `),r=Hh[t.id]??{title:t.id,hint:``},i=Math.round(t.progress/t.target*100),a=N.goals.find(e=>e.id===t.id)?.condition,o=zh(a,t.progress,t.target,t.complete),s=t.complete?``:`<p>${$(r.hint)}</p>`,c=t.complete||!a?void 0:Kh(a,{age:e.age(),resources:e.resources(),buildings:e.buildings(),campTypes:e.buildingTypes().filter(l_).map(e=>e.id),reach:a.type===`discovered`?o_(e):void 0,discoverDistance:Gh,price:t_(e,a)?sg(e,a):void 0,research:e.research()});if(c?.kind===`waiting`?(i=0,o=`Waiting for a Builder`,s=`<p class="goal-needs">Every Worker is busy, so nobody is building your ${$(kh[c.building])}. Click the site and press <span>Send a Worker</span>.</p>`):c?.kind===`needs`?(i=Math.floor(c.fraction*100),o=`${i}%`,s=`<p class="goal-needs">Still needed: ${c.needs.map(e=>`<span>${`resource`in e?Q(e.resource):Qg(e.condition)} ${$(c_(e))}</span>`).join(`, `)}${n_(c)}</p>`):c?.kind===`saving`?(i=Math.floor(c.fraction*100),o=`Saving up · ${i}%`,s+=`<p class="goal-needs">Still needed: ${c.needs.map(e=>`<span>${Q(e.resource)} ${$(c_(e))}</span>`).join(`, `)}${n_(c)}</p>`):c?.kind===`affordable`?(i=100,o=`Ready`,s+=r_(e,c)):c?.kind===`ready`?(i=100,o=`Ready`,s=`<p>Everything is in place. Advance at the Town Center · ${Tg(e.age().next.advanceSeconds)}.</p>`):c?.kind===`reach`?(i=Math.floor(c.progress*100),o=`${c.reach} of ${c.distance}+ tiles out`):c?.kind===`progress`&&(i=Math.floor(c.progress*100),o=`${a?.type===`buildProgress`?`Halfway reward`:c.label} · ${Tg(Math.ceil(c.remainingSeconds))} left`,c.label===`Advancing`&&(s=`<p>Your colony is Advancing. The new Age arrives when the bar fills.</p>`)),c?.kind===`needs`&&(s+=`<p>Advance at the Town Center · ${Tg(e.age().next.advanceSeconds)}</p>`),!t.complete&&a?.type===`soldiers`&&e.combat().defence.drilling>0&&(o=`A Soldier is drilling…`),!t.complete&&a?.type===`densCleared`){let t=e.combat(),n=e.townCenter,r=[...t.dens].sort((e,t)=>Math.abs(e.x-n.x)+Math.abs(e.y-n.y)-(Math.abs(t.x-n.x)+Math.abs(t.y-n.y)))[0];if(r){let e=r.strength-t.soldierDefence;s+=`<p class="goal-needs">${Q(`den`)} Den Strength ${wg(r.strength)} · your Soldiers ${wg(t.soldierDefence)}`+(e>0?` · ${wg(e)} short: train more Soldiers`:` · ready to clear`)+` <button type="button" class="tip-show" data-show-tile="${r.x},${r.y}" aria-label="Show the Wolf Den">Show ›</button></p>`,i=Math.min(99,Math.floor(t.soldierDefence/r.strength*100)),o=e>0?`Soldiers ${wg(t.soldierDefence)} / ${wg(r.strength)}`:`Ready: click the Den`}}if(!t.complete&&a?.type===`stoneWalls`){let t=e.buildings().find(e=>e.type===`palisade`&&e.finished);s+=t?`<p class="goal-needs"><button type="button" class="tip-show" data-show-tile="${t.x},${t.y}">Show a Palisade ›</button></p>`:`<p class="goal-needs">Build a Palisade on open ground first.</p>`}if(!t.complete&&a?.type===`raidsRepelled`){let t=e.combat(),n=Cg(t,e.townCenter),r=!!t.raid&&t.defence.defence<t.raid.strength;n&&(s+=`<p class="goal-needs raid-goal${r?` urgent`:t.raid?` holds`:``}">${$(n)}</p>`),t.raid&&(i=Math.floor(t.raid.progress*100),o=t.raid.fight===void 0?`Arriving in ${mg(t.raid.arrivesIn)}`:`Fighting!`)}if(t.complete&&(a?.type===`raidsRepelled`||a?.type===`densCleared`)){let t=e.combat();(a.type===`densCleared`?t.noDens:t.noRaids)&&(s+=`<p class="goal-ready">Your Territory leaves no Fog ${a.type===`densCleared`?`deep enough for a Den to hide in`:`for enemies to come out of`}, so this Goal is yours.</p>`)}return!t.complete&&c?.kind!==`waiting`&&c?.kind!==`progress`&&t.index>=i_&&(s+=a_(e,a)),!t.complete&&a?.type===`boostedNodes`&&c?.kind!==`waiting`&&c?.kind!==`progress`&&(s+=s_(e)),`<div class="goal-head">Goal ${t.index+1} of ${t.total}</div><strong>${Qg(a)}${$(r.title)}</strong>`+s+`<div class="goal-bar"><span style="width:${i}%"></span></div><div class="goal-foot"><span>${o}</span><span>Reward: ${n}</span></div>`+(t.complete?Lg(e,{type:`claimGoal`},`Claim reward`,!0):``)+$g(e,t.complete?void 0:a)}function t_(e,t){return t.type===`unlocked`?e.upgrades().some(e=>e.id===t.upgrade&&e.ageReached):t.type===`buildings`||t.type===`buildingsStarted`?e.buildingTypes().some(e=>e.id===t.building&&e.ageReached):!1}function n_(e){return e.stalled?` <span class="goal-wait stalled">(no ${$(wh[e.stalled])} coming in)</span>`:e.wait===void 0?``:` <span class="goal-wait">(about ${Tg(Yh(e.wait))} to save)</span>`}function r_(e,t){if(t.action===`build`)return`<p class="goal-ready">You can afford it now.</p>`;if(t.busy)return`<p class="goal-ready">You can afford it. Unlock it once ${$(Th[t.busy])} finishes Researching.</p>`;let n=e.townCenter;return`<p class="goal-ready">You can afford it now. Unlock it at the Town Center. <button type="button" class="tip-show" data-show-tile="${n.x},${n.y}" aria-label="Show the Town Center">Show ›</button></p>`}var i_=5;function a_(e,t){let n=og(e,t);if(!n)return``;let r=e.buildings().some(e=>e.type===`market`&&e.finished),i=n===`wood`&&r?Wh:Uh[n],a=ug(e,n),o=a?` <button type="button" class="tip-show" data-show-tile="${a.x},${a.y}" aria-label="Show a ${$(Oh[n])}">Show ›</button>`:``;return`<p class="goal-tip">${$(i)}${o}</p>`}function o_(e){let t=e.townCenter,n=0;for(let r of e.tiles())r.view.kind===`territory`&&(n=Math.max(n,Math.abs(r.x-t.x)+Math.abs(r.y-t.y)));return n}function s_(e){let t=dg(e);if(!t)return`<p class="goal-tip">Every Node you have is sped up. Expand to find more, then Build a Camp beside them.</p>`;let n=Gg([...new Set(e.wouldBoost(t.tile,t.building).map(t=>{let n=e.building(t);return n?kh[n.type]:Oh[e.node(t).resource]}))]);return`<p class="goal-tip">Best spot: a ${$(kh[t.building])} on open ground beside your ${$(n)}. <button type="button" class="tip-show" data-show-tile="${t.tile.x},${t.tile.y}" aria-label="Show the best spot for a ${$(kh[t.building])}">Show ›</button></p>`}function c_(e){return`resource`in e?`${wg(e.short)} ${wh[e.resource]}`:Lh(e.condition)+(e.target===1?``:` (${wg(e.progress)} / ${wg(e.target)})`)}var l_=e=>e.boostMultiplier!==1&&e.boostResources.length>0,u_=(e,t=`and`)=>Gg(e.boostResources.map(e=>Oh[e]),t),d_=e=>`${Math.round((e-1)*100)}%`;function f_(e){let t=[];e.populationCapGain&&t.push(`+${e.populationCapGain} Population Cap.`),e.defence&&t.push(`+${e.defence} Defence${e.garrison?` · ${e.garrison} Soldier posts`:``}.`),l_(e)&&t.push(`Every ${u_(e)} next to it Harvests ${d_(e.boostMultiplier)} faster.`);let n=Ah[e.id];return n&&t.push(n),t.join(` `)}function p_(e,t,n,r){if(!l_(n))return``;let i=e.wouldBoost(t,n.id);if(!i.length)return`<p class="warn">${r?`Speeding up nothing`:`Would speed up nothing`}: no ${$(u_(n,`or`))} next to this tile.</p>`;let a=i.map(t=>Oh[e.node(t).resource]),o=[...new Set(a)].map(e=>{let t=a.filter(t=>t===e).length;return t>1?`${t} × ${e}`:e});return`<p class="good">${r?`Speeding up`:`Would speed up`}: ${$(o.join(`, `))}</p>`}function m_(e,t,n){let r=e.buildingTypes().map(n=>{let r=n.ageReached?`<span class="muted-small">${Tg(n.buildSeconds)}</span>`:Jg(n),i=`<p class="effect">${$(f_(n))}</p>`+p_(e,t,n,!1);return Rg(e,{type:`build`,tile:t,building:n.id},`Build`,kh[n.id],r,i)}).join(``),i=Vg(e,e.buildingTypes().map(e=>({type:`build`,tile:t,building:e.id})));return`<h2>${$(n)}</h2><p class="lede">Build here. An Idle Worker walks over and builds it.</p><h3>${Q(`build`)}Build</h3>${i}<div class="commands">${r}</div>`}function h_(e,t,n,r,i=``){let a=e.check(t),o=$(JSON.stringify(t)),s=a.ok?``:`. ${Vh(a.rejection)}`,c=a.ok?``:` title="${$(Vh(a.rejection))}"`;return`<button class="compact${a.ok&&i?` ${i}`:``}" data-action="${o}" aria-label="${$(r+s)}"${a.ok?``:` disabled`}${c}>${$(n)}</button>`}function g_(e){return`<h3>Trades</h3>`+e.trades().map(t=>`<div class="trade-row"><span class="trade-label">${wg(t.give.amount)} ${$(wh[t.give.resource])} → ${wg(t.get.amount)} ${$(wh[t.get.resource])}</span>`+[1,10,100].map(n=>h_(e,{type:`trade`,trade:t.id,...n>1?{lots:n}:{}},`×${n}`,`Trade ${wg(t.give.amount*n)} ${wh[t.give.resource]} for ${wg(t.get.amount*n)} ${wh[t.get.resource]}`)).join(``)+`</div>`).join(``)}function __(e){if(e===1)return`Waiting for a Builder: every Worker is busy. Free one up (or Hire one) and they will walk over and build it.`;let t=e-1;return`Waiting for a Builder, ${Fh(e)} in line: ${t} older ${t===1?`site goes`:`sites go`} first. Hire or Unassign more Workers to build them side by side.`}function v_(e,t){if(t.builder!==void 0||e.workforce().idle>0)return``;let n=rg(e);if(!n)return``;let r=e.building(n),i=r?kh[r.type]:Oh[e.node(n).resource];return Lg(e,{type:`unassign`,node:n},`Send a Worker`,!0,`from ${$(i)}`)}function y_(e,t){let n=e.check({type:`helpBuild`,site:t});return n.ok?`<p class="help-line">Click the site to help: each click builds a little${t.builder===void 0?` (up to half way without a Builder)`:``}.</p>`:n.rejection.code===`needsBuilder`?`<p class="help-line done">Half built by hand: a Builder has to finish it.</p>`:``}function b_(e){let{log:t}=e.combat();if(!t.length)return``;let n=t.map(e=>{let t=Bh(e.won?e.loot:e.lost)||`nothing`;return`<li class="${e.won?`won`:`lost`}"><span>${Q(e.enemy)}${e.milestone?e.milestone+`% `:``}${e.won?`Held`:e.damaged?`Damaged`:`Raided`} · ${e.defence} vs ${e.strength}</span><span>${e.won?`+`:`−`}${$(t)}</span></li>`}).join(``);return`<h3>${Q(`wolves`)}Raid log</h3><ul class="raid-log">${n}</ul>`}function x_(e){let t={type:`trainSoldier`},n=e.check(t),r=!n.ok&&n.rejection.code===`noIdleWorker`&&!e.training().queued?ig(e):void 0,i=r&&e.node(r);if(!r||!i||!e.check({type:`trainSoldier`,from:r}).ok)return Lg(e,t,`Train a Soldier`,!0);let a=e.building(r),o=a?kh[a.type]:Oh[i.resource];return Lg(e,{type:`trainSoldier`,from:r},`Train a Soldier`,!0)+`<p class="muted-small train-from">No Worker is Idle, so a Harvester leaves the ${$(o)}: ${Q(i.resource)}−${Ph(i.harvestRatePerWorker).replace(`/s`,` ${$(wh[i.resource])}/s`)} while they serve. Stand one down later and they come home Idle.</p>`}function S_(e){let t=e.combat(),n=t.defence,r=n.soldiers+n.drilling,i=n.nextReadyIn===void 0?`Each Soldier adds +${wg(n.soldierStrength)} Defence.`:`${n.drilling} drilling. Next Soldier ready in ${Tg(Math.ceil(n.nextReadyIn))}.`;return`<h3>${Q(`defence`)}Defence ${wg(n.defence)}</h3><p class="defence-line">${$(_g(n))}</p>`+(Cg(t,e.townCenter)?`<p class="raid-line${t.raid&&t.defence.defence<t.raid.strength?` urgent`:``}">${$(Cg(t,e.townCenter))}</p>`:``)+`<p class="muted-small">Colony posts ${r}/${n.garrison}. ${$(i)}</p>`+x_(e)+b_(e)+(r?`<div class="compact-row">${h_(e,{type:`dismissSoldier`},`Stand one down`,`Stand a Soldier down: they walk home an Idle Worker`)}</div>`:``)}function C_(e){let t=e.combat().repairIn;return t===void 0?``:`, or it fixes itself in ${mg(t)}`}function w_(e,t){let n=e.buildingTypes().find(e=>e.id===t.type),r=t.stoneWall?`Stone Wall`:$(kh[t.type]);if(t.finished){if(t.damaged)return`<h2>${Q(t.type)}${r}</h2><p class="warn">Siege damage has stopped this Building’s Harvest bonus.</p><p>Repair restores its effect immediately${C_(e)}. ${$(f_(n))}</p>`+Lg(e,{type:`repair`,tile:{x:t.x,y:t.y}},`Repair`,!0,`Free`);let i=t.stoneWall?{...n,defence:(n.defence??0)+t.wallBonus}:n,a=t.stoneWall===!1&&t.wallBonus?Lg(e,{type:`upgradeWall`,tile:{x:t.x,y:t.y}},`Stone Wall · +${t.wallBonus} Defence`):``;return`<h2>${Q(t.stoneWall?`stoneWall`:t.type)}${r}</h2><p>${$(f_(i))}</p>${p_(e,t,n,!0)}`+(t.type===`market`?g_(e):``)+a+(n.garrison?S_(e):``)}let i=t.builder===void 0?__(t.queuePosition??1):t.builderArrived?`Being built.`:`A Builder is on the way.`,a=Math.round(t.progress*100);return`<h2>${Q(t.type)}${r} <span class="muted-small">under construction</span></h2><p>${$(i)}</p>`+v_(e,t)+y_(e,t)+`<div class="goal-bar"><span style="width:${a}%"></span></div><div class="goal-foot"><span>${a}%</span><span>${Tg(Math.ceil(t.remainingSeconds))} of building left</span></div><p class="effect" style="margin-top:10px">When finished: ${$(f_(n))}</p>`}var T_=e=>e>=10?wg(e):String(Math.round(e*100)/100);function E_(e,t){let n=e.check({type:`assign`,node:t}),r=e.node(t);return n.ok||r.assigned>0&&n.rejection.code===`noIdleWorker`?``:Pg(n.rejection)}function D_(e,t,n){let r=e.workers().filter(e=>e.task.type===`walkingToNode`&&e.task.node.x===t.x&&e.task.node.y===t.y).length,i=`<small>(${Ph(n.harvestRatePerWorker)} per Worker)</small>`;return r?n.harvestRate===0?`<span class="walking-out">${Ph(n.harvestRatePerWorker*r)} soon</span> <small>(walking out)</small>`:`${Ph(n.harvestRate)} <small>(+${Ph(n.harvestRatePerWorker*r)} soon)</small>`:`${Ph(n.harvestRate)} ${i}`}function O_(e,t,n){let r=e.node(t),i=wh[r.resource];return`<h2>${Q(r.resource)}${$(n)}</h2><dl><dt>Resource</dt><dd>${$(i)}${r.rich?` <span class="badge">Rich</span>`:``}</dd><dt>Level</dt><dd>${r.level}</dd><dt>Workers</dt><dd class="stepper">`+h_(e,{type:`unassign`,node:t},`−`,`Unassign a Worker`)+`<span class="count">${r.assigned} / ${r.capacity}</span>`+h_(e,{type:`assign`,node:t},`+`,`Assign a Worker`,`invite`)+`</dd><dt>Harvest</dt><dd>${D_(e,t,r)}</dd>`+(r.buildingBonus===1?``:`<dt>Building bonus</dt><dd class="good">+${d_(r.buildingBonus)} Harvest</dd>`)+`</dl>`+E_(e,t)+Lg(e,{type:`gather`,node:t},`Gather ${i}`,!0,`+${T_(r.gatherAmount)}`)+`<h3>Improve</h3>`+(r.improving?Og(`Improving to Level ${r.level+1}`,r.improving)+`<p class="effect">Capacity ${r.capacity} → ${r.nextLevel.capacity}, ${Ph(r.harvestRatePerWorker)} → ${Ph(r.nextLevel.harvestRatePerWorker)} per Worker</p>`:`<div class="commands">`+Rg(e,{type:`improve`,node:t},`Improve`,`Level ${r.level+1}`,``,`<p class="effect">Capacity ${r.capacity} → ${r.nextLevel.capacity}, ${Ph(r.harvestRatePerWorker)} → ${Ph(r.nextLevel.harvestRatePerWorker)} per Worker</p>`)+`</div>`)}function k_(e,t){let n=t.map(e=>({x:e.x,y:e.y}));return`<h2>${Q(`expand`)}Expand ${n.length} tiles</h2><p>The outlined tiles join your Territory together, for the total below.</p>`+Lg(e,{type:`expandMany`,tiles:n},`Expand ${n.length} tiles`,!0)+`<p class="hint"><strong>Shift-click</strong> a tile to add or take it out, <strong>Shift-drag</strong> to add several, <strong>＋ Around</strong> to add the ring around them. <strong>Esc</strong> clears.</p>`}function A_(e,t){let n=e.check({type:`expand`,tile:t});return!n.ok&&n.rejection.code!==`cannotAfford`?``:`<p class="hint">Several at once: <strong>Shift-click</strong> or <strong>Shift-drag</strong> more tiles, or press <strong>＋ Around</strong> above the tile.</p>`}function j_(e,t,n){let r=e.building(t),i=e.demolishRefund(t);if(!r||!i)return``;let a=`${t.x},${t.y}`;if(!n)return`<div class="demolish"><button type="button" class="demolish-ask" data-demolish-ask="${a}">Demolish…</button></div>`;let o=r.stoneWall?`Stone Wall`:$(kh[r.type]),s=e.buildingTypes().find(e=>e.id===r.type),c=Object.keys(i).length?`<strong>${$(Bh(i))}</strong>`:`nothing`,l=r.finished?`half the price of your latest ${r.stoneWall?`Palisade plus the wall upgrade`:o}`:`all of it, as it isn’t finished`,u=e.node(t),d=[u&&u.assigned>0?`its ${u.assigned===1?`Worker goes`:`Workers go`} home`:``,u&&u.level>1?`its Level ${u.level} is lost`:``,r.builder===void 0?``:`its Builder goes home`,r.finished&&s.populationCapGain>0?`your Population Cap drops by ${s.populationCapGain}`:``].filter(Boolean),f=``;if(r.defenders){let{posted:t,lostOnDemolition:n}=r.defenders,i=e.combat(),a=i.defence.defence-n,o=i.raid?hg(a,i.raid.strength).short:0,s=t?`${t} ${t===1?`Soldier returns`:`Soldiers return`} home. `:``,c=o?`<strong>${o} short against this Raid.</strong>`:``;f=`<p class="defence-loss">${Q(`defence`)}Defence ${i.defence.defence} → ${a}</p>`+(s||c?`<p>${s}${c}</p>`:``)}let{attrs:p,rejection:m}=Ig(e,{type:`demolish`,tile:{x:t.x,y:t.y}},`Demolish this ${kh[r.type]}`);return`<div class="demolish confirming" role="group" aria-label="Demolish this ${o}?"><p><strong>Demolish this ${o}?</strong> You get back ${c} (${l})${d.length?`; ${$(d.join(`, `))}`:``}.</p>`+f+`<div class="demolish-buttons"><button type="button" class="demolish-go" ${p}>Demolish</button><button type="button" class="demolish-cancel" data-demolish-cancel>Keep it</button></div>`+Pg(m)+`</div>`}function M_(e,t,n,r=!1){return P_(e,t,n)+j_(e,t,r)}function N_(e,t){let n=e.combat(),r=n.dens.find(e=>e.x===t.x&&e.y===t.y);if(!r)return``;let i=r.strength-n.soldierDefence,a=Object.entries(r.reward).map(([e,t])=>`<span class="part">${Q(e)}${wg(t)}</span>`).join(` `);return`<h2>${Q(`den`)}Wolf Den</h2><p class="lede">Wolves come from Dens like this one. Nobody can Expand next to it while it stands.</p><p class="defence-line">Strength <strong>${wg(r.strength)}</strong> · your ready Soldiers bring <strong>${wg(n.soldierDefence)}</strong>`+(i>0?` <span class="den-short">(${wg(i)} short)</span>`:``)+`</p><p class="muted-small">Only Soldiers march out: walls stay home. Nobody is lost either way.</p><p class="den-reward-line">Reward: ${a}</p>`+Lg(e,{type:`clearDen`,den:t},`Clear the Den`,!0)+(n.densCleared?`<p class="muted-small">Dens cleared: ${n.densCleared}.</p>`:``)}function P_(e,t,n){if(n.kind===`terrain`)return n.terrain===`water`?`<h2>Lake</h2><p>Open water. It can't be Expanded into; your Territory grows around it.</p>`:`<h2>Mountain</h2><p>Bare rock. It can't be Expanded into; your Territory grows around it.</p>`;if((n.kind===`scouted`||n.kind===`fog`)&&n.den)return N_(e,t);if(`guardian`in n&&n.guardian)return`<h2>${Q(`guardian`)}Guarded Ruins</h2><p class="defence-line">Guardian Strength <strong>${n.guardian}</strong> · ready Soldiers <strong>${e.combat().soldierDefence}</strong></p><p>Only Soldiers can challenge the guardian. They return unharmed and bring back the treasure when you Expand.</p>`+Lg(e,{type:`expand`,tile:t},`Clear and Expand`,!0)+A_(e,t);if(n.kind===`scouted`){let r=n.content;return`<h2>${$(r.type===`node`?Oh[r.resource]:r.type===`ruins`?`Ruins`:Dh(r))} <span class="muted-small">Scouted</span></h2><p>Your Watchtower can see this far. It isn't yours yet: Expand into it to claim it.</p>`+Lg(e,{type:`expand`,tile:t},`Expand`)+A_(e,t)}if(n.kind===`fog`)return(n.glint?`<h2>Fog</h2><p>Something glints in the Fog here: a Resource, or Ruins. Expand into it to find out.</p>`:`<h2>Fog</h2><p>Nobody knows what lies here yet. Expand into it to find out.</p>`)+Lg(e,{type:`expand`,tile:t},`Expand`)+A_(e,t);let{content:r}=n;switch(r.type){case`townCenter`:return`<h2>${Q(`townCenter`)}Town Center</h2><p class="lede">Your colony's home. Workers are Hired here and wait here while Idle.</p>`+Lg(e,{type:`hire`},`Hire Worker`)+Ag(e)+Zg(e)+kg(e)+qg(e)+Yg(e);case`plain`:{let n=e.building(t);return n?.finished&&e.node(t)?O_(e,t,kh[n.type]):n?w_(e,n):m_(e,t,Dh(r))}case`node`:return O_(e,t,`${r.rich?`Rich `:``}${Oh[r.resource]}`);case`terrain`:return``;case`ruins`:if(e.building(t)){let n=e.building(t);return n.finished&&e.node(t)?O_(e,t,kh[n.type]):w_(e,n)}return`<h2>Ruins</h2><p>Old stones from a people long gone. You found their treasure here; nothing more remains to Build on.</p>`}}function F_(e,t){e.innerHTML=`<div class="resource-bar"></div><aside class="panel" hidden></aside><section class="goal-card" aria-label="Goal"></section><div class="notice" role="status" aria-live="polite"></div><div class="celebration" hidden role="status" aria-live="polite"></div><div class="victory" hidden><div class="victory-card" role="dialog" aria-modal="true" aria-labelledby="victory-title"></div></div><button class="new-game" type="button">New Game</button><div class="away" hidden><div class="away-card" role="dialog" aria-modal="true" aria-labelledby="away-title"></div></div>`;let n=e.querySelector(`.away`);n.addEventListener(`click`,e=>{e.target.closest(`.away-close`)&&(n.hidden=!0)});let r=e.querySelector(`.resource-bar`),i=e.querySelector(`.panel`),a=e.querySelector(`.notice`),o=e.querySelector(`.goal-card`),s=null,c=null,l=null,u=e.querySelector(`.victory`);u.addEventListener(`click`,e=>{e.target.closest(`.victory-close`)&&(u.hidden=!0)});function d(e){let t=e.wonderFinished(),n=l===!1&&t;l=t,n&&f(e)}function f(e){let{workers:t}=e.workforce(),n=e.tiles().filter(e=>e.view.kind===`territory`).length,r=e.buildings().filter(e=>e.finished).length;u.querySelector(`.victory-card`).innerHTML=`<div class="victory-crown">★</div><h2 id="victory-title">Your Wonder stands!</h2><p>From a single Worker in the Fog to a ${$(Sh[e.age().current.id])} colony. You have won.</p><ul><li><span>Workers</span><strong>${t}</strong></li><li><span>Territory</span><strong>${n} tiles</strong></li><li><span>Buildings</span><strong>${r}</strong></li></ul>`+(e.combat().raid?.milestone?`<p>The Wonder has drawn a Siege. Check your Defence when you return to the map. Your victory is secure.</p>`:``)+`<p>Great Works are open at the Town Center. Found the Guilds to speed up every Harvest, or build Aqueducts to make room for more Workers.</p><button class="victory-close" type="button">Keep playing</button>`,u.hidden=!1,u.querySelector(`.victory-close`).focus()}let p=e.querySelector(`.celebration`),m;function h(e){let t=e.age().current,n=c!==null&&t.index>c;c=t.index,n&&(p.innerHTML=`<div class="celebration-title">The ${$(Sh[t.id])}</div><div class="celebration-sub">Your colony has Advanced. Every Harvest is faster, and new things await.</div>`,p.hidden=!1,p.classList.remove(`show`),p.offsetWidth,p.classList.add(`show`),clearTimeout(m),m=setTimeout(()=>p.hidden=!0,4500))}let g,_;function v(e){let t=e.research()?.upgrade??null,n=_&&_!==t?_:null;if(_=t,!n)return;let r=e.upgrades().find(e=>e.id===n);a.innerHTML=`<strong>${$(Th[n]??n)} researched!</strong>${r?` `+$(Kg(r)):``}`,a.classList.add(`visible`),clearTimeout(y),y=setTimeout(()=>a.classList.remove(`visible`),5e3)}let y;function b(e){let t=new Set(e.resources().map(e=>e.id)),n=s?[...t].filter(e=>!s.has(e)):[];s=t,n.length&&(a.innerHTML=n.map(e=>`<strong>${$(wh[e])} Discovered!</strong> You can now Harvest it and Unlock Upgrades for it.`).join(`<br>`),a.classList.add(`visible`),clearTimeout(y),y=setTimeout(()=>a.classList.remove(`visible`),5e3))}e.querySelector(`.new-game`).addEventListener(`click`,()=>{confirm(`Start a new game? Your current colony will be lost.`)&&(s=null,c=null,_=void 0,l=null,C=!0,t.newGame())});let x=-1/0,S=null,C=!0,w=(e,n)=>{let r=e?.closest(`button[data-action]`);if(r&&!r.disabled&&r.getAttribute(`aria-disabled`)!==`true`){let e=JSON.parse(r.dataset.action),i=r.getBoundingClientRect(),a=n??{x:i.left+i.width/2,y:i.top+i.height/2};t.dispatch(e,a),r.classList.remove(`pressed`),r.offsetWidth,r.classList.add(`pressed`),C=!0}},T=null,E=e=>{let t=e,n=t?.closest(`button[data-demolish-ask]`);if(n)T=n.dataset.demolishAsk;else if(t?.closest(`button[data-demolish-cancel]`)||t?.closest(`button.demolish-go:not(:disabled)`))T=null;else return;C=!0},D=e=>{let n=e?.closest(`button[data-show-tile]`);if(n){let[e,r]=n.dataset.showTile.split(`,`).map(Number);t.showTile({x:e,y:r}),C=!0}else e?.closest(`button[data-find-work]`)&&(t.findWork(),C=!0)},O=xh(i,w);return e.addEventListener(`pointerdown`,e=>{e.pointerType!==`mouse`&&e.target.closest(`.command`)||e.button===0&&(w(e.target,{x:e.clientX,y:e.clientY}),E(e.target),D(e.target))}),e.addEventListener(`click`,e=>{e.detail===0&&(w(e.target),E(e.target),D(e.target))}),{showVictory:f,announce(e){a.innerHTML=e,a.classList.add(`visible`),clearTimeout(y),y=setTimeout(()=>a.classList.remove(`visible`),5e3)},showAwaySummary(e,t){let r=Object.entries(e.gained).filter(([,e])=>e>=1).map(([e,t])=>`<li><span>${$(wh[e])}</span><strong>+${wg(t)}</strong></li>`).join(``),i=e.rate??1,a=i===.25?`a quarter`:i===.5?`half`:`${Math.round(i*100)}%`,o=e.secondsCredited-(e.secondsReduced??0),s=e.secondsReduced?`<p class="muted">The first ${Tg(o)} played out as usual. After that your Workers Harvested at ${a} of their usual rate, and building, Research and Advancing waited for you.</p>`:``,c=e.secondsAway>e.secondsCredited?`<p class="muted">Offline earnings are capped at ${Tg(t)} away, so they stopped there.</p>`:``;n.querySelector(`.away-card`).innerHTML=`<h2 id="away-title">While you were away</h2><p>You were gone for <strong>${e.secondsAway>=172800?`${Math.floor(e.secondsAway/86400)} days`:Tg(e.secondsAway)}</strong>.</p>`+(e.advancedTo?`<p class="age-arrived">While you were away, your colony Advanced to the <strong>${$(Sh[e.advancedTo])}</strong>!</p>`:``)+s+c+(r?`<ul>${r}</ul>`:`<p class="muted">No Workers were Harvesting, so nothing was gained.</p>`)+`<button class="away-close" type="button">Continue</button>`,n.hidden=!1,n.querySelector(`.away-close`).focus()},render(e,t,n=[]){b(e),v(e),h(e),d(e);let a=n.length>1&&!!t&&n.some(e=>e.x===t.x&&e.y===t.y),s=t?`${t.x},${t.y}${a?`+${n.map(e=>`${e.x},${e.y}`).join(`;`)}`:``}`:null,c=performance.now();if(!C&&s===S&&c-x<200)return;C=!1,s!==S&&O(),S=s,x=c,Eg(r,Ug(e,t)),Eg(o,e_(e));let l=e.goal(),u=l?.complete?l.id:null;u&&u!==g&&(o.classList.remove(`ready-pop`),o.offsetWidth,o.classList.add(`ready-pop`)),g=u,o.classList.toggle(`complete`,l?.complete===!0),o.classList.toggle(`first`,l?.index===0&&!l.complete);let f=t?e.tile(t.x,t.y):void 0;i.hidden=!f,T!==s&&(T=null),Eg(i,t&&f?a?k_(e,n):M_(e,t,f,T!==null):``)}}}var I_=[{iteration:75,date:`2026-12-17`,title:`Wolves you can see fight`,changes:[`Packs gather at their Den, then run in fast and fight your Soldiers at the edge of your Territory. Your Soldiers leave their posts to meet them, and the result comes when the fight ends.`,`Packs keep pace with a growing colony, and each one you drive off makes the next bolder. Losing one costs a little from your stockpiles, never Buildings or Workers.`,`Clearing a Wolf Den: your Soldiers storm it, it caves in with a rumble and a cloud of smoke, and its loot and the land around it are yours.`]},{iteration:74,date:`2026-12-15`,title:`Goals ring when they are ready`,changes:[`The moment you meet a Goal, a soft bell rings and the Goal card pops with a burst of gold, so you notice it even while you are busy on the map.`]},{iteration:73,date:`2026-12-15`,title:`No red for what you haven't found`,changes:[`Costs in a Resource you haven't found yet (Stone or Gold early on) show in grey, not red, across Upgrades, the build grid and every button. Their tips say "Costs Gold, which you haven't found yet."`,`The Goal card's next-Age line lists such a Resource as "(not found yet)" instead of counting down a shortfall.`]},{iteration:72,date:`2026-12-15`,title:`A calmer first look`,changes:[`Until you find Stone, the Town Center shows a short note about the next Age instead of a wall of red costs. Follow the Goals and the full card appears once you can save up for it.`]},{iteration:71,date:`2026-12-15`,title:`Time away is a head start`,changes:[`A short break (up to 5 minutes) still plays out as usual.`,`Past that, your Workers Harvest at a quarter of their usual rate, for up to 2 hours away. Building, Research, Training and Advancing wait for you.`,`The "While you were away" card explains how your time away was counted, and when it hit the cap.`]},{iteration:70,date:`2026-12-15`,title:`Train a Soldier in one click`,changes:[`With no Worker Idle, Train a Soldier now takes a Harvester straight from a Node. The panel shows which one and how much it costs, for example "−0.94 Food/s while they serve".`,`The Harvester comes from the Resource you have the most of saved up, and walks straight to the Palisade.`]},{iteration:69,date:`2026-12-15`,title:`Ready for the next pack`,changes:[`After a fight, the result card tells you how strong the next pack will be and how many Soldiers to train if your Defence falls short.`,`The Defence notice under the Resource bar shows what to do when you are short ("Train 1 Soldier ›", or "Build a Palisade ›" when the posts are full). Click it to go to your Palisade.`,`The Palisade panel and the Goal card show the next pack's Strength against your Defence, even between Raids.`]},{iteration:68,date:`2026-12-15`,title:`Repairs and defence lessons`,changes:[`A Building a Siege damaged now fixes itself two minutes later, even while you are away. Repair is still free if you want it sooner.`,`The notice under the Resource bar shows the repair and your Defence against the next Siege side by side.`,`Raiders wait until you have claimed the Stone Wall Goal, and Sieges until the Tower Goal. A colony from before combat learns its defences first and meets Wolves until then.`]},{iteration:67,date:`2026-12-15`,title:`Combat check-up`,changes:[`A colony that has Expanded over every edge of the Fog no longer waits forever for a pack or a Den: those Goals are yours to Claim.`,`The repair notice fits between the Goal card and the panel on narrow windows.`]},{iteration:66,date:`2026-12-15`,title:`The Last Siege`,changes:[`Stronger Sieges come at 50% and 100% of the Wonder. Each gets a full warning, even when you finish while away. Your Wonder is safe either way.`,`Look for stone guardians at distant Ruins. Ready Soldiers drive them off as you Expand and claim the treasure.`]},{iteration:65,date:`2026-12-15`,title:`City Towers`,changes:[`Build a Tower on open ground in the City Age. Each finished Tower adds 5 Defence and two Soldier posts.`,`Select a Tower to train Soldiers, check the Siege countdown or review your Raid log.`]},{iteration:64,date:`2026-12-15`,title:`City Sieges`,changes:[`City Sieges give you two and a half minutes to prepare. Hold the line to recover Wood and Stone for the Wonder.`,`A breach can stop one Harvest bonus. Click the repair notice or the red marker on the Building to fix it immediately for free.`]},{iteration:63,date:`2026-12-15`,title:`Town defences`,changes:[`Build the Barracks on open ground for six posts. Every ready Soldier gains 1 Defence while it stands. New Soldiers drill in 5 seconds.`,`Select a finished Palisade to raise a Stone Wall for 400 Stone. Your Soldiers stay put and the colony gains 3 Defence immediately.`]},{iteration:62,date:`2026-12-15`,title:`Raiders at the gates`,changes:[`From the Town Age, Raiders come for Gold and Stone. Look for their red pennant and a full minute of warning, plus 30 seconds if a Watchtower spots them.`,`Check the Defence chip before they arrive. Dens still pay for clearing, but Raiders travel independently of Wolves.`]},{iteration:61,date:`2026-12-15`,title:`Wolf Dens`,changes:[`Packs now come from Wolf Dens out in the Fog, which you can always see. Nobody can Expand next to a Den while it stands.`,`Click a Den: with enough ready Soldiers (Palisade walls stay home), they clear it for a good reward. With every Den cleared, only weaker strays come until a new Den is found.`,`A Watchtower that can see where a pack comes out gives you 30 more seconds of warning. The Palisade keeps a log of your latest fights.`]},{iteration:60,date:`2026-12-15`,title:`Every Level up to 10 has its own look`,changes:[`Improved Nodes and Farms keep growing past Level 5. Forests add sawn planks, a firewood rack, a saw shed, a stone lodge and an ancient pine; Quarries a mason’s bench, a taller stack, an arch, an obelisk and a marble statue.`,`Gold Mines get a strongbox, a second cart, a glowing smelter, ingots and a crown of gold crystals; Berry Bushes and Farms grow crates, a wheelbarrow, a hen house, a windmill, a well, and a golden harvest at Level 10.`,`The pennant becomes a banner at Level 6, grows and turns royal purple, and a glowing crown tops every Level 10. Past Level 10 the crowned look stays; the panel still shows the exact Level.`]},{iteration:59,date:`2026-12-15`,title:`Wolves in the Fog`,changes:[`Build a Palisade and train Soldiers there from Idle Workers. Each ready Soldier and Palisade adds to your Defence.`,`Wolf packs now come out of the Fog. A banner says where they come from, counts down, and tells you whether your Defence will hold. Show takes you to the tile they will strike.`,`Hold them off for loot. If they get through, they carry off part of your stores (never your Buildings or Workers). Raids wait while you are away.`,`Between packs, a chip under the Resource bar shows your Defence, the next pack’s Strength and when it comes. Click it to go to a Palisade.`]},{iteration:58,date:`2026-12-15`,title:`Hire several Workers at once`,changes:[`At the Town Center, Max Hires as many Workers as your Food, housing and the training line allow, and ×5 Hires five. Each button shows the total first.`,`The training line shows a dot per Worker (the first fills as it trains) and how much room is left. It now holds 10.`,`Changed your mind? Cancel last takes the last Worker out of the line and gives back exactly what you paid.`]},{iteration:57,date:`2026-12-15`,title:`The road to the Wonder`,changes:[`From the Village Age, follow your next Age or the Wonder alongside your current Goal.`,`See how long to save, when the halfway reward arrives and what to try after victory.`]},{iteration:56,date:`2026-12-15`,title:`Improved Nodes and Farms look the part`,changes:[`Every Level now shows on the map: Improve a Forest and a chopping block appears, then a log pile and sawhorse, taller trees, and a woodcutter’s hut by Level 5.`,`Berry Bushes grow a basket, more bushes, a fence and a picker’s stall; Quarries get cut blocks, a ladder, a crane and a cart; Gold Mines a timbered entrance, an ore cart on rails, lanterns and a headframe.`,`Farms ripen into wheat with a scarecrow, then add a trough, a red barn and a silo. A pennant on the back corner turns bronze, silver, then gold as the Level climbs.`]},{iteration:55,date:`2026-12-15`,title:`Illustrated building and research menus`,changes:[`Pick open ground or the Town Center to browse the new icons. Hover, focus or press and hold for details.`,`Bright tiles are ready to buy. Red numbers show what you’re short of, and a lock marks a later Age or the Wonder.`,`Look for matching icons on Goals, the Resource bar and the numbers that float up as you Gather.`]},{iteration:54,date:`2026-12-15`,title:`Demolish`,changes:[`Select a Building and press Demolish… at the bottom of its panel. It says what you get back before you confirm.`,`Refund: half the price of your latest Building of that kind, or all of it for a site that isn’t finished yet. The next one you build costs that price again.`,`Workers at a Demolished Farm, or building a site, walk home. You can’t Demolish the Wonder, or housing your Workers need.`]},{iteration:53,date:`2026-12-15`,title:`Expand several tiles at once`,changes:[`Shift-click Fog tiles next to your Territory to pick several, or Shift-drag across them. The button above them shows the total: "Expand 6 tiles · 118 Wood".`,`Press ＋ Around on the Expand button to add every tile around the ones picked, and again for the next ring. ✕ or Esc clears the pick.`,`Picked tiles can reach out from each other, so you can claim a strip into the Fog in one go. All of them join together, or none if you can’t afford it.`]},{iteration:52,date:`2026-12-14`,title:`Click the map to act`,changes:[`Click a Berry Bush, Forest, Quarry, Gold Mine or Farm on the map to Gather from it. The panel’s Gather button still works too.`,`Select a tile next to your Territory and an Expand button appears right above it, showing the cost. Or double-click the tile to Expand.`,`Click a Building site to help build it. Each click builds a little; without a Builder you can get it half way, and a Builder finishes it.`]},{iteration:51,date:`2026-12-14`,title:`Goals show your saving up`,changes:[`Goals to Build or Unlock something no longer sit at "Not yet": they say what is still needed and fill up as you save ("Still needed: 45 Wood (about 15s)").`,`If nothing is coming in of what you are short of, the card says so ("no Stone coming in"), next to the tip for getting more.`,`Once you can afford it the card says "Ready", with a Show button to the Town Center for Upgrades, and Research counts down on the card.`,`The Age Goal says about how long the rest of its cost will take once only Resources are missing.`]},{iteration:50,date:`2026-12-12`,title:`Discover Goals show the way`,changes:[`"Discover Stone" and "Discover Gold" now show how far out your Territory reaches against how far out they lie ("6 of 10+ tiles out").`,`Goals to speed up Nodes point at the best open ground for a Camp, with a Show button.`,`Worker Goals say how to get more Food when the next Hire is out of reach.`]},{iteration:49,date:`2026-12-12`,title:`Tips for whatever a Goal is waiting on`,changes:[`When a Goal is waiting on a Resource (Wood for the next Expand, Stone for a House, …), the Goal card says how to get more of it.`,`Each tip has a Show button that takes you to the Forest, Quarry or other Node to work on, even when it is off screen.`]},{iteration:48,date:`2026-12-12`,title:`Saving up for the Village Age`,changes:[`The Age Goal now says how to get more of what is still needed, for example Improving your Forests with spare Food, or Trading at the Market.`,`While you save for the next Age, buttons that would spend what you are saving for say so (in lists they are marked ⏳).`,`Hire warns you when every Node is full, so a new Worker would only stand Idle.`]},{iteration:47,date:`2026-12-12`,title:`Food pays for Wood`,changes:[`The first Improve Goal is now "Improve the Forest". It costs Food, which piles up early, and Wood is what almost everything costs, so the next Goals come sooner.`,`A Node whose Workers are still walking out shows the Harvest that is coming ("0.4/s soon") instead of 0/s.`,`The hover label stays on screen near the edges, and the "Put two Workers to work" hint names the + beside Workers.`]},{iteration:46,date:`2026-12-11`,title:`No more silent building sites`,changes:[`A Building site with nobody to build it now shows "Needs a Builder" on the map, and the Goal card says it is waiting.`,`With every Worker busy, the Idle counter turns amber and takes you to the waiting site.`,`A waiting site has a Send a Worker button: one press frees a Worker from the Node that can best spare one, and they walk over to build.`]},{iteration:45,date:`2026-12-09`,title:`A smoother start`,changes:[`The first Goal glows, and the Find work button waits until you have Claimed it, so it is clear where to begin.`,`"Expand into the Fog" now counts the tiles you Expand into ("0 / 1 tile"), instead of looking nearly done before you start. Territory Goals say "tiles".`,`The Resource bar stays on one line on smaller screens and once Stone and Gold appear, and no longer shifts as numbers change.`]},{iteration:44,date:`2026-12-09`,title:`Less work between map changes`,changes:[`The map updates when you Expand, place a Building, finish a Watchtower or reach a new Age. Workers and other animations keep moving between updates.`]},{iteration:43,date:`2026-12-08`,title:`Goals say what is missing`,changes:[`An Age Goal now lists what you still need (Buildings, Workers, and how much of each Resource you are short), and its bar fills as you get closer. Once everything is in place it says Ready.`,`While the colony Advances, the Goal shows the time left. Build the Wonder (and other single-Building Goals) shows construction progress once the site is placed.`]},{iteration:42,date:`2026-12-08`,title:`Find work`,changes:[`When a Worker stands Idle and a Node has room, the Idle counter in the top bar glows and says "find work". Press it (or the . key) to jump to that Node, then press + to Assign. Press again to see the next one.`,`It shows the Resource you earn least of first, so nothing starves.`]},{iteration:41,date:`2026-12-08`,title:`Rivers`,changes:[`Rivers wind down from the mountains into the Lakes, and you can watch the water flow. One runs just east of the Town Center.`,`A River is only a look: your Territory grows across it, and you can Build on it like any open ground.`]},{iteration:40,date:`2026-12-08`,title:`Room in the Food budget`,changes:[`A Hire costs at most 3,000 Food. Once the colony has 44 Workers, new Workers train one at a time and take longer as the colony grows.`]},{iteration:39,date:`2026-12-08`,title:`Timber Shoring`,changes:[`After the Wonder stands, spend Wood on Timber Shoring in the Town Center’s Great Works. Each Unlock makes every Quarry and Gold Mine faster.`]},{iteration:38,date:`2026-12-08`,title:`Food for Guilds`,changes:[`After the Wonder, spend Food and Gold to Unlock Guilds at the Town Center. Each Unlock still makes every Harvest faster.`]},{iteration:37,date:`2026-12-08`,title:`Construction you can watch`,changes:[`Building sites show their progress from the start: a gold ring on the ground fills as the Builder works, and the walls go up fastest early on.`,`Scaffolding rises with the walls, then rafters go up, and the red roof is laid last. The piles of planks and stone shrink as they get used.`]},{iteration:36,date:`2026-12-08`,title:`Builders form a line`,changes:[`A Construction site waiting for a Builder now says its place in line ("2nd in line"), in its panel and when you hover it. Builders take the oldest site first, so a new site can wait behind older ones.`]},{iteration:35,date:`2026-12-07`,title:`Shimmering Lakes`,changes:[`The Lakes move now: a slow swell drifts across the water and little wave crests catch the light.`,`Glints at your border take turns to flare, so a long edge twinkles a few at a time instead of all at once.`]},{iteration:34,date:`2026-12-07`,title:`Shorter Builder walks`,changes:[`If a closer Idle Worker becomes available while a Builder is walking to a site, they can take over and start building sooner.`]},{iteration:33,date:`2026-12-07`,title:`Goals on the way to the Wonder`,changes:[`Three new Goals between the City Age and the finished Wonder: Stockpile 50,000 Gold, Start the Wonder, and Build the Wonder halfway.`,`If your Wonder already stands, they are ready to Claim right away.`]},{iteration:32,date:`2026-12-07`,title:`A livelier map`,changes:[`The land is no longer flat green: grass tufts, flower Meadows, Rocky ground and rolling Hills appear as you Expand. They are only looks; you can still Build anywhere on open ground.`,`Clouds drift slowly over the deep Fog.`,`Something glints in the Fog at your border when a Resource or Ruins lies just beyond it. Expand to find out which.`]},{iteration:31,date:`2026-12-07`,title:`Balance pass`,changes:[`The Ages come sooner: the Village Age needs less Food, the Town Age less Food and Gold (and a little more Stone), and the City Age much less Wood and Food.`,`The Wonder needs less Wood and more Stone, so the Stone you pile up in the City Age goes somewhere.`,`New Goals between the Town and City Ages: Build two Manors, Build three Storehouses and Unlock Shaft Mining. "Grow to fifty Workers" is now "Grow to forty Workers", and "Speed up eight Nodes" comes before the Wonder.`]},{iteration:30,date:`2026-12-06`,title:`Sound`,changes:[`The colony makes sounds now: Gathers click (and climb in pitch when you click quickly), Workers tick softly as they Harvest, and Discoveries, Ruins, finished Buildings, new Workers, Research and Ages each get a chime of their own.`,`Mute with the Sound button in the bottom-left corner, or press M. The game remembers your choice.`]},{iteration:29,date:`2026-12-06`,title:`Stone Roads`,changes:[`After the Wonder stands, spend Stone on Stone Roads in the Town Center’s Great Works.`,`Each level speeds up Food and Wood Gathering and Harvesting across the colony. Higher levels cost more Stone.`]},{iteration:28,date:`2026-12-02`,title:`Tents & juicier Gathering`,changes:[`Tents are now Built on open ground (Wood only, quick) instead of Unlocked. Tents you had are standing near your Town Center.`,`Gathering feels better: the number pops out of the button, sparks fly, the Resource bar jumps and the Node squashes. Click quickly for a streak.`,`The Gather button shows how much each click gives.`]},{iteration:27,date:`2026-12-02`,title:`Things take time`,changes:[`Hired Workers now Train at the Town Center for a few seconds before they join. Queue up to five.`,`Unlocking an Upgrade starts its Research: it takes effect when the bar fills. One Research at a time.`,`Improving a Node takes a while too (longer at higher Levels); it keeps Harvesting meanwhile.`]},{iteration:26,date:`2026-12-02`,title:`A tidier side panel`,changes:[`Prices show the Resources you are short of in red, instead of a warning under every button.`,`Upgrades and Buildings are compact rows with the price on the right; owned and later-Age Upgrades fold into small tags.`,`One main button per panel stands out (Gather, Advance, Claim), Workers have a − / + stepper, and the hover label no longer covers the panel.`]},{iteration:25,date:`2026-12-02`,title:`Great Works`,changes:[`Once the Wonder stands, Great Works at the Town Center can be Unlocked again and again.`,`Guilds spend Gold to make every Harvest 10% faster; Aqueducts spend Stone and Food for +3 Population Cap.`]},{iteration:24,date:`2026-12-01`,title:`Rich Nodes & exploring Goals`,changes:[`Far out in the world, some Nodes are Rich: they sparkle with a golden gem and Harvest twice as fast.`,`New Goals after the Wonder: explore Ruins, claim Rich Nodes and grow your Territory to the edges of the world.`,`A new early Goal asks you to build your first Watchtower.`]},{iteration:23,date:`2026-12-01`,title:`Watchtowers`,changes:[`Build a Watchtower to see into the Fog around it: Scouted tiles show what lies there as grey silhouettes.`,`Use it to find Gold, Quarries and Ruins before you pay to Expand.`]},{iteration:22,date:`2026-12-01`,title:`Ruins`,changes:[`Ruins lie hidden far out in the Fog. Expand onto one to claim its treasure. The farther out, the richer.`]},{iteration:21,date:`2026-12-01`,title:`Smoother`,changes:[`The bigger world now draws much faster, so the game runs smoother, especially on laptops.`]},{iteration:20,date:`2026-12-01`,title:`A bigger world`,changes:[`The world is four times bigger! Your colony is right where it was, at the centre.`,`Beyond it lie lakes and mountains you can see from afar but never Expand into, and new lands full of Forests, Berries, Quarries and Gold.`]},{iteration:18,date:`2026-12-01`,title:`Easier exploring`,changes:[`Fog tiles you can Expand into are lighter, so you can see where your Territory can grow.`,`Hover any tile to see what it is; hovering Fog shows what Expanding costs.`,`Press Escape to close the panel.`]},{iteration:17,date:`2026-12-01`,title:`Tidier numbers`,changes:[`Big numbers are shortened everywhere: 22.4k, 606k, 2.71M.`]},{iteration:16,date:`2026-12-01`,title:`A busier Market`,changes:[`The Market now trades both ways: spare Wood can become Food or Gold.`,`Trade ×1, ×10 or ×100 at a time to turn big piles into what you need.`]},{iteration:15,date:`2026-12-01`,title:`More feedback`,changes:[`Spending shows a red drop under the Resource bar.`,`Expanded tiles rise out of the Fog with a ripple; a new Resource shows a big "Discovered!" over its Node.`,`Hiring pops "+1 Worker" over the Town Center, and finished Buildings announce themselves.`]},{iteration:14,date:`2026-12-01`,title:`Farms`,changes:[`Build a Farm on open ground: once finished, put Workers on it to Harvest Food, just like a Berry Bush.`,`Farms can be Improved and Gathered from, and Mills next to them speed them up. No more running short of Food.`]},{iteration:13,date:`2026-12-01`,title:`The road to the Wonder`,changes:[`Goals now lead you through every Age to the Wonder: 38 in all.`,`Rebalanced: Hiring stays affordable, Improving adds a steady bonus per Level, and the Ages and Wonder are bigger goals that use your Stone and Gold.`]},{iteration:12,date:`2026-12-01`,title:`The Wonder`,changes:[`In the City Age you can Build a Wonder: one per colony, enormously costly, and it rises from the ground as it is built.`,`Finish it to win the game! A victory screen celebrates, and you can keep playing afterwards.`]},{iteration:11,date:`2026-12-01`,title:`Town and City Ages`,changes:[`Two more Ages to reach: the Town Age and the City Age. The Town Center grows grander with each one.`,`New tool Upgrades in the Village and Town Ages, a Storehouse that speeds up every Node beside it, and the Manor for lots more Workers.`,`Things you cannot have yet show a lock with the Age they need.`]},{iteration:10,date:`2026-12-01`,title:`The Village Age`,changes:[`Your colony now has an Age, shown in the Resource bar. It starts in the Settlement Age.`,`Advance to the Village Age at the Town Center once you have 2 Houses and 10 Workers. Every Harvest gets 25% faster.`,`Advancing takes a minute and ends with a celebration. Panels also react faster when you click.`]},{iteration:8,date:`2026-12-01`,title:`More Goals`,changes:[`The Goals now run to 31, with new ones for Camps, Houses, the Market and Trading.`,`If you were already past where a new Goal sits, it shows up next. Any you have already met can be Claimed straight away.`]},{iteration:7,date:`2026-12-01`,title:`Market`,changes:[`Build a Market to Trade surplus Food, Stone or Gold for Wood.`,`Click a finished Market to see its trades. Gold gets the best rate.`]},{iteration:6,date:`2026-12-01`,title:`Camps`,changes:[`Lumber Camps, Mills and Mining Camps: Build one next to Forests, Berry Bushes or Quarries and Gold Mines to make them Harvest faster.`,`The Build list shows which Nodes a Camp would speed up on the tile you picked.`,`Camps next to the same Node stack. The Mill has turning sails.`]},{iteration:5,date:`2026-12-01`,title:`Houses`,changes:[`Build on open ground: click an empty tile in your Territory. Houses raise the Population Cap.`,`An Idle Worker walks to the construction site and builds it, then heads home.`,`Tents can now be Unlocked up to 4 times; Houses take over after that.`]},{iteration:3,date:`2026-12-01`,title:`A livelier colony`,changes:[`Floating numbers pop up when you Gather, as Workers Harvest, and when you Claim a Goal.`,`Workers bob as they walk and lean into their work while Harvesting.`,`The tile under your cursor is outlined, and buttons press in when clicked.`]},{iteration:2,date:`2026-12-01`,title:`Goals`,changes:[`A Goal card in the top left always shows what to aim for next, with a hint and a progress bar.`,`Complete a Goal and press Claim reward for free Resources. There are 20 Goals to work through.`,`Existing colonies pick up at the first Goal they have not met yet.`]},{iteration:1,date:`2026-12-01`,title:`What's new`,changes:[`This panel: each time the game improves, the changes show up here.`,`The version is shown in the corner.`]},{iteration:0,date:`2026-12-01`,title:`The first colony`,changes:[`Gather, Hire Workers, and Assign them to Resource Nodes to Harvest.`,`Expand into the Fog to Discover Stone and Gold.`,`Improve Nodes and Unlock Upgrades and Tents.`,`Autosave, with Offline Progress for up to 8 hours away.`]}],L_=I_[0].iteration,R_=`colony-whats-new-seen`,z_=`a3d2e97 · 2026-12-17`,B_=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function V_(){try{let e=localStorage.getItem(R_);return e===null?void 0:Number(e)}catch{return}}function H_(e){try{localStorage.setItem(R_,String(e))}catch{}}function U_(e,{returningPlayer:t,raidActive:n}){let r=V_()??(t?-1:L_),i=I_.filter(e=>e.iteration>r);e.insertAdjacentHTML(`beforeend`,`<div class="corner"><button class="whats-new-toggle" type="button" aria-expanded="false">What's new</button><span class="version" title="Build ${z_}">v0.${L_}</span></div><section class="whats-new" hidden aria-label="What's new"><header><h2>What's new</h2><button class="whats-new-close" type="button" aria-label="Close">×</button></header><p class="build-stamp">Build ${z_}</p>`+I_.map(e=>`<article class="${e.iteration>r?`fresh`:``}"><h3>v0.${e.iteration} · ${B_(e.title)}${e.iteration>r?` <span class="badge">New</span>`:``}</h3><ul>${e.changes.map(e=>`<li>${B_(e)}</li>`).join(``)}</ul></article>`).join(``)+`</section>`);let a=e.querySelector(`.whats-new-toggle`),o=e.querySelector(`.whats-new`),s=e=>{o.hidden=!e,a.setAttribute(`aria-expanded`,String(e)),e&&(a.classList.remove(`unseen`),H_(L_))};a.addEventListener(`click`,()=>s(o.hidden!==!1)),e.querySelector(`.whats-new-close`).addEventListener(`click`,()=>s(!1)),i.length?(a.classList.add(`unseen`),t&&!n&&W_(e,()=>s(!0))):H_(L_)}function W_(e,t){requestAnimationFrame(()=>{let n=e.querySelector(`.away`);if(!n||n.hidden)return t();let r=new MutationObserver(()=>{n.hidden&&(r.disconnect(),t())});r.observe(n,{attributes:!0,attributeFilter:[`hidden`]})})}var G_=1300,K_=1.5,q_=60,J_=e=>e>=10?Nh(e):String(Math.round(e*10)/10);function Y_(e){let t=document.createElement(`div`);t.className=`floaters`,t.setAttribute(`aria-hidden`,`true`),e.prepend(t);let n=document.createElement(`div`);n.className=`floaters floaters-top`,n.setAttribute(`aria-hidden`,`true`),e.append(n);let r=[],i=document.createElement(`div`);i.className=`world-label`,i.hidden=!0,t.append(i);let a=new Map,o=new Map;function s(e,i,a,o=-1,s=!1,c=0,l,u=0){let d=document.createElement(`div`);for(d.className=`floater ${a}`,d.textContent=i,l&&d.insertAdjacentHTML(`afterbegin`,Q(l)),(s?n:t).append(d),r.push({el:d,anchor:e,born:performance.now(),drift:o,dx:c,lift:u});r.length>q_;)r.shift().el.remove()}function c(e,t,n,r=!1,i=0){n<=0||s(e,`+${J_(n)} ${wh[t]}`,`floater-${t}${r?` big`:``}`,-1,!1,i,t)}function l(e){s({tile:e},``,`ripple`,0)}function u(e){let t=document.querySelector(`.resource-${e}`)?.getBoundingClientRect();return t?{x:t.left+t.width/2,y:t.bottom+34}:void 0}function d(e,t){let n=new Map(e.map(e=>[e.id,e.amount]));return t.map(e=>({id:e.id,delta:e.amount-(n.get(e.id)??0)}))}function f(e,t,r){for(let i=0;i<r;i++){let a=document.createElement(`div`);a.className=`spark spark-${t}`;let o=i/r*Math.PI*2+Math.random()*.6,s=26+Math.random()*26;a.style.left=`${e.x}px`,a.style.top=`${e.y}px`,a.style.setProperty(`--dx`,`${Math.cos(o)*s}px`),a.style.setProperty(`--dy`,`${Math.sin(o)*s-10}px`),a.addEventListener(`animationend`,()=>a.remove()),n.append(a)}}function p(e){let t=document.querySelector(`.resource-${e} .resource-amount`);t&&(t.classList.remove(`bump`),t.offsetWidth,t.classList.add(`bump`))}let m=0,h=-1/0,g=null,_=null;return{afterDispatch(e,t,n,r,i,a){let o=e.type===`expand`?[e.tile]:e.type===`expandMany`?e.tiles:[],g=o.find(e=>{let t=n.tile(e.x,e.y);return t?.kind===`territory`&&t.content.type===`ruins`});i&&g&&s({tile:g},`Ruins found!`,`floater-built huge`);let _=d(t,n.resources()),v=_.filter(e=>e.delta>0).map(e=>({id:e.id,gained:e.delta}));for(let e of _){let t=e.delta<0?u(e.id):void 0;t&&s(t,`−${J_(-e.delta)}`,`floater-spend`,1,!1,0,e.id)}if(o.length){o.forEach(l);let e=_.find(e=>!t.some(t=>t.id===e.id)),r=o.find(t=>{let r=n.tile(t.x,t.y);return r?.kind===`territory`&&r.content.type===`node`&&r.content.resource===e?.id})??o[0];e&&s({tile:r},`${wh[e.id]} Discovered!`,`floater-${e.id} huge`)}if(e.type===`gather`){let t=performance.now();m=t-h<900?m+1:1,h=t;let n=m>=15?` huge`:m>=5?` big`:``;for(let t of v)a?.onMap||c({tile:e.node},t.id,t.gained,!1,(Math.random()-.5)*60),a&&(s({x:a.x,y:a.y-6},`+${J_(t.gained)}`,`floater-${t.id} pop${n}`,-1,!0,(Math.random()-.5)*50,t.id),f(a,t.id,m>=5?9:6)),p(t.id);a&&m>=5&&m%5==0&&s({x:a.x,y:a.y-40},`${m} in a row!`,`floater-built streak`,-1,!0)}else if(e.type===`helpBuild`){let t=n.building(e.site),r=a??void 0;if(t){let n=t.finished?`Built!`:`⚒ ${Math.floor(t.progress*100)}%`;r?(s({x:r.x,y:r.y-6},n,`floater-help pop`,-1,!0,(Math.random()-.5)*30),f(r,`build`,5)):s({tile:e.site},n,`floater-help`)}}else e.type===`cancelHire`?v.forEach(e=>c({tile:n.townCenter},e.id,e.gained)):e.type===`demolish`?(l(e.tile),v.forEach((t,n)=>c({tile:e.tile},t.id,t.gained,!1,(n-(v.length-1)/2)*50))):e.type===`claimGoal`&&r&&v.forEach((e,t)=>c({x:r.x,y:r.y+t*22},e.id,e.gained,!0))},update(e,n,u,d){let f=e.workforce().workers;_!==null&&f>_&&s({tile:e.townCenter},`+${f-_} Worker${f-_>1?`s`:``}`,`floater-worker big`,-1,!1,0,`hire`),_=f;let p=new Set(e.buildings().filter(e=>e.finished).map(e=>`${e.x},${e.y}`));if(g)for(let t of e.buildings())t.finished&&!g.has(`${t.x},${t.y}`)&&(s({tile:t},`${kh[t.type]} built!`,`floater-built big`,-1,!1,0,t.type),l(t));g=p;let m=new Map;for(let t of e.workers())t.task.type===`harvesting`&&m.set(`${t.task.node.x},${t.task.node.y}`,t.task.node);for(let e of o.keys())m.has(e)||o.delete(e);for(let[t,r]of m){let i=e.node(r);if(!i)continue;let a=o.get(t)??{tile:r,resource:i.resource,amount:0,since:0};a.amount+=i.harvestRate*n,a.since+=n,a.since>=K_&&a.amount>=1&&(c({tile:r},a.resource,a.amount),a.amount=0,a.since=0),o.set(t,a)}let h=new Map(e.buildings().filter(e=>!e.finished&&e.builder===void 0).map(e=>[`${e.x},${e.y}`,e]));for(let[e,t]of a)h.has(e)||(t.remove(),a.delete(e));for(let[e,n]of h){let r=a.get(e);r||(r=document.createElement(`div`),r.className=`world-label site-waiting`,r.textContent=`Needs a Builder`,t.append(r),a.set(e,r));let i=u(n);r.hidden=!!d&&d.x===n.x&&d.y===n.y,r.style.transform=`translate(-50%, -58px) translate(${i.x}px, ${i.y}px)`}let v=e.age().advancing;if(i.hidden=!v,v){let t=u(e.townCenter);i.textContent=`Advancing… ${Math.floor(v.progress*100)}%`,i.style.transform=`translate(-50%, -64px) translate(${t.x}px, ${t.y}px)`}let y=performance.now();r=r.filter(e=>{let t=(y-e.born)/G_;if(t>=1)return e.el.remove(),!1;let n=`tile`in e.anchor?u(e.anchor.tile):e.anchor,r=e.drift===0?`-50%`:`${(e.drift===-1?-40-t*46:t*30)+e.lift}px`;return e.el.style.transform=`translate(-50%, ${r}) translate(${n.x+e.dx}px, ${n.y}px)`,e.el.style.opacity=String(t<.7?1:1-(t-.7)/.3),!0})},say(e,t,n){s({x:e.x,y:e.y-6},t,`${n} pop`,-1,!0)},cleared(e,t){s({tile:e},`Den cleared!`,`floater-raid-won pop huge`,-1,!1,0,`den`),Object.entries(t).filter(([,e])=>e>0).forEach(([t,n],r)=>{setTimeout(()=>{s({tile:e},`+${J_(n)} ${wh[t]}`,`floater-${t} pop big`,-1,!1,0,t,32*r+16),p(t)},400+r*120)}),setTimeout(()=>s({tile:e},`Land opened!`,`floater-raid-won pop big`,-1,!1,0,`expand`),1500)},battle(e){let t=e.target;s({tile:t},e.won?`Driven off!`:`Raided!`,`floater-raid-${e.won?`won`:`lost`} pop huge`,-1,!1,0,e.won?`defence`:e.enemy);let n=Object.entries(e.won?e.loot:e.lost).filter(([,e])=>e>0);setTimeout(()=>{n.forEach(([r,i],a)=>{let o=(a-(n.length-1)/2)*70;s({tile:t},`${e.won?`+`:`−`}${J_(i)} ${wh[r]}`,`floater-${r} pop big`,e.won?-1:1,!1,o,r),e.won&&p(r)})},500)},clear(){for(let e of a.values())e.remove();a.clear();for(let e of r)e.el.remove();r=[],o.clear(),g=null,_=null}}}function X_(e,t,n,r){let{width:i,height:a}=t,o=Math.max(8,Math.min(e.x-i/2,n.width-i-8)),s=e.y-18-a,c=e.y+18,l=[{x:o,y:s}];for(let t of r)t.right+8<=o||t.left-8>=o+i||t.bottom+8<=s||t.top-8>=s+a||(t.bottom-t.top<=64&&l.push({x:o,y:t.top-a-8}),t.left>=e.x&&l.push({x:t.left-i-8,y:s}),t.right<=e.x&&l.push({x:t.right+8,y:s}));return l.push({x:o,y:c}),l.find(({x:e,y:t})=>e>=8&&e+i<=n.width-8&&t>=8&&t+a<=n.height-8&&r.every(n=>e>=n.right+8||e+i<=n.left-8||t>=n.bottom+8||t+a<=n.top-8))}function Z_(e){let t=document.createElement(`div`);t.className=`hover-tip`,t.hidden=!0,t.setAttribute(`aria-hidden`,`true`),e.append(t);let n=``,r=0,i=0,a;function o(e,t){let n=e.tile(t.x,t.y);if(!n)return;if(n.kind===`terrain`)return{text:n.terrain===`water`?`Lake`:`Mountain`,cls:`muted`};if(`guardian`in n&&n.guardian)return{text:`Guarded Ruins · ${n.guardian} Soldier Defence needed`,cls:`muted`};if(n.kind===`scouted`){let r=n.content,i=r.type===`node`?`${r.rich?`Rich `:``}${Oh[r.resource]}`:r.type===`ruins`?`Ruins`:Dh(r),a=e.price({type:`expand`,tile:t}),o=e.check({type:`expand`,tile:t});return!o.ok&&o.rejection.code===`notEdgeAdjacent`?{text:`${i} (scouted) · Expand next to it first`,cls:`muted`}:{text:a?`${i} (scouted) · Expand ${Bh(a)}${o.ok?` · double-click`:``}`:`${i} (scouted)`,cls:o.ok?`ok`:`short`}}if(n.kind===`fog`){let r=e.check({type:`expand`,tile:t}),i=e.price({type:`expand`,tile:t}),a=n.glint?`Something glints · `:``;return r.ok&&i?{text:`${a}Expand · ${Bh(i)} · double-click`,cls:`ok`}:!r.ok&&r.rejection.code===`cannotAfford`&&i?{text:`${a}Expand · ${Bh(i)}`,cls:`short`}:{text:`Fog · Expand next to it first`,cls:`muted`}}let r=e.node(t),i=e.building(t);return r?{text:`${i?kh[i.type]:`${r.rich?`Rich `:``}${Oh[r.resource]}`}${r.level>1?` · Level ${r.level}`:``} · ${r.assigned}/${r.capacity} Workers\nClick to Gather · Right-click to inspect`,cls:``}:i?{text:i.finished?i.damaged?`${kh[i.type]} · click to repair`:i.stoneWall?`Stone Wall`:kh[i.type]:i.queuePosition?`${kh[i.type]} · waiting for a Builder, ${Fh(i.queuePosition)} in line`:`${kh[i.type]} · ${Math.round(i.progress*100)}% built\nClick to help · Right-click to inspect`,cls:``}:n.content.type===`townCenter`?{text:`Town Center`,cls:``}:n.content.type===`ruins`?{text:`Ruins · explored`,cls:`muted`}:{text:`${Dh(n.content)} · click to Build`,cls:`muted`}}return{update(s,c,l,u){let d=c&&l&&c.x===l.x&&c.y===l.y,f=c&&!d?o(s,c):void 0;if(t.hidden=!f,!f||!c)return;let p=`${f.cls}|${f.text}`;p!==n&&(t.textContent=f.text,t.className=`hover-tip ${f.cls}`,n=p,r=t.offsetWidth,i=t.offsetHeight),a??=Array.from(e.querySelectorAll(`.world-action-group, .raid-watch, .raid-banner, .battle-card, .goal-card, .resource-bar, .panel, .whats-new`));let m=a.filter(e=>!e.hidden).map(e=>e.getBoundingClientRect()),h=X_(u(c),{width:r,height:i},{width:innerWidth,height:innerHeight},m);t.hidden=!h,h&&(t.style.transform=`translate(${h.x}px, ${h.y}px)`)}}}function Q_(e,t){let n={type:`gather`,node:t};if(e.check(n).ok)return{action:n,keep:!0};let r={type:`helpBuild`,site:t},i=e.check(r);return i.ok?{action:r,keep:!0}:i.rejection.code===`needsBuilder`?{blocked:`needsBuilder`,keep:!0}:{keep:$_(e,t)!==void 0}}function $_(e,t){let n={type:`expand`,tile:t},r=e.check(n);if(!r.ok&&r.rejection.code!==`cannotAfford`)return;let i=e.price(n);return i?{action:n,price:i,affordable:r.ok}:void 0}var e1=(e,t)=>e.x===t.x&&e.y===t.y,t1=(e,t)=>e.some(e=>e1(e,t));function n1(e,t){let n=e.check({type:`expandMany`,tiles:[...t]});return n.ok||n.rejection.code===`cannotAfford`}function r1(e,t){let n=[],r=!0;for(;r;){r=!1;for(let i of t)!t1(n,i)&&n1(e,[...n,i])&&(n.push(i),r=!0)}return n=t.filter(e=>t1(n,e)),n}function i1(e,t,n){return t1(t,n)||!n1(e,[...t,n])?[...t]:[...t,{x:n.x,y:n.y}]}function a1(e,t,n){return t1(t,n)?r1(e,t.filter(e=>!e1(e,n))):i1(e,t,n)}function o1(e,t,n){let r=t.length?[...t]:i1(e,[],n);for(let t of[...r])for(let[n,i]of[[0,-1],[1,0],[0,1],[-1,0]])r=i1(e,r,{x:t.x+n,y:t.y+i});return r}function s1(e,t){if(!t.length)return;let n={type:`expandMany`,tiles:t.map(e=>({x:e.x,y:e.y}))},r=e.price(n);if(r)return{action:n,price:r,affordable:e.check(n).ok,count:t.length}}function c1(e,t){let n=document.createElement(`div`);n.className=`world-action-group`,n.hidden=!0;let r=document.createElement(`button`);r.type=`button`,r.className=`world-action`;let i=document.createElement(`button`);i.type=`button`,i.className=`world-chip`,i.textContent=`＋ Around`;let a=document.createElement(`button`);a.type=`button`,a.className=`world-chip`,a.textContent=`✕`,a.title=`Clear the tiles picked to Expand (Esc)`,a.setAttribute(`aria-label`,`Clear the tiles picked to Expand`),n.append(r,i,a),e.prepend(n);let o=``,s=null;i.addEventListener(`pointerdown`,e=>{e.button===0&&s&&t.grow(s)}),a.addEventListener(`pointerdown`,e=>{e.button===0&&t.clear()}),i.addEventListener(`click`,e=>e.detail===0&&s&&t.grow(s)),a.addEventListener(`click`,e=>e.detail===0&&t.clear());let c=(e,t)=>{let n=new Map(e.resources().map(e=>[e.id,e.amount]));return Object.entries(t).map(([e,t])=>`<span class="part${(n.get(e)??0)<t?` short`:``}">${Q(e)}${Nh(Math.ceil(t))} ${wh[e]}</span>`).join(` `)};return{update(e,t,l,u=[]){let d=u.length>1?s1(e,u):void 0,f=!d&&t?$_(e,t):void 0,p=d??f,m=!!t&&u.some(e=>e.x===t.x&&e.y===t.y);if(s=d?m?t:u[u.length-1]:f?t:null,!p||!s){n.hidden=!0,o=``;return}let h=d?`Expand ${d.count} tiles`:`Expand`,g=`<span class="verb">${Q(`expand`)}${h}</span><span class="cost">${c(e,p.price)}</span>`;(g!==o||r.dataset.action!==JSON.stringify(p.action))&&(r.innerHTML=g,r.dataset.action=JSON.stringify(p.action),r.setAttribute(`aria-label`,`${h} for ${r.querySelector(`.cost`).textContent}`),o=g),r.disabled=!p.affordable,r.title=d?p.affordable?`Expand into all ${d.count} outlined tiles at once`:`Not enough to Expand into all of these yet: Shift-click a tile to take it out`:p.affordable?`Expand into this tile (or double-click it). Shift-click more tiles to Expand several at once`:`Not enough to Expand here yet`,i.title=`Add the tiles around these to the Expand (or Shift-click / Shift-drag tiles)`,a.hidden=!d,n.hidden=!1;let _=l(s);n.style.transform=`translate(${-Math.round(r.offsetWidth/2)}px, -100%) translate(${Math.round(_.x)}px, ${Math.round(_.y-18)}px)`}}}var l1=`colony-muted`,u1=.22,d1=900;function f1(){try{return localStorage.getItem(l1)===`1`}catch{return!1}}function p1(e){try{localStorage.setItem(l1,e?`1`:`0`)}catch{}}var m1=`<path d="M3 6h3l4-3v10L6 10H3z" fill="currentColor"/>`,h1=`<svg viewBox="0 0 16 16" aria-hidden="true">${m1}<path d="M12 5.5a3.5 3.5 0 0 1 0 5" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`,g1=`<svg viewBox="0 0 16 16" aria-hidden="true">${m1}<path d="M11.5 6l3.5 4M15 6l-3.5 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,_1=(e,t)=>e*2**(t/12);function v1(e){let t=f1(),n=null,r=null,i=null,a=0,o=-1/0,s=document.createElement(`button`);s.type=`button`,s.className=`sound-toggle`;let c=()=>{s.innerHTML=`${t?g1:h1}<span>${t?`Muted`:`Sound`}</span>`,s.setAttribute(`aria-pressed`,String(!t)),s.setAttribute(`aria-label`,t?`Sound (muted)`:`Sound`),s.title=`${t?`Unmute`:`Mute`} (M)`,s.classList.toggle(`muted`,t)};c();let l=e.querySelector(`.whats-new-toggle`);l?l.after(s):e.append(s);let u=e=>{t=e,p1(t),c(),r&&n&&r.gain.setTargetAtTime(t?0:u1,n.currentTime,.02)};s.addEventListener(`click`,()=>{u(!t),t||h(`click`)}),window.addEventListener(`keydown`,e=>{e.key!==`m`&&e.key!==`M`||e.metaKey||e.ctrlKey||e.altKey||u(!t)});function d(){if(!n){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;n=new e,r=n.createGain(),r.gain.value=t?0:u1,r.connect(n.destination),i=n.createBuffer(1,n.sampleRate*.2,n.sampleRate);let a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1}n.state===`suspended`&&n.resume()}window.addEventListener(`pointerdown`,d,{capture:!0}),window.addEventListener(`keydown`,d,{capture:!0});function f(e,t,i,a,o=`sine`,s=1){let c=n,l=c.currentTime+t,u=c.createOscillator(),d=c.createGain();u.type=o,u.frequency.setValueAtTime(e,l),s!==1&&u.frequency.exponentialRampToValueAtTime(e*s,l+i),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(a,l+.006),d.gain.exponentialRampToValueAtTime(1e-4,l+i),u.connect(d).connect(r),u.start(l),u.stop(l+i+.02)}function p(e,t,a,o,s=1.5){let c=n,l=c.currentTime+e,u=c.createBufferSource();u.buffer=i;let d=c.createBiquadFilter();d.type=`bandpass`,d.frequency.value=o,d.Q.value=s;let f=c.createGain();f.gain.setValueAtTime(a,l),f.gain.exponentialRampToValueAtTime(1e-4,l+t),u.connect(d).connect(f).connect(r),u.start(l),u.stop(l+t+.02)}function m(e,t,n,r,i=`sine`){e.forEach((e,a)=>f(e,a*t,n,r,i))}function h(e){if(t||!n||n.state!==`running`)return;let r=1+(Math.random()-.5)*.06;switch(e){case`click`:f(880*r,0,.05,.25,`triangle`);break;case`gather`:{let e=performance.now();a=e-o<d1?Math.min(a+1,12):0,o=e,f(_1(392,a)*r,0,.09,.45,`triangle`,1.5),p(0,.04,.35,2400*r);break}case`hammer`:p(0,.05,.45,420*r,1.2),f(196*r,0,.06,.35,`triangle`),f(1568*r,.005,.03,.08,`square`);break;case`harvest`:p(0,.03,.12,1800+Math.random()*1400,3),f(1320*r,0,.03,.04,`sine`);break;case`goalReady`:f(1568,0,.35,.18,`sine`),f(2093,.11,.55,.2,`sine`),f(3136,.11,.25,.04,`triangle`);break;case`claim`:f(988,0,.08,.3,`square`),f(1319,.07,.3,.3,`square`);break;case`discover`:m([1047,1319,1568,2093],.09,.9,.3),m([2093,2637],.09,.5,.08,`triangle`);break;case`ruins`:m([784,988,1175,1568,1976],.06,.7,.28),p(0,.5,.08,6e3,.7);break;case`built`:p(0,.08,.5,260,1),p(.12,.08,.5,300,1),f(1175,.24,.6,.25);break;case`worker`:f(523,0,.12,.3,`triangle`),f(784,.1,.25,.3,`triangle`);break;case`researched`:m([659,880,1109],.08,.45,.25,`triangle`);break;case`howl`:f(330,0,.5,.14,`sine`,1.6),f(528,.45,.9,.12,`sine`,.7),f(262,.05,1.2,.05,`triangle`,1.3);break;case`clash`:p(0,.12,.4,700*r,1.1),f(170*r,0,.25,.14,`sawtooth`,1.4),[.05,.19,.31,.46].forEach((e,t)=>{f((1760+t*210)*r,e,.06,.1,`square`),p(e,.04,.3,3200,2)});break;case`charge`:f(220,0,.32,.2,`sawtooth`),f(330,.26,.45,.22,`sawtooth`),f(440,.26,.45,.06,`triangle`);break;case`denFalls`:p(0,.6,.55,180,.7),p(.05,.25,.4,420,1),f(70,0,.9,.3,`sine`,.6),m([523,659,784,1047,1319],.08,.6,.22,`triangle`);break;case`repelled`:p(0,.06,.4,900,1.5),m([523,659,784,1047],.07,.5,.24,`triangle`);break;case`raided`:p(0,.18,.35,500,.8),m([392,330,262],.12,.5,.2,`triangle`);break;case`advanced`:[523,659,784].forEach(e=>f(e,0,1.4,.16,`triangle`)),m([1047,1319,1568,2093],.12,1.2,.22)}}return{play:h}}function y1(e,t){if(t.ok)return e.type===`gather`?`gather`:e.type===`helpBuild`?`hammer`:e.type===`claimGoal`?`claim`:(e.type===`expand`||e.type===`expandMany`)&&t.found?`ruins`:e.type===`clearDen`?`charge`:`click`}var b1=1.6,x1=.45;function S1(e){return{resources:e.resources().length,finished:e.buildings().filter(e=>e.finished).length,workers:e.workforce().workers,researched:e.upgrades().reduce((e,t)=>e+t.owned,0),age:e.age().current.index,raid:e.combat().raid!==void 0,fighting:e.combat().raid?.fight!==void 0,battle:e.combat().lastBattle?{id:e.combat().lastBattle.id,won:e.combat().lastBattle.won}:null,goal:e.goal()?{id:e.goal().id,complete:e.goal().complete}:null}}function C1(){let e=null,t=0;return{update(n,r){let i=S1(n),a=[];e&&(i.resources>e.resources&&a.push(`discover`),i.age>e.age&&a.push(`advanced`),i.finished>e.finished&&a.push(`built`),i.workers>e.workers&&a.push(`worker`),i.researched>e.researched&&a.push(`researched`),i.raid&&!e.raid&&a.push(`howl`),i.fighting&&!e.fighting&&a.push(`clash`),i.battle&&i.battle.id!==e.battle?.id&&a.push(i.battle.won?`repelled`:`raided`),i.goal?.complete&&e.goal?.id===i.goal.id&&!e.goal.complete&&a.push(`goalReady`)),e=i;let o=n.workers().filter(e=>e.task.type===`harvesting`).length;return o===0?t=0:(t+=r,t>=Math.max(x1,b1/Math.sqrt(o))&&(t=0,a.push(`harvest`))),a},reset(){e=null,t=0}}}var w1=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function T1(e,t){let n=document.createElement(`div`);n.className=`raid-banner`,n.hidden=!0,n.setAttribute(`role`,`status`),e.append(n);let r=document.createElement(`button`);r.className=`raid-watch`,r.hidden=!0,e.append(r);let i=``;r.addEventListener(`click`,()=>{(c||l)&&t.showTile(c??l)});let a=document.createElement(`div`);a.className=`battle-card`,a.hidden=!0,a.setAttribute(`role`,`status`),e.append(a);let o=``,s=null,c=null,l=null,u=null,d;n.addEventListener(`click`,e=>{let n=e.target.closest(`button`);n?.dataset.raid===`show`&&s&&t.showTile(s),n?.dataset.raid===`defend`&&l&&t.showTile(l)}),a.addEventListener(`click`,e=>{let n=e.target.closest(`button`);n?.dataset.battle===`show`&&u&&t.showTile(u),n&&f()});function f(){a.hidden=!0,clearTimeout(d)}return{update(e){let t=e.combat(),a=t.raid,u=e.buildings(),d=u.find(e=>e.damaged);c=d??null;let f=u.find(e=>e.finished&&e.defenders);l=f?{x:f.x,y:f.y}:null;let p=t.nextStrength,m=d?`<span class="watch-repair">${Q(`repair`)}<span class="watch-label">Repair ${kh[d.type]}</span>`+(t.repairIn===void 0?``:`<span class="watch-next">&nbsp;(fixes itself in ${mg(t.repairIn)})</span>`)+`</span>`:``,h=!a&&p!==void 0?bg(t.defence,p):void 0,g=t.started&&p!==void 0&&t.nextRaidIn!==void 0?`${Q(`defence`)}Defence <strong>${Nh(t.defence.defence)}</strong><span class="watch-next watch-when"> · ${t.nextEnemy===`siege`?`Siege`:t.nextEnemy===`raiders`?`Raiders`:`next pack`}: Strength ${Nh(p)} in about ${mg(t.nextRaidIn)}</span>`+(t.defence.defence<p?`<span class="short"> · ${Nh(p-t.defence.defence)} short</span>`:``)+(h?`<span class="watch-act"> · ${h} ›</span>`:``):``,_=a?``:m&&g?`${m}<span class="watch-sep">·</span>${g}`:m||g;if(_!==i&&(r.innerHTML=_,i=_,r.hidden=!_,r.classList.toggle(`short`,p!==void 0&&t.defence.defence<p),r.classList.toggle(`has-repair`,!!m),r.title=c?`Show the damaged Building (Repair is free)`:l?`Show a Palisade, where Soldiers are trained${p!==void 0&&t.defence.defence<p?`. ${yg(t.defence,p)??``}`:``}`:`Build a Palisade to train Soldiers`),!a){o&&=(n.hidden=!0,n.innerHTML=``,``),s=null;return}s=c??a.target;let{holds:v,short:y}=hg(t.defence.defence,a.strength),b=`<div class="raid-icon">${Q(a.enemy)}</div><div class="raid-text"><strong>${a.milestone===100?`Last Siege`:a.milestone===50?`Wonder Siege`:a.enemy===`siege`?`Siege`:a.enemy===`raiders`?`Raiders`:a.strays?`Stray wolves`:`Wolves`} from the ${a.den?`Den in the `:``}${pg(a.target,e.townCenter)}</strong>`+(a.milestone?`<span>Wonder ${a.milestone}% complete · defend the City</span>`:a.enemy===`siege`?`<span>Gold, Stone and a Harvest bonus at risk</span>`:``)+(a.enemy===`raiders`?`<span>Gold and Stone at risk</span>`:``)+(a.spotted?`<span class="raid-spotted">${Q(`watchtower`)}Your Watchtower saw them coming early</span>`:``)+(a.fight===void 0?``:`<span class="raid-fighting">Your Defence is fighting them at the edge</span>`)+`<span class="raid-odds">Strength ${Nh(a.strength)} · your Defence ${Nh(t.defence.defence)} · <span class="${v?`holds`:`short`}">${a.fight===void 0?v?`you will hold`:`${Nh(y)} short`:v?`holding`:`giving way`}</span></span></div>`+(a.fight===void 0?`<div class="raid-clock" aria-label="Arriving in ${mg(a.arrivesIn)}">${mg(a.arrivesIn)}</div>`:`<div class="raid-clock fighting" aria-label="Fighting at the edge">${Q(`defence`)}</div>`)+`<div class="raid-buttons"><button data-raid="show">${c?`Repair`:`Show`}</button>`+(l&&!v?`<button data-raid="defend" class="primary">Defend</button>`:``)+`</div>`;n.classList.toggle(`holds`,v),b!==o&&(n.innerHTML=b,o=b),n.hidden=!1},showResult(e,t){let{title:n,body:r}=xg(e,t);u=e.damaged??e.target,a.className=`battle-card ${e.won?`won`:`lost`}`,a.innerHTML=`<div class="battle-head">${Q(e.won?`defence`:e.enemy)}<strong>${w1(n)}</strong></div><p>${w1(r)}</p><div class="battle-buttons"><button data-battle="show">Show</button><button data-battle="close">OK</button></div>`,a.hidden=!1,clearTimeout(d),d=setTimeout(f,12e3)},clear(){f(),n.hidden=!0,o=``,r.hidden=!0,i=``}}}var E1=`colony-save`;function D1(){try{let e=localStorage.getItem(E1);return e===null?void 0:JSON.parse(e)}catch{return}}function O1(e){try{localStorage.setItem(E1,JSON.stringify(e.save(Date.now())))}catch{}}function k1(){let e=D1();if(e===void 0)return{game:A(M,N)};let t=j(M,N,e);if(!t.ok){try{localStorage.setItem(`${E1}-unreadable-${Date.now()}`,localStorage.getItem(E1)??``)}catch{}return console.warn(`Starting a new game (the old save is kept aside): ${t.error}`),{game:A(M,N)}}let n=t.game.applyOfflineProgress((Date.now()-t.savedAt)/1e3);return{game:t.game,away:n}}var A1=D1()!==void 0,j1=k1(),M1=j1.game,N1=null,P1=[],F1=0,I1=e=>P1.some(t=>t.x===e.x&&t.y===e.y),L1=Zm(document.getElementById(`scene`),M1,{onTileClick:(e,t)=>{F1++,I1(e)||(P1=[]);let n=Q_(M1,e);N1=N1&&N1.x===e.x&&N1.y===e.y&&!n.keep?null:e,n.action?H1(n.action,{...t,onMap:!0}):n.blocked===`needsBuilder`&&V1(t,`Needs a Builder to finish`)},onInspect:e=>{I1(e)||(P1=[]),N1=e},onTileDoubleClick:(e,t)=>{let n=I1(e)&&s1(M1,P1)||$_(M1,e);n&&(n.affordable?H1(n.action,t):V1(t,`Expand costs ${Bh(n.price)}`))},onEmptyClick:()=>{F1++,N1=null,P1=[]},onPlanTile:(e,t)=>{!P1.length&&N1&&$_(M1,N1)&&(P1=i1(M1,[],N1));let n=t===`toggle`?a1(M1,P1,e):i1(M1,P1,e);(n.length!==P1.length||t!==`add`)&&(n.length===P1.length&&!I1(e)?V1(L1.project(e),`Pick Fog next to your Territory or the outlined tiles`):(P1=n,N1=I1(e)?e:P1[P1.length-1]??null))}});function R1(){let e=ng(M1)[0],t=Qh(M1,N1)??(e&&{x:e.x,y:e.y});t&&(N1=t,L1.focus(t))}window.addEventListener(`keydown`,e=>{e.key===`Escape`&&(N1=null,P1=[]),e.key!==`.`||e.metaKey||e.ctrlKey||e.altKey||R1()});var z1=()=>{let e=document.querySelector(`.goal-card`)?.getBoundingClientRect();return e?{x:e.left+e.width/2,y:e.bottom}:void 0},B1={text:``,at:-1/0};function V1(e,t){let n=performance.now();t===B1.text&&n-B1.at<1200||(B1={text:t,at:n},W1.say(e,t,`floater-blocked`))}function H1(e,t){let n=M1.resources(),r=M1.dispatch(e),i=y1(e,r);if(i&&Y1.play(i),r.ok&&(W1.afterDispatch(e,n,M1,z1(),r.found,t),e.type===`expandMany`&&(P1=[]),e.type===`gather`&&L1.pulse(e.node),e.type===`helpBuild`&&L1.pulse(e.site),r.found&&U1.announce(`<strong>Ruins found!</strong> Treasure: ${Bh(r.found)}.`),r.cleared&&e.type===`clearDen`)){let t=e.den,n=r.cleared,i=M1;setTimeout(()=>{M1===i&&(Y1.play(`denFalls`),W1.cleared(t,n),U1.announce(`<strong>Wolf Den cleared!</strong> Your Soldiers found ${Bh(n)}. The land around it is open to Expand, and no more packs come from there.`))},L1.stormDen(t)*1e3)}}var U1=F_(document.getElementById(`hud`),{dispatch:H1,newGame:()=>{M1=A(M,N),N1=null,P1=[],W1.clear(),X1.reset(),q1.clear(),J1=0,O1(M1)},findWork:R1,showTile:e=>{N1=e,L1.focus(e)}}),W1=Y_(document.getElementById(`hud`)),G1=Z_(document.getElementById(`hud`)),K1=c1(document.getElementById(`hud`),{grow:e=>{P1=o1(M1,P1,e),I1(e)||(N1=P1[P1.length-1]??N1)},clear:()=>P1=[]}),q1=T1(document.getElementById(`hud`),{showTile:e=>{N1=e,L1.focus(e)}}),J1=M1.combat().lastBattle?.id??0;U_(document.getElementById(`hud`),{returningPlayer:A1,raidActive:!!M1.combat().raid});var Y1=v1(document.getElementById(`hud`)),X1=C1();function Z1(e){e&&e.secondsCredited>=N.offlineSummaryMinSeconds&&U1.showAwaySummary(e,N.offlineCapSeconds),e?.wonderFinished&&U1.showVictory(M1)}Z1(j1.away);var Q1=1,$1,e0=performance.now(),t0=-1;setInterval(()=>O1(M1),N.autosaveIntervalSeconds*1e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?($1=Date.now(),O1(M1)):$1!==void 0&&(Z1(M1.applyOfflineProgress((Date.now()-$1)/1e3)),$1=void 0,e0=performance.now())}),window.addEventListener(`pagehide`,()=>O1(M1));var n0=0;function r0(e){let t=Math.min((e-e0)/1e3,Q1);M1.advance(t),n0+=t,e0=e,W1.update(M1,t,L1.project,N1),P1.length&&t0!==M1.mapRevision&&(P1=r1(M1,P1),t0=M1.mapRevision),K1.update(M1,N1,L1.project,P1),L1.render(M1,N1,P1),U1.render(M1,N1,P1),q1.update(M1),G1.update(M1,L1.hovered(),N1,L1.project);let n=M1.combat().lastBattle;n&&n.id>J1&&(J1=n.id,W1.battle(n),q1.showResult(n,M1.combat()));for(let e of X1.update(M1,t))Y1.play(e);requestAnimationFrame(r0)}requestAnimationFrame(r0);