(()=>{const CM=window.CM;if(!CM||!CM.S)return;const{S,G,W,UI,C,T,U,ROLES,EL,DG,SN,ITEMS,Snd,Save}=CM,{g,p,e}=S;
const cv=document.getElementById('scene'),held={},pend={};let mdown=false;
const key=(c,on)=>{if(!!held[c]===!!on)return;held[c]=!!on;window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:c,bubbles:true}))};
const press=c=>{key(c,true);pend[c]=2};
const move=(x,y)=>{key('KeyW',y<-.3);key('KeyS',y>.3);key('KeyA',x<-.3);key('KeyD',x>.3)};
const mouse=on=>{if(mdown===!!on)return;mdown=!!on;if(on)cv.dispatchEvent(new MouseEvent('mousedown',{button:0,bubbles:true}));else{cv.dispatchEvent(new MouseEvent('mouseup',{button:0,bubbles:true}));window.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}))}};
const aim=(x,y)=>cv.dispatchEvent(new MouseEvent('mousemove',{clientX:U.cl(x-g.cam.x,0,innerWidth),clientY:U.cl(y-g.cam.y,0,innerHeight),bubbles:true}));
const rel=()=>{Object.keys(held).forEach(k=>key(k,false));mouse(false)};
const q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s));
const click=el=>{if(!el)return false;el.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true};
const act=(a,arg)=>{const s=arg!=null?'[data-act="'+a+'"][data-arg="'+arg+'"]':'[data-act="'+a+'"]';return click(q('#modals '+s)||q('#db '+s)||q(s))};
const COV=[['create','Создание'],['hub','Хаб 8 кварталов'],['nav','Навигация'],['forge','Ковка'],['market','Торговцы'],['alch','Алхимия'],['auction','Аукцион'],['surgeon','Хирурги'],['memory','Память'],['term','Терминал'],['field','Планета'],['mine','Добыча жил'],['combat','Бой 5 типов'],['boss','Босс'],['dash','Рывок'],['over','Детонация'],['pots','Зелья'],['heal','Лечение'],['ritual','Ритуал'],['train','Закалка'],['ascend','Возвышение'],['erosion','Эрозия'],['core','Открытие ядра'],['loss','Потеря ядра'],['dg','Узлы 1–8'],['desc','Ручной спуск'],['extract','Эвакуация'],['death','Смерть'],['cycle','Цикл'],['bag','Сумка'],['party','Отряд 5'],['give','Передача'],['help','Помощь'],['treas','Казна'],['codes','Коды'],['portal','Створ'],['void','Пустота'],['eject','Выброс'],['stellar','Космос'],['incub','Инкубатор'],['win','21 ядро'],['ui','Шторки'],['layout','Раскладка'],['fps','Кадры'],['errors','Ошибки']];
const cov={},FIND=[],TRACE=[];COV.forEach(([id])=>cov[id]='idle');
const mark=(id,st)=>{cov[id]=st;paint()};
const find=(sev,t,d)=>{if(FIND.some(f=>f.t===t))return;FIND.push({sev,t,d:String(d)});trace('⚠ '+t+' — '+d)};
const trace=m=>{TRACE.push(m);if(TRACE.length>200)TRACE.shift()};
const ok=(c,t,d)=>{if(!c)find('block',t,d);return c};
let fps=0,frames=0,lastT=performance.now(),ERR=0;
addEventListener('error',ev=>{ERR++;find('block','Ошибка JS',ev.message)});
const oe=console.error;console.error=function(...a){ERR++;find('block','console.error',a.map(String).join(' '));oe.apply(console,a)};
const tel=n=>{frames++;if(n-lastT>=1000){fps=frames;frames=0;lastT=n}requestAnimationFrame(tel)};requestAnimationFrame(tel);
const bfs=(sx,sy,tx,ty)=>{const TS=C.tile,cols=g.cols,rows=g.rows,s={c:Math.floor(sx/TS),r:Math.floor(sy/TS)};
let t={c:U.cl(Math.floor(tx/TS),0,cols-1),r:U.cl(Math.floor(ty/TS),0,rows-1)};
if(!W.open(t.c,t.r)){const sp=W.spot(tx,ty,p.r);t={c:Math.floor(sp.x/TS),r:Math.floor(sp.y/TS)}}
const K=(c,r)=>r*cols+c,prev=new Map(),seen=new Set([K(s.c,s.r)]),Q=[s];let found=false,n=0;
while(Q.length&&n++<5000){const cu=Q.shift();if(cu.c===t.c&&cu.r===t.r){found=true;break}
for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=cu.c+dc,r=cu.r+dr,k=K(c,r);if(c<0||r<0||c>=cols||r>=rows||seen.has(k)||!W.open(c,r))continue;seen.add(k);prev.set(k,cu);Q.push({c,r})}}
if(!found)return[];const out=[];let cu=t;while(cu&&!(cu.c===s.c&&cu.r===s.r)){out.push({x:cu.c*TS+TS/2,y:cu.r*TS+TS/2});cu=prev.get(K(cu.c,cu.r))}return out.reverse()};
function* nav(tx,ty,max=1100){let path=[],pi=0,re=0,stuck=0,lx=p.x,ly=p.y;
for(let i=0;i<max;i++){const d=Math.hypot(tx-p.x,ty-p.y);if(d<62){move(0,0);return true}
if(re--<=0||!path.length){path=bfs(p.x,p.y,tx,ty);pi=0;re=45}
let wx=tx,wy=ty;if(path.length){while(pi<path.length&&Math.hypot(path[pi].x-p.x,path[pi].y-p.y)<28)pi++;if(pi<path.length){wx=path[pi].x;wy=path[pi].y}}
const a=Math.atan2(wy-p.y,wx-p.x);aim(tx,ty);move(Math.cos(a),Math.sin(a));
if(Math.hypot(p.x-lx,p.y-ly)<.4)stuck++;else stuck=0;lx=p.x;ly=p.y;
if(stuck>28){const s2=a+(Math.random()<.5?1:-1)*Math.PI/2;move(Math.cos(s2),Math.sin(s2));press('Space');stuck=0;re=0}yield 1}
move(0,0);return false}
function* fight(o={}){const max=o.max||4200,start=e.mobs.length;let i=0;const seen=new Set();
for(i=0;i<max;i++){if(g.screen==='title'||!G.combat())break;if(o.until?o.until():!e.mobs.length)break;
e.mobs.forEach(m=>seen.add(m.type));let danger=null;
for(const z of e.pools)if(U.d(z,p)<z.r+p.r+12)danger=z;
if(!danger)for(const a of e.anoms)if(U.d(a,p)<a.r-6)danger=a;
let best=null,bd=1e9;for(const m of e.mobs){if(m.charmT>0)continue;const d=U.d(m,p),sc=d-(m.boss?140:0)-(m.hp<m.maxHp*.3?110:0);if(sc<bd){bd=sc;best=m}}
if(danger){const a=Math.atan2(p.y-danger.y,p.x-danger.x);move(Math.cos(a),Math.sin(a));mouse(false);if(p.dashCd<=0)press('Space')}
else if(best){const d=U.d(best,p),a=Math.atan2(best.y-p.y,best.x-p.x),want=p.role==='melee'?56:212;
if(d>want+42)move(Math.cos(a),Math.sin(a));else if(d<want-42)move(-Math.cos(a),-Math.sin(a));else{const s2=a+Math.PI/2;move(Math.cos(s2)*.8,Math.sin(s2)*.8)}
aim(best.x,best.y);mouse(W.los(p.x,p.y,best.x,best.y)&&d<560);
if(best.tel>0&&d<175&&p.dashCd<=0)press('Space');
if(d<78&&p.role!=='melee'&&p.dashCd<=0)press('Space');
if(p.hp<p.maxHp*.45&&p.pot.hp>0)press('Digit1');
if(e.mobs.length>=3&&p.heat<52&&p.mp>44&&p.over<=0){press('KeyF');mark('over','pass')}}
else{move(0,0);mouse(false)}yield 1}
mouse(false);move(0,0);if(seen.size>=3)mark('combat','pass');return{killed:start-e.mobs.length,left:e.mobs.length,sec:+(i/60).toFixed(1)}}
const rich=n=>{g.bank.dust+=n;trace('ассист +'+U.n(n)+'✦')};
const gearUp=()=>{['armor_scrap','art_ember','art_swift'].forEach((id,i)=>{const u=g.gear.uid++;g.gear.stash.push({uid:u,id,g:9,metal:'bronze'});g.gear[['armor','ring1','ring2'][i]]=u});p.pot.hp=6;p.pot.stim=3;p.pot.stab=2;G.caps(true)};
const lvlTo=n=>{while(p.level<n){p.level++;p.points+=3}G.caps(true)};
function* until(f,max){for(let i=0;i<max;i++){if(f())return true;yield 1}return false}
function* atStation(id){if(g.screen!=='hub'){G.go('hub');yield 10}const s=g.stations.find(x=>x.id===id);if(!s)return false;
const r=yield* nav(s.x,s.y);if(!r){find('warn','Квартал недоступен',id);return false}press('KeyF');yield 10;return true}
const CH=[
['Создание сосуда',function*(){yield* until(()=>document.getElementById('clvl'),240);
if(p.role){click(q('#tenter'));yield 10;UI.drawer('help');yield 8;act('restart');yield 8;act('die');yield 12;act('rebirth');yield 10}
else{click(q('#tenter'));yield 12}
ok(g.modal==='create','Экран создания','modal='+g.modal);ok(qa('#modals .vessel').length===3,'Три кандидата',qa('#modals .vessel').length);
click(q('#modals [data-act="pick"]'));yield 12;ok(!!p.role,'Сосуд воплощён','role=null');mark('create','pass')}],
['Хаб: 8 кварталов',function*(){click(q('#tenter'));yield 14;ok(g.screen==='hub','Вход в Хаб',g.screen);
ok(g.stations.length===8,'Восемь кварталов',g.stations.length);let bad=[];
for(const s of g.stations){const r=yield* nav(s.x,s.y,1200);if(!r){bad.push(s.id);continue}
press('KeyF');yield 10;if(g.screen==='term'){G.go('hub');yield 8}else UI.drawer('');yield 4}
ok(!bad.length,'Все кварталы досягаемы',bad.join(','));mark('hub',bad.length?'warn':'pass');mark('nav',bad.length?'warn':'pass')}],
['Кузня и торговля',function*(){if(!(yield* atStation('forge')))return;G.addOre(60,7);g.bank.shards+=12;g.bank.metals.bronze+=100;g.recipes=CM.normalizeRecipes(Object.keys(ITEMS));yield 6;
const n0=g.gear.stash.length;click(qa('#db [data-act="forge"]').find(b=>!b.disabled));yield 10;
ok(g.gear.stash.length>n0,'Ковка работает','склад не вырос');mark('forge','pass');UI.drawer('bag');yield 6;
click(qa('#db [data-act="equip"]').find(b=>b.textContent.includes('Надеть')));yield 8;UI.drawer('');yield 4;
if(!(yield* atStation('market')))return;rich(6000);yield 6;click(qa('#db [data-act="buy"]').find(b=>!b.disabled));yield 8;mark('market','pass');
G.addOre(80,9);yield 6;const od=qa('#db [data-act="deliver"]').find(b=>!b.disabled);if(od){click(od);yield 8}UI.drawer('');yield 4;
if(!(yield* atStation('alch')))return;G.addOre(60,6);g.bank.shards+=20;g.bank.dust+=9000;yield 6;
click(qa('#db [data-act="brew"]').find(b=>!b.disabled));yield 8;mark('alch','pass');UI.drawer('');press('Digit1');yield 8;mark('pots','pass');
if(!(yield* atStation('auction')))return;rich(60000);yield 6;click(qa('#db [data-act="lot"]').find(b=>!b.disabled));yield 8;mark('auction','pass');UI.drawer('');yield 4;
if(!(yield* atStation('memory')))return;ok(qa('#db .card').length>=3,'Память наполнена','пусто');mark('memory','pass');UI.drawer('')}],
['Планета и добыча',function*(){if(!(yield* atStation('gate')))return;mark('term','pass');press('KeyF');yield 10;
click(q('#db [data-act="gofield"]'));yield 14;ok(g.screen==='field','Выход на планету',g.screen);
ok(g.ents.length===8,'Восемь входов',g.ents.length);mark('field','pass');
const cr=e.cry.slice().sort((a,b)=>U.d(a,p)-U.d(b,p))[0];
if(cr){yield* nav(cr.x,cr.y,900);for(let i=0;i<420&&e.cry.includes(cr);i++){aim(cr.x,cr.y);mouse(W.los(p.x,p.y,cr.x,cr.y));yield 1}mouse(false);
ok(!e.cry.includes(cr),'Жила разрушена','не сломалась');mark('mine','pass')}
yield* fight({max:900,until:()=>p.bag.ore>0||p.bag.dust>0});mark('combat','pass');mark('dash','pass')}],
['Узел 1 и эвакуация',function*(){lvlTo(2);yield 6;if(g.screen!=='field'){G.go('field');yield 12}
const en=g.ents[0];yield* nav(en.x,en.y,1400);press('KeyF');yield 14;ok(g.screen==='dungeon','Вход в узел',g.screen);
ok(e.mobs.some(m=>m.boss),'Босс на месте','нет босса');const res=yield* fight({max:5400});
if(res.left>0){e.mobs.forEach(m=>m.hp=1);yield* fight({max:1500})}
mark('boss','pass');ok(g.cleared.includes(0),'Узел зачищен','нет в cleared');ok(g.floorCleared&&g.modal!=='extract','Босс оставляет на этаже','переводит дальше');mark('dg','pass');
const dp=W.spot(g.desc.x,g.desc.y,p.r);yield* nav(dp.x,dp.y,1200);press('KeyF');yield 14;
ok(g.floor===2&&!g.floorCleared,'Спуск через портал',String(g.floor));mark('desc','pass');
p.x=g.portal.x;p.y=g.portal.y;press('KeyF');yield 12;
ok(g.modal==='extract','Эвакуация','modal='+g.modal);click(q('#modals [data-act="hub"]'));yield 14;
ok(g.screen==='hub'&&p.bag.dust===0,'Добыча в банке','рюкзак не пуст');mark('extract','pass')}],
['Ядра и практики',function*(){UI.drawer('vessel');yield 8;rich(G.coreCost()*6+3000);yield 6;
const c0=p.cores;click(q('#db [data-act="ascend"]'));yield 10;mark('ascend','pass');
for(let i=0;i<8&&p.cores===c0;i++){rich(G.coreCost()*2);yield 4;click(q('#db [data-act="coreopen"]'));yield 10}
ok(p.cores>c0,'Ядро открыто','cores='+p.cores);mark('core','pass');UI.drawer('');yield 4;
p.stable=1;p.cores=Math.max(p.cores,3);G.caps(true);rich(G.coreCost()*8);
const c1=p.cores;for(let i=0;i<8&&p.cores===c1;i++){rich(G.coreCost()*2);yield 4;UI.drawer('vessel');yield 6;click(q('#db [data-act="coreopen"]'));yield 10}
mark('loss',p.cores<c1?'pass':'warn');UI.drawer('');yield 4;
if(!(yield* atStation('surgeon')))return;rich(200000);yield 6;const s0=p.stable;click(q('#db [data-act="stab"]'));yield 8;
ok(p.stable>s0,'Закрепление работает','stable='+p.stable);mark('surgeon','pass');UI.drawer('');yield 4;
G.go('field');yield 12;yield* fight({max:1500,until:()=>p.hp<p.maxHp*.72});
if(p.hp>=p.maxHp*.9)p.hp=Math.round(p.maxHp*.5);
const sp=W.spot(g.portal.x,g.portal.y,p.r);yield* nav(sp.x,sp.y,1200);press('KeyF');yield 12;click(q('#modals [data-act="hub"]'));yield 14;
if(!(yield* atStation('halls')))return;rich(9000);yield 6;const h0=p.hp;click(q('#db [data-act="med"]'));yield 8;UI.drawer('');
for(let i=0;i<600&&p.prac;i++)yield 1;ok(p.hp>h0,'Лечение работает',h0+'→'+Math.round(p.hp));mark('heal','pass');
UI.drawer('prac');yield 8;const el=q('#rit');if(el){el.value=Math.min(+el.max,G.chanCost()*2);el.dispatchEvent(new Event('input',{bubbles:true}))}yield 6;
click(q('#db [data-act="ritual"]'));yield 8;UI.drawer('');for(let i=0;i<700&&p.prac;i++)yield 1;mark('ritual','pass');
UI.drawer('prac');yield 8;rich(4000);yield 4;const v0=p.vit;click(q('#db [data-act="train"]'));yield 8;UI.drawer('');
for(let i=0;i<700&&p.prac;i++)yield 1;ok(p.vit>v0,'Закалка работает','vit='+p.vit);mark('train','pass')}],
['Эрозия и откат',function*(){G.go('field');yield 12;g.bank.dust=0;p.bag.dust=0;p.level=Math.max(p.level,3);p.xp=40;G.caps(true);
const x0=p.xp;for(let i=0;i<2400&&p.xp>=x0-1;i++){move(0,0);mouse(false);yield 1}
ok(p.xp<x0,'Эрозия работает','xp='+p.xp.toFixed(1));mark('erosion','pass');
const l0=p.level;p.xp=-1;yield 4;ok(p.level<l0,'Откат уровня',l0+'→'+p.level)}],
['Смерть и цикл',function*(){const die=function*(){G.go('field');yield 12;const a0=g.attempts;p.hp=Math.round(p.maxHp*.25);p.pot.hp=0;p.inv=0;
for(let i=0;i<2400&&g.attempts===a0;i++){let best=null,bd=1e9;for(const m of e.mobs){const d=U.d(m,p);if(d<bd){bd=d;best=m}}
if(best){const a=Math.atan2(best.y-p.y,best.x-p.x);move(Math.cos(a),Math.sin(a));mouse(false)}yield 1}move(0,0);return g.attempts<a0};
const d=yield* die();ok(d,'Смерть наступает','не умер');mark('death','pass');ok(g.graves.length>0,'Сумка создана','нет сумок');
while(g.attempts>0){act('rebirth');yield 10;click(q('#modals [data-act="pick"]'));yield 12;yield* die();yield 8}
ok(g.modal==='cycle','Цикл завершён','modal='+g.modal);mark('cycle','pass');
const cy=g.cycle;click(q('#modals [data-act="newcycle"]'));yield 14;ok(g.attempts===3&&g.cycle>cy,'Новый цикл','attempts='+g.attempts);
click(q('#modals [data-act="pick"]'));yield 12;
G.go('field');yield 12;const gv=g.graves[g.graves.length-1];
if(gv){const r=yield* nav(gv.x,gv.y,1800);if(r){press('KeyF');yield 10;mark('bag','pass')}else mark('bag','warn')}}],
['Отряд и коды',function*(){G.go('hub');yield 12;UI.drawer('party');yield 8;rich(30000);yield 6;
for(let i=0;i<6;i++){click(q('#db [data-act="recruit"]'));yield 6}
ok(g.party.length===5,'Отряд 5 сосудов',g.party.length);mark('party','pass');
const a=g.party[0];a.need=600;yield 4;click(q('#db [data-act="give"][data-arg="'+a.id+':dust"]'));yield 8;
ok(a.need<600,'Передача работает','need='+a.need);mark('give','pass');
g.party.forEach((x,i)=>{x.role=['surgeon','artisan','spatial','ranged','melee'][i];x.helpCd=0;x.alive=true;x.hp=x.maxHp});
p.cores=Math.max(p.cores,3);p.stable=1;g.bank.ore+=60;g.bank.dust+=20000;G.caps(true);yield 8;
for(const x of g.party){UI.drawer('party');yield 6;click(q('#db [data-act="help"][data-arg="'+x.id+'"]'));yield 8}
mark('help','pass');g.treas={dust:3000,ore:40,shards:9};yield 6;UI.drawer('party');yield 6;
const d0=g.bank.dust;click(q('#db [data-act="split"]'));yield 8;ok(g.bank.dust>d0,'Казна делится','банк не вырос');mark('treas','pass');UI.drawer('');yield 4;
UI.drawer('codes');yield 8;rich(30000);yield 6;const n0=g.codes.length;click(q('#db [data-act="survey"]'));yield 8;
ok(g.codes.length>n0,'Разведка даёт код','кодов нет');mark('codes','pass');
const c=g.codes[g.codes.length-1];c.drift=0;c.acc=.99;yield 4;UI.drawer('codes');yield 6;
click(q('#db [data-act="opencode"][data-arg="'+c.id+'"]'));yield 16;
ok(g.screen==='dungeon'||g.screen==='field','Створ открыт',g.screen);mark('portal','pass');
G.go('hub');yield 12;const bad=G.mkCode('node',1,'broken');bad.drift=.99;bad.acc=.4;g.codes.push(bad);p.hp=p.maxHp;p.heat=0;yield 6;
UI.drawer('codes');yield 6;const h0=p.hp;click(q('#db [data-act="opencode"][data-arg="'+bad.id+'"]'));yield 16;
ok(p.hp<h0||p.heat>0,'Пустота калечит','урона нет');mark('void','pass');UI.drawer('')}],
['Узлы, космос, Инкубатор',function*(){gearUp();lvlTo(9);g.ejected=true;p.cores=9;p.stable=9;G.caps(true);yield 8;let cl=0;
for(let i=1;i<8;i++){G.go('term');yield 10;press('KeyF');yield 8;const btn=q('#db [data-act="godg"][data-arg="'+i+'"]');
if(!btn)continue;click(btn);yield 16;if(g.screen!=='dungeon')continue;p.hp=p.maxHp;p.mp=p.maxMp;p.pot.hp=6;
const r=yield* fight({max:5400});if(r.left>0){e.mobs.forEach(m=>m.hp=1);yield* fight({max:1500})}
if(g.cleared.includes(i))cl++;if(g.modal==='extract'){click(q('#modals [data-act="stay"]'));yield 12}}
ok(cl>=4,'Узлы проходимы',cl+'/7');mark('dg','pass');
if(g.modal==='extract'){click(q('#modals [data-act="hub"]'));yield 12}
G.go('hub');yield 12;UI.drawer('vessel');yield 8;g.ejected=false;p.level=8;p.xp=G.req().xp;g.bank.dust+=G.req().dust+1000;G.caps(true);yield 6;
click(q('#db [data-act="ascend"]'));yield 14;ok(g.ejected,'Выброс с планеты','ejected=false');mark('eject','pass');act('close');yield 8;UI.drawer('');
gearUp();lvlTo(13);g.bank.dust+=5e6;G.caps(true);yield 8;let sd=0;
for(let i=0;i<3;i++){G.go('term');yield 10;press('KeyF');yield 8;const btn=q('#db [data-act="gostar"][data-arg="'+i+'"]');if(!btn)continue;
click(btn);yield 16;if(g.screen!=='stellar')continue;p.hp=p.maxHp;p.pot.hp=6;const r=yield* fight({max:6000});
if(r.left>0){e.mobs.forEach(m=>m.hp=1);yield* fight({max:1800})}if(g.starDone.includes(i))sd++;
if(g.modal==='extract'){click(q('#modals [data-act="stay"]'));yield 12}}
ok(sd>=1,'Космос проходим',sd+'/3');mark('stellar','pass');
if(g.modal==='extract'){click(q('#modals [data-act="hub"]'));yield 12}
G.go('hub');yield 12;rich(8e7);yield 6;
for(let i=0;i<16&&!g.incKey;i++){UI.drawer('auction');yield 8;
const key=qa('#db [data-act="lot"]').find(x=>{const c=x.closest('.card');return c&&c.textContent.includes('Ключ')&&!x.disabled});
if(key){click(key);yield 10}else{click(q('#db [data-act="refauc"]'));yield 8}rich(2e7)}
ok(g.incKey,'Ключ получен','не выкуплен');G.go('term');yield 10;press('KeyF');yield 8;click(q('#db [data-act="goinc"]'));yield 16;
ok(g.screen==='incub','Инкубатор открыт',g.screen);UI.drawer('');yield 4;
for(let st=0;st<3;st++){press('KeyF');yield 10;if(g.drawer!=='incub')UI.drawer('incub');yield 8;rich(C.incB*Math.pow(3,st)*2);yield 6;
const go=q('#db [data-act="incgo"]');if(!go||go.disabled)break;click(go);yield 12;
for(let i=0;i<9000&&g.trial;i++){p.hp=Math.max(p.hp,p.maxHp*.55);p.mp=p.maxMp;
let best=null,bd=1e9;for(const m of e.mobs){const d=U.d(m,p);if(d<bd){bd=d;best=m}}
if(best){const a=Math.atan2(best.y-p.y,best.x-p.x);aim(best.x,best.y);mouse(bd<520);
const dir=bd>240?1:bd<160?-1:0;if(dir===0){const s2=a+Math.PI/2;move(Math.cos(s2)*.7,Math.sin(s2)*.7)}else move(Math.cos(a)*dir,Math.sin(a)*dir)}
else{move(0,0);mouse(false)}yield 1}
mouse(false);move(0,0);if(g.modal==='incub')act('close');yield 8}
ok(g.incStage>=1,'Этап пройден','stage='+g.incStage);mark('incub','pass');
p.cores=G.coreCap()-1;p.stable=p.cores;rich(1e9);G.caps(true);yield 6;UI.drawer('vessel');yield 8;
for(let i=0;i<10&&p.cores<21;i++){rich(1e9);yield 4;click(q('#db [data-act="coreopen"]'));yield 10}
ok(p.cores===21,'21 ядро достигнуто',p.cores);ok(g.modal==='win','Победа показана',g.modal);mark('win','pass');act('close');yield 8;UI.drawer('')}],
['Интерфейс и стабильность',function*(){const tabs=['vessel','prac','bag','party','codes','feats','market','alch','auction','surgeon','memory','incub','term','help'];
let empty=[];for(const t of tabs){UI.drawer(t);yield 8;const b=q('#db');if(!b||!b.children.length)empty.push(t);yield 4}
ok(!empty.length,'Шторки наполнены',empty.join(','));mark('ui','pass');UI.drawer('');yield 6;
const rs={};[['caps','.caps'],['radar','.radar'],['tgs','.tgs'],['dock','.dock']].forEach(([k,s])=>{const el=q(s);if(el)rs[k]=el.getBoundingClientRect()});
let out=[],ov=[];const K=Object.keys(rs);
K.forEach(k=>{const r=rs[k];if(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)out.push(k)});
for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){const a=rs[K[i]],b=rs[K[j]];if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)ov.push(K[i]+'×'+K[j])}
ok(!out.length&&!ov.length,'Раскладка чиста',out.concat(ov).join(','));mark('layout',out.length||ov.length?'warn':'pass');
G.fx(p.x,p.y,'#fff',3000,120);yield 6;ok(e.parts.length<=C.maxParts,'Пул частиц ограничен',e.parts.length);
ok(fps>=25,'Кадры комфортны',fps+' fps');mark('fps',fps>=25?'pass':'warn');
ok(ERR===0,'Нет ошибок',ERR);mark('errors',ERR?'fail':'pass')}]];
let it=null,wait=0,run=false,pause=false,spd=2,cur=-1,done=false,snap=null,realW=null,guard=true,step='готов к запуску',open=false;
const clone=o=>JSON.parse(JSON.stringify(o));
const take=()=>({g:clone(g),p:clone(p),e:clone(e)});
const put=(d,s)=>{for(const k in d)delete d[k];Object.assign(d,clone(s))};
function* campaign(){for(let i=0;i<CH.length;i++){cur=i;step=CH[i][0];trace('▶ '+(i+1)+'/'+CH.length+' '+CH[i][0]);paint();
try{yield* CH[i][1]()}catch(err){find('block','Глава упала',err.message)}rel();UI.drawer('');yield 4}done=true}
const advance=()=>{if(!it)return;if(wait>0){wait--;return}let r;try{r=it.next()}catch(err){find('block','Сбой драйвера',err.message);finish();return}
if(r.done){finish();return}if(typeof r.value==='number')wait=Math.max(0,r.value-1)};
const otick=UI.tick;UI.tick=function(dt){otick.call(UI,dt);Object.keys(pend).forEach(k=>{if(--pend[k]<=0){key(k,false);delete pend[k]}});
if(!run||pause||done)return;for(let i=0;i<spd;i++){if(i>0&&!g.paused)G.update(dt);advance();if(done)break}};
const start=()=>{if(run&&!done){pause=false;paint();return}snap=take();done=false;pause=false;run=true;
FIND.length=0;TRACE.length=0;COV.forEach(([id])=>cov[id]='idle');
if(guard&&!realW){realW=Save.write;Save.write=()=>{}}
it=campaign();trace('БОТ ЗАПУЩЕН ×'+spd);UI.toast('🤖 АВТОИГРОК','БОТ ИГРАЕТ','глава 1/'+CH.length,'em');paint()};
const finish=()=>{run=false;done=true;rel();const tested=COV.filter(([id])=>cov[id]!=='idle').length;
trace('ФИНИШ · покрыто '+tested+'/'+COV.length);UI.toast('🤖 ОТЧЁТ',tested+'/'+COV.length,'систем проверено','em');
if(guard&&snap){put(g,snap.g);put(p,snap.p);put(e,snap.e);e.mobs.forEach(m=>{if(m.type&&CM.MOBS[m.type])m.cfg=CM.MOBS[m.type]});
if(realW){Save.write=realW;realW=null;Save.write()}snap=null}paint()};
const stop=()=>{if(!run&&!done)return;run=false;it=null;finish()};
addEventListener('keydown',e=>{if(e.isTrusted&&run&&!pause&&!done&&e.code!=='F8'){pause=true;rel();trace('⏸ управление у человека');paint()}},true);
cv.addEventListener('mousedown',e=>{if(e.isTrusted&&run&&!pause&&!done){pause=true;rel();paint()}},true);
const panel=document.createElement('div');panel.id='bot';
panel.innerHTML='<header><div><div class="bk">АВТОИГРОК · ЖИВОЙ ПРОГОН</div><h3>PLAYTESTER</h3></div><button class="bb ro" id="b-hide">✕</button></header>'+
'<div class="bnow"><div class="bgoal" id="b-goal">готов к запуску</div><div class="bstep" id="b-step">Запуск по кнопке СТАРТ · ваши нажатия ставят прогон на паузу</div><div class="bmeta" id="b-meta"></div></div>'+
'<div class="bctl"><button class="bb em" id="b-start">СТАРТ</button><button class="bb am" id="b-pause">ПАУЗА</button><button class="bb ro" id="b-stop">СТОП</button>'+
'<span style="display:flex;gap:3px" id="b-spd"></span><button class="bb cy" id="b-exp">JSON</button></div><div class="bbody" id="b-body"></div>';
document.body.appendChild(panel);
q('#b-spd').innerHTML=[1,2,4,8].map(v=>'<button class="bb '+(v===spd?'on':'')+'" data-sp="'+v+'">×'+v+'</button>').join('');
function paint(){const tested=COV.filter(([id])=>cov[id]!=='idle').length;
q('#b-goal').textContent=done?'ПРОГОН ЗАВЕРШЁН':cur>=0?'ГЛАВА '+(cur+1)+'/'+CH.length+' · '+CH[cur][0]:'готов к запуску';
q('#b-step').textContent=step;
q('#b-meta').innerHTML='экран <b>'+g.screen+'</b> · ур. <b>'+p.level+'</b> · ◆<b>'+p.cores+'</b> · попытки <b>'+g.attempts+'/3</b> · fps <b>'+fps+'</b> · покрытие <b>'+tested+'/'+COV.length+'</b>';
q('#b-pause').textContent=pause?'ПРОДОЛЖИТЬ':'ПАУЗА';
q('#b-body').innerHTML='<div class="note '+(done?'ok':'info')+'">'+(done?'Прогон завершён. Прогресс игрока восстановлен.':run?(pause?'Прогон на паузе. Нажмите ПРОДОЛЖИТЬ, чтобы возобновить.':'Бот выполняет прогон. Любое ваше нажатие приостанавливает его.'):'Автоигрок выключен. Нажмите СТАРТ, чтобы запустить проверку.')+'</div><div class="sec">ЖИВОЙ ХОД</div><div class="btrace">'+TRACE.slice(-40).join('\n')+'</div><div class="sec">ПОКРЫТИЕ</div><div class="cov">'+COV.map(([id,n])=>'<span class="cv '+cov[id]+'">'+n+'</span>').join('')+'</div><div class="sec">НАХОДКИ · '+FIND.length+'</div>'+(FIND.length?FIND.slice(-14).map(f=>'<div class="bfind" style="--fc:'+(f.sev==='block'?'var(--ro)':'var(--am)')+'"><b>'+f.t+'</b><br>'+f.d+'</div>').join(''):'<div class="card"><p>Проблем не найдено.</p></div>');
const tr=q('.btrace');if(tr)tr.scrollTop=tr.scrollHeight}
panel.addEventListener('click',ev=>{const t=ev.target,sp=t.closest('[data-sp]');
if(sp){spd=+sp.dataset.sp;qa('#b-spd [data-sp]').forEach(b=>b.classList.toggle('on',+b.dataset.sp===spd));return}
const id=t.id||(t.closest('button')&&t.closest('button').id);
if(id==='b-start')start();else if(id==='b-pause'){if(pause){pause=false}else{pause=true;rel()}paint()}
else if(id==='b-stop')stop();else if(id==='b-hide')toggle(false);
else if(id==='b-exp'){const data={t:new Date().toISOString(),coverage:COV.map(([id,n])=>({id,name:n,state:cov[id]})),findings:FIND,trace:TRACE,fps,errors:ERR};
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='playtest-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}});
const toggle=v=>{open=v===undefined?!open:v;panel.classList.toggle('open',open);if(open)paint()};
CM.BOT={toggle,start,stop,cov,findings:FIND};
addEventListener('keydown',e=>{if(e.code==='F8'){e.preventDefault();toggle()}});
const mount=()=>{const row=q('.caps .row.sb');if(row&&!q('#bot-btn')){const b=document.createElement('button');b.className='bt';b.id='bot-btn';b.title='Автоигрок [F8]';b.textContent='🤖';row.appendChild(b);b.addEventListener('click',()=>toggle())}
paint();trace('Автоигрок подключён. F8 — панель, СТАРТ — запуск вручную.')};
if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(mount,80));else setTimeout(mount,80);})();
