(()=>{const{U,S,W,C,T,ITEMS,FEATS,SKILLS,ROLES,EL,DG,SN,GRADES,GMUL,DIFF,SHOP,POT,Save,Snd}=CM,{g,p,e}=S;
const Member=CM.Member={create:(data={})=>({...data,id:data.id||Math.random().toString(36).slice(2,8),kind:['player','bot','remote'].includes(data.kind)?data.kind:'bot',name:data.name||'Участник',role:data.role||'ranged',alive:data.alive!==false,hp:Number.isFinite(+data.hp)?+data.hp:1,maxHp:Number.isFinite(+data.maxHp)?+data.maxHp:1,x:Number.isFinite(+data.x)?+data.x:0,y:Number.isFinite(+data.y)?+data.y:0})};
g.cleared=(g.cleared||[]).filter(v=>typeof v==='number');g.auction=(g.auction||[]).filter(l=>l.k!=='dust'&&(l.k!=='code'||l.portalCode));g.party=(g.party||[]).map(a=>Member.create({...a,kind:a.kind==='remote'?'remote':'bot'}));
const G=CM.G={},UI=()=>CM.UI,log=(m,c)=>UI().log(m,c),toast=(k,n,s,c)=>UI().toast(k,n,s,c);
const fx=(x,y,col,n,sp)=>{for(let i=0;i<n&&e.parts.length<C.maxParts;i++){const a=Math.random()*6.283,s=Math.random()*sp;e.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,col,life:.35+Math.random()*.25})}};
const txt=(x,y,t,col)=>{if(e.texts.length<52)e.texts.push({x,y,t,col,life:.95})};G.fx=fx;G.txt=txt;
const MK=['hpM','atkM','defM','spdM','rateM','shotM','magM','overM','overTM','oreM','coreM','tunM','stabM'];
G.mods=()=>{const m={crit:0,dodge:0,pierce:0,slow:0,burn:0,splash:0,chain:0,stun:0,fear:0,charm:0,thorns:0,knock:0,leech:0,exec:0,dashInv:0,craft:0,coreCh:0,coreP:0};MK.forEach(k=>m[k]=1);
const ap=s=>{if(!s)return;for(const k in s){if(!(k in m))continue;if(MK.includes(k))m[k]*=s[k];else m[k]+=s[k]}};ap(ROLES[p.role]&&ROLES[p.role].m);ap(EL[p.el]&&EL[p.el].b[p.br]&&EL[p.el].b[p.br].m);
if(p.buffs.stim>0){m.atkM*=1.25;m.spdM*=1.25}
if(p.role==='artisan')m.craft+=p.chan*6;
if(p.role==='ranged')m.pierce+=p.chan*.015;
if(g.party.some(a=>a.alive&&a.role==='artisan'))m.craft+=10;return m};
G.elCol=()=>(EL[p.el]&&EL[p.el].c)||'#22d3ee';G.coreMult=()=>p.cores*(1+((ROLES[p.role]&&ROLES[p.role].m.coreP)||0)+p.tune.load*.02);
G.coreCap=()=>g.incStage>0?C.incCaps[g.incStage-1]:C.coreCap;G.members=()=>[Member.create({id:'local',name:'Игрок',kind:'player',role:p.role,alive:p.hp>0,hp:p.hp,maxHp:p.maxHp,x:p.x,y:p.y}),...g.party.map(a=>Member.create(a))];G.partyCount=()=>Math.min(4,g.party.filter(a=>a.alive).length);G.item=u=>u==null?null:g.gear.stash.find(s=>s.uid===u)||null;
G.bonus=()=>{const b={str:0,vit:0,agi:0,spi:0,def:0,hp:0,mp:0,atk:0,crit:0,spd:0,regen:0,dust:0};for(const slot of CM.EQUIP_SLOTS){const it=G.item(g.gear[slot.key]);if(!it||!ITEMS[it.id])continue;const metal=CM.METALS.find(m=>m.id===it.metal)||CM.METALS[0],mul=GMUL[it.g||0]*metal.mult;for(const q in ITEMS[it.id].b)b[q]=(b[q]||0)+ITEMS[it.id].b[q]*mul}for(const k in b)b[k]=Math.round(b[k]*100)/100;return b};
G.stats=()=>{const b=G.bonus(),m=G.mods(),k=G.coreMult(),st=p.str*k+b.str,vi=p.vit*k+b.vit,ag=p.agi*k+b.agi,sp=p.spi*k+b.spi;
const meleeHp=p.role==='melee'?500+vi*24:0;
const maxHp=p.role==='melee'?meleeHp+b.hp:Math.round((75+vi*10)*m.hpM+b.hp);
const chanMp=p.role==='ranged'||p.role==='artisan'?32:p.role==='melee'?12:C.chanMp;
const maxMp=Math.round(70+sp*9+p.chan*chanMp+b.mp);
const rangedAtk=p.role==='ranged'?8+st*2.8+ag*2.2+p.chan*5+p.spi*k*1.3:8+st*1.9+sp*.85;
const atk=Math.round(rangedAtk*m.atkM*(1+p.tune.load*.03))+b.atk;
return{maxHp:Math.round(maxHp),maxMp,atk,def:Math.round((2+vi*.95)*m.defM*(1+p.tune.res*.04))+b.def,spd:Math.min(440,(180+ag*3.4)*m.spdM+b.spd),rate:Math.max(.11,(.31-ag*.004)*m.rateM),crit:Math.min(72,6+ag*.95+st*.28+b.crit+m.crit),critX:1.55+st*.022,regen:(7.5+sp*1.05+p.chan*(p.role==='ranged'||p.role==='artisan'?2.8:1.4)+b.regen)*(1+p.tune.flow*.05),dust:b.dust}};
G.caps=f=>{const s=G.stats();p.maxHp=s.maxHp;p.maxMp=s.maxMp;p.hp=f?s.maxHp:Math.min(p.hp,s.maxHp);p.mp=f?s.maxMp:Math.min(p.mp,s.maxMp)};
G.res=k=>k==='dust'?g.bank.dust+p.bag.dust:g.bank[k]+p.bag[k];
G.inventoryCapacity=()=>{const vit=Math.max(0,Number(p.vit)||0),base=Math.max(0,vit-5),weightPerVit=p.role==='artisan'?5:p.role==='melee'?3:2;
return{slots:CM.BAG.slots+base,weight:CM.BAG.maxWeight+base*weightPerVit,weightPerVit}};
G.inventoryStats=(bag=p.bag,stash=g.gear.stash,pot=p.pot)=>{const weights=CM.BAG.weights,equipped=new Set(CM.EQUIP_SLOTS.map(slot=>g.gear[slot.key]).filter(uid=>uid!=null));let slots=0,weight=0;
const stack=(n,w)=>{n=Math.max(0,Number(n)||0);if(n>0){slots++;weight+=n*w}};
stack(bag.dust,weights.dust);stack(bag.shards,weights.shards);stack(bag.ore,weights.ore);
Object.values(bag.metals||{}).forEach(n=>stack(n,weights.metal));Object.values(pot||{}).forEach(n=>stack(n,weights.potion));
(stash||[]).forEach(item=>{if(equipped.has(item.uid))return;const def=ITEMS[item.id];slots++;weight+=weights.gear[def&&def.s]||2});
return{slots,weight:Math.round(weight*1000)/1000}};
G.inventoryCheck=(bag=p.bag,stash=g.gear.stash,pot=p.pot)=>{const stats=G.inventoryStats(bag,stash,pot),capacity=G.inventoryCapacity();return{...stats,capacity,ok:stats.slots<=capacity.slots&&stats.weight<=capacity.weight}};
G.carryCheck=(bagDelta={},gearItem=null,potDelta={})=>{const bag={...p.bag,metals:{...(p.bag.metals||{})}};
Object.keys(bagDelta).forEach(k=>{if(k==='metals')Object.keys(bagDelta.metals||{}).forEach(id=>bag.metals[id]=(bag.metals[id]||0)+(bagDelta.metals[id]||0));else bag[k]=(bag[k]||0)+(bagDelta[k]||0)});
const stash=gearItem?[...g.gear.stash,...(Array.isArray(gearItem)?gearItem:[gearItem])]:g.gear.stash,pot={...p.pot};Object.keys(potDelta).forEach(k=>pot[k]=(pot[k]||0)+(potDelta[k]||0));
return G.inventoryCheck(bag,stash,pot)};
G.inventoryMessage=check=>{const capacity=check.capacity||G.inventoryCapacity(),notes=[];if(check.slots>capacity.slots)notes.push('нет свободной ячейки ('+check.slots+'/'+capacity.slots+')');if(check.weight>capacity.weight)notes.push('превышен вес ('+check.weight.toFixed(3)+'/'+capacity.weight+' кг)');return'Инвентарь переполнен: '+notes.join(', ')};
G.spend=(k,n)=>{if(n<=0)return true;if(G.res(k)<n)return false;if(p.bag[k]>=n)p.bag[k]-=n;else{const r=n-p.bag[k];p.bag[k]=0;g.bank[k]=Math.max(0,g.bank[k]-r)}Save.write();return true};
G.oreQ=()=>{const t=G.res('ore');return t?(p.bag.ore*p.bag.oreQ+g.bank.ore*g.bank.oreQ)/t:1};
G.addOre=(n,q)=>{const v=g.bank.ore;g.bank.ore+=n;g.bank.oreQ=g.bank.ore?(v*g.bank.oreQ+n*q)/g.bank.ore:q};
G.req=()=>{const i=Math.max(0,p.level-1),cost=C.ascDust,n=i<cost.length?cost[i]:Math.round(cost[cost.length-1]*Math.pow(C.ascDustG,i-cost.length+1)/1000)*1000;return{xp:n,dust:n}};
G.freeCap=k=>(CM.RACES[p.race]||CM.RACES.human).free[k]||0;G.freeChannel=()=>p.chan<G.freeCap('chan');
G.canAsc=()=>{const r=G.req();return p.level<C.lvlCap&&(g.ejected||p.level<C.planetCap)&&p.xp>=r.xp&&G.res('dust')>=r.dust};
G.trnCap=()=>C.trnCap+p.feats.length;G.trnCost=()=>Math.round(C.trnCost*Math.pow(C.trnG,Math.max(0,p.vit-G.freeCap('vit')))*(1+(p.level-1)*.15));G.statCost=k=>p[k]<G.freeCap(k)?0:Math.round(80+40*Math.max(0,p[k]-5));
G.chanCost=()=>Math.max(10,Math.round(C.chanCost*Math.pow(C.chanG,p.chan)));G.healPer=()=>C.heal+Math.floor(p.spi*G.coreMult()/C.healPer)+p.skills.medit*2;
G.coreCost=()=>{const i=p.cores;return Math.round((i<C.coreCost.length?C.coreCost[i]:C.coreCost[8]*Math.pow(3,i-8))*G.mods().coreM)};
G.coreCh=()=>p.cores>=G.coreCap()?0:U.cl((C.coreCh[Math.min(p.cores,8)]||.2)*(p.cores>=9?.8:1)+p.pityC+G.mods().coreCh+p.tune.stab*.015,.05,.92);
G.ritCh=()=>U.cl(C.ritBase+C.ritScale*(p.burn/G.chanCost())+p.reson+p.skills.medit*.04,.02,C.ritCap);
G.syncBurn=()=>{const a=G.res('dust');p.burn=U.cl(Math.round(p.burn/C.burnStep)*C.burnStep,C.burnMin,Math.max(C.burnMin,Math.floor(a/C.burnStep)*C.burnStep))};
G.setBurn=v=>{p.burn=v;G.syncBurn();Save.write();UI().sync()};G.stabCost=()=>Math.round(C.stabCost*Math.pow(C.stabG,p.stable)*G.mods().stabM);
G.budget=()=>p.cores*3;G.used=()=>p.tune.stab+p.tune.flow+p.tune.res+p.tune.load;
G.risk=()=>p.cores<=p.stable?0:U.cl(C.loss*(1-p.tune.stab*.03)*(p.buffs.stab>0?.2:1)*(p.role==='surgeon'?.6:1)*(g.party.some(a=>a.alive&&a.role==='surgeon')?.75:1),0,.6);
G.combat=()=>['field','dungeon','stellar','incub'].includes(g.screen);
G.safe=()=>!G.combat()||!e.mobs.some(m=>U.d(m,p)<C.safe&&m.charmT<=0);
G.atGate=()=>G.combat()&&U.d(p,g.portal)<=g.portal.r;G.atDesc=()=>g.screen==='dungeon'&&U.d(p,g.desc)<=g.desc.r+36;G.full=()=>p.hp>=p.maxHp-.5;
G.go=s=>{g.screen=s;g.mouse.down=false;p.prac=null;p.pracP=0;g.drawer=null;if(s==='hub'){W.genHub();log(T.log.hub,'em')}else if(s==='term'){W.genTerm();log(T.log.term,'am')}else if(s==='field'){W.genField();log(T.log.field,'em')}else if(s==='incub'){W.genInc();log(T.log.inc,'psy')}G.caps(false);G.checkEject();Save.write();UI().sync()};
G.enter=()=>{if(!p.role){G.cands();UI().open('create');return}UI().close(true);G.go('hub')};
G.title=()=>{UI().close(true);g.screen='title';g.drawer=null;UI().sync()};
G.station=()=>g.screen==='hub'?g.stations.find(s=>Math.hypot(s.x-p.x,s.y-p.y)<=C.stationR)||null:null;
G.entrance=()=>g.screen==='field'?g.ents.find(s=>Math.hypot(s.x-p.x,s.y-p.y)<=70)||null:null;
G.action=()=>{if(g.paused)return;
const bag=G.bagHere();if(bag){G.takeBag();return}
if(g.screen==='dungeon'&&G.atDesc()){G.descend();return}
if(G.atGate()&&G.combat()){G.extract();return}
if(g.screen==='dungeon'||g.screen==='stellar'){G.over();return}
G.interact()};
G.interact=()=>{if(g.paused)return;const bag=G.bagHere();if(bag){G.takeBag();return}if(g.screen==='dungeon'&&G.atDesc()){G.descend();return}if(g.screen==='term'){UI().drawer('term');return}
if(g.screen==='field'){const en=G.entrance();if(en)G.enterDG(en.idx);else if(G.atGate())G.extract();return}
if(g.screen==='incub'){if(U.d(p,g.desc)<90)UI().drawer('incub');return}
const st=G.station();if(!st)return;Snd.play(420,'sine',.12,.06,620);if(st.tab==='term')G.go('term');else UI().drawer(st.tab)};
G.enterDG=i=>{const d=DG[i];if(!d)return;if(!g.ejected&&p.level>=C.planetCap){G.checkEject();return}if(p.level<d.l&&!g.cleared.includes(i))return log(U.f(T.term.lockLvl,{n:d.l}),'am');
UI().close(true);g.drawer=null;g.screen='dungeon';g.layer='planet';g.dg=i;g.node=-1;g.floor=d.t;g.floorCleared=false;p.trn=0;W.genDG(i,false);G.caps(false);
Snd.play(160,'sawtooth',.5,.12,420);fx(p.x,p.y,'#a855f7',36,220);log(U.f(T.log.dg,{n:T.dg.name[i]}),'am');G.placeParty();UI().sync()};
G.enterStar=i=>{if(!g.ejected)return log(T.term.lockEj,'am');UI().close(true);g.drawer=null;g.screen='stellar';g.layer='stellar';g.node=i;g.dg=-1;g.floor=SN[i].t;p.trn=0;W.genDG(i,true);G.caps(false);log(T.log.st,'cy');G.placeParty();UI().sync()};
G.enterInc=()=>{if(!g.incKey)return log(T.term.lockKey,'am');UI().close(true);g.layer='incub';G.go('incub')};
G.placeParty=()=>g.party.forEach(a=>{if(a.alive&&a.kind!=='remote'){a.x=p.x+U.ri(-70,70);a.y=p.y+U.ri(-70,70);W.fixW(a)}});
G.readiness=()=>{const w=[],metals=CM.METALS.reduce((n,m)=>n+(p.bag.metals[m.id]||0),0),l=p.bag.dust+p.bag.shards*40+p.bag.ore*6+metals*10;if(l>0)w.push(['bad',U.f(T.term.warnLoot,{d:U.n(p.bag.dust),s:p.bag.shards,o:p.bag.ore})+(metals?' · '+metals+' ед. металла':'')]);
if(p.hp<p.maxHp*.95)w.push(['bad',U.f(T.term.warnHp,{p:Math.round(p.hp/p.maxHp*100)})]);if(G.res('dust')<30)w.push(['',U.f(T.term.warnDust,{d:G.res('dust')})]);
if(g.attempts<=1)w.push(['bad',T.term.warnLife]);if(!w.length)w.push(['ok',T.term.ok]);return w};
G.ensureOrders=()=>{for(const o of g.orders)o.d=o.k==='ore'?Math.max(1,Math.round(o.n/C.oreSale)):o.n*C.shardSale;while(g.orders.length<3)g.orders.push(G.rollOrder());Save.write()};
G.rollOrder=()=>{const t=U.cl(1+Math.floor(g.deepest/2),1,9);if(Math.random()<.6){const n=U.ri(6,14)+t*2,q=U.cl(t+U.ri(0,2),1,10);return{k:'ore',n,q,d:Math.max(1,Math.round(n/C.oreSale)),r:1+Math.floor(q/3)}}const n=U.ri(1,3)+Math.floor(t/3);return{k:'shards',n,q:0,d:n*C.shardSale,r:2}};
G.have=o=>o.k==='ore'?(G.oreQ()>=o.q?G.res('ore'):0):G.res('shards');
G.deliver=i=>{const o=g.orders[i];if(!o||G.have(o)<o.n)return log(T.market.cant,'am');G.spend(o.k,o.n);g.bank.dust+=o.d;g.rep+=o.r;g.orders.splice(i,1);G.ensureOrders();Snd.play(660,'triangle',.3,.12,980);fx(p.x,p.y,'#22d3ee',24,170);log(U.f(T.market.done,{d:U.n(o.d)}),'cy');Save.write();UI().sync()};
G.sellOre=n=>{const requested=Number(n);if(!Number.isFinite(requested)||requested<=0)return log('Укажите количество руды для продажи','am');
const available=G.res('ore'),amount=requested>=9999?Math.floor(available/C.oreSale)*C.oreSale:Math.min(Math.floor(requested/C.oreSale)*C.oreSale,Math.floor(available/C.oreSale)*C.oreSale);
if(amount<C.oreSale)return log('Для продажи нужно не менее '+C.oreSale+' ед. руды','am');
const value=amount/C.oreSale;if(!G.spend('ore',amount))return log('Не удалось списать руду','am');g.bank.dust+=value;
Snd.play(600,'sine',.16,.08,860);log('🪨 Продано '+amount+' руды: +'+U.n(value)+'✦','cy');Save.write();UI().sync()};
G.sellShard=n=>{const amount=Math.min(Math.floor(Number(n)||0),G.res('shards'));if(amount<=0)return log('Нет осколков для продажи','am');
if(!G.spend('shards',amount))return log('Не удалось списать осколки','am');const value=amount*C.shardSale;g.bank.dust+=value;
log('💎 Продано '+amount+' осколков: +'+U.n(value)+'✦','cy');Save.write();UI().sync()};
G.buy=id=>{const it=SHOP.find(s=>s.id===id);if(!it||G.res('dust')<it.c)return log(U.f(T.log.needD,{c:it.c}),'vi');G.spend('dust',it.c);const q=it.g;
if(q.ore)G.addOre(q.ore,q.q);if(q.shards)g.bank.shards+=q.shards;if(q.hp){G.caps(false);p.hp=p.maxHp}if(q.mp){G.caps(false);p.mp=p.maxMp}
if(q.anchor){g.anchors=Math.min(12,g.anchors+1);log(U.f(T.log.anchor,{n:g.anchors}),'gold')}
Snd.play(560,'sine',.16,.08,820);log(U.f(T.market.bought,{n:it.n,c:it.c}),'cy');G.syncBurn();Save.write();UI().sync()};
G.canBrew=id=>{const r=POT[id];if(!r||G.res('ore')<r.o||G.res('shards')<r.s||G.res('dust')<r.dustCost)return false;
return G.carryCheck({ore:-Math.min(p.bag.ore,r.o),shards:-Math.min(p.bag.shards,r.s),dust:-Math.min(p.bag.dust,r.dustCost)},null,{[id]:1}).ok};
G.brew=id=>{const r=POT[id];if(!r)return;if(G.res('ore')<r.o||G.res('shards')<r.s||G.res('dust')<r.dustCost)return log(T.log.noRes,'em');
const check=G.carryCheck({ore:-Math.min(p.bag.ore,r.o),shards:-Math.min(p.bag.shards,r.s),dust:-Math.min(p.bag.dust,r.dustCost)},null,{[id]:1});if(!check.ok)return log(G.inventoryMessage(check),'am');
G.spend('ore',r.o);G.spend('shards',r.s);G.spend('dust',r.dustCost);p.pot[id]++;Snd.play(700,'sine',.25,.1,1100);fx(p.x,p.y,r.c,20,150);log(U.f(T.alch.brewed,{n:r.n}),'em');Save.write();UI().sync()};
G.usePot=id=>{if(g.paused||p.pot[id]<=0)return;const r=POT[id];p.pot[id]--;if(id==='hp'){G.caps(false);p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.6)}
if(id==='mp'){G.caps(false);p.mp=p.maxMp}if(id==='stab')p.buffs.stab=60;if(id==='anti')p.buffs.anti=90;if(id==='stim')p.buffs.stim=45;
Snd.play(520,'triangle',.22,.1,880);fx(p.x,p.y,r.c,22,160);txt(p.x,p.y-30,r.i+' '+r.n,r.c);Save.write();UI().sync()};
G.canBuyLot=l=>{if(!l)return false;if(l.k!=='code')return true;const c=l.portalCode;if(!c)return false;
if(c.target==='node')return !!DG[c.idx]&&(p.level>=DG[c.idx].l||g.cleared.includes(c.idx));
if(c.target==='stellar')return !!SN[c.idx]&&g.ejected&&p.level>=SN[c.idx].l;
return c.target==='field'};
G.ensureAuc=()=>{g.auction=g.auction.filter(l=>l.k!=='dust'&&l.k!=='recipe'&&(l.k!=='code'||l.portalCode));while(g.auction.length<5)g.auction.push(G.rollLot());Save.write()};
G.rollLot=()=>{const t=U.cl(1+Math.floor(g.deepest/2),1,10),k=U.pick(['ore','shard','key']),b={id:Math.random().toString(36).slice(2,8),k,t};
if(k==='ore'){const n=U.ri(10,26),q=U.cl(t+U.ri(1,3),2,12);return{...b,n:'🪨 '+n+' руды Q'+q,d:'Высокое качество',price:Math.round(n*(9+q*4)),ore:n,q}}
if(k==='shard'){const n=U.ri(1,4);return{...b,n:'💎 '+n+' осколков',d:'Материал ковки',price:n*210,shards:n}}
if(k==='key')return{...b,n:'🗝 '+T.auc.key,d:'Пропуск в Инкубатор',price:12000+t*2500,key:1};
return{...b,n:'🗝 '+T.auc.key,d:'Пропуск в Инкубатор',price:12000+t*2500,key:1}};
G.buyLot=i=>{const l=g.auction[i];if(!l)return;if(!G.canBuyLot(l)){const c=l.portalCode,need=c&&c.target==='node'&&DG[c.idx]?DG[c.idx].l:c&&c.target==='stellar'&&SN[c.idx]?SN[c.idx].l:0;return log(need?U.f(T.term.lockLvl,{n:need}):'Этот лот недоступен','am')}
const cost=l.price;if(G.res('dust')<cost)return log(U.f(T.log.needD,{c:U.n(cost)}),'gold');
G.spend('dust',cost);if(l.ore)G.addOre(l.ore,l.q);if(l.shards)g.bank.shards+=l.shards;
if(l.key){g.incKey=true;toast(T.toast.lot,'🗝 КЛЮЧ','Путь к 21 ядру','gold')}
if(l.k==='code'&&l.portalCode)g.codes.push({...l.portalCode,id:Math.random().toString(36).slice(2,8)});
g.auction.splice(i,1);G.ensureAuc();Snd.play(760,'triangle',.28,.12,1180);Save.write();UI().sync()};
G.refAuc=()=>{if(G.res('dust')<C.aucRef)return;G.spend('dust',C.aucRef);g.auction=[];G.ensureAuc();g.aucT=C.aucT;UI().sync()};
G.gainXp=n=>{const r=G.req(),was=p.xp<r.xp;p.xp+=n;p.idle=0;if(was&&p.xp>=r.xp)log(G.res('dust')>=r.dust?T.log.xpR:U.f(T.log.xpN,{d:U.n(r.dust-G.res('dust'))}),'am');Save.write()};
G.checkEject=()=>{if(g.ejected||p.level<C.planetCap)return false;g.ejected=true;G.feat('eject');UI().open('eject');Save.write();return true};
G.ascend=()=>{if(G.checkEject())return;const r=G.req();if(p.level>=C.lvlCap)return;if(!G.canAsc())return log(U.f(T.log.ascN,{n:p.level+1,x:r.xp,d:U.n(r.dust)}),'am');
G.spend('dust',r.dust);p.xp-=r.xp;p.level++;p.points+=C.pts;G.caps(false);p.mp=p.maxMp;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.35));
Snd.play(440,'triangle',.35,.14,880);fx(p.x,p.y,'#fbbf24',34,200);txt(p.x,p.y-36,T.lvl+' '+p.level,'#fbbf24');log(U.f(T.log.asc,{n:p.level,d:U.n(r.dust)}),'am');
G.checkEject();Save.write();UI().sync()};
G.alloc=k=>{if(p.points<=0||!CM.STATS.includes(k))return;const cost=G.statCost(k);if(G.res('dust')<cost)return log(U.f(T.log.needD,{c:U.n(cost)}),'vi');G.spend('dust',cost);p.points--;p[k]++;G.caps(false);if(k==='vit')p.hp=Math.min(p.maxHp,p.hp+10*G.coreMult());if(k==='spi')p.mp=Math.min(p.maxMp,p.mp+9*G.coreMult());Snd.play(520,'sine',.12,.08,680);Save.write();UI().sync()};
G.feat=id=>{if(p.feats.includes(id))return;const f=FEATS.find(x=>x.id===id);if(!f)return;p.feats.push(id);p.sp+=f.s;Snd.play(587,'triangle',.4,.14,1046);fx(p.x,p.y,'#a855f7',32,190);log(U.f(T.log.feat,{t:f.t}),'vi');toast(T.toast.feat,f.t,'+'+f.s+' очк.','vi');Save.write();UI().sync()};
G.skill=id=>{const d=SKILLS.find(s=>s.id===id);if(!d||p.sp<=0||p.skills[id]>=d.max)return;p.sp--;p.skills[id]++;Snd.play(620,'sine',.18,.1,820);log(U.f(T.log.skill,{n:d.n,r:p.skills[id]}),'cy');Save.write();UI().sync()};
G.cands=()=>{g.cands=[G.roll(),G.roll(),G.roll()];return g.cands};
G.roll=()=>{const el=U.pick(Object.keys(EL));return{role:U.pick(Object.keys(ROLES)),el,br:U.pick(Object.keys(EL[el].b)),cores:U.ri(1,3),talent:U.ri(15,95)}};
G.apply=i=>{const c=g.cands[i];if(!c)return;Object.assign(p,Save.run(),{role:c.role,el:c.el,br:c.br,cores:c.cores,stable:1,talent:c.talent,trn:0,heat:0,shield:0,shieldT:0,over:0,dash:0,dashCd:0,fireCd:0,inv:0,prac:null,pracP:0,idle:0,buffs:{stab:0,anti:0,stim:0},tun:{a:null,b:null},bag:{dust:0,shards:0,ore:0,oreQ:1,metals:CM.zeroMetals()},hitBy:'Разлом'});
g.floor=1;g.pity=0;g.layer='planet';g.dg=-1;g.node=-1;g.drawer=null;G.caps(true);G.syncBurn();Save.write();UI().close(true);g.screen='title';
log(U.f(T.log.born,{n:g.bank.vessels,r:ROLES[c.role].n,e:EL[c.el].n,b:EL[c.el].b[c.br].n,c:c.cores,a:C.attempts-g.attempts+1}),'gold');
toast(T.toast.born,ROLES[c.role].i+' '+ROLES[c.role].n,EL[c.el].i+' '+EL[c.el].b[c.br].n+' · '+c.cores+'◆','gold');
if(g.first){g.first=false;UI().open('help')}UI().sync()};
G.coreOpen=()=>{if(g.paused)return;if(p.cores>=G.coreCap())return log(p.cores>=C.coreCap?T.core.incNeed:U.f(T.core.cap,{n:G.coreCap()}),'gold');
const cost=G.coreCost();if(G.res('dust')<cost)return log(U.f(T.core.need,{n:U.n(cost-G.res('dust'))}),'vi');
const ch=G.coreCh();G.spend('dust',cost);p.meds++;fx(p.x,p.y,'#a855f7',22,170);Snd.play(260,'sine',.3,.1,540);
if(Math.random()<ch){p.cores++;p.pityC=0;G.caps(false);p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.3));p.mp=p.maxMp;
Snd.play(330,'triangle',.6,.17,1400);fx(p.x,p.y,'#fde047',54,260);g.cam.shake=7;txt(p.x,p.y-42,'◆ ×'+p.cores,'#fde047');
log(U.f(T.core.gain,{c:p.cores,m:G.coreMult().toFixed(2)}),'gold');toast(T.toast.core,p.cores+' ◆','×'+G.coreMult().toFixed(2),'gold');G.feat('core');
if(p.cores>=C.coreMax){G.feat('max');g.records.wins++;Save.write();UI().open('win')}}
else{p.pityC=Math.min(C.pityCap,p.pityC+C.pity);Snd.play(150,'sawtooth',.35,.1,60);txt(p.x,p.y-34,'СРЫВ','#f43f5e');log(T.core.fail,'ro');
if(p.cores>p.stable&&Math.random()<G.risk()){p.cores--;G.caps(false);log(U.f(T.core.lost,{n:p.cores}),'ro');toast(T.toast.warn,'−1 ◆','Незакреплённое ядро','ro');g.cam.shake=10}
else{const dl=Math.round(cost*.08),xl=Math.round(G.req().xp*.12);g.bank.dust=Math.max(0,g.bank.dust-dl);p.xp=Math.max(0,p.xp-xl);log(U.f(T.core.soft,{d:U.n(dl),x:xl}),'am')}}
G.syncBurn();Save.write();UI().sync()};
G.stab=()=>{if(g.screen!=='hub')return log(T.surgeon.only,'psy');if(p.stable>=p.cores)return;const c=G.stabCost();
if(G.res('dust')<c)return log(U.f(T.log.needD,{c:U.n(c)}),'vi');G.spend('dust',c);p.stable++;G.caps(false);
Snd.play(640,'sine',.35,.13,1000);fx(p.x,p.y,'#f472b6',30,180);toast(T.toast.stab,p.stable+'/'+p.cores,'Ядро в контуре','psy');Save.write();UI().sync()};
G.tune=(k,v)=>{const o=G.used()-p.tune[k];p.tune[k]=U.cl(Math.round(v),0,G.budget()-o);G.caps(false);Save.write();UI().sync()};
G.resetTune=()=>{p.tune={stab:1,flow:1,res:1,load:1};G.caps(false);Save.write();UI().sync()};
G.incStart=()=>{const st=g.incStage;if(st>=3)return;const need=st===0?C.coreCap:C.incCaps[st-1];
if(p.cores<need)return log(U.f(T.inc.needC,{n:need}),'psy');const cost=Math.round(C.incB*Math.pow(3,st));
if(G.res('dust')<cost)return log(U.f(T.core.need,{n:U.n(cost-G.res('dust'))}),'vi');G.spend('dust',cost);UI().close(true);g.drawer=null;
g.trial={st,t:C.incTrial[st],need:C.incTrial[st],wave:0,spawn:0};log(U.f(T.inc.begun,{n:st+1,t:C.incTrial[st]}),'psy');toast(T.toast.inc,'ЭТАП '+(st+1),'Выдержите нагрузку','psy');Snd.play(120,'sawtooth',.8,.14,300);UI().sync()};
G.bossBlueprint=m=>{if(!m.boss)return null;const tier=g.screen==='stellar'?CM.DG.length+g.node+1:Math.max(1,g.floor),metal=CM.METALS[Math.min(CM.METALS.length-1,tier)];
if(!metal)return null;const pool=CM.START_RECIPES.filter(id=>!G.hasBlueprint(id,metal.id));return pool.length?CM.blueprintKey(U.pick(pool),metal.id):null};
const recDrop=m=>G.bossBlueprint(m);
G.stop=()=>{p.prac=null;p.pracP=0;p.pracT=0;p.pracCost=0;p.pracCh=0;UI().sync()};
const begin=(m,c,t,ch)=>{p.prac=m;p.pracCost=c;p.pracP=0;p.pracT=t;p.pracCh=ch||0;Snd.play(300,'sine',.2,.06,400);UI().sync()};
G.med=()=>{if(g.paused||g.screen==='title')return;if(p.prac==='heal'||p.prac==='chan')return G.stop();if(!G.safe())return log(T.log.nearE,'ro');
if(G.full())return G.ritual();if(G.res('dust')<1)return log(U.f(T.log.needD,{c:1}),'vi');begin('heal',1,1.8)};
G.ritual=()=>{if(g.paused||p.prac||g.screen==='title')return;if(!G.safe())return log(T.log.nearE,'ro');
if(G.freeChannel())return begin('chan',0,3.2,1);G.syncBurn();if(G.res('dust')<C.burnMin)return log(T.prac.poor,'vi');begin('chan',p.burn,3.2,G.ritCh())};
G.train=()=>{if(g.paused||g.screen==='title')return;if(p.prac==='trn')return G.stop();if(!G.safe())return log(T.log.nearE,'ro');
const free=G.freeCap('vit')>p.vit;if(!free&&p.trn>=G.trnCap())return log(T.log.trnCap,'ro');const c=free?0:G.trnCost();if(G.res('dust')<c)return log(U.f(T.log.needD,{c}),'em');begin('trn',c,2.8)};
const practice=dt=>{if(!p.prac)return;if(!G.safe()){G.stop();return log(T.log.break,'ro')}p.pracP+=dt/p.pracT;if(p.pracP<1)return;
if(p.prac==='heal'){if(!G.spend('dust',1))return G.stop();const h=G.healPer();p.hp=Math.min(p.maxHp,p.hp+h);txt(p.x,p.y-24,'+'+h+' HP','#c084fc');Snd.play(480,'sine',.15,.07,720);p.meds++;p.idle=0;if(p.hp<p.maxHp-.5&&G.res('dust')>=1)p.pracP=0;else G.stop()}
else if(p.prac==='chan'){const b=p.pracCost,ch=p.pracCh;if(!G.spend('dust',b))return G.stop();fx(p.x,p.y,'#a855f7',24,170);
if(Math.random()<ch){p.chan++;p.chanDone++;p.spi++;p.reson=0;G.caps(false);p.mp=p.maxMp;fx(p.x,p.y,'#22d3ee',30,190);txt(p.x,p.y-30,'+16 MP','#22d3ee');Snd.play(520,'triangle',.3,.12,980);log(U.f(T.log.ritOk,{r:p.chan}),'cy');toast(T.toast.rit,'РАСШ. +'+p.chan,'+16 MP','vi');if(p.chanDone>=3)G.feat('chan');p.burn=G.chanCost()}
else{p.reson=Math.min(C.resCap,p.reson+C.resGain);Snd.play(160,'sawtooth',.3,.09,70);txt(p.x,p.y-30,'СРЫВ','#f43f5e');log(U.f(T.log.ritNo,{r:Math.round(C.resGain*100)}),'ro')}
p.meds++;G.syncBurn();G.stop()}
else{if(!G.spend('dust',p.pracCost))return G.stop();if(p.pracCost>0)p.trn++;p.vit++;G.caps(false);p.hp=Math.min(p.maxHp,p.hp+12*G.coreMult());fx(p.x,p.y,'#34d399',24,150);txt(p.x,p.y-28,'+1 ТЕЛО','#34d399');log(U.f(T.log.trn,{n:G.trnCap()-p.trn,m:G.trnCap()}),'em');Snd.play(280,'triangle',.25,.09,500);G.stop()}
Save.write();UI().sync()};
const procs=(m,dm)=>{const md=G.mods();if(md.slow>0){m.slowT=1.4;m.slowA=Math.min(.6,md.slow)}if(md.burn>0){m.burnT=3;m.burnD=Math.max(1,dm*md.burn)}
if(md.stun>0&&Math.random()<md.stun){m.stunT=.8;txt(m.x,m.y-m.r-26,'СТАН','#fde047')}
if(md.fear>0&&Math.random()<md.fear){m.fearT=1.6;txt(m.x,m.y-m.r-26,'СТРАХ','#f472b6')}
if(md.charm>0&&Math.random()<md.charm){m.charmT=4;m.aggro=true;txt(m.x,m.y-m.r-26,'ПОДЧИНЁН','#f472b6')}
if(md.knock>0){const a=Math.atan2(m.y-p.y,m.x-p.x),nx=m.x+Math.cos(a)*md.knock*.12,ny=m.y+Math.sin(a)*md.knock*.12;if(W.walk(nx,ny,m.r)){m.x=nx;m.y=ny}}
if(md.splash>0){for(const o of e.mobs.slice())if(o!==m&&U.d(o,m)<md.splash)hitMob(o,dm*.45,0,{noProc:1});fx(m.x,m.y,'#fb923c',8,120)}
if(md.chain>0){let b=null,bd=160;for(const o of e.mobs)if(o!==m&&o.charmT<=0){const d=U.d(o,m);if(d<bd){bd=d;b=o}}if(b){hitMob(b,dm*.5,0,{noProc:1});e.beams.push({x1:m.x,y1:m.y,x2:b.x,y2:b.y,col:'#fde047',life:.16})}}};
const hitMob=(m,raw,pi,o={})=>{const md=G.mods();let dm=raw;if(m.hp/m.maxHp<.4)dm*=1+md.exec;const pc=Math.min(.9,(pi||0)+md.pierce);
let f=Math.max(1,Math.round(dm-m.def*(1-pc)*.65));if(m.shield>0){const ab=Math.min(m.shield,f);m.shield-=ab;f-=ab;txt(m.x,m.y-m.r-26,'🛡'+ab,'#38bdf8');if(m.shield<=0)m.shCd=6}
m.hp-=f;m.flash=.1;if(f>0){txt(m.x,m.y-m.r-14,o.crit?'💥'+f:'-'+f,o.crit?'#fde047':o.col||G.elCol());if(!o.noProc)procs(m,f)}
if(m.hp<=0){const i=e.mobs.indexOf(m);if(i>=0)kill(m,i)}return f};
G.fire=()=>{if(g.paused||!G.combat()||p.prac||p.fireCd>0)return;const s=G.stats(),md=G.mods(),cost=p.over>0?C.fireMpO:C.fireMp;if(p.mp<cost)return;
p.mp-=cost;p.fireCd=s.rate;p.heat=Math.min(100,p.heat+(p.over>0?C.heatOver:C.heatShot)*(1+p.tune.load*.04));if(p.heat>=100)G.overload();
const crit=Math.random()*100<s.crit;let dm=s.atk*(p.over>0?C.overDmg:1);if(crit)dm*=s.critX;dm=Math.round(dm);
if(p.role==='melee'){p.slash=.18;p.sa=p.a;Snd.play(crit?760:300,'square',.09,.07,crit?1100:180);fx(p.x+Math.cos(p.a)*40,p.y+Math.sin(p.a)*40,G.elCol(),10,150);
for(const cr of e.cry.slice()){if(!G.crystalInSweep(cr,p.a,C.cleaveR,C.cleaveArc))continue;G.mineCrystal(cr,dm)}
for(const m of e.mobs.slice()){if(U.d(m,p)>C.cleaveR+m.r||Math.abs(U.ang(Math.atan2(m.y-p.y,m.x-p.x)-p.a))>C.cleaveArc)continue;aggro(m);
let raw=dm,bl=false;if(m.type==='guardian'&&m.rec<=0)bl=Math.abs(U.ang(Math.atan2(p.y-m.y,p.x-m.x)-m.face))<m.cfg.arc;
if(m.type==='guardian'&&!bl)m.bypass=true;if(bl)raw*=.45;hitMob(m,raw,p.over>0?C.overPierce:0,{crit,col:bl?'#94a3b8':null})}return}
const sp=C.shotSpd*md.shotM+(p.over>0?80:0);e.shots.push({x:p.x+Math.cos(p.a)*18,y:p.y+Math.sin(p.a)*18,vx:Math.cos(p.a)*sp,vy:Math.sin(p.a)*sp,dm,crit,over:p.over>0,life:C.shotLife,col:G.elCol()});
Snd.play(crit?880:420,'square',.06,.05,crit?1200:280)};
G.overload=()=>{p.heat=60;const dl=Math.round(G.res('dust')*.05);g.bank.dust=Math.max(0,g.bank.dust-dl);p.xp=Math.max(0,p.xp-G.req().xp*.08);g.cam.shake=9;log(T.log.overload,'ro');txt(p.x,p.y-40,'ПЕРЕГРУЗКА','#f43f5e');if(p.cores>p.stable&&Math.random()<G.risk()){p.cores--;G.caps(false);log(U.f(T.core.lost,{n:p.cores}),'ro')}Save.write()};
G.dash=()=>{if(g.paused||g.screen==='title'||p.prac||p.dashCd>0||p.mp<C.dashMp)return;p.mp-=C.dashMp;p.dash=C.dashT;p.dashCd=C.dashCd;p.inv=C.dashInv+G.mods().dashInv;
if(p.skills.ward>0){p.shield=Math.max(p.shield,14+p.skills.ward*11);p.shieldT=2.5}Snd.play(300,'sine',.12,.07,600);fx(p.x,p.y,'#22d3ee',12,140)};
G.over=()=>{if(g.paused||!G.combat()||p.prac)return;const md=G.mods(),cost=Math.round(22*md.overM);
if(p.over>0||p.heat>=C.overGate)return log(T.log.overNo,'am');if(p.mp<cost)return;p.mp-=cost;p.over=C.overT*md.overTM;p.heat=Math.min(100,p.heat+C.overHeat);
Snd.play(180,'sawtooth',.3,.1,90);fx(p.x,p.y,'#f59e0b',20,160);log(T.log.over,'am')};
G.abilitySpatial=()=>{
const cost=Math.round(C.tunCost*G.mods().tunM);
if(!p.tun.a){
if(G.res('dust')<cost)return log(U.f(T.log.needD,{c:cost}),'vi');
G.spend('dust',cost);p.tun.a={x:p.x,y:p.y};fx(p.x,p.y,'#a855f7',20,150);Snd.play(420,'sine',.2,.09,700);log(T.log.tunA,'vi');return}
if(!p.tun.b){
if(G.res('dust')<cost)return log(U.f(T.log.needD,{c:cost}),'vi');
G.spend('dust',cost);p.tun.b={x:p.x,y:p.y};fx(p.x,p.y,'#a855f7',24,170);Snd.play(520,'triangle',.3,.11,900);toast(T.toast.tun,'A ⇄ B','Готов','vi');G.feat('tun');return}
const da=U.d(p,p.tun.a),db=U.d(p,p.tun.b);
if(da<C.tunR||db<C.tunR){
const to=da<db?p.tun.b:p.tun.a;
fx(p.x,p.y,'#a855f7',22,180);p.x=to.x;p.y=to.y;W.fixW(p);W.fixC(p);fx(p.x,p.y,'#22d3ee',22,180);p.inv=Math.max(p.inv,.3);
Snd.play(700,'sine',.22,.1,300);log(T.log.tunJ,'vi');return}
p.tun.a={x:p.x,y:p.y};p.tun.b=null;fx(p.x,p.y,'#a855f7',16,140);log(T.log.tunR,'vi')};
G.ability=()=>{
if(g.paused||g.screen==='title'||p.prac)return;
const ab=CM.ROLE_ABILITIES[p.role];
if(!ab)return;
if(p.role==='melee'){p.shieldHold=true}else if(p.mp<ab.cost)return log(U.f(T.log.needD,{c:ab.cost+' MP'}),'vi');
switch(p.role){
case'melee':
p.shieldHold=true;p.shieldMax=Math.round(p.maxHp*.18+p.vit*5);p.shield=Math.max(p.shield,p.shieldMax);
Snd.play(220,'sine',.12,.08,480);fx(p.x,p.y,'#38bdf8',10,100);
break;
case'ranged':
p.mp-=ab.cost;const s=G.stats(),sp=C.shotSpd*1.8;
e.shots.push({x:p.x+Math.cos(p.a)*20,y:p.y+Math.sin(p.a)*20,vx:Math.cos(p.a)*sp,vy:Math.sin(p.a)*sp,dm:Math.round(s.atk*3.8),crit:true,over:true,pierce:1,life:1.25,col:'#fde047',heavy:true});
Snd.play(880,'sawtooth',.25,.12,1320);fx(p.x+Math.cos(p.a)*40,p.y+Math.sin(p.a)*40,'#fde047',18,220);txt(p.x,p.y-36,'СИЛЬНЫЙ ВЫСТРЕЛ','#fde047');log('Сильный выстрел выпущен','gold');
break;
case'artisan':
p.mp-=ab.cost;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.35));p.buffs.stim=Math.max(p.buffs.stim,45);
Snd.play(520,'triangle',.35,.12,980);fx(p.x,p.y,'#fb923c',28,190);txt(p.x,p.y-36,'МАСТЕРСТВО','#fb923c');log('Искра мастерства: HP восстановлен, атака усилена','or');
break;
case'surgeon':
p.mp-=ab.cost;p.buffs.stab=Math.max(p.buffs.stab,60);p.shield=Math.max(p.shield,Math.round(p.maxHp*.4));p.shieldT=12;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.15));
Snd.play(640,'sine',.35,.12,1080);fx(p.x,p.y,'#f472b6',30,190);txt(p.x,p.y-36,'СТАБИЛИЗАЦИЯ','#f472b6');log('Поле стабилизации активировано','psy');
break;
case'spatial':
p.mp-=ab.cost;G.abilitySpatial();
break}
Save.write();UI().sync()};
const fall=a=>{a.alive=false;a.hp=0;a.ready=false;g.allyBags.push({id:a.id,x:a.x,y:a.y,name:a.name,loot:{dust:0,ore:U.ri(3,10),shards:U.ri(0,2)}});fx(a.x,a.y,'#f43f5e',30,200);log(U.f(T.party.fallen,{n:a.name}),'ro');toast(T.toast.warn,a.name,'Сумка на месте','ro')};
const spatialRescue=()=>{const a=g.party.find(v=>v.alive&&v.role==='spatial'&&v.helpCd<=0);if(!a)return;const s=W.spot(a.x,a.y-46,p.r);fx(p.x,p.y,'#a855f7',18,160);p.x=s.x;p.y=s.y;p.inv=Math.max(p.inv,.4);a.helpCd=14;fx(p.x,p.y,'#22d3ee',18,160);log(U.f(T.party.rescuedYou,{n:a.name}),'vi')};
G.hurt=(raw,own,src)=>{if(p.inv>0)return;const md=G.mods();if(Math.random()*100<md.dodge){txt(p.x,p.y-26,'УКЛОН','#a5f3fc');return}
const tank=g.party.find(a=>a.alive&&a.role==='melee'&&Math.hypot(a.x-p.x,a.y-p.y)<130);
if(tank&&raw>0){const cut=Math.round(raw*.35);tank.hp-=Math.max(1,Math.round(cut*.5));txt(tank.x,tank.y-26,'ПЕРЕХВАТ','#a3e635');fx(tank.x,tank.y,'#a3e635',8,110);if(tank.hp<=0)fall(tank);raw=Math.max(1,raw-cut)}
let dm=Math.max(1,Math.round(raw-G.stats().def*.7));if((src==='Аномалия'||src==='Разлом')&&p.buffs.anti>0)dm=Math.round(dm*.3);
if(p.role==='melee'&&p.shieldHold&&p.shieldMax>0){
const mpCost=Math.ceil(raw/5),absorbedMp=Math.min(p.mp,mpCost),absorbedDamage=Math.round(absorbedMp*5);
p.mp=Math.max(0,p.mp-absorbedMp);dm=Math.max(0,dm-absorbedDamage);
if(absorbedMp>0){txt(p.x,p.y-20,'🛡−'+absorbedMp+' MP','#38bdf8')}
if(p.mp<=0&&dm>0){p.heat=Math.min(100,p.heat+Math.max(8,Math.round(dm*.45)));if(p.heat>=100)G.overload()}
}
if(p.shield>0){const ab=Math.min(p.shield,dm);p.shield-=ab;dm-=ab;if(p.shield<=0)p.shieldT=0;txt(p.x,p.y-20,'🛡'+ab,'#38bdf8')}
if(dm<=0)return;p.hitBy=src||(own&&own.name)||'Разлом';if(own)own.hitP=true;p.hp-=dm;p.inv=C.invT;p.idle=0;g.cam.shake=8;
Snd.play(120,'sawtooth',.15,.09,60);txt(p.x,p.y-28,'-'+dm,'#f43f5e');fx(p.x,p.y,'#f43f5e',10,100);
if(src==='Аномалия'||src==='Разлом')spatialRescue();
if(own&&md.thorns>0&&own.hp>0)hitMob(own,dm*md.thorns,0,{noProc:1,col:'#a3e635'});
if(own&&own.art==='vampire'&&own.hp>0)own.hp=Math.min(own.maxHp,own.hp+Math.max(1,Math.round(dm*.35)));
if(p.prac)G.stop();if(p.hp<=0){p.hp=0;G.die()}};
const aggro=m=>{if(!m.aggro){m.aggro=true;Snd.play(90,'square',.1,.04)}};
const move=(m,a,sp,dt)=>{const nx=m.x+Math.cos(a)*sp*dt,ny=m.y+Math.sin(a)*sp*dt;if(W.walk(nx,m.y,m.r))m.x=nx;if(W.walk(m.x,ny,m.r))m.y=ny;W.fixW(m);W.fixC(m)};
G.drop=(x,y,d,s,o,rec,q,metalId,metalN)=>{const p2=W.spot(x,y,8),add=(k,ex)=>e.loot.push({x:p2.x+U.ri(-8,8),y:p2.y+U.ri(-8,8),kind:k,bob:Math.random()*6,...ex});
if(d>0)add('dust',{n:d,ttl:C.dustTtl});if(s>0)add('shard',{n:s});if(o>0)add('ore',{n:o,q:q||1});if(metalId&&metalN>0)add('metal',{metal:metalId,n:metalN});if(rec){add('recipe',{id:rec});log(T.log.scroll,'or')}};
G.dropGear=(x,y,item)=>{const pos=W.spot(x,y,10);e.loot.push({x:pos.x,y:pos.y,kind:'gear',item:{...item},bob:Math.random()*6})};
G.mineCrystal=(cr,dm)=>{if(!cr||cr.hp<=0)return false;cr.hp-=dm;fx(cr.x,cr.y,'#94a3b8',6,80);
if(cr.hp>0){txt(cr.x,cr.y-24,'−'+dm,'#cbd5e1');return false}
const activeFloor=g.screen==='dungeon'||g.screen==='stellar'?g.floor:1,artisan=p.role==='artisan'||g.party.some(a=>a.alive&&a.role==='artisan'),metal=CM.rollMetalDrop(cr.metalTable,artisan?25:0);
const oreCount=Math.round((1+Math.floor((cr.lvl-1)/2))*G.mods().oreM*(artisan?1.3:1));
G.drop(cr.x,cr.y,0,Math.random()<.22?1:0,oreCount,null,U.cl(cr.lvl+U.ri(0,2),1,13),metal,1+Math.floor((activeFloor-1)/4));
const i=e.cry.indexOf(cr);if(i>=0)e.cry.splice(i,1);txt(cr.x,cr.y-24,'ЖИЛА РАЗРУШЕНА','#cbd5e1');return true};
G.crystalInSweep=(cr,angle,radius,arc)=>{if(!cr)return false;
const dx=cr.x-p.x,dy=cr.y-p.y,dist=Math.hypot(dx,dy),crystalRadius=C.cryR+4;
if(dist>radius+crystalRadius||dist<.001)return false;
const angleToCrystal=Math.atan2(dy,dx),allowed=arc+Math.asin(Math.min(1,crystalRadius/dist));
return Math.abs(U.ang(angleToCrystal-angle))<=allowed};
const kill=(m,i)=>{const at=e.mobs.filter(x=>x.att&&x.charmT<=0).length;e.mobs.splice(i,1);
Snd.play(m.boss?140:220,'triangle',m.boss?.5:.25,m.boss?.16:.1,m.boss?50:90);fx(m.x,m.y,m.boss?'#f43f5e':'#a855f7',m.boss?54:26,m.boss?240:160);
if(m.boss){g.cam.shake=10;G.feat('boss');log(U.f(T.log.boss,{n:m.name}),'ro');toast(T.toast.boss,m.name,'Узел почти зачищен','ro')}
if(m.lvl>p.level)G.feat('giant');if(m.type==='guardian'&&m.bypass)G.feat('shield');if(!m.hitP)G.feat('duel');if(at>=2)G.feat('pack');
const md=G.mods();if(md.leech>0){p.hp=Math.min(p.maxHp,p.hp+md.leech);txt(p.x,p.y-20,'+'+md.leech,'#38bdf8')}
if(g.theme===CM.TH.abyss||g.theme===CM.TH.incub)for(const o of e.mobs)if(U.d(o,m)<C.evoR){o.evo++;o.atk=Math.round(o.atk*1.09);o.maxHp=Math.round(o.maxHp*1.1);o.hp=Math.min(o.maxHp,o.hp+o.maxHp*.18);o.def+=2;o.flash=.25;txt(o.x,o.y-o.r-30,'ЭВОЛЮЦИЯ','#f43f5e')}
const s=G.stats(),lk=DIFF[g.diff].l,bm=m.boss?1.5:1,zone=g.screen==='stellar'?1.2:g.screen==='incub'?1.15:1,team=1+G.partyCount()*C.partyKill;
const[lo,hi]=CM.dustRange(m.lvl),d=g.screen==='field'?1:Math.round(U.ri(lo,hi)*zone*team*(1+p.skills.hunter*.25)*(1+s.dust/100)*lk*bm),xpZone=g.screen==='field'?.2:g.screen==='stellar'?.35:g.screen==='incub'?.35:.35,xp=Math.round(m.cfg.xp*Math.sqrt(m.lvl)*bm*xpZone);
const sh=(m.boss?3:0)+(m.art&&Math.random()<.5?1:0),ore=m.armor!=null||m.boss?Math.round((U.ri(2,4)+m.lvl+(m.boss?6:0))*md.oreM):0;
G.drop(m.x,m.y,d,sh,ore,recDrop(m),U.cl(m.lvl+1+(m.boss?3:0),1,13));G.gainXp(xp);log(U.f(T.log.kill,{l:m.lvl,n:m.name,x:xp}),'muted');
const relicPool=CM.RELIC_ITEMS.filter(id=>!g.gear.stash.some(item=>item.id===id)),relicChance=m.boss?(g.screen==='stellar'?.06:.025):(g.screen==='stellar'?.001:g.screen==='field'||g.screen==='dungeon'?.0003:0);
if(relicPool.length&&Math.random()<relicChance){const id=U.pick(relicPool);G.dropGear(m.x,m.y,{id,g:U.cl(4+Math.floor(m.lvl/3),4,GRADES.length-1),metal:'bronze'});log('✦ Редкий артефакт обнаружен!','psy')}
if(g.screen==='dungeon'&&g.dg>=0&&!e.mobs.some(x=>x.boss)&&!g.floorCleared)G.clearDG();
if(g.screen==='stellar'&&g.node>=0&&!e.mobs.some(x=>x.boss)&&!g.starDone.includes(g.node))G.clearStar()};
G.mkCode=(target,idx,st)=>{const dr=st==='fresh'?U.rf(0,.2):st==='drift'?U.rf(.3,.55):U.rf(.65,.9);
const nm=target==='stellar'?T.dg.sname[U.cl(idx,0,2)]:target==='node'?T.dg.name[U.cl(idx,0,7)]:'Поверхность';
return{id:Math.random().toString(36).slice(2,8),n:nm,target,idx:U.cl(idx,0,target==='stellar'?2:7),drift:dr,acc:U.rf(.78,.97),uses:0}};
G.clearDG=()=>{const d=DG[g.dg];if(!d||g.floorCleared)return;const first=!g.cleared.includes(g.dg);g.floorCleared=true;
if(first)g.cleared.push(g.dg);const dust=Math.round(d.d*(first?1:.2)*(1+G.partyCount()*C.partyClear)),xp=Math.round(d.x*(first?1:.1));g.bank.dust+=dust;G.gainXp(xp);g.rep+=first?3:1;
if(first&&g.cleared.filter(x=>typeof x==='number').length>=3)G.feat('clear');
if(g.share){const o=U.ri(4,10)+d.t,s=U.ri(1,3);g.treas.ore+=o;g.treas.shards+=s;log(U.f(T.log.treas,{o,s}),'gold')}
if(first&&Math.random()<.5){const c=G.mkCode('node',U.cl(g.dg+1,0,7),Math.random()<.6?'fresh':'drift');g.codes.push(c)}
Snd.play(660,'triangle',.6,.16,1320);fx(p.x,p.y,'#fde047',60,260);g.cam.shake=8;log(U.f(T.log.clear,{d:U.n(dust),x:U.n(xp)}),'gold');
toast(T.toast.clear,T.dg.name[g.dg],'+'+U.n(dust)+'✦','gold');g.last={dust,shards:0,ore:0};Save.write();UI().sync()};
G.clearStar=()=>{const d=SN[g.node],dust=Math.round(d.d*(1+G.partyCount()*C.partyClear));g.starDone.push(g.node);g.bank.dust+=dust;G.gainXp(d.x);g.rep+=8;G.feat('star');
const o=U.ri(12,26),s=U.ri(3,7);g.treas.ore+=o;g.treas.shards+=s;g.codes.push(G.mkCode('stellar',U.cl(g.node+1,0,2),'fresh'));
Snd.play(660,'triangle',.6,.16,1320);fx(p.x,p.y,'#38bdf8',60,260);toast(T.toast.clear,T.dg.sname[g.node],'+'+U.n(dust)+'✦','cy');
g.last={dust,shards:0,ore:0};Save.write();UI().open('extract')};
G.bagHere=()=>{if(!G.combat())return null;const a=g.graves.find(v=>v.floor===g.floor&&v.layer===g.layer&&Math.hypot(v.x-p.x,v.y-p.y)<=C.graveR);
if(a)return{a,ally:false};const b=g.allyBags.find(v=>Math.hypot(v.x-p.x,v.y-p.y)<=C.graveR);return b?{a:b,ally:true}:null};
G.takeBag=()=>{const h=G.bagHere();if(!h||g.paused)return;
if(h.ally){const b=h.a;g.treas.dust+=Math.min(10,b.loot.dust||0);g.treas.ore+=b.loot.ore;g.treas.shards+=b.loot.shards;g.allyBags.splice(g.allyBags.indexOf(b),1);g.rep+=3;log(U.f(T.party.rescued,{n:b.name}),'em');toast(T.toast.bag,b.name,'В казну отряда','em')}
else{const v=h.a,nextBag={...p.bag,metals:{...(p.bag.metals||{})}};
nextBag.dust+=v.bag.dust;nextBag.shards+=v.bag.shards;nextBag.ore+=v.bag.ore;
for(const m of CM.METALS)nextBag.metals[m.id]=(nextBag.metals[m.id]||0)+(v.bag.metals&&v.bag.metals[m.id]||0);
const nextPot={...p.pot};Object.entries(v.potions||{}).forEach(([id,n])=>nextPot[id]=(nextPot[id]||0)+Number(n||0));
const nextStash=[...g.gear.stash,...v.stash.filter(it=>!g.gear.stash.some(s=>s.uid===it.uid))],check=G.inventoryCheck(nextBag,nextStash,nextPot);
if(!check.ok)return log(G.inventoryMessage(check),'am');
const pv=p.bag.ore;p.bag.dust=nextBag.dust;p.bag.shards=nextBag.shards;p.bag.ore=nextBag.ore;
p.bag.oreQ=p.bag.ore?(pv*p.bag.oreQ+v.bag.ore*(v.bag.oreQ||1))/p.bag.ore:1;p.bag.metals=nextBag.metals;Object.assign(p.pot,nextPot);let n=0;
for(const it of v.stash){if(!g.gear.stash.some(s=>s.uid===it.uid)){g.gear.stash.push(it);n++}g.gear.uid=Math.max(g.gear.uid,it.uid+1)}
g.graves=g.graves.filter(grave=>grave!==v);toast(T.toast.bag,'Сосуд #'+v.vessel,n+' предметов','em');G.feat('bag')}
Snd.play(520,'triangle',.35,.13,880);fx(p.x,p.y,'#34d399',30,180);Save.write();UI().sync()};
G.descend=()=>{if(g.paused||g.screen!=='dungeon')return;if(!G.atDesc())return log(T.log.needP,'am');if(!g.floorCleared)return log(T.log.needBoss,'am');G.stop();g.floor++;g.floorCleared=false;p.trn=0;W.genDG(g.dg,false);
if(g.floor>g.anchors){g.anchors=Math.min(12,g.floor);log(U.f(T.log.anchor,{n:g.anchors}),'gold')}Save.write();log(U.f(T.log.desc,{n:g.floor}),'am');UI().sync()};
G.extract=()=>{if(g.paused||!G.atGate())return;G.stop();g.last={dust:p.bag.dust,shards:p.bag.shards,ore:p.bag.ore,metals:{...p.bag.metals}};
const pv=g.bank.ore;g.bank.ore+=p.bag.ore;g.bank.oreQ=g.bank.ore?(pv*g.bank.oreQ+p.bag.ore*p.bag.oreQ)/g.bank.ore:1;
g.bank.dust+=p.bag.dust;g.bank.shards+=p.bag.shards;for(const m of CM.METALS)g.bank.metals[m.id]=(g.bank.metals[m.id]||0)+(p.bag.metals[m.id]||0);p.bag={dust:0,shards:0,ore:0,oreQ:1,metals:CM.zeroMetals()};p.trn=0;p.heat=0;G.syncBurn();Save.write();UI().open('extract')};
G.afterExtract=m=>{if(m==='deep'&&g.screen==='dungeon')return log(T.log.needBoss,'am');UI().close(true);g.drawer=null;if(m==='hub'){G.go('hub');return}
if(m==='deep'){g.floor++;W.genDG(Math.max(0,g.dg),g.screen==='stellar')}else if(g.screen==='field')W.genField();else if(g.screen==='incub')W.genInc();else{g.floorCleared=false;W.genDG(Math.max(0,g.dg),g.screen==='stellar')}
p.trn=0;G.placeParty();Save.write();UI().sync()};
G.die=()=>{const stash=g.gear.stash.slice(),cause=p.hitBy||'Разлом';
g.graves.push({floor:g.floor,layer:g.layer,x:p.x,y:p.y,vessel:g.bank.vessels,bag:{...p.bag,metals:{...p.bag.metals}},potions:{...p.pot},stash});if(g.graves.length>C.graveMax)g.graves.shift();
g.memory.push({v:g.bank.vessels,f:g.floor,l:p.level,c:p.cores,cause,role:p.role,el:p.el,cycle:g.cycle});if(g.memory.length>C.memMax)g.memory.shift();
g.records.best=Math.max(g.records.best,g.floor);g.records.cores=Math.max(g.records.cores,p.cores);
g.lastDeath={floor:g.floor,dust:p.bag.dust,shards:p.bag.shards,ore:p.bag.ore,metals:CM.METALS.reduce((n,m)=>n+(p.bag.metals[m.id]||0),0),items:stash.length,cause};
g.gear.stash=[];for(const s of CM.EQUIP_SLOTS)g.gear[s.key]=null;g.attempts--;g.trial=null;g.drawer=null;
Object.assign(p,Save.run(),{trn:0,heat:0,shield:0,shieldT:0,over:0,dash:0,dashCd:0,fireCd:0,inv:0,prac:null,pracP:0,idle:0,buffs:{stab:0,anti:0,stim:0},tun:{a:null,b:null},bag:{dust:0,shards:0,ore:0,oreQ:1,metals:CM.zeroMetals()}});
g.bank.vessels++;g.floor=1;g.mouse.down=false;g.pity=0;g.screen='title';g.layer='planet';g.dg=-1;g.node=-1;G.caps(true);
Snd.play(90,'sawtooth',.7,.14,40);log(U.f(T.log.dead,{c:cause}),'ro');
if(g.attempts<=0){log(T.log.cycleEnd,'ro');Save.write();UI().open('cycle')}else{Save.write();UI().open('death')}};
G.rebirth=()=>{const attempts=g.attempts,vessels=g.bank.vessels,mem=g.memory.slice(),rec={...g.records},cy=g.cycle,df=g.diff,fresh=Save.cyc();
fresh.attempts=attempts;fresh.bank.vessels=vessels;
Object.assign(g,fresh,{memory:mem,records:rec,cycle:cy,diff:df,screen:'title',layer:'planet',dg:-1,node:-1,trial:null,drawer:null,last:null,lastDeath:null});
Object.assign(p,Save.run(),{bag:{dust:0,shards:0,ore:0,oreQ:1,metals:CM.zeroMetals()}});
G.caps(true);G.syncBurn();G.ensureOrders();G.ensureAuc();G.seed();Save.write();G.cands();UI().force('create')};
G.newCycle=()=>{const mem=g.memory.slice(),rec={...g.records},cy=g.cycle+1,df=g.diff;
Object.assign(g,Save.cyc(),{memory:mem,records:rec,cycle:cy,diff:df,screen:'title',layer:'planet',dg:-1,node:-1,trial:null,drawer:null});
Object.assign(p,Save.run(),{bag:{dust:0,shards:0,ore:0,oreQ:1,metals:CM.zeroMetals()}});G.caps(true);G.syncBurn();G.ensureOrders();G.ensureAuc();G.seed();Save.write();UI().close(true);G.cands();UI().force('create');toast(T.toast.born,'ЦИКЛ '+cy,'Три новые попытки','cy');UI().sync()};
G.pause=()=>{if(g.screen==='title'||g.modal==='death'||g.modal==='cycle'||g.modal==='win'||g.modal==='extract')return;UI().open('pause')};
G.resume=()=>{UI().close(true);g.mouse.down=false};
G.newGame=()=>{const df=g.diff,fresh=Save.cyc();
Object.assign(g,fresh,{memory:[],records:{best:0,cores:1,wins:0},cycle:1,diff:df,screen:'title',layer:'planet',dg:-1,node:-1,trial:null,drawer:null,modal:null,last:null,lastDeath:null,paused:true,mouse:{...g.mouse,down:false}});
Object.assign(p,Save.run(),{bag:{dust:0,shards:0,ore:0,oreQ:1,metals:CM.zeroMetals()},x:0,y:0,vx:0,vy:0,hp:1,maxHp:1,mp:1,maxMp:1,shield:0,heat:0,over:0,inv:0,dash:0,dashCd:0,fireCd:0,prac:null});
g.mouse.down=false;G.caps(true);G.syncBurn();G.ensureOrders();G.ensureAuc();G.seed();Save.write();UI().close(true);G.cands();UI().force('create');toast(T.toast.born,'НОВАЯ ИГРА','Прогресс полностью сброшен','cy');UI().sync()};
G.setDiff=d=>{if(!DIFF[d])return;g.diff=d;Save.write();log(U.f(T.log.diff,{n:DIFF[d].n}),'cy');UI().sync()};
G.mkAlly=()=>{const role=U.pick(Object.keys(ROLES)),el=U.pick(Object.keys(EL)),br=U.pick(Object.keys(EL[el].b)),cores=U.ri(1,3),level=U.cl(p.level+U.ri(-1,1),1,13);
const mh=role==='melee'?500+cores*100:Math.round((75+5*cores*10)*(role==='ranged'?.9:1));
return Member.create({kind:'bot',name:U.pick(['Кайра','Вектор','Ольха','Ртуть','Тесла','Пепел','Норд','Сигма','Ирис','Гранит'])+'-'+U.ri(10,99),role,el,br,level,cores,hp:mh,maxHp:mh,x:p.x+U.ri(-70,70),y:p.y+U.ri(-70,70),r:13,a:0,off:{x:U.ri(-80,80),y:U.ri(-80,80)},fireCd:0,helpCd:0,alive:true,ready:false,need:U.ri(0,1)?U.ri(150,600):0,contrib:0,talent:U.ri(20,90)})};
G.seed=()=>{if(!g.codes.length)g.codes=[G.mkCode('node',0,'fresh'),G.mkCode('node',1,'drift'),G.mkCode('node',2,'broken')];Save.write()};
G.recruit=()=>{if(g.party.length>=4)return log(T.party.full,'am');if(G.res('dust')<400)return log(U.f(T.log.needD,{c:400}),'vi');
G.spend('dust',400);const a=G.mkAlly();g.party.push(a);Snd.play(560,'triangle',.3,.11,880);log(U.f(T.party.joined,{n:a.name}),'em');Save.write();UI().sync()};
G.dismiss=id=>{const i=g.party.findIndex(a=>a.id===id);if(i<0)return;log(U.f(T.party.left,{n:g.party[i].name}),'muted');g.party.splice(i,1);Save.write();UI().sync()};
G.ready=id=>{const a=g.party.find(x=>x.id===id);if(a){a.ready=!a.ready;Save.write();UI().sync()}};
G.give=(id,k)=>{const a=g.party.find(x=>x.id===id);if(!a||!a.alive)return;let v=0;
if(k==='dust'){v=Math.min(250,G.res('dust'));if(v<=0)return;G.spend('dust',v);a.need=Math.max(0,a.need-v);a.contrib+=v}
if(k==='ore'){v=Math.min(5,G.res('ore'));if(v<=0)return;G.spend('ore',v);a.contrib+=v*8}
if(k==='pot'){if(p.pot.stab<=0)return;p.pot.stab--;v=1;a.hp=Math.min(a.maxHp,a.hp+Math.round(a.maxHp*.5))}
if(a.need<=0)a.ready=true;g.rep++;Snd.play(620,'sine',.16,.08,900);fx(a.x,a.y,'#34d399',14,120);log(U.f(T.party.gave,{n:a.name,v}),'em');Save.write();UI().sync()};
G.help=id=>{const a=g.party.find(x=>x.id===id);if(!a||!a.alive||a.helpCd>0)return;
if(a.role==='surgeon'){if(p.stable>=p.cores)return;if(G.res('dust')<600)return log(U.f(T.log.needD,{c:600}),'vi');G.spend('dust',600);p.stable++;log(U.f(T.party.helped.surgeon,{n:a.name}),'psy')}
else if(a.role==='artisan'){const kn=CM.START_RECIPES.filter(k=>G.bestMetal(k));if(!kn.length||G.res('ore')<10)return;const id2=U.pick(kn),metal=G.bestMetal(id2),oreCost=10,metalCost=ITEMS[id2].metalCost||0,gi=U.cl(Math.floor((G.oreQ()*2.5+a.talent*.2+22)/7)+2,ITEMS[id2].t*2,GRADES.length-1),item={uid:g.gear.uid,id:id2,g:gi,metal:metal.id},check=G.carryCheck({ore:-Math.min(p.bag.ore,oreCost),metals:{[metal.id]:-Math.min(p.bag.metals[metal.id]||0,metalCost)}},item);
if(!check.ok)return log(G.inventoryMessage(check),'am');if(!G.spendMetal(metal.id,ITEMS[id2].metalCost||0))return;G.spend('ore',10);g.gear.stash.push(item);g.gear.uid++;log(U.f(T.party.helped.artisan,{n:a.name,i:metal.n+' · '+ITEMS[id2].n,g:GRADES[gi]}),'or')}
else if(a.role==='spatial'){const c=G.mkCode('node',U.cl(g.deepest-1,0,7),'fresh');g.codes.push(c);log(U.f(T.party.helped.spatial,{n:a.name,c:c.n}),'vi')}
else{p.buffs.stim=Math.max(p.buffs.stim,60);log(U.f(T.party.helped.dps,{n:a.name}),'am')}
a.helpCd=45;a.contrib+=40;g.rep+=2;Snd.play(700,'triangle',.3,.12,1100);fx(p.x,p.y,'#f472b6',22,170);Save.write();UI().sync()};
G.revive=id=>{const a=g.party.find(x=>x.id===id);if(!a||a.alive)return;if(g.screen!=='hub')return log(T.surgeon.only,'em');
if(G.res('dust')<500)return log(U.f(T.log.needD,{c:500}),'vi');G.spend('dust',500);a.alive=true;a.hp=a.maxHp;a.x=p.x+U.ri(-60,60);a.y=p.y+U.ri(-60,60);
Snd.play(520,'triangle',.4,.13,900);fx(a.x,a.y,'#34d399',26,180);log(U.f(T.party.revived,{n:a.name}),'em');Save.write();UI().sync()};
G.dep=k=>{const n=k==='dust'?Math.min(500,G.res('dust')):k==='ore'?Math.min(10,G.res('ore')):Math.min(2,G.res('shards'));if(n<=0)return;G.spend(k,n);g.treas[k]+=n;Save.write();UI().sync()};
G.wd=k=>{const n=Math.min(g.treas[k],k==='dust'?500:k==='ore'?10:2);if(n<=0)return;g.treas[k]-=n;
if(k==='dust')g.bank.dust+=n;else if(k==='ore')G.addOre(n,Math.max(2,G.oreQ()));else g.bank.shards+=n;Save.write();UI().sync()};
G.split=()=>{const al=g.party.filter(a=>a.alive),n=al.length+1;if(n<2)return;
const d=Math.floor(g.treas.dust/n),o=Math.floor(g.treas.ore/n),s=Math.floor(g.treas.shards/n);
g.bank.dust+=d;if(o)G.addOre(o,Math.max(2,G.oreQ()));g.bank.shards+=s;g.treas.dust-=d*n;g.treas.ore-=o*n;g.treas.shards-=s*n;
al.forEach(a=>{a.need=Math.max(0,a.need-d);a.contrib+=d+o*8;if(a.need<=0)a.ready=true});g.rep+=2;
Snd.play(660,'triangle',.35,.12,980);fx(p.x,p.y,'#fde047',26,180);log(U.f(T.log.split,{d,o,s}),'gold');Save.write();UI().sync()};
G.measure=id=>{const c=g.codes.find(x=>x.id===id);if(!c)return;const cost=Math.round(200*(1+c.drift*2));
if(G.res('dust')<cost)return log(U.f(T.log.needD,{c:cost}),'vi');G.spend('dust',cost);c.drift=Math.max(0,c.drift*.25);c.acc=Math.min(.98,c.acc+.05);
Snd.play(640,'sine',.25,.1,980);log(U.f(T.codes.measured,{n:Math.round(c.drift*100)}),'cy');Save.write();UI().sync()};
G.shareCode=(id,al)=>{const c=g.codes.find(x=>x.id===id),a=g.party.find(x=>x.id===al);if(!c||!a)return;a.ready=true;a.need=Math.max(0,a.need-150);a.contrib+=60;g.rep+=2;Snd.play(600,'triangle',.22,.1,900);log(U.f(T.codes.shared,{n:a.name}),'gold');Save.write();UI().sync()};
G.sellCode=id=>{const i=g.codes.findIndex(x=>x.id===id);if(i<0)return;const c=g.codes[i];
const price=Math.round((c.target==='stellar'?4200:900)*(1+c.idx*.4)*(1-c.drift*.6));
g.auction.unshift({id:c.id,k:'code',n:'📡 '+c.n,d:'Портальный код · точность '+Math.round(c.acc*100)+'%',price,portalCode:{...c}});g.codes.splice(i,1);
Snd.play(700,'triangle',.25,.11,1050);log(T.codes.sold,'gold');Save.write();UI().sync()};
G.survey=()=>{if(G.res('dust')<350)return log(U.f(T.log.needD,{c:350}),'vi');G.spend('dust',350);
const bo=g.party.some(a=>a.alive&&a.role==='spatial')?.25:0;
const c=G.mkCode(g.ejected&&Math.random()<.4?'stellar':'node',U.cl(g.deepest-1+U.ri(0,1),0,7),Math.random()<.6+bo?'fresh':'drift');
g.codes.push(c);Snd.play(660,'sine',.3,.11,1000);fx(p.x,p.y,'#22d3ee',22,170);log(U.f(T.codes.got,{n:c.n}),'cy');Save.write();UI().sync()};
G.canOpenCode=c=>{if(!c)return false;if(c.target==='node')return !!DG[c.idx]&&(p.level>=DG[c.idx].l||g.cleared.includes(c.idx));
if(c.target==='stellar')return !!SN[c.idx]&&g.ejected&&p.level>=SN[c.idx].l;return c.target==='field'};
G.openCode=id=>{const c=g.codes.find(x=>x.id===id);if(!c)return;if(!g.ejected&&p.level>=C.planetCap){G.checkEject();return}if(g.screen==='dungeon'||g.screen==='stellar')return log(T.codes.inCombat,'am');
if(!G.canOpenCode(c)){const need=c.target==='node'&&DG[c.idx]?DG[c.idx].l:c.target==='stellar'&&SN[c.idx]?SN[c.idx].l:0;return log(need?U.f(T.term.lockLvl,{n:need}):T.term.lockEj,'am')}
const acc=U.cl(c.acc*(1-c.drift),.05,.98);c.uses++;c.drift=Math.min(1,c.drift+.08);UI().close(true);g.drawer=null;
if(Math.random()<acc){if(c.target==='stellar'&&g.ejected){g.screen='stellar';g.layer='stellar';g.node=c.idx;g.dg=-1;g.floor=SN[c.idx].t;W.genDG(c.idx,true)}
else if(c.target==='node'){g.screen='dungeon';g.layer='planet';g.dg=c.idx;g.node=-1;g.floor=DG[c.idx].t;g.floorCleared=false;W.genDG(c.idx,false)}
else{W.genField();g.screen='field'}
p.trn=0;G.caps(false);G.placeParty();Snd.play(180,'sawtooth',.5,.13,460);fx(p.x,p.y,'#a855f7',40,240);g.cam.shake=6;log(U.f(T.codes.ok,{n:c.n}),'vi')}
else{const dm=Math.round(p.maxHp*.28);p.hp=Math.max(1,p.hp-dm);p.heat=Math.min(100,p.heat+35);p.xp=Math.max(0,p.xp-G.req().xp*.15);g.cam.shake=13;
g.party.forEach(a=>{if(a.alive){a.hp=Math.max(1,a.hp-Math.round(a.maxHp*.25));if(a.hp<=1)fall(a)}});
fx(p.x,p.y,'#f43f5e',48,260);Snd.play(90,'sawtooth',.7,.15,40);log(U.f(T.codes.void,{n:c.n}),'ro');toast(T.toast.void,c.n,'Расплата всего отряда','ro')}
Save.write();UI().sync()};
G.update=dt=>{if(g.paused||g.screen==='title'){g.time+=dt*.35;return}
if(g.screen!=='title'){g.aucT=(g.aucT||C.aucT)-dt;if(g.aucT<=0){g.auction=[];G.ensureAuc();g.aucT=C.aucT;if(g.drawer==='auction')UI().sync()}}
for(const c of g.codes)c.drift=Math.min(1,c.drift+dt*.0022);
const dil=g.screen==='incub'?C.incDil:1;dt*=dil;g.time+=dt;const s=G.stats(),md=G.mods(),cb=G.combat();
p.shieldHold=p.role==='melee'&&g.keys.KeyQ&&cb?p.shieldHold:false;
if(p.role==='melee'&&p.shieldHold&&cb){
const drain=Math.max(18,28-p.chan*1.2);
if(p.mp>0){p.mp=Math.max(0,p.mp-drain*dt);const max=p.shieldMax||Math.round(p.maxHp*.18+p.vit*5);p.shieldMax=max;p.shield=Math.min(max,p.shield+drain*.35*dt)}
else{p.shield=Math.max(0,p.shield-dt*12);p.heat=Math.min(100,p.heat+34*dt);if(p.heat>=100){G.overload();p.shieldHold=false;p.shield=0}}
}else if(p.role==='melee'&&!p.shieldHold){p.shield=0;p.shieldMax=0}
if(!(p.role==='melee'&&p.shieldHold))p.mp=Math.min(p.maxMp,p.mp+s.regen*dt);
if(!cb)p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.04*dt);
for(const k in p.buffs)if(p.buffs[k]>0)p.buffs[k]=Math.max(0,p.buffs[k]-dt);
if(p.shieldT>0&&(p.shieldT-=dt)<=0)p.shield=0;if(p.over>0)p.over-=dt;else p.heat=Math.max(0,p.heat-C.heatCool*dt);
if(p.slash>0)p.slash-=dt;p.dashCd=Math.max(0,p.dashCd-dt);p.fireCd=Math.max(0,p.fireCd-dt);p.inv=Math.max(0,p.inv-dt);
if(g.mouse.down&&cb)G.fire();
if(cb){p.idle+=dt;const poor=G.res('dust')<5;p.ero=p.idle>C.eroIdle||poor?(C.eroBase+p.level*C.eroLvl)*(poor?2:1):0;
if(p.ero>0){p.xp-=p.ero*dt;if(p.xp<0){if(p.level>1){const o=p.level;p.level--;p.xp=G.req().xp*.8;G.caps(false);log(U.f(T.ero.back,{n:o,m:p.level}),'ro');toast(T.toast.warn,'ОТКАТ',o+' → '+p.level,'ro')}else p.xp=0}}}else{p.idle=0;p.ero=0}
if(g.trial){g.trial.t-=dt;g.trial.spawn-=dt;
if(g.trial.spawn<=0){g.trial.spawn=6;g.trial.wave++;for(let i=0;i<2+g.trial.wave;i++){const a=Math.random()*6.283,sp=W.spot(p.x+Math.cos(a)*320,p.y+Math.sin(a)*320,22);e.mobs.push(W.mob('ancient',sp.x,sp.y,12+g.trial.st*2,g.trial.wave%3===0))}Snd.play(110,'sawtooth',.4,.1,220)}
if(g.trial.t<=0){const st=g.trial.st;g.incStage++;g.trial=null;G.feat('inc');Snd.play(700,'triangle',.8,.18,1600);fx(p.x,p.y,'#f472b6',70,300);g.cam.shake=12;log(U.f(T.inc.done,{n:st+1,c:G.coreCap()}),'psy');toast(T.toast.inc,'ЭТАП '+(st+1),'Потолок '+G.coreCap()+' ◆','gold');Save.write();UI().open('incub')}}
let mx=g.move.x,my=g.move.y;if(g.keys.KeyW||g.keys.ArrowUp)my-=1;if(g.keys.KeyS||g.keys.ArrowDown)my+=1;
if(g.keys.KeyA||g.keys.ArrowLeft)mx-=1;if(g.keys.KeyD||g.keys.ArrowRight)mx+=1;
const len=Math.hypot(mx,my);if(len>.08){if(p.prac)G.stop();mx/=Math.max(1,len);my/=Math.max(1,len)}else mx=my=0;
let sp=s.spd*(p.over>0?C.overSpd:1)*(cb?1:1.1);if(p.dash>0){p.dash-=dt;sp*=C.dashX;if(!mx&&!my){mx=Math.cos(p.a);my=Math.sin(p.a)}}
p.vx=mx*sp;p.vy=my*sp;if(W.walk(p.x+p.vx*dt,p.y,p.r))p.x+=p.vx*dt;if(W.walk(p.x,p.y+p.vy*dt,p.r))p.y+=p.vy*dt;
W.fixW(p);W.fixC(p);practice(dt);g.mouse.wx=g.mouse.x+g.cam.x;g.mouse.wy=g.mouse.y+g.cam.y;
if(g.touch&&cb){let b=null,bd=560;for(const m of e.mobs){if(m.charmT>0)continue;const d=U.d(m,p);if(d<bd&&W.los(p.x,p.y,m.x,m.y)){bd=d;b=m}}
if(b)p.a=Math.atan2(b.y-p.y,b.x-p.x);else if(mx||my)p.a=Math.atan2(my,mx)}else if(g.touch){if(mx||my)p.a=Math.atan2(my,mx)}else p.a=Math.atan2(g.mouse.wy-p.y,g.mouse.wx-p.x);
g.cam.x+=(p.x-g.w/2-g.cam.x)*8*dt;g.cam.y+=(p.y-g.h/2-g.cam.y)*8*dt;g.cam.shake=Math.max(0,g.cam.shake-30*dt);
for(const q of e.motes){q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=dt;if(q.y<0){q.y=g.rows*C.tile;q.x=Math.random()*g.cols*C.tile}}
for(let i=e.parts.length-1;i>=0;i--){const q=e.parts[i];q.x+=q.vx*dt;q.y+=q.vy*dt;if((q.life-=dt)<=0)e.parts.splice(i,1)}
for(let i=e.texts.length-1;i>=0;i--){const q=e.texts[i];q.y-=34*dt;if((q.life-=dt)<=0)e.texts.splice(i,1)}
for(let i=e.beams.length-1;i>=0;i--)if((e.beams[i].life-=dt)<=0)e.beams.splice(i,1);
for(const a of g.party){if(a.kind==='remote')continue;a.helpCd=Math.max(0,a.helpCd-dt);if(!a.alive)continue;if(!cb)a.hp=Math.min(a.maxHp,a.hp+a.maxHp*.05*dt);
const tx=p.x+a.off.x,ty=p.y+a.off.y,d=Math.hypot(tx-a.x,ty-a.y);
if(d>28){const an=Math.atan2(ty-a.y,tx-a.x),v=(a.role==='melee'?168:142)*dt,nx=a.x+Math.cos(an)*v,ny=a.y+Math.sin(an)*v;if(W.walk(nx,a.y,a.r))a.x=nx;if(W.walk(a.x,ny,a.r))a.y=ny;W.fixW(a)}
a.fireCd=Math.max(0,a.fireCd-dt);if(!cb)continue;
let best=null,bd=470;for(const m of e.mobs){if(m.charmT>0)continue;const dd=Math.hypot(m.x-a.x,m.y-a.y);if(dd<bd&&W.los(a.x,a.y,m.x,m.y)){bd=dd;best=m}}
if(best){a.a=Math.atan2(best.y-a.y,best.x-a.x);if(a.fireCd<=0){a.fireCd=a.role==='ranged'?.55:a.role==='melee'?.7:.95;
const dm=Math.round((10+a.level*4+a.cores*6)*(a.role==='ranged'?1.3:a.role==='melee'?1.1:.85)),ml=a.role==='melee'&&bd<120;
e.shots.push({x:a.x+Math.cos(a.a)*15,y:a.y+Math.sin(a.a)*15,vx:Math.cos(a.a)*(ml?620:480),vy:Math.sin(a.a)*(ml?620:480),dm,crit:Math.random()<.12,over:false,life:ml?.24:.8,col:EL[a.el].c,ally:1})}}
for(const m of e.mobs){if(m.charmT>0)continue;if(Math.hypot(m.x-a.x,m.y-a.y)<m.r+a.r+6&&m.cd<=.3){m.cd=.95;const dm=Math.max(1,Math.round(m.atk*.5-a.level*2));a.hp-=dm;txt(a.x,a.y-a.r-12,'-'+dm,'#fda4af');if(a.hp<=0){fall(a);break}}}}
if(g.screen==='hub'||g.screen==='term')return;
for(const a of e.anoms){a.t+=dt;a.ph+=dt;if(U.d(a,p)<a.r){if(a.type==='heat')p.heat=Math.min(100,p.heat+C.anomHeat*dt);else if(a.t>=C.anomPulse){a.t=0;G.hurt(C.anomDmg+g.floor*3,null,'Аномалия');fx(a.x,a.y,'#a855f7',16,160)}}if(a.type==='rift'&&a.t>=C.anomPulse)a.t=0}
for(let i=e.shots.length-1;i>=0;i--){const b=e.shots[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
if(!W.walk(b.x,b.y,3)||b.life<=0){fx(b.x,b.y,b.col,4,60);e.shots.splice(i,1);continue}
let hit=false;for(let c=e.cry.length-1;c>=0;c--){const cr=e.cry[c];if(Math.hypot(b.x-cr.x,b.y-cr.y)<17){G.mineCrystal(cr,b.dm);hit=true;break}}
if(hit&&!b.pierce){e.shots.splice(i,1);continue}
for(let j=e.mobs.length-1;j>=0;j--){const m=e.mobs[j];if(m.charmT>0||Math.hypot(b.x-m.x,b.y-m.y)>=m.r+5)continue;aggro(m);
let bl=false;if(m.type==='guardian'&&m.rec<=0)bl=Math.abs(U.ang(Math.atan2(b.y-m.y,b.x-m.x)-m.face))<m.cfg.arc;
if(m.type==='guardian'&&!bl)m.bypass=true;const pc=Math.min(.85,p.skills.pierce*.18+(b.over?C.overPierce:0));
let raw=b.dm;if(m.lvl>p.level&&p.skills.hunter)raw*=1+p.skills.hunter*.09;if(bl){raw*=Math.max(.25,.4+pc*.45);Snd.play(190,'square',.07,.05,110)}
hitMob(m,raw,pc,{crit:b.crit,col:bl?'#94a3b8':b.col});fx(b.x,b.y,b.col,6,90);e.shots.splice(i,1);break}}
for(let i=e.pools.length-1;i>=0;i--){const z=e.pools[i];z.life-=dt;z.tick-=dt;if(U.d(z,p)<z.r+p.r&&z.tick<=0){z.tick=.55;G.hurt(z.dmg,z.owner,'Разлом')}if(z.life<=0)e.pools.splice(i,1)}
for(let i=e.eshots.length-1;i>=0;i--){const b=e.eshots[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
const pool=()=>{if(b.pool)e.pools.push({x:b.x,y:b.y,r:34,dmg:Math.round(b.dm*.45),life:3.2,tick:.3,owner:b.owner})};
if(!W.walk(b.x,b.y,4)||b.life<=0){pool();e.eshots.splice(i,1);continue}
if(e.cry.some(c=>Math.hypot(b.x-c.x,b.y-c.y)<16)){fx(b.x,b.y,'#94a3b8',4,60);e.eshots.splice(i,1);continue}
if(Math.hypot(b.x-p.x,b.y-p.y)<p.r+5){G.hurt(b.dm,b.owner,b.owner&&b.owner.name);pool();e.eshots.splice(i,1)}}
for(let i=e.mobs.length-1;i>=0;i--){const m=e.mobs[i];if(m.burnT>0){m.burnT-=dt;m.hp-=m.burnD*dt;if(m.hp<=0){kill(m,i);continue}}
m.slowT=Math.max(0,m.slowT-dt);m.stunT=Math.max(0,m.stunT-dt);m.fearT=Math.max(0,m.fearT-dt);m.charmT=Math.max(0,m.charmT-dt)}
const pack=e.mobs.filter(m=>m.aggro&&m.charmT<=0).length>=2;
for(let i=0;i<e.mobs.length;i++){const m=e.mobs[i],k=m.cfg;W.fixW(m);W.fixC(m);m.flash=Math.max(0,m.flash-dt);m.cd=Math.max(0,m.cd-dt);m.rec=Math.max(0,m.rec-dt);
m.rage=m.aggro&&pack&&m.charmT<=0;if(m.art==='regen')m.hp=Math.min(m.maxHp,m.hp+m.maxHp*.02*dt);
if(m.art==='shield'&&m.shield<=0&&(m.shCd-=dt)<=0){m.shield=m.shMax;fx(m.x,m.y,'#38bdf8',10,90)}
if(m.stunT>0)continue;const dist=U.d(m,p);
if(m.charmT>0){let t2=null,bd=1e9;for(const o of e.mobs)if(o!==m&&o.charmT<=0){const d=U.d(o,m);if(d<bd){bd=d;t2=o}}
if(t2){const a=Math.atan2(t2.y-m.y,t2.x-m.x);m.face=a;move(m,a,m.spd*1.1,dt);if(bd<m.r+t2.r+6&&m.cd<=0){m.cd=.8;hitMob(t2,m.atk*.8,0,{noProc:1,col:'#f472b6'})}}continue}
if(!m.aggro&&dist<C.aggro&&W.los(m.x,m.y,p.x,p.y))aggro(m);if(!m.aggro)continue;
const a=Math.atan2(p.y-m.y,p.x-m.x);if(m.fearT>0){m.face=a+Math.PI;move(m,a+Math.PI,m.spd*1.2,dt);continue}
const fury=m.art==='rage'&&m.hp<m.maxHp*.5,sl=m.slowT>0?1-m.slowA:1,sm=(m.rage?1.18:1)*(fury?1.15:1)*sl,am=(fury?1.12:1)*(1+m.evo*.04);
if(k.ai==='melee'){m.face=a;if(m.tel>0){if((m.tel-=dt)<=0){m.lu=k.lu;m.luh=false}}
else if(m.lu>0){m.lu-=dt;move(m,m.lua,m.spd*k.lux*sm,dt);if(!m.luh&&U.d(m,p)<m.r+p.r+6){m.luh=true;G.hurt(Math.round(m.atk*k.lud*am),m,m.name)}
if(m.lu<=0&&m.combo===1){m.combo=2;m.tel=k.combo;m.lua=Math.atan2(p.y+p.vy*.2-m.y,p.x+p.vx*.2-m.x)}}
else{move(m,a+Math.sin(g.time*2.4+i)*.45,m.spd*sm,dt);if(dist<k.rng&&m.cd<=0){m.combo=1;m.tel=k.tel;m.lua=a;m.cd=k.cd;m.att=true}}}
else if(k.ai==='kite'){m.face=a;if(dist>k.far)move(m,a,m.spd*sm,dt);else if(dist<k.near)move(m,a+Math.PI,m.spd*.85*sl,dt);
if(dist<k.rng&&m.cd<=0){m.cd=k.cd;m.att=true;const lead=dist/k.ps,pa=Math.atan2(p.y+p.vy*lead*.75-m.y,p.x+p.vx*lead*.75-m.x);
k.sp.forEach((s2,j)=>e.eshots.push({x:m.x+Math.cos(pa)*16,y:m.y+Math.sin(pa)*16,vx:Math.cos(pa+s2)*k.ps,vy:Math.sin(pa+s2)*k.ps,dm:Math.round(m.atk*am),pool:k.pool&&j===0,owner:m,life:k.life}))}}
else if(k.ai==='shield'){if(m.rec<=0){const df=U.ang(a-m.face);m.face+=Math.sign(df)*Math.min(Math.abs(df),k.turn*dt);move(m,m.face,m.spd*sm,dt);
if(dist<k.rng&&m.cd<=0){m.tel=k.tel;m.lua=m.face;m.cd=k.cd;m.att=true}}
if(m.tel>0&&(m.tel-=dt)<=0){move(m,m.lua,m.spd*k.lux,k.lut);m.rec=k.rec2;if(U.d(m,p)<m.r+p.r+26)G.hurt(Math.round(m.atk*k.slam*am),m,m.name)}}
else{m.face=a;move(m,a,m.spd*sm,dt);if(dist<k.rng&&m.cd<=0){m.cd=k.cd;m.att=true;k.sp.forEach(o=>e.eshots.push({x:m.x,y:m.y,vx:Math.cos(a+o)*k.ps,vy:Math.sin(a+o)*k.ps,dm:Math.round(m.atk*k.dm*am),owner:m,life:k.life}))}}
const playerGap=m.r+p.r+8;
if(dist<playerGap){const nx=p.x-m.x,ny=p.y-m.y,d=Math.hypot(nx,ny)||1,angle=d>1?Math.atan2(ny,nx):m.x+g.time*.01,tx=m.x-Math.cos(angle)*(playerGap-dist),ty=m.y-Math.sin(angle)*(playerGap-dist);
let placed=false;if(d>1&&W.walk(tx,ty,m.r)){m.x=tx;m.y=ty;placed=true}
if(!placed){for(let k=0;k<16&&!placed;k++){const a=k*6.283/16,r=playerGap+8;const px=m.x+Math.cos(a)*r,py=m.y+Math.sin(a)*r;if(W.walk(px,py,m.r)){m.x=px;m.y=py;placed=true}}}
if(!placed){for(let k=0;k<16&&!placed;k++){const a=k*6.283/16,r=playerGap+18;const px=p.x+Math.cos(a)*r,py=p.y+Math.sin(a)*r;if(W.walk(px,py,m.r)){m.x=px;m.y=py;placed=true}}}}
for(let j=i+1;j<e.mobs.length;j++){const o=e.mobs[j],dx=o.x-m.x,dy=o.y-m.y,d=Math.hypot(dx,dy)||1,min=m.r+o.r+3;if(d<min){const angle=Math.atan2(dy,dx),push=(min-d)*.5,nx=m.x-Math.cos(angle)*push,ny=m.y-Math.sin(angle)*push,nxo=o.x+Math.cos(angle)*push,nyo=o.y+Math.sin(angle)*push;if(W.walk(nx,ny,m.r)){m.x=nx;m.y=ny}if(W.walk(nxo,nyo,o.r)){o.x=nxo;o.y=nyo}}}
if(dist<m.r+p.r+4&&m.cd<=.35){m.cd=.95;m.att=true;G.hurt(Math.round(m.atk*am),m,m.name)}}
const mag=C.magnet*md.magM;
for(let i=e.loot.length-1;i>=0;i--){const it=e.loot[i];it.bob+=dt*4;
if(it.ttl!==undefined&&(it.ttl-=dt)<=0){fx(it.x,it.y,'#a855f7',7,50);txt(it.x,it.y-12,'РАССЕЯЛАСЬ','#94a3b8');e.loot.splice(i,1);continue}
const d=U.d(it,p);if(d<mag&&W.los(it.x,it.y,p.x,p.y)){const a=Math.atan2(p.y-it.y,p.x-it.x);it.x+=Math.cos(a)*C.magSpd*dt;it.y+=Math.sin(a)*C.magSpd*dt}
if(d>=p.r+10)continue;
const check=it.kind==='dust'?G.carryCheck({dust:it.n}):it.kind==='shard'?G.carryCheck({shards:it.n}):it.kind==='ore'?G.carryCheck({ore:it.n}):it.kind==='metal'?G.carryCheck({metals:{[it.metal]:it.n}}):it.kind==='gear'?G.carryCheck({}, {...it.item,uid:g.gear.uid}):null;
if(check&&!check.ok){it.ttl=undefined;if(!it.warned){log(G.inventoryMessage(check),'am');it.warned=true}continue}
it.warned=false;
if(it.kind==='dust'){p.bag.dust+=it.n;p.idle=0;Snd.play(660,'sine',.07,.04,880);txt(p.x,p.y-18,'+'+U.n(it.n)+'✦','#c084fc')}
else if(it.kind==='shard'){p.bag.shards+=it.n;Snd.play(760,'sine',.09,.05,1020);txt(p.x,p.y-26,'+'+it.n+'💎','#fbbf24')}
else if(it.kind==='ore'){const pv=p.bag.ore;p.bag.ore+=it.n;p.bag.oreQ=p.bag.ore?(pv*p.bag.oreQ+it.n*it.q)/p.bag.ore:it.q;txt(p.x,p.y-18,'+'+it.n+'🪨Q'+it.q,'#cbd5e1')}
else if(it.kind==='metal'){p.bag.metals=p.bag.metals||CM.zeroMetals();p.bag.metals[it.metal]=(p.bag.metals[it.metal]||0)+it.n;const metal=CM.METALS.find(m=>m.id===it.metal),color=CM.GCOL[Math.max(0,CM.METALS.indexOf(metal))%CM.GCOL.length];txt(p.x,p.y-18,'+'+it.n+' '+(metal?metal.n:'металл'),color)}
else if(it.kind==='gear'){const item={...it.item,uid:g.gear.uid++};g.gear.stash.push(item);log('✦ Получен артефакт: '+ITEMS[item.id].n,'psy');toast(T.toast.artifact,ITEMS[item.id].n,ITEMS[item.id].d,'psy')}
else if(it.kind==='recipe'){G.learn(it.id)}
else G.learn(it.id);e.loot.splice(i,1)}}})();
