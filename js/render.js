(()=>{const{U,S,C,EART,GCOL,ROLES,EL}=CM,{g,p,e}=S,G=CM.G;
const cv=document.getElementById('scene'),cx=cv.getContext('2d');let mini=null,mx=null;
const circ=(x,y,r)=>{cx.beginPath();cx.arc(x,y,r,0,6.283)};
const poly=(x,y,r,n,rot)=>{cx.beginPath();for(let i=0;i<n;i++){const a=rot+i*6.283/n,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.closePath()};
const gt=(t,x,y,col,s)=>{cx.font='bold '+s+'px "JetBrains Mono",monospace';cx.textAlign='center';cx.fillStyle=col;cx.fillText(t,x,y)};
const vessel=(x,y,s,t,ghost)=>{const el=G.elCol();cx.save();cx.translate(x,y);
for(let i=0;i<3;i++){cx.save();cx.rotate(t*(.25+i*.12)*(i%2?-1:1));cx.strokeStyle=ghost?'rgba(91,111,140,.5)':['#22d3ee','#a855f7','#f59e0b'][i]+'99';cx.lineWidth=2*s;cx.setLineDash(ghost?[6,8]:[]);poly(0,0,(52+i*26)*s,6,0);cx.stroke();cx.restore()}
cx.setLineDash([]);cx.lineWidth=6*s;cx.strokeStyle='rgba(20,30,48,.9)';circ(0,0,40*s);cx.stroke();
cx.strokeStyle='#34d399';cx.beginPath();cx.arc(0,0,40*s,-1.5708,-1.5708+6.283*(p.hp/p.maxHp));cx.stroke();
cx.lineWidth=4*s;cx.strokeStyle='rgba(20,30,48,.9)';circ(0,0,32*s);cx.stroke();
cx.strokeStyle='#22d3ee';cx.beginPath();cx.arc(0,0,32*s,-1.5708,-1.5708+6.283*(p.mp/p.maxMp));cx.stroke();
if(ghost){cx.strokeStyle='rgba(139,160,189,.7)';cx.lineWidth=2*s;cx.setLineDash([5,6]);cx.strokeRect(-14*s,-14*s,28*s,28*s);cx.setLineDash([]);gt('ПУСТО',0,4*s,'#5b6f8c',10*s)}
else{cx.save();cx.rotate(Math.sin(t*.6)*.12);cx.fillStyle=el;cx.shadowColor=el;cx.shadowBlur=26*s;cx.fillRect(-15*s,-15*s,30*s,30*s);cx.shadowBlur=0;cx.strokeStyle='#fff';cx.lineWidth=2*s;cx.strokeRect(-15*s,-15*s,30*s,30*s);cx.fillStyle='#0b0f19';cx.fillRect(-6*s,-6*s,12*s,12*s);cx.restore();
const n=Math.min(p.cores,21);for(let i=0;i<n;i++){const a=t*.8+i*6.283/n,rr=76*s+Math.sin(t*2+i)*4*s;cx.save();cx.translate(Math.cos(a)*rr,Math.sin(a)*rr);cx.rotate(a+t);cx.fillStyle=i<p.stable?'#fde047':'#fb923c';cx.shadowColor='#f59e0b';cx.shadowBlur=16*s;poly(0,0,7*s,4,0);cx.fill();cx.restore()}cx.shadowBlur=0;
CM.EQUIP_SLOTS.map(slot=>G.item(g.gear[slot.key])).filter(Boolean).forEach((it,i)=>{const a=-t*.4+i*6.283/10,rr=118*s;cx.save();cx.translate(Math.cos(a)*rr,Math.sin(a)*rr);cx.fillStyle='rgba(8,13,24,.9)';circ(0,0,13*s);cx.fill();cx.strokeStyle=GCOL[it.g||0];cx.lineWidth=2*s;circ(0,0,13*s);cx.stroke();gt(CM.ITEMS[it.id].i,0,5*s,GCOL[it.g||0],13*s);cx.restore()})}cx.restore()};
const player=t=>{const el=G.elCol();cx.save();cx.translate(p.x,p.y);
if(p.slash>0){cx.strokeStyle=el;cx.globalAlpha=p.slash/.18;cx.lineWidth=6;cx.beginPath();cx.arc(0,0,C.cleaveR,p.sa-C.cleaveArc,p.sa+C.cleaveArc);cx.stroke();cx.globalAlpha=1}
if(p.prac){cx.strokeStyle=p.prac==='chan'?'rgba(168,85,247,.95)':p.prac==='heal'?'rgba(192,132,252,.9)':'rgba(52,211,153,.9)';cx.lineWidth=3;circ(0,0,24+Math.sin(t*7)*3);cx.stroke()}
if(p.buffs.stab>0){cx.strokeStyle='rgba(244,114,182,.6)';cx.lineWidth=2;cx.setLineDash([4,4]);circ(0,0,p.r+20);cx.stroke();cx.setLineDash([])}
if(p.buffs.stim>0){cx.strokeStyle='rgba(253,224,71,.6)';cx.lineWidth=2;circ(0,0,p.r+24+Math.sin(t*12)*2);cx.stroke()}
const n=Math.min(p.cores,21);for(let i=0;i<n;i++){const a=t*.9+i*6.283/n,rr=p.r+14+Math.sin(t*3+i)*2;cx.save();cx.translate(Math.cos(a)*rr,Math.sin(a)*rr);cx.rotate(a+t);cx.fillStyle=i<p.stable?'#fde047':'#fb923c';cx.shadowColor='#f59e0b';cx.shadowBlur=10;poly(0,0,4,4,0);cx.fill();cx.restore()}cx.shadowBlur=0;
if(p.shield>0){cx.strokeStyle='rgba(56,189,248,.9)';cx.lineWidth=2.5;circ(0,0,p.r+6);cx.stroke()}
if(p.over>0){cx.strokeStyle='rgba(245,158,11,.8)';cx.lineWidth=3;circ(0,0,p.r+9+Math.sin(t*20)*3);cx.stroke()}
cx.rotate(p.a);cx.fillStyle=p.inv>0?'#fda4af':el;cx.fillRect(-12,-12,24,24);cx.strokeStyle='#fff';cx.lineWidth=2;cx.strokeRect(-12,-12,24,24);
cx.fillStyle=p.over>0?'#fbbf24':'#0b0f19';cx.fillRect(-5,-5,10,10);cx.fillStyle='#e2e8f0';cx.fillRect(10,-3,8,6);cx.restore()};
const allies=t=>{for(const b of g.allyBags){const pu=.5+Math.sin(t*3)*.5;cx.strokeStyle='rgba(52,211,153,'+(.35+pu*.4)+')';cx.lineWidth=2;cx.setLineDash([5,5]);circ(b.x,b.y,C.graveR);cx.stroke();cx.setLineDash([]);cx.fillStyle='#0f2a22';cx.fillRect(b.x-10,b.y-8,20,16);cx.strokeStyle='#34d399';cx.lineWidth=2;cx.strokeRect(b.x-10,b.y-8,20,16);gt('СУМКА '+b.name,b.x,b.y-16,'#6ee7b7',9)}
for(const a of g.party){const col=EL[a.el].c;cx.save();cx.translate(a.x,a.y);if(!a.alive){cx.globalAlpha=.35;cx.strokeStyle='#f43f5e';cx.lineWidth=2;circ(0,0,a.r);cx.stroke();cx.restore();continue}
cx.strokeStyle=col+'88';cx.lineWidth=1.5;circ(0,0,a.r+5+Math.sin(t*2+a.x)*1.5);cx.stroke();cx.rotate(a.a);cx.fillStyle=col;cx.fillRect(-10,-10,20,20);cx.strokeStyle='#e6edf7';cx.lineWidth=1.5;cx.strokeRect(-10,-10,20,20);cx.fillStyle='#0b0f19';cx.fillRect(-4,-4,8,8);cx.fillStyle='#e2e8f0';cx.fillRect(8,-2,6,4);cx.rotate(-a.a);
for(let i=0;i<a.cores;i++){const an=t*.8+i*6.283/a.cores;cx.fillStyle='#fde047';cx.fillRect(Math.cos(an)*(a.r+11)-1.5,Math.sin(an)*(a.r+11)-1.5,3,3)}
cx.fillStyle='#090d16';cx.fillRect(-17,-a.r-11,34,3);cx.fillStyle='#34d399';cx.fillRect(-17,-a.r-11,34*Math.max(0,a.hp/a.maxHp),3);gt(ROLES[a.role].i+' '+a.name,0,-a.r-16,col,9);cx.restore()}};
const motes=col=>{for(const q of e.motes){cx.globalAlpha=.18+Math.sin(q.a)*.12;cx.fillStyle=col;cx.fillRect(q.x,q.y,q.s,q.s)}cx.globalAlpha=1};
const parts=()=>{for(const q of e.parts){cx.globalAlpha=Math.max(0,q.life/.6);cx.fillStyle=q.col;cx.fillRect(q.x-2,q.y-2,4,4)}cx.globalAlpha=1;for(const q of e.texts){cx.globalAlpha=Math.min(1,q.life*1.6);gt(q.t,q.x,q.y,q.col,12)}cx.globalAlpha=1};
const vig=(x,y,r0,r1,a)=>{const gr=cx.createRadialGradient(x,y,r0,x,y,r1);gr.addColorStop(0,'rgba(5,7,12,0)');gr.addColorStop(1,'rgba(5,7,12,'+a+')');cx.fillStyle=gr;cx.fillRect(g.cam.x,g.cam.y,g.w,g.h)};
const tiles=th=>{const ts=C.tile,c0=Math.max(0,Math.floor(g.cam.x/ts)-1),c1=Math.min(g.cols,Math.ceil((g.cam.x+g.w)/ts)+1),r0=Math.max(0,Math.floor(g.cam.y/ts)-1),r1=Math.min(g.rows,Math.ceil((g.cam.y+g.h)/ts)+1);
for(let r=r0;r<r1;r++)for(let c=c0;c<c1;c++){const tl=g.map[r][c],x=c*ts,y=r*ts;
if(tl===1){cx.fillStyle=th.w;cx.fillRect(x,y,ts,ts);cx.strokeStyle=th.e;cx.lineWidth=1;cx.strokeRect(x+1,y+1,ts-2,ts-2)}
else if(tl===4){cx.fillStyle='#0c1322';cx.fillRect(x,y,ts,ts)}
else if(tl===5){cx.fillStyle=(r+c)%2?'#101c30':'#0e1828';cx.fillRect(x,y,ts,ts);cx.strokeStyle='rgba(34,211,238,.1)';cx.strokeRect(x+6,y+6,ts-12,ts-12)}
else{cx.fillStyle=(r+c)%2?th.f2:th.f;cx.fillRect(x,y,ts,ts);
if(tl===2){cx.fillStyle=th.v;cx.fillRect(x+12,y+20,ts-24,4);cx.fillRect(x+20,y+12,4,ts-24)}
else if(tl===3){cx.fillStyle='#1e293b';cx.fillRect(x+6,y+6,ts-12,ts-12);cx.strokeStyle='#475569';cx.lineWidth=2;cx.strokeRect(x+6,y+6,ts-12,ts-12)}
else if(tl===6){cx.strokeStyle='rgba(168,85,247,.08)';cx.strokeRect(x+4,y+4,ts-8,ts-8)}}}};
const loot=t=>{for(const it of e.loot){const oy=Math.sin(it.bob)*3;
if(it.kind==='dust'){const k=Math.max(0,it.ttl/C.dustTtl),low=it.ttl<3;cx.save();cx.translate(it.x,it.y+oy);
if(!(low&&Math.floor(t*12)%2)){cx.fillStyle='#c084fc';circ(0,0,5.5);cx.fill()}
cx.strokeStyle=low?'#f43f5e':'#e879f9';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,9.5,-1.5708,-1.5708+6.283*k);cx.stroke();gt(it.ttl.toFixed(1),0,-13,low?'#fda4af':'#f3e8ff',9);cx.restore()}
else if(it.kind==='shard'){cx.save();cx.translate(it.x,it.y+oy);cx.rotate(t*1.6);cx.fillStyle='#fbbf24';poly(0,0,7,4,0);cx.fill();cx.strokeStyle='#fde047';cx.lineWidth=1.5;cx.stroke();cx.restore()}
else if(it.kind==='ore'){cx.fillStyle=GCOL[Math.min(12,(it.q||1)-1)];cx.fillRect(it.x-5,it.y-4+oy,10,8)}
else if(it.kind==='metal'){const m=CM.METALS.find(x=>x.id===it.metal),i=Math.max(0,CM.METALS.indexOf(m));cx.save();cx.translate(it.x,it.y+oy);cx.rotate(Math.PI/4);cx.fillStyle=GCOL[i%GCOL.length];cx.fillRect(-5,-5,10,10);cx.strokeStyle='#e2e8f0';cx.lineWidth=1;cx.strokeRect(-5,-5,10,10);cx.restore()}
else{cx.save();cx.translate(it.x,it.y+oy);cx.fillStyle='#fdba74';cx.fillRect(-7,-9,14,18);cx.strokeStyle='#c2410c';cx.lineWidth=1.5;cx.strokeRect(-7,-9,14,18);gt('📜',0,-13,'#fed7aa',9);cx.restore()}}};
const mobs=t=>{for(const m of e.mobs){cx.save();cx.translate(m.x,m.y);
if(m.boss){const pu=.5+Math.sin(t*3)*.5;cx.strokeStyle='rgba(244,63,94,'+(.4+pu*.4)+')';cx.lineWidth=3;circ(0,0,m.r+12+pu*3);cx.stroke()}
if(m.tel>0){cx.strokeStyle='#fbbf24';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(m.lua)*115,Math.sin(m.lua)*115);cx.stroke()}
if(m.rage){cx.strokeStyle='rgba(251,146,60,.75)';cx.lineWidth=2;circ(0,0,m.r+5);cx.stroke()}
const mobCol=m.flash>0?'#fff':m.charmT>0?'#f472b6':m.cfg.col;
cx.fillStyle=mobCol;
if(m.type.includes('centipede')||m.type==='centipede_matriarch'){
for(let i=-2;i<=2;i++){cx.beginPath();cx.ellipse(i*m.r*.55,Math.sin(t*5+i)*3,m.r*.48,m.r*.28,0,0,6.283);cx.fill()}
cx.strokeStyle='#fecdd3';cx.lineWidth=1.5;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(i*m.r*.55,-m.r*.2);cx.lineTo(i*m.r*.55+(i%2?m.r*.7:-m.r*.7),m.r*.7);cx.stroke()}
}else if(m.type.includes('ghost')){
cx.beginPath();cx.moveTo(-m.r*.8,m.r*.7);cx.quadraticCurveTo(-m.r*.9,-m.r*.5,0,-m.r);cx.quadraticCurveTo(m.r*.9,-m.r*.5,m.r*.8,m.r*.7);cx.lineTo(m.r*.35,m.r*.45);cx.lineTo(0,m.r*.9);cx.lineTo(-m.r*.35,m.r*.45);cx.closePath();cx.fill();
cx.globalAlpha=.35;circ(0,-m.r*.15,m.r*.65);cx.fill();cx.globalAlpha=1;
}else if(m.type.includes('goblin')){
cx.beginPath();cx.moveTo(-m.r*.9,-m.r*.2);cx.lineTo(-m.r*1.35,-m.r*.75);cx.lineTo(-m.r*.55,-m.r*.65);cx.lineTo(0,-m.r);cx.lineTo(m.r*.55,-m.r*.65);cx.lineTo(m.r*1.35,-m.r*.75);cx.lineTo(m.r*.9,-m.r*.2);cx.quadraticCurveTo(m.r*.8,m.r,m.r,m.r*.8);cx.lineTo(-m.r,m.r*.8);cx.quadraticCurveTo(-m.r*.8,m.r,-m.r*.9,-m.r*.2);cx.fill();
}else if(m.type.includes('crystal')){
poly(0,0,m.r,6,t*.12);cx.fill();
cx.strokeStyle='#cffafe';cx.lineWidth=1.5;for(let i=0;i<6;i++){const a=i*6.283/6;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(a)*m.r*.85,Math.sin(a)*m.r*.85);cx.stroke()}
}else if(m.type.includes('magma')||m.type.includes('drake')||m.type.includes('dragon')||m.type.includes('ash')){
cx.beginPath();cx.moveTo(-m.r*.9,m.r*.4);cx.lineTo(-m.r*.35,-m.r*.7);cx.lineTo(0,-m.r*1.15);cx.lineTo(m.r*.35,-m.r*.7);cx.lineTo(m.r*.9,m.r*.4);cx.lineTo(m.r*.45,m.r);cx.lineTo(0,m.r*.65);cx.lineTo(-m.r*.45,m.r);cx.closePath();cx.fill();
cx.strokeStyle='#ffedd5';cx.lineWidth=2;cx.beginPath();cx.moveTo(-m.r*.35,-m.r*.6);cx.lineTo(-m.r*.15,-m.r*1.35);cx.moveTo(m.r*.35,-m.r*.6);cx.lineTo(m.r*.15,-m.r*1.35);cx.stroke();
}else if(m.type.includes('spore')||m.type.includes('fungal')||m.type.includes('mycelium')){
cx.beginPath();cx.ellipse(0,-m.r*.25,m.r*.95,m.r*.65,0,Math.PI,6.283);cx.lineTo(m.r*.65,m.r*.9);cx.lineTo(-m.r*.65,m.r*.9);cx.closePath();cx.fill();
cx.strokeStyle='#d9f99d';cx.lineWidth=2;cx.beginPath();cx.moveTo(-m.r*.5,m.r*.1);cx.lineTo(-m.r*.25,m.r*.8);cx.moveTo(0,m.r*.05);cx.lineTo(0,m.r*.85);cx.moveTo(m.r*.5,m.r*.1);cx.lineTo(m.r*.25,m.r*.8);cx.stroke();
}else if(m.type.includes('servo')||m.type.includes('scrap')||m.type.includes('arc')||m.type.includes('archive')||m.type==='ancient'){
poly(0,0,m.r,8,t*.08);cx.fill();
cx.strokeStyle='#e2e8f0';cx.lineWidth=1.5;cx.strokeRect(-m.r*.45,-m.r*.45,m.r*.9,m.r*.9);
cx.fillStyle='#38bdf8';cx.fillRect(-m.r*.18,-m.r*.12,m.r*.36,m.r*.24);
}else if(m.type.includes('void')||m.type.includes('phase')||m.type.includes('rift')||m.type.includes('world')||m.type.includes('eater')||m.type.includes('admiral')||m.type.includes('sovereign')){
cx.save();cx.rotate(t*.7);poly(0,0,m.r,7,0);cx.fill();cx.restore();
cx.strokeStyle='#f0abfc';cx.lineWidth=2;cx.setLineDash([4,5]);circ(0,0,m.r+5+Math.sin(t*4)*2);cx.stroke();cx.setLineDash([]);
}else{circ(0,0,m.r);cx.fill()}
cx.lineWidth=m.lvl>p.level?3:2;cx.strokeStyle=m.charmT>0?'#f472b6':m.boss?'#f43f5e':m.lvl>p.level?'#f59e0b':m.aggro?'#f43f5e':'#1e293b';cx.stroke();
if(m.armor!=null){cx.strokeStyle='#94a3b8';cx.lineWidth=2;cx.setLineDash([5,4]);circ(0,0,m.r+2);cx.stroke();cx.setLineDash([])}
if(m.art){const a=t*2.4+m.x*.01;cx.fillStyle=EART[m.art];circ(Math.cos(a)*(m.r+8),Math.sin(a)*(m.r+8),3);cx.fill()}
if(m.shield>0){cx.strokeStyle='rgba(56,189,248,.8)';cx.lineWidth=2;circ(0,0,m.r+6);cx.stroke()}
if(m.evo>0){cx.strokeStyle='rgba(244,63,94,.6)';cx.lineWidth=1.5;for(let i=0;i<m.evo;i++){circ(0,0,m.r+11+i*3);cx.stroke()}}
if(m.type==='guardian'&&m.rec<=0){cx.strokeStyle='#38bdf8';cx.lineWidth=4;cx.beginPath();cx.arc(0,0,m.r+4,m.face-m.cfg.arc,m.face+m.cfg.arc);cx.stroke()}
cx.fillStyle='#fef08a';cx.fillRect(-5,-4,3,3);cx.fillRect(2,-4,3,3);
const w=Math.max(40,m.r*2.4);cx.fillStyle='#090d16';cx.fillRect(-w/2,-m.r-10,w,4);
cx.fillStyle=m.boss?'#f43f5e':m.lvl>p.level?'#f59e0b':'#f43f5e';cx.fillRect(-w/2,-m.r-10,w*Math.max(0,m.hp/m.maxHp),4);
gt((m.armor!=null?'🛡 ':'')+'['+m.lvl+'] '+m.name+(m.art?' ✦':''),0,-m.r-14,m.boss?'#fda4af':m.lvl>p.level?'#fbbf24':'#e2e8f0',10);cx.restore()}};
const R=CM.R={resize(){g.w=innerWidth;g.h=innerHeight;g.dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.floor(g.w*g.dpr);cv.height=Math.floor(g.h*g.dpr)},
draw(){const t=g.time;cx.setTransform(g.dpr,0,0,g.dpr,0,0);cx.fillStyle='#04060b';cx.fillRect(0,0,g.w,g.h);
if(g.screen==='title'){R.title(t);return}cx.save();const sh=g.cam.shake;
cx.translate(-Math.floor(g.cam.x+(sh?(Math.random()-.5)*sh:0)),-Math.floor(g.cam.y+(sh?(Math.random()-.5)*sh:0)));
if(g.screen==='hub')R.hub(t);else if(g.screen==='term')R.term(t);else R.zone(t);cx.restore();R.mini()},
title(t){const X=g.w*.63,Y=g.h*.5+Math.sin(t*.5)*8;const bg=cx.createRadialGradient(X,Y,40,X,Y,Math.max(g.w,g.h)*.8);
bg.addColorStop(0,'#0d1626');bg.addColorStop(.5,'#070c16');bg.addColorStop(1,'#04060b');cx.fillStyle=bg;cx.fillRect(0,0,g.w,g.h);
cx.strokeStyle='rgba(34,211,238,.06)';cx.lineWidth=1;for(let i=0;i<26;i++){const y=i*46+(t*12)%46;cx.beginPath();cx.moveTo(0,y);cx.lineTo(g.w,y);cx.stroke()}
for(let i=0;i<34;i++){cx.beginPath();cx.moveTo(i*52,0);cx.lineTo(i*52,g.h);cx.stroke()}
for(let i=0;i<5;i++){cx.strokeStyle='rgba(168,85,247,'+(.1-i*.015)+')';cx.lineWidth=2;circ(X,Y,190+i*74+Math.sin(t*.8+i)*6);cx.stroke()}
cx.save();cx.translate(X,Y);cx.rotate(t*.18);cx.strokeStyle='rgba(34,211,238,.25)';cx.lineWidth=3;cx.setLineDash([26,20]);circ(0,0,168);cx.stroke();cx.setLineDash([]);cx.restore();
for(let i=0;i<46;i++){const a=t*.25+i*.63,rr=130+(i%7)*42+Math.sin(t+i)*12;cx.globalAlpha=.25+Math.sin(t*1.4+i)*.18;cx.fillStyle=i%3?'#22d3ee':'#a855f7';cx.fillRect(X+Math.cos(a)*rr,Y+Math.sin(a)*rr*.6,2,2)}cx.globalAlpha=1;
const s=Math.min(1.5,Math.max(.8,g.w/1280));vessel(X,Y,s,t,!p.role);
gt(p.role?ROLES[p.role].i+' '+ROLES[p.role].n:CM.T.title.empty,X,Y+206*s,p.role?'#e6edf7':'#5b6f8c',14);
if(p.role){const el=EL[p.el];gt(el.i+' '+el.n+' · '+el.b[p.br].n,X,Y+228*s,el.c,12);gt('×'+G.coreMult().toFixed(2)+' к базовым статам',X,Y+250*s,'#fde047',11);gt(p.stable+'/'+p.cores+' закреплено · потолок '+G.coreCap(),X,Y+270*s,'#8ba0bd',10)}
const gr=cx.createRadialGradient(X,Y,120,X,Y,Math.max(g.w,g.h)*.75);gr.addColorStop(0,'rgba(5,7,12,0)');gr.addColorStop(1,'rgba(5,7,12,.75)');cx.fillStyle=gr;cx.fillRect(0,0,g.w,g.h)},
hub(t){tiles(CM.TH.cradle);cx.save();cx.strokeStyle='rgba(34,211,238,.22)';cx.lineWidth=2;cx.setLineDash([10,8]);cx.lineDashOffset=-t*18;circ(g.portal.x,g.portal.y,120);cx.stroke();cx.setLineDash([]);cx.restore();
gt('ПЛОЩАДЬ КОЛЫБЕЛИ',g.portal.x,g.portal.y+4,'rgba(139,160,189,.5)',11);
for(const s of g.stations){const near=Math.hypot(s.x-p.x,s.y-p.y)<=C.stationR,wallX=s.bx+40,wallY=s.by+84,wallW=s.bw-80,wallH=s.bh-108;
cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(s.bx+22,s.by+s.bh-18,s.bw-44,22);
const gr=cx.createLinearGradient(wallX,wallY,wallX,wallY+wallH);gr.addColorStop(0,'#29364c');gr.addColorStop(1,'#111a2a');cx.fillStyle=gr;cx.fillRect(wallX,wallY,wallW,wallH);
cx.strokeStyle=s.c+(near?'ff':'99');cx.lineWidth=near?3:2;cx.strokeRect(wallX+1,wallY+1,wallW-2,wallH-2);
cx.beginPath();cx.moveTo(s.bx+22,wallY+5);cx.lineTo(s.cx,s.by+22);cx.lineTo(s.bx+s.bw-22,wallY+5);cx.closePath();cx.fillStyle=s.c+'99';cx.fill();cx.strokeStyle=s.c;cx.lineWidth=2;cx.stroke();
cx.fillStyle='rgba(230,237,247,.18)';cx.fillRect(wallX+22,wallY+48,38,34);cx.fillRect(wallX+wallW-60,wallY+48,38,34);
cx.strokeStyle=s.c+'cc';cx.lineWidth=2;cx.strokeRect(wallX+22,wallY+48,38,34);cx.strokeRect(wallX+wallW-60,wallY+48,38,34);
cx.fillStyle='#080d17';cx.fillRect(s.cx-20,wallY+wallH-58,40,58);cx.strokeStyle=s.c+'cc';cx.strokeRect(s.cx-20,wallY+wallH-58,40,58);
cx.fillStyle=s.c;cx.fillRect(s.cx-3,wallY+wallH-28,4,4);
cx.fillStyle='rgba(4,8,15,.94)';cx.fillRect(s.cx-94,wallY+10,188,28);cx.strokeStyle=s.c;cx.lineWidth=2;cx.strokeRect(s.cx-94,wallY+10,188,28);
gt(s.i,s.cx-72,wallY+30,s.c,16);gt(s.n.toUpperCase(),s.cx+10,wallY+29,'#f1f5f9',9);
const pu=.5+Math.sin(t*3)*.5,nx=s.x-30,ny=s.y-4;
cx.fillStyle='rgba(8,13,24,.92)';circ(nx,ny-10,7);cx.fill();cx.strokeStyle=s.c;cx.lineWidth=2;circ(nx,ny-10,7);cx.stroke();
cx.fillStyle='#e6c6a5';circ(nx,ny-13,4);cx.fill();cx.fillStyle=s.c;cx.fillRect(nx-5,ny-7,10,13);
cx.fillStyle='#24344c';cx.fillRect(nx-5,ny+6,4,8);cx.fillRect(nx+1,ny+6,4,8);
cx.fillStyle='#f8fafc';cx.fillRect(nx-4,ny-14,2,2);cx.fillRect(nx+2,ny-14,2,2);
gt(s.npc,nx,ny+24,'#e6edf7',8);
cx.strokeStyle=near?'rgba(253,224,71,'+(.5+pu*.5)+')':s.c+'66';cx.lineWidth=near?3:1.5;cx.setLineDash(near?[]:[6,6]);circ(s.x,s.y,near?30+pu*4:22);cx.stroke();cx.setLineDash([]);
cx.fillStyle=s.c+'22';circ(s.x,s.y,near?30:22);cx.fill();gt(near?'[F]':'●',s.x+25,s.y-17,near?'#fde047':s.c,near?11:9)}
motes('#22d3ee');allies(t);player(t);parts();vig(p.x,p.y,220,700,.72)},
term(t){tiles(CM.TH.ether);const X=g.portal.x,Y=g.portal.y;
for(let i=0;i<3;i++){cx.save();cx.translate(X,Y);cx.rotate(t*(.4+i*.25)*(i%2?-1:1));cx.strokeStyle=['#a855f7','#22d3ee','#f59e0b'][i]+'cc';cx.lineWidth=7-i*1.5;cx.setLineDash([30-i*6,18]);poly(0,0,120-i*26,8,0);cx.stroke();cx.restore()}
cx.setLineDash([]);const pu=.5+Math.sin(t*2.2)*.5;const gr=cx.createRadialGradient(X,Y,6,X,Y,70);
gr.addColorStop(0,'rgba(253,224,71,'+(.5+pu*.3)+')');gr.addColorStop(.5,'rgba(168,85,247,.35)');gr.addColorStop(1,'rgba(168,85,247,0)');cx.fillStyle=gr;circ(X,Y,70);cx.fill();
cx.strokeStyle='rgba(253,224,71,'+(.5+pu*.5)+')';cx.lineWidth=2;cx.setLineDash([8,8]);circ(X,Y,C.portalR);cx.stroke();cx.setLineDash([]);
gt('ТЕРМИНАЛ РАЗЛОМА',X,Y-150,'#a855f7',15);gt('[F] ВЫБОР НАПРАВЛЕНИЯ',X,Y-128,'#fde047',11);motes('#a855f7');allies(t);player(t);parts();vig(p.x,p.y,200,660,.78)},
zone(t){const th=g.theme;tiles(th);
if(g.screen==='incub'){const X=g.desc.x,Y=g.desc.y-40;const gr=cx.createRadialGradient(X,Y,10,X,Y,260);
gr.addColorStop(0,'#000');gr.addColorStop(.35,'rgba(20,4,30,.95)');gr.addColorStop(.6,'rgba(244,114,182,.22)');gr.addColorStop(1,'rgba(244,114,182,0)');cx.fillStyle=gr;circ(X,Y,260);cx.fill();cx.fillStyle='#000';circ(X,Y,52);cx.fill();
for(let i=0;i<3;i++){cx.save();cx.translate(X,Y);cx.rotate(t*(.5+i*.3));cx.strokeStyle=['#f472b6','#fde047','#a855f7'][i]+'aa';cx.lineWidth=3;cx.beginPath();cx.ellipse(0,0,90+i*30,30+i*12,0,0,6.283);cx.stroke();cx.restore()}
gt('ИНКУБАТОР ДРЕВНИХ',X,Y-150,'#f472b6',14);gt(g.trial?Math.ceil(g.trial.t)+'с':'[F] ЭТАПЫ',X,Y-128,'#fde047',12);
if(g.trial){cx.strokeStyle='#fde047';cx.lineWidth=4;cx.beginPath();cx.arc(X,Y,120,-1.5708,-1.5708+6.283*(1-g.trial.t/g.trial.need));cx.stroke()}}
if(g.screen==='stellar'){for(let i=0;i<70;i++){cx.globalAlpha=.2+Math.sin(t+i)*.15;cx.fillStyle='#fff';cx.fillRect((i*137)%g.cols*C.tile,(i*211)%g.rows*C.tile,1.5,1.5)}cx.globalAlpha=1}
for(const a of e.anoms){const pu=.5+Math.sin(a.ph*2)*.5;
if(a.type==='heat'){const gr=cx.createRadialGradient(a.x,a.y,4,a.x,a.y,a.r);gr.addColorStop(0,'rgba(245,158,11,'+(.22+pu*.12)+')');gr.addColorStop(1,'rgba(245,158,11,0)');cx.fillStyle=gr;circ(a.x,a.y,a.r);cx.fill();cx.strokeStyle='rgba(251,146,60,.5)';cx.lineWidth=1.5;cx.setLineDash([6,6]);circ(a.x,a.y,a.r);cx.stroke();cx.setLineDash([]);gt('ПЕРЕГРЕВ',a.x,a.y-a.r-6,'#fb923c',9)}
else{cx.fillStyle='rgba(168,85,247,'+(.12+pu*.1)+')';circ(a.x,a.y,a.r);cx.fill();cx.strokeStyle='#c084fc';cx.lineWidth=2.5;cx.beginPath();cx.arc(a.x,a.y,a.r,-1.5708,-1.5708+6.283*(a.t/C.anomPulse));cx.stroke();gt('РАЗЛОМ',a.x,a.y-a.r-6,'#c084fc',9)}}
cx.save();cx.strokeStyle='rgba(245,158,11,.35)';cx.lineWidth=2;cx.setLineDash([7,6]);circ(g.portal.x,g.portal.y,g.portal.r);cx.stroke();cx.restore();
cx.save();cx.translate(g.portal.x,g.portal.y);cx.rotate(t*1.2);cx.strokeStyle='#a855f7';cx.lineWidth=3;cx.strokeRect(-22,-22,44,44);cx.rotate(-t*2.4);cx.strokeStyle='#22d3ee';cx.strokeRect(-14,-14,28,28);cx.restore();
gt('ВРАТА ЭВАКУАЦИИ',g.portal.x,g.portal.y-g.portal.r-8,'rgba(245,158,11,.85)',10);
if(g.screen==='dungeon'){cx.save();cx.translate(g.desc.x,g.desc.y);cx.fillStyle='rgba(245,158,11,.18)';circ(0,0,g.desc.r+Math.sin(t*4)*3);cx.fill();cx.rotate(-t*1.6);cx.strokeStyle='#f59e0b';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,-14);cx.lineTo(12,8);cx.lineTo(-12,8);cx.closePath();cx.stroke();cx.restore();gt('СПУСК ▸ '+(g.floor+1),g.desc.x,g.desc.y-g.desc.r-8,'rgba(245,158,11,.8)',10)}
for(const en of g.ents){const near=Math.hypot(en.x-p.x,en.y-p.y)<=70,ok=p.level>=en.lvl;
cx.save();cx.translate(en.x,en.y);cx.rotate(t*.6);cx.strokeStyle=ok?(near?'#fde047':'#a855f7'):'#475569';cx.lineWidth=near?4:2.5;poly(0,0,30,6,0);cx.stroke();cx.rotate(-t*.6);cx.fillStyle=ok?'rgba(168,85,247,.2)':'rgba(71,85,105,.15)';poly(0,0,26,6,0);cx.fill();gt(String(en.idx+1),0,6,ok?'#fde047':'#64748b',16);cx.restore();
gt('УЗЕЛ '+(en.idx+1)+' · Ур.'+en.lvl,en.x,en.y-42,ok?'#c4b5fd':'#64748b',10);gt(en.n,en.x,en.y-56,ok?'#e6edf7':'#5b6f8c',11);if(near)gt(ok?'[F] ВОЙТИ':'ПОРОГ НЕ ВЗЯТ',en.x,en.y+46,ok?'#fde047':'#f43f5e',10)}
if(p.tun.a){if(p.tun.b){cx.save();cx.strokeStyle='rgba(168,85,247,.35)';cx.lineWidth=3;cx.setLineDash([9,7]);cx.lineDashOffset=-t*30;cx.beginPath();cx.moveTo(p.tun.a.x,p.tun.a.y);cx.lineTo(p.tun.b.x,p.tun.b.y);cx.stroke();cx.restore()}
[[p.tun.a,'A'],[p.tun.b,'B']].forEach(([pt,l])=>{if(!pt)return;cx.save();cx.translate(pt.x,pt.y);cx.rotate(t*1.4);cx.strokeStyle='#a855f7';cx.lineWidth=3;poly(0,0,18,6,0);cx.stroke();cx.rotate(-t*1.4);gt(l,0,4,'#c4b5fd',11);cx.restore()})}
for(const z of e.pools){cx.fillStyle='rgba(168,85,247,.18)';circ(z.x,z.y,z.r);cx.fill();cx.strokeStyle='rgba(192,132,252,.5)';cx.lineWidth=1.5;circ(z.x,z.y,z.r);cx.stroke()}
for(const cr of e.cry){cx.save();cx.translate(cr.x,cr.y);cx.fillStyle='#64748b';cx.beginPath();cx.moveTo(0,-13);cx.lineTo(10,0);cx.lineTo(0,13);cx.lineTo(-10,0);cx.closePath();cx.fill();cx.strokeStyle=GCOL[Math.min(12,cr.lvl)]||'#cbd5e1';cx.lineWidth=1.5;cx.stroke();cx.restore()}
for(const v of g.graves){if(v.floor!==g.floor||v.layer!==g.layer)continue;const pu=.5+Math.sin(t*3)*.5;
const beam=cx.createLinearGradient(v.x,v.y-90,v.x,v.y+10);beam.addColorStop(0,'rgba(52,211,153,0)');beam.addColorStop(1,'rgba(52,211,153,'+(.18+pu*.16)+')');cx.fillStyle=beam;cx.fillRect(v.x-13,v.y-90,26,100);
cx.save();cx.translate(v.x,v.y);cx.strokeStyle='rgba(52,211,153,'+(.4+pu*.4)+')';cx.lineWidth=2;cx.setLineDash([5,5]);circ(0,0,C.graveR);cx.stroke();cx.setLineDash([]);cx.fillStyle='#0f2a22';cx.fillRect(-11,-9,22,18);cx.strokeStyle='#34d399';cx.lineWidth=2;cx.strokeRect(-11,-9,22,18);gt('[F] СУМКА #'+v.vessel,0,-18,'#6ee7b7',9);cx.restore()}
loot(t);for(const b of e.beams){cx.strokeStyle=b.col;cx.globalAlpha=Math.max(0,b.life/.16);cx.lineWidth=2.5;cx.beginPath();cx.moveTo(b.x1,b.y1);cx.lineTo(b.x2,b.y2);cx.stroke();cx.globalAlpha=1}
mobs(t);motes(th.a);allies(t);player(t);
for(const b of e.shots){cx.fillStyle=b.crit?'#fde047':b.over?'#fb923c':b.col;circ(b.x,b.y,b.crit?6:4);cx.fill()}
for(const b of e.eshots){cx.fillStyle='#f43f5e';circ(b.x,b.y,5.5);cx.fill()}parts();vig(p.x,p.y,130,470,.86)},
mini(){if(g.screen==='title')return;if(!mini||!mini.isConnected){mini=document.getElementById('mini');if(!mini)return;mx=mini.getContext('2d')}
const w=mini.width,h=mini.height,sx=w/g.cols,sy=h/g.rows;mx.fillStyle='#04070e';mx.fillRect(0,0,w,h);
for(let r=0;r<g.rows;r++)for(let c=0;c<g.cols;c++){const tl=g.map[r][c];if(tl===1)continue;mx.fillStyle=tl===4?'#1b2740':tl===3?'#475569':tl===5?'#16233a':'#1e293b';mx.fillRect(c*sx,r*sy,sx+.5,sy+.5)}
if(g.screen==='hub'){for(const s of g.stations){mx.fillStyle=s.c;mx.fillRect(s.cx/C.tile*sx-3,s.cy/C.tile*sy-3,6,6)}}
else{mx.fillStyle='#a855f7';mx.beginPath();mx.arc(g.portal.x/C.tile*sx,g.portal.y/C.tile*sy,3.5,0,6.283);mx.fill();
for(const en of g.ents){mx.fillStyle=p.level>=en.lvl?'#fde047':'#64748b';mx.fillRect(en.x/C.tile*sx-3,en.y/C.tile*sy-3,6,6)}
if(g.screen==='dungeon'){mx.fillStyle='#fbbf24';mx.fillRect(g.desc.x/C.tile*sx-2.5,g.desc.y/C.tile*sy-2.5,5,5)}
for(const v of g.graves)if(v.floor===g.floor&&v.layer===g.layer){mx.fillStyle='#34d399';mx.fillRect(v.x/C.tile*sx-2.5,v.y/C.tile*sy-2.5,5,5)}
for(const a of e.anoms){mx.strokeStyle=a.type==='heat'?'#fb923c':'#c084fc';mx.lineWidth=1;mx.beginPath();mx.arc(a.x/C.tile*sx,a.y/C.tile*sy,a.r/C.tile*sx,0,6.283);mx.stroke()}
for(const m of e.mobs){mx.fillStyle=m.boss?'#f43f5e':m.charmT>0?'#f472b6':m.lvl>p.level?'#f59e0b':'#f43f5e';const s=m.boss?5:3;mx.fillRect(m.x/C.tile*sx-s/2,m.y/C.tile*sy-s/2,s,s)}}
for(const a of g.party)if(a.alive){mx.fillStyle=EL[a.el].c;mx.fillRect(a.x/C.tile*sx-2,a.y/C.tile*sy-2,4,4)}
mx.fillStyle='#22d3ee';mx.beginPath();mx.arc(p.x/C.tile*sx,p.y/C.tile*sy,3,0,6.283);mx.fill()}};})();
