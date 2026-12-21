/* Aether Circuit 콘텐츠 카탈로그. 전투 상태는 game.js에서 관리합니다. */
const CHARACTERS = [
  { id: 'mira', name: '미라 솔', title: '새벽의 직조자', color: '#e5a84c', symbol: '☼', unlockCost: 0, startingDrawBonus: 1, passiveTrait: '첫 번째 빛 — 첫 턴 시작 시 카드를 한 장 더 뽑습니다.', tagline: '인내하는 불꽃은 세상을 다시 밝힙니다.', archetype: '주문술사', art: 'sun' },
  { id: 'kael', name: '카엘 보스', title: '강철의 맹세', color: '#65a9ad', symbol: '◈', unlockCost: 0, startingDrawBonus: 0, passiveTrait: '전투의 박자 — 매 턴 처음 사용하는 공격 카드의 피해가 30 증가합니다.', tagline: '모든 상처는 힘을 다루는 법을 가르칩니다.', archetype: '수호자', art: 'iron' },
  { id: 'nyx', name: '닉스 아우렐', title: '장막을 달리는 자', color: '#ad82c9', symbol: '☾', unlockCost: 600, startingDrawBonus: 0, passiveTrait: '고요한 기세 — 매 턴 처음 사용하는 기술 카드의 비용이 1 감소합니다.', tagline: '보이지 않는 손이 먼저 움직입니다.', archetype: '책략가', art: 'veil' }
];

