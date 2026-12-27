(()=>{const{U,S,C,MOBS,STATIONS,DG,SN}=CM,T=C.tile,g=S.g,e=S.e;
const tile=(c,r)=>(r<0||r>=g.rows||c<0||c>=g.cols)?1:g.map[r][c];
const open=(c,r)=>{const t=tile(c,r);return t===0||t===2||t===5||t===6};
const walk=(x,y,d)=>{for(let i=0;i<12;i++){const a=i*.5236;if(!open(Math.floor((x+Math.cos(a)*d)/T),Math.floor((y+Math.sin(a)*d)/T)))return false}return true};
const clear=(x,y,d)=>{if(!walk(x,y,d))return false;for(let i=0;i<8;i++){const a=i*.7854;if(!open(Math.floor((x+Math.cos(a)*(d+4))/T),Math.floor((y+Math.sin(a)*(d+4))/T)))return false}return true};
const spot=(x,y,d,gm=0,dm=0)=>{const c0=U.cl(Math.floor(x/T),2,g.cols-3),r0=U.cl(Math.floor(y/T),2,g.rows-3);for(let k=0;k<=16;k++)for(let dy=-k;dy<=k;dy++)for(let dx=-k;dx<=k;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==k)continue;const c=c0+dx,r=r0+dy;if(c<2||c>=g.cols-2||r<2||r>=g.rows-2||!open(c,r))continue;const wx=c*T+T/2,wy=r*T+T/2;if(gm&&Math.hypot(wx-g.portal.x,wy-g.portal.y)<gm)continue;if(dm&&Math.hypot(wx-g.desc.x,wy-g.desc.y)<dm)continue;if(clear(wx,wy,d))return{x:wx,y:wy}}return{x,y}};
const los=(x1,y1,x2,y2)=>{const n=Math.max(2,Math.ceil(Math.hypot(x2-x1,y2-y1)/16));for(let i=1;i<n;i++){const t=i/n;if(!open(Math.floor((x1+(x2-x1)*t)/T),Math.floor((y1+(y2-y1)*t)/T)))return false}return true};
const fixW=o=>{if(walk(o.x,o.y,o.r))return;for(let d=4;d<=32;d+=4)for(let i=0;i<8;i++){const a=i*.7854,x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;if(walk(x,y,o.r)){o.x=x;o.y=y;return}}};
const fixC=o=>{for(const c of e.cry){const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy),m=o.r+C.cryR;if(d<m){const nx=d>.001?dx/d:1,ny=d>.001?dy/d:0,x=o.x+nx*(m-d),y=o.y+ny*(m-d);if(walk(x,y,o.r)){o.x=x;o.y=y}}}};
const blank=(c,r)=>{g.cols=c;g.rows=r;g.map=Array.from({length:r},()=>Array(c).fill(1))};
const rect=(x0,y0,w,h,v)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(g.map[y]&&x>=0&&x<g.cols)g.map[y][x]=v};
const carve=(x1,y1,x2,y2,w=1)=>{let x=x1,y=y1;while(x!==x2||y!==y2){for(let dy=-w;dy<=w;dy++)for(let dx=-w;dx<=w;dx++){const r=g.map[y+dy];if(r&&r[x+dx]===1)r[x+dx]=0}if(Math.abs(x2-x)>Math.abs(y2-y))x+=x<x2?1:-1;else y+=y<y2?1:-1}};
const motes=(n,c,r)=>{e.motes=[];for(let i=0;i<n;i++)e.motes.push({x:Math.random()*c*T,y:Math.random()*r*T,vx:U.ri(-8,8),vy:U.ri(-14,-3),s:Math.random()*1.8+.6,a:Math.random()*6.283})};
const reset=()=>{e.mobs=[];e.shots=[];e.eshots=[];e.pools=[];e.loot=[];e.cry=[];e.parts=[];e.texts=[];e.beams=[];e.anoms=[];g.ents=[];g.stations=[];S.p.tun={a:null,b:null}};
const mob=(type,x,y,lvl,boss)=>{const m=MOBS[type],d=CM.DIFF[g.diff].m,bh=boss?C.bossHp:1,ba=boss?C.bossAtk:1;
const hp=Math.round(CM.mobStat(m.hp,lvl)*d*bh),o={type,cfg:m,lvl,x,y,r:m.r+(boss?7:0),face:Math.PI,name:(boss?'БОСС · ':'')+m.n,boss:!!boss,evo:0,hp,maxHp:hp,atk:Math.round(CM.mobStat(m.atk,lvl)*d*ba),def:CM.mobStat(m.def+(boss?6:0),lvl),spd:m.spd+Math.min(m.cap,lvl*m.sg),aggro:false,rage:false,hitP:false,att:false,bypass:false,flash:0,cd:.5,tel:0,lu:0,lua:0,luh:false,combo:0,rec:0,slowT:0,slowA:0,burnT:0,burnD:0,stunT:0,fearT:0,charmT:0,armor:null,art:null,shield:0,shMax:0,shCd:0};
const ep=g.theme.el;if(boss||Math.random()<Math.min(.75,.21+ep)){const t=U.ri(0,CM.EARM.length-1);o.armor=t;o.def+=CM.mobStat(CM.EARM[t].def,lvl)}
if(boss||Math.random()<Math.min(.6,.13+ep)){o.art=U.pick(Object.keys(CM.EART));if(o.art==='shield')o.shield=o.shMax=CM.mobStat(30,lvl)}return o};
const caves=(cols,rows,n,rmin,rmax)=>{const R=[{cx:8,cy:(rows>>1)+U.ri(-2,2),r:6}];for(let i=1;i<n;i++){const p=i/(n-1);R.push({cx:U.cl(Math.floor(10+p*(cols-18)+U.ri(-3,3)),10,cols-8),cy:U.cl(U.ri(6,rows-6),6,rows-6),r:U.ri(rmin,rmax)})}
R.forEach((rm,i)=>{for(let y=rm.cy-rm.r;y<=rm.cy+rm.r;y++)for(let x=rm.cx-rm.r;x<=rm.cx+rm.r;x++)if(x>1&&x<cols-2&&y>1&&y<rows-2&&Math.hypot(x-rm.cx,y-rm.cy)<=rm.r+Math.random()*.85-.4)g.map[y][x]=Math.random()<.07?2:0;
if(i&&rm.r>=5){const px=rm.cx+(Math.random()<.5?-2:2),py=rm.cy+(Math.random()<.5?-2:2);if(g.map[py]&&g.map[py][px]===0)g.map[py][px]=3}});
for(let i=0;i<R.length-1;i++)carve(R[i].cx,R[i].cy,R[i+1].cx,R[i+1].cy,Math.random()<g.theme.nr?0:1);return R};
const crystals=(f,dn)=>{const metalTable=CM.metalDropTable(g.screen,g.screen==='stellar'?g.node:g.dg,g.floor);for(let y=2;y<g.rows-2;y++)for(let x=2;x<g.cols-2;x++){if(!open(x,y))continue;const wx=x*T+T/2,wy=y*T+T/2;if(Math.hypot(wx-g.portal.x,wy-g.portal.y)>140&&clear(wx,wy,14)&&Math.random()<dn){const t=f+Math.floor(x/18);e.cry.push({x:wx,y:wy,lvl:t,hp:C.cryHp+t*C.cryHpG,metalTable})}}};
const anoms=(R,n)=>{for(let i=0;i<n;i++){if(!R||R.length===0)break;const idx=R.length>1?U.ri(1,R.length-1):0,rm=R[idx]||R[0];if(!rm||!Number.isFinite(rm.cx)||!Number.isFinite(rm.cy))continue;const s=spot(rm.cx*T,rm.cy*T,30,140,60);e.anoms.push({x:s.x,y:s.y,r:U.ri(52,84),type:Math.random()<.5?'heat':'rift',t:Math.random()*C.anomPulse,ph:Math.random()*6.283})}};
const fixedDungeonLayout=(cols,rows,idx,floor,count)=>{const pattern=[
[[.12,.50],[.28,.28],[.28,.72],[.48,.50],[.48,.20],[.48,.80],[.68,.32],[.68,.68],[.88,.50]],
[[.12,.30],[.12,.70],[.32,.50],[.52,.24],[.52,.76],[.72,.50],[.88,.28],[.88,.72],[.68,.76]],
[[.12,.50],[.28,.20],[.28,.80],[.46,.38],[.46,.62],[.64,.20],[.64,.80],[.82,.38],[.82,.62]]
][idx%3],R=[];
for(let i=0;i<Math.min(count,pattern.length);i++){const px=pattern[i][0],py=pattern[i][1];R.push({cx:Math.round(cols*px),cy:Math.round(rows*(py+(floor%2?0:(i%2?.04:-.04)))),r:Math.max(6,Math.min(10,5+Math.floor(i/3)))})}
R.forEach((rm,i)=>{for(let y=rm.cy-rm.r;y<=rm.cy+rm.r;y++)for(let x=rm.cx-rm.r;x<=rm.cx+rm.r;x++){if(x>1&&x<cols-2&&y>1&&y<rows-2&&Math.hypot(x-rm.cx,y-rm.cy)<=rm.r-.15)g.map[y][x]=0}})
for(let i=0;i<R.length-1;i++)carve(R[i].cx,R[i].cy,R[i+1].cx,R[i+1].cy,i%3===0?2:1);
R.forEach((rm,i)=>{if(i>0&&i%2===0){const x=rm.cx,y=rm.cy;if(g.map[y]&&g.map[y][x]===0)g.map[y][x]=3}});
return R};
const cam=()=>{g.cam.x=S.p.x-g.w/2;g.cam.y=S.p.y-g.h/2};
const genHub=()=>{reset();g.theme=CM.TH.cradle;blank(44,32);rect(1,1,42,30,0);rect(17,13,10,7,5);
[['forge',3,3],['halls',13,3],['market',24,3],['alch',34,3],['auction',3,24],['surgeon',13,24],['memory',24,24],['gate',34,24]].forEach(([id,x,y])=>{rect(x,y,7,5,4);const cx=(x+3.5)*T,cy=(y+2.5)*T,fy=y<10?(y+5)*T+40:y*T-40;g.stations.push({id,x:cx,y:fy,bx:x*T,by:y*T,bw:7*T,bh:5*T,cx,cy,...STATIONS[id]});carve(Math.floor(cx/T),Math.floor(fy/T),22,16,1)});
for(let i=0;i<30;i++){const x=U.ri(2,41),y=U.ri(2,29);if(g.map[y][x]===0&&Math.random()<.5)g.map[y][x]=2}
[[15,11],[28,11],[15,21],[28,21],[22,10],[22,22]].forEach(([x,y])=>{if(g.map[y]&&g.map[y][x]===0)g.map[y][x]=3});
const s=spot(22*T,16*T,S.p.r);S.p.x=s.x;S.p.y=s.y;g.portal.x=22*T;g.portal.y=16*T;motes(80,44,32);cam()};
const genTerm=()=>{reset();g.theme=CM.TH.ether;blank(26,20);rect(1,1,24,18,6);rect(1,1,24,1,1);rect(1,18,24,1,1);rect(1,1,1,18,1);rect(24,1,1,18,1);
[[4,4],[21,4],[4,15],[21,15]].forEach(([x,y])=>{g.map[y][x]=3});g.portal.x=13*T;g.portal.y=8*T;const s=spot(13*T,16*T,S.p.r);S.p.x=s.x;S.p.y=s.y;motes(60,26,20);cam()};
const genField=()=>{reset();g.theme=CM.TH.field;blank(68,52);const R=caves(68,52,14,5,9);g.portal.x=R[0].cx*T;g.portal.y=R[0].cy*T;
const s=spot(g.portal.x+48,g.portal.y,S.p.r);S.p.x=s.x;S.p.y=s.y;g.desc.x=R[R.length-1].cx*T;g.desc.y=R[R.length-1].cy*T;crystals(1,g.theme.cp);
DG.forEach((d,i)=>{const rm=R[1+Math.floor(i*(R.length-1)/8)]||R[R.length-1],p=spot(rm.cx*T+U.ri(-60,60),rm.cy*T+U.ri(-60,60),26,150,0);g.ents.push({x:p.x,y:p.y,idx:i,lvl:d.l,n:d.bio})});
const pool=['stalker','goblin_scout','centipede_hatchling','crystal_beetle'];for(let i=0;i<24;i++){const rm=R[U.ri(1,R.length-1)],p=spot(rm.cx*T+U.ri(-110,110),rm.cy*T+U.ri(-110,110),20,160,0);if(!e.mobs.some(m=>Math.hypot(m.x-p.x,m.y-p.y)<50))e.mobs.push(mob(U.pick(pool),p.x,p.y,U.ri(1,3)))}
motes(100,68,52);cam()};
const genDG=(idx,star)=>{reset();const d=star?SN[idx]:DG[idx];g.theme=star?CM.TH.stellar:CM.themeOf(d.t);
const cols=star?68:76,rows=star?52:58;blank(cols,rows);
const biome=[
{f:'#17130b',f2:'#111009',w:'#080904',e:'#2f2a14',a:'#84cc16',v:'rgba(132,204,22,.16)',cp:.055,nr:.25,an:3,bo:1,el:.15},
{f:'#1a0c10',f2:'#14090d',w:'#0d0608',e:'#38141d',a:'#f43f5e',v:'rgba(244,63,94,.18)',cp:.05,nr:.35,an:4,bo:1,el:.25},
{f:'#100f1f',f2:'#0d0c18',w:'#080711',e:'#25213f',a:'#c4b5fd',v:'rgba(196,181,253,.18)',cp:.045,nr:.42,an:5,bo:2,el:.4},
{f:'#07191d',f2:'#061417',w:'#051011',e:'#16434a',a:'#67e8f9',v:'rgba(103,232,249,.18)',cp:.06,nr:.55,an:5,bo:2,el:.45},
{f:'#1c1008',f2:'#150c06',w:'#100805',e:'#44210d',a:'#fb923c',v:'rgba(251,146,60,.2)',cp:.065,nr:.48,an:6,bo:2,el:.55},
{f:'#10190b',f2:'#0d1508',w:'#080d06',e:'#26391a',a:'#a3e635',v:'rgba(163,230,53,.18)',cp:.075,nr:.6,an:6,bo:2,el:.6},
{f:'#11151a',f2:'#0e1216',w:'#090c10',e:'#303842',a:'#94a3b8',v:'rgba(148,163,184,.16)',cp:.055,nr:.68,an:7,bo:2,el:.65},
{f:'#170d20',f2:'#110919',w:'#090510',e:'#39204a',a:'#d946ef',v:'rgba(217,70,239,.22)',cp:.07,nr:.72,an:8,bo:2,el:.75}
][idx]||CM.TH.abyss;
if(!star)g.theme=biome;
const roomCount=star?12+idx*2:14+idx*2+Math.floor(g.floor/2);
const R=fixedDungeonLayout(cols,rows,idx,g.floor,Math.max(9,Math.min(roomCount,9)));g.portal.x=R[0].cx*T;g.portal.y=R[0].cy*T;
const ps=spot(g.portal.x+48,g.portal.y,S.p.r);S.p.x=ps.x;S.p.y=ps.y;const L=R[R.length-1],ds=spot(L.cx*T,L.cy*T,g.desc.r);g.desc.x=ds.x;g.desc.y=ds.y;
crystals(d.l,g.theme.cp);anoms(R,g.theme.an);
const put=(t,x,y,l,b)=>{const p=spot(x,y,20+(b?8:0),170,b?24:120);if(e.mobs.some(m=>Math.hypot(m.x-p.x,m.y-p.y)<44))return false;e.mobs.push(mob(t,p.x,p.y,l,b));return true};
const pool=d.pool||['stalker','spitter','guardian','devourer'];const want=star?Math.min(48,18+d.t*3):Math.min(52,18+d.t*3+Math.floor(Math.max(0,g.floor-d.t)*2));let made=0,tr=0;
while(made<want&&tr++<1000){const rm=R[U.ri(1,R.length-1)],wx=(rm.cx+U.ri(-rm.r+1,rm.r-1))*T+24,wy=(rm.cy+U.ri(-rm.r+1,rm.r-1))*T+24;if(Math.hypot(wx-g.portal.x,wy-g.portal.y)>170&&clear(wx,wy,20)&&put(U.pick(pool),wx,wy,d.l+(Math.random()<.2?1:0)))made++}
put(d.boss|| (star?'ancient':'devourer'),g.desc.x-60,g.desc.y,d.l+1,true);
if(g.theme.bo>1)put(U.pick(pool),R[R.length-2].cx*T,R[R.length-2].cy*T,d.l+1,true);
if(g.party.filter(a=>a.alive).length===0)e.mobs.forEach(m=>{m.maxHp=m.hp=Math.round(m.hp*C.soloHp);m.atk=Math.round(m.atk*C.soloAtk)});
motes(110,cols,rows);cam();if(g.floor>g.deepest)g.deepest=g.floor};
const genInc=()=>{reset();g.theme=CM.TH.incub;blank(46,36);rect(1,1,44,34,0);for(let i=0;i<18;i++){const x=U.ri(3,42),y=U.ri(3,32);if(Math.hypot(x-23,y-18)>7)g.map[y][x]=3}
g.portal.x=23*T;g.portal.y=31*T;const s=spot(23*T,31*T,S.p.r);S.p.x=s.x;S.p.y=s.y;g.desc.x=23*T;g.desc.y=10*T;anoms([{cx:23,cy:18,r:7}],5);motes(140,46,36);
for(let i=0;i<12;i++){const a=i*6.283/12,r=240,p=spot(23*T+Math.cos(a)*r,18*T+Math.sin(a)*r,22);e.mobs.push(mob(i%3===0?'rift_watcher':'voidling',p.x,p.y,11+i/2,false))}
cam()};
CM.W={tile,open,walk,clear,spot,los,fixW,fixC,mob,genHub,genTerm,genField,genDG,genInc};})();
