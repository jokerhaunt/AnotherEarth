(()=>{const CM=window.CM;
CM.EQUIP_SLOTS=[
{key:'helmet',type:'helmet',n:'ШЛЕМ'},
{key:'armor',type:'armor',n:'БРОНЯ'},
{key:'gloves',type:'gloves',n:'ПЕРЧАТКИ'},
{key:'boots',type:'boots',n:'БОТИНКИ'},
{key:'weapon',type:'weapon',n:'ОРУЖИЕ'},
{key:'shield',type:'shield',n:'ЩИТ'},
{key:'ring1',type:'ring',n:'КОЛЬЦО I'},
{key:'ring2',type:'ring',n:'КОЛЬЦО II'},
{key:'necklace',type:'necklace',n:'ЦЕПОЧКА'},
{key:'artifact',type:'artifact',n:'АРТЕФАКТ'}
];
CM.METALS=[
['bronze','Бронза','Бронзовый'],['tin','Олово','Оловянный'],['aluminum','Алюминий','Алюминиевый'],
['silver','Серебро','Серебряный'],['gold','Золото','Золотой'],['platinum','Платина','Платиновый'],
['mithril','Мифрил','Мифриловый'],['adamantite','Адамантит','Адамантитовый'],
['orichalcum','Орихалк','Орихалковый'],['aetherium','Эфирий','Эфирный'],
['voidsteel','Пустотная сталь','Пустотный'],['neutronium','Нейтроний','Нейтрониевый'],
['singularium','Сингулярный сплав','Сингулярный']
].map((m,i)=>({id:m[0],n:m[1],adj:m[2],level:i+1,mult:Math.pow(1.5,i)}));
CM.metalForFloor=f=>CM.METALS[Math.min(CM.METALS.length-1,Math.max(0,Math.floor(f)-1))];
CM.metalDropTableForStage=stage=>{
if(stage<=1)return[{id:'bronze',chance:55},{id:'tin',chance:35},{id:'aluminum',chance:10}];
if(stage===2)return[{id:'bronze',chance:10},{id:'tin',chance:35},{id:'aluminum',chance:45},{id:'silver',chance:10}];
const raw=[[stage-2,10],[stage-1,30],[stage,45],[stage+1,15]],weights={};
raw.forEach(([index,chance])=>{const metal=CM.METALS[Math.min(CM.METALS.length-1,Math.max(0,index))];weights[metal.id]=(weights[metal.id]||0)+chance});
return CM.METALS.filter(m=>weights[m.id]).map(m=>({id:m.id,chance:weights[m.id]}))
};
CM.metalDropTable=(screen,location=0,floor=1)=>{
if(screen==='field')return[{id:'bronze',chance:75},{id:'tin',chance:25}];
if(screen==='dungeon'){const start=CM.DG[location]?CM.DG[location].t:1;return CM.metalDropTableForStage(location+1+Math.floor(Math.max(0,floor-start)/2))}
if(screen==='stellar'){const start=CM.SN[location]?CM.SN[location].t:9;return CM.metalDropTableForStage(9+location+Math.floor(Math.max(0,floor-start)/2))}
return[];
};
CM.rollMetalDrop=(table,rareBonus=0,roll=Math.random()*100)=>{
const weighted=table.map(entry=>({...entry}));
if(weighted.length>1&&rareBonus>0){const common=weighted[0],rare=weighted[weighted.length-1],shift=Math.min(rareBonus,common.chance);common.chance-=shift;rare.chance+=shift}
let cursor=0;for(const entry of weighted){cursor+=entry.chance;if(roll<cursor)return entry.id}
return weighted.length?weighted[weighted.length-1].id:null
};
CM.zeroMetals=()=>CM.METALS.reduce((stock,m)=>(stock[m.id]=0,stock),{});
CM.START_RECIPES=['helmet_forged','armor_scrap','gloves_forged','boots_forged','weapon_forged','shield_forged','ring_forged','chain_forged'];
CM.blueprintKey=(id,metal)=>metal==='bronze'?id:id+'@'+metal;
CM.parseBlueprint=key=>{const parts=String(key||'').split('@'),id=parts[0],metal=parts[1]||'bronze';return CM.START_RECIPES.includes(id)&&CM.METALS.some(m=>m.id===metal)?{id,metal}:null};
CM.normalizeRecipes=recipes=>{const out=CM.START_RECIPES.slice();(Array.isArray(recipes)?recipes:[]).forEach(key=>{const bp=CM.parseBlueprint(key);if(!bp)return;const normalized=CM.blueprintKey(bp.id,bp.metal);if(!out.includes(normalized))out.push(normalized)});return out};
Object.assign(CM.ITEMS,{
armor_scrap:{...CM.ITEMS.armor_scrap,metalCost:4},
armor_carapace:{...CM.ITEMS.armor_carapace,metalCost:6},
armor_abyss:{...CM.ITEMS.armor_abyss,metalCost:8},
art_ember:{...CM.ITEMS.art_ember,s:'ring',metalCost:2},
art_vein:{...CM.ITEMS.art_vein,s:'ring',metalCost:2},
art_swift:{...CM.ITEMS.art_swift,s:'ring',metalCost:3},
art_colossus:{...CM.ITEMS.art_colossus,s:'necklace',metalCost:4},
art_hunter:{...CM.ITEMS.art_hunter,s:'necklace',metalCost:3},
helmet_forged:{n:'Кованый шлем',s:'helmet',i:'⛑',o:4,c:0,t:0,metalCost:3,b:{def:2,hp:8},d:'+2 защита, +8 HP',src:'стартовый чертёж'},
gloves_forged:{n:'Кованые перчатки',s:'gloves',i:'🧤',o:4,c:0,t:0,metalCost:2,b:{atk:2,crit:1},d:'+2 атака, +1% крит',src:'стартовый чертёж'},
boots_forged:{n:'Кованые ботинки',s:'boots',i:'🥾',o:4,c:0,t:0,metalCost:2,b:{agi:1,spd:5},d:'+1 ЛОВ, +5 скорость',src:'стартовый чертёж'},
weapon_forged:{n:'Кованое оружие',s:'weapon',i:'⚔️',o:6,c:0,t:0,metalCost:4,b:{atk:6,crit:1},d:'+6 атака, +1% крит',src:'стартовый чертёж'},
shield_forged:{n:'Кованый щит',s:'shield',i:'🛡',o:5,c:0,t:0,metalCost:4,b:{def:3,hp:12},d:'+3 защита, +12 HP',src:'стартовый чертёж'},
ring_forged:{n:'Кольцо кузнеца',s:'ring',i:'💍',o:3,c:0,t:0,metalCost:2,b:{str:1,spi:1,crit:1},d:'+1 СИЛА, +1 ДУХ, +1% крит',src:'стартовый чертёж'},
chain_forged:{n:'Цепочка кузнеца',s:'necklace',i:'📿',o:4,c:0,t:0,metalCost:3,b:{vit:1,mp:8,regen:1},d:'+1 ТЕЛО, +8 MP, +1 восстановление',src:'стартовый чертёж'}
});
CM.RELIC_ITEMS=['relic_worldheart','relic_starcompass','relic_phaseveil','relic_archivist','relic_singularity'];
Object.assign(CM.ITEMS,{
relic_worldheart:{n:'Сердце живой планеты',s:'artifact',i:'🌱',b:{hp:70,vit:2,regen:2},d:'+70 HP, +2 ТЕЛО, +2 восстановление'},
relic_starcompass:{n:'Компас звёздного охотника',s:'artifact',i:'🧭',b:{atk:12,crit:4,spd:12},d:'+12 атака, +4% крит, +12 скорость'},
relic_phaseveil:{n:'Плащ фазового странника',s:'artifact',i:'🌌',b:{agi:3,spd:24,def:5},d:'+3 ЛОВ, +24 скорость, +5 броня'},
relic_archivist:{n:'Печать древнего архива',s:'artifact',i:'🔮',b:{spi:3,mp:45,regen:4},d:'+3 ДУХ, +45 MP, +4 восстановление'},
relic_singularity:{n:'Осколок сингулярности',s:'artifact',i:'✴️',b:{str:4,atk:20,crit:6},d:'+4 СИЛА, +20 атака, +6% крит'}
});
CM.makeGear=()=>{const gear={stash:[],uid:1};CM.EQUIP_SLOTS.forEach(s=>gear[s.key]=null);return gear};
CM.normalizeGear=saved=>{const gear={...CM.makeGear(),...(saved||{}),stash:Array.isArray(saved&&saved.stash)?saved.stash:[]};
for(const legacy of ['a1','a2']){const uid=gear[legacy];if(uid!=null){const item=gear.stash.find(s=>s.uid===uid),def=item&&CM.ITEMS[item.id];
if(def){const slot=CM.EQUIP_SLOTS.find(s=>s.type===def.s&&gear[s.key]==null);if(slot)gear[slot.key]=uid}}delete gear[legacy]}
CM.EQUIP_SLOTS.forEach(s=>{if(typeof gear[s.key]==='undefined')gear[s.key]=null});gear.uid=Math.max(1,Number(gear.uid)||1);
gear.stash.forEach(item=>{if(item&&Number.isFinite(Number(item.uid)))gear.uid=Math.max(gear.uid,Number(item.uid)+1)});return gear};
})();
