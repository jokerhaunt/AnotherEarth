(()=>{
const{U,S,ROLES,EL,C}=CM,{g,p}=S;

// Member creation and validation
const Member=CM.Group={create:(data={})=>({...data,id:data.id||Math.random().toString(36).slice(2,8),kind:['player','bot','remote'].includes(data.kind)?data.kind:'bot',name:data.name||'Участник',role:data.role||'ranged',alive:data.alive!==false,hp:Number.isFinite(+data.hp)?+data.hp:1,maxHp:Number.isFinite(+data.maxHp)?+data.maxHp:1,x:Number.isFinite(+data.x)?+data.x:0,y:Number.isFinite(+data.y)?+data.y:0})};

// Initialize and normalize party
CM.Group.init=()=>{g.party=(g.party||[]).map(a=>Member.create({...a,kind:a.kind==='remote'?'remote':'bot'}))};

// Get all active members (player + alive party)
CM.Group.members=()=>[Member.create({id:'local',name:'Игрок',kind:'player',role:p.role,alive:p.hp>0,hp:p.hp,maxHp:p.maxHp,x:p.x,y:p.y}),...g.party.map(a=>Member.create(a))];

// Count alive party members (excluding player)
CM.Group.partyCount=()=>Math.min(4,g.party.filter(a=>a.alive).length);

// Calculate party bonuses for group
CM.Group.bonuses=()=>{
const bonuses={craft:0,dustMult:1,xpMult:1,clearMult:1,soloHp:1,soloAtk:1};
const alive=g.party.filter(a=>a.alive);
// Artisan bonus to crafting
if(p.role==='artisan')bonuses.craft+=p.chan*6;
if(alive.some(a=>a.role==='artisan'))bonuses.craft+=10;
// Role-based bonuses (can be expanded)
return bonuses;
};

// Place party members around player when entering a location
CM.Group.place=()=>g.party.forEach(a=>{if(a.alive&&a.kind!=='remote'){a.x=p.x+U.ri(-70,70);a.y=p.y+U.ri(-70,70);if(CM.W)CM.W.fixW(a)}});

// Check if party member needs to be placed
CM.Group.needsPlacement=()=>g.party.some(a=>a.alive&&a.kind!=='remote'&&(a.x===0||a.y===0));

// Get member by ID
CM.Group.getById=id=>g.party.find(a=>a.id===id);

// Check if member is alive
CM.Group.isAlive=id=>{const a=CM.Group.getById(id);return a?a.alive:false};

// Add member to party
CM.Group.add=data=>{if(g.party.length>=4)return false;const a=Member.create(data);g.party.push(a);CM.Save.write();return a};

// Remove member from party
CM.Group.remove=id=>{const i=g.party.findIndex(a=>a.id===id);if(i<0)return false;g.party.splice(i,1);CM.Save.write();return true};

// Check if party has specific role
CM.Group.hasRole=role=>g.party.some(a=>a.alive&&a.role===role)||p.role===role;

// Get total party level (for balancing)
CM.Group.totalLevel=()=>{const playerLevel=p.level;const partyLevels=g.party.filter(a=>a.alive).reduce((sum,a)=>sum+(a.level||1),0);return playerLevel+partyLevels};

// Entry/exit methods for group management
CM.Group.onEnter=location=>{CM.Group.place();};
CM.Group.onExit=location=>{if(location==='hub'||location==='term'){g.party.forEach(a=>{if(a.kind!=='remote'){a.x=0;a.y=0}})}};
})();