const CARD_CATALOG = [
  { id:'quick-cut', name:'재빠른 베기', cost:1, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:70}], flavorText:'빈틈을 노린 깔끔한 일격.' },
  { id:'ember-shot', name:'잿불 사격', cost:1, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'status', status:'burn', amount:35, duration:2}], flavorText:'작은 불씨도 들불이 될 수 있다.' },
  { id:'guard-stance', name:'수호 자세', cost:1, type:'Defense', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:90}], flavorText:'폭풍이 스스로 잦아들 때까지 버텨라.' },
  { id:'meditate', name:'고요한 물결', cost:1, type:'Skill', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'heal', amount:45},{kind:'draw', amount:1}], flavorText:'숨을 들이쉬어라. 세상은 기다려 줄 테니.' },
  { id:'heavy-blow', name:'묵직한 일격', cost:2, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:145}], flavorText:'열린 방어에는 강한 답을.' },
  { id:'mirror-aegis', name:'거울 방벽', cost:2, type:'Defense', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:145},{kind:'status', status:'thorns', amount:30, duration:1}], flavorText:'모든 공격이 되돌아올 수 있음을 알려라.' },
  { id:'surge', name:'빌려온 불꽃', cost:1, type:'Skill', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'nextCost', amount:1},{kind:'draw', amount:1}], flavorText:'내일의 용기를 오늘 끌어다 쓴다.' },
  { id:'hex', name:'쇠약의 낙인', cost:2, type:'Debuff', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'status', status:'vulnerable', amount:1, duration:2},{kind:'damage', amount:45}], flavorText:'약점에 이름을 새긴다.' },
  { id:'arc-bolt', name:'번개 화살', cost:1, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:80}], flavorText:'번개는 허락을 구하지 않는다.' },
  { id:'rally', name:'전장의 함성', cost:2, type:'Skill', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:55},{kind:'draw', amount:2}], flavorText:'하나의 목소리가 수천의 손을 움직인다.' },
  { id:'venom-thread', name:'맹독 실타래', cost:1, type:'Debuff', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'status', status:'poison', amount:45, duration:3}], flavorText:'가장 느린 칼날이 가장 확실할 때가 있다.' },
  { id:'overclock', name:'과부하', cost:2, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:0, effects:[{kind:'nextCost', amount:2}], flavorText:'불가능을 담보로 힘을 빌린다.' },
  { id:'siphon', name:'생명 흡수', cost:2, type:'Attack', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:95},{kind:'heal', amount:55}], flavorText:'어둠이 앗아간 것을 되찾는다.' },
  { id:'iron-wall', name:'철벽', cost:2, type:'Defense', rarity:'Common', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:190}], flavorText:'그 누구도 뚫고 지나갈 수 없다.' },
  { id:'flash-freeze', name:'순간 빙결', cost:2, type:'Debuff', rarity:'Rare', targetType:'enemy', unlockCost:0, effects:[{kind:'status', status:'weakened', amount:1, duration:1},{kind:'damage', amount:65}], flavorText:'전투의 한순간을 빼앗는다.' },
  { id:'second-wind', name:'새로운 활력', cost:2, type:'Skill', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'heal', amount:115}], flavorText:'몸은 다시 일어서는 법을 기억한다.' },
  { id:'meteor', name:'유성', cost:3, type:'Attack', rarity:'Rare', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:265}], flavorText:'소원을 빌어라. 시간은 많지 않다.' },
  { id:'time-lien', name:'시간의 차용', cost:0, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:0, effects:[{kind:'nextCost', amount:1}], flavorText:'미래는 언제나 협상할 준비가 되어 있다.' },
  { id:'riposte', name:'응수', cost:1, type:'Attack', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'shield', amount:50}], flavorText:'완벽한 타이밍의 방어이자 반격.' },
  { id:'sunder', name:'분쇄', cost:2, type:'Attack', rarity:'Uncommon', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:105},{kind:'status', status:'vulnerable', amount:1, duration:1}], flavorText:'균열을 찾아내고, 그곳을 내리쳐라.' },
  { id:'spark-chain', name:'연쇄 섬광', cost:2, type:'Attack', rarity:'Common', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'damage', amount:55}], flavorText:'불꽃 하나가 또 다른 불꽃을 부른다.' },
  { id:'fortify', name:'견고한 방비', cost:1, type:'Defense', rarity:'Uncommon', targetType:'self', unlockCost:0, effects:[{kind:'shield', amount:65},{kind:'status', status:'fortify', amount:1, duration:2}], flavorText:'다음 일격에도 흔들리지 마라.' },
  { id:'soul-bloom', name:'영혼의 개화', cost:3, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:0, effects:[{kind:'heal', amount:160},{kind:'draw', amount:2}], flavorText:'재에도 다시 꽃필 계절은 온다.' },
  { id:'null-field', name:'무효 영역', cost:2, type:'Debuff', rarity:'Rare', targetType:'enemy', unlockCost:0, effects:[{kind:'damage', amount:55},{kind:'status', status:'weakened', amount:1, duration:2}], flavorText:'상대의 다음 수를 침묵시킨다.' },
  { id:'crescendo', name:'절정', cost:2, type:'Attack', rarity:'Rare', targetType:'enemy', unlockCost:250, effects:[{kind:'damage', amount:95},{kind:'damage', amount:95}], flavorText:'고요하게 시작해, 요란하게 끝낸다.' },
  { id:'sundering-light', name:'균열의 빛', cost:3, type:'Attack', rarity:'Rare', targetType:'enemy', unlockCost:300, effects:[{kind:'damage', amount:170},{kind:'status', status:'vulnerable', amount:1, duration:2}], flavorText:'진실은 무뎌지지 않는 무기다.' },
  { id:'borrowed-hour', name:'빌려온 한 시간', cost:1, type:'Skill', rarity:'Rare', targetType:'self', unlockCost:250, effects:[{kind:'nextCost', amount:2},{kind:'heal', amount:35}], flavorText:'한 시간만 더. 한 턴만 더.' },
  { id:'night-market', name:'야시장', cost:2, type:'Skill', rarity:'Uncommon', targetType:'self', unlockCost:200, effects:[{kind:'draw', amount:2},{kind:'nextCost', amount:1}], flavorText:'좋은 거래에도 대가는 따르는 법.' }
];

const STATUS_INFO = {
  burn: { label:'화상', icon:'♨', description:'영향을 받는 플레이어의 턴 시작 시 피해를 줍니다.' },
  poison: { label:'중독', icon:'☠', description:'영향을 받는 플레이어의 턴 시작 시 피해를 줍니다.' },
  vulnerable: { label:'취약', icon:'⌁', description:'받는 피해가 25% 증가합니다.' },
  weakened: { label:'약화', icon:'◌', description:'주는 피해가 25% 감소합니다.' },
  fortify: { label:'강화', icon:'⬡', description:'받는 피해가 20% 감소합니다.' },
  thorns: { label:'가시', icon:'✧', description:'피격 시 상대에게 피해를 돌려줍니다.' }
};

const STARTER_DECK = { 'quick-cut':2, 'ember-shot':2, 'guard-stance':2, 'meditate':2, 'heavy-blow':2, 'mirror-aegis':2, 'surge':2, 'hex':2, 'arc-bolt':2, 'rally':2 };
const CARD_BY_ID = Object.fromEntries(CARD_CATALOG.map(card => [card.id, card]));
