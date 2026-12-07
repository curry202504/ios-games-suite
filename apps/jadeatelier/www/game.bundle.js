/* 《一刀见青》 v1.0.0 iOS / Web 构建产物 */
(function() {
'use strict';
const __factories = {
  "config/constants.js": function(exports, __require) {
/**
 * 《一刀见青》核心世界观、翡翠场口、种水色级、人物与经济常量
 */

const COMPLIANCE = {
  healthNoticeTitle: '工坊公约',
  healthNoticeLines: [
    '匠心研玉，细察种水。',
    '理性品鉴，珍爱文化。',
  ],
  minSplashMs: 0,
  ageNoticeTitle: '适龄提示（12+）',
  ageNoticeBody: [
    '1. 本应用是一款古玩翡翠鉴赏与模拟经营类休闲作品，适用于年满 12 周岁及以上的用户，建议未成年人在家长监护下使用。',
    '2. 本应用仅使用纯虚拟货币“玉币”体验原石鉴定、切石、雕刻与铺面经营，不涉及任何现实货币充值、兑换或真实交易行为。',
    '3. 画面采用宋韵宣纸国风，不含血腥、暴力或低俗内容，倡导理性思考与传统玉雕审美。',
  ],
  privacyTitle: '用户隐私保护指引',
  privacyBody: [
    '欢迎体验《一刀见青》。我们仅在您的设备本地保存游戏存档（资金、博古架藏品与百玉图鉴进度），不会主动收集您的真实姓名、手机号或地理位置等敏感信息。',
    '所有原石鉴赏与工坊功能均在本地离线运行，不含第三方追踪组件。',
  ],
};

const DESIGN = {
  width: 390,
  height: 844,
  palette: {
    paperBg: '#F4EFE4',
    paperLight: '#FAF6EE',
    paperWarm: '#EAE1D0',
    celadon: '#E3EBE4',
    celadonDeep: '#C7D6CB',
    woodDark: '#2E211B',
    woodMid: '#433026',
    woodLight: '#5C4335',
    ink: '#1E2421',
    inkSoft: '#4E5852',
    inkMuted: '#7F8680',
    bronze: '#B58D4C',
    bronzeLight: '#D8B77C',
    bronzeDark: '#7C5D2B',
    vermilion: '#C2392B',
    vermilionDark: '#8F2419',
    jadeBright: '#13A867',
    jadeImperial: '#067D4B',
    jadePale: '#88C9AE',
    violet: '#8B5EC4',
    amber: '#D48A2A',
    danger: '#B8332A',
    cream: '#FFFDF8',
  },
};

/** 经济与三日交租曲线：前期紧迫，中期靠眼力与博古架滚动，第 15 天冲击玉王标王 */
const ECONOMY = {
  startCash: 3600,
  roundsPerDay: 3,
  rentIntervalDays: 3,
  rentSchedule: [
    { day: 3, amount: 4600, title: '第一期铺租 · 青瓦小轩' },
    { day: 6, amount: 12500, title: '第二期铺租 · 瑞丽老街' },
    { day: 9, amount: 31000, title: '第三期铺租 · 玉器南市' },
    { day: 12, amount: 68000, title: '第四期铺租 · 翠微阁主' },
    { day: 15, amount: 145000, title: '终局公盘 · 玉王标王' },
  ],
  maxShelfSlots: 6,
  flashlightMaxBattery: 100,
  flashlightDrainPerSec: 22,
  maxWindowRevealsBonusArea: 0.38,
  emergencyLoanAmountByCycle: [2800, 7500, 18000, 42000, 95000],
};

/** 6 大真实翡翠场口配置 */
const QUARRIES = [
  {
    id: 'moxisha',
    name: '莫西沙',
    tag: '种老起冰',
    crustType: 'cement',
    crustColors: ['#8C8A82', '#706E67', '#A4A198'],
    unlockDay: 1,
    minPrice: 900,
    maxPrice: 4800,
    speciesBias: 0.62,    // 容易出高冰/玻璃种
    colorBias: 0.42,      // 色偏清雅晴水/飘花
    crackRisk: 0.28,
    fakeRisk: 0.08,
    hint: '水泥灰砂皮，脱砂处打灯水头极长，常出冰种飘花。',
  },
  {
    id: 'muna',
    name: '木那老坑',
    tag: '点点雪花',
    crustType: 'white_salt',
    crustColors: ['#B9B09E', '#978D7B', '#CEC6B5'],
    unlockDay: 1,
    minPrice: 1200,
    maxPrice: 7200,
    speciesBias: 0.56,
    colorBias: 0.64,      // 容易爆满绿/阳绿/春带彩
    crackRisk: 0.32,
    fakeRisk: 0.11,
    hint: '白盐砂皮壳，海天一色点点雪花棉，一刀常爆阳绿满色。',
  },
  {
    id: 'houjiang',
    name: '后江小料',
    tag: '翻种翻色',
    crustType: 'wax_gray',
    crustColors: ['#697367', '#50594E', '#838E80'],
    unlockDay: 1,
    minPrice: 650,
    maxPrice: 3200,
    speciesBias: 0.52,
    colorBias: 0.58,
    crackRisk: 0.22,      // 料小裂少，适合新手稳健翻身
    fakeRisk: 0.06,
    hint: '灰绿蜡壳小料，个头虽小却极易切出佳翠，最稳的起步料。',
  },
  {
    id: 'huika',
    name: '会卡青蛙皮',
    tag: '一刀天堂',
    crustType: 'frog_green',
    crustColors: ['#5E6B52', '#47533D', '#768468'],
    unlockDay: 2,
    minPrice: 1500,
    maxPrice: 9800,
    speciesBias: 0.50,
    colorBias: 0.68,
    crackRisk: 0.52,      // 高裂风险，高回报！
    fakeRisk: 0.14,
    hint: '蜡质青蛙皮，水头极好但裂多如麻，落刀避裂可成大器！',
  },
  {
    id: 'damakan',
    name: '大马坎水石',
    tag: '红黄雾彩',
    crustType: 'amber_mist',
    crustColors: ['#A97A4B', '#845B34', '#C49563'],
    unlockDay: 3,
    minPrice: 1800,
    maxPrice: 12500,
    speciesBias: 0.58,
    colorBias: 0.62,
    crackRisk: 0.26,
    fakeRisk: 0.12,
    hint: '半山半水黄红皮壳，常出红翡黄雾双彩巧雕料。',
  },
  {
    id: 'heiwusha',
    name: '老坑黑乌砂',
    tag: '帝王绿王',
    crustType: 'black_sand',
    crustColors: ['#3A3B3D', '#252729', '#525558'],
    unlockDay: 4,
    minPrice: 3200,
    maxPrice: 28000,
    speciesBias: 0.72,
    colorBias: 0.78,      // 帝王绿最高产，也最容易切出黑藓狗屎底
    crackRisk: 0.44,
    fakeRisk: 0.18,
    hint: '乌黑翻砂老皮，最易出极品帝王绿，也需谨防乌鸡黑藓纹。',
  },
];

/** 种水等级（透明度 + 晶体细腻度） */
const JADE_SPECIES = [
  { id: 'brick', name: '砖头狗屎底', tier: 0, mult: 0.12, translucency: 0.08, grain: 0.95, luster: 0.15 },
  { id: 'dou',   name: '粗豆种',     tier: 1, mult: 0.55, translucency: 0.24, grain: 0.72, luster: 0.32 },
  { id: 'nuo',   name: '细糯种',     tier: 2, mult: 1.15, translucency: 0.44, grain: 0.42, luster: 0.52 },
  { id: 'nuobing', name: '糯冰种',   tier: 3, mult: 2.15, translucency: 0.64, grain: 0.24, luster: 0.72 },
  { id: 'bing',  name: '高冰种',     tier: 4, mult: 4.10, translucency: 0.84, grain: 0.10, luster: 0.90 },
  { id: 'boli',  name: '极品玻璃种', tier: 5, mult: 8.20, translucency: 0.97, grain: 0.03, luster: 1.00 },
];

/** 翡翠色系（影响视觉色板与溢价） */
const JADE_COLORS = [
  {
    id: 'gray_dead', name: '灰闷死底', tier: 0, mult: 0.30,
    base: '#84867E', vein: '#5D5F58', glow: '#A7ABA2', deep: '#454842',
  },
  {
    id: 'oil_green', name: '油青底', tier: 1, mult: 0.78,
    base: '#6C8478', vein: '#445C52', glow: '#98B2A5', deep: '#2D4139',
  },
  {
    id: 'white_ice', name: '白月光', tier: 2, mult: 1.18,
    base: '#DCE8E2', vein: '#B7CFC3', glow: '#F5FBF8', deep: '#8CA89B',
  },
  {
    id: 'qing_shui', name: '天空晴水', tier: 3, mult: 1.75,
    base: '#7ECBB6', vein: '#3CA58E', glow: '#B8EFE0', deep: '#217865',
  },
  {
    id: 'red_fei', name: '鸡冠红翡', tier: 3, mult: 2.05,
    base: '#CF6F3E', vein: '#9D3B1D', glow: '#F0AE79', deep: '#6E2311',
  },
  {
    id: 'violet_spring', name: '春带彩', tier: 4, mult: 2.85,
    base: '#9B75CC', vein: '#1AA366', glow: '#D4BCF2', deep: '#5B3A8A',
    dualGreen: true,
  },
  {
    id: 'yang_green', name: '正阳绿', tier: 4, mult: 3.45,
    base: '#28BA72', vein: '#0D864B', glow: '#7EEBB3', deep: '#075830',
  },
  {
    id: 'imperial_green', name: '帝王满绿', tier: 5, mult: 6.40,
    base: '#0CA65D', vein: '#036D3B', glow: '#5FF2AA', deep: '#024525',
  },
];

/** 3 位性格迥异的货主（影响砍价底线与暴躁度） */
const STALL_MASTERS = [
  {
    id: 'awang',
    name: '老缅阿旺',
    title: '源头矿商',
    avatarColor: '#4A5B4C',
    robeColor: '#7A593B',
    skinColor: '#D4A582',
    patience: 3,
    discountFloor: 0.72,  // 最多能砍到 72 折
    greed: 0.95,
    quotes: {
      intro: '老哥，刚从矿口背出来的生货，打灯自己瞧！',
      accept: '行行行，交个朋友，这价拿走切出佳料记得请喝茶！',
      annoyed: '哎哟喂，这价连运费都不够，再往死里砍我收摊了！',
      walked: '不卖了不卖了，留着我自己切！',
    },
  },
  {
    id: 'bailan',
    name: '白岚掌柜',
    title: '公盘女当家',
    avatarColor: '#364A57',
    robeColor: '#2D4F49',
    skinColor: '#F0CFB8',
    patience: 2,
    discountFloor: 0.80,
    greed: 1.08,
    quotes: {
      intro: '我这儿只挑熟客货，好料不怕细照，明码实价。',
      accept: '先生眼力毒辣，这口价我认了。',
      annoyed: '公盘规矩，乱还价可就失了体面。',
      walked: '看来今日无缘，这块料我另寻买主。',
    },
  },
  {
    id: 'masan',
    name: '老油条马三',
    title: '夜市游商',
    avatarColor: '#5B4036',
    robeColor: '#6E352C',
    skinColor: '#DDA984',
    patience: 4,
    discountFloor: 0.58,  // 喊价虚高但能狠狠腰斩！同时假皮率偏高
    greed: 1.24,
    quotes: {
      intro: '嘘！偷渡出来的老坑帝王料，错过拍断大腿！',
      accept: '算你狠！血亏割肉让给你了！',
      annoyed: '哥们别拿大刀宰人呀，加一口！',
      walked: '切，识货的人多着呢，拜拜！',
    },
  },
];

/** 4 位柜台围观买家（开窗与切石后的品相评估出价） */
const BUYERS = [
  {
    id: 'shen',
    name: '沈茶痴',
    role: '稳健茶商',
    coat: '#5E6E58',
    accent: '#C9B182',
    hypeBias: 1.02,      // 出价平实，不压价也不盲追
    riskAppetite: 0.45,
    favoriteColor: 'qing_shui',
    quotes: {
      windowGreen: '这窗见绿清亮，我给个实在价！',
      windowGood: '水头润透，带窗我诚心收了。',
      windowWeak: '底子偏淡有棉，小收一块吧。',
      cutJackpot: '绝世好水头！老茶客甘拜下风！',
      cutWin: '底子干净水润，这明料我收了！',
      cutFlop: '哎，变种了……勉强收做边角料。',
    },
  },
  {
    id: 'jin',
    name: '金百万',
    role: '豪横藏家',
    coat: '#7B3429',
    accent: '#E2B85B',
    hypeBias: 1.28,      // 极度迷信「漂亮小天窗」，容易出天价接盘！
    riskAppetite: 0.90,
    favoriteColor: 'yang_green',
    quotes: {
      windowGreen: '满绿小天窗！别切直接卖我！',
      windowGood: '这冰感真透！我加价收带窗料！',
      windowWeak: '没见啥绿啊，给个友情价吧。',
      cutJackpot: '极品出翠！！出高价我也要收藏！',
      cutWin: '切得不错！这明料我爽快收了！',
      cutFlop: '原石平平啦？哈哈给个茶水钱收走！',
    },
  },
  {
    id: 'chen',
    name: '毒眼陈',
    role: '老行家',
    coat: '#343D44',
    accent: '#8FA3A8',
    hypeBias: 0.88,      // 最能识破假皮和暗裂，但切出真极品给价极其硬核
    riskAppetite: 0.30,
    favoriteColor: 'imperial_green',
    quotes: {
      windowGreen: '色虽正水深着，给你行内稳价。',
      windowGood: '种老肉细，可给个公道行价。',
      windowWeak: '裂进肉带胶味，劝你早点脱手。',
      cutJackpot: '老夫服了！真高货，绝不亏待！',
      cutWin: '品相扎实无大裂，按行价收了。',
      cutFlop: '早说皮壳有猫腻，砖头价收吧。',
    },
  },
  {
    id: 'su',
    name: '苏阁主',
    role: '翠微阁主',
    coat: '#4A3A63',
    accent: '#D5B5E8',
    hypeBias: 1.18,
    riskAppetite: 0.65,
    favoriteColor: 'violet_spring',
    quotes: {
      windowGreen: '一抹青翠可人，翠微阁愿重收！',
      windowGood: '玉质温润雅致，阁里正缺此料。',
      windowWeak: '品相尚可，若出镯位再谈高价。',
      cutJackpot: '绝世镇馆奇珍！务必留给翠微阁！',
      cutWin: '雅物难得，翠微阁诚意收藏。',
      cutFlop: '可惜了这皮壳，留作标本吧。',
    },
  },
];

/** 6 款传世精雕样式 */
const CARVINGS = [
  {
    id: 'bangle',
    name: '满润平安镯',
    desc: '最挑无裂手镯位，一旦成镯身价翻倍！',
    needBracelet: true,
    costRatio: 0.16,
    minMult: 1.48,
    maxMult: 1.92,
    shelfBonus: 0.10,
  },
  {
    id: 'guanyin',
    name: '莲台观音牌',
    desc: '取净面大料精雕，藏家追捧的礼佛重器。',
    needBracelet: false,
    costRatio: 0.14,
    minMult: 1.28,
    maxMult: 1.56,
    shelfBonus: 0.08,
  },
  {
    id: 'bi_disc',
    name: '螭龙平安璧',
    desc: '仿古宋式玉璧，大气端庄，极配晴水与阳绿。',
    needBracelet: false,
    costRatio: 0.14,
    minMult: 1.32,
    maxMult: 1.62,
    shelfBonus: 0.09,
  },
  {
    id: 'gourd',
    name: '巧色福禄瓜',
    desc: '善避暗裂借色巧雕，有裂料也能化腐朽为神奇！',
    needBracelet: false,
    costRatio: 0.11,
    minMult: 1.20,
    maxMult: 1.44,
    crackMitigation: 0.5,
    shelfBonus: 0.06,
  },
  {
    id: 'cicada',
    name: '汉八刀玉蝉',
    desc: '古雅书房镇纸，小料出精品，受文人墨客青睐。',
    needBracelet: false,
    costRatio: 0.10,
    minMult: 1.18,
    maxMult: 1.38,
    shelfBonus: 0.05,
  },
  {
    id: 'seal',
    name: '瑞兽传世玺',
    desc: '唯有极品高冰/玻璃大料方配雕琢的镇店神品！',
    needBracelet: false,
    minSpeciesTier: 4,
    costRatio: 0.18,
    minMult: 1.62,
    maxMult: 2.12,
    shelfBonus: 0.12,
  },
];

/** 每日行内风云事件 */
const DAILY_EVENTS = [
  {
    id: 'calm_market',
    title: '瑞丽晴日 · 太平早市',
    desc: '今日行市平稳，各场口新货齐备，全凭掌眼功力。',
    effect: { offerMult: 1.0, fakeBonus: 0, speciesBonus: 0 },
  },
  {
    id: 'spring_order',
    title: '翠微急单 · 重金求春彩',
    desc: '苏阁主急收春带彩或红翡，今日该色系品相估价 +45%！',
    effect: { offerMult: 1.0, specialColor: 'violet_spring', specialMult: 1.45, fakeBonus: 0 },
  },
  {
    id: 'fake_wave',
    title: '风声鹤唳 · 假皮流窜',
    desc: '外地游商混入一批贴皮注胶B货，务必仔细打灯查接缝！',
    effect: { offerMult: 1.08, fakeBonus: 0.22, speciesBonus: 0 },
  },
  {
    id: 'mine_boom',
    title: '木那出大货 · 行情沸腾',
    desc: '矿区连出高冰满绿，围观金主情绪亢奋，带窗出价 +24%！',
    effect: { offerMult: 1.05, windowOfferMult: 1.24, speciesBonus: 0.12 },
  },
  {
    id: 'craft_fair',
    title: '江南玉雕雅集',
    desc: '名家齐聚鉴宝，今日精雕成品溢价额外 +28%！',
    effect: { offerMult: 1.0, carveBonus: 0.28, fakeBonus: -0.05 },
  },
  {
    id: 'collector_rush',
    title: '港商扫货 · 阳绿告急',
    desc: '大买家满城寻正阳绿/帝王绿，切出绿色明料溢价 +35%！',
    effect: { offerMult: 1.05, specialColor: 'yang_green', specialMult: 1.35, fakeBonus: 0 },
  },
];

/** 5 阶铺面实景进阶体系（每缴清 1 期 3 日铺租自动晋升，每阶永久 +3% 口碑出价加成） */
const SHOP_RANKS = [
  { level: 1, title: 'Lv.1 青瓦小摊', shortName: '青瓦小摊', offerBonus: 0.00, color: '#8DA399' },
  { level: 2, title: 'Lv.2 瑞丽老街铺', shortName: '瑞丽老街铺', offerBonus: 0.03, color: '#58B98E' },
  { level: 3, title: 'Lv.3 玉器南市行', shortName: '玉器南市行', offerBonus: 0.06, color: '#2AC882' },
  { level: 4, title: 'Lv.4 翠微雅阁', shortName: '翠微雅阁', offerBonus: 0.09, color: '#E8BC66' },
  { level: 5, title: 'Lv.5 公盘玉王府', shortName: '公盘玉王府', offerBonus: 0.12, color: '#F26B5B' },
];

/** 8 大鉴宝成就称号系统（跨局永久持久化，同步更新掌柜称号至玉王榜与战报海报） */
const ACHIEVEMENTS = [
  { id: 'first_green',     name: '初刀见青', desc: '首次一刀切出初翠/满翠真玉', rank: 1 },
  { id: 'eagle_eye',       name: '火眼金睛', desc: '打灯或开窗识破贴皮假料', rank: 2 },
  { id: 'divine_bangle',   name: '神仙保镯', desc: '落刀保全完整手镯位或雕成平安镯', rank: 3 },
  { id: 'imperial_legacy', name: '帝王传世', desc: '亲手切出帝王满绿或极品玻璃种', rank: 4 },
  { id: 'tycoon_100k',     name: '十万大掌柜', desc: '生涯最高持有玉币突破 ¥100,000', rank: 5 },
  { id: 'full_shelf',      name: '翠微满架', desc: '镇店博古架同时陈列满 6 件珍品', rank: 6 },
  { id: 'compendium_master', name: '百玉藏家', desc: '百玉图鉴累计收录达 12 种翡翠', rank: 7 },
  { id: 'jade_king',       name: '公盘玉王', desc: '缴清十五日公盘标金荣登玉王', rank: 8 },
];

exports.COMPLIANCE = COMPLIANCE;
exports.DESIGN = DESIGN;
exports.ECONOMY = ECONOMY;
exports.QUARRIES = QUARRIES;
exports.JADE_SPECIES = JADE_SPECIES;
exports.JADE_COLORS = JADE_COLORS;
exports.STALL_MASTERS = STALL_MASTERS;
exports.BUYERS = BUYERS;
exports.CARVINGS = CARVINGS;
exports.DAILY_EVENTS = DAILY_EVENTS;
exports.SHOP_RANKS = SHOP_RANKS;
exports.ACHIEVEMENTS = ACHIEVEMENTS;
  },
  "core/prng.js": function(exports, __require) {
/**
 * 确定性伪随机数与同款原石挑战码编解码（保证好友输入相同 QING-XXXX 切到一模一样的原石！）
 */

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPRNG(seedInput) {
  let a = typeof seedInput === 'number' ? (seedInput >>> 0) : hashString(String(seedInput));
  if (a === 0) a = 0x6D2B79F5;
  return {
    next() {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    range(min, max) {
      return min + this.next() * (max - min);
    },
    int(min, max) {
      return Math.floor(this.range(min, max + 1));
    },
    pick(arr) {
      return arr[Math.floor(this.next() * arr.length)];
    },
    chance(p) {
      return this.next() < p;
    },
  };
}

/** 轻量 2D 平滑值噪声与分形布朗运动（fBM），用于程序化风化皮壳与翡翠玉脉 */
function createNoise2D(seed) {
  const s = (typeof seed === 'number' ? seed : hashString(String(seed))) >>> 0;
  function hash2(ix, iy) {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(s, 1442695041);
    n = (n ^ (n >>> 13)) >>> 0;
    n = Math.imul(n, 1274126177) >>> 0;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }
  function valueNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = smoothstep(x - ix);
    const fy = smoothstep(y - iy);
    const v00 = hash2(ix, iy);
    const v10 = hash2(ix + 1, iy);
    const v01 = hash2(ix, iy + 1);
    const v11 = hash2(ix + 1, iy + 1);
    const vx0 = v00 + (v10 - v00) * fx;
    const vx1 = v01 + (v11 - v01) * fx;
    return vx0 + (vx1 - vx0) * fy;
  }
  function fbm(x, y, octaves = 4) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += valueNoise(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.03;
    }
    return sum / norm;
  }
  return { valueNoise, fbm };
}

const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

/** 生成短小好记的挑战码，例如 QING-7K4M9A */
function encodeStoneSeed(quarryIdx, day, rawSeed) {
  const qChar = CODE_ALPHABET[quarryIdx % CODE_ALPHABET.length];
  const dChar = CODE_ALPHABET[Math.min(day, CODE_ALPHABET.length - 1)];
  let v = (rawSeed >>> 0) % (32 * 32 * 32 * 32);
  let tail = '';
  for (let i = 0; i < 4; i++) {
    tail = CODE_ALPHABET[v % 32] + tail;
    v = Math.floor(v / 32);
  }
  return `QING-${qChar}${dChar}${tail}`;
}

/** 解析用户输入的挑战码，非法输入返回 null */
function parseStoneSeed(input) {
  if (!input || typeof input !== 'string') return null;
  let decoded = input;
  try {
    decoded = decodeURIComponent(input);
  } catch (_) {
    decoded = input;
  }
  const cleaned = decoded.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const match = cleaned.match(/^(?:QING-)?([2-9A-HJ-NP-Z]{6})$/);
  if (!match) return null;
  const body = match[1];
  const quarryIdx = CODE_ALPHABET.indexOf(body[0]);
  const day = Math.max(1, CODE_ALPHABET.indexOf(body[1]));
  let rawSeed = 0;
  for (let i = 2; i < 6; i++) {
    const idx = CODE_ALPHABET.indexOf(body[i]);
    if (idx < 0) return null;
    rawSeed = rawSeed * 32 + idx;
  }
  return {
    code: `QING-${body}`,
    quarryIdx,
    day,
    rawSeed,
  };
}

exports.hashString = hashString;
exports.createPRNG = createPRNG;
exports.createNoise2D = createNoise2D;
exports.encodeStoneSeed = encodeStoneSeed;
exports.parseStoneSeed = parseStoneSeed;
  },
  "core/jadeGenerator.js": function(exports, __require) {
/**
 * 翡翠原石程序化生成器（物理空间一致：手电打灯 / 磨皮开窗 / 划线切割共用同一块 48x48 玉肉数据场）
 */
const { QUARRIES, JADE_SPECIES, JADE_COLORS, STALL_MASTERS } = __require("config/constants.js");
const { createPRNG, createNoise2D, encodeStoneSeed } = __require("core/prng.js");

const FIELD_SIZE = 48;

/** 判断点 (x, y) 是否在多边形内（射线法） */
function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect = ((yi > y) !== (yj > y)) &&
      (x < ((xj - xi) * (y - yi)) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

/** 点到线段的最小距离 */
function distPointToSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const lenSq = vx * vx + vy * vy;
  if (lenSq < 1e-9) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function generateContour(rng) {
  const count = 22;
  const aspectX = rng.range(0.82, 0.96);
  const aspectY = rng.range(0.76, 0.94);
  const phase1 = rng.range(0, Math.PI * 2);
  const phase2 = rng.range(0, Math.PI * 2);
  const phase3 = rng.range(0, Math.PI * 2);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const rMod =
      0.84 +
      0.09 * Math.sin(angle * 2 + phase1) +
      0.06 * Math.cos(angle * 3 + phase2) +
      0.04 * Math.sin(angle * 5 + phase3) +
      rng.range(-0.025, 0.025);
    pts.push({
      x: Math.cos(angle) * rMod * aspectX,
      y: Math.sin(angle) * rMod * aspectY,
    });
  }
  return pts;
}

/** 根据场口与种子生成一颗物理完全确定性的原石（同款挑战码 100% 复现同一块石头） */
function generateStone({
  day = 1,
  quarryId = null,
  rawSeed = null,
  tierHint = 'normal',
  forcedFake = null,
  masterIdx = null,
} = {}) {
  const effectiveDay = Math.max(1, Math.floor(day || 1));
  const seedDay = Math.min(31, effectiveDay);
  const seedMod = 32 * 32 * 32 * 32;
  const unlocked = QUARRIES.filter((q) => q.unlockDay <= effectiveDay);
  const seedNum = rawSeed != null
    ? ((rawSeed >>> 0) % seedMod)
    : Math.floor(Math.random() * seedMod);
  const preRng = createPRNG(seedNum ^ (seedDay * 2654435761));
  const quarry = quarryId
    ? (QUARRIES.find((q) => q.id === quarryId) || unlocked[0])
    : preRng.pick(unlocked);
  const quarryIdx = QUARRIES.indexOf(quarry);
  const seedCode = encodeStoneSeed(quarryIdx, seedDay, seedNum);

  const rng = createPRNG(seedCode);
  const noise = createNoise2D(seedCode);
  const contour = generateContour(rng);

  // 始终从确定性流抽取默认货主，确保 masterIdx 覆盖不会导致后续 PRNG 错位！
  const defaultMaster = rng.pick(STALL_MASTERS);
  const master = masterIdx != null
    ? STALL_MASTERS[masterIdx % STALL_MASTERS.length]
    : (tierHint === 'night' ? STALL_MASTERS[1] : defaultMaster);

  // 决定是否为“贴皮假料 / 靠皮绿骗局”（纯由 seedCode 决定）
  const fakeRoll = rng.next();
  const isFakeCrust = forcedFake !== null
    ? Boolean(forcedFake)
    : (seedDay >= 2 && fakeRoll < Math.max(0.05, quarry.fakeRisk + 0.03));

  const dayScale = 1 + (effectiveDay - 1) * 0.32 + Math.pow(Math.max(0, effectiveDay - 3), 1.38) * 0.17;
  const weightKg = Number(rng.range(0.75, 5.8).toFixed(2));
  const priceNoise = rng.range(0.62, 1.34);

  // 决定真实种水与真实色系（纯确定性）
  const speciesRollBase = rng.next() * 0.68 + quarry.speciesBias * 0.32;
  let speciesIdx;
  if (isFakeCrust) {
    speciesIdx = rng.chance(0.75) ? 0 : 1; // 假皮里面几乎必是砖头或粗豆
  } else if (speciesRollBase < 0.28) speciesIdx = 0;      // 砖头狗屎底
  else if (speciesRollBase < 0.50) speciesIdx = 1;        // 粗豆种
  else if (speciesRollBase < 0.71) speciesIdx = 2;        // 细糯种
  else if (speciesRollBase < 0.855) speciesIdx = 3;       // 糯冰种
  else if (speciesRollBase < 0.948) speciesIdx = 4;       // 高冰种
  else speciesIdx = 5;                                    // 极品玻璃种

  const colorRoll = rng.next() * 0.66 + quarry.colorBias * 0.34;
  let colorIdx;
  if (isFakeCrust) {
    colorIdx = rng.chance(0.7) ? 0 : 1;
  } else if (speciesIdx === 0) {
    colorIdx = rng.chance(0.76) ? 0 : 1;
  } else if (colorRoll < 0.24) colorIdx = 0;              // 灰闷死底
  else if (colorRoll < 0.43) colorIdx = 1;                // 油青
  else if (colorRoll < 0.59) colorIdx = 2;                // 白月光
  else if (colorRoll < 0.73) colorIdx = 3;                // 天空晴水
  else if (colorRoll < 0.82) colorIdx = quarry.id === 'damakan' ? 4 : 3; // 红翡或晴水
  else if (colorRoll < 0.90) colorIdx = 5;                // 春带彩
  else if (colorRoll < 0.968) colorIdx = 6;               // 正阳绿
  else colorIdx = 7;                                      // 帝王满绿

  // 大马坎更容易出红翡
  const damakanRedRoll = rng.next();
  if (!isFakeCrust && quarry.id === 'damakan' && speciesIdx >= 2 && damakanRedRoll < 0.35) {
    colorIdx = 4;
  }

  const species = JADE_SPECIES[speciesIdx];
  const jadeColor = JADE_COLORS[colorIdx];

  // 真实矿口喊价：货主仅凭场口、料重与皮壳卖相估算，看不穿内部真实种水（所以打灯掌眼才真正赚大钱！）
  const baseQuarryMid = quarry.minPrice + (quarry.maxPrice - quarry.minPrice) * (0.16 + (weightKg / 5.8) * 0.48);
  const surfaceHype = isFakeCrust ? 1.15 : (colorIdx >= 4 ? 1.10 : 0.96);
  const askingPrice = Math.max(
    450,
    Math.round((baseQuarryMid * 0.64 * surfaceHype * priceNoise * dayScale * defaultMaster.greed) / 50) * 50
  );

  // 生成内部大裂与细裂线段
  const crackCount = isFakeCrust
    ? rng.int(2, 4)
    : (rng.chance(quarry.crackRisk) ? rng.int(1, 3) : (rng.chance(0.35) ? 1 : 0));
  const cracks = [];
  for (let i = 0; i < crackCount; i++) {
    const a = rng.range(0, Math.PI * 2);
    const startR = rng.range(0.55, 0.95);
    const endAngle = a + rng.range(Math.PI * 0.55, Math.PI * 1.45);
    const endR = rng.range(0.25, 0.85);
    cracks.push({
      ax: Math.cos(a) * startR,
      ay: Math.sin(a) * startR,
      bx: Math.cos(endAngle) * endR,
      by: Math.sin(endAngle) * endR,
      severity: rng.range(0.45, 1.0),
      visibleOnCrust: rng.chance(0.68),
    });
  }

  // 绿脉核心中心点（用于让手电筒、开窗和切面位置完全一致！）
  const coreCount = colorIdx >= 6 ? rng.int(2, 3) : rng.int(1, 2);
  const colorCores = [];
  for (let i = 0; i < coreCount; i++) {
    colorCores.push({
      x: rng.range(-0.42, 0.42),
      y: rng.range(-0.38, 0.38),
      r: rng.range(0.32, 0.62),
      strength: colorIdx >= 6 ? rng.range(0.75, 1.0) : rng.range(0.42, 0.85),
    });
  }

  // 假皮靠皮绿诱饵区（表面极其诱人，但一旦深切立刻见光死）
  const fakePatch = isFakeCrust ? {
    x: rng.range(-0.32, 0.32),
    y: rng.range(-0.28, 0.28),
    r: rng.range(0.26, 0.36),
    seamAngle: rng.range(0, Math.PI),
  } : null;

  // 手镯位判定（需要体积/品相达标，且找一个远离主裂纹的圆区域）
  let braceletZone = null;
  if (!isFakeCrust && speciesIdx >= 2 && colorIdx >= 2 && weightKg >= 1.1) {
    let bestSpot = null;
    let bestScore = -1;
    for (let attempt = 0; attempt < 18; attempt++) {
      const cx = rng.range(-0.34, 0.34);
      const cy = rng.range(-0.32, 0.32);
      const r = 0.25;
      // 检查圆周关键点在多边形内
      let allIn = true;
      for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * Math.PI * 2;
        if (!pointInPolygon(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, contour)) {
          allIn = false;
          break;
        }
      }
      if (!allIn) continue;
      let minCrackDist = 1.0;
      for (const c of cracks) {
        const d = distPointToSegment(cx, cy, c.ax, c.ay, c.bx, c.by);
        minCrackDist = Math.min(minCrackDist, d);
      }
      if (minCrackDist > r * 0.95 && minCrackDist > bestScore) {
        bestScore = minCrackDist;
        bestSpot = { cx, cy, r };
      }
    }
    braceletZone = bestSpot;
  }

  // 构建 48x48 空间玉肉场（所有物理交互的唯一真相源）
  const field = new Array(FIELD_SIZE * FIELD_SIZE);
  let insideCount = 0;
  let sumColor = 0;
  let sumFlaw = 0;
  let sumTrans = 0;

  for (let iy = 0; iy < FIELD_SIZE; iy++) {
    const ny = (iy / (FIELD_SIZE - 1)) * 2 - 1;
    for (let ix = 0; ix < FIELD_SIZE; ix++) {
      const nx = (ix / (FIELD_SIZE - 1)) * 2 - 1;
      const inside = pointInPolygon(nx, ny, contour);
      if (!inside) {
        field[iy * FIELD_SIZE + ix] = null;
        continue;
      }
      insideCount++;

      const nMain = noise.fbm(nx * 2.6 + 4.1, ny * 2.6 + 2.3, 4);
      const nFine = noise.fbm(nx * 6.4 + 11.7, ny * 6.4 + 8.2, 3);
      const nCotton = noise.fbm(nx * 4.2 + 21.3, ny * 4.2 + 19.8, 3);

      // 计算距核心色脉的色彩浓度
      let colorVal = nMain * 0.35;
      for (const core of colorCores) {
        const d = Math.hypot(nx - core.x, ny - core.y);
        const contrib = Math.max(0, 1 - d / core.r) * core.strength;
        colorVal = Math.max(colorVal, contrib * (0.72 + nFine * 0.42));
      }
      if (colorIdx === 7) colorVal = Math.min(1, colorVal + 0.36); // 帝王满绿浓郁连片
      if (colorIdx === 0) colorVal *= 0.25;
      colorVal = Math.max(0, Math.min(1, colorVal));

      // 假皮靠皮区域在浅表（开窗/打灯）显假绿，切开真相暴露
      let surfaceDeception = 0;
      if (fakePatch) {
        const df = Math.hypot(nx - fakePatch.x, ny - fakePatch.y);
        if (df < fakePatch.r) {
          surfaceDeception = Math.max(0, 1 - df / fakePatch.r);
        }
      }

      // 裂隙强度
      let crackVal = 0;
      for (const c of cracks) {
        const d = distPointToSegment(nx, ny, c.ax, c.ay, c.bx, c.by);
        const w = 0.042 + c.severity * 0.025;
        if (d < w) {
          crackVal = Math.max(crackVal, (1 - d / w) * c.severity);
        }
      }

      // 棉絮与黑藓
      const cottonBase = quarry.id === 'muna' ? 0.34 : 0.26;
      const cottonVal = Math.max(0, (nCotton - (0.62 - species.grain * 0.18)) * 2.1) * cottonBase;
      const blackThreshold = quarry.id === 'heiwusha' ? 0.68 : 0.78;
      const blackFlaw = nFine > blackThreshold && speciesIdx < 4 ? (nFine - blackThreshold) * 3.2 : 0;

      const translucency = Math.max(
        0.04,
        Math.min(1, species.translucency * (0.78 + nMain * 0.32) - crackVal * 0.45 - blackFlaw * 0.5)
      );

      // 春带彩第二色相
      const secondaryIntensity = jadeColor.dualGreen
        ? Math.max(0, Math.min(1, noise.fbm(nx * 3.1 + 33.4, ny * 3.1 + 9.1, 3) * 1.2 - 0.3))
        : 0;

      field[iy * FIELD_SIZE + ix] = {
        inside: true,
        translucency,
        colorIntensity: colorVal,
        secondaryIntensity,
        crack: crackVal,
        cotton: Math.min(1, cottonVal),
        blackFlaw: Math.min(1, blackFlaw),
        surfaceDeception,
      };

      sumColor += colorVal;
      sumFlaw += Math.min(1, crackVal * 0.8 + blackFlaw * 0.7 + cottonVal * 0.35);
      sumTrans += translucency;
    }
  }

  const avgColor = insideCount ? sumColor / insideCount : 0;
  const avgFlaw = insideCount ? sumFlaw / insideCount : 0;
  const avgTrans = insideCount ? sumTrans / insideCount : 0;

  // 生成皮壳地质线索（与内部高度相关，让会看石头的玩家真正靠技术赢钱！）
  const songhuaSpots = [];
  const hasRealSonghua = !isFakeCrust && colorIdx >= 4 && rng.chance(0.76);
  const hasFakeSonghua = isFakeCrust && fakePatch;
  if (hasRealSonghua) {
    const numSpots = rng.int(2, 5);
    for (let i = 0; i < numSpots; i++) {
      const core = rng.pick(colorCores);
      songhuaSpots.push({
        x: core.x + rng.range(-0.18, 0.18),
        y: core.y + rng.range(-0.18, 0.18),
        r: rng.range(0.04, 0.09),
        vivid: colorIdx >= 6,
      });
    }
  } else if (hasFakeSonghua) {
    for (let i = 0; i < 4; i++) {
      songhuaSpots.push({
        x: fakePatch.x + rng.range(-0.14, 0.14),
        y: fakePatch.y + rng.range(-0.14, 0.14),
        r: rng.range(0.05, 0.085),
        vivid: true,
        synthetic: true,
      });
    }
  }

  const hasPythonBelt = (!isFakeCrust && speciesIdx >= 3 && colorIdx >= 4 && rng.chance(0.55)) ||
    (isFakeCrust && rng.chance(0.45));
  const pythonBelt = hasPythonBelt ? {
    angle: rng.range(-0.8, 0.8),
    offset: rng.range(-0.22, 0.22),
    width: rng.range(0.07, 0.13),
  } : null;

  const blackPatches = [];
  if (quarry.id === 'heiwusha' || avgFlaw > 0.16) {
    const n = rng.int(1, 3);
    for (let i = 0; i < n; i++) {
      blackPatches.push({
        x: rng.range(-0.5, 0.5),
        y: rng.range(-0.45, 0.45),
        r: rng.range(0.06, 0.14),
      });
    }
  }

  // 计算原石真实内在市场估值（切开后的明料基准价，严格对齐三日交租数值曲线）
  const weightFactor = 0.70 + Math.sqrt(weightKg) * 0.38;
  const flawPenalty = Math.max(0.26, 1 - avgFlaw * 1.55 - cracks.length * 0.12);
  const braceletBonus = braceletZone ? 1.32 : 1.0;

  let rawValue =
    645 *
    species.mult *
    (0.54 + jadeColor.mult * (0.44 + avgColor * 0.82)) *
    weightFactor *
    flawPenalty *
    braceletBonus *
    dayScale;

  if (isFakeCrust) {
    rawValue = Math.max(60, Math.round((askingPrice * rng.range(0.06, 0.15)) / 10) * 10);
  } else {
    rawValue = Math.max(100, Math.round(rawValue / 10) * 10);
  }

  // 生成易读的行家外观特征标签（不直接剧透，只给真实线索）
  const surfaceTags = [];
  if (songhuaSpots.length > 0) surfaceTags.push('皮见松花');
  if (pythonBelt) surfaceTags.push('缠腰蟒带');
  if (cracks.some((c) => c.visibleOnCrust)) surfaceTags.push('皮带微裂');
  if (blackPatches.length > 0) surfaceTags.push('隐现黑藓');
  if (surfaceTags.length === 0) surfaceTags.push('全蒙闷皮');

  return {
    id: `${seedCode}-${Math.floor(rng.next() * 9999)}`,
    seedCode,
    rawSeed: seedNum,
    day: effectiveDay,
    quarry,
    master,
    masterIdx: STALL_MASTERS.indexOf(master),
    weightKg,
    askingPrice,
    currentPrice: askingPrice,
    purchasePrice: 0,
    haggleAttempts: 0,
    masterMood: master.patience,
    walkedAway: false,
    contour,
    field,
    fieldSize: FIELD_SIZE,
    insideCount,
    species,
    jadeColor,
    isFakeCrust,
    fakePatch,
    cracks,
    braceletZone,
    clues: {
      songhuaSpots,
      pythonBelt,
      blackPatches,
      surfaceTags,
    },
    stats: {
      avgColor,
      avgFlaw,
      avgTrans,
    },
    trueValue: rawValue,
    // 玩家交互态
    revealedMask: new Uint8Array(FIELD_SIZE * FIELD_SIZE),
    revealedCount: 0,
    scannedWithXray: false,
    cutData: null,
    carvedItem: null,
  };
}

exports.FIELD_SIZE = FIELD_SIZE;
exports.pointInPolygon = pointInPolygon;
exports.distPointToSegment = distPointToSegment;
exports.generateStone = generateStone;
  },
  "core/valuation.js": function(exports, __require) {
/**
 * 强光打灯采样、磨皮开窗扫描、真实切线几何分割与四位藏家 AI 博弈估价系统
 */
const { BUYERS, CARVINGS } = __require("config/constants.js");
const { FIELD_SIZE, distPointToSegment } = __require("core/jadeGenerator.js");

/** 将归一化坐标 [-1, 1] 映射到 field 格索引 */
function normToCell(nx, ny) {
  const ix = Math.round(((nx + 1) * 0.5) * (FIELD_SIZE - 1));
  const iy = Math.round(((ny + 1) * 0.5) * (FIELD_SIZE - 1));
  if (ix < 0 || ix >= FIELD_SIZE || iy < 0 || iy >= FIELD_SIZE) return -1;
  return iy * FIELD_SIZE + ix;
}

/** 强光鉴宝手电筒在原石 (nx, ny) 处的实时物理透光采样 */
function sampleFlashlightAt(stone, nx, ny) {
  const radiusCells = 4;
  const cx = Math.round(((nx + 1) * 0.5) * (FIELD_SIZE - 1));
  const cy = Math.round(((ny + 1) * 0.5) * (FIELD_SIZE - 1));

  let count = 0;
  let trans = 0;
  let color = 0;
  let crack = 0;
  let flaw = 0;
  let deception = 0;

  for (let dy = -radiusCells; dy <= radiusCells; dy++) {
    for (let dx = -radiusCells; dx <= radiusCells; dx++) {
      if (dx * dx + dy * dy > radiusCells * radiusCells) continue;
      const ix = cx + dx;
      const iy = cy + dy;
      if (ix < 0 || ix >= FIELD_SIZE || iy < 0 || iy >= FIELD_SIZE) continue;
      const cell = stone.field[iy * FIELD_SIZE + ix];
      if (!cell) continue;
      count++;
      trans += cell.translucency;
      color += cell.colorIntensity;
      crack += cell.crack;
      flaw += cell.blackFlaw;
      deception += cell.surfaceDeception;
    }
  }

  if (count === 0) {
    return {
      onStone: false,
      translucency: 0,
      colorIntensity: 0,
      crackRisk: 0,
      glowRadius: 0,
      glowColor: '#FFF7DF',
      waterHeadText: '移至原石皮壳打灯察看',
      clueBadge: null,
    };
  }

  const avgTrans = trans / count;
  const avgColor = color / count;
  const avgCrack = crack / count;
  const avgFlaw = flaw / count;
  const avgDec = deception / count;

  // 假皮靠皮绿区：打灯看表面很绿，但光晕发散生硬、不聚光且边缘露“胶缝破绽”！
  const effectiveTrans = avgDec > 0.25 ? Math.min(0.62, avgTrans + avgDec * 0.42) : avgTrans;
  const effectiveColor = Math.max(avgColor, avgDec * 0.92);

  let waterHeadText = '灯下发闷 · 几乎不透光';
  if (effectiveTrans > 0.80) waterHeadText = '强光空度极长 · 疑似高冰/玻璃！';
  else if (effectiveTrans > 0.60) waterHeadText = '水头通透 · 约二分半水，种老';
  else if (effectiveTrans > 0.38) waterHeadText = '微光透入 · 糯化质感，尚可一搏';
  else if (effectiveTrans > 0.20) waterHeadText = '光圈短浅 · 偏粗豆感，需谨慎';

  let clueBadge = null;
  if (stone.isFakeCrust && avgDec > 0.18 && avgDec < 0.68) {
    clueBadge = '⚠ 光晕生硬发飘 · 疑似贴皮胶缝！';
  } else if (avgCrack > 0.16) {
    clueBadge = '⚠ 灯影断光 · 暗藏内裂！';
  } else if (avgFlaw > 0.22) {
    clueBadge = '⚠ 透出黑点 · 疑见黑藓';
  } else if (effectiveColor > 0.56) {
    clueBadge = '✦ 聚光爆绿 · 底下大概率有高色！';
  }

  const glowColor = avgDec > 0.28
    ? '#3BF08F'
    : (effectiveColor > 0.36 ? stone.jadeColor.glow : '#F9F3D8');

  return {
    onStone: true,
    translucency: effectiveTrans,
    colorIntensity: effectiveColor,
    crackRisk: avgCrack,
    glowRadius: 18 + effectiveTrans * 56,
    glowColor,
    waterHeadText,
    clueBadge,
  };
}

/** 砂轮在 (nx, ny) 半径 brushNorm 范围内磨去表皮，返回本次新磨开的单元数 */
function grindWindowAt(stone, nx, ny, brushNorm = 0.11) {
  const rCells = Math.max(1, Math.ceil((brushNorm * 0.5) * FIELD_SIZE));
  const cx = Math.round(((nx + 1) * 0.5) * (FIELD_SIZE - 1));
  const cy = Math.round(((ny + 1) * 0.5) * (FIELD_SIZE - 1));
  let newlyRevealed = 0;

  for (let dy = -rCells; dy <= rCells; dy++) {
    for (let dx = -rCells; dx <= rCells; dx++) {
      if (dx * dx + dy * dy > rCells * rCells) continue;
      const ix = cx + dx;
      const iy = cy + dy;
      if (ix < 0 || ix >= FIELD_SIZE || iy < 0 || iy >= FIELD_SIZE) continue;
      const idx = iy * FIELD_SIZE + ix;
      if (stone.field[idx] && stone.revealedMask[idx] === 0) {
        stone.revealedMask[idx] = 1;
        stone.revealedCount++;
        newlyRevealed++;
      }
    }
  }
  return newlyRevealed;
}

/** 扫描当前已磨开的窗口所呈现的“可见玉肉品质” */
function analyzeRevealedWindow(stone) {
  const ratio = stone.insideCount > 0 ? stone.revealedCount / stone.insideCount : 0;
  if (stone.revealedCount === 0) {
    return {
      revealRatio: 0,
      visibleGreen: 0,
      visibleTrans: 0,
      visibleCrack: 0,
      visibleFlaw: 0,
      looksFakeExposed: false,
      windowValuation: Math.round((stone.purchasePrice || stone.currentPrice) * 0.72),
      headline: '尚未开窗 · 全蒙原石',
    };
  }

  let sumColor = 0;
  let sumTrans = 0;
  let sumCrack = 0;
  let sumFlaw = 0;
  let sumDeception = 0;

  for (let i = 0; i < stone.field.length; i++) {
    if (stone.revealedMask[i] !== 1) continue;
    const cell = stone.field[i];
    if (!cell) continue;
    sumColor += Math.max(cell.colorIntensity, cell.surfaceDeception * 0.95);
    sumTrans += Math.max(cell.translucency, cell.surfaceDeception * 0.65);
    sumCrack += cell.crack;
    sumFlaw += cell.blackFlaw;
    sumDeception += cell.surfaceDeception;
  }

  const n = stone.revealedCount;
  const visibleGreen = sumColor / n;
  const visibleTrans = sumTrans / n;
  const visibleCrack = sumCrack / n;
  const visibleFlaw = sumFlaw / n;
  const avgDec = sumDeception / n;

  // 若是假皮料，窗口磨得太大（>22%）或磨到了没贴绿的死砖头底就会露馅！
  const looksFakeExposed = stone.isFakeCrust && (ratio > 0.22 || avgDec < 0.25);

  // 窗口品相溢价：仅当开出真正“鲜绿/高冰无裂”的精致小天窗(6%~22%)时，藏家愿出特色收藏溢价！
  const isGreenColor = ['yang_green', 'imperial_green', 'violet_spring', 'qing_shui'].includes(stone.jadeColor.id);
  const windowShowsGreen = (!looksFakeExposed) && ((avgDec > 0.30) || (isGreenColor && visibleGreen > 0.48));
  const hypeWindowBonus = ratio >= 0.06 && ratio <= 0.22 && (windowShowsGreen || visibleTrans > 0.68) && visibleCrack < 0.08
    ? 1.18
    : 1.0;

  const baseAnchor = stone.purchasePrice || stone.currentPrice;
  // 平庸/发白/带裂的窗口会让买手压价止损，不再无脑溢价；真正高冰/爆绿才给高价！
  const qualityScore =
    0.18 +
    visibleTrans * 0.88 +
    visibleGreen * 0.72 -
    visibleCrack * 1.95 -
    visibleFlaw * 1.25;

  let windowVal;
  if (looksFakeExposed) {
    windowVal = Math.max(80, Math.round((baseAnchor * 0.20) / 10) * 10);
  } else if (stone.isFakeCrust && avgDec >= 0.25) {
    // 假皮靠皮绿小天窗：在未露馅时能诱使冲动藏家出近本金甚至小赚脱手！
    const fakeSpec = baseAnchor * (0.72 + avgDec * 0.42) * hypeWindowBonus;
    windowVal = Math.round(fakeSpec / 10) * 10;
  } else {
    // 窗口信息逐渐逼近真实切开价，小窗保留一定想象力但不会脱离真实估值暴涨
    const blend = Math.min(0.82, 0.35 + ratio * 1.65);
    const speculativeVal = baseAnchor * Math.max(0.24, Math.min(1.55, qualityScore)) * hypeWindowBonus;
    windowVal = Math.round(((speculativeVal * (1 - blend) + stone.trueValue * 0.92 * blend)) / 10) * 10;
  }

  let headline = '窗口初显玉肉';
  if (looksFakeExposed) headline = '露馅了！底子灰死似砖头！';
  else if (windowShowsGreen && visibleTrans > 0.62) headline = '天窗爆绿起冰 · 全场躁动！';
  else if (windowShowsGreen) headline = '开窗见阳绿 · 买手摩拳擦掌';
  else if (visibleCrack > 0.14) headline = '窗见大裂 · 围观买手皱眉';
  else if (visibleTrans > 0.65) headline = '高冰水头通透 · 价值看涨';
  else headline = '底子偏淡 · 仍存翻盘可能';

  return {
    revealRatio: ratio,
    visibleGreen,
    visibleTrans,
    visibleCrack,
    visibleFlaw,
    windowShowsGreen,
    looksFakeExposed,
    windowValuation: Math.max(80, windowVal),
    headline,
  };
}

/** 为 4 位围观买手生成开窗期或切开后的差异化报价与台词 */
function generateBuyerOffers(stone, mode = 'window', { shelfBonus = 0, eventEffect = null, doubleBidActive = false } = {}) {
  const winInfo = mode === 'window' ? analyzeRevealedWindow(stone) : null;
  const baseVal = mode === 'window'
    ? winInfo.windowValuation
    : (stone.cutData ? stone.cutData.finalValue : stone.trueValue);

  const eventMult = (() => {
    let m = eventEffect?.offerMult || 1.0;
    if (mode === 'window' && eventEffect?.windowOfferMult) {
      m *= eventEffect.windowOfferMult;
    }
    if (mode === 'cut' && eventEffect?.specialColor && (
      stone.jadeColor.id === eventEffect.specialColor ||
      (eventEffect.specialColor === 'violet_spring' && stone.jadeColor.id === 'red_fei') ||
      (eventEffect.specialColor === 'yang_green' && stone.jadeColor.id === 'imperial_green')
    )) {
      m *= (eventEffect.specialMult || 1.35);
    }
    return m;
  })();

  const offers = BUYERS.map((buyer, idx) => {
    let mult = buyer.hypeBias;
    const isFav = buyer.favoriteColor === stone.jadeColor.id;
    if (isFav && mode === 'cut') mult *= 1.18;

    if (mode === 'window') {
      // 毒眼陈极擅长识别假皮和内裂
      if (buyer.id === 'chen' && (stone.isFakeCrust || winInfo.visibleCrack > 0.10)) {
        mult *= 0.56;
      }
      // 金百万迷恋爆绿小天窗，哪怕是假皮小窗也容易被忽悠出高价！
      if (buyer.id === 'jin' && winInfo.windowShowsGreen && !winInfo.looksFakeExposed) {
        mult *= 1.18;
      }
      if (winInfo.looksFakeExposed) {
        mult *= 0.52;
      }
    } else {
      // 切开后实打实凭真货说话
      if (stone.cutData && stone.cutData.profitRatio >= 1.5 && buyer.id === 'chen') {
        mult *= 1.22;
      }
      if (stone.cutData && stone.cutData.profitRatio < 0.75 && buyer.id === 'jin') {
        mult *= 0.72;
      }
    }

    // 加入轻微确定性波动避免每次比例完全锁死
    const jitter = 0.94 + (((stone.id.charCodeAt(idx % stone.id.length) + idx * 17) % 13) / 100);
    // 窗口报价的最高买手偏置略收紧，切开明料更贴近真实估价
    const modeScale = mode === 'window' ? 0.90 : 0.96;
    const totalMult = mult * modeScale * jitter * (1 + shelfBonus) * eventMult * (doubleBidActive ? 1.35 : 1.0);
    const price = Math.max(60, Math.round((baseVal * totalMult) / 10) * 10);

    let quote;
    const costAnchor = stone.purchasePrice || stone.currentPrice || 1;
    if (mode === 'window') {
      if (winInfo.looksFakeExposed) {
        quote = buyer.quotes.windowWeak;
      } else if (winInfo.windowShowsGreen && price >= costAnchor * 1.08) {
        quote = buyer.quotes.windowGreen || buyer.quotes.windowGood;
      } else if (price >= costAnchor * 1.12 || winInfo.visibleTrans > 0.58) {
        quote = buyer.quotes.windowGood;
      } else {
        quote = buyer.quotes.windowWeak;
      }
    } else {
      const ratio = stone.cutData ? stone.cutData.profitRatio : (price / costAnchor);
      if (stone.cutData?.verdictGrade === 'JACKPOT' || stone.cutData?.verdictGrade === 'BIG_WIN' || (!stone.cutData && ratio >= 2.25)) {
        quote = buyer.quotes.cutJackpot || buyer.quotes.cutWin;
      } else if (ratio >= 1.02 || price >= costAnchor * 1.08) {
        quote = buyer.quotes.cutWin;
      } else {
        quote = buyer.quotes.cutFlop;
      }
    }

    return {
      buyer,
      price,
      quote,
      isHighest: false,
      isFav: isFav && mode === 'cut',
    };
  });

  offers.sort((a, b) => b.price - a.price);
  if (offers.length > 0) offers[0].isHighest = true;
  return offers;
}

/** Sutherland-Hodgman 半平面多边形裁剪，把原石按用户划的真实直线精准劈成左右两瓣 */
function splitPolygonByLine(poly, p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-5) return [poly.slice(), []];

  function side(pt) {
    return (pt.x - p1.x) * dy - (pt.y - p1.y) * dx;
  }

  function intersect(a, b, sa, sb) {
    const t = sa / ((sa - sb) || 1e-9);
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    };
  }

  function clipHalf(keepPositive) {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const sa = side(a);
      const sb = side(b);
      const aIn = keepPositive ? sa >= 0 : sa <= 0;
      const bIn = keepPositive ? sb >= 0 : sb <= 0;
      if (aIn && bIn) {
        out.push(b);
      } else if (aIn && !bIn) {
        out.push(intersect(a, b, sa, sb));
      } else if (!aIn && bIn) {
        out.push(intersect(a, b, sa, sb));
        out.push(b);
      }
    }
    return out;
  }

  return [clipHalf(true), clipHalf(false)];
}

/** 评估玩家亲手划下的“一刀定生死”切线：检查是否保全手镯位、是否顺裂而切，并输出最终切面结果 */
function evaluateCutLine(stone, p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const cutLen = Math.hypot(dx, dy);
  // 若划线过短则默认从石心斜切一刀
  const a = cutLen >= 0.35 ? p1 : { x: -0.95, y: -0.22 };
  const b = cutLen >= 0.35 ? p2 : { x: 0.95, y: 0.22 };

  const [halfA, halfB] = splitPolygonByLine(stone.contour, a, b);
  // 若玩家划在了原石边缘完全没切开，则自动吸附到过中心平行线
  let finalA = a;
  let finalB = b;
  let leftPoly = halfA;
  let rightPoly = halfB;
  if (leftPoly.length < 3 || rightPoly.length < 3) {
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    finalA = { x: -Math.cos(ang) * 1.1, y: -Math.sin(ang) * 1.1 };
    finalB = { x: Math.cos(ang) * 1.1, y: Math.sin(ang) * 1.1 };
    [leftPoly, rightPoly] = splitPolygonByLine(stone.contour, finalA, finalB);
  }

  // 检查切线与手镯位的关系
  let cutOutcome = 'NORMAL_CUT';
  let cutMultiplier = 1.0;
  let cutNote = '落刀稳健，双面见肉！';
  let braceletIntact = Boolean(stone.braceletZone);

  if (stone.braceletZone) {
    const dist = distPointToSegment(
      stone.braceletZone.cx,
      stone.braceletZone.cy,
      finalA.x,
      finalA.y,
      finalB.x,
      finalB.y
    );
    if (dist < stone.braceletZone.r * 0.72) {
      cutOutcome = 'SHATTERED_BRACELET';
      cutMultiplier = 0.66;
      braceletIntact = false;
      cutNote = '可惜！一刀拦腰斩断了满润手镯位！';
    } else if (dist >= stone.braceletZone.r * 0.92) {
      cutOutcome = 'DIVINE_CUT';
      cutMultiplier = 1.28;
      braceletIntact = true;
      cutNote = '神仙刀法！贴边保全整条极品手镯位（+28%）！';
    }
  } else if (stone.cracks.length > 0 && !stone.isFakeCrust) {
    // 没手镯位时若切线靠近大裂、顺裂劈开，能减损 +15%
    const nearCrack = stone.cracks.some((c) => {
      const mx = (c.ax + c.bx) * 0.5;
      const my = (c.ay + c.by) * 0.5;
      return distPointToSegment(mx, my, finalA.x, finalA.y, finalB.x, finalB.y) < 0.22;
    });
    if (nearCrack) {
      cutOutcome = 'CLEAN_CRACK_CUT';
      cutMultiplier = 1.16;
      cutNote = '顺裂下刀、去芜存菁（+16%）！';
    }
  }

  if (stone.isFakeCrust) {
    cutOutcome = 'FAKE_EXPOSED';
    cutMultiplier = 1.0;
    braceletIntact = false;
    cutNote = '原形毕露！外层竟是贴皮染色，内里全是死灰砖头！';
  }

  const finalValue = Math.max(60, Math.round((stone.trueValue * cutMultiplier) / 10) * 10);
  const cost = Math.max(1, stone.purchasePrice || stone.currentPrice);
  const profitRatio = finalValue / cost;

  let verdictTitle;
  let verdictGrade;
  let verdictColor;
  if (stone.isFakeCrust || profitRatio < 0.38) {
    verdictTitle = '一刀见素';
    verdictGrade = 'FLOP';
    verdictColor = '#7A7D77';
  } else if (profitRatio < 0.85) {
    verdictTitle = '偶有石纹';
    verdictGrade = 'LOSS';
    verdictColor = '#8C5C47';
  } else if (profitRatio < 1.28) {
    verdictTitle = '平水实料';
    verdictGrade = 'EVEN';
    verdictColor = '#5E7C6D';
  } else if (profitRatio < 2.25) {
    verdictTitle = '初现翠色';
    verdictGrade = 'WIN';
    verdictColor = '#17985C';
  } else if (profitRatio < 4.5) {
    verdictTitle = '满堂生翠';
    verdictGrade = 'BIG_WIN';
    verdictColor = '#0A854C';
  } else {
    verdictTitle = '绝世帝王翠';
    verdictGrade = 'JACKPOT';
    verdictColor = '#C2392B';
  }

  // side(pt) = (pt.x - p1.x) * dy - (pt.y - p1.y) * dx > 0 的半平面法向量为 (dy, -dx)，对应 angle - PI/2
  const normalAngle = Math.atan2(finalB.y - finalA.y, finalB.x - finalA.x) - Math.PI * 0.5;

  return {
    p1: finalA,
    p2: finalB,
    leftPoly,
    rightPoly,
    normalX: Math.cos(normalAngle),
    normalY: Math.sin(normalAngle),
    cutOutcome,
    cutMultiplier,
    cutNote,
    braceletIntact,
    finalValue,
    profitRatio,
    verdictTitle,
    verdictGrade,
    verdictColor,
  };
}

/** 计算可选雕刻样式及成品估值 */
function getAvailableCarvings(stone) {
  const cut = stone.cutData;
  const baseVal = cut ? cut.finalValue : stone.trueValue;
  return CARVINGS.map((c) => {
    let lockedReason = null;
    if (c.needBracelet && !(cut && cut.braceletIntact)) {
      lockedReason = '需保住完整手镯位';
    } else if (c.minSpeciesTier && stone.species.tier < c.minSpeciesTier) {
      lockedReason = '需高冰/玻璃种大料';
    } else if (stone.isFakeCrust || stone.species.tier === 0) {
      lockedReason = '砖头废料不堪雕琢';
    }

    const craftCost = Math.max(120, Math.round((baseVal * c.costRatio) / 10) * 10);
    const estMin = Math.round((baseVal * c.minMult) / 10) * 10;
    const estMax = Math.round((baseVal * c.maxMult) / 10) * 10;

    return {
      ...c,
      craftCost,
      estMin,
      estMax,
      available: !lockedReason,
      lockedReason,
    };
  });
}

exports.normToCell = normToCell;
exports.sampleFlashlightAt = sampleFlashlightAt;
exports.grindWindowAt = grindWindowAt;
exports.analyzeRevealedWindow = analyzeRevealedWindow;
exports.generateBuyerOffers = generateBuyerOffers;
exports.splitPolygonByLine = splitPolygonByLine;
exports.evaluateCutLine = evaluateCutLine;
exports.getAvailableCarvings = getAvailableCarvings;
  },
  "core/storage.js": function(exports, __require) {
/**
 * 本地存储封装（适配 Web / iOS Capacitor WKWebView localStorage）
 */

const SAVE_KEY = 'yidao_jianqing_save_v1';

function getWebStorage() {
  if (typeof window !== 'undefined') {
    try {
      return window.localStorage || null;
    } catch (_) {
      return null;
    }
  }
  const desc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  if (desc && 'value' in desc && desc.value) return desc.value;
  return null;
}

function saveGameData(payload) {
  const raw = JSON.stringify(payload);
  try {
    const webStore = getWebStorage();
    if (webStore) {
      webStore.setItem(SAVE_KEY, raw);
      return true;
    }
  } catch (e) {
    // 忽略无痕/配额异常，确保不崩溃
  }
  return false;
}

function loadGameData() {
  try {
    const webStore = getWebStorage();
    if (webStore) {
      const raw = webStore.getItem(SAVE_KEY);
      if (!raw) return null;
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    }
  } catch (e) {
    return null;
  }
  return null;
}

function clearGameData() {
  try {
    const webStore = getWebStorage();
    if (webStore) {
      webStore.removeItem(SAVE_KEY);
      return true;
    }
  } catch (e) {
    // ignore
  }
  return false;
}

exports.saveGameData = saveGameData;
exports.loadGameData = loadGameData;
exports.clearGameData = clearGameData;
  },
  "core/gameEngine.js": function(exports, __require) {
/**
 * 《一刀见青》纯逻辑状态机（与渲染解耦，可在 Node 中 100% 跑通深度自动化单元测试）
 */
const { COMPLIANCE, ECONOMY, DAILY_EVENTS, QUARRIES, SHOP_RANKS, ACHIEVEMENTS } = __require("config/constants.js");
const { createPRNG, parseStoneSeed } = __require("core/prng.js");
const { generateStone } = __require("core/jadeGenerator.js");
const { sampleFlashlightAt, grindWindowAt, analyzeRevealedWindow, generateBuyerOffers, evaluateCutLine, getAvailableCarvings } = __require("core/valuation.js");
const { saveGameData, loadGameData, clearGameData } = __require("core/storage.js");

const PHASES = {
  SPLASH: 'SPLASH',
  TITLE: 'TITLE',
  MARKET: 'MARKET',
  INSPECT_BUY: 'INSPECT_BUY',
  WORKBENCH_GRIND: 'WORKBENCH_GRIND',
  WORKBENCH_SAW: 'WORKBENCH_SAW',
  SAW_ANIM: 'SAW_ANIM',
  WATER_WASH: 'WATER_WASH',
  CUT_RESULT: 'CUT_RESULT',
  CARVING: 'CARVING',
  CARVE_SHOWCASE: 'CARVE_SHOWCASE',
  RENT_DAY: 'RENT_DAY',
  BANKRUPT: 'BANKRUPT',
  VICTORY: 'VICTORY',
};

function getRentInfoForDay(day) {
  const cycleIndex = Math.max(0, Math.ceil(day / ECONOMY.rentIntervalDays) - 1);
  if (cycleIndex < ECONOMY.rentSchedule.length) {
    return { ...ECONOMY.rentSchedule[cycleIndex], cycleIndex };
  }
  const extra = cycleIndex - ECONOMY.rentSchedule.length + 1;
  const last = ECONOMY.rentSchedule[ECONOMY.rentSchedule.length - 1];
  const amount = Math.round((last.amount * Math.pow(1.65, extra)) / 1000) * 1000;
  return {
    day: (cycleIndex + 1) * ECONOMY.rentIntervalDays,
    amount,
    title: `无尽公盘 · 第 ${cycleIndex + 1} 届宗师标`,
    cycleIndex,
  };
}

class GameEngine {
  constructor({ skipSplash = true, seed = null } = {}) {
    this.rng = createPRNG(seed != null ? seed : Date.now());
    this.splashElapsedMs = skipSplash ? COMPLIANCE.minSplashMs : 0;
    this.privacyAccepted = false;

    this.state = {
      phase: skipSplash ? PHASES.TITLE : PHASES.SPLASH,
      day: 1,
      round: 1, // 1..3
      shopLevel: 1, // 1..5 铺面进阶尊号
      cash: ECONOMY.startCash,
      peakCash: ECONOMY.startCash,
      totalProfit: 0,
      totalStonesCut: 0,
      jackpotCount: 0,
      flopCount: 0,
      fakesSpotted: 0,
      bestSingleProfit: 0,
      bestStoneSummary: null,
      endlessMode: false,

      dailyEvent: DAILY_EVENTS[0],
      marketStones: [],
      activeStone: null,
      flashlightBattery: ECONOMY.flashlightMaxBattery,
      lastFlashSample: null,
      currentOffers: [],
      doubleBidActive: false,
      undoUsedOnStone: false,
      emergencyLoanUsedThisCycle: false,
      dailyGiftClaimed: false,
      pendingDailyBonus: 0,
      artisanTokens: 4,
      seedChallengeMode: false,
      challengeReturnPhase: PHASES.TITLE,
      lastCutGrade: null,
      sawProgress: 0,
      washProgress: 0,
      isWashing: false,

      /** 博古架藏品（最多 6 件，每件提供出价加成且可紧急典当） */
      shelf: [],
      /** 百玉图鉴已解锁项 key -> { title, speciesName, colorName, carvingName, bestValue, count } */
      compendium: {},
      /** 历史战绩日志（最近 12 条） */
      history: [],
      /** 全局提示浮条 */
      toast: null,
      /** 成就红绸烫金横幅与队列 */
      achievementBanner: null,
      achievementQueue: [],
      /** 正在显示的弹窗 */
      modal: null, // 'AGE' | 'PRIVACY' | 'SHELF' | 'COMPENDIUM' | 'RANK' | 'POSTER' | 'HOWTO' | null
      /** 百玉图鉴分页页码 */
      compendiumPage: 0,
      /** 跨局永久保留的个人鉴宝生涯巅峰纪录（供大厅玉王榜与微信好友榜上报使用） */
      career: {
        peakCash: ECONOMY.startCash,
        bestSingleProfit: 0,
        bestStoneSummary: null,
        totalStonesCut: 0,
        jackpotCount: 0,
        flopCount: 0,
        victories: 0,
        achievements: {},
        history: [],
      },
    };

    this._challengeBackup = null;

    // 尝试恢复持久化的图鉴、每日津贴标记、生涯巅峰战绩与存档快照
    this.savedSnapshot = loadGameData();
    if (this.savedSnapshot?.compendium) {
      this.state.compendium = this.savedSnapshot.compendium;
    }
    if (this.savedSnapshot?.privacyAccepted) {
      this.privacyAccepted = true;
    }
    if (this.savedSnapshot?.dailyGiftClaimed || this.savedSnapshot?.sidebarGiftClaimed) {
      this.state.dailyGiftClaimed = true;
    }
    if (typeof this.savedSnapshot?.pendingDailyBonus === 'number') {
      this.state.pendingDailyBonus = this.savedSnapshot.pendingDailyBonus;
    }
    if (typeof this.savedSnapshot?.artisanTokens === 'number') {
      this.state.artisanTokens = this.savedSnapshot.artisanTokens;
    }
    if (this.savedSnapshot) {
      const career = this._extractCareerFromSnapshot(this.savedSnapshot);
      this.state.career = career;
      this.state.peakCash = career.peakCash;
      this.state.bestSingleProfit = career.bestSingleProfit;
      this.state.bestStoneSummary = career.bestStoneSummary;
      this.state.totalStonesCut = career.totalStonesCut;
      this.state.jackpotCount = career.jackpotCount;
      this.state.flopCount = career.flopCount;
      this.state.history = career.history.slice();
    }
  }

  _extractCareerFromSnapshot(snap) {
    const c = snap?.career && typeof snap.career === 'object' ? snap.career : null;
    const peakCash = Math.max(
      ECONOMY.startCash,
      typeof c?.peakCash === 'number' ? c.peakCash : 0,
      typeof snap?.peakCash === 'number' ? snap.peakCash : 0
    );
    const cBest = typeof c?.bestSingleProfit === 'number' ? c.bestSingleProfit : 0;
    const sBest = typeof snap?.bestSingleProfit === 'number' ? snap.bestSingleProfit : 0;
    const bestSingleProfit = Math.max(0, cBest, sBest);
    const bestStoneSummary = cBest >= sBest
      ? (c?.bestStoneSummary || snap?.bestStoneSummary || null)
      : (snap?.bestStoneSummary || c?.bestStoneSummary || null);
    const totalStonesCut = Math.max(
      0,
      typeof c?.totalStonesCut === 'number' ? c.totalStonesCut : 0,
      typeof snap?.totalStonesCut === 'number' ? snap.totalStonesCut : 0
    );
    const jackpotCount = Math.max(
      0,
      typeof c?.jackpotCount === 'number' ? c.jackpotCount : 0,
      typeof snap?.jackpotCount === 'number' ? snap.jackpotCount : 0
    );
    const flopCount = Math.max(
      0,
      typeof c?.flopCount === 'number' ? c.flopCount : 0,
      typeof snap?.flopCount === 'number' ? snap.flopCount : 0
    );
    const rawHistory = Array.isArray(c?.history)
      ? c.history
      : (Array.isArray(snap?.history) ? snap.history : []);
    const rawAchievements = c?.achievements && typeof c.achievements === 'object'
      ? { ...c.achievements }
      : {};
    const victories = Math.max(0, typeof c?.victories === 'number' ? c.victories : 0);
    return {
      peakCash,
      bestSingleProfit,
      bestStoneSummary,
      totalStonesCut,
      jackpotCount,
      flopCount,
      victories,
      achievements: rawAchievements,
      history: rawHistory.slice(0, 12),
    };
  }

  _updateCashPeak() {
    this.state.peakCash = Math.max(this.state.peakCash, this.state.cash);
    this.state.career.peakCash = Math.max(this.state.career.peakCash, this.state.cash);
    if (this.state.career.peakCash >= 100000) {
      this._unlockAchievement('tycoon_100k');
    }
  }

  _recordSaleStats(profit, bestSummary, historyEntry) {
    this._updateCashPeak();
    this.state.totalProfit += profit;

    if (profit > this.state.bestSingleProfit) {
      this.state.bestSingleProfit = profit;
      this.state.bestStoneSummary = bestSummary;
    }
    if (profit > this.state.career.bestSingleProfit) {
      this.state.career.bestSingleProfit = profit;
      this.state.career.bestStoneSummary = bestSummary;
    }

    this.state.history.unshift(historyEntry);
    if (this.state.history.length > 15) this.state.history.pop();

    this.state.career.history.unshift(historyEntry);
    if (this.state.career.history.length > 12) this.state.career.history.pop();
  }

  hasSavedRun() {
    return Boolean(this.savedSnapshot && this.savedSnapshot.inProgress);
  }

  getShelfOfferBonus() {
    let sum = 0;
    for (const item of this.state.shelf) {
      sum += item.shelfBonus || 0.08;
    }
    return Math.min(0.55, sum);
  }

  getShopRankInfo() {
    const lvl = Math.max(1, Math.min(SHOP_RANKS.length, this.state.shopLevel || 1));
    const cur = SHOP_RANKS[lvl - 1];
    const next = lvl < SHOP_RANKS.length ? SHOP_RANKS[lvl] : null;
    return { ...cur, next };
  }

  getShopOfferBonus() {
    return this.getShopRankInfo().offerBonus;
  }

  getTotalReputationBonus() {
    return Math.min(0.67, this.getShelfOfferBonus() + this.getShopOfferBonus());
  }

  getActiveMasterTitle() {
    const unlocked = this.state.career?.achievements || {};
    let best = null;
    for (const def of ACHIEVEMENTS) {
      if (unlocked[def.id] && (!best || def.rank > best.rank)) {
        best = def;
      }
    }
    return best ? best.name : '初入玉市';
  }

  getAchievementsList() {
    const unlocked = this.state.career?.achievements || {};
    return ACHIEVEMENTS.map((def) => ({
      ...def,
      unlocked: Boolean(unlocked[def.id]),
      unlockedAt: unlocked[def.id]?.unlockedAt || null,
    }));
  }

  _unlockAchievement(id) {
    if (!this.state.career.achievements) this.state.career.achievements = {};
    if (this.state.career.achievements[id]) return false;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return false;
    const now = Date.now();
    this.state.career.achievements[id] = { id, unlockedAt: now };
    const payload = { id: def.id, name: def.name, desc: def.desc, at: now, ttl: 3400 };
    if (!this.state.achievementBanner) {
      this.state.achievementBanner = payload;
    } else {
      this.state.achievementQueue.push(payload);
    }
    return true;
  }

  tickAchievementBanner(nowMs = Date.now()) {
    const b = this.state.achievementBanner;
    if (b && nowMs - b.at >= b.ttl) {
      if (this.state.achievementQueue.length > 0) {
        const next = this.state.achievementQueue.shift();
        next.at = nowMs;
        this.state.achievementBanner = next;
      } else {
        this.state.achievementBanner = null;
      }
    }
  }

  checkAchievements({ stone = null, cut = null, carvedItem = null } = {}) {
    const newly = [];
    const tryUnlock = (id) => {
      if (this._unlockAchievement(id)) newly.push(id);
    };
    if (stone && cut && !stone.isFakeCrust) {
      if (cut.profitRatio >= 1.28) tryUnlock('first_green');
      if (cut.cutOutcome === 'DIVINE_CUT') tryUnlock('divine_bangle');
      if (stone.jadeColor?.id === 'imperial_green' || stone.species?.id === 'boli') {
        tryUnlock('imperial_legacy');
      }
    }
    if (carvedItem && carvedItem.carvingId === 'bangle') {
      tryUnlock('divine_bangle');
    }
    if (this.state.fakesSpotted >= 1) {
      tryUnlock('eagle_eye');
    }
    if ((this.state.career?.peakCash || 0) >= 100000) {
      tryUnlock('tycoon_100k');
    }
    if ((this.state.shelf?.length || 0) >= ECONOMY.maxShelfSlots) {
      tryUnlock('full_shelf');
    }
    if (Object.keys(this.state.compendium || {}).length >= 12) {
      tryUnlock('compendium_master');
    }
    if (this.state.phase === PHASES.VICTORY || (this.state.career?.victories || 0) >= 1) {
      tryUnlock('jade_king');
    }
    return newly;
  }

  getCurrentRentInfo() {
    return getRentInfoForDay(this.state.day);
  }

  getDaysUntilRent() {
    const info = this.getCurrentRentInfo();
    return Math.max(0, info.day - this.state.day);
  }

  showToast(text, tone = 'info') {
    this.state.toast = {
      text,
      tone, // 'info' | 'good' | 'warn' | 'bad'
      at: Date.now(),
      ttl: 2800,
    };
  }

  setModal(name) {
    this.state.modal = name;
    if (name === 'COMPENDIUM') {
      this.state.compendiumPage = 0;
    }
  }

  setCompendiumPage(page) {
    const total = Object.keys(this.state.compendium || {}).length;
    const pageSize = 7;
    const maxPage = Math.max(0, Math.ceil(total / pageSize) - 1);
    this.state.compendiumPage = Math.max(0, Math.min(maxPage, page));
  }

  /** 安全返回大厅：无损保留当前局进度（含已购原石、交租日或通关态），并清空大厅游离活跃石避免误分享 */
  goToTitle() {
    if (this.state.seedChallengeMode) {
      this._exitSeedChallenge(PHASES.TITLE);
      this.state.activeStone = null;
      this.state.currentOffers = [];
      return;
    }
    if (
      this.state.phase !== PHASES.TITLE &&
      this.state.phase !== PHASES.SPLASH &&
      this.state.phase !== PHASES.BANKRUPT
    ) {
      this.persist(true);
    }
    this.state.phase = PHASES.TITLE;
    this.state.activeStone = null;
    this.state.currentOffers = [];
    this.state.modal = null;
  }

  /** 主动退出同款原石挑战赛：无损返回进入挑战前的精确界面（早市/开窗/交租日/大厅） */
  exitSeedChallenge() {
    if (!this.state.seedChallengeMode) return false;
    this._exitSeedChallenge();
    return true;
  }

  _serializeStone(stone) {
    if (!stone) return null;
    const revealedIndices = [];
    if (stone.revealedMask) {
      for (let i = 0; i < stone.revealedMask.length; i++) {
        if (stone.revealedMask[i] === 1) revealedIndices.push(i);
      }
    }
    return {
      seedCode: stone.seedCode,
      quarryId: stone.quarry?.id || null,
      day: stone.day,
      rawSeed: stone.rawSeed != null ? stone.rawSeed : (parseStoneSeed(stone.seedCode)?.rawSeed || 0),
      masterIdx: stone.masterIdx != null ? stone.masterIdx : 0,
      currentPrice: stone.currentPrice,
      purchasePrice: stone.purchasePrice,
      haggleAttempts: stone.haggleAttempts,
      masterMood: stone.masterMood,
      walkedAway: Boolean(stone.walkedAway),
      scannedWithXray: Boolean(stone.scannedWithXray),
      isLuckyGuide: Boolean(stone.isLuckyGuide),
      cutRevealed: Boolean(stone.cutRevealed),
      revealedIndices,
      cutP1: stone.cutData ? stone.cutData.p1 : null,
      cutP2: stone.cutData ? stone.cutData.p2 : null,
      carvedItem: stone.carvedItem || null,
    };
  }

  _restoreStone(spec) {
    if (!spec) return null;
    const parsed = parseStoneSeed(spec.seedCode);
    const stone = generateStone({
      day: spec.day || parsed?.day || 1,
      quarryId: spec.quarryId || (parsed ? QUARRIES[parsed.quarryIdx % QUARRIES.length].id : null),
      rawSeed: spec.rawSeed != null ? spec.rawSeed : parsed?.rawSeed,
      masterIdx: spec.masterIdx,
    });
    stone.currentPrice = typeof spec.currentPrice === 'number' ? spec.currentPrice : stone.askingPrice;
    stone.purchasePrice = typeof spec.purchasePrice === 'number' ? spec.purchasePrice : 0;
    stone.haggleAttempts = spec.haggleAttempts || 0;
    stone.masterMood = typeof spec.masterMood === 'number' ? spec.masterMood : stone.master.patience;
    stone.walkedAway = Boolean(spec.walkedAway);
    stone.scannedWithXray = Boolean(spec.scannedWithXray);
    stone.isLuckyGuide = Boolean(spec.isLuckyGuide);
    stone.cutRevealed = Boolean(spec.cutRevealed);
    if (Array.isArray(spec.revealedIndices)) {
      let count = 0;
      for (const idx of spec.revealedIndices) {
        if (idx >= 0 && idx < stone.revealedMask.length && stone.field[idx]) {
          stone.revealedMask[idx] = 1;
          count++;
        }
      }
      stone.revealedCount = count;
    }
    if (spec.cutP1 && spec.cutP2) {
      stone.cutData = evaluateCutLine(stone, spec.cutP1, spec.cutP2);
    }
    if (spec.carvedItem) {
      stone.carvedItem = spec.carvedItem;
    }
    return stone;
  }

  acceptPrivacy() {
    this.privacyAccepted = true;
    if (this.state.modal === 'PRIVACY') this.state.modal = null;
    this.persist(this.hasSavedRun());
  }

  tickSplash(dtMs) {
    if (this.state.phase !== PHASES.SPLASH) return;
    this.splashElapsedMs += dtMs;
    if (this.splashElapsedMs >= COMPLIANCE.minSplashMs) {
      this.state.phase = PHASES.TITLE;
    }
  }

  /** 开始一局新掌柜生涯（自动兑现大厅领取的工坊津贴，并跨局永久保留生涯巅峰榜与图鉴！） */
  startNewGame({ seed = null } = {}) {
    if (seed != null) {
      this.rng = createPRNG(seed);
    }
    const preservedCompendium = { ...(this.state.compendium || {}) };
    const prevCareer = this.state.career || this._extractCareerFromSnapshot(this.savedSnapshot);
    const dailyBonus = this.state.pendingDailyBonus || 0;
    const initialCash = ECONOMY.startCash + dailyBonus;
    const preservedCareer = {
      peakCash: Math.max(prevCareer.peakCash || ECONOMY.startCash, initialCash),
      bestSingleProfit: prevCareer.bestSingleProfit || 0,
      bestStoneSummary: prevCareer.bestStoneSummary || null,
      totalStonesCut: prevCareer.totalStonesCut || 0,
      jackpotCount: prevCareer.jackpotCount || 0,
      flopCount: prevCareer.flopCount || 0,
      victories: prevCareer.victories || 0,
      achievements: { ...(prevCareer.achievements || {}) },
      history: Array.isArray(prevCareer.history) ? prevCareer.history.slice(0, 12) : [],
    };
    this._challengeBackup = null;
    this.state = {
      ...this.state,
      phase: PHASES.MARKET,
      day: 1,
      round: 1,
      shopLevel: 1,
      cash: initialCash,
      peakCash: initialCash,
      totalProfit: 0,
      totalStonesCut: 0,
      jackpotCount: 0,
      flopCount: 0,
      fakesSpotted: 0,
      bestSingleProfit: 0,
      bestStoneSummary: null,
      endlessMode: false,
      dailyEvent: DAILY_EVENTS[0],
      marketStones: [],
      activeStone: null,
      flashlightBattery: ECONOMY.flashlightMaxBattery,
      lastFlashSample: null,
      currentOffers: [],
      doubleBidActive: false,
      undoUsedOnStone: false,
      emergencyLoanUsedThisCycle: false,
      pendingDailyBonus: 0,
      artisanTokens: Math.max(4, this.state.artisanTokens || 4),
      seedChallengeMode: false,
      lastCutGrade: null,
      sawProgress: 0,
      washProgress: 0,
      isWashing: false,
      shelf: [],
      compendium: preservedCompendium,
      history: [],
      career: preservedCareer,
      modal: null,
    };
    this.generateMarketRound(true);
    this.showToast(
      dailyBonus > 0
        ? `开张大吉！已携工坊研玉津贴 ¥${initialCash.toLocaleString()} 入市！`
        : '开张大吉！先打灯瞧瞧三块生货再出手',
      'good'
    );
    this.persist();
  }

  /** 无损恢复上次本地存档（完整还原市场原石、已付款在手原石、交租日或通关态，杜绝吞石与刷档漏洞） */
  continueSavedGame() {
    const snap = loadGameData() || this.savedSnapshot;
    if (!snap || !snap.inProgress) {
      this.startNewGame();
      return false;
    }
    this._challengeBackup = null;
    this.state.day = snap.day || 1;
    this.state.round = snap.round || 1;
    this.state.shopLevel = Math.max(1, Math.min(SHOP_RANKS.length, snap.shopLevel || 1));
    this.state.cash = typeof snap.cash === 'number' ? snap.cash : ECONOMY.startCash;
    this.state.peakCash = snap.peakCash || this.state.cash;
    this.state.totalProfit = snap.totalProfit || 0;
    this.state.totalStonesCut = snap.totalStonesCut || 0;
    this.state.jackpotCount = snap.jackpotCount || 0;
    this.state.flopCount = snap.flopCount || 0;
    this.state.fakesSpotted = snap.fakesSpotted || 0;
    this.state.bestSingleProfit = snap.bestSingleProfit || 0;
    this.state.bestStoneSummary = snap.bestStoneSummary || null;
    this.state.endlessMode = Boolean(snap.endlessMode);
    this.state.shelf = Array.isArray(snap.shelf) ? snap.shelf : [];
    this.state.compendium = snap.compendium || this.state.compendium || {};
    this.state.history = Array.isArray(snap.history) ? snap.history : [];
    const snapCareer = this._extractCareerFromSnapshot(snap);
    const curCareer = this.state.career || snapCareer;
    this.state.career = {
      peakCash: Math.max(snapCareer.peakCash, curCareer.peakCash, this.state.peakCash),
      bestSingleProfit: Math.max(snapCareer.bestSingleProfit, curCareer.bestSingleProfit, this.state.bestSingleProfit),
      bestStoneSummary: snapCareer.bestSingleProfit >= curCareer.bestSingleProfit
        ? (snapCareer.bestStoneSummary || curCareer.bestStoneSummary)
        : (curCareer.bestStoneSummary || snapCareer.bestStoneSummary),
      totalStonesCut: Math.max(snapCareer.totalStonesCut, curCareer.totalStonesCut),
      jackpotCount: Math.max(snapCareer.jackpotCount, curCareer.jackpotCount),
      flopCount: Math.max(snapCareer.flopCount, curCareer.flopCount),
      victories: Math.max(snapCareer.victories || 0, curCareer.victories || 0),
      achievements: { ...(snapCareer.achievements || {}), ...(curCareer.achievements || {}) },
      history: snapCareer.history.length > 0 ? snapCareer.history.slice(0, 12) : curCareer.history.slice(0, 12),
    };
    this.state.emergencyLoanUsedThisCycle = Boolean(snap.emergencyLoanUsedThisCycle);
    this.state.dailyGiftClaimed = Boolean(snap.dailyGiftClaimed || snap.sidebarGiftClaimed);
    this.state.pendingDailyBonus = snap.pendingDailyBonus || snap.pendingSidebarBonus || 0;
    this.state.artisanTokens = typeof snap.artisanTokens === 'number' ? snap.artisanTokens : 4;
    this.state.doubleBidActive = Boolean(snap.doubleBidActive);
    this.state.undoUsedOnStone = Boolean(snap.undoUsedOnStone);
    this.state.flashlightBattery = typeof snap.flashlightBattery === 'number'
      ? snap.flashlightBattery
      : ECONOMY.flashlightMaxBattery;
    this.state.dailyEvent = DAILY_EVENTS.find((e) => e.id === snap.dailyEventId) || DAILY_EVENTS[0];
    this.state.seedChallengeMode = false;
    this.state.lastFlashSample = null;
    this.state.sawProgress = 0;
    this.state.washProgress = 0;
    this.state.isWashing = false;
    this.state.modal = null;

    // 还原当档市场原石（防止反复切回大厅白嫖刷货）
    if (Array.isArray(snap.marketStoneSpecs) && snap.marketStoneSpecs.length > 0) {
      this.state.marketStones = snap.marketStoneSpecs.map((s) => this._restoreStone(s)).filter(Boolean);
    } else {
      this.generateMarketRound(false);
    }

    // 还原进行中的原石与精确阶段
    const savedPhase = snap.savedPhase || PHASES.MARKET;
    const restoredActive = snap.activeStoneSpec ? this._restoreStone(snap.activeStoneSpec) : null;
    // 若活跃石与某块市场石同源，保持引用一致
    if (restoredActive && savedPhase === PHASES.INSPECT_BUY) {
      const idx = this.state.marketStones.findIndex((m) => m.seedCode === restoredActive.seedCode);
      if (idx >= 0) {
        this.state.marketStones[idx] = restoredActive;
      }
    }
    this.state.activeStone = restoredActive;
    this.state.lastCutGrade = restoredActive?.cutData?.verdictGrade || null;

    const stoneRequiredPhases = new Set([
      PHASES.INSPECT_BUY,
      PHASES.WORKBENCH_GRIND,
      PHASES.WORKBENCH_SAW,
      PHASES.SAW_ANIM,
      PHASES.WATER_WASH,
      PHASES.CUT_RESULT,
      PHASES.CARVING,
      PHASES.CARVE_SHOWCASE,
    ]);
    if (stoneRequiredPhases.has(savedPhase) && restoredActive) {
      if (savedPhase === PHASES.SAW_ANIM || savedPhase === PHASES.WATER_WASH) {
        // SAW_ANIM / WATER_WASH 切回大厅或重载后安全落入「蒙粉待泼水」状态，绝不卡死、绝不吞石、绝不重复计分
        if (restoredActive.cutData && !restoredActive.cutRevealed) {
          this.state.phase = PHASES.WATER_WASH;
          this.state.sawProgress = 1;
          this.state.washProgress = 0;
          this.state.isWashing = false;
          this.state.currentOffers = [];
        } else if (restoredActive.cutData && restoredActive.cutRevealed) {
          this.state.phase = PHASES.CUT_RESULT;
          this.state.currentOffers = generateBuyerOffers(restoredActive, 'cut', {
            shelfBonus: this.getTotalReputationBonus(),
            eventEffect: this.state.dailyEvent.effect,
            doubleBidActive: this.state.doubleBidActive,
          });
        } else {
          this.state.phase = PHASES.WORKBENCH_SAW;
          this.state.currentOffers = [];
        }
      } else {
        this.state.phase = savedPhase;
        if (savedPhase === PHASES.WORKBENCH_GRIND && restoredActive.revealedCount > 0) {
          const analysis = analyzeRevealedWindow(restoredActive);
          this.state.currentOffers = analysis.revealRatio >= 0.04
            ? generateBuyerOffers(restoredActive, 'window', {
                shelfBonus: this.getTotalReputationBonus(),
                eventEffect: this.state.dailyEvent.effect,
                doubleBidActive: this.state.doubleBidActive,
              })
            : [];
        } else if (savedPhase === PHASES.CUT_RESULT && restoredActive.cutData) {
          this.state.currentOffers = generateBuyerOffers(restoredActive, 'cut', {
            shelfBonus: this.getTotalReputationBonus(),
            eventEffect: this.state.dailyEvent.effect,
            doubleBidActive: this.state.doubleBidActive,
          });
        } else {
          this.state.currentOffers = [];
        }
      }
    } else if (savedPhase === PHASES.RENT_DAY || savedPhase === PHASES.VICTORY) {
      this.state.phase = savedPhase;
      this.state.activeStone = null;
      this.state.currentOffers = [];
    } else {
      this.state.phase = PHASES.MARKET;
      this.state.activeStone = null;
      this.state.currentOffers = [];
    }

    // 若在大厅刚领了工坊津贴后点续守，立即入账！
    if (this.state.pendingDailyBonus > 0) {
      this.state.cash += this.state.pendingDailyBonus;
      this._updateCashPeak();
      this.state.pendingDailyBonus = 0;
      this.persist(true);
    }

    this.showToast(`欢迎回铺！当前第 ${this.state.day} 天`, 'good');
    return true;
  }

  persist(inProgress = true) {
    const careerSnapshot = {
      peakCash: this.state.career.peakCash,
      bestSingleProfit: this.state.career.bestSingleProfit,
      bestStoneSummary: this.state.career.bestStoneSummary,
      totalStonesCut: this.state.career.totalStonesCut,
      jackpotCount: this.state.career.jackpotCount,
      flopCount: this.state.career.flopCount,
      victories: this.state.career.victories || 0,
      achievements: { ...(this.state.career.achievements || {}) },
      history: (this.state.career.history || []).slice(0, 12),
    };

    // 挑战赛不覆写主线存档进度，只同步图鉴、生涯纪录与隐私状态
    if (this.state.seedChallengeMode) {
      const base = this.savedSnapshot ? { ...this.savedSnapshot } : { inProgress: false };
      base.compendium = this.state.compendium;
      base.career = careerSnapshot;
      base.privacyAccepted = this.privacyAccepted;
      base.dailyGiftClaimed = this.state.dailyGiftClaimed;
      base.pendingDailyBonus = this.state.pendingDailyBonus;
      base.artisanTokens = this.state.artisanTokens;
      this.savedSnapshot = base;
      saveGameData(base);
      return;
    }

    const activePhase = this.state.phase;
    const isMetaOnlyPhase = activePhase === PHASES.TITLE || activePhase === PHASES.SPLASH;
    if (isMetaOnlyPhase && this.savedSnapshot) {
      const merged = {
        ...this.savedSnapshot,
        privacyAccepted: this.privacyAccepted,
        compendium: this.state.compendium,
        career: careerSnapshot,
        dailyGiftClaimed: this.state.dailyGiftClaimed,
        pendingDailyBonus: this.state.pendingDailyBonus,
        artisanTokens: this.state.artisanTokens,
      };
      this.savedSnapshot = merged;
      saveGameData(merged);
      return;
    }

    const resumable = inProgress && activePhase !== PHASES.BANKRUPT && !isMetaOnlyPhase;
    const snapshot = {
      inProgress: resumable,
      savedPhase: activePhase,
      privacyAccepted: this.privacyAccepted,
      day: this.state.day,
      round: this.state.round,
      shopLevel: this.state.shopLevel,
      cash: this.state.cash,
      peakCash: this.state.peakCash,
      totalProfit: this.state.totalProfit,
      totalStonesCut: this.state.totalStonesCut,
      jackpotCount: this.state.jackpotCount,
      flopCount: this.state.flopCount,
      fakesSpotted: this.state.fakesSpotted,
      bestSingleProfit: this.state.bestSingleProfit,
      bestStoneSummary: this.state.bestStoneSummary,
      endlessMode: this.state.endlessMode,
      shelf: this.state.shelf,
      compendium: this.state.compendium,
      history: this.state.history.slice(0, 12),
      career: careerSnapshot,
      emergencyLoanUsedThisCycle: this.state.emergencyLoanUsedThisCycle,
      dailyGiftClaimed: this.state.dailyGiftClaimed,
      pendingDailyBonus: this.state.pendingDailyBonus,
      artisanTokens: this.state.artisanTokens,
      doubleBidActive: this.state.doubleBidActive,
      undoUsedOnStone: this.state.undoUsedOnStone,
      flashlightBattery: this.state.flashlightBattery,
      dailyEventId: this.state.dailyEvent?.id || DAILY_EVENTS[0].id,
      marketStoneSpecs: this.state.marketStones.map((s) => this._serializeStone(s)),
      activeStoneSpec: this._serializeStone(this.state.activeStone),
    };
    this.savedSnapshot = snapshot;
    saveGameData(snapshot);
  }

  /** 生成当前档期的 3 块可选原石（全部使用纯 seedCode 确定性候选筛选，保证好友挑战码 100% 同款！） */
  generateMarketRound(fullBattery = false) {
    const day = this.state.day;
    const isNightMarket = this.state.round === ECONOMY.roundsPerDay && day >= 2;
    const tiers = isNightMarket
      ? ['budget', 'normal', 'night']
      : ['budget', 'normal', 'premium'];

    this.state.flashlightBattery = fullBattery
      ? ECONOMY.flashlightMaxBattery
      : Math.min(ECONOMY.flashlightMaxBattery, this.state.flashlightBattery + 45);
    this.state.lastFlashSample = null;
    this.state.doubleBidActive = false;
    this.state.undoUsedOnStone = false;

    const unlocked = QUARRIES.filter((q) => q.unlockDay <= Math.max(1, day)).slice();
    for (let i = unlocked.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng.next() * (i + 1));
      [unlocked[i], unlocked[j]] = [unlocked[j], unlocked[i]];
    }
    // 首档平价位优先倾向性价比高的小料场口（如后江/莫西沙），防止低资金局开局买不起
    const pickedQuarries = tiers.map((_, idx) => unlocked[idx % unlocked.length]);
    if (this.state.cash < 2400) {
      const cheapIdx = pickedQuarries.findIndex((q) => q.id === 'houjiang');
      if (cheapIdx > 0) {
        [pickedQuarries[0], pickedQuarries[cheapIdx]] = [pickedQuarries[cheapIdx], pickedQuarries[0]];
      }
    }

    const ev = this.state.dailyEvent?.effect || {};
    const seedMod = 32 * 32 * 32 * 32;

    const pickCandidateStone = (quarryId, tierHint, masterIdx) => {
      const wantsFake = day >= 2 && (ev.fakeBonus > 0 || masterIdx === 2) &&
        this.rng.chance(Math.max(0, (ev.fakeBonus || 0) * 0.75 + (masterIdx === 2 ? 0.08 : 0)));
      const wantsBoom = (ev.speciesBonus || 0) > 0 || tierHint === 'night';
      const attempts = tierHint === 'budget' ? 6 : (wantsFake ? 14 : (wantsBoom ? 5 : 3));
      const candidates = [];
      for (let k = 0; k < attempts; k++) {
        const rawSeed = Math.floor(this.rng.next() * seedMod);
        const st = generateStone({ day, quarryId, rawSeed, masterIdx });
        candidates.push(st);
        if (wantsFake && st.isFakeCrust) return st;
      }
      if (tierHint === 'budget') {
        candidates.sort((a, b) => a.askingPrice - b.askingPrice);
        return candidates[0];
      }
      if (tierHint === 'night' || tierHint === 'premium') {
        candidates.sort((a, b) => (b.askingPrice + b.species.tier * 600) - (a.askingPrice + a.species.tier * 600));
        return candidates[0];
      }
      return candidates[Math.floor(candidates.length / 2)];
    };

    const pickLuckyFirstStone = () => {
      const checkLucky = (st) => (
        !st.isFakeCrust &&
        st.askingPrice <= 1400 &&
        st.species.tier >= 3 &&
        st.jadeColor.tier >= 3 &&
        st.clues.songhuaSpots.length > 0 &&
        st.trueValue >= st.askingPrice * 2.1
      );
      // 仅使用纯 seedCode 确定性生成，保证好友挑战码 100% 逐像素同款！
      for (let k = 0; k < 320; k++) {
        const rawSeed = Math.floor(this.rng.next() * seedMod);
        const st = generateStone({ day: 1, quarryId: 'houjiang', rawSeed, masterIdx: 0 });
        if (checkLucky(st)) {
          st.isLuckyGuide = true;
          return st;
        }
      }
      for (let rawSeed = 1; rawSeed < 8000; rawSeed++) {
        const st = generateStone({ day: 1, quarryId: 'houjiang', rawSeed, masterIdx: 0 });
        if (checkLucky(st)) {
          st.isLuckyGuide = true;
          return st;
        }
      }
      return pickCandidateStone('houjiang', 'budget', 0);
    };

    const isOpeningRound = day === 1 && this.state.round === 1 && !this.state.endlessMode;
    let nonOpeningQuarries = null;
    if (isOpeningRound) {
      nonOpeningQuarries = unlocked.filter((q) => q.id !== 'houjiang');
    }
    this.state.marketStones = tiers.map((tierHint, idx) => {
      if (isOpeningRound && idx === 0) {
        return pickLuckyFirstStone();
      }
      const q = (isOpeningRound && nonOpeningQuarries && nonOpeningQuarries.length > 0)
        ? nonOpeningQuarries[(idx - 1) % nonOpeningQuarries.length]
        : pickedQuarries[idx];
      return pickCandidateStone(q.id, tierHint, idx);
    });
  }

  /** 通过同款挑战码载入指定原石，与好友切 100% 一模一样的石头！ */
  loadSeedChallenge(codeInput) {
    const parsed = parseStoneSeed(codeInput);
    if (!parsed) {
      this.showToast('挑战码格式有误，示例：QING-7K4M9A', 'warn');
      return { ok: false, error: 'INVALID_SEED' };
    }
    const quarry = QUARRIES[parsed.quarryIdx % QUARRIES.length];
    const stone = generateStone({
      day: parsed.day,
      quarryId: quarry.id,
      rawSeed: parsed.rawSeed,
    });
    // 备份主线现场，挑战结束无损退回（不污染主线资金、统计与存档）
    if (!this.state.seedChallengeMode) {
      if (
        this.state.phase !== PHASES.TITLE &&
        this.state.phase !== PHASES.SPLASH &&
        this.state.phase !== PHASES.BANKRUPT
      ) {
        this.persist(true);
      }
      const returnPhase = this.state.phase === PHASES.SPLASH ? PHASES.TITLE : this.state.phase;
      this._challengeBackup = {
        returnPhase,
        activeStone: this.state.activeStone,
        flashlightBattery: this.state.flashlightBattery,
        currentOffers: this.state.currentOffers,
        doubleBidActive: this.state.doubleBidActive,
        undoUsedOnStone: this.state.undoUsedOnStone,
        lastCutGrade: this.state.lastCutGrade,
        sawProgress: this.state.sawProgress,
        washProgress: this.state.washProgress,
        isWashing: this.state.isWashing,
      };
      this.state.challengeReturnPhase = returnPhase;
    }

    // 同款挑战模式免压本金入局体验（以原石标价计算纯盈亏率发战报）
    stone.currentPrice = stone.askingPrice;
    stone.purchasePrice = stone.askingPrice;
    this.state.seedChallengeMode = true;
    this.state.activeStone = stone;
    this.state.flashlightBattery = ECONOMY.flashlightMaxBattery;
    this.state.lastFlashSample = null;
    this.state.doubleBidActive = false;
    this.state.undoUsedOnStone = false;
    this.state.sawProgress = 0;
    this.state.washProgress = 0;
    this.state.isWashing = false;
    this.state.currentOffers = [];
    this.state.modal = null;
    this.state.phase = PHASES.WORKBENCH_GRIND;
    this.showToast(`同款挑战已载入：${parsed.code}（${quarry.name}）`, 'good');
    return { ok: true, stone };
  }

  _exitSeedChallenge(overridePhase = null) {
    const backup = this._challengeBackup;
    this._challengeBackup = null;
    this.state.seedChallengeMode = false;
    this.state.activeStone = backup?.activeStone || null;
    this.state.flashlightBattery = backup?.flashlightBattery ?? ECONOMY.flashlightMaxBattery;
    this.state.currentOffers = backup?.currentOffers || [];
    this.state.doubleBidActive = Boolean(backup?.doubleBidActive);
    this.state.undoUsedOnStone = Boolean(backup?.undoUsedOnStone);
    this.state.lastCutGrade = backup?.lastCutGrade || null;
    this.state.sawProgress = backup?.sawProgress || 0;
    this.state.washProgress = backup?.washProgress || 0;
    this.state.isWashing = Boolean(backup?.isWashing);
    this.state.lastFlashSample = null;
    this.state.modal = null;
    const target = overridePhase || backup?.returnPhase || PHASES.MARKET;
    this.state.phase = target;
    if (target === PHASES.MARKET && this.state.marketStones.length === 0) {
      this.generateMarketRound(true);
    }
    this.persist(this.hasSavedRun());
  }

  /** 从早市挑中一块原石进入案几打灯 & 砍价 */
  selectMarketStone(index) {
    if (this.state.phase !== PHASES.MARKET) return false;
    const stone = this.state.marketStones[index];
    if (!stone || stone.walkedAway) {
      this.showToast('这块料货主已收摊，请另择他石', 'warn');
      return false;
    }
    this.state.activeStone = stone;
    this.state.lastFlashSample = null;
    this.state.phase = PHASES.INSPECT_BUY;
    return true;
  }

  backToMarket() {
    if (this.state.phase !== PHASES.INSPECT_BUY) return false;
    this.state.activeStone = null;
    this.state.lastFlashSample = null;
    this.state.phase = PHASES.MARKET;
    return true;
  }

  /** 强光打灯（消耗手电电量；电量耗尽可使用神光透视或凭皮壳判断） */
  useFlashlight(nx, ny, dtSec = 0.016) {
    const stone = this.state.activeStone;
    if (!stone) return null;
    if (this.state.flashlightBattery <= 0 && !stone.scannedWithXray) {
      return {
        onStone: false,
        outOfBattery: true,
        waterHeadText: '手电电量耗尽 · 可开启工坊神光透视',
        clueBadge: null,
      };
    }
    if (!stone.scannedWithXray) {
      this.state.flashlightBattery = Math.max(
        0,
        this.state.flashlightBattery - ECONOMY.flashlightDrainPerSec * dtSec
      );
    }
    const sample = sampleFlashlightAt(stone, nx, ny);
    this.state.lastFlashSample = sample;
    if (sample.clueBadge && sample.clueBadge.includes('胶缝') && stone.isFakeCrust && !stone._fakeSpottedRecorded) {
      stone._fakeSpottedRecorded = true;
      this.state.fakesSpotted++;
      if (this.checkAchievements({ stone }).length > 0) {
        this.persist();
      }
    }
    return sample;
  }

  /** 三档议价：'gentle'(-12%) / 'firm'(-24%) / 'bold'(-36%) */
  haggleActiveStone(level = 'gentle') {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.INSPECT_BUY) {
      return { ok: false, reason: 'INVALID_PHASE' };
    }
    if (stone.walkedAway) {
      return { ok: false, reason: 'WALKED_AWAY' };
    }
    if (stone.haggleAttempts >= 3) {
      this.showToast('已到货主底线，不能再砍啦', 'warn');
      return { ok: false, reason: 'MAX_HAGGLE' };
    }

    const discountMap = { gentle: 0.12, firm: 0.24, bold: 0.36 };
    const reqDrop = discountMap[level] || 0.12;
    const targetPrice = Math.max(
      300,
      Math.round((stone.currentPrice * (1 - reqDrop)) / 50) * 50
    );
    const floorPrice = Math.round((stone.askingPrice * stone.master.discountFloor) / 50) * 50;

    stone.haggleAttempts++;

    if (targetPrice >= floorPrice) {
      // 成功砍价！
      stone.currentPrice = targetPrice;
      const msg = stone.master.quotes.accept;
      this.showToast(`砍价成功！成交价降至 ¥${stone.currentPrice.toLocaleString()}`, 'good');
      return { ok: true, accepted: true, newPrice: stone.currentPrice, dialogue: msg };
    }

    // 砍太狠，触及底线：扣耐心值，可能让步一点或直接翻脸！
    const moodDrop = level === 'bold' ? 2 : 1;
    stone.masterMood = Math.max(0, stone.masterMood - moodDrop);

    if (stone.masterMood <= 0) {
      stone.walkedAway = true;
      this.showToast(`${stone.master.name}翻脸收摊了！`, 'bad');
      return { ok: true, accepted: false, walkedAway: true, dialogue: stone.master.quotes.walked };
    }

    // 给个折中还价（往底线靠近一半）
    const counterPrice = Math.max(
      floorPrice,
      Math.round(((stone.currentPrice + floorPrice) * 0.52) / 50) * 50
    );
    stone.currentPrice = counterPrice;
    this.showToast(`货主皱眉让步至 ¥${counterPrice.toLocaleString()}`, 'warn');
    return {
      ok: true,
      accepted: false,
      walkedAway: false,
      newPrice: counterPrice,
      dialogue: stone.master.quotes.annoyed,
    };
  }

  /** 拍板买下原石，转入开窗工作台 */
  buyActiveStone() {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.INSPECT_BUY) {
      return { ok: false, reason: 'INVALID_PHASE' };
    }
    if (stone.walkedAway) {
      this.showToast('货主已经收摊了！可请老友说情挽回或另选他石', 'warn');
      return { ok: false, reason: 'WALKED_AWAY' };
    }
    if (this.state.cash < stone.currentPrice) {
      this.showToast('手头玉币不足！可尝试砍价或典当博古架藏品', 'bad');
      return { ok: false, reason: 'INSUFFICIENT_CASH' };
    }

    this.state.cash -= stone.currentPrice;
    stone.purchasePrice = stone.currentPrice;
    this.state.currentOffers = [];
    this.state.doubleBidActive = false;
    this.state.undoUsedOnStone = false;
    this.state.phase = PHASES.WORKBENCH_GRIND;
    this.showToast(`已入手 ${stone.quarry.name} 原石！长按砂轮开窗看肉`, 'good');
    this.persist();
    return { ok: true, stone };
  }

  /** 砂轮开窗刮擦 */
  grindAt(nx, ny, brushNorm = 0.11) {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.WORKBENCH_GRIND) return { revealed: 0 };
    const newly = grindWindowAt(stone, nx, ny, brushNorm);
    const analysis = analyzeRevealedWindow(stone);
    if (analysis.looksFakeExposed && stone.isFakeCrust && !stone._fakeSpottedRecorded) {
      stone._fakeSpottedRecorded = true;
      this.state.fakesSpotted++;
      if (this.checkAchievements({ stone }).length > 0) {
        this.persist();
      }
    }
    if (newly > 0 && analysis.revealRatio >= 0.04) {
      this.state.currentOffers = generateBuyerOffers(stone, 'window', {
        shelfBonus: this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus(),
        eventEffect: this.state.seedChallengeMode ? null : this.state.dailyEvent.effect,
        doubleBidActive: this.state.doubleBidActive,
      });
    }
    return { revealed: newly, analysis };
  }

  /** 切换到油锯划线切石模式 */
  enterSawPhase() {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.WORKBENCH_GRIND) return false;
    this.state.phase = PHASES.WORKBENCH_SAW;
    this.showToast('在原石上划出一刀！尽量避开高绿手镯位', 'info');
    return true;
  }

  /** 返回开窗模式（未下刀前可反悔） */
  backToGrindPhase() {
    if (this.state.phase !== PHASES.WORKBENCH_SAW) return false;
    this.state.phase = PHASES.WORKBENCH_GRIND;
    return true;
  }

  /** 统一切开揭晓结算（幂等防重复计分：供 performCut 与 WATER_WASH 揭晓共用） */
  _finalizeCutReveal(stone) {
    if (!stone || !stone.cutData) return null;
    const cutData = stone.cutData;
    this.state.lastCutGrade = cutData.verdictGrade;

    if (!stone.cutRevealed) {
      stone.cutRevealed = true;
      if (!this.state.seedChallengeMode) {
        this.state.totalStonesCut++;
        this.state.career.totalStonesCut++;
        if (cutData.verdictGrade === 'JACKPOT' || cutData.verdictGrade === 'BIG_WIN') {
          this.state.jackpotCount++;
          this.state.career.jackpotCount++;
        } else if (cutData.verdictGrade === 'FLOP') {
          this.state.flopCount++;
          this.state.career.flopCount++;
        }
      }
      this._recordCompendium(stone, null, cutData.finalValue);
      this.checkAchievements({ stone, cut: cutData });
    }

    this.state.currentOffers = generateBuyerOffers(stone, 'cut', {
      shelfBonus: this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus(),
      eventEffect: this.state.seedChallengeMode ? null : this.state.dailyEvent.effect,
      doubleBidActive: this.state.doubleBidActive,
    });

    this.state.phase = PHASES.CUT_RESULT;
    this.showToast(
      stone.isFakeCrust
        ? '一刀见素！外层竟是贴皮染色料！'
        : `${cutData.verdictTitle}！切出【${stone.species.name}·${stone.jadeColor.name}】`,
      cutData.verdictGrade === 'FLOP' || cutData.verdictGrade === 'LOSS' ? 'warn' : 'good'
    );
    this.persist();
    return cutData;
  }

  /** 启动油锯推进动画阶段（SAW_ANIM ≈ 1.15s -> WATER_WASH 蒙粉待冲 -> CUT_RESULT） */
  beginSawCut(p1, p2) {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.WORKBENCH_SAW) return null;

    const cutData = evaluateCutLine(stone, p1, p2);
    stone.cutData = cutData;
    stone.cutRevealed = false;
    this.state.lastCutGrade = cutData.verdictGrade;
    this.state.sawProgress = 0;
    this.state.washProgress = 0;
    this.state.isWashing = false;
    this.state.phase = PHASES.SAW_ANIM;
    this.persist();
    return cutData;
  }

  /** 推进油锯沿墨线高速切割动画（总时长 1.15 秒） */
  tickSawAnim(dtSec) {
    if (this.state.phase !== PHASES.SAW_ANIM) return { done: false, progress: 0 };
    this.state.sawProgress = Math.min(1, this.state.sawProgress + dtSec / 1.15);
    if (this.state.sawProgress >= 1) {
      this.finishSawAnim();
      return { done: true, progress: 1, cutData: this.state.activeStone?.cutData || null };
    }
    return { done: false, progress: this.state.sawProgress };
  }

  /** 锯穿瞬间分瓣进入「泼清水冲面揭晓」阶段 */
  finishSawAnim() {
    const stone = this.state.activeStone;
    if (this.state.phase !== PHASES.SAW_ANIM || !stone?.cutData) return false;
    this.state.sawProgress = 1;
    this.state.washProgress = 0;
    this.state.isWashing = false;
    this.state.phase = PHASES.WATER_WASH;
    this.showToast('原石轰然分瓣！泼一瓢清水冲粉见真容！', 'info');
    this.persist();
    return true;
  }

  /** 点击大按钮一键泼清水冲刷（0.65s 弧形水波揭晓真容） */
  triggerWaterWash() {
    if (this.state.phase !== PHASES.WATER_WASH || !this.state.activeStone?.cutData) return false;
    this.state.isWashing = true;
    return true;
  }

  /** 手指在石面滑擦冲刷湿粉（滑刷过 70% 后自动顺势冲尽） */
  scrubWaterWash(delta = 0.085) {
    if (this.state.phase !== PHASES.WATER_WASH || !this.state.activeStone?.cutData) {
      return { done: false, progress: 0 };
    }
    this.state.washProgress = Math.min(1, this.state.washProgress + delta);
    if (this.state.washProgress >= 0.68) {
      this.state.isWashing = true;
    }
    if (this.state.washProgress >= 1) {
      const cutData = this.completeWaterWash();
      return { done: true, progress: 1, cutData };
    }
    return { done: false, progress: this.state.washProgress };
  }

  /** 推进清水冲面水波动画（约 0.65 秒） */
  tickWaterWash(dtSec) {
    if (this.state.phase !== PHASES.WATER_WASH || !this.state.isWashing) {
      return { done: false, progress: this.state.washProgress };
    }
    this.state.washProgress = Math.min(1, this.state.washProgress + dtSec / 0.65);
    if (this.state.washProgress >= 1) {
      const cutData = this.completeWaterWash();
      return { done: true, progress: 1, cutData };
    }
    return { done: false, progress: this.state.washProgress };
  }

  /** 冲粉完成，正式揭晓真容并转入 CUT_RESULT */
  completeWaterWash() {
    const stone = this.state.activeStone;
    if (this.state.phase !== PHASES.WATER_WASH || !stone?.cutData) return null;
    this.state.washProgress = 1;
    this.state.isWashing = false;
    return this._finalizeCutReveal(stone);
  }

  /** 亲手划出一刀（瞬切直达结果，保留供程序化调用与单测直连） */
  performCut(p1, p2) {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.WORKBENCH_SAW) return null;

    const cutData = evaluateCutLine(stone, p1, p2);
    stone.cutData = cutData;
    stone.cutRevealed = false;
    return this._finalizeCutReveal(stone);
  }

  /** 带窗出手 / 切后卖明料（选择第 offerIdx 位买手，默认最高价第 0 位） */
  sellStoneToBuyer(offerIdx = 0) {
    const stone = this.state.activeStone;
    if (!stone) return { ok: false, reason: 'NO_STONE' };
    if (this.state.phase !== PHASES.WORKBENCH_GRIND && this.state.phase !== PHASES.CUT_RESULT) {
      return { ok: false, reason: 'INVALID_PHASE' };
    }
    const mode = this.state.phase === PHASES.WORKBENCH_GRIND ? 'window' : 'cut';
    if (this.state.currentOffers.length === 0) {
      this.state.currentOffers = generateBuyerOffers(stone, mode, {
        shelfBonus: this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus(),
        eventEffect: this.state.seedChallengeMode ? null : this.state.dailyEvent.effect,
        doubleBidActive: this.state.doubleBidActive,
      });
    }
    const offer = this.state.currentOffers[offerIdx] || this.state.currentOffers[0];
    const salePrice = offer.price;
    const profit = salePrice - (stone.purchasePrice || stone.currentPrice);

    if (!this.state.seedChallengeMode) {
      this.state.cash += salePrice;
      this._recordSaleStats(
        profit,
        {
          seedCode: stone.seedCode,
          quarryName: stone.quarry.name,
          speciesName: stone.species.name,
          colorName: stone.jadeColor.name,
          profit,
          salePrice,
        },
        {
          day: this.state.day,
          seedCode: stone.seedCode,
          quarryName: stone.quarry.name,
          resultLabel: mode === 'window' ? '带窗出手' : (stone.cutData?.verdictTitle || '明料成交'),
          buyerName: offer.buyer.name,
          cost: stone.purchasePrice,
          revenue: salePrice,
          profit,
        }
      );
    }

    const deltaText = profit >= 0
      ? `净赚 +¥${Math.round(profit).toLocaleString('en-US')}`
      : `净亏 -¥${Math.abs(Math.round(profit)).toLocaleString('en-US')}`;
    this.showToast(
      `售予${offer.buyer.name} ¥${Math.round(salePrice).toLocaleString('en-US')}（${deltaText}）`,
      profit >= 0 ? 'good' : 'warn'
    );

    if (this.state.seedChallengeMode) {
      this._exitSeedChallenge();
      return { ok: true, salePrice, profit, mode };
    }

    this._advanceRound();
    return { ok: true, salePrice, profit, mode };
  }

  /** 进入精雕工坊挑选器型 */
  enterCarvingPhase() {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.CUT_RESULT) return false;
    if (stone.isFakeCrust || stone.species.tier === 0) {
      this.showToast('砖头废料不堪入刀，直接出手吧', 'warn');
      return false;
    }
    this.state.phase = PHASES.CARVING;
    this.showToast('挑选传世器型，成器可再增值或登博古架', 'info');
    this.persist();
    return true;
  }

  /** 从巧雕工坊返回切开明料页并落盘（确保重载进巧雕后退回时买手报价完整可用） */
  backToCutResult() {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.CARVING) return false;
    if (stone.cutData && this.state.currentOffers.length === 0) {
      this.state.currentOffers = generateBuyerOffers(stone, 'cut', {
        shelfBonus: this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus(),
        eventEffect: this.state.seedChallengeMode ? null : this.state.dailyEvent.effect,
        doubleBidActive: this.state.doubleBidActive,
      });
    }
    this.state.phase = PHASES.CUT_RESULT;
    this.persist();
    return true;
  }

  /** 执行精雕加工（masterFree=true 表示大师妙手免工费精雕且必出上品） */
  craftCarving(carvingId, { masterFree = false } = {}) {
    const stone = this.state.activeStone;
    if (!stone || this.state.phase !== PHASES.CARVING) return { ok: false, reason: 'INVALID_PHASE' };

    const options = getAvailableCarvings(stone);
    const chosen = options.find((c) => c.id === carvingId);
    if (!chosen || !chosen.available) {
      this.showToast(chosen?.lockedReason || '当前料子不支持此器型', 'warn');
      return { ok: false, reason: 'LOCKED_CARVING' };
    }

    const craftCost = masterFree ? 0 : chosen.craftCost;
    if (!this.state.seedChallengeMode && this.state.cash < craftCost) {
      this.showToast(`雕工费不足 ¥${craftCost.toLocaleString()}，可使用大师妙手免工费精雕！`, 'warn');
      return { ok: false, reason: 'INSUFFICIENT_CASH' };
    }
    if (!this.state.seedChallengeMode) {
      this.state.cash -= craftCost;
    }

    const baseVal = stone.cutData ? stone.cutData.finalValue : stone.trueValue;
    const roll = masterFree ? 0.88 + this.rng.next() * 0.12 : this.rng.next();
    let mult = chosen.minMult + (chosen.maxMult - chosen.minMult) * roll;
    if (!this.state.seedChallengeMode && this.state.dailyEvent?.effect?.carveBonus) {
      mult *= (1 + this.state.dailyEvent.effect.carveBonus);
    }
    const shelfBonus = this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus();
    const finalPrice = Math.round((baseVal * mult * (1 + shelfBonus)) / 10) * 10;

    const qualityTitle = roll > 0.82 ? '传世大师品' : (roll > 0.45 ? '工艺上品' : '雅致佳作');
    const carvedItem = {
      id: `carve-${Date.now()}-${Math.floor(this.rng.next() * 999)}`,
      carvingId: chosen.id,
      carvingName: chosen.name,
      qualityTitle,
      speciesId: stone.species.id,
      speciesName: stone.species.name,
      colorId: stone.jadeColor.id,
      colorName: stone.jadeColor.name,
      colorHex: stone.jadeColor.base,
      glowHex: stone.jadeColor.glow,
      deepHex: stone.jadeColor.deep,
      dualGreen: Boolean(stone.jadeColor.dualGreen),
      translucency: stone.species.translucency,
      quarryName: stone.quarry.name,
      seedCode: stone.seedCode,
      value: finalPrice,
      pawnValue: Math.round((finalPrice * 0.82) / 10) * 10,
      shelfBonus: chosen.shelfBonus,
      craftCost,
      purchasePrice: stone.purchasePrice,
    };

    stone.carvedItem = carvedItem;
    this._recordCompendium(stone, carvedItem, finalPrice);
    this.checkAchievements({ stone, carvedItem });
    this.state.phase = PHASES.CARVE_SHOWCASE;
    this.showToast(`巧雕落成【${stone.species.name}${stone.jadeColor.name}·${chosen.name}】！`, 'good');
    this.persist();
    return { ok: true, carvedItem };
  }

  /** 将雕好的成品当场高价售出 */
  sellCarvedItem() {
    const stone = this.state.activeStone;
    const item = stone?.carvedItem;
    if (!item || this.state.phase !== PHASES.CARVE_SHOWCASE) return { ok: false };

    const profit = item.value - (item.purchasePrice + item.craftCost);
    if (!this.state.seedChallengeMode) {
      this.state.cash += item.value;
      this._recordSaleStats(
        profit,
        {
          seedCode: item.seedCode,
          quarryName: item.quarryName,
          speciesName: item.speciesName,
          colorName: item.colorName,
          carvingName: item.carvingName,
          profit,
          salePrice: item.value,
        },
        {
          day: this.state.day,
          seedCode: item.seedCode,
          quarryName: item.quarryName,
          resultLabel: `巧雕·${item.carvingName}`,
          buyerName: '翠微阁拍卖',
          cost: item.purchasePrice + item.craftCost,
          revenue: item.value,
          profit,
        }
      );
    }

    const deltaText = profit >= 0
      ? `净赚 +¥${Math.round(profit).toLocaleString('en-US')}`
      : `净亏 -¥${Math.abs(Math.round(profit)).toLocaleString('en-US')}`;
    this.showToast(
      `成品拍出 ¥${Math.round(item.value).toLocaleString('en-US')}（${deltaText}）`,
      profit >= 0 ? 'good' : 'warn'
    );
    if (this.state.seedChallengeMode) {
      this._exitSeedChallenge();
      return { ok: true, value: item.value, profit };
    }
    this._advanceRound();
    return { ok: true, value: item.value, profit };
  }

  /** 将雕好的成品收入镇店博古架（提供永久出价加成 + 可应急典当） */
  keepCarvedOnShelf() {
    const stone = this.state.activeStone;
    const item = stone?.carvedItem;
    if (!item || this.state.phase !== PHASES.CARVE_SHOWCASE) return { ok: false, reason: 'INVALID_PHASE' };
    if (this.state.seedChallengeMode) {
      this.showToast('同款挑战赛成品不入本局博古架，可直接结算战绩', 'warn');
      return { ok: false, reason: 'CHALLENGE_MODE' };
    }
    if (this.state.shelf.length >= ECONOMY.maxShelfSlots) {
      this.showToast('博古架 6 席已满！请先去博古架典当一件旧藏，或直接售出', 'warn');
      return { ok: false, reason: 'SHELF_FULL' };
    }

    this.state.shelf.push(item);
    this.checkAchievements({});
    this.showToast(`【${item.carvingName}】已登博古架！全场出价 +${Math.round(item.shelfBonus * 100)}%`, 'good');
    this._advanceRound();
    return { ok: true, item };
  }

  /** 典当博古架上的藏品换取现金（交租救命利器） */
  pawnShelfItem(index) {
    const item = this.state.shelf[index];
    if (!item) return { ok: false };
    this.state.shelf.splice(index, 1);
    const payout = item.pawnValue || Math.round(item.value * 0.82);
    this.state.cash += payout;
    this._updateCashPeak();
    this.showToast(`典当【${item.carvingName}】回款 ¥${payout.toLocaleString()}`, 'good');
    this.persist();
    return { ok: true, payout, item };
  }

  /** 跳过本档期（没看中好料或防资金链断裂时直接进下一场） */
  skipMarketRound() {
    if (this.state.phase !== PHASES.MARKET) return false;
    this.showToast('谨慎观望，转入下一档早市', 'info');
    this._advanceRound();
    return true;
  }

  /** 推进档期 / 天数 / 触发三日交租日 */
  _advanceRound() {
    this.state.activeStone = null;
    this.state.lastFlashSample = null;
    this.state.currentOffers = [];
    this.state.doubleBidActive = false;
    this.state.undoUsedOnStone = false;

    if (this.state.round < ECONOMY.roundsPerDay) {
      this.state.round++;
      this.state.phase = PHASES.MARKET;
      this.generateMarketRound();
      this.persist();
      return;
    }

    // 当天 3 档结束，检查今天是否是交租日！
    const rentInfo = this.getCurrentRentInfo();
    if (this.state.day === rentInfo.day) {
      this.state.phase = PHASES.RENT_DAY;
      this.persist();
      return;
    }

    // 进入下一天
    this._startNextDay();
  }

  _startNextDay() {
    this.state.day++;
    this.state.round = 1;
    // 切换每日风云事件
    this.state.dailyEvent = this.rng.pick(DAILY_EVENTS);
    this.state.phase = PHASES.MARKET;
    this.generateMarketRound(true);
    this.persist();
  }

  /** 交租结算 */
  payRent() {
    if (this.state.phase !== PHASES.RENT_DAY) return { ok: false, reason: 'INVALID_PHASE' };
    const rent = this.getCurrentRentInfo();
    if (this.state.cash < rent.amount) {
      this.showToast(`玉币尚差 ¥${(rent.amount - this.state.cash).toLocaleString()}，可典当藏品或申请应急周转！`, 'bad');
      return { ok: false, reason: 'INSUFFICIENT_CASH', shortage: rent.amount - this.state.cash };
    }

    this.state.cash -= rent.amount;
    this.state.emergencyLoanUsedThisCycle = false;

    // 缴清每期 3 日铺租自动晋升铺面等级（Lv.1 → Lv.5，每阶永久增加 +3% 口碑出价加成）
    const prevLevel = this.state.shopLevel || 1;
    this.state.shopLevel = Math.min(SHOP_RANKS.length, prevLevel + 1);
    const newRank = this.getShopRankInfo();

    // 检查是否通关第 15 天终局公盘！
    if (rent.day === 15 && !this.state.endlessMode) {
      this.state.shopLevel = SHOP_RANKS.length;
      this.state.career.victories = (this.state.career.victories || 0) + 1;
      this.state.phase = PHASES.VICTORY;
      this.checkAchievements({});
      this.showToast('恭喜拿下【玉王公盘标王】！晋升【Lv.5 公盘玉王府】！', 'good');
      this.persist();
      return { ok: true, victory: true, shopRank: this.getShopRankInfo() };
    }

    const rankUpText = newRank.level > prevLevel
      ? `晋升【${newRank.title}】（口碑出价 +${Math.round(newRank.offerBonus * 100)}%）`
      : '新商路开启';
    this.showToast(`已缴清【${rent.title}】！${rankUpText}`, 'good');
    this._startNextDay();
    return { ok: true, victory: false, shopRank: newRank };
  }

  /** 通关后继续挑战无尽公盘宗师模式 */
  enterEndlessMode() {
    if (this.state.phase !== PHASES.VICTORY) return false;
    this.state.endlessMode = true;
    this._startNextDay();
    this.showToast('已进入【无尽公盘宗师榜】，再创天价神话！', 'good');
    return true;
  }

  /** 实在交不起租时宣告破产歇业 */
  declareBankruptcy() {
    if (this.state.phase !== PHASES.RENT_DAY) return false;
    this.state.phase = PHASES.BANKRUPT;
    this.persist(false);
    return true;
  }

  /** 原生工坊研玉助益统一结算（带幂等防重入护栏） */
  grantAdReward(placement) {
    const stone = this.state.activeStone;
    switch (placement) {
      case 'xray_full_scan': {
        if (!stone || stone.scannedWithXray) return { ok: false, reason: 'ALREADY_SCANNED' };
        stone.scannedWithXray = true;
        this.state.flashlightBattery = ECONOMY.flashlightMaxBattery;
        if (stone.isFakeCrust && !stone._fakeSpottedRecorded) {
          stone._fakeSpottedRecorded = true;
          this.state.fakesSpotted++;
          this.checkAchievements({ stone });
        }
        this.showToast(
          stone.isFakeCrust
            ? '神光透视警告：发现人工贴皮胶缝！内里为砖头假料！'
            : `神光透视：${stone.species.name} · ${stone.jadeColor.name}${stone.braceletZone ? ' · 藏手镯位！' : ''}`,
          stone.isFakeCrust ? 'bad' : 'good'
        );
        this.persist();
        return { ok: true, isFake: stone.isFakeCrust };
      }
      case 'extra_haggle_chance': {
        if (!stone || !stone.walkedAway) return { ok: false, reason: 'NOT_WALKED_AWAY' };
        stone.walkedAway = false;
        stone.masterMood = Math.max(2, stone.master.patience);
        stone.haggleAttempts = Math.max(0, stone.haggleAttempts - 1);
        stone.currentPrice = Math.max(300, Math.round((stone.currentPrice * 0.88) / 50) * 50);
        this.showToast(`老友说情成功！货主回心转意降至 ¥${stone.currentPrice.toLocaleString()}`, 'good');
        this.persist();
        return { ok: true, newPrice: stone.currentPrice };
      }
      case 'regret_blade_undo': {
        if (!stone || this.state.phase !== PHASES.CUT_RESULT || this.state.undoUsedOnStone) {
          return { ok: false };
        }
        this.state.undoUsedOnStone = true;
        // 撤回上一刀统计计数避免反复切-悔刀虚增战绩（重载进 CUT_RESULT 时亦从 cutData 兜底读取品级）
        const cutGrade = this.state.lastCutGrade || stone.cutData?.verdictGrade || null;
        if (!this.state.seedChallengeMode) {
          this.state.totalStonesCut = Math.max(0, this.state.totalStonesCut - 1);
          this.state.career.totalStonesCut = Math.max(0, this.state.career.totalStonesCut - 1);
          if (cutGrade === 'JACKPOT' || cutGrade === 'BIG_WIN') {
            this.state.jackpotCount = Math.max(0, this.state.jackpotCount - 1);
            this.state.career.jackpotCount = Math.max(0, this.state.career.jackpotCount - 1);
          } else if (cutGrade === 'FLOP') {
            this.state.flopCount = Math.max(0, this.state.flopCount - 1);
            this.state.career.flopCount = Math.max(0, this.state.career.flopCount - 1);
          }
        }
        this.state.lastCutGrade = null;
        stone.cutData = null;
        stone.cutRevealed = false;
        this.state.sawProgress = 0;
        this.state.washProgress = 0;
        this.state.isWashing = false;
        this.state.phase = PHASES.WORKBENCH_GRIND;
        this.state.currentOffers = generateBuyerOffers(stone, 'window', {
          shelfBonus: this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus(),
          eventEffect: this.state.seedChallengeMode ? null : this.state.dailyEvent.effect,
          doubleBidActive: this.state.doubleBidActive,
        });
        this.showToast('悔刀生效！原石已复原至开窗态，可重选刀路或带窗脱手！', 'good');
        this.persist();
        return { ok: true };
      }
      case 'master_instant_carve': {
        return { ok: true, grantMasterFree: true };
      }
      case 'pawnshop_rescue': {
        if (this.state.emergencyLoanUsedThisCycle) {
          this.showToast('本租期应急周转已使用过一次', 'warn');
          return { ok: false, reason: 'ALREADY_USED' };
        }
        const rent = this.getCurrentRentInfo();
        const cycleIdx = Math.min(rent.cycleIndex, ECONOMY.emergencyLoanAmountByCycle.length - 1);
        const loan = ECONOMY.emergencyLoanAmountByCycle[cycleIdx];
        this.state.cash += loan;
        this._updateCashPeak();
        this.state.emergencyLoanUsedThisCycle = true;
        this.showToast(`典当行无息周转金 ¥${loan.toLocaleString()} 已到账！`, 'good');
        this.persist();
        return { ok: true, loan };
      }
      case 'collector_double_bid': {
        if (!stone || this.state.doubleBidActive) return { ok: false, reason: 'ALREADY_ACTIVE' };
        this.state.doubleBidActive = true;
        const mode = this.state.phase === PHASES.WORKBENCH_GRIND ? 'window' : 'cut';
        this.state.currentOffers = generateBuyerOffers(stone, mode, {
          shelfBonus: this.state.seedChallengeMode ? 0 : this.getTotalReputationBonus(),
          eventEffect: this.state.seedChallengeMode ? null : this.state.dailyEvent.effect,
          doubleBidActive: true,
        });
        this.showToast('神秘富商到场竞拍！全场出价跃升 +35%！', 'good');
        this.persist();
        return { ok: true };
      }
      case 'daily_craft_gift':
      case 'douyin_sidebar_gift': {
        if (this.state.dailyGiftClaimed) {
          this.showToast('今日工坊研玉津贴已领取', 'info');
          return { ok: false };
        }
        this.state.dailyGiftClaimed = true;
        this.state.flashlightBattery = ECONOMY.flashlightMaxBattery;
        this.state.artisanTokens = Math.min(20, (this.state.artisanTokens || 0) + 2);
        if (this.state.phase === PHASES.TITLE || this.state.phase === PHASES.SPLASH) {
          this.state.pendingDailyBonus += 1200;
          this.state.cash += 1200;
          this.showToast('工坊津贴已领：开张即赠 ¥1,200 玉币 + 2 枚匠心签！', 'good');
        } else {
          this.state.cash += 1200;
          this._updateCashPeak();
          this.showToast('工坊津贴：获赠 ¥1,200 玉币 + 满格手电 + 2 枚匠心签！', 'good');
        }
        this.persist(this.hasSavedRun());
        return { ok: true, gift: 1200 };
      }
      default:
        return { ok: false };
    }
  }

  _recordCompendium(stone, carvedItem, value) {
    if (stone.isFakeCrust) return;
    const key = `${stone.species.id}_${stone.jadeColor.id}`;
    const prev = this.state.compendium[key];
    this.state.compendium[key] = {
      key,
      speciesId: stone.species.id,
      speciesName: stone.species.name,
      colorId: stone.jadeColor.id,
      colorName: stone.jadeColor.name,
      colorHex: stone.jadeColor.base,
      glowHex: stone.jadeColor.glow,
      carvingName: carvedItem ? carvedItem.carvingName : (prev?.carvingName || '明料标本'),
      bestValue: Math.max(prev?.bestValue || 0, value),
      count: (prev?.count || 0) + 1,
    };
  }

  /** 重置全部本地数据 */
  resetAllData() {
    clearGameData();
    this.savedSnapshot = null;
  }
}

exports.PHASES = PHASES;
exports.getRentInfoForDay = getRentInfoForDay;
exports.GameEngine = GameEngine;
  },
  "config/gameConfig.js": function(exports, __require) {
/**
 * 《一刀见青》iOS 鉴宝工坊配置（纯离线单机体验，无广告/第三方平台依赖）
 */
const GAME_CONFIG = {
  gameName: '一刀见青 · 翡翠鉴赏工坊',
  version: '1.0.0',
  ageRating: '12+',
  /** 原生工坊研玉津贴配置 */
  allowance: {
    initialTokens: 4,
    dailyBonusCash: 1200,
    dailyBonusTokens: 2,
    rechargeMs: 2200,
  },
  /** 8 大鉴赏工坊助益点位标识 */
  adPlacements: {
    XRAY_LIGHT: 'xray_full_scan',          // 神光全透视看穿玉心
    EXTRA_HAGGLE: 'extra_haggle_chance',   // 货主回心转意再议一价
    UNDO_CUT: 'regret_blade_undo',         // 切石悔刀：复原原石重新抉择
    INSTANT_CARVE: 'master_instant_carve', // 大师妙手免费升阶精雕
    EMERGENCY_LOAN: 'pawnshop_rescue',     // 典当行无息周转金
    NIGHT_TICKET: 'night_auction_pass',    // 夜场暗标入场请柬
    DOUBLE_BID: 'collector_double_bid',    // 神秘藏家加价竞拍
    DAILY_ALLOWANCE: 'daily_craft_gift',   // 每日工坊研玉津贴
  },
};

exports.GAME_CONFIG = GAME_CONFIG;
  },
  "platform/platformBridge.js": function(exports, __require) {
/**
 * 《一刀见青》iOS Capacitor WKWebView / Web 纯净平台适配层
 * 零第三方小游戏 SDK、零广告脚本，支持动态安全区测量（刘海/灵动岛/底部 Home 条）
 */
const { DESIGN } = __require("config/constants.js");
const { GAME_CONFIG } = __require("config/gameConfig.js");

function detectPlatform() {
  return 'web';
}

class PlatformBridge {
  constructor() {
    this.platform = 'web';
    this.api = null;
    this.canvas = null;
    this.ctx = null;
    this.dpr = 1;
    this.viewW = DESIGN.width;
    this.viewH = DESIGN.height;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.safeTop = 0;
    this.safeBottom = 0;
    this.capsuleRect = null;

    // 原生工坊静心蓄能遮罩状态
    this._allowanceInFlight = false;
    this.allowanceOverlay = null; // { placement, label, remainingMs, totalMs, resolve }
    this.launchSeedCode = null;
    this._shareProvider = null;
    this._visibilityListeners = [];
    this._webVisibilityBound = false;
  }

  onVisibilityChange(cb) {
    if (typeof cb === 'function') {
      this._visibilityListeners.push(cb);
    }
  }

  _emitVisibility(visible) {
    for (const cb of this._visibilityListeners) {
      try { cb(visible); } catch (_) {}
    }
  }

  _normalizeLaunchSeed(raw) {
    if (typeof raw !== 'string') return null;
    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch (_) {
      decoded = raw;
    }
    const trimmed = decoded.trim();
    return trimmed || null;
  }

  setShareProvider(providerFn) {
    this._shareProvider = typeof providerFn === 'function' ? providerFn : null;
  }

  getSharePayload() {
    const fallback = {
      title: '明灯识翠！来《一刀见青》打灯开窗切翡翠，体验玉雕鉴赏工艺！',
      query: '',
    };
    if (!this._shareProvider) return fallback;
    try {
      const info = this._shareProvider();
      if (info && typeof info === 'object') {
        return {
          title: info.title || fallback.title,
          query: typeof info.query === 'string' ? info.query : '',
        };
      }
    } catch (_) {}
    return fallback;
  }

  initCanvas(existingCanvas = null) {
    this.canvas = existingCanvas || (typeof document !== 'undefined' ? document.getElementById('game-canvas') : null);
    if (this.canvas) {
      this._resizeWebCanvas();
      if (typeof window !== 'undefined') {
        window.addEventListener('resize', () => this._resizeWebCanvas());
        try {
          const params = new URLSearchParams(window.location.search);
          const seed = this._normalizeLaunchSeed(params.get('seed'));
          if (seed) this.launchSeedCode = seed;
        } catch (e) {
          // ignore
        }
        if (!this._webVisibilityBound && typeof document !== 'undefined') {
          this._webVisibilityBound = true;
          document.addEventListener('visibilitychange', () => {
            this._emitVisibility(!document.hidden);
          });
        }
      }
    }

    if (this.canvas) {
      this.ctx = this.canvas.getContext('2d');
      this._computeTransform();
    }
    return { canvas: this.canvas, ctx: this.ctx };
  }

  _measureSafeAreaInsets() {
    try {
      if (typeof document === 'undefined' || !document.documentElement || typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
        return { top: 0, bottom: 0 };
      }
      const probe = document.createElement('div');
      probe.style.cssText =
        'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);';
      document.documentElement.appendChild(probe);
      const cs = window.getComputedStyle(probe);
      const top = parseFloat(cs.paddingTop) || 0;
      const bottom = parseFloat(cs.paddingBottom) || 0;
      probe.remove();
      return { top: Math.round(top), bottom: Math.round(bottom) };
    } catch (_) {
      return { top: 0, bottom: 0 };
    }
  }

  _resizeWebCanvas() {
    if (!this.canvas || typeof window === 'undefined') return;
    this.dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const maxW = window.innerWidth;
    const maxH = window.innerHeight;
    const targetRatio = DESIGN.width / DESIGN.height;
    let cssW = maxW;
    let cssH = maxH;
    if (maxW / maxH > targetRatio + 0.08) {
      cssH = Math.min(maxH - 24, 880);
      cssW = Math.round(cssH * targetRatio);
    }
    const insets = this._measureSafeAreaInsets();
    this.safeTop = insets.top > 0 ? Math.min(80, insets.top) : 0;
    this.safeBottom = insets.bottom > 0 ? Math.min(44, insets.bottom) : 0;

    this.viewW = Math.max(320, cssW);
    this.viewH = Math.max(560, cssH);
    this.canvas.style.width = `${this.viewW}px`;
    this.canvas.style.height = `${this.viewH}px`;
    this.canvas.width = Math.round(this.viewW * this.dpr);
    this.canvas.height = Math.round(this.viewH * this.dpr);
    this._computeTransform();
  }

  _computeTransform() {
    const availW = Math.max(240, this.viewW);
    const availH = Math.max(360, this.viewH - this.safeTop - this.safeBottom);
    const sx = availW / DESIGN.width;
    const sy = availH / DESIGN.height;
    this.scale = Math.min(sx, sy);
    this.offsetX = (this.viewW - DESIGN.width * this.scale) * 0.5;
    this.offsetY = this.safeTop + (availH - DESIGN.height * this.scale) * 0.5;
  }

  toDesignPoint(clientX, clientY) {
    let localX = clientX;
    let localY = clientY;
    if (this.canvas && typeof this.canvas.getBoundingClientRect === 'function') {
      const rect = this.canvas.getBoundingClientRect();
      localX = clientX - rect.left;
      localY = clientY - rect.top;
    }
    return {
      x: (localX - this.offsetX) / this.scale,
      y: (localY - this.offsetY) / this.scale,
    };
  }

  createOffscreenCanvas(w, h) {
    let c = null;
    if (typeof document !== 'undefined') {
      c = document.createElement('canvas');
    }
    if (c) {
      c.width = w;
      c.height = h;
    }
    return c;
  }

  bindInput({ onDown, onMove, onUp }) {
    if (!this.canvas) return;
    let pointerDown = false;
    const getPt = (e) => this.toDesignPoint(e.clientX, e.clientY);

    this.canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      pointerDown = true;
      if (this.canvas.setPointerCapture) {
        try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (onDown) onDown(getPt(e));
    });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!pointerDown && e.buttons === 0) return;
      e.preventDefault();
      if (onMove) onMove(getPt(e));
    });
    const endHandler = (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      if (onUp) onUp(getPt(e));
    };
    this.canvas.addEventListener('pointerup', endHandler);
    this.canvas.addEventListener('pointercancel', endHandler);
  }

  startHighlightRecord() {
    return false;
  }

  stopHighlightRecord() {
    return false;
  }

  /** 原生工坊静心蓄能 / 研玉津贴触发（零外部广告依赖） */
  requestArtisanAllowance(placement, label = '工坊静心研玉') {
    if (this._allowanceInFlight || this.allowanceOverlay) {
      return Promise.resolve({ granted: false, busy: true, mode: 'busy' });
    }
    this._allowanceInFlight = true;
    const dur = GAME_CONFIG.allowance?.rechargeMs || 2200;
    return new Promise((resolve) => {
      this.allowanceOverlay = {
        placement,
        label,
        totalMs: dur,
        remainingMs: dur,
        resolve: (res) => {
          this._allowanceInFlight = false;
          resolve(res);
        },
      };
    });
  }

  tickAllowanceOverlay(dtMs) {
    if (!this.allowanceOverlay) return;
    this.allowanceOverlay.remainingMs -= dtMs;
    if (this.allowanceOverlay.remainingMs <= 0) {
      const done = this.allowanceOverlay.resolve;
      this.allowanceOverlay = null;
      done({ granted: true, mode: 'craft_recharge' });
    }
  }

  cancelAllowanceOverlay(mode = 'cancelled') {
    if (!this.allowanceOverlay) return;
    const done = this.allowanceOverlay.resolve;
    this.allowanceOverlay = null;
    done({ granted: false, mode });
  }

  shareStoneChallenge(stone, verdictText) {
    const title = `我在《一刀见青》切出【${verdictText}】！原石码 ${stone.seedCode}，来品鉴同一块原石！`;
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(`${title}`).then(
        () => ({ shared: true, copied: true }),
        () => ({ shared: false, copied: false })
      );
    }
    return Promise.resolve({ shared: false, copied: false });
  }

  vibrate() {}

  promptSeedInput(defaultCode = '') {
    if (typeof window !== 'undefined' && typeof window.prompt === 'function') {
      return Promise.resolve(window.prompt('请输入好友分享的原石挑战码（如 QING-7K4M9A）：', defaultCode) || '');
    }
    return Promise.resolve('');
  }
}

exports.detectPlatform = detectPlatform;
exports.PlatformBridge = PlatformBridge;
  },
  "audio/soundEngine.js": function(exports, __require) {
/**
 * 纯程序化 WebAudio 拟真声效 + 温润五声古琴国风 BGM 引擎（零外部 MP3 体积，三端兼容）
 * 涵盖：五声古琴+风铃循环 BGM、黄铜手电咔嗒、湿水砂轮磨皮 ASMR、油锯推进轰鸣、
 *      泼清水冲刷水声、五声玉磬清音、朱砂木印砸案、算盘铜钱散落与成就解锁清鸣
 */

// 中国 D 大调五声古琴音阶（D3..A5），克制雅致不喧宾夺主
const GUQIN_MELODY = [
  293.66, 329.63, 369.99, 440.0, 369.99, 329.63, 293.66, 220.0,
  246.94, 293.66, 440.0, 493.88, 440.0, 369.99, 329.63, 293.66,
];
const CHIME_NOTES = [880.0, 1174.66, 1318.51, 1479.98];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lastGrindSoundAt = 0;
    this.lastSawMotorAt = 0;
    this._bgmActive = false;
    this._bgmTimer = null;
    this._bgmStep = 0;
    this._bgmPausedCount = 0;
    this._bgmWasActiveBeforePause = false;
  }

  ensureContext() {
    if (this.muted || this._bgmPausedCount > 0) return null;
    if (!this.ctx) {
      try {
        if (typeof AudioContext !== 'undefined') {
          this.ctx = new AudioContext();
        } else if (typeof webkitAudioContext !== 'undefined') {
          this.ctx = new webkitAudioContext();
        }
      } catch (_) {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed' && typeof this.ctx.resume === 'function') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (_) {}
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopBgm();
      if (this.ctx && typeof this.ctx.suspend === 'function') {
        try { this.ctx.suspend(); } catch (_) {}
      }
    } else {
      if (this._bgmPausedCount === 0) {
        this.startBgm();
      }
    }
    return this.muted;
  }

  /** 系统切后台（visibilitychange）或工坊休息期间暂挂音频，杜绝后台串音 */
  pauseBgm() {
    this._bgmPausedCount++;
    if (this._bgmPausedCount === 1) {
      this._bgmWasActiveBeforePause = this._bgmActive;
      this.stopBgm();
      if (this.ctx && typeof this.ctx.suspend === 'function') {
        try { this.ctx.suspend(); } catch (_) {}
      }
    }
  }

  resumeBgm() {
    if (this._bgmPausedCount <= 0) return;
    this._bgmPausedCount--;
    if (this._bgmPausedCount === 0) {
      const shouldRestart = this._bgmWasActiveBeforePause;
      this._bgmWasActiveBeforePause = false;
      if (!this.muted) {
        if (this.ctx && typeof this.ctx.resume === 'function') {
          try { this.ctx.resume(); } catch (_) {}
        }
        if (shouldRestart) {
          this.startBgm();
        }
      }
    }
  }

  /** 启动温润克制的国风五声古琴 + 玉阁风铃背景乐（首次交互自动唤醒，兼容 wx/tt WebAudio） */
  startBgm() {
    if (this.muted || this._bgmActive || this._bgmPausedCount > 0) return;
    const ctx = this.ensureContext();
    if (!ctx || typeof setTimeout !== 'function') return;
    this._bgmActive = true;
    const scheduleNext = () => {
      if (!this._bgmActive || this.muted || this._bgmPausedCount > 0) {
        this._bgmTimer = null;
        return;
      }
      this._playGuqinPluck(GUQIN_MELODY[this._bgmStep % GUQIN_MELODY.length]);
      if (this._bgmStep % 4 === 2) {
        const chime = CHIME_NOTES[(this._bgmStep >> 2) % CHIME_NOTES.length];
        this._playTone(chime, 1.15, 'sine', 0.014, 0.18);
      }
      this._bgmStep++;
      const gapMs = (this._bgmStep % 4 === 0) ? 1380 : 920;
      this._bgmTimer = setTimeout(scheduleNext, gapMs);
    };
    this._bgmTimer = setTimeout(scheduleNext, 350);
  }

  stopBgm() {
    this._bgmActive = false;
    if (this._bgmTimer !== null && typeof clearTimeout === 'function') {
      clearTimeout(this._bgmTimer);
    }
    this._bgmTimer = null;
  }

  _playGuqinPluck(freq) {
    const ctx = this.ensureContext();
    if (!ctx || typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') return;
    try {
      const now = ctx.currentTime || 0;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // 极微弱吟猱滑音质感
      osc.frequency.exponentialRampToValueAtTime(freq * 0.996, now + 0.95);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.030, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.linearRampToValueAtTime(0.011, now + 0.018);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      osc.connect(gain);
      overtone.connect(overGain);
      gain.connect(ctx.destination);
      overGain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.38);
      overtone.stop(now + 0.68);
    } catch (_) {}
  }

  _playTone(freq, duration, type = 'sine', gainPeak = 0.14, delay = 0, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx || typeof ctx.createOscillator !== 'function' || typeof ctx.createGain !== 'function') return;
    try {
      const now = (ctx.currentTime || 0) + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq != null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // 忽略小游戏低版本基础库音频节点异常，绝不阻塞主交互
    }
  }

  _playFilteredNoise(duration, centerFreq, q, gainPeak, delay = 0, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx || typeof ctx.createBuffer !== 'function' || typeof ctx.createBufferSource !== 'function') return;
    try {
      const now = (ctx.currentTime || 0) + delay;
      const sampleRate = ctx.sampleRate || 44100;
      const len = Math.max(1, Math.floor(sampleRate * duration));
      const buf = ctx.createBuffer(1, len, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      if (typeof ctx.createBiquadFilter === 'function') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(centerFreq, now);
        if (endFreq != null && typeof filter.frequency.exponentialRampToValueAtTime === 'function') {
          filter.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), now + duration);
        }
        filter.Q.setValueAtTime(q, now);
        src.connect(filter);
        filter.connect(gain);
      } else {
        src.connect(gain);
      }
      gain.connect(ctx.destination);
      src.start(now);
    } catch (_) {
      // 安全降级
    }
  }

  playClick() {
    this._playTone(580, 0.055, 'triangle', 0.10, 0, 320);
  }

  playFlashlightClick() {
    this._playTone(1150, 0.04, 'square', 0.055, 0, 720);
    this._playTone(1680, 0.03, 'triangle', 0.045, 0.02, 980);
  }

  playGrindBurst() {
    const nowMs = Date.now();
    if (nowMs - this.lastGrindSoundAt < 75) return;
    this.lastGrindSoundAt = nowMs;
    this._playFilteredNoise(0.11, 2100 + Math.random() * 900, 2.2, 0.09);
    this._playTone(320 + Math.random() * 70, 0.09, 'sawtooth', 0.025, 0, 270);
  }

  /** 油锯高速推进切割石身的持续轰鸣摩擦声（按帧节流随进度升频） */
  playSawMotorTick(progress = 0.5) {
    const nowMs = Date.now();
    if (nowMs - this.lastSawMotorAt < 85) return;
    this.lastSawMotorAt = nowMs;
    const baseHz = 185 + progress * 155 + Math.random() * 22;
    this._playTone(baseHz, 0.11, 'sawtooth', 0.042, 0, baseHz * 1.12);
    this._playFilteredNoise(0.11, 2400 + progress * 1600, 1.7, 0.095);
  }

  playSawSlice() {
    this._playFilteredNoise(0.32, 3200, 1.8, 0.14, 0, 1200);
    this._playTone(240, 0.28, 'sawtooth', 0.075, 0, 560);
    // 裂石清脆一响
    this._playFilteredNoise(0.20, 920, 1.1, 0.17, 0.14);
    this._playTone(175, 0.24, 'triangle', 0.18, 0.14, 54);
  }

  /** 切石高潮：一瓢清水泼向切面冲散石粉的逼真流瀑与水珠清响 */
  playWaterSplash() {
    // 1. 泼水呼啸铺面（低频到高频再回落的宽频流水声）
    this._playFilteredNoise(0.26, 620, 0.8, 0.15, 0, 2300);
    this._playFilteredNoise(0.46, 2100, 1.1, 0.13, 0.10, 820);
    this._playFilteredNoise(0.36, 1250, 1.6, 0.08, 0.28, 520);
    // 2. 清脆四散水珠滴落声（水花气泡升频）
    const drops = [
      [0.08, 680, 1240],
      [0.19, 860, 1520],
      [0.31, 740, 1380],
      [0.44, 980, 1680],
    ];
    for (const [delay, f0, f1] of drops) {
      this._playTone(f0, 0.07, 'sine', 0.045, delay, f1);
    }
  }

  /** 根据切石品级奏响五声玉磬或闷石坠落声 */
  playJadeVerdict(grade) {
    if (grade === 'FLOP' || grade === 'LOSS') {
      this._playTone(165, 0.28, 'triangle', 0.16, 0, 92);
      this._playTone(124, 0.36, 'sine', 0.14, 0.12, 74);
      return;
    }
    // 中国五声音阶（D大调宫商角徵羽玉磬清音）
    const notes = grade === 'JACKPOT'
      ? [587.3, 659.3, 784.0, 880.0, 1174.7, 1318.5]
      : (grade === 'BIG_WIN' ? [587.3, 784.0, 880.0, 1174.7] : [587.3, 659.3, 880.0]);
    notes.forEach((f, idx) => {
      this._playTone(f, 0.55, 'sine', 0.12, idx * 0.075);
      this._playTone(f * 2.0, 0.32, 'triangle', 0.035, idx * 0.075);
    });
  }

  /** 朱砂方印重重盖在宣纸上的沉厚木印声 */
  playSealStamp() {
    this._playTone(135, 0.14, 'sine', 0.22, 0, 46);
    this._playFilteredNoise(0.08, 420, 1.5, 0.12, 0);
  }

  /** 成交铜钱/算盘清脆回响 */
  playCoins() {
    [1320, 1568, 1760, 2093].forEach((f, i) => {
      this._playTone(f, 0.18, 'sine', 0.09, i * 0.055);
    });
  }

  /** 鉴宝成就称号解锁清鸣 */
  playAchievementUnlock() {
    [587.3, 880.0, 1174.7, 1480.0].forEach((f, i) => {
      this._playTone(f, 0.42, 'sine', 0.10, i * 0.07);
      this._playTone(f * 1.5, 0.24, 'triangle', 0.03, i * 0.07);
    });
  }

  playHaggle(accepted) {
    if (accepted) {
      this._playTone(523, 0.12, 'triangle', 0.12, 0);
      this._playTone(659, 0.18, 'triangle', 0.12, 0.08);
    } else {
      this._playTone(260, 0.14, 'sawtooth', 0.07, 0, 190);
    }
  }
}

exports.SoundEngine = SoundEngine;
  },
  "render/assetLoader.js": function(exports, __require) {
/**
 * 《一刀见青》三端高清国风原画加载与 48 色翡翠成品精准重染管线
 * 兼容：
 *   1. 单文件离线版双击试玩（自动读取 window.__YIDAO_INLINE_ASSETS__ base64 Data URI，零跨域）
 *   2. 标准 Web / iOS Capacitor WKWebView 包（通过 new Image 加载 ./assets/*.jpg）
 *   3. Node 无头单测环境（自动优雅降级，零报错）
 */
const { JADE_COLORS } = __require("config/constants.js");

const ASSET_MANIFEST = {
  bg_title: 'assets/bg_title.jpg',
  bg_market_day: 'assets/bg_market_day.jpg',
  bg_market_night: 'assets/bg_market_night.jpg',
  bg_workbench: 'assets/bg_workbench.jpg',
  hero_bangle: 'assets/hero_bangle.jpg',
  char_awang: 'assets/char_awang.jpg',
  char_bailan: 'assets/char_bailan.jpg',
  char_masan: 'assets/char_masan.jpg',
  char_shen: 'assets/char_shen.jpg',
  char_jin: 'assets/char_jin.jpg',
  char_chen: 'assets/char_chen.jpg',
  char_su: 'assets/char_su.jpg',
  carve_bangle: 'assets/carve_bangle.jpg',
  carve_guanyin: 'assets/carve_guanyin.jpg',
  carve_bi: 'assets/carve_bi.jpg',
  carve_gourd: 'assets/carve_gourd.jpg',
  carve_cicada: 'assets/carve_cicada.jpg',
  carve_seal: 'assets/carve_seal.jpg',
};

const CARVING_ASSET_KEYS = {
  bangle: 'carve_bangle',
  guanyin: 'carve_guanyin',
  bi_disc: 'carve_bi',
  gourd: 'carve_gourd',
  cicada: 'carve_cicada',
  seal: 'carve_seal',
};

function clamp01(v) {
  return v < 0 ? 0 : (v > 1 ? 1 : v);
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / ((edge1 - edge0) || 1e-6));
  return t * t * (3 - 2 * t);
}

function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) * 0.5;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) h = ((bn - rn) / d + 2) * 60;
  else h = ((rn - gn) / d + 4) * 60;
  return [h, s, l];
}

function hueToRgb(p, q, t) {
  let tn = t;
  if (tn < 0) tn += 1;
  if (tn > 1) tn -= 1;
  if (tn < 1 / 6) return p + (q - p) * 6 * tn;
  if (tn < 1 / 2) return q;
  if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
  return p;
}

function hslToRgb(hDeg, s, l) {
  const h = (((hDeg % 360) + 360) % 360) / 360;
  if (s <= 0.0001) {
    const v = Math.round(clamp01(l) * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(clamp01(hueToRgb(p, q, h + 1 / 3)) * 255),
    Math.round(clamp01(hueToRgb(p, q, h)) * 255),
    Math.round(clamp01(hueToRgb(p, q, h - 1 / 3)) * 255),
  ];
}

function resolveColorId(jadeColor) {
  if (!jadeColor) return 'yang_green';
  if (typeof jadeColor === 'string') return jadeColor;
  if (jadeColor.colorId) return jadeColor.colorId;
  if (jadeColor.id) return jadeColor.id;
  if (jadeColor.dualGreen) return 'violet_spring';
  const hex = (jadeColor.colorHex || jadeColor.base || '').toUpperCase();
  const matched = JADE_COLORS.find((c) => c.base.toUpperCase() === hex);
  return matched ? matched.id : 'yang_green';
}

class AssetLoader {
  constructor(bridge) {
    this.bridge = bridge;
    this.images = new Map();
    this.tintedCache = new Map();
    this.totalCount = Object.keys(ASSET_MANIFEST).length;
    this.loadedCount = 0;
    this.failedCount = 0;
    this._started = false;
  }

  _createImageElement() {
    if (typeof Image === 'function') {
      return new Image();
    }
    return null;
  }

  _resolveSrc(key, relPath) {
    if (
      typeof window !== 'undefined' &&
      window.__YIDAO_INLINE_ASSETS__ &&
      typeof window.__YIDAO_INLINE_ASSETS__[key] === 'string'
    ) {
      return window.__YIDAO_INLINE_ASSETS__[key];
    }
    return `./${relPath}`;
  }

  /** 启动异步预加载全部 18 张原画（幂等，可安全重复调用） */
  preloadAll() {
    if (this._started) return;
    this._started = true;

    const entries = Object.entries(ASSET_MANIFEST);
    for (const [key, relPath] of entries) {
      const img = this._createImageElement();
      if (!img) {
        this.failedCount++;
        continue;
      }
      let settled = false;
      const onDone = (ok) => {
        if (settled) return;
        settled = true;
        if (ok) {
          this.images.set(key, img);
          this.loadedCount++;
        } else {
          this.failedCount++;
        }
      };
      img.onload = () => onDone(true);
      img.onerror = () => onDone(false);
      try {
        const src = this._resolveSrc(key, relPath);
        img.src = src;
        if (img.complete && (img.naturalWidth > 0 || img.width > 0)) {
          onDone(true);
        }
      } catch (_) {
        onDone(false);
      }
    }
  }

  isAllLoaded() {
    return this.loadedCount >= this.totalCount;
  }

  isSettled() {
    return (this.loadedCount + this.failedCount) >= this.totalCount;
  }

  /** 获取已加载完成的原画 Image 对象（未加载完成时返回 null，交由调用方优雅降级） */
  get(key) {
    const img = this.images.get(key);
    if (!img) return null;
    const w = img.naturalWidth || img.width || 0;
    const h = img.naturalHeight || img.height || 0;
    return w > 0 && h > 0 ? img : null;
  }

  /**
   * 博物馆级 48 色翡翠精雕精准重染（6 器型 × 8 真实玉色）：
   * 按像素色相与绿度掩码严格保护深墨绿丝绒底 (#151F1B)、朱红编绳流苏与黄金顶扣原色，
   * 仅将翡翠玉体平滑重染为目标种水色系（含春带彩紫绿双色），并离屏缓存复用于展台/巧雕/博古架。
   */
  getTintedCarvingCanvas(carvingId, jadeColor) {
    const assetKey = CARVING_ASSET_KEYS[carvingId] || 'carve_bangle';
    const img = this.get(assetKey);
    if (!img) return null;

    const colorId = resolveColorId(jadeColor);
    const cacheKey = `${assetKey}__${colorId}`;
    if (this.tintedCache.has(cacheKey)) {
      return this.tintedCache.get(cacheKey);
    }

    const w = Math.min(320, img.naturalWidth || img.width || 320);
    const h = Math.min(320, img.naturalHeight || img.height || 320);
    const off = this.bridge ? this.bridge.createOffscreenCanvas(w, h) : null;
    if (!off) return img;
    const offCtx = off.getContext('2d');
    if (!offCtx || typeof offCtx.getImageData !== 'function') {
      return img;
    }

    try {
      offCtx.drawImage(img, 0, 0, w, h);
      const imageData = offCtx.getImageData(0, 0, w, h);
      const data = imageData.data;

      for (let y = 0; y < h; y++) {
        const ny = (y / (h - 1)) * 2 - 1;
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          // 1. 严格保护朱红绳结/流苏 (R 显著高于 G/B) 与黄金顶扣/镶饰 (暖黄高 R>G>B)
          if (r > g + 8 && r > b + 8) continue;
          const [hDeg, s, l] = rgbToHsl(r, g, b);
          if (hDeg >= 12 && hDeg <= 72 && s > 0.20 && r >= g - 2) continue;

          // 2. 精确区分翡翠玉体 vs 深墨绿丝绒背景 (#151F1B 附近低饱和暗底)
          const greenExcess = g - Math.max(r, b * 0.88);
          const hueScore = smoothstep(82, 112, hDeg) * (1 - smoothstep(178, 212, hDeg));
          const chromaMask = smoothstep(11, 28, greenExcess) * smoothstep(32, 66, g) * hueScore;

          // 2b. 专攻深暗老绿抛光玉面（如瑞兽玺厚重底座 rgb≈(0,28..55,0..24)：极高绿饱和 s>0.46 且 g-b 显著，严格避开低饱和丝绒底）
          const darkJadeMask = smoothstep(0.46, 0.72, s)
            * smoothstep(10, 22, g - r)
            * smoothstep(7, 16, g - b)
            * smoothstep(12, 26, g)
            * smoothstep(95, 118, hDeg)
            * (1 - smoothstep(155, 165, hDeg));

          // 3. 兼顾高透玉体内部冰润浅白/浅绿半透明区（亮度较高且不偏暖红）
          const paleMask = smoothstep(0.28, 0.50, l)
            * smoothstep(-4, 12, g - r)
            * (1 - smoothstep(2, 14, r - g))
            * (1 - smoothstep(0.84, 0.97, l) * (1 - smoothstep(0.06, 0.24, s)));

          // 保留最强镜面纯白高光，使重染后依然拥有博物馆玻璃光泽
          const specularProtect = smoothstep(0.82, 0.96, l) * (1 - smoothstep(0.08, 0.28, s));
          const mask = clamp01(Math.max(chromaMask, darkJadeMask, paleMask * 0.90)) * (1 - specularProtect * 0.84);
          if (mask < 0.015) continue;

          let nr = r;
          let ng = g;
          let nb = b;

          if (colorId === 'imperial_green') {
            const [tr, tg, tb] = hslToRgb(148, clamp01(s * 1.18 + 0.08), clamp01(l * 0.90));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'yang_green') {
            const [tr, tg, tb] = hslToRgb(136, clamp01(s * 1.08 + 0.05), clamp01(l * 1.03));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'qing_shui') {
            // 天空晴水：清透蓝青冰感
            const [tr, tg, tb] = hslToRgb(178, clamp01(s * 0.64 + 0.05), clamp01(l * 1.10 + 0.025));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'white_ice') {
            // 白月光：温润高透凝脂冰白（暗部按比例提亮，避免厚玉底座残留暗绿或发灰）
            const lift = 0.08 + 0.12 * smoothstep(0.08, 0.30, l);
            const [tr, tg, tb] = hslToRgb(152, clamp01(s * 0.07), clamp01(lift + l * 0.88));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'oil_green') {
            // 油青底：沉稳灰蓝油润青调
            const [tr, tg, tb] = hslToRgb(160, clamp01(s * 0.36), clamp01(l * 0.80));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'gray_dead') {
            // 灰闷死底：失光灰石调（彻底去绿，呈真实砖石暗灰）
            const [tr, tg, tb] = hslToRgb(115, clamp01(s * 0.05), clamp01(0.05 + l * 0.74));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'red_fei') {
            // 鸡冠红翡：热烈通透朱红橘釉感（暗部亦呈醇厚深枣红翡）
            const [tr, tg, tb] = hslToRgb(12 + l * 11, clamp01(s * 0.88 + 0.14), clamp01(l * 0.98 + 0.025));
            nr = tr; ng = tg; nb = tb;
          } else if (colorId === 'violet_spring') {
            // 春带彩：温润通透的缅甸紫罗兰 + 阳翠双色共生！
            const nx = (x / (w - 1)) * 2 - 1;
            const wave = 0.5 + 0.5 * Math.sin(nx * 2.6 + ny * 2.0 + 0.42 * Math.sin(nx * 4.5 - ny * 4.0));
            const violetWeight = smoothstep(0.32, 0.64, wave);
            const [vr, vg, vb] = hslToRgb(274, clamp01(s * 0.44 + 0.09), clamp01(l * 1.07 + 0.04));
            const [gr, gg, gb] = hslToRgb(142, clamp01(s * 1.04 + 0.04), clamp01(l * 1.0));
            nr = Math.round(gr + (vr - gr) * violetWeight);
            ng = Math.round(gg + (vg - gg) * violetWeight);
            nb = Math.round(gb + (vb - gb) * violetWeight);
          }

          data[idx] = Math.round(r + (nr - r) * mask);
          data[idx + 1] = Math.round(g + (ng - g) * mask);
          data[idx + 2] = Math.round(b + (nb - b) * mask);
        }
      }

      offCtx.putImageData(imageData, 0, 0);
      this.tintedCache.set(cacheKey, off);
      return off;
    } catch (_) {
      return img;
    }
  }
}

exports.ASSET_MANIFEST = ASSET_MANIFEST;
exports.CARVING_ASSET_KEYS = CARVING_ASSET_KEYS;
exports.AssetLoader = AssetLoader;
  },
  "render/canvasUtils.js": function(exports, __require) {
/**
 * 商业国风玉阁工艺绘制工具集
 * 涵盖：原画自适应裁切、雕龙紫檀湿水玉案、深紫檀鎏金匾额、高光质感玉漆按键、朱砂方印与浮空金尘
 */
const { DESIGN } = __require("config/constants.js");
const { createNoise2D } = __require("core/prng.js");

const FONT_SERIF = '"Songti SC", "STSong", "Noto Serif SC", "SimSun", Georgia, serif';
const FONT_SANS = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';

let cachedPaperCanvas = null;

/** 生成并缓存一次程序化宣纸纤维纹理（降级底纹与合规首屏底衬） */
function getXuanPaperTexture(bridge) {
  if (cachedPaperCanvas) return cachedPaperCanvas;
  const w = 195;
  const h = 422;
  const c = bridge.createOffscreenCanvas(w, h);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const noise = createNoise2D(20261206);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n1 = noise.fbm(x * 0.045, y * 0.045, 3);
      const fiber = noise.valueNoise(x * 0.28, y * 0.03) * 0.5 + noise.valueNoise(x * 0.03, y * 0.25) * 0.5;
      const delta = (n1 - 0.5) * 14 + (fiber - 0.5) * 9;
      const corner = Math.max(0, 1 - Math.hypot(x / w, y / h) * 1.45);
      const idx = (y * w + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(244 + delta - corner * 10)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(239 + delta - corner * 3)));
      data[idx + 2] = Math.max(0, Math.min(255, Math.round(228 + delta - corner * 5)));
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const topGrad = ctx.createRadialGradient(w * 0.85, h * 0.06, 5, w * 0.85, h * 0.06, 130);
  topGrad.addColorStop(0, 'rgba(165, 194, 178, 0.20)');
  topGrad.addColorStop(1, 'rgba(165, 194, 178, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, w, h);

  const botGrad = ctx.createRadialGradient(w * 0.12, h * 0.94, 5, w * 0.12, h * 0.94, 145);
  botGrad.addColorStop(0, 'rgba(194, 168, 126, 0.14)');
  botGrad.addColorStop(1, 'rgba(194, 168, 126, 0)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, 0, w, h);

  cachedPaperCanvas = c;
  return c;
}

function drawRoundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** 等比 Cover 裁剪铺图（杜绝拉伸变形，可选圆角裁切与叠色护眼蒙版） */
function drawCoverImage(ctx, img, x, y, w, h, { alpha = 1, radius = 0, scrim = null } = {}) {
  if (!img) return false;
  const iw = img.naturalWidth || img.width || 0;
  const ih = img.naturalHeight || img.height || 0;
  if (iw <= 0 || ih <= 0) return false;

  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) * 0.5;
  const sy = (ih - sh) * 0.5;

  ctx.save();
  if (radius > 0) {
    drawRoundRectPath(ctx, x, y, w, h, radius);
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.globalAlpha = 1;
  if (scrim) {
    ctx.fillStyle = scrim;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
  return true;
}

function drawPaperBackdrop(ctx, bridge) {
  const tex = getXuanPaperTexture(bridge);
  if (tex) {
    ctx.drawImage(tex, 0, 0, DESIGN.width, DESIGN.height);
  } else {
    ctx.fillStyle = DESIGN.palette.paperBg;
    ctx.fillRect(0, 0, DESIGN.width, DESIGN.height);
  }
  ctx.save();
  ctx.strokeStyle = 'rgba(181, 141, 76, 0.24)';
  ctx.lineWidth = 1;
  drawRoundRectPath(ctx, 8, 8, DESIGN.width - 16, DESIGN.height - 16, 12);
  ctx.stroke();
  ctx.restore();
}

/** 浮空金尘光晕（标题大厅 / 玉王登顶 / 切涨时刻营造玉阁仙气氛围） */
function drawFloatingGoldDust(ctx, w, h, timeSec, count = 26) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const seed = i * 13.37 + 1.9;
    const speed = 10 + (i % 5) * 4.5;
    const y = h - (((timeSec * speed + seed * 37) % (h + 40)) - 20);
    const x = ((Math.sin(seed * 7.1) * 0.5 + 0.5) * w) + Math.sin(timeSec * (0.7 + (i % 3) * 0.25) + seed) * 18;
    const pulse = 0.25 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(timeSec * 2.1 + seed * 3), 2);
    const r = 1.0 + (i % 4) * 0.65;

    ctx.globalAlpha = pulse * 0.72;
    const g = ctx.createRadialGradient(x, y, 0.2, x, y, r * 3.4);
    g.addColorStop(0, '#FFF6D1');
    g.addColorStop(0.45, 'rgba(232, 190, 102, 0.65)');
    g.addColorStop(1, 'rgba(232, 190, 102, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** 绘制工艺展台卡片（支持宣纸日间模式与深紫檀鎏金夜场模式） */
function drawCraftCard(ctx, x, y, w, h, {
  radius = 12,
  fill = '#FAF6EE',
  border = 'rgba(181, 141, 76, 0.48)',
  shadow = true,
  doubleBorder = false,
  topSheen = true,
} = {}) {
  ctx.save();
  if (shadow) {
    ctx.shadowColor = 'rgba(24, 16, 11, 0.16)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
  }
  ctx.fillStyle = fill;
  drawRoundRectPath(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.restore();

  if (topSheen) {
    ctx.save();
    drawRoundRectPath(ctx, x + 1, y + 1, w - 2, Math.min(22, h * 0.35), radius);
    ctx.clip();
    const sheen = ctx.createLinearGradient(x, y, x, y + 18);
    sheen.addColorStop(0, 'rgba(255, 253, 245, 0.22)');
    sheen.addColorStop(1, 'rgba(255, 253, 245, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(x, y, w, 18);
    ctx.restore();
  }

  if (border) {
    ctx.save();
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.2;
    drawRoundRectPath(ctx, x, y, w, h, radius);
    ctx.stroke();
    if (doubleBorder) {
      ctx.strokeStyle = 'rgba(206, 168, 102, 0.28)';
      ctx.lineWidth = 0.85;
      drawRoundRectPath(ctx, x + 3.5, y + 3.5, w - 7, h - 7, Math.max(4, radius - 3));
      ctx.stroke();
    }
    ctx.restore();
  }
}

/** 深紫檀鎏金镶边匾额（用于 HUD 顶栏与标题牌匾，彻底告别白卡工具感） */
function drawGoldPlaque(ctx, x, y, w, h, { radius = 12, corners = true } = {}) {
  ctx.save();
  ctx.shadowColor = 'rgba(16, 10, 6, 0.38)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, '#36241B');
  bg.addColorStop(0.5, '#251812');
  bg.addColorStop(1, '#1B110D');
  ctx.fillStyle = bg;
  drawRoundRectPath(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.restore();

  ctx.save();
  // 顶部鎏金微光带
  drawRoundRectPath(ctx, x + 1, y + 1, w - 2, h * 0.42, radius);
  ctx.clip();
  const topGlow = ctx.createLinearGradient(x, y, x, y + h * 0.42);
  topGlow.addColorStop(0, 'rgba(255, 232, 178, 0.14)');
  topGlow.addColorStop(1, 'rgba(255, 232, 178, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(x, y, w, h * 0.42);
  ctx.restore();

  ctx.save();
  // 双层鎏金细框
  const borderGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  borderGrad.addColorStop(0, '#E6C378');
  borderGrad.addColorStop(0.5, '#B38840');
  borderGrad.addColorStop(1, '#E2BF74');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 1.4;
  drawRoundRectPath(ctx, x + 0.7, y + 0.7, w - 1.4, h - 1.4, radius);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(230, 195, 120, 0.24)';
  ctx.lineWidth = 0.8;
  drawRoundRectPath(ctx, x + 3.5, y + 3.5, w - 7, h - 7, Math.max(4, radius - 3));
  ctx.stroke();

  if (corners) {
    const cs = [
      [x + 6, y + 6, 1, 1],
      [x + w - 6, y + 6, -1, 1],
      [x + 6, y + h - 6, 1, -1],
      [x + w - 6, y + h - 6, -1, -1],
    ];
    ctx.strokeStyle = '#E8C882';
    ctx.lineWidth = 1.5;
    for (const [cx, cy, dx, dy] of cs) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * 7);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * 7, cy);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** 绘制雕龙紫檀镶铜湿水青石案台（优先贴合高清实拍 bg_workbench.jpg，降级至程序紫檀石盘） */
function drawRosewoodTray(ctx, x, y, w, h, radius = 16, assets = null) {
  const wbImg = assets ? assets.get('bg_workbench') : null;

  ctx.save();
  ctx.shadowColor = 'rgba(18, 12, 8, 0.34)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 7;
  ctx.fillStyle = '#241812';
  drawRoundRectPath(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.restore();

  if (wbImg) {
    ctx.save();
    drawRoundRectPath(ctx, x, y, w, h, radius);
    ctx.clip();
    // 完整铺满雕龙木框与青石湿水盘面，保持四角黄铜包角完整可见！
    ctx.drawImage(wbImg, x, y, w, h);

    // 轻微内晕加深石盘焦点对比，让原石与翡翠光晕更加晶莹立体
    const vig = ctx.createRadialGradient(
      x + w * 0.5, y + h * 0.5, Math.min(w, h) * 0.16,
      x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.65
    );
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(0.75, 'rgba(8, 12, 10, 0.12)');
    vig.addColorStop(1, 'rgba(8, 6, 4, 0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(222, 186, 118, 0.72)';
    ctx.lineWidth = 1.4;
    drawRoundRectPath(ctx, x + 0.8, y + 0.8, w - 1.6, h - 1.6, radius);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // 程序化优雅降级（Node 测试或图片未加载前）
  ctx.save();
  const woodGrad = ctx.createLinearGradient(x, y, x, y + h);
  woodGrad.addColorStop(0, '#3C2A21');
  woodGrad.addColorStop(0.5, '#2C1F19');
  woodGrad.addColorStop(1, '#231813');
  ctx.fillStyle = woodGrad;
  drawRoundRectPath(ctx, x, y, w, h, radius);
  ctx.fill();

  ctx.strokeStyle = 'rgba(210, 174, 112, 0.62)';
  ctx.lineWidth = 1.5;
  drawRoundRectPath(ctx, x + 1, y + 1, w - 2, h - 2, radius - 1);
  ctx.stroke();

  const pad = 9;
  const ix = x + pad;
  const iy = y + pad;
  const iw = w - pad * 2;
  const ih = h - pad * 2;
  const slateGrad = ctx.createRadialGradient(
    ix + iw * 0.45, iy + ih * 0.38, 12,
    ix + iw * 0.5, iy + ih * 0.5, Math.max(iw, ih) * 0.72
  );
  slateGrad.addColorStop(0, '#3D4441');
  slateGrad.addColorStop(0.62, '#2B312E');
  slateGrad.addColorStop(1, '#1F2422');
  ctx.fillStyle = slateGrad;
  drawRoundRectPath(ctx, ix, iy, iw, ih, Math.max(8, radius - 5));
  ctx.fill();

  const corners = [
    [x + 6, y + 6, 1, 1],
    [x + w - 6, y + 6, -1, 1],
    [x + 6, y + h - 6, 1, -1],
    [x + w - 6, y + h - 6, -1, -1],
  ];
  ctx.strokeStyle = '#CFA968';
  ctx.lineWidth = 1.8;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 12);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 12, cy);
    ctx.stroke();
  }
  ctx.restore();
}

/** 绘制古风木牌价签（市场展台卡专用） */
function drawPriceTagPlaque(ctx, x, y, w, h, text, { affordable = true, night = false } = {}) {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  if (night) {
    grad.addColorStop(0, affordable ? '#4D231B' : '#322B27');
    grad.addColorStop(1, affordable ? '#331510' : '#241F1C');
  } else {
    grad.addColorStop(0, affordable ? '#FDF4E1' : '#ECE7DE');
    grad.addColorStop(1, affordable ? '#EEDBB6' : '#DFD9CE');
  }
  ctx.fillStyle = grad;
  drawRoundRectPath(ctx, x, y, w, h, 7);
  ctx.fill();
  ctx.strokeStyle = affordable ? (night ? '#E2AE5E' : '#B88940') : 'rgba(130, 124, 114, 0.5)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // 左侧小铜钉孔
  ctx.fillStyle = affordable ? '#C99848' : '#969086';
  ctx.beginPath();
  ctx.arc(x + 8, y + h * 0.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = affordable ? (night ? '#FFE08A' : '#B52E22') : (night ? '#9A9288' : '#7E7A72');
  ctx.font = `700 15px ${FONT_SANS}`;
  ctx.fillText(text, x + w * 0.5 + 4, y + h * 0.5 + 0.5, w - 18);
  ctx.restore();
}

/** 绘制朱砂方印（宋体篆味印章，核心视觉点睛） */
function drawVermilionSeal(ctx, cx, cy, text, {
  size = 46,
  angle = -0.09,
  color = DESIGN.palette.vermilion,
  filled = false,
  scale = 1,
} = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  const half = size * 0.5;
  if (filled) {
    ctx.shadowColor = 'rgba(80, 14, 10, 0.35)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = color;
    drawRoundRectPath(ctx, -half, -half, size, size, 5);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(255, 246, 224, 0.65)';
    ctx.lineWidth = 1.3;
    drawRoundRectPath(ctx, -half + 3, -half + 3, size - 6, size - 6, 3);
    ctx.stroke();
    ctx.fillStyle = '#FFF9F0';
  } else {
    ctx.fillStyle = 'rgba(194, 57, 43, 0.08)';
    drawRoundRectPath(ctx, -half, -half, size, size, 5);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    drawRoundRectPath(ctx, -half, -half, size, size, 5);
    ctx.stroke();
    ctx.lineWidth = 0.9;
    drawRoundRectPath(ctx, -half + 3.5, -half + 3.5, size - 7, size - 7, 3);
    ctx.stroke();
    ctx.fillStyle = color;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = Array.from(text);
  if (chars.length === 4) {
    const fs = Math.round(size * 0.34);
    ctx.font = `700 ${fs}px ${FONT_SERIF}`;
    const off = size * 0.20;
    ctx.fillText(chars[0], off, -off + 1);
    ctx.fillText(chars[1], off, off + 1);
    ctx.fillText(chars[2], -off, -off + 1);
    ctx.fillText(chars[3], -off, off + 1);
  } else if (chars.length === 2) {
    const fs = Math.round(size * 0.39);
    ctx.font = `700 ${fs}px ${FONT_SERIF}`;
    ctx.fillText(chars[0], 0, -size * 0.19 + 1);
    ctx.fillText(chars[1], 0, size * 0.20 + 1);
  } else {
    const fs = Math.round(size * 0.32);
    ctx.font = `700 ${fs}px ${FONT_SERIF}`;
    ctx.fillText(text, 0, 1);
  }
  ctx.restore();
}

/**
 * 绘制商业级立体游戏按键（高光顶沿 + 古铜内描边 + 立体投影 + 玉漆/朱砂/清泉/古铜多质感）
 */
function drawButton(ctx, hitList, {
  id,
  x,
  y,
  w,
  h,
  label,
  subLabel = '',
  variant = 'primary', // 'primary' | 'jade' | 'vermilion' | 'bronze' | 'water' | 'ghost' | 'darkGhost' | 'ad' | 'disabled'
  radius = 11,
  fontSize = 15,
  payload = null,
}) {
  const styles = {
    primary:   { bg: '#2C3D35', bg2: '#18231E', border: '#D4AE6A', inner: 'rgba(240, 210, 146, 0.28)', text: '#FCF7EC', sub: '#DEC99D', sheen: 0.20 },
    jade:      { bg: '#15A868', bg2: '#096B40', border: '#A3F0C8', inner: 'rgba(218, 255, 236, 0.34)', text: '#FFFFFF', sub: '#D8FBE9', sheen: 0.26 },
    vermilion: { bg: '#D14031', bg2: '#8F2116', border: '#F0B68A', inner: 'rgba(255, 224, 198, 0.30)', text: '#FFFBF5', sub: '#FCE0D8', sheen: 0.24 },
    water:     { bg: '#1E9AC4', bg2: '#0D658A', border: '#AEEBFF', inner: 'rgba(220, 248, 255, 0.38)', text: '#FFFFFF', sub: '#D9F5FF', sheen: 0.30 },
    bronze:    { bg: '#F7EBD3', bg2: '#DFC79C', border: '#AE833F', inner: 'rgba(255, 250, 235, 0.65)', text: '#352412', sub: '#735327', sheen: 0.34 },
    ghost:     { bg: 'rgba(252, 247, 238, 0.90)', bg2: 'rgba(235, 225, 206, 0.90)', border: 'rgba(154, 124, 78, 0.52)', inner: 'rgba(255, 255, 255, 0.45)', text: '#2E3632', sub: '#69706B', sheen: 0.20 },
    darkGhost: { bg: 'rgba(44, 32, 24, 0.86)', bg2: 'rgba(28, 20, 15, 0.90)', border: 'rgba(218, 180, 110, 0.56)', inner: 'rgba(255, 232, 180, 0.14)', text: '#F7EBD2', sub: '#CBB894', sheen: 0.15 },
    ad:        { bg: '#FFF2CC', bg2: '#EBC978', border: '#BD8424', inner: 'rgba(255, 252, 236, 0.62)', text: '#573606', sub: '#7F5210', sheen: 0.35 },
    disabled:  { bg: '#DCD7CE', bg2: '#CBC5BA', border: '#B4AEA2', inner: 'rgba(255, 255, 255, 0.2)', text: '#807C74', sub: '#97938A', sheen: 0.08 },
  };
  const st = styles[variant] || styles.primary;

  ctx.save();
  if (variant !== 'disabled' && variant !== 'ghost') {
    ctx.shadowColor = 'rgba(18, 12, 8, 0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
  }
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, st.bg);
  grad.addColorStop(1, st.bg2);
  ctx.fillStyle = grad;
  drawRoundRectPath(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.restore();

  // 顶部高光弧面（塑造立体玉漆按钮质感）
  if (st.sheen > 0 && h >= 22) {
    ctx.save();
    drawRoundRectPath(ctx, x + 1.5, y + 1.5, w - 3, h * 0.46, Math.max(4, radius - 1));
    ctx.clip();
    const sheenGrad = ctx.createLinearGradient(x, y, x, y + h * 0.46);
    sheenGrad.addColorStop(0, `rgba(255, 255, 255, ${st.sheen})`);
    sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(x, y, w, h * 0.46);
    ctx.restore();
  }

  ctx.save();
  // 外描边 + 古铜内细框
  ctx.strokeStyle = st.border;
  ctx.lineWidth = (variant === 'jade' || variant === 'vermilion' || variant === 'water' || variant === 'ad') ? 1.4 : 1.1;
  drawRoundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, radius);
  ctx.stroke();

  if (h >= 34 && variant !== 'disabled') {
    ctx.strokeStyle = st.inner;
    ctx.lineWidth = 0.8;
    drawRoundRectPath(ctx, x + 2.6, y + 2.6, w - 5.2, h - 5.2, Math.max(3, radius - 2.2));
    ctx.stroke();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = st.text;
  const textMaxW = Math.max(16, w - 16);
  const darkTextBg = variant === 'jade' || variant === 'vermilion' || variant === 'water' || variant === 'primary' || variant === 'darkGhost';
  if (darkTextBg) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1;
  }
  if (subLabel) {
    ctx.font = `700 ${fontSize}px ${FONT_SERIF}`;
    ctx.fillText(label, x + w * 0.5, y + h * 0.37, textMaxW);
    ctx.shadowColor = 'transparent';
    ctx.font = `500 ${Math.max(10, fontSize - 4)}px ${FONT_SANS}`;
    ctx.fillStyle = st.sub;
    ctx.fillText(subLabel, x + w * 0.5, y + h * 0.72, textMaxW);
  } else {
    ctx.font = `700 ${fontSize}px ${FONT_SERIF}`;
    ctx.fillText(label, x + w * 0.5, y + h * 0.51, textMaxW);
  }
  ctx.restore();

  if (hitList && id && variant !== 'disabled') {
    hitList.push({ id, x, y, w, h, payload });
  }
}

/** 自动换行绘制中文段落（含行首避头标点，避免逗号/感叹号单独落到行首） */
const NO_LINE_START_PUNCT = /^[，。！？；：、）》」』】]$/;

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 6) {
  const chars = Array.from(String(text));
  let line = '';
  let cy = y;
  let linesDrawn = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === '\n') {
      ctx.fillText(line, x, cy);
      line = '';
      cy += lineHeight;
      linesDrawn++;
      if (linesDrawn >= maxLines) return cy;
      continue;
    }
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      if (linesDrawn + 1 >= maxLines) {
        ctx.fillText(line.slice(0, -1) + '…', x, cy);
        return cy + lineHeight;
      }
      if (NO_LINE_START_PUNCT.test(ch) && line.length >= 2) {
        ctx.fillText(line.slice(0, -1), x, cy);
        line = line.slice(-1) + ch;
      } else {
        ctx.fillText(line, x, cy);
        line = ch;
      }
      cy += lineHeight;
      linesDrawn++;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, cy);
    cy += lineHeight;
  }
  return cy;
}

function formatMoney(n) {
  const abs = Math.abs(Math.round(n));
  const sign = n < 0 ? '-' : '';
  return `${sign}¥${abs.toLocaleString('en-US')}`;
}

exports.FONT_SERIF = FONT_SERIF;
exports.FONT_SANS = FONT_SANS;
exports.getXuanPaperTexture = getXuanPaperTexture;
exports.drawRoundRectPath = drawRoundRectPath;
exports.drawCoverImage = drawCoverImage;
exports.drawPaperBackdrop = drawPaperBackdrop;
exports.drawFloatingGoldDust = drawFloatingGoldDust;
exports.drawCraftCard = drawCraftCard;
exports.drawGoldPlaque = drawGoldPlaque;
exports.drawRosewoodTray = drawRosewoodTray;
exports.drawPriceTagPlaque = drawPriceTagPlaque;
exports.drawVermilionSeal = drawVermilionSeal;
exports.drawButton = drawButton;
exports.drawWrappedText = drawWrappedText;
exports.formatMoney = formatMoney;
  },
  "render/danmaku.js": function(exports, __require) {
/**
 * 公盘围观实时弹幕系统（DanmakuManager）
 * 随开窗见绿 / 高冰水头 / 裂隙警示 / 买手加价 / 油锯切石 / 泼水见翠实时飘过玉案上方
 */
const { FONT_SANS, drawRoundRectPath } = __require("render/canvasUtils.js");

const DANMAKU_POOLS = {
  grind_start: [
    { text: '围观围观！看看这批生料水头如何', tone: 'normal' },
    { text: '轻点磨，保住小天窗溢价最高！', tone: 'gold' },
    { text: '瑞丽老行家都聚过来了！', tone: 'normal' },
  ],
  window_green: [
    { text: '三分水起步！这窗开得太亮了！', tone: 'jade' },
    { text: '阳绿炸窗了！别切直接卖金百万！', tone: 'gold' },
    { text: '毒眼陈脸色变了，真见高色了！', tone: 'jade' },
    { text: '满绿小天窗！全场买手都在举牌！', tone: 'gold' },
  ],
  window_ice: [
    { text: '起冰起胶！水头直逼高冰种！', tone: 'jade' },
    { text: '这透度绝了，切开保准出大货！', tone: 'gold' },
    { text: '苏阁主眼睛都直了！', tone: 'normal' },
  ],
  window_crack: [
    { text: '嘶…窗里见大裂，小心进肉！', tone: 'warn' },
    { text: '有裂赶紧带窗出手，别硬切！', tone: 'warn' },
    { text: '毒眼陈摇头了，这料水深！', tone: 'normal' },
  ],
  window_fake: [
    { text: '小心马三贴皮！底下灰砖露馅了！', tone: 'danger' },
    { text: '哎呀是注胶假皮！还好开窗看出来了', tone: 'danger' },
    { text: '难怪刚才打灯边上光晕发飘！', tone: 'warn' },
  ],
  buyer_bid: [
    { text: '金百万红眼抬价了！', tone: 'gold' },
    { text: '神秘富商进场！全场出价跃升！', tone: 'gold' },
    { text: '这口价稳健可观，带窗成交还是再切一刀？', tone: 'normal' },
  ],
  saw_cutting: [
    { text: '屏住呼吸！一刀见青！', tone: 'gold' },
    { text: '千万保住满润手镯位啊！！', tone: 'jade' },
    { text: '油锯火星直冒，见真章了！', tone: 'normal' },
  ],
  water_waiting: [
    { text: '快泼清水冲粉！急死老夫了！', tone: 'gold' },
    { text: '看着石粉下隐约泛青，快冲快冲！', tone: 'jade' },
    { text: '一瓢清水定乾坤！', tone: 'normal' },
  ],
  reveal_jackpot: [
    { text: '绝世出翠！！帝王神光震动公盘！！', tone: 'jackpot' },
    { text: '神仙一刀！这品相太绝了！', tone: 'gold' },
    { text: '金百万拍桌喊高价收货！', tone: 'jackpot' },
    { text: '满堂喝彩！这水头能照出人影！', tone: 'jade' },
    { text: '传世好料！赶紧送去巧雕平安镯！', tone: 'gold' },
  ],
  reveal_win: [
    { text: '一刀出翠！恭喜掌柜开门红！', tone: 'jade' },
    { text: '肉细水润无大裂，稳健佳料！', tone: 'jade' },
    { text: '这料雕个观音牌还能再增值！', tone: 'gold' },
  ],
  reveal_flop: [
    { text: '哎哟喂，一刀切出砖头底！', tone: 'danger' },
    { text: '果然是粗石料！游商马三溜得真快！', tone: 'warn' },
    { text: '原石多变幻，快用工坊悔刀复原吧！', tone: 'warn' },
  ],
};

const TONE_STYLES = {
  normal:  { bg: 'rgba(22, 24, 23, 0.72)', border: 'rgba(216, 183, 124, 0.35)', text: '#F4EDE0' },
  jade:    { bg: 'rgba(10, 62, 40, 0.84)', border: 'rgba(115, 242, 179, 0.65)', text: '#B9FCD8' },
  gold:    { bg: 'rgba(66, 44, 14, 0.86)', border: 'rgba(242, 200, 108, 0.75)', text: '#FFE8A6' },
  warn:    { bg: 'rgba(78, 42, 14, 0.84)', border: 'rgba(240, 168, 92, 0.65)', text: '#FFD8A8' },
  danger:  { bg: 'rgba(92, 22, 18, 0.86)', border: 'rgba(248, 128, 114, 0.72)', text: '#FFD0C8' },
  jackpot: { bg: 'rgba(138, 26, 20, 0.90)', border: 'rgba(255, 224, 128, 0.90)', text: '#FFF4C2' },
};

class DanmakuManager {
  constructor() {
    this.items = [];
    this.lastEventAt = new Map();
    this.laneCursor = 0;
  }

  clear() {
    this.items = [];
    this.lastEventAt.clear();
  }

  /** 推入单条弹幕（自动分道避免横向重叠，严格对齐青石内盘 252px 可视宽度） */
  push(text, tone = 'normal', { speed = null, startOffset = 0, immediate = false } = {}) {
    if (!text) return;
    if (this.items.length >= 14) {
      this.items.shift();
    }
    const laneCount = 3;
    let chosenLane = this.laneCursor % laneCount;
    this.laneCursor++;

    // 优先找最右侧空闲的轨道
    let bestRight = Infinity;
    for (let lane = 0; lane < laneCount; lane++) {
      let maxRight = -999;
      for (const it of this.items) {
        if (it.lane === lane) {
          const right = it.x + it.estWidth;
          if (right > maxRight) maxRight = right;
        }
      }
      if (maxRight < bestRight) {
        bestRight = maxRight;
        chosenLane = lane;
      }
    }

    const estWidth = Math.min(232, Array.from(text).length * 11.2 + 20);
    const baseStartX = (immediate ? 150 : 254) + startOffset;
    const startX = Math.max(baseStartX, bestRight + 20);
    const spd = speed != null ? speed : (72 + Math.random() * 24 + (tone === 'jackpot' ? 14 : 0));

    this.items.push({
      text,
      tone,
      lane: chosenLane,
      x: startX,
      estWidth,
      speed: spd,
    });
  }

  /** 按玩法事件批量触发不重复弹幕（带节流防刷屏，支持清场与立即入屏以适配高潮短阶段） */
  emitEvent(eventKey, { count = 1, cooldownMs = 1500, clearPrev = false, immediate = false } = {}) {
    const pool = DANMAKU_POOLS[eventKey];
    if (!pool || pool.length === 0) return;
    const now = Date.now();
    const prev = this.lastEventAt.get(eventKey) || 0;
    if (!clearPrev && cooldownMs > 0 && now - prev < cooldownMs) return;
    if (clearPrev) {
      this.items = [];
    }
    this.lastEventAt.set(eventKey, now);

    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    const take = Math.min(count, shuffled.length);
    for (let i = 0; i < take; i++) {
      this.push(shuffled[i].text, shuffled[i].tone, {
        startOffset: i * (immediate ? 54 : 78),
        immediate: immediate && i === 0,
      });
    }
  }

  update(dtSec) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.x -= it.speed * dtSec;
      if (it.x + it.estWidth < -24) {
        this.items.splice(i, 1);
      }
    }
  }

  /** 在玉案内部青石湿水盘区域上部优雅绘制飘屏弹幕（严控在 560x560 bg_workbench 雕龙木框内缘 14.6% 之内！） */
  draw(ctx, clipRect) {
    if (this.items.length === 0 || !clipRect) return;
    const padX = Math.round(clipRect.w * 0.147);
    const padY = Math.round(clipRect.h * 0.148);
    const wellX = clipRect.x + padX;
    const wellY = clipRect.y + padY;
    const wellW = clipRect.w - padX * 2;
    const wellH = clipRect.h - padY * 2;

    ctx.save();
    drawRoundRectPath(ctx, wellX, wellY, wellW, wellH, 6);
    ctx.clip();

    ctx.font = `600 10.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    for (const it of this.items) {
      const st = TONE_STYLES[it.tone] || TONE_STYLES.normal;
      const measured = ctx.measureText(it.text).width;
      const pillW = Math.min(wellW - 14, measured + 16);
      it.estWidth = pillW;
      const pillH = 21;
      const drawX = wellX + it.x;
      const drawY = wellY + 6 + it.lane * 25;

      ctx.fillStyle = st.bg;
      drawRoundRectPath(ctx, drawX, drawY, pillW, pillH, 10.5);
      ctx.fill();
      ctx.strokeStyle = st.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = st.text;
      ctx.fillText(it.text, drawX + 8, drawY + pillH * 0.5 + 0.5, pillW - 16);
    }
    ctx.restore();
  }
}

exports.DanmakuManager = DanmakuManager;
  },
  "render/stoneRenderer.js": function(exports, __require) {
/**
 * 高精细度原石风化皮壳 + 真物理一致翡翠玉肉渲染器
 * 支持：像素级风化砂皮烘焙、强光手电次表面散射透光、实时砂轮开窗擦除、一刀两半立体切面与手镯位标尺
 */
const { createNoise2D } = __require("core/prng.js");
const { FIELD_SIZE } = __require("core/jadeGenerator.js");

const BAKE_SIZE = 240;

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(c1, c2, t) {
  const k = Math.max(0, Math.min(1, t));
  return [
    Math.round(lerp(c1[0], c2[0], k)),
    Math.round(lerp(c1[1], c2[1], k)),
    Math.round(lerp(c1[2], c2[2], k)),
  ];
}

/** 描摹平滑原石轮廓路径（基于 Catmull-Rom 中点二次贝塞尔拟合，圆润自然绝无锯齿多边形感） */
function traceSmoothContour(ctx, contour, cx, cy, radius) {
  const n = contour.length;
  if (n < 3) return;
  const pts = contour.map((p) => ({ x: cx + p.x * radius, y: cy + p.y * radius }));
  ctx.beginPath();
  const lastMidX = (pts[n - 1].x + pts[0].x) * 0.5;
  const lastMidY = (pts[n - 1].y + pts[0].y) * 0.5;
  ctx.moveTo(lastMidX, lastMidY);
  for (let i = 0; i < n; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % n];
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
  }
  ctx.closePath();
}

class StoneRenderer {
  constructor(bridge) {
    this.bridge = bridge;
    this.cache = new Map(); // stone.id -> { crustCanvas, jadeCanvas, windowCanvas, windowCtx }
  }

  clearUnused(keepIds) {
    for (const key of this.cache.keys()) {
      if (!keepIds.has(key)) this.cache.delete(key);
    }
  }

  /** 获取或按需烘焙一颗原石的高清皮壳图层、内部玉肉图层和实时开窗遮罩图层 */
  ensureBaked(stone) {
    if (this.cache.has(stone.id)) return this.cache.get(stone.id);
    const size = BAKE_SIZE;
    const half = size * 0.5;
    const radius = size * 0.45;

    const crustCanvas = this.bridge.createOffscreenCanvas(size, size);
    const jadeCanvas = this.bridge.createOffscreenCanvas(size, size);
    const windowCanvas = this.bridge.createOffscreenCanvas(size, size);

    if (!crustCanvas || !jadeCanvas || !windowCanvas) {
      return null;
    }

    this._bakeCrust(crustCanvas, stone, half, radius);
    this._bakeJade(jadeCanvas, stone, half, radius);

    const windowCtx = windowCanvas.getContext('2d');
    windowCtx.drawImage(crustCanvas, 0, 0);

    const entry = { crustCanvas, jadeCanvas, windowCanvas, windowCtx, size, radius };
    this.cache.set(stone.id, entry);
    return entry;
  }

  /** 将已存在的 revealedMask 同步到 windowCanvas（用于悔刀恢复或重载） */
  syncWindowMask(stone) {
    const entry = this.ensureBaked(stone);
    if (!entry) return;
    const { windowCtx, crustCanvas, size, radius } = entry;
    windowCtx.globalCompositeOperation = 'source-over';
    windowCtx.clearRect(0, 0, size, size);
    windowCtx.drawImage(crustCanvas, 0, 0);

    if (stone.revealedCount > 0) {
      const half = size * 0.5;
      windowCtx.save();
      windowCtx.globalCompositeOperation = 'destination-out';
      for (let iy = 0; iy < FIELD_SIZE; iy++) {
        for (let ix = 0; ix < FIELD_SIZE; ix++) {
          if (stone.revealedMask[iy * FIELD_SIZE + ix] !== 1) continue;
          const nx = (ix / (FIELD_SIZE - 1)) * 2 - 1;
          const ny = (iy / (FIELD_SIZE - 1)) * 2 - 1;
          const px = half + nx * radius;
          const py = half + ny * radius;
          windowCtx.beginPath();
          windowCtx.arc(px, py, (radius / FIELD_SIZE) * 2.5, 0, Math.PI * 2);
          windowCtx.fill();
        }
      }
      windowCtx.restore();
    }
  }

  /** 玩家手指拖动砂轮时，在 windowCanvas 上实时柔边擦除风化皮壳 */
  carveWindowVisual(stone, nx, ny, brushNorm = 0.11) {
    const entry = this.ensureBaked(stone);
    if (!entry) return;
    const { windowCtx, size, radius } = entry;
    const px = size * 0.5 + nx * radius;
    const py = size * 0.5 + ny * radius;
    const br = brushNorm * radius * 1.05;

    windowCtx.save();
    // 先在擦口外圈留一圈湿磨白石粉过渡沿（极真实的手工开窗层次！）
    windowCtx.globalCompositeOperation = 'source-atop';
    const rimGrad = windowCtx.createRadialGradient(px, py, br * 0.72, px, py, br * 1.25);
    rimGrad.addColorStop(0, 'rgba(235, 229, 214, 0.45)');
    rimGrad.addColorStop(1, 'rgba(235, 229, 214, 0)');
    windowCtx.fillStyle = rimGrad;
    windowCtx.beginPath();
    windowCtx.arc(px, py, br * 1.25, 0, Math.PI * 2);
    windowCtx.fill();

    // 再擦除表皮露出底层翡翠玉肉
    windowCtx.globalCompositeOperation = 'destination-out';
    const eraseGrad = windowCtx.createRadialGradient(px, py, br * 0.35, px, py, br);
    eraseGrad.addColorStop(0, 'rgba(0,0,0,1)');
    eraseGrad.addColorStop(0.72, 'rgba(0,0,0,0.92)');
    eraseGrad.addColorStop(1, 'rgba(0,0,0,0)');
    windowCtx.fillStyle = eraseGrad;
    windowCtx.beginPath();
    windowCtx.arc(px, py, br, 0, Math.PI * 2);
    windowCtx.fill();
    windowCtx.restore();
  }

  /** 烘焙高精细风化原石皮壳（立体球面法线光影 + 场口砂粒质感 + 松花/蟒带/皮裂/黑藓） */
  _bakeCrust(canvas, stone, half, radius) {
    const size = canvas.width;
    const ctx = canvas.getContext('2d');
    const noise = createNoise2D(stone.seedCode + '_crust');

    const cMid = hexToRgb(stone.quarry.crustColors[0]);
    const cDark = hexToRgb(stone.quarry.crustColors[1]);
    const cLight = hexToRgb(stone.quarry.crustColors[2]);

    const img = ctx.createImageData(size, size);
    const data = img.data;

    for (let y = 0; y < size; y++) {
      const ny = (y - half) / radius;
      for (let x = 0; x < size; x++) {
        const nx = (x - half) / radius;
        const r2 = nx * nx + ny * ny;
        if (r2 > 1.32) continue;

        const coarse = noise.fbm(nx * 3.1 + 7.1, ny * 3.1 + 4.9, 4);
        const midGrain = noise.fbm(nx * 11.5 + 2.2, ny * 11.5 + 8.4, 3);
        const sand = noise.valueNoise(nx * 46 + 3, ny * 46 + 9);
        const micro = noise.valueNoise(nx * 92 + 15, ny * 92 + 11);

        // 立体圆润原石表面伪 3D 法线光照（细腻自然风化微颗粒，摒弃粗大褶皱感）
        const nz = Math.sqrt(Math.max(0.12, 1 - Math.min(0.92, r2 * 0.72)));
        const bumpX = (noise.valueNoise((nx + 0.02) * 28, ny * 28) - noise.valueNoise((nx - 0.02) * 28, ny * 28)) * 0.42;
        const bumpY = (noise.valueNoise(nx * 28, (ny + 0.02) * 28) - noise.valueNoise(nx * 28, (ny - 0.02) * 28)) * 0.42;
        const macroSlope = (midGrain - 0.5) * 0.18;
        const lightDot = Math.max(0.32, Math.min(1.14,
          0.34 + (-nx * 0.46 - ny * 0.52 + nz * 0.72) * 0.72 + (bumpX * -0.45 + bumpY * -0.45) + macroSlope
        ));

        // 混合场口三色皮壳基调（自然柔和的岩壳过渡）
        let rgb = coarse > 0.50
          ? lerpRgb(cMid, cLight, (coarse - 0.50) * 1.65)
          : lerpRgb(cDark, cMid, coarse / 0.50);

        // 细腻砂感矿粒与自然风化浅斑
        const isWaxy = stone.quarry.crustType === 'wax_gray' || stone.quarry.crustType === 'frog_green';
        const sandAmp = isWaxy ? 14 : 24;
        const grainBoost = (sand - 0.5) * sandAmp + (micro - 0.5) * 14;
        // 蜡壳皮增加温和顶部油润反光
        const waxSpec = isWaxy ? Math.pow(Math.max(0, -nx * 0.45 - ny * 0.55 + nz * 0.75), 6) * 28 : 0;
        const rimDark = Math.max(0.62, 1 - Math.pow(Math.min(1, r2), 2.3) * 0.34);

        const idx = (y * size + x) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round((rgb[0] + grainBoost) * lightDot * rimDark + waxSpec)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round((rgb[1] + grainBoost) * lightDot * rimDark + waxSpec)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round((rgb[2] + grainBoost) * lightDot * rimDark + waxSpec)));
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    // 裁剪为平滑有机原石轮廓
    ctx.save();
    ctx.globalCompositeOperation = 'destination-in';
    traceSmoothContour(ctx, stone.contour, half, half, radius);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();

    // 在轮廓内部叠画真实地质线索（蟒带、松花、黑藓、皮裂）
    ctx.save();
    traceSmoothContour(ctx, stone.contour, half, half, radius);
    ctx.clip();

    // 蟒带（略凸的细砂带）
    if (stone.clues.pythonBelt) {
      const pb = stone.clues.pythonBelt;
      ctx.save();
      ctx.translate(half, half + pb.offset * radius);
      ctx.rotate(pb.angle);
      const beltGrad = ctx.createLinearGradient(0, -pb.width * radius, 0, pb.width * radius);
      beltGrad.addColorStop(0, 'rgba(65, 118, 76, 0)');
      beltGrad.addColorStop(0.5, 'rgba(72, 138, 88, 0.34)');
      beltGrad.addColorStop(1, 'rgba(65, 118, 76, 0)');
      ctx.fillStyle = beltGrad;
      ctx.fillRect(-radius * 1.2, -pb.width * radius, radius * 2.4, pb.width * radius * 2);
      ctx.restore();
    }

    // 黑藓斑
    for (const bp of stone.clues.blackPatches) {
      const bx = half + bp.x * radius;
      const by = half + bp.y * radius;
      const br = bp.r * radius;
      const g = ctx.createRadialGradient(bx, by, 1, bx, by, br);
      g.addColorStop(0, 'rgba(22, 24, 25, 0.72)');
      g.addColorStop(0.65, 'rgba(34, 37, 36, 0.36)');
      g.addColorStop(1, 'rgba(34, 37, 36, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // 松花绿点（关键地质提示！）
    for (const sp of stone.clues.songhuaSpots) {
      const sx = half + sp.x * radius;
      const sy = half + sp.y * radius;
      const sr = sp.r * radius;
      const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, sr);
      g.addColorStop(0, sp.vivid ? 'rgba(32, 174, 96, 0.85)' : 'rgba(76, 148, 92, 0.65)');
      g.addColorStop(0.55, sp.vivid ? 'rgba(26, 134, 72, 0.42)' : 'rgba(68, 124, 80, 0.25)');
      g.addColorStop(1, 'rgba(30, 120, 68, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // 表皮细裂
    for (const c of stone.cracks) {
      if (!c.visibleOnCrust) continue;
      ctx.strokeStyle = 'rgba(28, 24, 20, 0.58)';
      ctx.lineWidth = 1.1 + c.severity * 1.1;
      ctx.beginPath();
      const x1 = half + c.ax * radius;
      const y1 = half + c.ay * radius;
      const x2 = half + c.bx * radius;
      const y2 = half + c.by * radius;
      const mx = (x1 + x2) * 0.5 + (c.severity - 0.5) * 14;
      const my = (y1 + y2) * 0.5 - (c.severity - 0.5) * 12;
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.stroke();
    }

    // 假皮骗局的极细人工接缝破绽（眼尖的藏家可隐约察觉！）
    if (stone.isFakeCrust && stone.fakePatch) {
      const fx = half + stone.fakePatch.x * radius;
      const fy = half + stone.fakePatch.y * radius;
      const fr = stone.fakePatch.r * radius;
      ctx.strokeStyle = 'rgba(220, 232, 218, 0.24)';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(fx, fy, fr * 0.94, stone.fakePatch.seamAngle, stone.fakePatch.seamAngle + 1.5);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 柔和内阴影描边让原石边界如雕塑般立体
    ctx.strokeStyle = 'rgba(18, 14, 10, 0.48)';
    ctx.lineWidth = 3.2;
    traceSmoothContour(ctx, stone.contour, half, half, radius);
    ctx.stroke();
    ctx.restore();
  }

  /** 双线性采样 stone.field，实现丝滑高精度的翡翠内部玉肉切面纹理 */
  _sampleFieldBilinear(stone, nx, ny) {
    const fx = ((nx + 1) * 0.5) * (FIELD_SIZE - 1);
    const fy = ((ny + 1) * 0.5) * (FIELD_SIZE - 1);
    const x0 = Math.max(0, Math.min(FIELD_SIZE - 1, Math.floor(fx)));
    const y0 = Math.max(0, Math.min(FIELD_SIZE - 1, Math.floor(fy)));
    const x1 = Math.min(FIELD_SIZE - 1, x0 + 1);
    const y1 = Math.min(FIELD_SIZE - 1, y0 + 1);
    const tx = fx - x0;
    const ty = fy - y0;

    const c00 = stone.field[y0 * FIELD_SIZE + x0];
    const c10 = stone.field[y0 * FIELD_SIZE + x1] || c00;
    const c01 = stone.field[y1 * FIELD_SIZE + x0] || c00;
    const c11 = stone.field[y1 * FIELD_SIZE + x1] || c00;
    const fallback = c00 || c10 || c01 || c11;
    if (!fallback) return null;

    const read = (key) => {
      const a = (c00 ? c00[key] : fallback[key]);
      const b = (c10 ? c10[key] : fallback[key]);
      const c = (c01 ? c01[key] : fallback[key]);
      const d = (c11 ? c11[key] : fallback[key]);
      return lerp(lerp(a, b, tx), lerp(c, d, tx), ty);
    };

    return {
      translucency: read('translucency'),
      colorIntensity: read('colorIntensity'),
      secondaryIntensity: read('secondaryIntensity'),
      crack: read('crack'),
      cotton: read('cotton'),
      blackFlaw: read('blackFlaw'),
      surfaceDeception: read('surfaceDeception'),
    };
  }

  /** 烘焙高透玉润翡翠玉肉切面（含冰感折射深度、色脉、春带彩、苍蝇翅、雪花棉、内裂、湿水釉光） */
  _bakeJade(canvas, stone, half, radius, { revealFakeTruth = false } = {}) {
    const size = canvas.width;
    const ctx = canvas.getContext('2d');
    const noise = createNoise2D(stone.seedCode + '_jade');

    const cBase = hexToRgb(stone.jadeColor.base);
    const cVein = hexToRgb(stone.jadeColor.vein);
    const cGlow = hexToRgb(stone.jadeColor.glow);
    const cDeep = hexToRgb(stone.jadeColor.deep);
    const cFakeBright = [28, 188, 102];
    const cWhiteBody = [226, 234, 228];
    const cBrickDead = [132, 134, 128];

    const img = ctx.createImageData(size, size);
    const data = img.data;

    for (let y = 0; y < size; y++) {
      const ny = (y - half) / radius;
      for (let x = 0; x < size; x++) {
        const nx = (x - half) / radius;
        const r2 = nx * nx + ny * ny;
        if (r2 > 1.32) continue;

        const cell = this._sampleFieldBilinear(stone, nx, ny);
        if (!cell) continue;

        const swirl = noise.fbm(nx * 5.2 + 1.4, ny * 5.2 + 6.7, 3);
        const crystal = noise.valueNoise(nx * 46, ny * 46); // 苍蝇翅微晶

        // 基础底色（种越老越透亮，越粗越像白灰石底；帝王满绿保留浓郁深翠质感不发白）
        const isDeepGreen = stone.jadeColor.id === 'imperial_green' || stone.jadeColor.id === 'yang_green';
        const bodyBase = stone.species.tier === 0
          ? cBrickDead
          : lerpRgb(cWhiteBody, cBase, (isDeepGreen ? 0.56 : 0.35) + stone.species.translucency * (isDeepGreen ? 0.42 : 0.55));

        // 叠入浓艳玉脉
        let rgb = lerpRgb(bodyBase, cVein, Math.min(1, cell.colorIntensity * 0.92 + swirl * 0.18));

        // 冰种/玻璃种特有的玉心透亮起胶光晕（次表面发光感，帝王绿克制提亮保留宝石级深邃水头）
        const coreLight = Math.max(0, 1 - Math.hypot(nx + 0.18, ny + 0.22) * 0.95);
        const coreStrength = stone.jadeColor.id === 'imperial_green' ? 0.32 : 0.52;
        rgb = lerpRgb(rgb, cGlow, coreLight * cell.translucency * coreStrength);

        // 春带彩双色翠绿交融
        if (stone.jadeColor.dualGreen && cell.secondaryIntensity > 0.18) {
          rgb = lerpRgb(rgb, [24, 168, 102], cell.secondaryIntensity * 0.82);
        }

        // 假皮靠皮绿区：开窗浅表呈欺骗性鲜绿，一刀切开（revealFakeTruth）立刻变回死砖头！
        if (!revealFakeTruth && cell.surfaceDeception > 0.12) {
          rgb = lerpRgb(rgb, cFakeBright, cell.surfaceDeception * 0.88);
        }

        // 雪花棉（白雾絮点）
        if (cell.cotton > 0.08) {
          rgb = lerpRgb(rgb, [246, 250, 248], cell.cotton * 0.62);
        }

        // 黑藓杂斑
        if (cell.blackFlaw > 0.08) {
          rgb = lerpRgb(rgb, [32, 36, 34], cell.blackFlaw * 0.78);
        }

        // 内部深裂暗纹
        if (cell.crack > 0.10) {
          rgb = lerpRgb(rgb, [26, 22, 20], cell.crack * 0.84);
        }

        // 苍蝇翅晶体微闪（粗豆/糯种明显，玻璃种极细滑）
        const sparkle = crystal > 0.86 ? (crystal - 0.86) * 260 * (0.25 + stone.species.grain * 0.85) : 0;

        // 边缘折射暗框（玉石厚重感）
        const edgeDepth = Math.max(0.62, 1 - Math.pow(Math.min(1, r2), 2.4) * 0.38);
        const rimMix = Math.max(0, (r2 - 0.65) * 1.4);
        rgb = lerpRgb(rgb, cDeep, rimMix * 0.45);

        const idx = (y * size + x) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(rgb[0] * edgeDepth + sparkle)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(rgb[1] * edgeDepth + sparkle)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round(rgb[2] * edgeDepth + sparkle)));
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    // 裁剪至平滑原石轮廓并叠加湿水抛光高光弧
    ctx.save();
    ctx.globalCompositeOperation = 'destination-in';
    traceSmoothContour(ctx, stone.contour, half, half, radius);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceSmoothContour(ctx, stone.contour, half, half, radius);
    ctx.clip();
    // 淋水后的玉面斜向玻璃高光（种水越高越晶莹）
    const glossAlpha = 0.08 + stone.species.luster * 0.28;
    const gloss = ctx.createLinearGradient(half - radius, half - radius, half + radius * 0.6, half + radius * 0.6);
    gloss.addColorStop(0, `rgba(255, 255, 255, ${glossAlpha})`);
    gloss.addColorStop(0.32, `rgba(255, 255, 255, ${glossAlpha * 0.2})`);
    gloss.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    gloss.addColorStop(1, 'rgba(10, 26, 18, 0.14)');
    ctx.fillStyle = gloss;
    ctx.fillRect(0, 0, size, size);
    ctx.restore();
  }

  /** 为假皮料单独烘焙切开后的“真相内里图”（去掉浅表假绿，露出真实死砖底） */
  ensureCutTruthCanvas(stone) {
    const entry = this.ensureBaked(stone);
    if (!entry) return null;
    if (!stone.isFakeCrust) return entry.jadeCanvas;
    if (!entry.truthCanvas) {
      const c = this.bridge.createOffscreenCanvas(entry.size, entry.size);
      if (c) {
        this._bakeJade(c, stone, entry.size * 0.5, entry.radius, { revealFakeTruth: true });
        entry.truthCanvas = c;
      }
    }
    return entry.truthCanvas || entry.jadeCanvas;
  }

  /** 绘制市场缩略原石（无开窗，带柔和底座投影） */
  drawThumbnail(ctx, stone, cx, cy, drawRadius) {
    const entry = this.ensureBaked(stone);
    if (!entry) return;
    const scale = drawRadius / entry.radius;
    const drawSize = entry.size * scale;

    ctx.save();
    // 柔和投影
    ctx.fillStyle = 'rgba(24, 18, 14, 0.22)';
    ctx.beginPath();
    ctx.ellipse(cx + 2, cy + drawRadius * 0.78, drawRadius * 0.76, drawRadius * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.drawImage(entry.crustCanvas, cx - drawSize * 0.5, cy - drawSize * 0.5, drawSize, drawSize);
    ctx.restore();
  }

  /** 绘制工作台交互原石（底层翡翠 + 顶层已刮开的实时皮壳 + 强光打灯/X光透视叠加） */
  drawInteractiveStone(ctx, stone, cx, cy, drawRadius, {
    flashlightPos = null, // { nx, ny } 归一化坐标
    flashSample = null,
    isFlashlightDown = false,
    grindPt = null, // { x, y } 逻辑坐标，用于绘制高速金刚砂磨头
    xrayMode = false,
    sawLine = null, // { p1, p2 }
    timeSec = 0,
  } = {}) {
    const entry = this.ensureBaked(stone);
    if (!entry) return;
    const scale = drawRadius / entry.radius;
    const drawSize = entry.size * scale;
    const left = cx - drawSize * 0.5;
    const top = cy - drawSize * 0.5;

    ctx.save();
    // 石盘上的立体接触影
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(cx + 4, cy + drawRadius * 0.80, drawRadius * 0.84, drawRadius * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. 底层玉肉（被窗口刮开的地方直接透出玉肉光泽！）
    ctx.drawImage(entry.jadeCanvas, left, top, drawSize, drawSize);

    // 2. 顶层皮壳（若启用了神光全透视，皮壳变半透明直接看清内里和手镯位！）
    ctx.save();
    if (xrayMode) {
      ctx.globalAlpha = 0.28 + Math.sin(timeSec * 4) * 0.06;
    }
    ctx.drawImage(entry.windowCanvas, left, top, drawSize, drawSize);
    ctx.restore();

    // 3. 神光全透视叠加：标注隐藏手镯位与内裂警示
    if (xrayMode) {
      ctx.save();
      traceSmoothContour(ctx, stone.contour, cx, cy, drawRadius);
      ctx.clip();
      for (const c of stone.cracks) {
        ctx.strokeStyle = 'rgba(255, 86, 68, 0.85)';
        ctx.lineWidth = 2.0;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(cx + c.ax * drawRadius, cy + c.ay * drawRadius);
        ctx.lineTo(cx + c.bx * drawRadius, cy + c.by * drawRadius);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      if (stone.braceletZone) {
        const bx = cx + stone.braceletZone.cx * drawRadius;
        const by = cy + stone.braceletZone.cy * drawRadius;
        const br = stone.braceletZone.r * drawRadius;
        ctx.strokeStyle = '#FFE48F';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFE48F';
        ctx.font = '700 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('藏手镯位', bx, by + 4);
      }
      ctx.restore();
    }

    // 4. 强光鉴宝手电筒实时次表面散射光晕（按住打灯时点亮光束与实体黄铜手电，松手后仅留淡金聚焦准星不悬空遮石）
    if (flashlightPos && flashSample && flashSample.onStone) {
      const fx = cx + flashlightPos.nx * drawRadius;
      const fy = cy + flashlightPos.ny * drawRadius;
      const gRad = flashSample.glowRadius * (drawRadius / 100);

      if (isFlashlightDown) {
        ctx.save();
        traceSmoothContour(ctx, stone.contour, cx, cy, drawRadius);
        ctx.clip();

        // 次表面散射透玉光晕（lighter 混合呈现玉石内部聚光发亮质感）
        ctx.globalCompositeOperation = 'lighter';
        const subGrad = ctx.createRadialGradient(fx, fy, 2, fx, fy, gRad);
        subGrad.addColorStop(0, 'rgba(255, 253, 240, 0.92)');
        subGrad.addColorStop(0.28, flashSample.glowColor);
        subGrad.addColorStop(0.68, flashSample.colorIntensity > 0.35
          ? 'rgba(24, 185, 108, 0.35)'
          : 'rgba(235, 232, 200, 0.22)');
        subGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = subGrad;
        ctx.beginPath();
        ctx.arc(fx, fy, gRad, 0, Math.PI * 2);
        ctx.fill();

        // 若手电照到内裂，仅在光圈照射范围内渲染真实的“裂隙挡光暗影”！
        if (flashSample.crackRisk > 0.10) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(fx, fy, gRad * 0.92, 0, Math.PI * 2);
          ctx.clip();
          ctx.globalCompositeOperation = 'source-over';
          for (const c of stone.cracks) {
            ctx.strokeStyle = 'rgba(15, 10, 8, 0.72)';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(cx + c.ax * drawRadius, cy + c.ay * drawRadius);
            ctx.lineTo(cx + c.bx * drawRadius, cy + c.by * drawRadius);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.restore();
      }

      // 黄铜手电光圈准星外环（松手后转为柔和定位虚环，方便玩家对照水头标尺砍价）
      ctx.save();
      ctx.strokeStyle = isFlashlightDown ? 'rgba(255, 244, 204, 0.88)' : 'rgba(235, 206, 138, 0.52)';
      ctx.lineWidth = isFlashlightDown ? 1.6 : 1.2;
      if (!isFlashlightDown) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(fx, fy, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 手持黄铜强光鉴宝手电筒本体 + 柔和锥形光柱（仅在按住打灯时呈现，松手立即收起）
      if (isFlashlightDown) {
        this.drawFlashlightTool(ctx, fx, fy, flashSample, timeSec);
      }
    }

    // 4b. 高速金刚砂磨头（长按磨窗时在接触点实时渲染旋转磨头与磨削微光）
    if (grindPt) {
      this.drawGrindBurrTool(ctx, grindPt.x, grindPt.y, timeSec);
    }

    // 5. 油锯划线实时激光切线预览
    if (sawLine && sawLine.p1 && sawLine.p2) {
      const x1 = cx + sawLine.p1.x * drawRadius;
      const y1 = cy + sawLine.p1.y * drawRadius;
      const x2 = cx + sawLine.p2.x * drawRadius;
      const y2 = cy + sawLine.p2.y * drawRadius;

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 230, 150, 0.35)';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = '#FFF7D6';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 两端黄铜落刀锚点
      for (const [ax, ay] of [[x1, y1], [x2, y2]]) {
        ctx.fillStyle = '#C2392B';
        ctx.beginPath();
        ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6DF';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  /** 绘制实体手持黄铜强光鉴宝手电筒 + 锥形柔光束 */
  drawFlashlightTool(ctx, fx, fy, flashSample, timeSec = 0) {
    ctx.save();
    // 1. 从右下方手电筒头射向 (fx, fy) 的柔和锥形光柱
    const angle = 0.68; // 约 39° 右下斜向握持
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const headDist = 26;
    const hx = fx + cos * headDist;
    const hy = fy + sin * headDist;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const perpX = -sin;
    const perpY = cos;
    const beamGrad = ctx.createLinearGradient(hx, hy, fx, fy);
    beamGrad.addColorStop(0, 'rgba(255, 246, 208, 0.42)');
    beamGrad.addColorStop(0.55, flashSample?.colorIntensity > 0.36
      ? 'rgba(130, 248, 186, 0.24)'
      : 'rgba(255, 248, 224, 0.22)');
    beamGrad.addColorStop(1, 'rgba(255, 252, 236, 0.04)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(hx + perpX * 6, hy + perpY * 6);
    ctx.lineTo(fx + perpX * 15, fy + perpY * 15);
    ctx.lineTo(fx - perpX * 15, fy - perpY * 15);
    ctx.lineTo(hx - perpX * 6, hy - perpY * 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 2. 实体拉丝黄铜手电筒身（滚花筒身 + 紫铜散热片 + 聚光灯杯 + 朱红尾按）
    ctx.translate(hx, hy);
    ctx.rotate(angle);

    ctx.shadowColor = 'rgba(0, 0, 0, 0.48)';
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 4;

    // 聚光灯头罩
    const headGrad = ctx.createLinearGradient(0, -10, 0, 10);
    headGrad.addColorStop(0, '#F6DA92');
    headGrad.addColorStop(0.35, '#C89B4B');
    headGrad.addColorStop(0.75, '#7A5822');
    headGrad.addColorStop(1, '#4A3412');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.moveTo(-2, -9.5);
    ctx.lineTo(14, -8);
    ctx.lineTo(14, 8);
    ctx.lineTo(-2, 9.5);
    ctx.closePath();
    ctx.fill();

    // 滚花防滑筒身
    const bodyGrad = ctx.createLinearGradient(0, -7, 0, 7);
    bodyGrad.addColorStop(0, '#E8C677');
    bodyGrad.addColorStop(0.32, '#B3873B');
    bodyGrad.addColorStop(0.72, '#6B4C1D');
    bodyGrad.addColorStop(1, '#3D2A0E');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(14, -6.8, 44, 13.6);

    ctx.shadowColor = 'transparent';
    // 散热凹槽与防滑滚花刻线
    ctx.strokeStyle = 'rgba(42, 26, 8, 0.55)';
    ctx.lineWidth = 1.1;
    for (let gx = 18; gx <= 52; gx += 4.5) {
      ctx.beginPath();
      ctx.moveTo(gx, -6.4);
      ctx.lineTo(gx, 6.4);
      ctx.stroke();
    }
    // 顶部金属高光线
    ctx.strokeStyle = 'rgba(255, 248, 220, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(1, -5.2);
    ctx.lineTo(56, -3.8);
    ctx.stroke();

    // 尾盖与朱砂开关按钮
    ctx.fillStyle = '#573D16';
    ctx.fillRect(58, -6.4, 7, 12.8);
    ctx.fillStyle = '#C2392B';
    ctx.beginPath();
    ctx.arc(66, 0, 3.6, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.fill();

    // 前端高透强光镜片辉光
    const pulse = 0.85 + Math.sin(timeSec * 14) * 0.12;
    ctx.fillStyle = `rgba(255, 253, 232, ${pulse})`;
    ctx.beginPath();
    ctx.ellipse(-1.5, 0, 2.5, 8.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /** 绘制高速旋转金刚砂磨头笔 */
  drawGrindBurrTool(ctx, px, py, timeSec = 0) {
    ctx.save();
    ctx.translate(px, py);

    // 接触点高速摩擦微光与旋转模糊环
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, 18);
    glow.addColorStop(0, 'rgba(255, 250, 224, 0.85)');
    glow.addColorStop(0.5, 'rgba(130, 236, 196, 0.35)');
    glow.addColorStop(1, 'rgba(130, 236, 196, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 旋转金刚砂球头（带高速旋转残影）
    ctx.strokeStyle = 'rgba(245, 248, 250, 0.82)';
    ctx.lineWidth = 1.6;
    const rot = timeSec * 42;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, rot + i * 2.1, rot + i * 2.1 + 1.1);
      ctx.stroke();
    }

    // 倾斜 42° 磨笔杆
    ctx.rotate(-0.76);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;

    // 磨头金属微球
    const tipGrad = ctx.createRadialGradient(-1, -1, 0.5, 0, 0, 5.5);
    tipGrad.addColorStop(0, '#FFFFFF');
    tipGrad.addColorStop(0.55, '#B6C4CC');
    tipGrad.addColorStop(1, '#58646B');
    ctx.fillStyle = tipGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
    ctx.fill();

    // 精钢连轴 + 铜夹头 + 乌木防滑手柄
    ctx.fillStyle = '#C9D2D8';
    ctx.fillRect(4, -2.1, 14, 4.2);
    const chuck = ctx.createLinearGradient(18, -5, 18, 5);
    chuck.addColorStop(0, '#F0CE82');
    chuck.addColorStop(0.5, '#A47832');
    chuck.addColorStop(1, '#5E4218');
    ctx.fillStyle = chuck;
    ctx.fillRect(18, -4.6, 10, 9.2);

    const handle = ctx.createLinearGradient(28, -6.5, 28, 6.5);
    handle.addColorStop(0, '#4E3B30');
    handle.addColorStop(0.5, '#291D17');
    handle.addColorStop(1, '#1A120E');
    ctx.fillStyle = handle;
    ctx.fillRect(28, -6.2, 42, 12.4);

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(226, 190, 122, 0.6)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(32, -6.2);
    ctx.lineTo(32, 6.2);
    ctx.moveTo(64, -6.2);
    ctx.lineTo(64, 6.2);
    ctx.stroke();

    ctx.restore();
  }

  /** 油锯沿真实墨线高速推进切割动画（SAW_ANIM ≈ 1.15s） */
  drawSawCuttingAnim(ctx, stone, cx, cy, drawRadius, sawProgress = 0, timeSec = 0) {
    const cut = stone?.cutData;
    const entry = this.ensureBaked(stone);
    if (!cut || !entry) return null;

    // 绘制被切原石本体（带轻微切割震颤）
    const vibX = Math.sin(timeSec * 90) * 1.4;
    const vibY = Math.cos(timeSec * 78) * 1.1;
    this.drawInteractiveStone(ctx, stone, cx + vibX, cy + vibY, drawRadius, {
      xrayMode: stone.scannedWithXray,
      timeSec,
    });

    const x1 = cx + cut.p1.x * drawRadius;
    const y1 = cy + cut.p1.y * drawRadius;
    const x2 = cx + cut.p2.x * drawRadius;
    const y2 = cy + cut.p2.y * drawRadius;

    // 真实锯石阻滞缓动：入刀快、中段咬石发力、末段劈穿加速
    const p = Math.max(0, Math.min(1, sawProgress));
    const eased = p < 0.72
      ? (p / 0.72) * 0.76
      : 0.76 + Math.pow((p - 0.72) / 0.28, 1.35) * 0.24;
    const curX = x1 + (x2 - x1) * eased;
    const curY = y1 + (y2 - y1) * eased;
    const cutAngle = Math.atan2(y2 - y1, x2 - x1);

    ctx.save();
    // 1. 尚未锯到的墨线引导虚线
    ctx.strokeStyle = 'rgba(255, 240, 186, 0.45)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(curX, curY);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. 已锯开的深色锯缝 + 炽热摩擦红橙边缘
    ctx.strokeStyle = 'rgba(18, 14, 12, 0.92)';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 170, 74, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    // 3. 旋转高速合金油锯圆盘 + 暗红防溅护罩 + 锯齿高光
    ctx.save();
    ctx.translate(curX, curY);
    ctx.rotate(cutAngle);

    const bladeR = 30;
    // 锯片旋转投影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;

    // 锯片主体（高速旋转）
    ctx.save();
    ctx.rotate(timeSec * 44);
    const steel = ctx.createRadialGradient(-4, -4, 3, 0, 0, bladeR);
    steel.addColorStop(0, '#F5F7FA');
    steel.addColorStop(0.45, '#AEB8C2');
    steel.addColorStop(0.82, '#6E7A84');
    steel.addColorStop(1, '#DCE4EC');
    ctx.fillStyle = steel;

    const teeth = 24;
    ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = ((i + 0.55) / teeth) * Math.PI * 2;
      const rx0 = Math.cos(a0) * bladeR;
      const ry0 = Math.sin(a0) * bladeR;
      const rx1 = Math.cos(a1) * (bladeR - 4.2);
      const ry1 = Math.sin(a1) * (bladeR - 4.2);
      if (i === 0) ctx.moveTo(rx0, ry0);
      else ctx.lineTo(rx0, ry0);
      ctx.lineTo(rx1, ry1);
    }
    ctx.closePath();
    ctx.fill();

    // 合金散热膨胀孔
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(42, 48, 54, 0.65)';
    ctx.lineWidth = 1.6;
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11);
      ctx.lineTo(Math.cos(a) * 21, Math.sin(a) * 21);
      ctx.stroke();
    }
    ctx.restore();

    // 黄铜中心轴螺母
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#E0B862';
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5E4218';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // 上半部分朱漆工业防溅保护罩
    const hoodGrad = ctx.createLinearGradient(0, -bladeR - 5, 0, 4);
    hoodGrad.addColorStop(0, '#9E2B20');
    hoodGrad.addColorStop(1, '#58150F');
    ctx.fillStyle = hoodGrad;
    ctx.beginPath();
    ctx.arc(0, 0, bladeR + 4.5, Math.PI * 1.05, Math.PI * 1.98);
    ctx.lineTo(6, -3);
    ctx.lineTo(-14, -3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#E5BE74';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // 4. 锯齿入石接触点炽白火花核心
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const hot = ctx.createRadialGradient(curX, curY, 1, curX, curY, 22);
    hot.addColorStop(0, 'rgba(255, 255, 240, 0.96)');
    hot.addColorStop(0.35, 'rgba(255, 186, 74, 0.72)');
    hot.addColorStop(1, 'rgba(255, 110, 32, 0)');
    ctx.fillStyle = hot;
    ctx.beginPath();
    ctx.arc(curX, curY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
    return { curX, curY, cutAngle };
  }

  /**
   * 绘制一刀劈开后的两瓣立体翡翠明料
   * 支持：
   *   - washProgress < 1：两瓣蒙满厚重灰白湿石粉 + 晶莹弧形清水冲刷水波实时消粉揭晓！
   *   - divineRays = true：绝世出翠时绽放旋转翡翠神光射线！
   */
  drawSplitResult(
    ctx,
    stone,
    cx,
    cy,
    drawRadius,
    splitProgress = 1,
    timeSec = 0,
    { washProgress = 1, divineRays = false, wellClip = null } = {}
  ) {
    const cut = stone.cutData;
    const entry = this.ensureBaked(stone);
    if (!cut || !entry) return;

    const truthCanvas = this.ensureCutTruthCanvas(stone);
    const effRadius = drawRadius * 0.88;
    const scale = effRadius / entry.radius;
    const drawSize = entry.size * scale;

    const ease = 1 - Math.pow(1 - Math.min(1, splitProgress), 3);
    const sep = ease * (effRadius * 0.36);
    const tilt = ease * 0.11;
    const wash = Math.max(0, Math.min(1, washProgress));

    // 绝世出翠：青石盘内旋转翡翠神光射线（严控在青石盘内，绝不溢出遮挡雕龙木框或海报白卡）
    if (divineRays && wash >= 0.98) {
      ctx.save();
      if (wellClip) {
        ctx.beginPath();
        ctx.rect(wellClip.x, wellClip.y, wellClip.w, wellClip.h);
        ctx.clip();
      }
      ctx.translate(cx, cy);
      ctx.rotate(timeSec * 0.35);
      ctx.globalCompositeOperation = 'lighter';
      const rayCount = 14;
      const rayLen = drawRadius * 1.85;
      const isJackpot = cut.verdictGrade === 'JACKPOT';
      for (let i = 0; i < rayCount; i++) {
        ctx.rotate((Math.PI * 2) / rayCount);
        const pulse = 0.68 + 0.32 * Math.sin(timeSec * 3.5 + i * 1.1);
        const grad = ctx.createLinearGradient(0, 0, 0, -rayLen);
        if (isJackpot && i % 2 === 0) {
          grad.addColorStop(0, `rgba(255, 232, 146, ${0.42 * pulse})`);
          grad.addColorStop(0.5, `rgba(48, 224, 140, ${0.24 * pulse})`);
          grad.addColorStop(1, 'rgba(48, 224, 140, 0)');
        } else {
          grad.addColorStop(0, `rgba(116, 250, 186, ${0.38 * pulse})`);
          grad.addColorStop(0.55, `rgba(18, 178, 106, ${0.18 * pulse})`);
          grad.addColorStop(1, 'rgba(18, 178, 106, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.lineTo(-16, -rayLen);
        ctx.lineTo(16, -rayLen);
        ctx.lineTo(4, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 计算斜向冲刷水波分界位置（局部坐标系：从左上 -1.35*R 扫到右下 +1.35*R）
    const wavePos = -effRadius * 1.38 + wash * (effRadius * 2.86);

    const drawHalf = (poly, sign) => {
      if (!poly || poly.length < 3) return;
      const ox = cut.normalX * sep * sign;
      const oy = cut.normalY * sep * sign;

      ctx.save();
      ctx.translate(cx + ox, cy + oy);
      ctx.rotate(tilt * sign);

      const tracePoly = (dx = 0, dy = 0) => {
        ctx.beginPath();
        ctx.moveTo(poly[0].x * effRadius + dx, poly[0].y * effRadius + dy);
        for (let i = 1; i < poly.length; i++) {
          ctx.lineTo(poly[i].x * effRadius + dx, poly[i].y * effRadius + dy);
        }
        ctx.closePath();
      };

      // 1. 立体厚石底座投影
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      tracePoly(4, 11);
      ctx.fill();

      // 2. 原石外皮厚边立体倒角（切面厚度感）
      ctx.fillStyle = stone.quarry.crustColors[1];
      tracePoly(0, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(20, 16, 12, 0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // 3. 精准裁剪真实切面翡翠玉肉
      ctx.save();
      tracePoly(0, 0);
      ctx.clip();
      ctx.drawImage(truthCanvas, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);

      // 湿水明料流动光泽扫面（揭晓后展示）
      if (wash >= 0.95 && !stone.isFakeCrust && stone.species.tier >= 2) {
        const sweep = ((timeSec * 0.55) % 2.4) - 1.2;
        const sx = sweep * drawRadius * 1.4;
        const glint = ctx.createLinearGradient(sx - 28, -drawRadius, sx + 28, drawRadius);
        glint.addColorStop(0, 'rgba(255,255,255,0)');
        glint.addColorStop(0.5, `rgba(255,255,255,${0.12 + stone.species.luster * 0.26})`);
        glint.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glint;
        ctx.fillRect(-drawRadius * 1.2, -drawRadius * 1.2, drawRadius * 2.4, drawRadius * 2.4);
      }

      // 标出完整或破碎的手镯位（冲粉揭晓后才显示，避免泼水前剧透！）
      if (wash >= 0.96 && stone.braceletZone) {
        const bx = stone.braceletZone.cx * effRadius;
        const by = stone.braceletZone.cy * effRadius;
        const br = stone.braceletZone.r * effRadius;
        ctx.strokeStyle = cut.braceletIntact ? '#FFE999' : 'rgba(220, 72, 58, 0.85)';
        ctx.lineWidth = cut.braceletIntact ? 2.4 : 2.0;
        ctx.setLineDash(cut.braceletIntact ? [5, 3] : [3, 4]);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 4. 蒙粉悬念层（WATER_WASH 阶段：厚重湿白石粉严实盖住切面，随清水波浪实时消散！）
      if (wash < 0.995) {
        ctx.save();
        // 仅保留水波尚未冲到的区域（y >= wavePos - 弧度），已冲过区域彻底透明露真玉！
        ctx.beginPath();
        ctx.moveTo(-effRadius * 1.5, wavePos);
        ctx.quadraticCurveTo(0, wavePos + 22, effRadius * 1.5, wavePos - 6);
        ctx.lineTo(effRadius * 1.5, effRadius * 1.6);
        ctx.lineTo(-effRadius * 1.5, effRadius * 1.6);
        ctx.closePath();
        ctx.clip();

        const dustGrad = ctx.createLinearGradient(-effRadius, -effRadius, effRadius, effRadius);
        dustGrad.addColorStop(0, 'rgba(222, 220, 212, 0.995)');
        dustGrad.addColorStop(0.45, 'rgba(196, 194, 186, 0.995)');
        dustGrad.addColorStop(1, 'rgba(166, 165, 158, 0.995)');
        ctx.fillStyle = dustGrad;
        ctx.fillRect(-effRadius * 1.4, -effRadius * 1.4, effRadius * 2.8, effRadius * 2.8);

        // 真实油锯留下的细密湿粉划痕与斑驳泥浆质感
        ctx.strokeStyle = 'rgba(245, 243, 236, 0.42)';
        ctx.lineWidth = 1.6;
        for (let k = -5; k <= 5; k++) {
          ctx.beginPath();
          ctx.moveTo(-effRadius * 1.2, k * 14 - 8);
          ctx.lineTo(effRadius * 1.2, k * 14 + 10);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(130, 130, 124, 0.28)';
        for (let d = 0; d < 14; d++) {
          const dx = Math.sin(d * 7.3 + sign) * effRadius * 0.72;
          const dy = Math.cos(d * 5.1 - sign) * effRadius * 0.72;
          ctx.beginPath();
          ctx.arc(dx, dy, 6 + (d % 4) * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();

      // 切面细白水润倒角高光框
      ctx.strokeStyle = wash < 0.95 ? 'rgba(218, 216, 208, 0.65)' : 'rgba(255, 252, 240, 0.56)';
      ctx.lineWidth = 1.5;
      tracePoly(0, 0);
      ctx.stroke();

      ctx.restore();
    };

    drawHalf(cut.leftPoly, 1);
    drawHalf(cut.rightPoly, -1);

    // 5. 晶莹弧形清水冲刷水波锋面（严控裁切在青石湿水盘内，绝不越过雕龙紫檀木框！）
    if (wash > 0.01 && wash < 0.99) {
      const globalWaveY = cy + wavePos;
      ctx.save();
      if (wellClip) {
        ctx.beginPath();
        ctx.rect(wellClip.x, wellClip.y, wellClip.w, wellClip.h);
        ctx.clip();
      }
      const waveSpan = wellClip ? (wellClip.w * 0.56) : (effRadius * 1.48);
      const bandGrad = ctx.createLinearGradient(cx, globalWaveY - 34, cx, globalWaveY + 18);
      bandGrad.addColorStop(0, 'rgba(130, 232, 255, 0)');
      bandGrad.addColorStop(0.55, 'rgba(155, 240, 255, 0.44)');
      bandGrad.addColorStop(0.82, 'rgba(235, 252, 255, 0.88)');
      bandGrad.addColorStop(1, 'rgba(180, 244, 255, 0)');
      ctx.fillStyle = bandGrad;
      ctx.beginPath();
      ctx.moveTo(cx - waveSpan, globalWaveY - 30);
      ctx.quadraticCurveTo(cx, globalWaveY - 8, cx + waveSpan, globalWaveY - 34);
      ctx.lineTo(cx + waveSpan, globalWaveY + 16);
      ctx.quadraticCurveTo(cx, globalWaveY + 38, cx - waveSpan, globalWaveY + 18);
      ctx.closePath();
      ctx.fill();

      // 晶亮浪峰白弧线
      ctx.strokeStyle = 'rgba(248, 254, 255, 0.94)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx - waveSpan * 0.92, globalWaveY + 4);
      ctx.quadraticCurveTo(cx, globalWaveY + 26, cx + waveSpan * 0.92, globalWaveY - 2);
      ctx.stroke();
      ctx.restore();
    }
  }
}

exports.traceSmoothContour = traceSmoothContour;
exports.StoneRenderer = StoneRenderer;
  },
  "render/carvingRenderer.js": function(exports, __require) {
/**
 * 博物馆级传世精雕翡翠成品与丝绒紫檀锦盒渲染器
 * 优先渲染经过 8 色真实玉色像素重染的高清精雕实拍图（6 器型 × 8 色 = 48 态博物馆级质感），
 * 支持巧雕落成 0.65s 丝绒锦盒金光启盖揭幕动效；在无图环境优雅降级至矢量翡翠精雕。
 */
const { drawRoundRectPath } = __require("render/canvasUtils.js");

/** 绘制带锦缎衬垫的紫檀珍宝盒背景 */
function drawVelvetBox(ctx, cx, cy, size = 136) {
  const half = size * 0.5;
  ctx.save();
  ctx.shadowColor = 'rgba(18, 12, 8, 0.42)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 7;

  const wood = ctx.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
  wood.addColorStop(0, '#4E3426');
  wood.addColorStop(0.5, '#332018');
  wood.addColorStop(1, '#20130E');
  ctx.fillStyle = wood;
  drawRoundRectPath(ctx, cx - half, cy - half, size, size, 15);
  ctx.fill();
  ctx.restore();

  ctx.save();
  // 鎏金外框
  const gold = ctx.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
  gold.addColorStop(0, '#F0D28E');
  gold.addColorStop(0.5, '#B2843C');
  gold.addColorStop(1, '#E6C275');
  ctx.strokeStyle = gold;
  ctx.lineWidth = 1.8;
  drawRoundRectPath(ctx, cx - half + 2, cy - half + 2, size - 4, size - 4, 13);
  ctx.stroke();

  // 四角宋式黄铜回纹包角
  const corners = [
    [cx - half + 6, cy - half + 6, 1, 1],
    [cx + half - 6, cy - half + 6, -1, 1],
    [cx - half + 6, cy + half - 6, 1, -1],
    [cx + half - 6, cy + half - 6, -1, -1],
  ];
  ctx.strokeStyle = '#E8C57B';
  ctx.lineWidth = 1.6;
  for (const [x0, y0, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x0, y0 + dy * 10);
    ctx.lineTo(x0, y0);
    ctx.lineTo(x0 + dx * 10, y0);
    ctx.stroke();
  }

  // 内里深墨绿丝绒底 (#151F1B，与 6 张精雕成品丝绒背景无缝衔接！)
  const pad = Math.max(8, size * 0.078);
  ctx.fillStyle = '#151F1B';
  drawRoundRectPath(ctx, cx - half + pad, cy - half + pad, size - pad * 2, size - pad * 2, 9);
  ctx.fill();

  ctx.strokeStyle = 'rgba(224, 190, 122, 0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

/** 渲染 6 款不同造型的高透翡翠精雕成品（自动优先使用 48 色实拍重染图 + 启盖金光动效） */
function drawCarvedJade(
  ctx,
  item,
  cx,
  cy,
  scale = 1,
  timeSec = 0,
  withBox = false,
  { assets = null, revealProgress = 1 } = {}
) {
  const tinted = assets ? assets.getTintedCarvingCanvas(item.carvingId || 'bangle', item) : null;
  const rev = Math.max(0, Math.min(1, revealProgress));
  const easeOut = 1 - Math.pow(1 - rev, 3);

  if (tinted) {
    if (withBox) {
      const boxSize = 148 * scale;
      const half = boxSize * 0.5;
      const pad = Math.max(9, boxSize * 0.075);
      const innerSize = boxSize - pad * 2;

      // 启盖金光放射背景光晕
      if (rev < 1) {
        const burstAlpha = Math.sin(rev * Math.PI) * 0.65;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(timeSec * 0.5);
        for (let i = 0; i < 12; i++) {
          ctx.rotate((Math.PI * 2) / 12);
          const rayGrad = ctx.createLinearGradient(0, 0, 0, -boxSize * 0.92);
          rayGrad.addColorStop(0, `rgba(255, 236, 174, ${burstAlpha})`);
          rayGrad.addColorStop(1, 'rgba(255, 236, 174, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(-6, 0);
          ctx.lineTo(0, -boxSize * 0.92);
          ctx.lineTo(6, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      drawVelvetBox(ctx, cx, cy, boxSize);

      ctx.save();
      drawRoundRectPath(ctx, cx - half + pad, cy - half + pad, innerSize, innerSize, 9);
      ctx.clip();

      // 轻微呼吸缩放 + 启幕弹性入场
      const itemScale = (0.86 + 0.14 * easeOut) * (1 + Math.sin(timeSec * 2.1) * 0.012);
      const drawDim = innerSize * itemScale;
      ctx.drawImage(tinted, cx - drawDim * 0.5, cy - drawDim * 0.5, drawDim, drawDim);

      // 丝绒锦盒动态斜向珠宝流光扫面
      const sweep = ((timeSec * 0.52) % 2.8) - 1.4;
      const sx = cx + sweep * innerSize;
      const glint = ctx.createLinearGradient(sx - 26, cy - innerSize * 0.5, sx + 26, cy + innerSize * 0.5);
      glint.addColorStop(0, 'rgba(255, 255, 245, 0)');
      glint.addColorStop(0.5, 'rgba(255, 252, 235, 0.26)');
      glint.addColorStop(1, 'rgba(255, 255, 245, 0)');
      ctx.fillStyle = glint;
      ctx.fillRect(cx - half + pad, cy - half + pad, innerSize, innerSize);

      // 启盖丝绒盒盖上滑揭幕遮罩（0 -> 0.65s 丝滑打开）
      if (rev < 0.99) {
        const lidH = innerSize * (1 - easeOut);
        const lidGrad = ctx.createLinearGradient(cx, cy - half + pad, cx, cy - half + pad + lidH);
        lidGrad.addColorStop(0, '#2C1B13');
        lidGrad.addColorStop(0.85, '#1D120D');
        lidGrad.addColorStop(1, '#E6C272');
        ctx.fillStyle = lidGrad;
        ctx.fillRect(cx - half + pad, cy - half + pad, innerSize, lidH);

        // 启盖瞬间绽放的一道金色柔光闪
        const flashAlpha = Math.max(0, 1 - Math.abs(rev - 0.52) * 2.6) * 0.55;
        if (flashAlpha > 0.01) {
          ctx.fillStyle = `rgba(255, 246, 206, ${flashAlpha})`;
          ctx.fillRect(cx - half + pad, cy - half + pad, innerSize, innerSize);
        }
      }
      ctx.restore();
      return;
    }

    // 缩略展台模式（巧雕菜单 / 博古架）：深墨绿丝绒圆角珠宝小托盘 + 鎏金细边
    const tileSize = Math.round(118 * scale);
    const half = tileSize * 0.5;
    ctx.save();
    ctx.shadowColor = 'rgba(18, 12, 8, 0.28)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#151F1B';
    drawRoundRectPath(ctx, cx - half, cy - half, tileSize, tileSize, 10);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.save();
    drawRoundRectPath(ctx, cx - half + 1, cy - half + 1, tileSize - 2, tileSize - 2, 9);
    ctx.clip();
    ctx.drawImage(tinted, cx - half, cy - half, tileSize, tileSize);

    // 克制微闪高光点
    const glintA = 0.14 + 0.12 * (0.5 + 0.5 * Math.sin(timeSec * 2.8 + cx * 0.05));
    const g = ctx.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
    g.addColorStop(0, `rgba(255, 255, 244, ${glintA})`);
    g.addColorStop(0.45, 'rgba(255, 255, 244, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - half, cy - half, tileSize, tileSize);
    ctx.restore();

    ctx.strokeStyle = 'rgba(214, 176, 108, 0.78)';
    ctx.lineWidth = 1.25;
    drawRoundRectPath(ctx, cx - half, cy - half, tileSize, tileSize, 10);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // 优雅矢量降级（Node 单元测试或图片加载前）
  if (withBox) {
    drawVelvetBox(ctx, cx, cy, 136 * scale);
  }
  _drawFallbackVectorCarving(ctx, item, cx, cy, scale, timeSec);
}

function _drawFallbackVectorCarving(ctx, item, cx, cy, scale, timeSec) {
  const base = item.colorHex || '#1DA86B';
  const glow = item.glowHex || '#88F2BE';
  const deep = item.deepHex || '#085C37';
  const trans = item.translucency != null ? item.translucency : 0.72;
  const dualGreen = Boolean(item.dualGreen);
  const kind = item.carvingId || 'bangle';

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const halo = ctx.createRadialGradient(0, 0, 8, 0, 0, 52);
  halo.addColorStop(0, `rgba(255, 255, 245, ${0.12 + trans * 0.16})`);
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.fill();

  const makeJadeGrad = (x0, y0, x1, y1) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, glow);
    g.addColorStop(0.38, base);
    if (dualGreen) g.addColorStop(0.66, '#1EA869');
    g.addColorStop(1, deep);
    return g;
  };

  ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;

  if (kind === 'bangle') {
    ctx.strokeStyle = makeJadeGrad(-36, -36, 36, 36);
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === 'bi_disc') {
    ctx.fillStyle = makeJadeGrad(-40, -40, 40, 40);
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.arc(0, 0, 13, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
  } else if (kind === 'gourd') {
    ctx.fillStyle = makeJadeGrad(-24, -30, 26, 36);
    ctx.beginPath();
    ctx.arc(0, -14, 15, 0, Math.PI * 2);
    ctx.arc(0, 14, 24, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'cicada') {
    ctx.fillStyle = makeJadeGrad(-22, -34, 22, 36);
    ctx.beginPath();
    ctx.moveTo(0, -36);
    ctx.quadraticCurveTo(22, -24, 24, -4);
    ctx.lineTo(14, 34);
    ctx.lineTo(0, 40);
    ctx.lineTo(-14, 34);
    ctx.lineTo(-24, -4);
    ctx.quadraticCurveTo(-22, -24, 0, -36);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'seal') {
    ctx.fillStyle = makeJadeGrad(-30, -28, 30, 34);
    drawRoundRectPath(ctx, -28, -4, 56, 38, 6);
    ctx.fill();
  } else {
    ctx.fillStyle = makeJadeGrad(-25, -35, 25, 40);
    ctx.beginPath();
    ctx.moveTo(-22, 33);
    ctx.lineTo(-24, -10);
    ctx.quadraticCurveTo(-24, -35, 0, -37);
    ctx.quadraticCurveTo(24, -35, 24, -10);
    ctx.lineTo(22, 33);
    ctx.quadraticCurveTo(0, 41, -22, 33);
    ctx.closePath();
    ctx.fill();
  }

  const glintPhase = (Math.sin(timeSec * 3.1) + 1) * 0.5;
  ctx.shadowColor = 'transparent';
  ctx.globalAlpha = 0.45 + glintPhase * 0.5;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-10, -12, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

exports.drawVelvetBox = drawVelvetBox;
exports.drawCarvedJade = drawCarvedJade;
  },
  "render/characterRenderer.js": function(exports, __require) {
/**
 * 商业国风人物精绘半身像渲染器（3 位云南货主 + 4 位鉴宝大买家）
 * 优先使用圆形鎏金双环裁剪绘制 240×240 精绘人物原画 char_*.jpg，叠加喜怒光环/暴怒红晕微抖反馈；
 * 在图片未加载完成或 Node 单元测试中自动优雅降级至东方工笔矢量头像。
 */

function drawCharacterMedallion(
  ctx,
  person,
  cx,
  cy,
  radius = 22,
  { mood = 'neutral', assets = null, timeSec = 0 } = {}
) {
  const id = person?.id || 'awang';
  const portraitImg = assets ? assets.get(`char_${id}`) : null;

  // 暴怒时加入轻微高频横向微抖，增强砍价博弈张力
  const jitterX = mood === 'angry' ? Math.sin(timeSec * 44) * 1.4 : 0;
  const px = cx + jitterX;
  const py = cy;

  ctx.save();

  // 情绪外晕光环
  if (mood === 'happy') {
    const halo = ctx.createRadialGradient(px, py, radius * 0.85, px, py, radius + 7);
    halo.addColorStop(0, 'rgba(30, 198, 120, 0.45)');
    halo.addColorStop(1, 'rgba(30, 198, 120, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(px, py, radius + 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (mood === 'angry') {
    const halo = ctx.createRadialGradient(px, py, radius * 0.85, px, py, radius + 7);
    halo.addColorStop(0, 'rgba(218, 52, 40, 0.56)');
    halo.addColorStop(1, 'rgba(218, 52, 40, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(px, py, radius + 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // 外层鎏金双环底托
  ctx.shadowColor = 'rgba(20, 12, 8, 0.32)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 2;
  const ringGrad = ctx.createLinearGradient(px - radius, py - radius, px + radius, py + radius);
  if (mood === 'angry') {
    ringGrad.addColorStop(0, '#F58576');
    ringGrad.addColorStop(0.5, '#C2392B');
    ringGrad.addColorStop(1, '#F29A88');
  } else if (mood === 'happy') {
    ringGrad.addColorStop(0, '#FFF1B8');
    ringGrad.addColorStop(0.5, '#D4A54A');
    ringGrad.addColorStop(1, '#7CEBB5');
  } else {
    ringGrad.addColorStop(0, '#F0D38E');
    ringGrad.addColorStop(0.5, '#A67A34');
    ringGrad.addColorStop(1, '#E8C578');
  }
  ctx.fillStyle = ringGrad;
  ctx.beginPath();
  ctx.arc(px, py, radius + 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // 深褐内嵌环
  ctx.fillStyle = '#241812';
  ctx.beginPath();
  ctx.arc(px, py, radius + 1.0, 0, Math.PI * 2);
  ctx.fill();

  // 圆形裁剪绘入精绘半身像
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, radius, 0, Math.PI * 2);
  ctx.clip();

  if (portraitImg) {
    const d = radius * 2;
    ctx.drawImage(portraitImg, px - radius, py - radius, d, d);

    // 柔和顶部镜面反光弧
    const sheen = ctx.createLinearGradient(px, py - radius, px, py);
    sheen.addColorStop(0, 'rgba(255, 250, 232, 0.16)');
    sheen.addColorStop(1, 'rgba(255, 250, 232, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(px - radius, py - radius, d, radius);

    // 情绪滤色反馈
    if (mood === 'angry') {
      const blush = ctx.createRadialGradient(px, py, radius * 0.2, px, py, radius);
      blush.addColorStop(0, 'rgba(210, 42, 32, 0.08)');
      blush.addColorStop(1, 'rgba(196, 36, 26, 0.42)');
      ctx.fillStyle = blush;
      ctx.fillRect(px - radius, py - radius, d, d);
    } else if (mood === 'happy') {
      const warm = ctx.createRadialGradient(px, py - radius * 0.2, radius * 0.25, px, py, radius);
      warm.addColorStop(0, 'rgba(255, 240, 170, 0.08)');
      warm.addColorStop(1, 'rgba(22, 168, 96, 0.14)');
      ctx.fillStyle = warm;
      ctx.fillRect(px - radius, py - radius, d, d);
    }
  } else {
    _drawFallbackVectorPortrait(ctx, person, id, px, py, radius, mood);
  }
  ctx.restore();

  // 内环微金细线收口
  ctx.strokeStyle = 'rgba(255, 238, 194, 0.55)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(px, py, radius - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function _drawFallbackVectorPortrait(ctx, person, id, cx, cy, radius, mood) {
  const bg = person?.avatarColor || person?.coat || '#4A5B4C';
  const robe = person?.robeColor || person?.coat || '#3E4F46';
  const skin = person?.skinColor || '#E8C5A8';
  const accent = person?.accent || '#D8B77C';

  const bgGrad = ctx.createRadialGradient(cx, cy - radius * 0.3, 2, cx, cy, radius * 1.1);
  bgGrad.addColorStop(0, '#F5EFE2');
  bgGrad.addColorStop(1, bg);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.ellipse(cx, cy + radius * 0.88, radius * 0.82, radius * 0.56, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - radius * 0.25, cy + radius * 0.38);
  ctx.lineTo(cx, cy + radius * 0.72);
  ctx.lineTo(cx + radius * 0.25, cy + radius * 0.38);
  ctx.stroke();

  const faceY = cy - radius * 0.06;
  const faceR = radius * 0.38;
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx, faceY, faceR * 0.92, faceR * 1.05, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2B2927';
  ctx.beginPath();
  ctx.arc(cx, faceY - faceR * 0.26, faceR * 0.98, Math.PI * 0.98, Math.PI * 2.02);
  ctx.fill();

  const eyeY = faceY - faceR * 0.05;
  const eyeSpan = faceR * 0.36;
  ctx.fillStyle = '#23201E';
  ctx.beginPath();
  ctx.arc(cx - eyeSpan, eyeY, 1.5, 0, Math.PI * 2);
  ctx.arc(cx + eyeSpan, eyeY, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#6B3D32';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  if (mood === 'angry') {
    ctx.arc(cx, faceY + faceR * 0.56, 3.2, Math.PI * 1.15, Math.PI * 1.85);
  } else if (mood === 'happy') {
    ctx.arc(cx, faceY + faceR * 0.34, 3.6, 0.15, Math.PI - 0.15);
  } else {
    ctx.moveTo(cx - 3, faceY + faceR * 0.44);
    ctx.lineTo(cx + 3, faceY + faceR * 0.44);
  }
  ctx.stroke();
}

exports.drawCharacterMedallion = drawCharacterMedallion;
  },
  "render/uiRenderer.js": function(exports, __require) {
/**
 * 《一刀见青》商业爆款级全 Canvas 国风界面渲染器（9:16 竖屏 390×844 逻辑坐标系）
 * 集成：18 张精绘国风原画、昼夜瑞丽早市/暗标切换、深紫檀鎏金 HUD、实时水头标尺、
 *      公盘围观弹幕、油锯推进动画、泼清水冲粉揭晓高潮、48 色实拍巧雕展台、5 阶铺面与 8 大成就横幅
 */
const { DESIGN, COMPLIANCE, ECONOMY } = __require("config/constants.js");
const { PHASES } = __require("core/gameEngine.js");
const { analyzeRevealedWindow, getAvailableCarvings } = __require("core/valuation.js");
const { FONT_SERIF, FONT_SANS, drawPaperBackdrop, drawCoverImage, drawFloatingGoldDust, drawRoundRectPath, drawCraftCard, drawGoldPlaque, drawRosewoodTray, drawPriceTagPlaque, drawVermilionSeal, drawButton, drawWrappedText, formatMoney } = __require("render/canvasUtils.js");
const { drawCarvedJade } = __require("render/carvingRenderer.js");
const { drawCharacterMedallion } = __require("render/characterRenderer.js");

const WORKBENCH_RECT = {
  cx: 195,
  cy: 304,
  radius: 108,
  trayX: 18,
  trayY: 152,
  trayW: 354,
  trayH: 304,
};

const ROUND_NAMES = ['', '早市', '午场', '夜档'];

class UIRenderer {
  constructor(bridge, stoneRenderer, assets = null) {
    this.bridge = bridge;
    this.stoneRenderer = stoneRenderer;
    this.assets = assets;
    this.hitList = [];
  }

  _isNightScene(state) {
    return Boolean(state && state.round === ECONOMY.roundsPerDay && state.day >= 2 && !state.seedChallengeMode);
  }

  /** 计算雕龙紫檀镶铜案台内部的纯青石湿水内盘坐标（严格避开四周 14.7% 雕龙木框与黄铜包角） */
  _getTrayWell(x, y, w, h) {
    const padX = Math.round(w * 0.147);
    const padY = Math.round(h * 0.148);
    return { x: x + padX, y: y + padY, w: w - padX * 2, h: h - padY * 2 };
  }

  _renderSceneBackdrop(ctx, state, viewState) {
    const W = DESIGN.width;
    const H = DESIGN.height;
    const t = viewState.timeSec || 0;
    const phase = state.phase;

    if (phase === PHASES.SPLASH) {
      drawPaperBackdrop(ctx, this.bridge);
      const titleImg = this.assets ? this.assets.get('bg_title') : null;
      if (titleImg) {
        drawCoverImage(ctx, titleImg, 0, 0, W, H, { alpha: 0.17, scrim: 'rgba(244, 239, 228, 0.52)' });
      }
      return;
    }

    if (phase === PHASES.TITLE || phase === PHASES.VICTORY || phase === PHASES.BANKRUPT) {
      const titleImg = this.assets ? this.assets.get('bg_title') : null;
      if (titleImg) {
        const scrim = phase === PHASES.BANKRUPT
          ? 'rgba(18, 16, 16, 0.52)'
          : (phase === PHASES.VICTORY ? 'rgba(28, 20, 12, 0.24)' : 'rgba(22, 16, 12, 0.14)');
        drawCoverImage(ctx, titleImg, 0, 0, W, H, { alpha: 1, scrim });
      } else {
        drawPaperBackdrop(ctx, this.bridge);
      }
      if (phase !== PHASES.BANKRUPT) {
        drawFloatingGoldDust(ctx, W, H, t, 28);
      }
      return;
    }

    const isNight = this._isNightScene(state) || phase === PHASES.RENT_DAY;
    const bgKey = isNight ? 'bg_market_night' : 'bg_market_day';
    const bgImg = this.assets ? this.assets.get(bgKey) : null;
    if (bgImg) {
      const isMarket = phase === PHASES.MARKET;
      const scrim = isNight
        ? (isMarket ? 'rgba(12, 14, 18, 0.26)' : 'rgba(12, 14, 18, 0.44)')
        : (isMarket ? 'rgba(245, 238, 224, 0.40)' : 'rgba(240, 233, 218, 0.48)');
      drawCoverImage(ctx, bgImg, 0, 0, W, H, { alpha: 1, scrim });
    } else {
      drawPaperBackdrop(ctx, this.bridge);
    }
  }

  render(ctx, engine, viewState, danmaku = null) {
    this.hitList = [];
    const { state } = engine;

    this._renderSceneBackdrop(ctx, state, viewState);

    // 1. 主界面路由
    switch (state.phase) {
      case PHASES.SPLASH:
        this._renderSplash(ctx, engine);
        break;
      case PHASES.TITLE:
        this._renderTitle(ctx, engine, viewState);
        break;
      case PHASES.MARKET:
        this._renderHud(ctx, engine, viewState);
        this._renderMarket(ctx, engine, viewState);
        break;
      case PHASES.INSPECT_BUY:
        this._renderHud(ctx, engine, viewState);
        this._renderInspectBuy(ctx, engine, viewState);
        break;
      case PHASES.WORKBENCH_GRIND:
        this._renderHud(ctx, engine, viewState);
        this._renderGrind(ctx, engine, viewState, danmaku);
        break;
      case PHASES.WORKBENCH_SAW:
        this._renderHud(ctx, engine, viewState);
        this._renderSaw(ctx, engine, viewState, danmaku);
        break;
      case PHASES.SAW_ANIM:
        this._renderHud(ctx, engine, viewState);
        this._renderSawAnim(ctx, engine, viewState, danmaku);
        break;
      case PHASES.WATER_WASH:
        this._renderHud(ctx, engine, viewState);
        this._renderWaterWash(ctx, engine, viewState, danmaku);
        break;
      case PHASES.CUT_RESULT:
        this._renderHud(ctx, engine, viewState);
        this._renderCutResult(ctx, engine, viewState, danmaku);
        break;
      case PHASES.CARVING:
        this._renderHud(ctx, engine, viewState);
        this._renderCarvingMenu(ctx, engine, viewState);
        break;
      case PHASES.CARVE_SHOWCASE:
        this._renderHud(ctx, engine, viewState);
        this._renderCarveShowcase(ctx, engine, viewState);
        break;
      case PHASES.RENT_DAY:
        this._renderHud(ctx, engine, viewState);
        this._renderRentDay(ctx, engine);
        break;
      case PHASES.VICTORY:
        this._renderEndScreen(ctx, engine, true, viewState);
        break;
      case PHASES.BANKRUPT:
        this._renderEndScreen(ctx, engine, false, viewState);
        break;
      default:
        this._renderTitle(ctx, engine, viewState);
    }

    // 2. 弹窗遮罩层（拦截底层点击热区）
    if (state.modal) {
      this.hitList = [];
      this._renderModal(ctx, engine, viewState);
    }

    // 3. 工坊静心蓄能倒计时层
    if (this.bridge.allowanceOverlay) {
      this.hitList = [];
      this._renderAllowanceOverlay(ctx, this.bridge.allowanceOverlay);
    }

    // 4. 红绸烫金鉴宝成就解锁横幅（顶缘优雅滑入，晒战报海报时自动避让保持画面纯净）
    if (state.achievementBanner && state.phase !== PHASES.SPLASH && state.modal !== 'POSTER') {
      this._renderAchievementBanner(ctx, state.achievementBanner, state);
    }

    // 5. 宣纸消息提示浮条（大厅自动避让底部四钮，其他页面稳居底缘留白区）
    if (state.toast) {
      const age = Date.now() - state.toast.at;
      if (age < state.toast.ttl) {
        this._renderToast(ctx, state.toast, age, state);
      } else {
        state.toast = null;
      }
    }

    return this.hitList;
  }

  /* ==================== 0. 工坊静候启扉 ==================== */
  _renderSplash(ctx, engine) {
    const W = DESIGN.width;
    const progress = Math.min(1, engine.splashElapsedMs / COMPLIANCE.minSplashMs);

    // 锦盒微缩徽标 + 朱砂印章
    const heroImg = this.assets ? this.assets.get('hero_bangle') : null;
    if (heroImg) {
      ctx.save();
      ctx.shadowColor = 'rgba(28, 18, 12, 0.28)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      drawRoundRectPath(ctx, W * 0.5 - 46, 134, 92, 92, 16);
      ctx.fillStyle = '#241812';
      ctx.fill();
      ctx.shadowColor = 'transparent';
      drawCoverImage(ctx, heroImg, W * 0.5 - 43, 137, 86, 86, { radius: 13 });
      ctx.strokeStyle = '#CFA55C';
      ctx.lineWidth = 2;
      drawRoundRectPath(ctx, W * 0.5 - 46, 134, 92, 92, 16);
      ctx.stroke();
      ctx.restore();
      drawVermilionSeal(ctx, W * 0.5 + 52, 146, '见青', { size: 34, angle: 0.10, filled: true });
    } else {
      drawVermilionSeal(ctx, W * 0.5, 182, '一刀见青', { size: 70, angle: -0.04, filled: true });
    }

    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 34px ${FONT_SERIF}`;
    ctx.fillText('一 刀 见 青', W * 0.5, 272);

    ctx.fillStyle = DESIGN.palette.bronzeDark;
    ctx.font = `600 13px ${FONT_SANS}`;
    ctx.fillText('瑞 丽 翠 韵 鉴 宝 工 坊', W * 0.5, 300);

    // 居中宣纸公约框
    drawCraftCard(ctx, 32, 358, W - 64, 218, {
      radius: 14,
      fill: 'rgba(252, 248, 239, 0.94)',
      border: 'rgba(181, 141, 76, 0.65)',
      doubleBorder: true,
    });
    ctx.fillStyle = DESIGN.palette.vermilion;
    ctx.font = `700 16px ${FONT_SERIF}`;
    ctx.fillText(COMPLIANCE.healthNoticeTitle, W * 0.5, 398);

    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 14px ${FONT_SANS}`;
    COMPLIANCE.healthNoticeLines.forEach((line, idx) => {
      ctx.fillText(line, W * 0.5, 438 + idx * 30);
    });

    // 克制古铜加载细条
    const barX = 72;
    const barY = 632;
    const barW = W - 144;
    ctx.fillStyle = 'rgba(181, 141, 76, 0.25)';
    drawRoundRectPath(ctx, barX, barY, barW, 6, 3);
    ctx.fill();
    const progGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
    progGrad.addColorStop(0, '#0C8C54');
    progGrad.addColorStop(1, '#32D188');
    ctx.fillStyle = progGrad;
    drawRoundRectPath(ctx, barX, barY, Math.max(10, barW * progress), 6, 3);
    ctx.fill();

    ctx.fillStyle = DESIGN.palette.inkMuted;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText('正在拭净雕龙紫檀案台，静候启扉…', W * 0.5, 658);
    ctx.restore();
  }

  /* ==================== 1. 商业国风标题大厅 ==================== */
  _renderTitle(ctx, engine, viewState) {
    const W = DESIGN.width;
    const t = viewState.timeSec || 0;

    // 顶角 12+ 适龄标识（微信/抖音合规必配，可点击查看全文）
    drawCraftCard(ctx, 18, 20, 68, 28, {
      radius: 8,
      fill: 'rgba(18, 52, 38, 0.86)',
      border: '#5BD69D',
      shadow: false,
      topSheen: false,
    });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#B8FCD9';
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.fillText('12+ 适龄', 52, 34);
    ctx.restore();
    this.hitList.push({ id: 'open_modal', x: 18, y: 20, w: 68, h: 30, payload: 'AGE' });

    // 右上角声效/古琴静音切钮
    drawButton(ctx, this.hitList, {
      id: 'toggle_mute',
      x: W - 82,
      y: 20,
      w: 64,
      h: 28,
      label: viewState.muted ? '已静音' : '古琴声',
      variant: 'darkGhost',
      fontSize: 11,
      radius: 8,
    });

    // 鎏金雕花紫檀标题匾额「一刀见青」
    drawGoldPlaque(ctx, 32, 62, W - 64, 108, { radius: 14 });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E5C37B';
    ctx.font = `600 11px ${FONT_SANS}`;
    ctx.fillText('瑞 丽 玉 市  ·  翠 韵 匠 心', W * 0.5, 84);

    // 烫金浮雕大字「一 刀 见 青」
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    const titleGrad = ctx.createLinearGradient(0, 96, 0, 140);
    titleGrad.addColorStop(0, '#FFF8E0');
    titleGrad.addColorStop(0.55, '#F0CE7E');
    titleGrad.addColorStop(1, '#C9963D');
    ctx.fillStyle = titleGrad;
    ctx.font = `700 40px ${FONT_SERIF}`;
    ctx.fillText('一 刀 见 青', W * 0.5 - 14, 132);
    ctx.shadowColor = 'transparent';

    // 朱砂方印点睛
    drawVermilionSeal(ctx, 314, 114, '玉王亲鉴', { size: 42, angle: 0.10, filled: true });

    ctx.fillStyle = '#DECBA4';
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText('打灯看水头 · 砂轮开窗斗买手 · 泼水揭晓帝王绿', W * 0.5, 156, W - 88);
    ctx.restore();

    // 中央主视觉：丝绒紫檀锦盒实拍帝王绿平安镯（hero_bangle.jpg + 呼吸玉光 + 流光扫面）
    const heroImg = this.assets ? this.assets.get('hero_bangle') : null;
    const bob = Math.sin(t * 1.7) * 2.5;
    const boxSize = 186;
    const bx = W * 0.5 - boxSize * 0.5;
    const by = 190 + bob;

    // 锦盒底层翡翠灵光呼吸晕
    ctx.save();
    const glowPulse = 0.55 + 0.35 * Math.sin(t * 2.2);
    const aura = ctx.createRadialGradient(W * 0.5, by + boxSize * 0.5, 36, W * 0.5, by + boxSize * 0.5, 126);
    aura.addColorStop(0, `rgba(42, 224, 138, ${0.32 * glowPulse})`);
    aura.addColorStop(0.65, `rgba(232, 192, 108, ${0.14 * glowPulse})`);
    aura.addColorStop(1, 'rgba(42, 224, 138, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(W * 0.5, by + boxSize * 0.5, 126, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (heroImg) {
      ctx.save();
      ctx.shadowColor = 'rgba(12, 8, 5, 0.52)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 9;
      ctx.fillStyle = '#241812';
      drawRoundRectPath(ctx, bx, by, boxSize, boxSize, 16);
      ctx.fill();
      ctx.shadowColor = 'transparent';

      drawRoundRectPath(ctx, bx + 2, by + 2, boxSize - 4, boxSize - 4, 14);
      ctx.clip();
      ctx.drawImage(heroImg, bx + 2, by + 2, boxSize - 4, boxSize - 4);

      // 周期性斜向珠宝流光扫面
      const sweep = ((t * 0.48) % 2.8) - 1.4;
      const sx = W * 0.5 + sweep * boxSize;
      const sheen = ctx.createLinearGradient(sx - 28, by, sx + 28, by + boxSize);
      sheen.addColorStop(0, 'rgba(255, 255, 245, 0)');
      sheen.addColorStop(0.5, 'rgba(255, 253, 232, 0.28)');
      sheen.addColorStop(1, 'rgba(255, 255, 245, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(bx, by, boxSize, boxSize);
      ctx.restore();

      ctx.save();
      const bGrad = ctx.createLinearGradient(bx, by, bx + boxSize, by + boxSize);
      bGrad.addColorStop(0, '#F5D996');
      bGrad.addColorStop(0.5, '#B5883E');
      bGrad.addColorStop(1, '#F0CE82');
      ctx.strokeStyle = bGrad;
      ctx.lineWidth = 2.0;
      drawRoundRectPath(ctx, bx + 1, by + 1, boxSize - 2, boxSize - 2, 16);
      ctx.stroke();
      ctx.restore();
    } else {
      drawCarvedJade(ctx, {
        carvingId: 'bangle',
        colorHex: '#0FA260',
        glowHex: '#73F2B3',
        deepHex: '#044C2B',
        translucency: 0.94,
      }, W * 0.5, by + boxSize * 0.5, 1.32, t, true);
    }

    // 掌柜声望与图鉴铭牌（高对比深紫檀玻璃牌）
    drawGoldPlaque(ctx, 36, 396, W - 72, 60, { radius: 11, corners: false });
    ctx.save();
    ctx.textAlign = 'center';
    const masterTitle = engine.getActiveMasterTitle();
    const unlockedAch = engine.getAchievementsList().filter((a) => a.unlocked).length;
    const unlockedComp = Object.keys(engine.state.compendium || {}).length;
    ctx.fillStyle = '#FFF3D4';
    ctx.font = `700 13px ${FONT_SERIF}`;
    ctx.fillText(`掌柜尊号：【${masterTitle}】 · 十五日角逐公盘玉王`, W * 0.5, 419, W - 92);
    ctx.fillStyle = '#D5C29B';
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText(`百玉图鉴 ${unlockedComp} 种  ·  鉴宝成就 ${unlockedAch}/8  ·  支持同款挑战码`, W * 0.5, 442, W - 92);
    ctx.restore();

    // 操作主按钮组
    const hasSave = engine.hasSavedRun();
    const pendingBonus = engine.state.pendingDailyBonus || 0;
    let btnY = 476;
    if (hasSave) {
      const resumeCash = (engine.savedSnapshot.cash || 0) + pendingBonus;
      const resumeSub = pendingBonus > 0
        ? `继续第 ${engine.savedSnapshot.day || 1} 天 · 玉币 ${formatMoney(resumeCash)}（含津贴 +${formatMoney(pendingBonus)}）`
        : `继续第 ${engine.savedSnapshot.day || 1} 天 · 玉币 ${formatMoney(resumeCash)}`;
      drawButton(ctx, this.hitList, {
        id: 'continue_game',
        x: 36,
        y: btnY,
        w: W - 72,
        h: 58,
        label: '续守翠微玉铺',
        subLabel: resumeSub,
        variant: 'jade',
        fontSize: 18,
      });
      btnY += 70;
      drawButton(ctx, this.hitList, {
        id: 'new_game',
        x: 36,
        y: btnY,
        w: 154,
        h: 48,
        label: '重开新铺',
        variant: 'bronze',
        fontSize: 15,
      });
      drawButton(ctx, this.hitList, {
        id: 'enter_seed',
        x: 200,
        y: btnY,
        w: 154,
        h: 48,
        label: '切同款原石码',
        variant: 'bronze',
        fontSize: 14,
      });
      btnY += 60;
    } else {
      const startTotal = ECONOMY.startCash + pendingBonus;
      const startSub = pendingBonus > 0
        ? `揣 ${formatMoney(startTotal)} 启动资金（含津贴 +${formatMoney(pendingBonus)}）`
        : `揣 ${formatMoney(startTotal)} 启动资金闯荡瑞丽玉市`;
      drawButton(ctx, this.hitList, {
        id: 'new_game',
        x: 36,
        y: btnY,
        w: W - 72,
        h: 60,
        label: '启 扉 开 张',
        subLabel: startSub,
        variant: 'jade',
        fontSize: 19,
      });
      btnY += 72;
      drawButton(ctx, this.hitList, {
        id: 'enter_seed',
        x: 36,
        y: btnY,
        w: W - 72,
        h: 48,
        label: '输入好友原石挑战码（切同款料）',
        variant: 'bronze',
        fontSize: 14,
      });
      btnY += 60;
    }

    // 原生工坊研玉津贴入口
    if (!engine.state.dailyGiftClaimed) {
      drawButton(ctx, this.hitList, {
        id: 'daily_craft_gift',
        x: 36,
        y: btnY,
        w: W - 72,
        h: 46,
        label: '领取今日工坊研玉津贴（+¥1,200 · +2 匠心签）',
        variant: 'ad',
        fontSize: 13.5,
      });
    }

    // 底部辅助栏（稳落紫檀桌面上方：掌眼心法 / 百玉图鉴 / 玉王榜 / 隐私指引）
    const footY = 766;
    drawButton(ctx, this.hitList, {
      id: 'open_modal', payload: 'HOWTO',
      x: 18, y: footY, w: 84, h: 36, label: '掌眼心法', variant: 'darkGhost', fontSize: 12, radius: 9,
    });
    drawButton(ctx, this.hitList, {
      id: 'open_modal', payload: 'COMPENDIUM',
      x: 108, y: footY, w: 84, h: 36, label: '百玉图鉴', variant: 'darkGhost', fontSize: 12, radius: 9,
    });
    drawButton(ctx, this.hitList, {
      id: 'open_modal', payload: 'RANK',
      x: 198, y: footY, w: 84, h: 36, label: '玉王榜', variant: 'darkGhost', fontSize: 12, radius: 9,
    });
    drawButton(ctx, this.hitList, {
      id: 'open_modal', payload: 'PRIVACY',
      x: 288, y: footY, w: 84, h: 36, label: '隐私指引', variant: 'darkGhost', fontSize: 12, radius: 9,
    });

    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(232, 214, 180, 0.85)';
    ctx.font = `400 10px ${FONT_SANS}`;
    ctx.fillText('纯虚拟古玩玉石鉴赏模拟 · 零充值纯休闲体验', W * 0.5, 822);
    ctx.restore();
  }

  /* ==================== 2. 深紫檀鎏金顶栏 HUD ==================== */
  _renderHud(ctx, engine, viewState = {}) {
    const W = DESIGN.width;
    const { state } = engine;
    const rent = engine.getCurrentRentInfo();
    const daysLeft = engine.getDaysUntilRent();
    const urgent = daysLeft === 0;
    const rank = engine.getShopRankInfo();

    // 深紫檀镶金匾额 HUD（安全区已由 PlatformBridge offsetY 避让系统胶囊）
    drawGoldPlaque(ctx, 14, 12, W - 28, 68, { radius: 12, corners: true });

    ctx.save();
    ctx.textBaseline = 'middle';

    // 第一行左：铺面尊号胶囊 + 天数/档期
    const badgeW = state.seedChallengeMode ? 76 : 114;
    ctx.fillStyle = state.seedChallengeMode ? 'rgba(194, 57, 43, 0.42)' : 'rgba(226, 188, 108, 0.16)';
    drawRoundRectPath(ctx, 24, 21, badgeW, 20, 6);
    ctx.fill();
    ctx.strokeStyle = state.seedChallengeMode ? '#F28B7D' : rank.color;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = state.seedChallengeMode ? '#FFD4CC' : '#FFF1C8';
    ctx.font = `700 10px ${FONT_SANS}`;
    ctx.fillText(state.seedChallengeMode ? '同款挑战赛' : rank.title, 24 + badgeW * 0.5, 31.5, badgeW - 8);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#EFE1C2';
    ctx.font = `700 13px ${FONT_SERIF}`;
    const roundName = ROUND_NAMES[state.round] || '早市';
    const dayTag = state.seedChallengeMode
      ? `${state.activeStone?.seedCode || ''}`
      : `第${state.day}天 · ${roundName}`;
    ctx.fillText(dayTag, 24 + badgeW + 8, 31.5, 118);

    // 第一行右：持有玉币（翠金醒目）
    ctx.textAlign = 'right';
    ctx.fillStyle = state.seedChallengeMode ? '#E5C884' : '#7BF5BA';
    ctx.font = `700 17px ${FONT_SANS}`;
    ctx.fillText(state.seedChallengeMode ? '免本金体验' : formatMoney(state.cash), W - 24, 31.5, 118);

    // 第二行左：交租紧迫条 + 文字
    if (state.seedChallengeMode) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#CDBB97';
      ctx.font = `500 10px ${FONT_SANS}`;
      ctx.fillText('不耗主线玉币 · 纯拼切石眼力', 24, 59, 146);
    } else {
      const ratio = Math.max(0, Math.min(1, state.cash / Math.max(1, rent.amount)));
      const bonusStr = rank.offerBonus > 0 ? ` · 口碑+${Math.round(rank.offerBonus * 100)}%` : '';
      ctx.textAlign = 'left';
      ctx.fillStyle = urgent && ratio < 1 ? '#FF9A8B' : '#DECBA4';
      ctx.font = `${urgent ? '700' : '500'} 10px ${FONT_SANS}`;
      const rentLabel = urgent
        ? `⚠ 今晚交租 ${formatMoney(rent.amount)}`
        : `${daysLeft}天后租 ${formatMoney(rent.amount)}${bonusStr}`;
      ctx.fillText(rentLabel, 24, 53, 146);

      // 紧迫度进度细条
      const bx = 24;
      const by = 64;
      const bw = 138;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      drawRoundRectPath(ctx, bx, by, bw, 5, 3);
      ctx.fill();
      const fillCol = ratio >= 1 ? '#36D88E' : (urgent ? '#E85143' : '#E2B454');
      ctx.fillStyle = fillCol;
      drawRoundRectPath(ctx, bx, by, Math.max(6, bw * ratio), 5, 3);
      ctx.fill();
    }
    ctx.restore();

    // 第二行右：快捷按钮（博古架 / 图鉴 / 声 / 厅或退）
    const shelfBonusPct = Math.round(engine.getShelfOfferBonus() * 100);
    drawButton(ctx, this.hitList, {
      id: 'open_modal', payload: 'SHELF',
      x: 170, y: 48, w: 84, h: 24,
      label: `博古架 ${state.shelf.length}/${ECONOMY.maxShelfSlots}`,
      variant: shelfBonusPct > 0 ? 'bronze' : 'darkGhost',
      fontSize: 10, radius: 6,
    });
    drawButton(ctx, this.hitList, {
      id: 'open_modal', payload: 'COMPENDIUM',
      x: 258, y: 48, w: 42, h: 24,
      label: '图鉴',
      variant: 'darkGhost', fontSize: 10, radius: 6,
    });
    drawButton(ctx, this.hitList, {
      id: 'toggle_mute',
      x: 304, y: 48, w: 28, h: 24,
      label: viewState.muted ? '静' : '声',
      variant: 'darkGhost', fontSize: 10, radius: 6,
    });
    drawButton(ctx, this.hitList, {
      id: state.seedChallengeMode ? 'exit_challenge' : 'go_title',
      x: 336, y: 48, w: 32, h: 24,
      label: state.seedChallengeMode ? '退' : '厅',
      variant: 'darkGhost', fontSize: 10, radius: 6,
    });
  }

  /* ==================== 3. 早市 / 午场 / 夜场实景选石 ==================== */
  _renderMarket(ctx, engine, viewState) {
    const W = DESIGN.width;
    const { state } = engine;
    const ev = state.dailyEvent;
    const isNight = this._isNightScene(state);
    const t = viewState.timeSec || 0;

    // 每日风云行情条（夜场自动切换为暗金主题）
    drawCraftCard(ctx, 18, 88, W - 36, 54, {
      radius: 10,
      fill: isNight ? 'rgba(34, 22, 18, 0.90)' : 'rgba(252, 246, 234, 0.94)',
      border: isNight ? 'rgba(232, 180, 92, 0.68)' : 'rgba(181, 141, 76, 0.62)',
    });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = isNight ? '#FFD478' : DESIGN.palette.vermilion;
    ctx.font = `700 13px ${FONT_SERIF}`;
    const prefix = isNight ? '【夜场暗标公盘】' : '【今日行市】';
    ctx.fillText(`${prefix}${ev.title}`, 30, 108, W - 60);
    ctx.fillStyle = isNight ? '#E2D2B6' : DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    drawWrappedText(ctx, ev.desc, 30, 127, W - 60, 14, 1);
    ctx.restore();

    // 3 块生货原石展台卡（带古风木牌价签 + 货主圆形精绘头像 + 新手指引徽标）
    const startY = 152;
    const cardH = 182;
    const gap = 11;

    state.marketStones.forEach((stone, idx) => {
      const y = startY + idx * (cardH + gap);
      const isNightTier = idx === 2 && isNight;
      const canAfford = state.cash >= stone.currentPrice;

      const cardFill = stone.walkedAway
        ? (isNight ? 'rgba(34, 30, 28, 0.78)' : 'rgba(232, 226, 216, 0.88)')
        : (isNight ? 'rgba(28, 21, 18, 0.90)' : 'rgba(252, 248, 239, 0.94)');
      const cardBorder = stone.isLuckyGuide
        ? '#18B66E'
        : (isNightTier
          ? 'rgba(236, 112, 82, 0.75)'
          : (isNight ? 'rgba(222, 180, 102, 0.56)' : 'rgba(181, 141, 76, 0.52)'));

      drawCraftCard(ctx, 18, y, W - 36, cardH, {
        radius: 14,
        fill: cardFill,
        border: cardBorder,
        doubleBorder: Boolean(stone.isLuckyGuide || isNightTier),
      });

      // 左侧雕龙紫檀缩略石盘 + 原石
      drawRosewoodTray(ctx, 28, y + 12, 114, 130, 11, this.assets);
      this.stoneRenderer.drawThumbnail(ctx, stone, 85, y + 76, 44);

      // 场口木牌条
      ctx.save();
      ctx.fillStyle = isNightTier ? '#B83024' : (isNight ? '#3E2B1F' : '#24332C');
      drawRoundRectPath(ctx, 32, y + 148, 106, 22, 6);
      ctx.fill();
      ctx.strokeStyle = isNight ? 'rgba(230, 190, 115, 0.65)' : 'rgba(196, 160, 96, 0.5)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FAF3E4';
      ctx.font = `600 11px ${FONT_SANS}`;
      ctx.fillText(isNightTier ? `夜场暗标·${stone.quarry.name}` : stone.quarry.name, 85, y + 159, 98);

      // 右侧原石信息 + 右上角货主圆形鎏金精绘头像
      const rx = 152;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = isNight ? '#FFF1D4' : DESIGN.palette.ink;
      ctx.font = `700 15px ${FONT_SERIF}`;
      ctx.fillText(`${stone.quarry.name} · ${stone.quarry.tag}`, rx, y + 31, 164);

      ctx.fillStyle = isNight ? '#CBB99B' : DESIGN.palette.inkMuted;
      ctx.font = `500 11px ${FONT_SANS}`;
      ctx.fillText(`料重 ${stone.weightKg}kg · ${stone.master.name}`, rx, y + 49, 164);

      // 货主精绘半身像
      drawCharacterMedallion(ctx, stone.master, 342, y + 32, 18, {
        mood: stone.walkedAway ? 'angry' : 'neutral',
        assets: this.assets,
        timeSec: t,
      });

      // 地质表象标签 + 新手开运石指引徽标
      let tagX = rx;
      const tagsToDraw = [];
      if (stone.isLuckyGuide) {
        tagsToDraw.push({ text: '✦ 掌眼荐料', lucky: true });
      }
      for (const tag of stone.clues.surfaceTags) {
        if (tagsToDraw.length >= 2) break;
        tagsToDraw.push({ text: tag, lucky: false });
      }
      tagsToDraw.forEach(({ text, lucky }) => {
        const tw = text.length * 10.5 + 14;
        if (lucky) {
          ctx.fillStyle = '#0D8A53';
        } else if (text.includes('松花') || text.includes('蟒带')) {
          ctx.fillStyle = isNight ? 'rgba(20, 128, 78, 0.36)' : '#DFF2E8';
        } else {
          ctx.fillStyle = isNight ? 'rgba(218, 180, 110, 0.16)' : '#EFE7D8';
        }
        drawRoundRectPath(ctx, tagX, y + 60, tw, 20, 5);
        ctx.fill();
        ctx.fillStyle = lucky
          ? '#FFFDF2'
          : (text.includes('松花') || text.includes('蟒带')
            ? (isNight ? '#82F2BA' : '#0B7444')
            : (isNight ? '#DEC9A4' : '#655644'));
        ctx.font = `600 10px ${FONT_SANS}`;
        ctx.fillText(text, tagX + 7, y + 74);
        tagX += tw + 6;
      });

      // 场口口诀提示
      ctx.fillStyle = isNight ? '#CFC2AA' : DESIGN.palette.inkSoft;
      ctx.font = `400 11px ${FONT_SANS}`;
      drawWrappedText(ctx, stone.quarry.hint, rx, y + 98, 204, 15, 2);
      ctx.restore();

      // 古风木牌价签 + 按钮
      drawPriceTagPlaque(ctx, rx, y + 135, 102, 34, formatMoney(stone.currentPrice), {
        affordable: canAfford && !stone.walkedAway,
        night: isNight,
      });

      drawButton(ctx, this.hitList, {
        id: 'select_stone',
        payload: idx,
        x: 262,
        y: y + 135,
        w: 98,
        h: 34,
        label: stone.walkedAway ? '已收摊' : '打灯细看',
        variant: stone.walkedAway ? 'disabled' : (stone.isLuckyGuide ? 'jade' : (canAfford ? 'primary' : 'bronze')),
        fontSize: 13,
        radius: 8,
      });
    });

    // 底部操作栏（确保永不卡死：跳过本档 / 应急周转 / 同款挑战）
    const minPrice = Math.min(...state.marketStones.filter((s) => !s.walkedAway).map((s) => s.currentPrice), Infinity);
    const shortOfCash = state.cash < minPrice;

    if (shortOfCash && !state.emergencyLoanUsedThisCycle) {
      drawButton(ctx, this.hitList, {
        id: 'ad_action',
        payload: 'pawnshop_rescue',
        x: 18,
        y: 734,
        w: 222,
        h: 48,
        label: '典当行应急周转（工坊配额）',
        subLabel: '手头紧？无息借一笔周转本金',
        variant: 'ad',
        fontSize: 13,
      });
    } else {
      drawButton(ctx, this.hitList, {
        id: 'enter_seed',
        x: 18,
        y: 734,
        w: 214,
        h: 48,
        label: '输入好友挑战码',
        subLabel: '与好友切同一块石头比高低',
        variant: 'bronze',
        fontSize: 13,
      });
    }

    drawButton(ctx, this.hitList, {
      id: 'skip_round',
      x: 244,
      y: 734,
      w: 128,
      h: 48,
      label: '跳过本档',
      subLabel: '静候下批新货',
      variant: isNight ? 'darkGhost' : 'ghost',
      fontSize: 13,
    });
  }

  /* ==================== 4. 上案打灯鉴石（实体黄铜手电 + 实时水头标尺） ==================== */
  _renderInspectBuy(ctx, engine, viewState) {
    const W = DESIGN.width;
    const { state } = engine;
    const stone = state.activeStone;
    if (!stone) return;

    // 货主人物对话条
    drawCraftCard(ctx, 18, 86, W - 36, 58, { radius: 11, fill: 'rgba(252, 248, 239, 0.95)' });
    const mood = stone.walkedAway ? 'angry' : (stone.masterMood <= 1 ? 'angry' : 'neutral');
    drawCharacterMedallion(ctx, stone.master, 48, 115, 20, {
      mood,
      assets: this.assets,
      timeSec: viewState.timeSec,
    });

    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 13px ${FONT_SERIF}`;
    ctx.fillText(`${stone.master.name} · ${stone.master.title}`, 78, 105, 194);

    ctx.textAlign = 'right';
    ctx.fillStyle = stone.masterMood <= 1 ? DESIGN.palette.vermilion : DESIGN.palette.bronzeDark;
    ctx.font = `600 11px ${FONT_SANS}`;
    const dots = '●'.repeat(Math.max(0, stone.masterMood)) + '○'.repeat(Math.max(0, stone.master.patience - stone.masterMood));
    ctx.fillText(`耐心 ${dots}`, W - 28, 105);

    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    const quote = viewState.lastMasterQuote || stone.master.quotes.intro;
    drawWrappedText(ctx, `“${quote}”`, 78, 125, W - 106, 14, 1);
    ctx.restore();

    // 雕龙紫檀湿水玉案（强光打灯主交互区，全部信息条严控在青石内盘内，雕龙木框与黄铜包角完全无遮挡！）
    const wb = WORKBENCH_RECT;
    const well = this._getTrayWell(wb.trayX, wb.trayY, wb.trayW, wb.trayH);
    drawRosewoodTray(ctx, wb.trayX, wb.trayY, wb.trayW, wb.trayH, 16, this.assets);

    this.stoneRenderer.drawInteractiveStone(ctx, stone, wb.cx, wb.cy - 9, wb.radius * 0.80, {
      flashlightPos: viewState.flashlightPos,
      flashSample: state.lastFlashSample,
      isFlashlightDown: viewState.isFlashlightDown,
      xrayMode: stone.scannedWithXray,
      timeSec: viewState.timeSec,
    });

    // 青石内盘顶栏：场口 + 强光手电电量条（深透微金底条，绝不压雕龙木框）
    ctx.save();
    ctx.fillStyle = 'rgba(14, 17, 16, 0.78)';
    drawRoundRectPath(ctx, well.x + 4, well.y + 4, well.w - 8, 22, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(218, 184, 114, 0.32)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(252, 246, 232, 0.94)';
    ctx.font = `600 10.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.fillText(`${stone.quarry.name} · ${stone.weightKg}kg`, well.x + 11, well.y + 15, 118);

    const batPct = Math.round(state.flashlightBattery);
    ctx.textAlign = 'right';
    ctx.fillStyle = batPct > 25 ? '#F2D082' : '#FF8A7A';
    if (stone.scannedWithXray) {
      ctx.fillText('✦ 神光全透', well.x + well.w - 10, well.y + 15);
    } else {
      ctx.fillText(`手电 ${batPct}%`, well.x + well.w - 50, well.y + 15);
      const bx = well.x + well.w - 46;
      const by = well.y + 12.5;
      ctx.fillStyle = 'rgba(255,255,255,0.20)';
      drawRoundRectPath(ctx, bx, by, 36, 5, 2.5);
      ctx.fill();
      ctx.fillStyle = batPct > 25 ? '#E8C268' : '#E05246';
      drawRoundRectPath(ctx, bx, by, Math.max(3, (36 * batPct) / 100), 5, 2.5);
      ctx.fill();
    }

    const sample = state.lastFlashSample;

    // 假皮胶缝高亮警示灯（严控在青石内盘内，一旦扫到假皮边缘立即闪烁报警！）
    if (sample && sample.clueBadge && sample.clueBadge.includes('胶缝')) {
      const warnPulse = 0.72 + 0.28 * Math.sin(viewState.timeSec * 12);
      ctx.fillStyle = `rgba(176, 30, 22, ${0.90 * warnPulse})`;
      drawRoundRectPath(ctx, well.x + 8, well.y + 30, well.w - 16, 22, 11);
      ctx.fill();
      ctx.strokeStyle = '#FFC2B8';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = '#FFF8F0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 10.5px ${FONT_SANS}`;
      ctx.fillText('⚠ 疑似人工贴皮胶缝 · 切莫接盘！', wb.cx, well.y + 41, well.w - 26);
    }

    // 实时水头标尺条（严控在青石内盘底部，干涩 → 一分水 → 二分水 → 冰透见底）
    const rulerX = well.x + 4;
    const rulerY = well.y + well.h - 48;
    const rulerW = well.w - 8;
    ctx.fillStyle = 'rgba(14, 16, 15, 0.80)';
    drawRoundRectPath(ctx, rulerX, rulerY, rulerW, 24, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(218, 184, 114, 0.34)';
    ctx.lineWidth = 0.85;
    ctx.stroke();

    const transVal = sample && sample.onStone ? Math.max(0, Math.min(1, sample.translucency)) : 0;
    const barX = rulerX + 46;
    const barY = rulerY + 5;
    const barW = rulerW - 54;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    drawRoundRectPath(ctx, barX, barY, barW, 5.5, 2.8);
    ctx.fill();

    if (transVal > 0.01) {
      const rGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      rGrad.addColorStop(0, '#8E9189');
      rGrad.addColorStop(0.35, '#C4B36E');
      rGrad.addColorStop(0.68, '#32C782');
      rGrad.addColorStop(1, '#8EF8D8');
      ctx.fillStyle = rGrad;
      drawRoundRectPath(ctx, barX, barY, Math.max(8, barW * transVal), 5.5, 2.8);
      ctx.fill();

      // 发光游标点
      const mx = barX + barW * transVal;
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath();
      ctx.arc(mx, barY + 2.8, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#E6CA86';
    ctx.font = `700 9.5px ${FONT_SANS}`;
    ctx.fillText('水头尺', rulerX + 7, rulerY + 12);

    const marks = ['干涩', '一分水', '二分水', '冰透见底'];
    ctx.font = `500 8.5px ${FONT_SANS}`;
    marks.forEach((m, i) => {
      const frac = i / (marks.length - 1);
      const tx = barX + barW * frac;
      ctx.textAlign = i === 0 ? 'left' : (i === marks.length - 1 ? 'right' : 'center');
      ctx.fillStyle = transVal >= frac - 0.06 && transVal > 0 ? '#C8FCE2' : 'rgba(220, 214, 198, 0.65)';
      ctx.fillText(m, tx, rulerY + 18);
    });

    // 青石内盘底行：打灯实时解说栏
    ctx.fillStyle = 'rgba(18, 16, 14, 0.84)';
    drawRoundRectPath(ctx, well.x + 4, well.y + well.h - 22, well.w - 8, 20, 6);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (sample && sample.clueBadge) {
      ctx.fillStyle = sample.clueBadge.startsWith('⚠') ? '#FF9A8B' : '#73F2B3';
      ctx.font = `700 10.5px ${FONT_SANS}`;
      ctx.fillText(sample.clueBadge, wb.cx, well.y + well.h - 12, well.w - 20);
    } else if (sample && sample.onStone) {
      ctx.fillStyle = '#F7EFE0';
      ctx.font = `500 10.5px ${FONT_SANS}`;
      ctx.fillText(sample.waterHeadText, wb.cx, well.y + well.h - 12, well.w - 20);
    } else {
      ctx.fillStyle = '#DFD1AE';
      ctx.font = `500 10px ${FONT_SANS}`;
      ctx.fillText('按住原石拖动手电 · 细看水头与暗裂', wb.cx, well.y + well.h - 12, well.w - 20);
    }
    ctx.restore();

    // 中间工具行：神光全透视（激励广告） + 返回早市
    drawButton(ctx, this.hitList, {
      id: stone.scannedWithXray ? '' : 'ad_action',
      payload: 'xray_full_scan',
      x: 18,
      y: 466,
      w: 244,
      h: 42,
      label: stone.scannedWithXray ? '✦ 已开启神光透视（内里一览无余）' : '神光全透视 · 照穿玉心（匠心签）',
      variant: stone.scannedWithXray ? 'disabled' : 'ad',
      fontSize: 13,
      radius: 9,
    });
    drawButton(ctx, this.hitList, {
      id: 'back_market',
      x: 270,
      y: 466,
      w: 102,
      h: 42,
      label: '换一块看',
      variant: 'ghost',
      fontSize: 13,
      radius: 9,
    });

    // 砍价博弈区
    drawCraftCard(ctx, 18, 518, W - 36, 136, { radius: 12, fill: 'rgba(252, 248, 239, 0.96)' });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.inkMuted;
    ctx.font = `500 12px ${FONT_SANS}`;
    ctx.fillText('当前谈价', 32, 542);

    ctx.fillStyle = DESIGN.palette.vermilion;
    ctx.font = `700 24px ${FONT_SANS}`;
    const priceStr = formatMoney(stone.currentPrice);
    ctx.fillText(priceStr, 90, 546, 128);
    const priceW = Math.min(128, ctx.measureText(priceStr).width);

    if (stone.currentPrice < stone.askingPrice) {
      ctx.fillStyle = DESIGN.palette.inkMuted;
      ctx.font = `500 12px ${FONT_SANS}`;
      const origTxt = `原价 ${formatMoney(stone.askingPrice)}`;
      ctx.fillText(origTxt, 98 + priceW, 544, Math.max(40, W - 190 - priceW));
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText(`可还价 ${Math.max(0, 3 - stone.haggleAttempts)} 次`, W - 32, 542);
    ctx.restore();

    if (stone.walkedAway) {
      drawButton(ctx, this.hitList, {
        id: 'ad_action',
        payload: 'extra_haggle_chance',
        x: 32,
        y: 570,
        w: W - 64,
        h: 64,
        label: '请老友说情 · 挽回货主再降 12%（匠心签）',
        subLabel: '货主已收摊，点击立即请老友说情重谈',
        variant: 'ad',
        fontSize: 14,
      });
    } else {
      const dis = stone.haggleAttempts >= 3;
      drawButton(ctx, this.hitList, {
        id: 'haggle', payload: 'gentle',
        x: 30, y: 574, w: 102, h: 62,
        label: '试探还价', subLabel: '稳降 -12%',
        variant: dis ? 'disabled' : 'bronze', fontSize: 13, radius: 9,
      });
      drawButton(ctx, this.hitList, {
        id: 'haggle', payload: 'firm',
        x: 144, y: 574, w: 102, h: 62,
        label: '老客狠砍', subLabel: '直砍 -24%',
        variant: dis ? 'disabled' : 'bronze', fontSize: 13, radius: 9,
      });
      drawButton(ctx, this.hitList, {
        id: 'haggle', payload: 'bold',
        x: 258, y: 574, w: 102, h: 62,
        label: '拦腰大刀', subLabel: '险砍 -36%',
        variant: dis ? 'disabled' : 'vermilion', fontSize: 13, radius: 9,
      });
    }

    // 拍板买下主按钮
    const canBuy = !stone.walkedAway && state.cash >= stone.currentPrice;
    drawButton(ctx, this.hitList, {
      id: 'buy_stone',
      x: 18,
      y: 668,
      w: W - 36,
      h: 62,
      label: stone.walkedAway
        ? '货主已收摊'
        : (canBuy ? `拍板买下 · ${formatMoney(stone.currentPrice)}` : `玉币不足（尚差 ${formatMoney(stone.currentPrice - state.cash)}）`),
      subLabel: canBuy ? '买下后进入金刚砂磨窗与油锯切石环节' : '可先狠砍一刀，或点击顶栏「博古架」典当藏品',
      variant: canBuy ? 'jade' : 'disabled',
      fontSize: 18,
    });

    ctx.save();
    ctx.fillStyle = 'rgba(24, 18, 14, 0.72)';
    drawRoundRectPath(ctx, 26, 742, W - 52, 24, 12);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F2E4C8';
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText('提示：马三喊价虚高但能狠砍；若见胶缝报警，切莫上当！', W * 0.5, 754, W - 68);
    ctx.restore();
  }

  /* ==================== 5. 砂轮开窗（高速磨头 + 喷水石粉 + 实时弹幕） ==================== */
  _renderGrind(ctx, engine, viewState, danmaku) {
    const W = DESIGN.width;
    const { state } = engine;
    const stone = state.activeStone;
    if (!stone) return;

    const analysis = analyzeRevealedWindow(stone);
    const pct = Math.round(analysis.revealRatio * 100);

    drawCraftCard(ctx, 18, 86, W - 36, 56, { radius: 11, fill: 'rgba(252, 248, 239, 0.95)' });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = analysis.looksFakeExposed ? DESIGN.palette.vermilion : DESIGN.palette.jadeImperial;
    ctx.font = `700 14px ${FONT_SERIF}`;
    ctx.fillText(analysis.headline, 30, 108, W - 60);

    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText(`本金 ${formatMoney(stone.purchasePrice)}  ·  已磨开窗 ${pct}%`, 30, 129);

    ctx.textAlign = 'right';
    ctx.fillStyle = DESIGN.palette.bronzeDark;
    ctx.font = `600 11px ${FONT_SANS}`;
    ctx.fillText(pct >= 6 && pct <= 22 ? '✦ 黄金小天窗高溢价期' : '按住原石打磨开窗', W - 30, 129);
    ctx.restore();

    const wb = WORKBENCH_RECT;
    drawRosewoodTray(ctx, wb.trayX, wb.trayY, wb.trayW, wb.trayH, 16, this.assets);
    this.stoneRenderer.drawInteractiveStone(ctx, stone, wb.cx, wb.cy, wb.radius, {
      grindPt: viewState.isGrinding ? viewState.lastGrindPt : null,
      xrayMode: stone.scannedWithXray,
      timeSec: viewState.timeSec,
    });

    // 公盘实时围观弹幕飘过玉案上方
    if (danmaku) {
      danmaku.draw(ctx, { x: wb.trayX, y: wb.trayY, w: wb.trayW, h: wb.trayH });
    }

    if (pct < 2) {
      const pulse = 1 + Math.sin(viewState.timeSec * 4) * 0.14;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 238, 178, 0.88)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(wb.cx - 14, wb.cy - 12, 26 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(18, 14, 10, 0.78)';
      drawRoundRectPath(ctx, wb.cx - 82, wb.cy + 88, 164, 28, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(230, 196, 124, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#FFF7DE';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 12px ${FONT_SANS}`;
      ctx.fillText('按住原石启动金刚砂磨窗', wb.cx, wb.cy + 102);
      ctx.restore();
    }

    // 围观四位买手实时叫价区（使用精绘圆形半身像 char_*.jpg）
    const gridY = 468;
    if (state.currentOffers.length === 0) {
      drawCraftCard(ctx, 18, gridY, W - 36, 166, {
        radius: 12,
        fill: 'rgba(252, 248, 239, 0.95)',
        doubleBorder: true,
      });
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = DESIGN.palette.ink;
      ctx.font = `700 16px ${FONT_SERIF}`;
      ctx.fillText('四位藏家正围在案前屏息观望', W * 0.5, gridY + 54);
      ctx.fillStyle = DESIGN.palette.inkSoft;
      ctx.font = `500 12px ${FONT_SANS}`;
      ctx.fillText('磨开一小片天窗即可激起众藏家抢价与满屏弹幕', W * 0.5, gridY + 84);
      ctx.fillText('小窍门：见绿开窗往往能获藏家高阶品相估价，', W * 0.5, gridY + 112);
      ctx.fillText('若底子极佳，则换油锯切开泼水雕琢满绿手镯！', W * 0.5, gridY + 132);
      ctx.restore();
    } else {
      const cardW = 172;
      const cardH = 78;
      state.currentOffers.slice(0, 4).forEach((offer, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cx = 18 + col * (cardW + 10);
        const cy = gridY + row * (cardH + 10);
        drawCraftCard(ctx, cx, cy, cardW, cardH, {
          radius: 10,
          fill: offer.isHighest ? '#FFFBF0' : 'rgba(252, 248, 239, 0.95)',
          border: offer.isHighest ? '#C2392B' : 'rgba(181, 141, 76, 0.45)',
        });
        drawCharacterMedallion(ctx, offer.buyer, cx + 26, cy + 31, 16, {
          mood: offer.isHighest ? 'happy' : 'neutral',
          assets: this.assets,
          timeSec: viewState.timeSec,
        });

        ctx.save();
        ctx.textAlign = 'left';
        ctx.fillStyle = DESIGN.palette.ink;
        ctx.font = `700 12px ${FONT_SERIF}`;
        ctx.fillText(offer.buyer.name, cx + 48, cy + 22);

        if (offer.isHighest) {
          ctx.fillStyle = DESIGN.palette.vermilion;
          ctx.font = `700 10px ${FONT_SANS}`;
          ctx.fillText('领跑', cx + 138, cy + 22);
        }

        ctx.fillStyle = offer.price >= stone.purchasePrice ? DESIGN.palette.jadeImperial : DESIGN.palette.inkSoft;
        ctx.font = `700 15px ${FONT_SANS}`;
        ctx.fillText(formatMoney(offer.price), cx + 48, cy + 43, 114);

        ctx.fillStyle = DESIGN.palette.inkMuted;
        ctx.font = `400 10px ${FONT_SANS}`;
        drawWrappedText(ctx, offer.quote, cx + 10, cy + 62, cardW - 20, 12, 1);
        ctx.restore();
      });
    }

    const topOffer = state.currentOffers[0];
    drawButton(ctx, this.hitList, {
      id: topOffer ? 'sell_window' : '',
      x: 18,
      y: 650,
      w: 172,
      h: 64,
      label: '带窗见好就收',
      subLabel: topOffer ? `卖 ${formatMoney(topOffer.price)}` : '请先磨开窗口',
      variant: topOffer ? 'bronze' : 'disabled',
      fontSize: 15,
    });
    drawButton(ctx, this.hitList, {
      id: 'enter_saw',
      x: 200,
      y: 650,
      w: 172,
      h: 64,
      label: '一刀定品相！',
      subLabel: '换油锯亲手划线切开',
      variant: 'vermilion',
      fontSize: 16,
    });

    drawButton(ctx, this.hitList, {
      id: !state.doubleBidActive && topOffer ? 'ad_action' : '',
      payload: 'collector_double_bid',
      x: 18,
      y: 726,
      w: 172,
      h: 40,
      label: state.doubleBidActive ? '✦ 已享加价 +35%' : '富商竞拍+35%(匠心签)',
      variant: !state.doubleBidActive && topOffer ? 'ad' : 'disabled',
      fontSize: 12,
      radius: 9,
    });
    drawButton(ctx, this.hitList, {
      id: !stone.scannedWithXray ? 'ad_action' : '',
      payload: 'xray_full_scan',
      x: 200,
      y: 726,
      w: 172,
      h: 40,
      label: stone.scannedWithXray ? '✦ 已开神光透视' : '神光找手镯位(匠心签)',
      variant: !stone.scannedWithXray ? 'ad' : 'disabled',
      fontSize: 12,
      radius: 9,
    });
  }

  /* ==================== 6. 油锯亲手划线切石 ==================== */
  _renderSaw(ctx, engine, viewState, danmaku) {
    const W = DESIGN.width;
    const { state } = engine;
    const stone = state.activeStone;
    if (!stone) return;

    drawCraftCard(ctx, 18, 86, W - 36, 56, { radius: 11, fill: 'rgba(255, 246, 244, 0.96)', border: 'rgba(194, 57, 43, 0.58)' });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.vermilion;
    ctx.font = `700 16px ${FONT_SERIF}`;
    ctx.fillText('油 锯 就 绪 · 请 在 原 石 上 划 出 一 刀', W * 0.5, 108);
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText('顺裂落刀或避开手镯位最高增价 +28%，斩断手镯位将折损！', W * 0.5, 129, W - 52);
    ctx.restore();

    const wb = WORKBENCH_RECT;
    drawRosewoodTray(ctx, wb.trayX, wb.trayY, wb.trayW, wb.trayH, 16, this.assets);
    this.stoneRenderer.drawInteractiveStone(ctx, stone, wb.cx, wb.cy, wb.radius, {
      xrayMode: stone.scannedWithXray,
      sawLine: viewState.sawLine,
      timeSec: viewState.timeSec,
    });

    if (danmaku) {
      danmaku.draw(ctx, { x: wb.trayX, y: wb.trayY, w: wb.trayW, h: wb.trayH });
    }

    if (!viewState.sawLine) {
      const sweep = Math.sin(viewState.timeSec * 2.4) * 14;
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 240, 190, 0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(wb.cx - 102, wb.cy - 28 + sweep);
      ctx.lineTo(wb.cx + 102, wb.cy + 28 + sweep);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    drawCraftCard(ctx, 18, 472, W - 36, 144, { radius: 12, fill: 'rgba(252, 248, 239, 0.95)', doubleBorder: true });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 14px ${FONT_SERIF}`;
    ctx.fillText('落刀要诀', 34, 498);
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 12px ${FONT_SANS}`;
    drawWrappedText(
      ctx,
      '1. 按住原石一侧划穿石身松手，高速合金油锯即沿墨线锯穿。\n2. 开启「神光透视」避开金圈，可保整条满绿平安镯！\n3. 亦可直接点击下方「宗师顺势一刀」快捷落锯。',
      34,
      522,
      W - 68,
      19,
      6
    );
    ctx.restore();

    drawButton(ctx, this.hitList, {
      id: 'back_grind',
      x: 18,
      y: 632,
      w: 136,
      h: 58,
      label: '返回继续开窗',
      variant: 'ghost',
      fontSize: 14,
    });
    drawButton(ctx, this.hitList, {
      id: 'quick_cut',
      x: 164,
      y: 632,
      w: 208,
      h: 58,
      label: '宗师顺势一刀劈开！',
      subLabel: '快捷沿石纹中线落锯',
      variant: 'vermilion',
      fontSize: 16,
    });
  }

  /* ==================== 6b. 油锯沿真实墨线高速推进动画（SAW_ANIM ≈ 1.15s） ==================== */
  _renderSawAnim(ctx, engine, viewState, danmaku) {
    const W = DESIGN.width;
    const { state } = engine;
    const stone = state.activeStone;
    if (!stone || !stone.cutData) return;

    const pct = Math.round((state.sawProgress || 0) * 100);
    drawGoldPlaque(ctx, 18, 86, W - 36, 56, { radius: 11, corners: false });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFD786';
    ctx.font = `700 16px ${FONT_SERIF}`;
    ctx.fillText('合 金 油 锯 高 速 切 割 中 …', W * 0.5, 108);
    ctx.fillStyle = '#E8D6B2';
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText(`沿墨线推进切割 ${pct}% · 火星四溅 · 马上分瓣！`, W * 0.5, 129);
    ctx.restore();

    const wb = WORKBENCH_RECT;
    drawRosewoodTray(ctx, wb.trayX, wb.trayY, wb.trayW, wb.trayH, 16, this.assets);
    this.stoneRenderer.drawSawCuttingAnim(
      ctx,
      stone,
      wb.cx,
      wb.cy,
      wb.radius,
      state.sawProgress || 0,
      viewState.timeSec
    );

    if (danmaku) {
      danmaku.draw(ctx, { x: wb.trayX, y: wb.trayY, w: wb.trayW, h: wb.trayH });
    }

    // 下方电影级悬念进度卡
    drawGoldPlaque(ctx, 18, 474, W - 36, 176, { radius: 14 });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFE4A2';
    ctx.font = `700 22px ${FONT_SERIF}`;
    ctx.fillText('一 刀 穷  ·  一 刀 富', W * 0.5, 518);
    ctx.fillStyle = '#DFCEAD';
    ctx.font = `500 12px ${FONT_SANS}`;
    ctx.fillText(`${stone.quarry.name}（${stone.weightKg}kg）· 压注本金 ${formatMoney(stone.purchasePrice)}`, W * 0.5, 548);

    // 熔金油锯切割进度条
    const bx = 46;
    const by = 576;
    const bw = W - 92;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    drawRoundRectPath(ctx, bx, by, bw, 12, 6);
    ctx.fill();
    const sawGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
    sawGrad.addColorStop(0, '#E87A24');
    sawGrad.addColorStop(0.5, '#F5C452');
    sawGrad.addColorStop(1, '#FFF1A8');
    ctx.fillStyle = sawGrad;
    drawRoundRectPath(ctx, bx, by, Math.max(12, bw * (state.sawProgress || 0)), 12, 6);
    ctx.fill();

    ctx.fillStyle = '#C9B58C';
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText('全场藏家屏息注视 · 切开后需泼清水冲去石粉见真容', W * 0.5, 616);
    ctx.restore();
  }

  /* ==================== 6c. 切石灵魂高潮——泼清水冲面揭晓（WATER_WASH） ==================== */
  _renderWaterWash(ctx, engine, viewState, danmaku) {
    const W = DESIGN.width;
    const { state } = engine;
    const stone = state.activeStone;
    if (!stone || !stone.cutData) return;

    const washPct = Math.round((state.washProgress || 0) * 100);
    drawGoldPlaque(ctx, 18, 86, W - 36, 56, { radius: 11, corners: false });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#9CEEFF';
    ctx.font = `700 16px ${FONT_SERIF}`;
    ctx.fillText(state.isWashing ? '清 水 泼 面 · 正在冲散石粉！' : '一 刀 分 瓣 · 石 粉 蒙 面 悬 念 满 格', W * 0.5, 108);
    ctx.fillStyle = '#DFD2B6';
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText(
      state.isWashing ? `冲刷进度 ${washPct}% · 即将见青！` : '切面蒙满灰白湿石粉 · 点击泼水或滑动石面冲刷揭晓真容！',
      W * 0.5,
      129,
      W - 56
    );
    ctx.restore();

    const wb = WORKBENCH_RECT;
    const well = this._getTrayWell(wb.trayX, wb.trayY, wb.trayW, wb.trayH);
    drawRosewoodTray(ctx, wb.trayX, wb.trayY, wb.trayW, wb.trayH, 16, this.assets);
    this.stoneRenderer.drawSplitResult(ctx, stone, wb.cx, wb.cy - 4, wb.radius * 0.90, 1, viewState.timeSec, {
      washProgress: state.washProgress || 0,
      divineRays: false,
      wellClip: well,
    });

    if (danmaku) {
      danmaku.draw(ctx, { x: wb.trayX, y: wb.trayY, w: wb.trayW, h: wb.trayH });
    }

    // 尚未开始泼水时，在青石内盘底缘给出清透动态滑擦引导（绝不压雕龙木框）
    if (!state.isWashing && washPct < 15) {
      const pulse = 0.8 + 0.2 * Math.sin(viewState.timeSec * 4.5);
      ctx.save();
      ctx.fillStyle = `rgba(10, 44, 62, ${0.86 * pulse})`;
      drawRoundRectPath(ctx, well.x + 6, well.y + well.h - 26, well.w - 12, 22, 11);
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 236, 255, 0.72)';
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.fillStyle = '#E8FCFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 10.5px ${FONT_SANS}`;
      ctx.fillText('💧 滑擦石面冲粉，或点击下方一键泼水', wb.cx, well.y + well.h - 15, well.w - 24);
      ctx.restore();
    }

    // 悬念状态卡
    drawCraftCard(ctx, 18, 470, W - 36, 108, {
      radius: 12,
      fill: 'rgba(252, 248, 239, 0.95)',
      border: 'rgba(30, 154, 196, 0.55)',
      doubleBorder: true,
    });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 15px ${FONT_SERIF}`;
    ctx.fillText(`${stone.quarry.name}（${stone.weightKg}kg）已一刀劈开！`, W * 0.5, 498);
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 12px ${FONT_SANS}`;
    ctx.fillText(`投入本金 ${formatMoney(stone.purchasePrice)} · 种水色泽此刻深藏石粉之下`, W * 0.5, 522);

    // 清水冲刷进度条
    const bx = 46;
    const by = 542;
    const bw = W - 92;
    ctx.fillStyle = '#E1DCD0';
    drawRoundRectPath(ctx, bx, by, bw, 10, 5);
    ctx.fill();
    const wGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
    wGrad.addColorStop(0, '#1692C4');
    wGrad.addColorStop(1, '#68ECFF');
    ctx.fillStyle = wGrad;
    drawRoundRectPath(ctx, bx, by, Math.max(8, bw * (state.washProgress || 0)), 10, 5);
    ctx.fill();

    ctx.fillStyle = '#0D6A8E';
    ctx.font = `600 11px ${FONT_SANS}`;
    ctx.fillText(`清水冲刷进度 ${washPct}%`, W * 0.5, 567);
    ctx.restore();

    // 醒目一键泼水高潮主按钮
    drawButton(ctx, this.hitList, {
      id: state.isWashing ? '' : 'splash_water',
      x: 18,
      y: 596,
      w: W - 36,
      h: 74,
      label: state.isWashing ? '💧 清水奔涌冲粉中…' : '💧 泼一瓢清水 · 冲粉见真容！',
      subLabel: state.isWashing ? '帝王满绿还是灰砖废料，瞬间揭晓！' : '点击一键泼水冲面，或直接手指滑擦石面',
      variant: state.isWashing ? 'disabled' : 'water',
      fontSize: 18,
      radius: 14,
    });
  }

  /* ==================== 7. 一刀切开两瓣结果与翡翠神光揭晓 ==================== */
  _renderCutResult(ctx, engine, viewState, danmaku) {
    const W = DESIGN.width;
    const { state } = engine;
    const stone = state.activeStone;
    const cut = stone?.cutData;
    if (!stone || !cut) return;

    const isBigWin = cut.verdictGrade === 'JACKPOT' || cut.verdictGrade === 'BIG_WIN';

    drawCraftCard(ctx, 18, 86, W - 36, 56, {
      radius: 11,
      fill: cut.verdictGrade === 'FLOP' ? 'rgba(239, 236, 230, 0.96)' : 'rgba(242, 252, 246, 0.96)',
      border: cut.verdictColor,
    });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 15px ${FONT_SERIF}`;
    const titleStr = stone.isFakeCrust
      ? '【假皮砖头料】原形毕露'
      : `【${stone.species.name} · ${stone.jadeColor.name}】`;
    ctx.fillText(titleStr, 30, 108, W - 60);

    ctx.fillStyle = cut.cutOutcome === 'SHATTERED_BRACELET' ? DESIGN.palette.vermilion : DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    drawWrappedText(ctx, cut.cutNote, 30, 129, W - 60, 14, 1);
    ctx.restore();

    const wb = WORKBENCH_RECT;
    const well = this._getTrayWell(wb.trayX, wb.trayY, wb.trayW, wb.trayH);

    // 极品出翠时在玉案外缘先绽放一层柔和全屏翡翠金辉大气光晕
    if (isBigWin) {
      ctx.save();
      const aura = ctx.createRadialGradient(wb.cx, wb.cy, 60, wb.cx, wb.cy, 250);
      aura.addColorStop(0, 'rgba(40, 235, 145, 0.30)');
      aura.addColorStop(0.55, 'rgba(242, 204, 112, 0.14)');
      aura.addColorStop(1, 'rgba(40, 235, 145, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 80, W, 440);
      ctx.restore();
    }

    drawRosewoodTray(ctx, wb.trayX, wb.trayY, wb.trayW, wb.trayH, 16, this.assets);
    const splitAnim = Math.min(1, viewState.splitAnim || 1);
    this.stoneRenderer.drawSplitResult(ctx, stone, wb.cx, wb.cy, wb.radius * 0.92, splitAnim, viewState.timeSec, {
      washProgress: 1,
      divineRays: isBigWin,
      wellClip: well,
    });

    // 极品出翠满屏围观喝彩弹幕（留出右上角朱砂方印避让区，严控在青石内盘内！）
    if (danmaku) {
      danmaku.draw(ctx, { x: wb.trayX, y: wb.trayY, w: wb.trayW, h: wb.trayH });
    }

    // 砸落朱砂鉴定印章（弹性缩放动画，严落青石内盘右上角，绝不压雕龙黄铜包角）
    const sealT = Math.min(1, Math.max(0, (splitAnim - 0.25) / 0.75));
    if (sealT > 0.01) {
      const spring = sealT < 0.7 ? (1.58 - sealT * 0.85) : (0.98 + (sealT - 0.7) * 0.08);
      drawVermilionSeal(ctx, well.x + well.w - 30, well.y + 32, cut.verdictTitle, {
        size: 52,
        angle: 0.10,
        color: cut.verdictColor,
        filled: isBigWin,
        scale: spring,
      });
    }

    // 青石内盘左下角：手镯位状态角标（绝不压雕龙木框）
    if (stone.braceletZone) {
      ctx.save();
      ctx.fillStyle = cut.braceletIntact ? 'rgba(14, 142, 87, 0.92)' : 'rgba(194, 57, 43, 0.92)';
      drawRoundRectPath(ctx, well.x + 6, well.y + well.h - 26, 128, 21, 6);
      ctx.fill();
      ctx.fillStyle = '#FFFDF5';
      ctx.font = `600 10.5px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cut.braceletIntact ? '✦ 保住满润手镯位' : '✕ 手镯位已切碎', well.x + 70, well.y + well.h - 15.5);
      ctx.restore();
    }

    // 盈亏结算与最高买手卡
    const topOffer = state.currentOffers[0];
    const sellPrice = topOffer ? topOffer.price : cut.finalValue;
    const profit = sellPrice - stone.purchasePrice;

    drawCraftCard(ctx, 18, 466, W - 36, 154, { radius: 12, fill: 'rgba(252, 248, 239, 0.96)' });
    ctx.save();
    ctx.fillStyle = DESIGN.palette.inkMuted;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.fillText('购入本金', 34, 490);
    ctx.textAlign = 'center';
    ctx.fillText('当前最高买手出价', W * 0.5, 490);
    ctx.textAlign = 'right';
    ctx.fillText('本刀盈亏', W - 34, 490);

    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 15px ${FONT_SANS}`;
    ctx.fillText(formatMoney(stone.purchasePrice), 34, 512, 100);

    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.jadeImperial;
    ctx.font = `700 18px ${FONT_SANS}`;
    ctx.fillText(formatMoney(sellPrice), W * 0.5, 513, 120);

    ctx.textAlign = 'right';
    ctx.fillStyle = profit >= 0 ? DESIGN.palette.jadeBright : DESIGN.palette.vermilion;
    ctx.font = `700 16px ${FONT_SANS}`;
    ctx.fillText((profit >= 0 ? '+' : '') + formatMoney(profit), W - 34, 513, 108);
    ctx.textAlign = 'left';

    if (topOffer) {
      ctx.strokeStyle = 'rgba(181, 141, 76, 0.28)';
      ctx.beginPath();
      ctx.moveTo(30, 528);
      ctx.lineTo(W - 30, 528);
      ctx.stroke();

      drawCharacterMedallion(ctx, topOffer.buyer, 54, 566, 20, {
        mood: profit >= 0 ? 'happy' : 'neutral',
        assets: this.assets,
        timeSec: viewState.timeSec,
      });
      ctx.fillStyle = DESIGN.palette.ink;
      ctx.font = `700 13px ${FONT_SERIF}`;
      ctx.fillText(`${topOffer.buyer.name}（${topOffer.buyer.role}）抢先举牌：`, 84, 556, W - 114);
      ctx.fillStyle = DESIGN.palette.inkSoft;
      ctx.font = `500 12px ${FONT_SANS}`;
      drawWrappedText(ctx, `“${topOffer.quote}”`, 84, 577, W - 114, 15, 2);
    }

    ctx.fillStyle = DESIGN.palette.bronzeDark;
    ctx.font = `600 11px ${FONT_SANS}`;
    ctx.fillText(`原石挑战码：${stone.seedCode}`, 34, 608);
    ctx.restore();

    const canCarve = !stone.isFakeCrust && stone.species.tier > 0;
    drawButton(ctx, this.hitList, {
      id: 'sell_cut',
      x: 18,
      y: 632,
      w: 172,
      h: 62,
      label: '卖给最高买手',
      subLabel: `立刻落袋 ${formatMoney(sellPrice)}`,
      variant: 'jade',
      fontSize: 15,
    });
    drawButton(ctx, this.hitList, {
      id: canCarve ? 'enter_carve' : '',
      x: 200,
      y: 632,
      w: 172,
      h: 62,
      label: canCarve ? '送去巧雕增值' : '废料不堪入刀',
      subLabel: canCarve ? '成镯/观音可再翻 1.3~2.5 倍' : '建议直接清仓或悔刀',
      variant: canCarve ? 'bronze' : 'disabled',
      fontSize: 15,
    });

    const showUndo = (cut.profitRatio < 0.95 || cut.cutOutcome === 'SHATTERED_BRACELET') && !state.undoUsedOnStone;
    if (showUndo) {
      drawButton(ctx, this.hitList, {
        id: 'ad_action',
        payload: 'regret_blade_undo',
        x: 18,
        y: 706,
        w: 172,
        h: 44,
        label: '悔刀复原重来(匠心签)',
        variant: 'ad',
        fontSize: 13,
      });
    } else if (!state.doubleBidActive) {
      drawButton(ctx, this.hitList, {
        id: 'ad_action',
        payload: 'collector_double_bid',
        x: 18,
        y: 706,
        w: 172,
        h: 44,
        label: '富商加价+35%(匠心签)',
        variant: 'ad',
        fontSize: 13,
      });
    } else {
      drawButton(ctx, this.hitList, {
        id: '',
        x: 18,
        y: 706,
        w: 172,
        h: 44,
        label: '✦ 富商加价已生效',
        variant: 'disabled',
        fontSize: 12,
      });
    }

    drawButton(ctx, this.hitList, {
      id: 'open_modal',
      payload: 'POSTER',
      x: 200,
      y: 706,
      w: 172,
      h: 44,
      label: '晒战报 / 考好友',
      variant: 'vermilion',
      fontSize: 13,
    });
  }

  /* ==================== 8. 巧雕工坊挑器型（6 件实拍 8 色实时重染预览） ==================== */
  _renderCarvingMenu(ctx, engine, viewState) {
    const W = DESIGN.width;
    const stone = engine.state.activeStone;
    if (!stone) return;

    drawCraftCard(ctx, 18, 86, W - 36, 54, { radius: 11, fill: 'rgba(252, 248, 239, 0.96)' });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 16px ${FONT_SERIF}`;
    ctx.fillText(`巧 雕 工 坊 · ${stone.species.name}${stone.jadeColor.name}`, W * 0.5, 108, W - 60);
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText('博物馆级精雕工艺 · 成器后既可高价拍卖，亦可登博古架镇店！', W * 0.5, 128, W - 56);
    ctx.restore();

    const carvings = getAvailableCarvings(stone);
    const cardW = 172;
    const cardH = 168;
    const startY = 150;

    carvings.forEach((c, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 18 + col * (cardW + 10);
      const y = startY + row * (cardH + 10);

      drawCraftCard(ctx, x, y, cardW, cardH, {
        radius: 12,
        fill: c.available ? 'rgba(252, 248, 239, 0.96)' : 'rgba(232, 228, 220, 0.90)',
        border: c.available ? 'rgba(181, 141, 76, 0.58)' : '#C2BCB2',
      });

      // 实时用当前切出玉色精准重染 6 件实拍高透翡翠成品预览！
      drawCarvedJade(
        ctx,
        {
          carvingId: c.id,
          colorId: stone.jadeColor.id,
          colorHex: stone.jadeColor.base,
          glowHex: stone.jadeColor.glow,
          deepHex: stone.jadeColor.deep,
          dualGreen: stone.jadeColor.dualGreen,
          translucency: stone.species.translucency,
        },
        x + cardW * 0.5,
        y + 42,
        0.58,
        viewState.timeSec,
        false,
        { assets: this.assets }
      );

      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = c.available ? DESIGN.palette.ink : DESIGN.palette.inkMuted;
      ctx.font = `700 14px ${FONT_SERIF}`;
      ctx.fillText(c.name, x + cardW * 0.5, y + 92, cardW - 16);

      if (c.available) {
        ctx.fillStyle = DESIGN.palette.jadeImperial;
        ctx.font = `700 12px ${FONT_SANS}`;
        ctx.fillText(`估 ${formatMoney(c.estMin)}~${formatMoney(c.estMax)}`, x + cardW * 0.5, y + 112, cardW - 14);

        ctx.fillStyle = DESIGN.palette.inkMuted;
        ctx.font = `500 10px ${FONT_SANS}`;
        ctx.fillText(`雕工费 ${formatMoney(c.craftCost)} · 镇店+${Math.round(c.shelfBonus * 100)}%`, x + cardW * 0.5, y + 128, cardW - 14);
      } else {
        ctx.fillStyle = DESIGN.palette.vermilion;
        ctx.font = `500 11px ${FONT_SANS}`;
        ctx.fillText(c.lockedReason || '暂不可雕', x + cardW * 0.5, y + 118, cardW - 16);
      }
      ctx.restore();

      if (c.available) {
        const affordable = engine.state.seedChallengeMode || engine.state.cash >= c.craftCost;
        drawButton(ctx, this.hitList, {
          id: 'craft_carving',
          payload: c.id,
          x: x + 14,
          y: y + 136,
          w: cardW - 28,
          h: 26,
          label: affordable ? '择此精雕' : '玉币不足(可免单)',
          variant: affordable ? 'primary' : 'ghost',
          fontSize: affordable ? 12 : 10,
          radius: 7,
        });
      }
    });

    const bestAvail = carvings
      .filter((c) => c.available)
      .sort((a, b) => b.estMax - a.estMax)[0];

    drawButton(ctx, this.hitList, {
      id: bestAvail ? 'ad_master_carve' : '',
      payload: bestAvail ? bestAvail.id : null,
      x: 18,
      y: 690,
      w: 236,
      h: 52,
      label: '大师妙手免工费精雕(匠心签)',
      subLabel: bestAvail ? `免工费直出顶配【${bestAvail.name}】` : '无可雕器型',
      variant: bestAvail ? 'ad' : 'disabled',
      fontSize: 13,
    });
    drawButton(ctx, this.hitList, {
      id: 'back_cut_result',
      x: 264,
      y: 690,
      w: 108,
      h: 52,
      label: '返回卖明料',
      variant: 'ghost',
      fontSize: 13,
    });
  }

  /* ==================== 9. 成品丝绒盒启盖揭幕展台 ==================== */
  _renderCarveShowcase(ctx, engine, viewState) {
    const W = DESIGN.width;
    const item = engine.state.activeStone?.carvedItem;
    if (!item) return;

    drawGoldPlaque(ctx, 24, 92, W - 48, 66, { radius: 12, corners: false });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E5C37B';
    ctx.font = `600 11px ${FONT_SANS}`;
    ctx.fillText('—  巧 雕 落 成  ·  丝 绒 锦 盒 启 盖 呈 鉴  —', W * 0.5, 113);

    ctx.fillStyle = '#FFF6DF';
    ctx.font = `700 20px ${FONT_SERIF}`;
    ctx.fillText(`${item.speciesName}${item.colorName} · ${item.carvingName}`, W * 0.5, 141, W - 68);
    ctx.restore();

    const revealProgress = viewState.carveRevealAnim != null ? viewState.carveRevealAnim : 1;
    drawCarvedJade(ctx, item, W * 0.5, 294, 1.48, viewState.timeSec, true, {
      assets: this.assets,
      revealProgress,
    });
    if (revealProgress > 0.55) {
      const sScale = Math.min(1, (revealProgress - 0.55) / 0.45);
      drawVermilionSeal(ctx, 314, 210, item.qualityTitle.slice(0, 4), {
        size: 54,
        angle: 0.14,
        filled: true,
        scale: 0.8 + 0.2 * sScale,
      });
    }

    drawCraftCard(ctx, 26, 434, W - 52, 148, {
      radius: 14,
      fill: 'rgba(252, 248, 239, 0.96)',
      doubleBorder: true,
    });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.inkMuted;
    ctx.font = `500 12px ${FONT_SANS}`;
    ctx.fillText('翠微阁拍卖行公允估价', W * 0.5, 462);

    ctx.fillStyle = DESIGN.palette.jadeImperial;
    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.fillText(formatMoney(item.value), W * 0.5, 502);

    const net = item.value - (item.purchasePrice + item.craftCost);
    ctx.fillStyle = net >= 0 ? DESIGN.palette.jadeBright : DESIGN.palette.vermilion;
    ctx.font = `600 13px ${FONT_SANS}`;
    const netText = net >= 0
      ? `净赚 +${formatMoney(net)}`
      : `净亏 ${formatMoney(net)}`;
    ctx.fillText(netText, W * 0.5, 530, W - 84);

    ctx.fillStyle = DESIGN.palette.bronzeDark;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.fillText(
      `登博古架：出价永久 +${Math.round(item.shelfBonus * 100)}%  ·  急用可典当 ${formatMoney(item.pawnValue)}`,
      W * 0.5,
      558,
      W - 84
    );
    ctx.restore();

    drawButton(ctx, this.hitList, {
      id: 'sell_carved',
      x: 26,
      y: 604,
      w: W - 52,
      h: 60,
      label: `当场拍卖变现 · ${formatMoney(item.value)}`,
      subLabel: '立刻入账充盈本金，稳渡铺租关',
      variant: 'jade',
      fontSize: 17,
    });

    const shelfFull = engine.state.shelf.length >= ECONOMY.maxShelfSlots;
    drawButton(ctx, this.hitList, {
      id: 'keep_on_shelf',
      x: 26,
      y: 678,
      w: W - 52,
      h: 54,
      label: shelfFull ? '博古架已满（请先去博古架典当旧藏）' : `摆上博古架镇店（永久出价 +${Math.round(item.shelfBonus * 100)}%）`,
      variant: shelfFull || engine.state.seedChallengeMode ? 'disabled' : 'bronze',
      fontSize: 14,
    });
  }

  /* ==================== 10. 三日交租凭单与铺面进阶页 ==================== */
  _renderRentDay(ctx, engine) {
    const W = DESIGN.width;
    const { state } = engine;
    const rent = engine.getCurrentRentInfo();
    const rank = engine.getShopRankInfo();
    const enough = state.cash >= rent.amount;
    const shortage = Math.max(0, rent.amount - state.cash);

    drawCraftCard(ctx, 22, 102, W - 44, 424, { radius: 16, doubleBorder: true, fill: 'rgba(252, 248, 238, 0.97)' });
    drawVermilionSeal(ctx, W - 74, 160, '到期催租', { size: 58, angle: 0.14 });

    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.vermilion;
    ctx.font = `700 22px ${FONT_SERIF}`;
    ctx.fillText('翠 微 铺 租 凭 单', 44, 152);

    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 13px ${FONT_SANS}`;
    ctx.fillText(`第 ${state.day} 日暮 · ${rent.title}`, 44, 180);

    ctx.strokeStyle = 'rgba(181, 141, 76, 0.35)';
    ctx.beginPath();
    ctx.moveTo(42, 200);
    ctx.lineTo(W - 42, 200);
    ctx.stroke();

    const rows = [
      ['当前铺面尊号', rank.title, DESIGN.palette.bronzeDark],
      ['本期应付铺租', formatMoney(rent.amount), DESIGN.palette.vermilion],
      ['柜上现有玉币', formatMoney(state.cash), enough ? DESIGN.palette.jadeImperial : DESIGN.palette.vermilion],
      ['博古架可典当藏品', `${state.shelf.length} 件`, DESIGN.palette.bronzeDark],
      ['累计切石 / 极品出翠', `${state.totalStonesCut} 刀 / ${state.jackpotCount} 次`, DESIGN.palette.ink],
    ];
    rows.forEach(([k, v, col], idx) => {
      const ry = 234 + idx * 41;
      ctx.textAlign = 'left';
      ctx.fillStyle = DESIGN.palette.inkSoft;
      ctx.font = `500 13px ${FONT_SANS}`;
      ctx.fillText(k, 44, ry);

      ctx.textAlign = 'right';
      ctx.fillStyle = col;
      ctx.font = `700 16px ${FONT_SANS}`;
      ctx.fillText(v, W - 44, ry, 180);
    });

    // 铺面晋升捷报预告卡（第 15 日终局公盘自动切换为「荣登公盘玉王」预告，绝不留空）
    if (rank.next || (rent.day === 15 && !state.endlessMode)) {
      drawCraftCard(ctx, 40, 426, W - 80, 42, {
        radius: 8,
        fill: '#F3EBDC',
        border: 'rgba(181, 141, 76, 0.55)',
        shadow: false,
      });
      ctx.textAlign = 'center';
      ctx.fillStyle = rank.next ? DESIGN.palette.jadeImperial : DESIGN.palette.vermilion;
      ctx.font = `700 12px ${FONT_SERIF}`;
      const previewText = rank.next
        ? `✦ 缴清即晋升【${rank.next.title}】· 口碑出价永久 +${Math.round(rank.next.offerBonus * 100)}%`
        : '✦ 呈交终局标金即荣登【公盘玉王】· 解锁终极成就与无尽榜';
      ctx.fillText(previewText, W * 0.5, 451, W - 96);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = enough ? DESIGN.palette.jadeImperial : DESIGN.palette.vermilion;
    ctx.font = `700 13px ${FONT_SERIF}`;
    ctx.fillText(
      enough
        ? `资金充裕！缴租后仍余 ${formatMoney(state.cash - rent.amount)} 继续征战`
        : `资金链告急！尚缺 ${formatMoney(shortage)} 方可保住翠微铺！`,
      W * 0.5,
      498,
      W - 68
    );
    ctx.restore();

    if (enough) {
      drawButton(ctx, this.hitList, {
        id: 'pay_rent',
        x: 24,
        y: 550,
        w: W - 48,
        h: 64,
        label: rent.day === 15 && !state.endlessMode ? '呈交标金 · 登顶玉王！' : `盖印缴租 · ${formatMoney(rent.amount)}`,
        subLabel: rank.next ? `晋升【${rank.next.title}】并开启高阶公盘` : '迈入下一商期，冲击无尽玉王榜',
        variant: 'jade',
        fontSize: 18,
      });
    } else {
      let y = 544;
      if (state.shelf.length > 0) {
        drawButton(ctx, this.hitList, {
          id: 'open_modal',
          payload: 'SHELF',
          x: 24,
          y,
          w: W - 48,
          h: 56,
          label: `打开博古架紧急典当（现藏 ${state.shelf.length} 件）`,
          subLabel: '变现镇店珍品补齐房租缺口',
          variant: 'bronze',
          fontSize: 15,
        });
        y += 68;
      }
      if (!state.emergencyLoanUsedThisCycle) {
        drawButton(ctx, this.hitList, {
          id: 'ad_action',
          payload: 'pawnshop_rescue',
          x: 24,
          y,
          w: W - 48,
          h: 58,
          label: '典当行无息应急周转（工坊配额）',
          subLabel: '江湖救急，立解燃眉之急！',
          variant: 'ad',
          fontSize: 15,
        });
        y += 70;
      }
      drawButton(ctx, this.hitList, {
        id: 'declare_bankrupt',
        x: 24,
        y,
        w: W - 48,
        h: 48,
        label: '无力回天 · 关铺歇业',
        variant: 'darkGhost',
        fontSize: 14,
      });
    }
  }

  /* ==================== 11. 玉王登顶 / 破产结业总榜 ==================== */
  _renderEndScreen(ctx, engine, isVictory) {
    const W = DESIGN.width;
    const { state } = engine;
    const rank = engine.getShopRankInfo();

    drawVermilionSeal(ctx, W * 0.5, 118, isVictory ? '翡翠玉王' : '暂别玉市', {
      size: 72,
      angle: -0.05,
      color: isVictory ? DESIGN.palette.vermilion : '#5D564E',
      filled: true,
    });

    drawGoldPlaque(ctx, 26, 174, W - 52, 78, { radius: 13, corners: false });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = isVictory ? '#FFE9A8' : '#E8DFCF';
    ctx.font = `700 26px ${FONT_SERIF}`;
    ctx.fillText(isVictory ? '荣 登 公 盘 玉 王' : '暂 别 瑞 丽 玉 市', W * 0.5, 208);
    ctx.fillStyle = '#D9C8A6';
    ctx.font = `500 12px ${FONT_SANS}`;
    ctx.fillText(
      isVictory ? '十五载风云莫测，唯凭一双慧眼独步天下！' : '玉石品鉴多变幻，整装再研必成传世佳器！',
      W * 0.5,
      235,
      W - 72
    );
    ctx.restore();

    drawCraftCard(ctx, 26, 268, W - 52, 294, { radius: 14, fill: 'rgba(252, 248, 239, 0.96)', doubleBorder: true });
    const rows = [
      ['铺面尊号', rank.title],
      ['掌柜成就称号', `【${engine.getActiveMasterTitle()}】`],
      ['经营天数', `第 ${state.day} 天`],
      ['最高持有玉币', formatMoney(state.peakCash)],
      ['累计切石 / 极品出翠', `${state.totalStonesCut} 刀 / ${state.jackpotCount} 次`],
      ['单刀最高净赚', formatMoney(state.bestSingleProfit)],
      ['百玉图鉴收录', `${Object.keys(state.compendium || {}).length} 种`],
    ];
    ctx.save();
    rows.forEach(([k, v], i) => {
      const y = 304 + i * 37;
      ctx.textAlign = 'left';
      ctx.fillStyle = DESIGN.palette.inkSoft;
      ctx.font = `500 13px ${FONT_SANS}`;
      ctx.fillText(k, 48, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = i <= 1 ? DESIGN.palette.vermilion : DESIGN.palette.ink;
      ctx.font = `700 15px ${FONT_SANS}`;
      ctx.fillText(v, W - 48, y, 180);
    });
    ctx.restore();

    if (isVictory) {
      drawButton(ctx, this.hitList, {
        id: 'enter_endless',
        x: 30,
        y: 590,
        w: W - 60,
        h: 58,
        label: '征战无尽公盘宗师榜',
        subLabel: '保留博古架与资金，冲击百万亿级天价标王',
        variant: 'jade',
        fontSize: 17,
      });
      drawButton(ctx, this.hitList, {
        id: 'go_title',
        x: 30,
        y: 662,
        w: W - 60,
        h: 48,
        label: '衣锦还乡 · 返回大厅',
        variant: 'bronze',
        fontSize: 15,
      });
    } else {
      drawButton(ctx, this.hitList, {
        id: 'new_game',
        x: 30,
        y: 590,
        w: W - 60,
        h: 60,
        label: '东 山 再 起 · 重 开 新 铺',
        subLabel: '百玉图鉴与成就永久保留，带着经验再搏一次！',
        variant: 'vermilion',
        fontSize: 17,
      });
      drawButton(ctx, this.hitList, {
        id: 'go_title',
        x: 30,
        y: 664,
        w: W - 60,
        h: 48,
        label: '返回大厅',
        variant: 'darkGhost',
        fontSize: 15,
      });
    }
  }

  /* ==================== 12. 商业国风弹窗集合 ==================== */
  _renderModal(ctx, engine, viewState) {
    const W = DESIGN.width;
    const H = DESIGN.height;
    const modal = engine.state.modal;

    ctx.save();
    ctx.fillStyle = 'rgba(14, 11, 9, 0.68)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // 战报分享卡（高传播率收藏级证书海报：含切开玉片、掌柜成就称号、盈亏印章与原石挑战码）
    if (modal === 'POSTER') {
      const stone = engine.state.activeStone;
      const cut = stone?.cutData;
      const masterTitle = engine.getActiveMasterTitle();
      const shopRank = engine.getShopRankInfo();

      drawCraftCard(ctx, 20, 84, W - 40, 672, { radius: 16, doubleBorder: true, fill: '#FAF4E8' });
      drawGoldPlaque(ctx, 32, 96, W - 64, 72, { radius: 11, corners: false });

      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#E6C67C';
      ctx.font = `600 11px ${FONT_SANS}`;
      ctx.fillText(`《一刀见青》鉴宝战报 · ${shopRank.title} · 称号【${masterTitle}】`, W * 0.5, 118, W - 82);

      ctx.fillStyle = '#FFF7E2';
      ctx.font = `700 20px ${FONT_SERIF}`;
      const posterHeadline = cut
        ? (stone.isFakeCrust
          ? `${cut.verdictTitle} · 假皮砖头料`
          : `${cut.verdictTitle} · ${stone.species.name}${stone.jadeColor.name}`)
        : '鉴宝战报';
      ctx.fillText(posterHeadline, W * 0.5, 150, W - 80);
      ctx.restore();

      if (stone && cut) {
        const posterTray = { x: 42, y: 182, w: W - 84, h: 224 };
        const posterWell = this._getTrayWell(posterTray.x, posterTray.y, posterTray.w, posterTray.h);
        drawRosewoodTray(ctx, posterTray.x, posterTray.y, posterTray.w, posterTray.h, 14, this.assets);
        this.stoneRenderer.drawSplitResult(ctx, stone, W * 0.5, 294, 74, 1, viewState.timeSec, {
          washProgress: 1,
          divineRays: cut.verdictGrade === 'JACKPOT' || cut.verdictGrade === 'BIG_WIN',
          wellClip: posterWell,
        });
        drawVermilionSeal(ctx, posterWell.x + posterWell.w - 28, posterWell.y + 28, cut.verdictTitle, {
          size: 48,
          angle: 0.10,
          color: cut.verdictColor,
          filled: true,
        });

        const topOffer = engine.state.currentOffers[0];
        const saleVal = topOffer ? topOffer.price : cut.finalValue;
        const profit = saleVal - stone.purchasePrice;

        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = profit >= 0 ? DESIGN.palette.jadeImperial : DESIGN.palette.vermilion;
        ctx.font = `700 28px ${FONT_SANS}`;
        const profitText = profit >= 0
          ? `本刀净赚 +${formatMoney(profit)}`
          : `本刀净亏 ${formatMoney(profit)}`;
        ctx.fillText(profitText, W * 0.5, 446, W - 76);

        ctx.fillStyle = DESIGN.palette.inkSoft;
        ctx.font = `500 12px ${FONT_SANS}`;
        ctx.fillText(
          `场口：${stone.quarry.name}   本金：${formatMoney(stone.purchasePrice)}   估价：${formatMoney(saleVal)}`,
          W * 0.5,
          474,
          W - 72
        );

        // 同款挑战码高亮鎏金牌
        drawCraftCard(ctx, 46, 494, W - 92, 68, { radius: 10, fill: '#F3E7D0', border: '#B58D4C', shadow: false });
        ctx.fillStyle = DESIGN.palette.inkMuted;
        ctx.font = `500 11px ${FONT_SANS}`;
        ctx.fillText('把下方原石码发给好友，看 TA 能不能切出比你更高的盈亏！', W * 0.5, 516, W - 110);
        ctx.fillStyle = DESIGN.palette.vermilion;
        ctx.font = `700 22px ${FONT_SANS}`;
        ctx.fillText(stone.seedCode, W * 0.5, 545);
        ctx.restore();
      }

      drawButton(ctx, this.hitList, {
        id: 'share_challenge',
        x: 42, y: 584, w: W - 84, h: 54,
        label: '晒战报 / 分享同款原石码给好友',
        subLabel: '微信好友 / 抖音同款切石一较高下',
        variant: 'jade', fontSize: 15,
      });
      drawButton(ctx, this.hitList, {
        id: 'close_modal',
        x: 96, y: 654, w: W - 192, h: 42,
        label: '收起战报', variant: 'ghost', fontSize: 14,
      });
      return;
    }

    // 玉王榜与 8 大鉴宝成就勋章墙（微信真机展示开放数据域好友榜 + 成就，Web/抖音展示生涯巅峰 + 成就）
    if (modal === 'RANK') {
      drawCraftCard(ctx, 18, 70, W - 36, 688, { radius: 16, doubleBorder: true, fill: '#FAF5EB' });
      drawGoldPlaque(ctx, 30, 82, W - 60, 62, { radius: 11, corners: false });

      const masterTitle = engine.getActiveMasterTitle();
      const achList = engine.getAchievementsList();
      const unlockedCount = achList.filter((a) => a.unlocked).length;

      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFEAB0';
      ctx.font = `700 19px ${FONT_SERIF}`;
      ctx.fillText(this.bridge.platform === 'wechat' ? '好友公盘玉王榜' : '翠微玉王榜 · 鉴宝成就', W * 0.5, 108);
      ctx.fillStyle = '#DECAA4';
      ctx.font = `500 11px ${FONT_SANS}`;
      ctx.fillText(`当前掌柜称号：【${masterTitle}】  ·  已解锁成就 ${unlockedCount}/8`, W * 0.5, 130, W - 80);
      ctx.restore();

      const shared = this.bridge.getWeChatRankCanvas(320, 440, false);
      if (shared) {
        try {
          ctx.drawImage(shared, 35, 156, W - 70, 520);
        } catch (_) {}
      } else {
        const { state } = engine;
        const career = state.career || state;

        // 1. 生涯巅峰核心四指标（2x2 紧凑锦卡）
        drawCraftCard(ctx, 32, 154, W - 64, 98, { radius: 10, fill: '#F5EDE0', shadow: false });
        const stats = [
          ['历史最高玉币', formatMoney(career.peakCash), DESIGN.palette.jadeImperial],
          ['单刀最高净赚', formatMoney(career.bestSingleProfit), DESIGN.palette.vermilion],
          ['累计切石 / 极品出翠', `${career.totalStonesCut} 刀 / ${career.jackpotCount} 次`, DESIGN.palette.ink],
          ['百玉图鉴收录', `${Object.keys(state.compendium || {}).length} 种`, DESIGN.palette.bronzeDark],
        ];
        ctx.save();
        stats.forEach(([k, v, col], idx) => {
          const colIdx = idx % 2;
          const rowIdx = Math.floor(idx / 2);
          const sx = 46 + colIdx * 158;
          const sy = 178 + rowIdx * 42;
          ctx.textAlign = 'left';
          ctx.fillStyle = DESIGN.palette.inkMuted;
          ctx.font = `500 10px ${FONT_SANS}`;
          ctx.fillText(k, sx, sy);
          ctx.fillStyle = col;
          ctx.font = `700 14px ${FONT_SANS}`;
          ctx.fillText(v, sx, sy + 18, 146);
        });
        ctx.restore();

        // 2. 8 大鉴宝成就徽章墙（2 列 × 4 行，已解锁鎏金闪耀，未解锁古铜暗纹）
        ctx.save();
        ctx.textAlign = 'left';
        ctx.fillStyle = DESIGN.palette.ink;
        ctx.font = `700 13px ${FONT_SERIF}`;
        ctx.fillText('八大鉴宝成就称号', 34, 274);
        ctx.restore();

        const bW = 158;
        const bH = 44;
        achList.forEach((ach, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const bx = 32 + col * (bW + 10);
          const by = 284 + row * (bH + 7);
          drawCraftCard(ctx, bx, by, bW, bH, {
            radius: 8,
            fill: ach.unlocked ? '#362318' : '#EFEAE0',
            border: ach.unlocked ? '#E5BC66' : 'rgba(160, 148, 128, 0.4)',
            shadow: false,
            topSheen: ach.unlocked,
          });
          ctx.save();
          ctx.textAlign = 'left';
          ctx.fillStyle = ach.unlocked ? '#FFE6A0' : '#7E786E';
          ctx.font = `700 12px ${FONT_SERIF}`;
          ctx.fillText(`${ach.unlocked ? '✦ ' : '○ '}${ach.name}`, bx + 9, by + 17, bW - 18);
          ctx.fillStyle = ach.unlocked ? '#D7C49C' : '#969086';
          ctx.font = `400 9.5px ${FONT_SANS}`;
          ctx.fillText(ach.desc, bx + 9, by + 34, bW - 18);
          ctx.restore();
        });

        // 3. 近期高光成交录（精简 3 条）
        ctx.save();
        ctx.textAlign = 'left';
        ctx.fillStyle = DESIGN.palette.ink;
        ctx.font = `700 13px ${FONT_SERIF}`;
        ctx.fillText('近期战绩录', 34, 506);
        const logs = (career.history || []).slice(0, 3);
        if (logs.length === 0) {
          ctx.textAlign = 'center';
          ctx.fillStyle = DESIGN.palette.inkMuted;
          ctx.font = `500 12px ${FONT_SANS}`;
          ctx.fillText('暂无成交纪录，快去切石冲榜吧！', W * 0.5, 586);
        } else {
          logs.forEach((h, i) => {
            const ly = 518 + i * 44;
            drawCraftCard(ctx, 32, ly, W - 64, 38, { radius: 8, fill: '#FBF7EF', shadow: false });
            ctx.textAlign = 'left';
            ctx.fillStyle = DESIGN.palette.ink;
            ctx.font = `700 11.5px ${FONT_SERIF}`;
            ctx.fillText(`第${h.day}天 · ${h.quarryName} · ${h.resultLabel}`, 44, ly + 15, 200);
            ctx.fillStyle = DESIGN.palette.inkMuted;
            ctx.font = `400 10px ${FONT_SANS}`;
            ctx.fillText(`原石码 ${h.seedCode} · ${h.buyerName}`, 44, ly + 30, 200);
            ctx.textAlign = 'right';
            ctx.fillStyle = h.profit >= 0 ? DESIGN.palette.jadeImperial : DESIGN.palette.vermilion;
            ctx.font = `700 13px ${FONT_SANS}`;
            ctx.fillText(`${h.profit >= 0 ? '+' : ''}${formatMoney(h.profit)}`, W - 44, ly + 22, 86);
          });
        }
        ctx.restore();
      }

      drawButton(ctx, this.hitList, {
        id: 'close_modal',
        x: 110, y: 696, w: W - 220, h: 42,
        label: '合上玉王榜', variant: 'primary', fontSize: 14,
      });
      return;
    }

    // 博古架弹窗（6 席实拍重染博物馆珍品陈列 + 紧急典当变现）
    if (modal === 'SHELF') {
      const shelf = engine.state.shelf;
      drawCraftCard(ctx, 20, 88, W - 40, 626, { radius: 16, doubleBorder: true, fill: '#FAF5EB' });
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = DESIGN.palette.ink;
      ctx.font = `700 20px ${FONT_SERIF}`;
      ctx.fillText('镇 店 博 古 架', W * 0.5, 124);
      ctx.fillStyle = DESIGN.palette.jadeImperial;
      ctx.font = `600 12px ${FONT_SANS}`;
      ctx.fillText(`当前出价声望总加成：+${Math.round(engine.getShelfOfferBonus() * 100)}%（最多陈列 6 件）`, W * 0.5, 148);
      ctx.restore();

      if (shelf.length === 0) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = DESIGN.palette.inkMuted;
        ctx.font = `500 14px ${FONT_SANS}`;
        ctx.fillText('博古架尚且空悬', W * 0.5, 360);
        ctx.font = `400 12px ${FONT_SANS}`;
        ctx.fillText('切出高种水翡翠后送去巧雕，即可收入博古架', W * 0.5, 390);
        ctx.fillText('不仅永久拉高买手报价，交租紧张时还能典当救急！', W * 0.5, 412);
        ctx.restore();
      } else {
        shelf.forEach((item, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = 34 + col * 166;
          const y = 168 + row * 160;
          drawCraftCard(ctx, x, y, 156, 150, { radius: 10, fill: '#F7F1E4' });
          drawCarvedJade(ctx, item, x + 78, y + 40, 0.54, viewState.timeSec, false, { assets: this.assets });
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = DESIGN.palette.ink;
          ctx.font = `700 12px ${FONT_SERIF}`;
          ctx.fillText(`${item.colorName}·${item.carvingName}`, x + 78, y + 88, 142);
          ctx.fillStyle = DESIGN.palette.jadeImperial;
          ctx.font = `600 11px ${FONT_SANS}`;
          ctx.fillText(`声望 +${Math.round(item.shelfBonus * 100)}%`, x + 78, y + 106, 142);
          ctx.restore();
          drawButton(ctx, this.hitList, {
            id: 'pawn_shelf',
            payload: idx,
            x: x + 14,
            y: y + 116,
            w: 128,
            h: 26,
            label: `典当 ${formatMoney(item.pawnValue)}`,
            variant: 'vermilion',
            fontSize: 11,
            radius: 6,
          });
        });
      }

      drawButton(ctx, this.hitList, {
        id: 'close_modal',
        x: 110, y: 658, w: W - 220, h: 40,
        label: '关闭博古架', variant: 'primary', fontSize: 14,
      });
      return;
    }

    // 百玉图鉴弹窗（支持多页翻阅全部 48 种翡翠品相）
    if (modal === 'COMPENDIUM') {
      const entries = Object.values(engine.state.compendium || {}).sort((a, b) => b.bestValue - a.bestValue);
      const pageSize = 7;
      const totalPages = Math.max(1, Math.ceil(entries.length / pageSize));
      const curPage = Math.max(0, Math.min(totalPages - 1, engine.state.compendiumPage || 0));
      const pageItems = entries.slice(curPage * pageSize, (curPage + 1) * pageSize);

      drawCraftCard(ctx, 20, 92, W - 40, 640, { radius: 16, doubleBorder: true, fill: '#FAF5EB' });
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = DESIGN.palette.ink;
      ctx.font = `700 20px ${FONT_SERIF}`;
      ctx.fillText('百 玉 图 鉴', W * 0.5, 128);
      ctx.fillStyle = DESIGN.palette.inkMuted;
      ctx.font = `500 12px ${FONT_SANS}`;
      ctx.fillText(`已亲手切出并收录 ${entries.length} 种珍稀翡翠品相`, W * 0.5, 151);
      ctx.restore();

      if (entries.length === 0) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = DESIGN.palette.inkMuted;
        ctx.font = `500 13px ${FONT_SANS}`;
        ctx.fillText('尚未收录翡翠图鉴，快去切开第一块原石吧！', W * 0.5, 380);
        ctx.restore();
      } else {
        pageItems.forEach((entry, idx) => {
          const y = 170 + idx * 58;
          drawCraftCard(ctx, 34, y, W - 68, 50, { radius: 9, fill: '#F8F3E8', shadow: false });
          ctx.save();
          ctx.fillStyle = entry.colorHex;
          ctx.beginPath();
          ctx.arc(58, y + 25, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#B58D4C';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = DESIGN.palette.ink;
          ctx.font = `700 13px ${FONT_SERIF}`;
          ctx.fillText(`${entry.speciesName} · ${entry.colorName}`, 82, y + 21, 168);
          ctx.fillStyle = DESIGN.palette.inkMuted;
          ctx.font = `400 11px ${FONT_SANS}`;
          ctx.fillText(`代表器型：${entry.carvingName}  ·  切出 ${entry.count} 次`, 82, y + 39, 178);

          ctx.textAlign = 'right';
          ctx.fillStyle = DESIGN.palette.jadeImperial;
          ctx.font = `700 13px ${FONT_SANS}`;
          ctx.fillText(formatMoney(entry.bestValue), W - 46, y + 30, 88);
          ctx.restore();
        });
      }

      if (totalPages > 1) {
        drawButton(ctx, this.hitList, {
          id: curPage > 0 ? 'compendium_page' : '',
          payload: curPage - 1,
          x: 38, y: 588, w: 94, h: 34,
          label: '上一页', variant: curPage > 0 ? 'bronze' : 'disabled', fontSize: 12, radius: 8,
        });
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = DESIGN.palette.inkSoft;
        ctx.font = `600 12px ${FONT_SANS}`;
        ctx.fillText(`第 ${curPage + 1} / ${totalPages} 页`, W * 0.5, 605);
        ctx.restore();
        drawButton(ctx, this.hitList, {
          id: curPage < totalPages - 1 ? 'compendium_page' : '',
          payload: curPage + 1,
          x: W - 132, y: 588, w: 94, h: 34,
          label: '下一页', variant: curPage < totalPages - 1 ? 'bronze' : 'disabled', fontSize: 12, radius: 8,
        });
      }

      drawButton(ctx, this.hitList, {
        id: 'close_modal',
        x: 110, y: 668, w: W - 220, h: 42,
        label: '合上图鉴', variant: 'primary', fontSize: 14,
      });
      return;
    }

    // 文本信息弹窗：适龄提示 / 隐私指引 / 掌眼心法
    drawCraftCard(ctx, 24, 158, W - 48, 492, { radius: 16, doubleBorder: true, fill: '#FAF5EB' });
    ctx.save();
    let title = '';
    let paragraphs = [];
    if (modal === 'AGE') {
      title = COMPLIANCE.ageNoticeTitle;
      paragraphs = COMPLIANCE.ageNoticeBody;
    } else if (modal === 'PRIVACY') {
      title = COMPLIANCE.privacyTitle;
      paragraphs = COMPLIANCE.privacyBody;
    } else {
      title = '瑞丽掌眼四大心法';
      paragraphs = [
        '一、黄铜强光看水头：按住原石拖动手电查看实时水头标尺，光晕直达「冰透见底」代表种老；若灯影断光多半藏暗裂！',
        '二、识破假皮靠皮绿：游商马三与「假皮流窜」日里，若触及「疑似贴皮胶缝」警报，十有八九是死砖假料！',
        '三、小天窗品鉴与泼水见青：磨开 6%~22% 见阳绿即可高价带窗出手，或换油锯切开后泼清水冲粉雕琢满绿手镯！',
        '四、铺面进阶与博古架：每缴清一期 3 日铺租铺面自动升级（永久 +3% 口碑出价），巧雕登架更能叠加声望与典当救命！',
      ];
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 20px ${FONT_SERIF}`;
    ctx.fillText(title, W * 0.5, 200);

    ctx.textAlign = 'left';
    ctx.fillStyle = DESIGN.palette.inkSoft;
    ctx.font = `500 13px ${FONT_SANS}`;
    let curY = 238;
    for (const p of paragraphs) {
      curY = drawWrappedText(ctx, p, 42, curY, W - 84, 20.5, 5) + 9;
    }
    ctx.restore();

    drawButton(ctx, this.hitList, {
      id: modal === 'PRIVACY' ? 'accept_privacy' : 'close_modal',
      x: 96,
      y: 584,
      w: W - 192,
      h: 44,
      label: modal === 'PRIVACY' ? '知晓并同意' : '谨记在心',
      variant: 'jade',
      fontSize: 15,
    });
  }

  /* ==================== 13. 工坊静心蓄能倒计时浮层 ==================== */
  _renderAllowanceOverlay(ctx, overlay) {
    const W = DESIGN.width;
    const H = DESIGN.height;
    const sec = Math.max(1, Math.ceil(overlay.remainingMs / 1000));
    const pct = 1 - Math.max(0, overlay.remainingMs / overlay.totalMs);

    ctx.save();
    ctx.fillStyle = 'rgba(14, 18, 16, 0.86)';
    ctx.fillRect(0, 0, W, H);

    drawCraftCard(ctx, 36, 268, W - 72, 270, { radius: 16, fill: '#FAF6EE', doubleBorder: true });
    ctx.textAlign = 'center';
    ctx.fillStyle = DESIGN.palette.bronzeDark;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.fillText('翠韵工坊 · 静心研玉蓄能', W * 0.5, 304);

    ctx.fillStyle = DESIGN.palette.ink;
    ctx.font = `700 17px ${FONT_SERIF}`;
    ctx.fillText(overlay.label, W * 0.5, 344, W - 96);

    ctx.fillStyle = DESIGN.palette.jadeImperial;
    ctx.font = `700 34px ${FONT_SANS}`;
    ctx.fillText(`${sec} 秒后完成`, W * 0.5, 404);

    ctx.fillStyle = '#E5DEC9';
    drawRoundRectPath(ctx, 68, 438, W - 136, 8, 4);
    ctx.fill();
    ctx.fillStyle = DESIGN.palette.jadeBright;
    drawRoundRectPath(ctx, 68, 438, Math.max(10, (W - 136) * pct), 8, 4);
    ctx.fill();

    ctx.fillStyle = DESIGN.palette.inkMuted;
    ctx.font = `400 11px ${FONT_SANS}`;
    ctx.fillText('工坊匠心蓄能中，完成后自动生效', W * 0.5, 474);
    ctx.restore();

    drawButton(ctx, this.hitList, {
      id: 'cancel_ad',
      x: 120, y: 492, w: W - 240, h: 32,
      label: '暂且取消', variant: 'ghost', fontSize: 12, radius: 8,
    });
  }

  /* ==================== 14. 红绸烫金鉴宝成就解锁横幅 ==================== */
  _renderAchievementBanner(ctx, banner, state = null) {
    const W = DESIGN.width;
    const age = Math.max(0, Date.now() - banner.at);
    const enterT = Math.min(1, age / 260);
    const exitDur = 280;
    const exitFrac = age > banner.ttl - exitDur
      ? Math.min(1, Math.max(0, (age - (banner.ttl - exitDur)) / exitDur))
      : 0;
    const easeIn = 1 - Math.pow(1 - enterT, 3);
    const easeOut = exitFrac * exitFrac;

    // 含 HUD 页面精确严丝合缝贴齐 HUD 尺寸（x=14, y=12, h=68），全不透明上滑离场彻底杜绝底层 HUD 露边或透字重影！
    const hasHud = Boolean(
      state &&
      state.phase !== PHASES.TITLE &&
      state.phase !== PHASES.SPLASH &&
      state.phase !== PHASES.VICTORY &&
      state.phase !== PHASES.BANKRUPT
    );
    const bx = hasHud ? 14 : 22;
    const bw = hasHud ? (W - 28) : (W - 44);
    const bh = hasHud ? 68 : 54;
    const baseY = hasHud ? 12 : 14;
    const slideOffset = (1 - easeIn) * (bh + 24) + easeOut * (bh + 24);
    const y = baseY - slideOffset;
    if (y + bh <= 0) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, baseY + bh + 16);
    ctx.clip();

    ctx.shadowColor = 'rgba(30, 8, 6, 0.48)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;

    const silk = ctx.createLinearGradient(bx, y, bx + bw, y + bh);
    silk.addColorStop(0, '#9A1F17');
    silk.addColorStop(0.5, '#BD2D22');
    silk.addColorStop(1, '#7A160F');
    ctx.fillStyle = silk;
    drawRoundRectPath(ctx, bx, y, bw, bh, 12);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.strokeStyle = '#F5D384';
    ctx.lineWidth = 1.6;
    drawRoundRectPath(ctx, bx + 0.8, y + 0.8, bw - 1.6, bh - 1.6, 12);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 232, 168, 0.35)';
    ctx.lineWidth = 0.8;
    drawRoundRectPath(ctx, bx + 4, y + 4, bw - 8, bh - 8, 9);
    ctx.stroke();

    // 鎏金回纹四角装饰，与深紫檀 HUD 匾额浑然一体
    if (hasHud) {
      const cs = [
        [bx + 6, y + 6, 1, 1],
        [bx + bw - 6, y + 6, -1, 1],
        [bx + 6, y + bh - 6, 1, -1],
        [bx + bw - 6, y + bh - 6, -1, -1],
      ];
      ctx.strokeStyle = '#FFE49E';
      ctx.lineWidth = 1.5;
      for (const [cx, cy, dx, dy] of cs) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + dy * 7);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + dx * 7, cy);
        ctx.stroke();
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFEAA6';
    ctx.font = `700 ${hasHud ? 15 : 14}px ${FONT_SERIF}`;
    ctx.fillText(`✦ 鉴宝成就解锁 · 【${banner.name}】 ✦`, W * 0.5, y + bh * 0.36, bw - 28);
    ctx.fillStyle = '#FCE6D2';
    ctx.font = `500 ${hasHud ? 12 : 11}px ${FONT_SANS}`;
    ctx.fillText(banner.desc, W * 0.5, y + bh * 0.69, bw - 32);
    ctx.restore();
  }

  /* ==================== 15. 宣纸消息浮条 Toast ==================== */
  _renderToast(ctx, toast, ageMs, state = null) {
    const W = DESIGN.width;
    const alpha = ageMs > toast.ttl - 400 ? Math.max(0, (toast.ttl - ageMs) / 400) : 1;
    const bgMap = {
      info: '#241D18',
      good: '#0B6F43',
      warn: '#9A6216',
      bad: '#B22B20',
    };
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `600 12px ${FONT_SANS}`;
    const textW = Math.min(W - 44, ctx.measureText(toast.text).width + 32);
    const x = (W - textW) * 0.5;
    const y = (state && state.phase === PHASES.TITLE && !state.modal) ? 714 : 796;
    ctx.fillStyle = bgMap[toast.tone] || bgMap.info;
    drawRoundRectPath(ctx, x, y, textW, 32, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(246, 214, 146, 0.65)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(toast.text, W * 0.5, y + 16, W - 64);
    ctx.restore();
  }
}

exports.WORKBENCH_RECT = WORKBENCH_RECT;
exports.UIRenderer = UIRenderer;
  },
  "render/particles.js": function(exports, __require) {
/**
 * 粒子、顿帧(Hit-Stop)、屏震、磨皮喷水石粉、油锯高速火星流、泼清水珠飞溅与飞钱飘字动效系统
 */
const { FONT_SERIF } = __require("render/canvasUtils.js");

class EffectsManager {
  constructor() {
    this.particles = [];
    this.floaters = [];
    this.shakeTime = 0;
    this.shakeStrength = 0;
    this.hitStopMs = 0;
    this.flashAlpha = 0;
    this.flashColor = '#FFFDF5';
  }

  triggerShake(strength = 6, durationSec = 0.24) {
    this.shakeStrength = Math.max(this.shakeStrength, strength);
    this.shakeTime = Math.max(this.shakeTime, durationSec);
  }

  triggerHitStop(ms = 32) {
    this.hitStopMs = Math.max(this.hitStopMs, ms);
  }

  triggerFlash(color = '#FFFDF5', alpha = 0.45) {
    this.flashColor = color;
    this.flashAlpha = alpha;
  }

  /** 高速金刚砂磨头开窗：白石粉雾粒 + 喷水花 + 绿芒星火 */
  spawnGrindSparks(x, y, hitJade = false, jadeColor = '#28BA72') {
    for (let i = 0; i < 8; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 130;
      const role = i < 3 ? 'spark' : (i < 5 ? 'droplet' : 'mist');
      this.particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 42,
        gravity: role === 'mist' ? 85 : 290,
        size: role === 'spark'
          ? (1.8 + Math.random() * 2.0)
          : (role === 'droplet' ? (1.8 + Math.random() * 1.6) : (3.2 + Math.random() * 4.2)),
        life: 0,
        maxLife: role === 'mist' ? (0.28 + Math.random() * 0.26) : (0.22 + Math.random() * 0.22),
        color: role === 'spark'
          ? (hitJade ? (i === 0 ? '#9BFFCC' : jadeColor) : '#FFD478')
          : (role === 'droplet' ? 'rgba(182, 240, 255, 0.88)' : 'rgba(238, 236, 228, 0.68)'),
        kind: role,
      });
    }
  }

  /** 油锯沿墨线高速推进时的持续火星射流 + 冷却水雾 */
  spawnSawStream(x, y, cutAngle = 0) {
    const backAngle = cutAngle + Math.PI;
    for (let i = 0; i < 5; i++) {
      const isMist = i >= 3;
      const spread = (Math.random() - 0.5) * (isMist ? 1.5 : 0.75);
      const ang = backAngle + spread;
      const spd = isMist ? (50 + Math.random() * 80) : (140 + Math.random() * 210);
      this.particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        gravity: isMist ? 110 : 380,
        size: isMist ? (3.5 + Math.random() * 4.5) : (1.8 + Math.random() * 2.2),
        life: 0,
        maxLife: isMist ? (0.30 + Math.random() * 0.22) : (0.20 + Math.random() * 0.20),
        color: isMist
          ? 'rgba(220, 238, 242, 0.64)'
          : (i === 0 ? '#FFF2B2' : (i === 1 ? '#FFAA3B' : '#FF6A2B')),
        kind: isMist ? 'mist' : 'spark',
      });
    }
  }

  /** 泼清水冲面时的晶莹水花与飞溅水珠 */
  spawnWaterSplash(cx, cy, radius = 96, intensity = 1) {
    const count = Math.round(14 * intensity);
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * 0.15 + (Math.random() - 0.5) * Math.PI * 1.4;
      const spd = 75 + Math.random() * 175;
      const isDroplet = i % 3 !== 0;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * radius * 1.25,
        y: cy + (Math.random() - 0.5) * radius * 0.45,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        gravity: isDroplet ? 360 : 120,
        size: isDroplet ? (2.0 + Math.random() * 2.6) : (5.0 + Math.random() * 5.0),
        life: 0,
        maxLife: 0.34 + Math.random() * 0.32,
        color: isDroplet
          ? (i % 2 === 0 ? '#E8FCFF' : '#7EE0FA')
          : 'rgba(205, 246, 255, 0.55)',
        kind: isDroplet ? 'droplet' : 'mist',
      });
    }
  }

  /** 油锯划线一刀劈开的爆裂火星与玉屑 */
  spawnSawBurst(x1, y1, x2, y2, jadeGlow = '#5FF2AA') {
    const steps = 14;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t;
      for (let k = 0; k < 3; k++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 65 + Math.random() * 185;
        this.particles.push({
          x: px,
          y: py,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45,
          gravity: 340,
          size: 2.0 + Math.random() * 2.5,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.35,
          color: k === 0 ? '#FFE699' : (k === 1 ? '#FF9A44' : jadeGlow),
          kind: 'spark',
        });
      }
    }
  }

  /** 爆涨/成交喜庆金箔玉光撒落 */
  spawnCelebration(cx, cy, accentColor = '#13A867') {
    const colors = [accentColor, '#E5BE6C', '#FFF6DA', '#C2392B', '#7EEBB3'];
    for (let i = 0; i < 42; i++) {
      const ang = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.4;
      const spd = 115 + Math.random() * 230;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 36,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 65,
        gravity: 320,
        size: 3 + Math.random() * 4.2,
        life: 0,
        maxLife: 0.80 + Math.random() * 0.55,
        color: colors[i % colors.length],
        kind: 'confetti',
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 10,
      });
    }
  }

  /** 飘字（如 +¥12,800 或 切出满绿！） */
  spawnFloater(x, y, text, color = '#0E8E57', fontSize = 18) {
    this.floaters.push({
      x,
      y,
      vy: -56,
      text,
      color,
      fontSize,
      life: 0,
      maxLife: 1.15,
    });
  }

  update(dtSec) {
    if (this.hitStopMs > 0) {
      this.hitStopMs = Math.max(0, this.hitStopMs - dtSec * 1000);
      return true;
    }

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dtSec);
      if (this.shakeTime === 0) this.shakeStrength = 0;
    }

    if (this.flashAlpha > 0) {
      this.flashAlpha = Math.max(0, this.flashAlpha - dtSec * 2.2);
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dtSec;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dtSec;
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      if (p.rot !== undefined) p.rot += p.vrot * dtSec;
    }

    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.life += dtSec;
      if (f.life >= f.maxLife) {
        this.floaters.splice(i, 1);
        continue;
      }
      f.y += f.vy * dtSec;
      f.vy *= 0.96;
    }
    return false;
  }

  getShakeOffset() {
    if (this.shakeTime <= 0 || this.shakeStrength <= 0) return { x: 0, y: 0 };
    const amp = this.shakeStrength * Math.min(1, this.shakeTime * 5);
    return {
      x: (Math.random() - 0.5) * 2 * amp,
      y: (Math.random() - 0.5) * 2 * amp,
    };
  }

  draw(ctx, width, height) {
    ctx.save();
    for (const p of this.particles) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.kind === 'spark') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'droplet') {
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * 0.72, p.size * 1.25, Math.atan2(p.vy, p.vx) - Math.PI * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'confetti') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + p.life * 1.15), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const f of this.floaters) {
      const alpha = Math.max(0, 1 - Math.pow(f.life / f.maxLife, 1.8));
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${f.fontSize}px ${FONT_SERIF}`;
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = 'rgba(255, 252, 245, 0.92)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }

    if (this.flashAlpha > 0.01) {
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillStyle = this.flashColor;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.restore();
  }
}

exports.EffectsManager = EffectsManager;
  },
  "main.js": function(exports, __require) {
/**
 * 《一刀见青》主循环与交互入口（微信小游戏 / 抖音小游戏 / 浏览器单文件共用）
 */
const { DESIGN } = __require("config/constants.js");
const { GameEngine, PHASES } = __require("core/gameEngine.js");
const { PlatformBridge } = __require("platform/platformBridge.js");
const { SoundEngine } = __require("audio/soundEngine.js");
const { AssetLoader } = __require("render/assetLoader.js");
const { DanmakuManager } = __require("render/danmaku.js");
const { StoneRenderer } = __require("render/stoneRenderer.js");
const { UIRenderer, WORKBENCH_RECT } = __require("render/uiRenderer.js");
const { EffectsManager } = __require("render/particles.js");

function bootstrapGame({ existingCanvas = null, skipSplash = false } = {}) {
  const bridge = new PlatformBridge();
  const { ctx } = bridge.initCanvas(existingCanvas);
  const assets = new AssetLoader(bridge);
  assets.preloadAll();

  const engine = new GameEngine({ skipSplash });
  const sound = new SoundEngine();
  const danmaku = new DanmakuManager();
  const stoneRenderer = new StoneRenderer(bridge);
  const uiRenderer = new UIRenderer(bridge, stoneRenderer, assets);
  const effects = new EffectsManager();

  const viewState = {
    timeSec: 0,
    muted: false,
    flashlightPos: null,
    isFlashlightDown: false,
    isGrinding: false,
    lastGrindPt: null,
    isSawDragging: false,
    sawLine: null,
    isWashDragging: false,
    lastWashPt: null,
    washSoundPlayed: false,
    splitAnim: 1,
    sealSoundPlayed: false,
    carveRevealAnim: 1,
    lastMasterQuote: '',
    lastAchBannerId: null,
  };

  let currentHits = [];
  let lastFrameMs = Date.now();
  let running = true;

  function resetDragState() {
    viewState.flashlightPos = null;
    viewState.isFlashlightDown = false;
    viewState.isGrinding = false;
    viewState.lastGrindPt = null;
    viewState.isSawDragging = false;
    viewState.sawLine = null;
    viewState.isWashDragging = false;
    viewState.lastWashPt = null;
    viewState.washSoundPlayed = false;
  }

  function syncActiveStoneView() {
    const stone = engine.state.activeStone;
    if (stone) {
      stoneRenderer.syncWindowMask(stone);
      viewState.splitAnim = stone.cutData ? 1 : 0;
      viewState.sealSoundPlayed = Boolean(stone.cutData && stone.cutRevealed);
      viewState.carveRevealAnim = stone.carvedItem ? 1 : 0;
      viewState.lastMasterQuote = stone.master.quotes.intro || '';
    }
  }

  // 监听前后台切换自动暂停/恢复古琴 BGM
  bridge.onVisibilityChange((visible) => {
    if (visible) {
      sound.resumeBgm();
      if (!viewState.muted && !sound._bgmActive) {
        sound.startBgm();
      }
    } else {
      sound.pauseBgm();
    }
  });

  // 触发全局原生首次手势音频解锁（iOS WKWebView pointerdown/touchstart）
  if (typeof window !== 'undefined') {
    const unlockAudio = () => {
      if (!viewState.muted) {
        sound.ensureContext();
        if (!sound._bgmActive) sound.startBgm();
      }
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
  }

  // 注册分享内容提供器
  bridge.setShareProvider(() => {
    const stone = engine.state.activeStone;
    if (stone && stone.carvedItem) {
      const item = stone.carvedItem;
      return {
        title: `我切出【${item.speciesName}${item.colorName}】雕成${item.carvingName}（估价 ¥${Math.round(item.value).toLocaleString('en-US')}）！原石码 ${stone.seedCode}，来品鉴同一块原石！`,
        query: `seed=${stone.seedCode}`,
      };
    }
    if (stone && stone.cutData && stone.cutRevealed) {
      const cut = stone.cutData;
      const topOffer = engine.state.currentOffers[0];
      const saleVal = topOffer ? topOffer.price : cut.finalValue;
      const profit = saleVal - (stone.purchasePrice || stone.currentPrice || 0);
      const verdictText = stone.isFakeCrust
        ? '一刀见素·贴皮砖头料'
        : `${cut.verdictTitle}·${stone.species.name}${stone.jadeColor.name}`;
      const profitText = profit >= 0
        ? `溢价 +¥${Math.round(profit).toLocaleString('en-US')}`
        : `折价 -¥${Math.abs(Math.round(profit)).toLocaleString('en-US')}`;
      return {
        title: `我一刀切出【${verdictText}】（${profitText}）！原石码 ${stone.seedCode}，来品鉴同一块原石！`,
        query: `seed=${stone.seedCode}`,
      };
    }
    if (stone && stone.seedCode) {
      return {
        title: `我在瑞丽玉市挑中一块【${stone.quarry.name}】生料，原石码 ${stone.seedCode}，来比比谁切得更好！`,
        query: `seed=${stone.seedCode}`,
      };
    }
    const best = engine.state.career?.bestStoneSummary;
    if (best && best.seedCode && best.profit > 0) {
      return {
        title: `我在《一刀见青》曾切出【${best.speciesName}${best.colorName}】单刀溢价 +¥${Math.round(best.profit).toLocaleString('en-US')}！原石码 ${best.seedCode}，来挑战吗？`,
        query: `seed=${best.seedCode}`,
      };
    }
    const latest = engine.state.career?.history?.[0];
    if (latest && latest.seedCode) {
      const deltaText = latest.profit >= 0
        ? `溢价 +¥${Math.round(latest.profit).toLocaleString('en-US')}`
        : `折价 -¥${Math.abs(Math.round(latest.profit)).toLocaleString('en-US')}`;
      return {
        title: `刚在《一刀见青》切完【${latest.quarryName}·${latest.resultLabel}】（${deltaText}）！原石码 ${latest.seedCode}，来切同款！`,
        query: `seed=${latest.seedCode}`,
      };
    }
    return {
      title: '明灯识翠！来《一刀见青》打灯开窗切翡翠，试试你的掌眼功力！',
      query: '',
    };
  });

  function toStoneNorm(pt) {
    return {
      nx: (pt.x - WORKBENCH_RECT.cx) / WORKBENCH_RECT.radius,
      ny: (pt.y - WORKBENCH_RECT.cy) / WORKBENCH_RECT.radius,
    };
  }

  function isInsideTray(pt) {
    return (
      pt.x >= WORKBENCH_RECT.trayX &&
      pt.x <= WORKBENCH_RECT.trayX + WORKBENCH_RECT.trayW &&
      pt.y >= WORKBENCH_RECT.trayY &&
      pt.y <= WORKBENCH_RECT.trayY + WORKBENCH_RECT.trayH
    );
  }

  /** 启动油锯推进动画阶段（SAW_ANIM ≈ 1.15s -> WATER_WASH 泼清水揭晓 -> CUT_RESULT） */
  function startSawAnimation(p1, p2) {
    const stone = engine.state.activeStone;
    const cut = engine.beginSawCut(p1, p2);
    if (!cut || !stone) return;

    viewState.sawLine = null;
    viewState.isSawDragging = false;
    viewState.washSoundPlayed = false;
    viewState.splitAnim = 0.05;
    viewState.sealSoundPlayed = false;

    sound.playSawMotorTick(0);
    bridge.vibrate('light');
    danmaku.emitEvent('saw_cutting', { count: 2, cooldownMs: 0, clearPrev: true, immediate: true });
  }

  /** 清水冲粉完成，正式揭晓翡翠真容与全屏高潮反馈 */
  function onWaterRevealComplete(stone, cut) {
    if (!stone || !cut) return;
    const wb = WORKBENCH_RECT;
    viewState.splitAnim = 0.08;
    viewState.sealSoundPlayed = false;
    viewState.isWashDragging = false;
    viewState.washSoundPlayed = false;

    bridge.stopHighlightRecord();

    if (cut.verdictGrade === 'JACKPOT' || cut.verdictGrade === 'BIG_WIN') {
      bridge.vibrate('heavy');
      effects.triggerHitStop(28);
      effects.triggerShake(11, 0.36);
      effects.triggerFlash('#C8FFE2', 0.46);
      effects.spawnCelebration(wb.cx, wb.cy - 20, stone.jadeColor.base);
      effects.spawnFloater(wb.cx, wb.cy - 70, `${cut.verdictTitle}！`, '#C2392B', 24);
      danmaku.emitEvent('reveal_jackpot', { count: 3, cooldownMs: 0, clearPrev: true, immediate: true });
    } else if (cut.verdictGrade === 'WIN') {
      bridge.vibrate('medium');
      effects.triggerFlash('#FFFDF2', 0.28);
      effects.spawnFloater(wb.cx, wb.cy - 60, cut.verdictTitle, '#0E8E57', 20);
      danmaku.emitEvent('reveal_win', { count: 2, cooldownMs: 0, clearPrev: true, immediate: true });
    } else {
      bridge.vibrate('medium');
      effects.triggerShake(6, 0.22);
      effects.triggerFlash('#D6D2C9', 0.32);
      effects.spawnFloater(wb.cx, wb.cy - 60, cut.verdictTitle, '#6B6A64', 19);
      danmaku.emitEvent('reveal_flop', { count: 3, cooldownMs: 0, clearPrev: true, immediate: true });
    }
  }

  async function handleAllowancePlacement(placement, extraPayload = null) {
    const labels = {
      xray_full_scan: '神光全透视 · 照穿原石玉心与手镯位',
      extra_haggle_chance: '请老友说情 · 挽回货主再降 12%',
      regret_blade_undo: '悔刀复原 · 退回开窗态重新抉择',
      master_instant_carve: '玉雕大师妙手 · 免工费精雕上品',
      pawnshop_rescue: '典当行无息周转金 · 工坊应急',
      collector_double_bid: '邀神秘藏家进场 · 全场估价跃升 +35%',
    };
    let granted = false;
    if ((engine.state.artisanTokens || 0) > 0) {
      engine.state.artisanTokens -= 1;
      engine.persist();
      granted = true;
    } else {
      sound.pauseBgm();
      let res;
      try {
        res = await bridge.requestArtisanAllowance(placement, labels[placement] || '工坊静心研玉');
      } finally {
        sound.resumeBgm();
      }
      if (res.busy) return;
      if (!res.granted) {
        if (res.mode !== 'interrupted') {
          engine.showToast('已取消本次工坊蓄能', 'info');
        }
        return;
      }
      granted = true;
    }
    if (!granted) return;

    if (placement === 'master_instant_carve' && extraPayload) {
      const r = engine.craftCarving(extraPayload, { masterFree: true });
      if (r.ok) {
        viewState.carveRevealAnim = 0;
        sound.playJadeVerdict('BIG_WIN');
        effects.spawnCelebration(DESIGN.width * 0.5, 290, engine.state.activeStone?.jadeColor.base);
      }
      return;
    }

    const grant = engine.grantAdReward(placement);
    if (grant.ok) {
      sound.playCoins();
      if (placement === 'regret_blade_undo' && engine.state.activeStone) {
        stoneRenderer.syncWindowMask(engine.state.activeStone);
      }
      if (placement === 'collector_double_bid') {
        danmaku.emitEvent('buyer_bid', { count: 2, cooldownMs: 0 });
      }
      if (placement === 'extra_haggle_chance' && engine.state.activeStone) {
        viewState.lastMasterQuote = '看在老友面子上，这口价让给你了！';
      }
    }
  }

  async function handleHitAction(hit) {
    sound.playClick();
    switch (hit.id) {
      case 'cancel_ad':
        bridge.cancelAllowanceOverlay();
        break;
      case 'toggle_mute':
        viewState.muted = sound.toggleMute();
        break;
      case 'open_modal':
        engine.setModal(hit.payload);
        break;
      case 'compendium_page':
        engine.setCompendiumPage(hit.payload);
        break;
      case 'close_modal':
        engine.setModal(null);
        break;
      case 'accept_privacy':
        engine.acceptPrivacy();
        break;
      case 'go_title':
        resetDragState();
        danmaku.clear();
        engine.goToTitle();
        break;
      case 'exit_challenge':
        resetDragState();
        danmaku.clear();
        engine.exitSeedChallenge();
        syncActiveStoneView();
        break;
      case 'new_game':
        resetDragState();
        danmaku.clear();
        engine.startNewGame();
        break;
      case 'continue_game':
        resetDragState();
        danmaku.clear();
        engine.continueSavedGame();
        syncActiveStoneView();
        break;
      case 'enter_seed': {
        const code = await bridge.promptSeedInput('');
        if (code && code.trim()) {
          const r = engine.loadSeedChallenge(code);
          if (r.ok) {
            resetDragState();
            danmaku.clear();
            danmaku.emitEvent('grind_start', { count: 1, cooldownMs: 0 });
            viewState.splitAnim = 0;
            viewState.sealSoundPlayed = false;
            stoneRenderer.syncWindowMask(r.stone);
            bridge.startHighlightRecord();
          }
        }
        break;
      }
      case 'daily_craft_gift':
      case 'sidebar_gift': {
        const g = engine.grantAdReward('daily_craft_gift');
        if (g.ok) {
          sound.playCoins();
          effects.spawnCelebration(DESIGN.width * 0.5, 420, '#E5BE6C');
        }
        break;
      }
      case 'select_stone': {
        const ok = engine.selectMarketStone(hit.payload);
        if (ok) {
          viewState.flashlightPos = null;
          viewState.lastMasterQuote = engine.state.activeStone?.master.quotes.intro || '';
          stoneRenderer.syncWindowMask(engine.state.activeStone);
        }
        break;
      }
      case 'skip_round':
        engine.skipMarketRound();
        break;
      case 'back_market':
        viewState.flashlightPos = null;
        engine.backToMarket();
        break;
      case 'haggle': {
        const res = engine.haggleActiveStone(hit.payload);
        if (res.ok) {
          viewState.lastMasterQuote = res.dialogue || '';
          sound.playHaggle(res.accepted);
          if (!res.accepted) effects.triggerShake(4, 0.16);
        }
        break;
      }
      case 'buy_stone': {
        const res = engine.buyActiveStone();
        if (res.ok) {
          sound.playCoins();
          danmaku.clear();
          danmaku.emitEvent('grind_start', { count: 1, cooldownMs: 0 });
          stoneRenderer.syncWindowMask(res.stone);
          bridge.startHighlightRecord();
          effects.spawnFloater(DESIGN.width * 0.5, 92, `-¥${Math.round(res.stone.purchasePrice).toLocaleString('en-US')}`, '#C2392B', 18);
        }
        break;
      }
      case 'sell_window': {
        const res = engine.sellStoneToBuyer(0);
        if (res.ok) {
          sound.playCoins();
          danmaku.clear();
          bridge.stopHighlightRecord();
          syncActiveStoneView();
          effects.spawnFloater(DESIGN.width * 0.5, 280, `+¥${res.salePrice.toLocaleString()}`, '#0E8E57', 22);
        }
        break;
      }
      case 'enter_saw':
        viewState.sawLine = null;
        engine.enterSawPhase();
        break;
      case 'back_grind':
        viewState.sawLine = null;
        engine.backToGrindPhase();
        break;
      case 'quick_cut':
        startSawAnimation({ x: -0.96, y: -0.24 }, { x: 0.96, y: 0.24 });
        break;
      case 'splash_water': {
        const ok = engine.triggerWaterWash();
        if (ok) {
          viewState.washSoundPlayed = true;
          sound.playWaterSplash();
          bridge.vibrate('medium');
          effects.spawnWaterSplash(WORKBENCH_RECT.cx, WORKBENCH_RECT.cy - 20, WORKBENCH_RECT.radius, 1.45);
        }
        break;
      }
      case 'sell_cut': {
        const res = engine.sellStoneToBuyer(0);
        if (res.ok) {
          sound.playCoins();
          danmaku.clear();
          syncActiveStoneView();
          effects.spawnFloater(DESIGN.width * 0.5, 280, `+¥${res.salePrice.toLocaleString()}`, '#0E8E57', 22);
        }
        break;
      }
      case 'enter_carve':
        danmaku.clear();
        engine.enterCarvingPhase();
        break;
      case 'back_cut_result':
        engine.backToCutResult();
        break;
      case 'craft_carving': {
        const res = engine.craftCarving(hit.payload, { masterFree: false });
        if (res.ok) {
          viewState.carveRevealAnim = 0;
          sound.playJadeVerdict('BIG_WIN');
          effects.spawnCelebration(DESIGN.width * 0.5, 290, engine.state.activeStone?.jadeColor.base);
        }
        break;
      }
      case 'ad_master_carve':
        await handleAllowancePlacement('master_instant_carve', hit.payload);
        break;
      case 'sell_carved': {
        const res = engine.sellCarvedItem();
        if (res.ok) {
          sound.playCoins();
          syncActiveStoneView();
          effects.spawnFloater(DESIGN.width * 0.5, 280, `+¥${res.value.toLocaleString()}`, '#0E8E57', 22);
        }
        break;
      }
      case 'keep_on_shelf': {
        const res = engine.keepCarvedOnShelf();
        if (res.ok) {
          sound.playJadeVerdict('WIN');
        }
        break;
      }
      case 'pawn_shelf': {
        const res = engine.pawnShelfItem(hit.payload);
        if (res.ok) {
          sound.playCoins();
        }
        break;
      }
      case 'pay_rent': {
        const res = engine.payRent();
        if (res.ok) {
          sound.playSealStamp();
          sound.playJadeVerdict(res.victory ? 'JACKPOT' : 'WIN');
          effects.spawnCelebration(DESIGN.width * 0.5, 260, '#C2392B');
        }
        break;
      }
      case 'enter_endless':
        engine.enterEndlessMode();
        break;
      case 'declare_bankrupt':
        engine.declareBankruptcy();
        break;
      case 'ad_action':
        await handleAllowancePlacement(hit.payload);
        break;
      case 'share_challenge': {
        const stone = engine.state.activeStone;
        const cut = stone?.cutData;
        if (stone && cut) {
          const verdictDesc = stone.isFakeCrust
            ? '一刀见素·贴皮砖头料'
            : `${cut.verdictTitle}·${stone.species.name}${stone.jadeColor.name}`;
          const r = await bridge.shareStoneChallenge(stone, verdictDesc);
          if (r.copied) {
            engine.showToast(`已复制挑战文案与原石码 ${stone.seedCode}！快发给好友！`, 'good');
          } else {
            engine.showToast(`原石挑战码：${stone.seedCode}，发给好友即可品鉴同一块原石！`, 'good');
          }
        }
        break;
      }
      default:
        break;
    }
  }

  function findHit(pt) {
    for (let i = currentHits.length - 1; i >= 0; i--) {
      const h = currentHits[i];
      if (pt.x >= h.x && pt.x <= h.x + h.w && pt.y >= h.y && pt.y <= h.y + h.h) {
        return h;
      }
    }
    return null;
  }

  function applyGrindAtPoint(pt) {
    const stone = engine.state.activeStone;
    if (!stone) return;
    const { nx, ny } = toStoneNorm(pt);
    if (nx * nx + ny * ny > 1.08) return;
    const hadOffers = engine.state.currentOffers.length > 0;
    const res = engine.grindAt(nx, ny, 0.12);
    stoneRenderer.carveWindowVisual(stone, nx, ny, 0.12);
    if (res.revealed > 0) {
      sound.playGrindBurst();
      bridge.vibrate('light');
      const analysis = res.analysis || {};
      const hitGreen = (analysis.visibleGreen || 0) > 0.35;
      effects.spawnGrindSparks(pt.x, pt.y, hitGreen, stone.jadeColor.base);

      if (analysis.looksFakeExposed) {
        danmaku.emitEvent('window_fake', { count: 2, cooldownMs: 2600 });
      } else if (analysis.windowShowsGreen) {
        danmaku.emitEvent('window_green', { count: 2, cooldownMs: 2400 });
      } else if ((analysis.visibleCrack || 0) > 0.14) {
        danmaku.emitEvent('window_crack', { count: 1, cooldownMs: 2600 });
      } else if ((analysis.visibleTrans || 0) > 0.64) {
        danmaku.emitEvent('window_ice', { count: 1, cooldownMs: 2400 });
      } else if (!hadOffers && engine.state.currentOffers.length > 0) {
        danmaku.emitEvent('buyer_bid', { count: 1, cooldownMs: 2000 });
      }
    }
  }

  /** 沿拖拽轨迹插值连续打磨，避免快速划屏出现断层圆点 */
  function applyGrindSegment(fromPt, toPt) {
    if (!fromPt) {
      applyGrindAtPoint(toPt);
      return;
    }
    const dist = Math.hypot(toPt.x - fromPt.x, toPt.y - fromPt.y);
    const steps = Math.max(1, Math.min(18, Math.ceil(dist / 7)));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      applyGrindAtPoint({
        x: fromPt.x + (toPt.x - fromPt.x) * t,
        y: fromPt.y + (toPt.y - fromPt.y) * t,
      });
    }
  }

  bridge.bindInput({
    onDown(pt) {
      // 首次用户交互自动唤醒温润国风古琴背景乐
      if (!viewState.muted) {
        sound.startBgm();
      }

      // 按钮优先命中（含弹窗/广告浮层）
      const hit = findHit(pt);
      if (hit) {
        handleHitAction(hit);
        return;
      }

      if (engine.state.modal || bridge.allowanceOverlay) return;

      const phase = engine.state.phase;
      if (phase === PHASES.INSPECT_BUY && isInsideTray(pt)) {
        viewState.isFlashlightDown = true;
        const { nx, ny } = toStoneNorm(pt);
        viewState.flashlightPos = { nx, ny };
        sound.playFlashlightClick();
        engine.useFlashlight(nx, ny, 0);
      } else if (phase === PHASES.WORKBENCH_GRIND && isInsideTray(pt)) {
        viewState.isGrinding = true;
        viewState.lastGrindPt = pt;
        applyGrindAtPoint(pt);
      } else if (phase === PHASES.WORKBENCH_SAW && isInsideTray(pt)) {
        viewState.isSawDragging = true;
        const { nx, ny } = toStoneNorm(pt);
        viewState.sawLine = { p1: { x: nx, y: ny }, p2: { x: nx, y: ny } };
      } else if (phase === PHASES.WATER_WASH && isInsideTray(pt)) {
        if (engine.state.isWashing) return;
        viewState.isWashDragging = true;
        viewState.lastWashPt = pt;
        if (!viewState.washSoundPlayed) {
          viewState.washSoundPlayed = true;
          sound.playWaterSplash();
        }
        effects.spawnWaterSplash(pt.x, pt.y, 40, 0.7);
        const r = engine.scrubWaterWash(0.10);
        if (r.done) {
          onWaterRevealComplete(engine.state.activeStone, r.cutData);
        }
      }
    },

    onMove(pt) {
      if (engine.state.modal || bridge.allowanceOverlay) return;
      const phase = engine.state.phase;
      if (phase === PHASES.INSPECT_BUY && viewState.isFlashlightDown && isInsideTray(pt)) {
        const { nx, ny } = toStoneNorm(pt);
        viewState.flashlightPos = { nx, ny };
        engine.useFlashlight(nx, ny, 0);
      } else if (phase === PHASES.WORKBENCH_GRIND && viewState.isGrinding) {
        if (isInsideTray(pt)) {
          applyGrindSegment(viewState.lastGrindPt, pt);
          viewState.lastGrindPt = pt;
        } else {
          // 移出石盘时断开轨迹插值，防止再次移入拉出直线划痕
          viewState.lastGrindPt = null;
        }
      } else if (phase === PHASES.WORKBENCH_SAW && viewState.isSawDragging) {
        const { nx, ny } = toStoneNorm(pt);
        if (viewState.sawLine) {
          viewState.sawLine.p2 = {
            x: Math.max(-1.05, Math.min(1.05, nx)),
            y: Math.max(-1.05, Math.min(1.05, ny)),
          };
        }
      } else if (phase === PHASES.WATER_WASH && viewState.isWashDragging && isInsideTray(pt)) {
        if (engine.state.isWashing) return;
        const prev = viewState.lastWashPt || pt;
        const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
        if (dist >= 8) {
          viewState.lastWashPt = pt;
          effects.spawnWaterSplash(pt.x, pt.y, 32, 0.45);
          const r = engine.scrubWaterWash(Math.min(0.16, dist / 240));
          if (r.done) {
            onWaterRevealComplete(engine.state.activeStone, r.cutData);
          }
        }
      }
    },

    onUp() {
      viewState.isFlashlightDown = false;
      viewState.isGrinding = false;
      viewState.lastGrindPt = null;
      viewState.isWashDragging = false;
      viewState.lastWashPt = null;
      if (viewState.isSawDragging) {
        viewState.isSawDragging = false;
        if (engine.state.phase === PHASES.WORKBENCH_SAW && viewState.sawLine) {
          const { p1, p2 } = viewState.sawLine;
          const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
          if (dist >= 0.28) {
            startSawAnimation(p1, p2);
          } else {
            viewState.sawLine = null;
            engine.showToast('划线太短，请从原石一侧划穿至另一侧！', 'warn');
          }
        }
      }
    },
  });

  function frame() {
    if (!running) return;
    const now = Date.now();
    const dtMs = Math.min(50, Math.max(4, now - lastFrameMs));
    const dtSec = dtMs / 1000;
    lastFrameMs = now;
    viewState.timeSec += dtSec;

    // 1. 驱动首屏计时、工坊蓄能倒计时、成就横幅与实时弹幕
    engine.tickSplash(dtMs);
    bridge.tickAllowanceOverlay(dtMs);
    engine.tickAchievementBanner(now);
    danmaku.update(dtSec);

    if (engine.state.achievementBanner && engine.state.achievementBanner.id !== viewState.lastAchBannerId) {
      viewState.lastAchBannerId = engine.state.achievementBanner.id;
      sound.playAchievementUnlock();
    }

    // 挑战码自动加载
    if (engine.state.phase !== PHASES.SPLASH && bridge.launchSeedCode) {
      const seedCode = bridge.launchSeedCode;
      bridge.launchSeedCode = null;
      const r = engine.loadSeedChallenge(seedCode);
      if (r.ok) {
        if (bridge.allowanceOverlay) bridge.cancelAllowanceOverlay('interrupted');
        resetDragState();
        danmaku.clear();
        danmaku.emitEvent('grind_start', { count: 1, cooldownMs: 0 });
        viewState.splitAnim = 0;
        viewState.sealSoundPlayed = false;
        stoneRenderer.syncWindowMask(r.stone);
      }
    }

    // 手电按住时持续消耗电量并刷新光照
    if (viewState.isFlashlightDown && engine.state.phase === PHASES.INSPECT_BUY && viewState.flashlightPos) {
      engine.useFlashlight(viewState.flashlightPos.nx, viewState.flashlightPos.ny, dtSec);
    }

    // 油锯推进切割动画（SAW_ANIM ≈ 1.15s：持续火星流 + 油锯轰鸣 + 锯穿分瓣进入 WATER_WASH）
    if (engine.state.phase === PHASES.SAW_ANIM && engine.state.activeStone?.cutData) {
      const wb = WORKBENCH_RECT;
      const cut = engine.state.activeStone.cutData;
      const p = engine.state.sawProgress || 0;
      const eased = p < 0.72 ? (p / 0.72) * 0.76 : 0.76 + Math.pow((p - 0.72) / 0.28, 1.35) * 0.24;
      const x1 = wb.cx + cut.p1.x * wb.radius;
      const y1 = wb.cy + cut.p1.y * wb.radius;
      const x2 = wb.cx + cut.p2.x * wb.radius;
      const y2 = wb.cy + cut.p2.y * wb.radius;
      const curX = x1 + (x2 - x1) * eased;
      const curY = y1 + (y2 - y1) * eased;
      const angle = Math.atan2(y2 - y1, x2 - x1);

      effects.spawnSawStream(curX, curY, angle);
      effects.triggerShake(2.6, 0.08);
      sound.playSawMotorTick(p);

      const sawRes = engine.tickSawAnim(dtSec);
      if (sawRes.done) {
        sound.playSawSlice();
        bridge.vibrate('heavy');
        effects.triggerHitStop(30);
        effects.triggerShake(8.5, 0.28);
        effects.triggerFlash('#FFFDF2', 0.36);
        effects.spawnSawBurst(x1, y1, x2, y2, '#FFE699');
        danmaku.emitEvent('water_waiting', { count: 2, cooldownMs: 0, clearPrev: true, immediate: true });
      }
    }

    // 泼清水冲粉动画（WATER_WASH ≈ 0.65s：水波扫过两瓣明料实时消粉并正式揭晓）
    if (engine.state.phase === PHASES.WATER_WASH && engine.state.isWashing) {
      const wb = WORKBENCH_RECT;
      const wp = engine.state.washProgress || 0;
      const waveY = wb.cy + (-wb.radius * 1.2 + wp * wb.radius * 2.5);
      effects.spawnWaterSplash(wb.cx, waveY, wb.radius * 0.85, 0.35);

      const washRes = engine.tickWaterWash(dtSec);
      if (washRes.done) {
        onWaterRevealComplete(engine.state.activeStone, washRes.cutData);
      }
    }

    // 切石两瓣展开动效与朱砂印砸落音效
    if (engine.state.phase === PHASES.CUT_RESULT && viewState.splitAnim < 1) {
      viewState.splitAnim = Math.min(1, viewState.splitAnim + dtSec * 1.85);
      if (!viewState.sealSoundPlayed && viewState.splitAnim >= 0.44) {
        viewState.sealSoundPlayed = true;
        sound.playSealStamp();
        const grade = engine.state.activeStone?.cutData?.verdictGrade || 'EVEN';
        sound.playJadeVerdict(grade);
      }
    }

    // 巧雕丝绒锦盒启盖揭幕动效（≈ 0.65s）
    if (engine.state.phase === PHASES.CARVE_SHOWCASE && viewState.carveRevealAnim < 1) {
      viewState.carveRevealAnim = Math.min(1, viewState.carveRevealAnim + dtSec / 0.65);
    }

    // 定期清理离屏石块缓存控制内存
    if (stoneRenderer.cache.size > 8) {
      const keep = new Set(engine.state.marketStones.map((s) => s.id));
      if (engine.state.activeStone) keep.add(engine.state.activeStone.id);
      stoneRenderer.clearUnused(keep);
    }

    const inHitStop = effects.update(dtSec);

    // 2. 渲染整帧
    if (ctx) {
      const { dpr, scale, offsetX, offsetY, viewW, viewH } = bridge;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#1B1410';
      ctx.fillRect(0, 0, viewW, viewH);

      const shake = inHitStop ? { x: 0, y: 0 } : effects.getShakeOffset();
      ctx.save();
      ctx.translate(offsetX + shake.x * scale, offsetY + shake.y * scale);
      ctx.scale(scale, scale);

      currentHits = uiRenderer.render(ctx, engine, viewState, danmaku);
      effects.draw(ctx, DESIGN.width, DESIGN.height);
      ctx.restore();
    }

    const raf = typeof requestAnimationFrame === 'function'
      ? requestAnimationFrame
      : (cb) => setTimeout(cb, 16);
    raf(frame);
  }

  frame();

  const app = {
    engine,
    bridge,
    sound,
    assets,
    danmaku,
    stoneRenderer,
    effects,
    viewState,
    stop() {
      running = false;
      sound.stopBgm();
    },
    getHits() { return currentHits; },
  };

  if (typeof window !== 'undefined') {
    window.__YIDAO_APP__ = app;
  }
  return app;
}

// 自动在浏览器与 iOS Capacitor WKWebView 环境中启动（Node 单元测试导入时不自动执行）
if (typeof window !== 'undefined') {
  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => bootstrapGame({ skipSplash: true }));
  } else {
    bootstrapGame({ skipSplash: true });
  }
}

exports.bootstrapGame = bootstrapGame;
  }
};
const __cache = {};
function __require(id) {
  if (__cache[id]) return __cache[id].exports;
  const fn = __factories[id];
  if (!fn) throw new Error('Module not found: ' + id);
  const mod = { exports: {} };
  __cache[id] = mod;
  fn(mod.exports, __require);
  return mod.exports;
}
__require("main.js");
})();
