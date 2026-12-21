/* Aether Circuit's content catalog. Runtime state lives in game.js. */
const CHARACTERS = [
  { id: 'mira', name: 'Mira Sol', title: 'The Dawnweaver', color: '#e5a84c', symbol: '☼', unlockCost: 0, startingDrawBonus: 1, passiveTrait: 'First Light — draw one extra card at the start of your first turn.', tagline: 'A patient flame still burns the world.', archetype: 'SPELLWEAVER', art: 'sun' },
  { id: 'kael', name: 'Kael Voss', title: 'The Ironbound', color: '#65a9ad', symbol: '◈', unlockCost: 0, startingDrawBonus: 0, passiveTrait: 'Battle Rhythm — the first Attack you play each turn deals +3 damage.', tagline: 'Every scar is a lesson in leverage.', archetype: 'WARDEN', art: 'iron' },
  { id: 'nyx', name: 'Nyx Aurel', title: 'The Veilrunner', color: '#ad82c9', symbol: '☾', unlockCost: 600, startingDrawBonus: 0, passiveTrait: 'Quiet Momentum — your first Skill each turn costs 1 less.', tagline: 'The unseen hand moves first.', archetype: 'TRICKSTER', art: 'veil' }
];

const CARD_CATALOG = [
  { id:'quick-cut', name:'Quick Cut', cost:1, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:70}], flavorText:'A clean opening. Nothing more.' },
  { id:'ember-shot', name:'Ember Shot', cost:1, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'status', status:'burn', amount:35, duration:2}], flavorText:'A spark can remember how to become a wildfire.' },
  { id:'guard-stance', name:'Guard Stance', cost:1, type:'Defense', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:90}], flavorText:'Let the storm spend itself.' },
  { id:'meditate', name:'Stillwater', cost:1, type:'Skill', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'heal', amount:45},{kind:'draw', amount:1}], flavorText:'Breathe in. The world can wait.' },
  { id:'heavy-blow', name:'Heavy Blow', cost:2, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:145}], flavorText:'The answer to an open guard.' },
  { id:'mirror-aegis', name:'Mirror Aegis', cost:2, type:'Defense', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:145},{kind:'status', status:'thorns', amount:30, duration:1}], flavorText:'Give every strike a second thought.' },
  { id:'surge', name:'Borrowed Spark', cost:1, type:'Skill', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'nextCost', amount:1},{kind:'draw', amount:1}], flavorText:"Spend tomorrow's courage today." },
  { id:'hex', name:'Wither Mark', cost:2, type:'Debuff', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'status', status:'vulnerable', amount:1, duration:2},{kind:'damage', amount:45}], flavorText:'A weakness given a name.' },
  { id:'arc-bolt', name:'Arc Bolt', cost:1, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:80}], flavorText:'Lightning never asks permission.' },
  { id:'rally', name:'Rallying Cry', cost:2, type:'Skill', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:55},{kind:'draw', amount:2}], flavorText:'One voice can steady a thousand hands.' },
  { id:'venom-thread', name:'Venom Thread', cost:1, type:'Debuff', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'status', status:'poison', amount:45, duration:3}], flavorText:'The slowest blade is often the surest.' },
  { id:'overclock', name:'Overclock', cost:2, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:0, effects:[{kind:'nextCost', amount:2}], flavorText:'Borrow against the impossible.' },
  { id:'siphon', name:'Siphon', cost:2, type:'Attack', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:95},{kind:'heal', amount:55}], flavorText:'Take back what the dark has taken.' },
  { id:'iron-wall', name:'Iron Wall', cost:2, type:'Defense', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:190}], flavorText:'There is no way through.' },
  { id:'flash-freeze', name:'Flash Freeze', cost:2, type:'Debuff', rarity:'Rare', targetType:'enemy', unlockCost:0, effects:[{kind:'status', status:'weakened', amount:1, duration:1},{kind:'damage', amount:65}], flavorText:'A moment stolen from the fight.' },
  { id:'second-wind', name:'Second Wind', cost:2, type:'Skill', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'heal', amount:115}], flavorText:'The body remembers how to rise.' },
  { id:'meteor', name:'Falling Star', cost:3, type:'Attack', rarity:'Rare', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:265}], flavorText:'Make a wish. Make it quick.' },
  { id:'time-lien', name:'Time Lien', cost:0, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:0, effects:[{kind:'nextCost', amount:1}], flavorText:'The future is always willing to negotiate.' },
  { id:'riposte', name:'Riposte', cost:1, type:'Attack', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'shield', amount:50}], flavorText:'A defense with excellent timing.' },
  { id:'sunder', name:'Sunder', cost:2, type:'Attack', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:105},{kind:'status', status:'vulnerable', amount:1, duration:1}], flavorText:'Find the fault line. Press.' },
  { id:'spark-chain', name:'Spark Chain', cost:2, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'damage', amount:55}], flavorText:'One spark calls another.' },
  { id:'fortify', name:'Fortify', cost:1, type:'Defense', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:65},{kind:'status', status:'fortify', amount:1, duration:2}], flavorText:'Hold fast through the next blow.' },
  { id:'soul-bloom', name:'Soul Bloom', cost:3, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:0, effects:[{kind:'heal', amount:160},{kind:'draw', amount:2}], flavorText:'Even ash has a season.' },
  { id:'null-field', name:'Null Field', cost:2, type:'Debuff', rarity:'Rare', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'status', status:'weakened', amount:1, duration:2}], flavorText:'Silence the shape of their next move.' },
  { id:'crescendo', name:'Crescendo', cost:2, type:'Attack', rarity:'Rare', targetType:'enemy', unlockCost:250, effects:[{kind:'damage', amount:95},{kind:'damage', amount:95}], flavorText:'A quiet beginning. A very loud end.' },
  { id:'sundering-light', name:'Sundering Light', cost:3, type:'Attack', rarity:'Rare', targetType:'enemy', unlockCost:300, effects:[{kind:'damage', amount:170},{kind:'status', status:'vulnerable', amount:1, duration:2}], flavorText:'Truth is a weapon with no dull edge.' },
  { id:'borrowed-hour', name:'Borrowed Hour', cost:1, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:250, effects:[{kind:'nextCost', amount:2},{kind:'heal', amount:35}], flavorText:'Just one more hour. Just one more turn.' },
  { id:'night-market', name:'Night Market', cost:2, type:'Skill', rarity:'Uncommon', targetType:'self', unlockCost:200, effects:[{kind:'draw', amount:2},{kind:'nextCost', amount:1}], flavorText:'A good deal always costs something.' }
];

const STATUS_INFO = {
  burn: { label:'Burn', icon:'♨', description:'Deals damage at the start of the affected player’s turn.' },
  poison: { label:'Poison', icon:'☠', description:'Deals damage at the start of the affected player’s turn.' },
  vulnerable: { label:'Vulnerable', icon:'⌁', description:'Incoming damage is increased by 25%.' },
  weakened: { label:'Weakened', icon:'◌', description:'Outgoing damage is reduced by 25%.' },
  fortify: { label:'Fortify', icon:'⬡', description:'Reduce incoming damage by 20%.' },
  thorns: { label:'Thorns', icon:'✧', description:'Reflect damage to your opponent when hit.' }
};

const STARTER_DECK = { 'quick-cut':2, 'ember-shot':2, 'guard-stance':2, 'meditate':2, 'heavy-blow':2, 'mirror-aegis':2, 'surge':2, 'hex':2, 'arc-bolt':2, 'rally':2 };
const CARD_BY_ID = Object.fromEntries(CARD_CATALOG.map(card => [card.id, card]));
