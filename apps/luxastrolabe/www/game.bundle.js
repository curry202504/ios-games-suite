/* AUTO-GENERATED BUNDLE — Source lives in src/ */
(function () {
'use strict';

// ===== src/engine/catalog.js =====

/**
 * 《琉璃星盘 · 折光秘典》(LUX ASTROLABE) — Complete Game Catalog
 * Defines all 7 Optical Relics (Tier I–III), 8 Celestial Laws, Board Polar Geometry,
 * and 10 handcrafted escalating Star Trials (+ Boss Eclipses & Endless Mode).
 */

const BOARD = {
  // Optical chamber centered at (0, 0), calibrated to exact inner rim of astrolabe_ring.png!
  RADIUS: 206,         // Exact inner wall of antique brass bezel
  BEZEL_OUTER_R: 324,  // Outer rim radius of sculpted brass bezel
  OUTER_RING_R: 200,   // Emitter rail along inner brass bezel
  MID_RING_R: 144,     // Rotatable Middle Astrolabe Ring (12 magnetic sockets!)
  INNER_RING_R: 74,    // Inner Core Ring (6 magnetic sockets!)
  EMITTER_R: 206,      // Sun Emitter seated flush in South bezel notch
};

function degToRad(d) {
  return (d * Math.PI) / 180;
}

/**
 * Generates the sacred polar astrolabe sockets:
 * - Center socket (id: 'C0')
 * - Inner ring: 6 sockets every 60 deg (ids: 'I0'..'I5')
 * - Middle rotatable ring: 12 sockets every 30 deg (ids: 'M0'..'M11')
 */
function buildSockets(midRingAngleDeg = 0) {
  const sockets = [];
  sockets.push({
    id: 'C0',
    ring: 'center',
    index: 0,
    baseAngleDeg: 0,
    radius: 0,
    x: 0,
    y: 0,
  });

  for (let i = 0; i < 6; i++) {
    const deg = i * 60 - 90;
    const rad = (deg * Math.PI) / 180;
    sockets.push({
      id: `I${i}`,
      ring: 'inner',
      index: i,
      baseAngleDeg: deg,
      radius: BOARD.INNER_RING_R,
      x: Math.cos(rad) * BOARD.INNER_RING_R,
      y: Math.sin(rad) * BOARD.INNER_RING_R,
    });
  }

  for (let i = 0; i < 12; i++) {
    const deg = i * 30 - 90 + midRingAngleDeg;
    const rad = (deg * Math.PI) / 180;
    sockets.push({
      id: `M${i}`,
      ring: 'middle',
      index: i,
      baseAngleDeg: i * 30 - 90,
      radius: BOARD.MID_RING_R,
      x: Math.cos(rad) * BOARD.MID_RING_R,
      y: Math.sin(rad) * BOARD.MID_RING_R,
    });
  }
  return sockets;
}

const RELIC_DEFS = {
  mirror: {
    id: 'mirror',
    name: '鎏金折光镜',
    enName: 'Gilded Mirror',
    sprite: 'relic_mirror',
    rotatable: true,
    accent: '#f5d27b',
    tag: '精准反射 · 增幅',
    shortRule: '镜面精准反射光束，每次折射倍增星辉',
    // Mirror segment half-length & multiplier per tier (I, II, III)
    tierStats: [
      { mult: 1.35, halfLen: 30, extraBonus: 15, desc: '反射光束并使其星辉 ×1.35 (+15)' },
      { mult: 1.65, halfLen: 34, extraBonus: 35, desc: '【精工】反射光束并使其星辉 ×1.65 (+35)，镜面加宽' },
      { mult: 2.10, halfLen: 38, extraBonus: 70, desc: '【天工】反射光束并使其星辉 ×2.10 (+70)，宽幅天工镜面' },
    ],
    cost: 40,
  },
  prism: {
    id: 'prism',
    name: '三棱分光琉璃',
    enName: 'Tri-Splitter Prism',
    sprite: 'relic_prism',
    rotatable: true,
    accent: '#6ae3ff',
    tag: '三色分光 · 虹鸣',
    shortRule: '将一束光折射分裂为红/金/青三道彩虹光束',
    tierStats: [
      { mult: 0.72, spreadDeg: 32, rays: 3, desc: '分裂为 3 道彩虹光束 (±32°)，每束继承 72% 星辉' },
      { mult: 0.92, spreadDeg: 30, rays: 3, desc: '【精工】分裂为 3 道彩虹光束，每束继承 92% 星辉' },
      { mult: 1.15, spreadDeg: 28, rays: 3, desc: '【天工】分裂为 3 道强化虹光，每束反增 115% 星辉！' },
    ],
    cost: 65,
  },
  crucible: {
    id: 'crucible',
    name: '炼金聚光炉',
    enName: 'Alchemy Crucible',
    sprite: 'relic_crucible',
    rotatable: false,
    accent: '#4bf2a1',
    tag: '高倍聚能 · 驻波',
    shortRule: '光束穿透即大幅增幅；同回合重复穿越触发驻波暴击！',
    tierStats: [
      { mult: 2.15, standingMult: 1.45, radius: 24, desc: '光束穿透后星辉 ×2.15；重复穿越额外 ×1.45 驻波共振' },
      { mult: 2.85, standingMult: 1.65, radius: 26, desc: '【精工】穿透星辉 ×2.85；重复穿越额外 ×1.65 驻波共振' },
      { mult: 3.80, standingMult: 1.95, radius: 28, desc: '【天工】穿透星辉 ×3.80；重复穿越触发近倍驻波爆裂！' },
    ],
    cost: 65,
  },
  bell: {
    id: 'bell',
    name: '月银共鸣风铃',
    enName: 'Lunar Resonance Bell',
    sprite: 'relic_bell',
    rotatable: false,
    accent: '#c8e4ff',
    tag: '声波扩散 · 充能',
    shortRule: '光束掠过即敲响清越音波，直接充能周边所有圣杯与晶柱',
    tierStats: [
      { bonus: 95, shockRadius: 118, radius: 23, desc: '光束掠过 +95 基础星辉，并向半径 118 内圣杯辐射 65% 音波能量' },
      { bonus: 165, shockRadius: 142, radius: 25, desc: '【精工】+165 基础星辉，向半径 142 内辐射 85% 音波能量' },
      { bonus: 260, shockRadius: 170, radius: 27, desc: '【天工】+260 基础星辉，全盘范围辐射 110% 谐振音波！' },
    ],
    cost: 55,
  },
  gravity: {
    id: 'gravity',
    name: '黑曜星渊珠',
    enName: 'Obsidian Gravity Well',
    sprite: 'relic_gravity',
    rotatable: false,
    accent: '#b784ff',
    tag: '引力折弯 · 绕障',
    shortRule: '真实引力透镜弯曲光轨，绕开蚀月障壁并弹弓加速！',
    tierStats: [
      { strength: 3400, influenceR: 116, slingshotMult: 1.55, radius: 21, desc: '引力场折弯过境光束绕过障壁，弹弓加速星辉 ×1.55' },
      { strength: 4300, influenceR: 128, slingshotMult: 1.95, radius: 22, desc: '【精工】更强引力折弯光轨，弹弓加速星辉 ×1.95' },
      { strength: 5200, influenceR: 142, slingshotMult: 2.55, radius: 23, desc: '【天工】奇点级引力弹弓，星辉 ×2.55 并附赠 +2 折跃！' },
    ],
    cost: 70,
  },
  rose_lens: {
    id: 'rose_lens',
    name: '玫瑰续能晶',
    enName: 'Rose Refuel Lens',
    sprite: 'relic_rose_lens',
    rotatable: false,
    accent: '#ff6d8c',
    tag: '续命折跃 · 炽燃',
    shortRule: '为穿过的光束补充折跃次数并注入炽烈基础星辉',
    tierStats: [
      { addBounces: 4, flatPower: 110, mult: 1.25, radius: 23, desc: '穿透光束折跃上限 +4，基础星辉 +110 并 ×1.25' },
      { addBounces: 6, flatPower: 200, mult: 1.45, radius: 25, desc: '【精工】折跃上限 +6，基础星辉 +200 并 ×1.45' },
      { addBounces: 9, flatPower: 340, mult: 1.75, radius: 27, desc: '【天工】折跃上限 +9，打造永动光腔，星辉 +340 并 ×1.75' },
    ],
    cost: 60,
  },
  lotus: {
    id: 'lotus',
    name: '青莲四向镜',
    enName: 'Jade Lotus Quad-Prism',
    sprite: 'relic_lotus',
    rotatable: true,
    accent: '#5df0c8',
    tag: '十字四分 · 满盘',
    shortRule: '将入射光按自身朝向分裂为十字四道青莲星芒',
    tierStats: [
      { mult: 0.65, rays: 4, radius: 24, desc: '按朝向向 0°/90°/180°/270° 四向散射，每道继承 65% 星辉' },
      { mult: 0.85, rays: 4, radius: 25, desc: '【精工】四向散射青莲光束，每道继承 85% 星辉' },
      { mult: 1.10, rays: 4, radius: 26, desc: '【天工】四向满盘爆发，每道强化至 110% 星辉！' },
    ],
    cost: 75,
  },
};

const LAW_DEFS = {
  mirror_momentum: {
    id: 'mirror_momentum',
    name: '折光增幅律',
    symbol: '◈',
    accent: '#f5d27b',
    desc: '光束每经一次鎏金镜反射，额外叠加 +25% 累计星辉',
    cost: 80,
  },
  chromatic_trinity: {
    id: 'chromatic_trinity',
    name: '彩虹共鸣律',
    symbol: '✦',
    accent: '#6ae3ff',
    desc: '单次发射中，红/金/青三色光同时命中圣杯时，当次总分 ×2.4',
    cost: 90,
  },
  twin_solstice: {
    id: 'twin_solstice',
    name: '双星齐发律',
    symbol: '☀',
    accent: '#ffb347',
    desc: '每次燃光发射额外多射出 1 枚日轮光弹 (3枚 → 4枚)',
    cost: 100,
  },
  gravity_slingshot: {
    id: 'gravity_slingshot',
    name: '引力弹弓律',
    symbol: '◎',
    accent: '#c08dff',
    desc: '经黑曜星渊珠折弯的光束额外获得 ×1.6 星辉与 +3 折跃次数',
    cost: 85,
  },
  eclipse_breaker: {
    id: 'eclipse_breaker',
    name: '破蚀碎影律',
    symbol: '✧',
    accent: '#ff7096',
    desc: '光束星辉 ≥260 即可震碎蚀月障壁，每次破蚀额外 +750 星辉',
    cost: 85,
  },
  bell_harmony: {
    id: 'bell_harmony',
    name: '风铃余音律',
    symbol: '♪',
    accent: '#bce0ff',
    desc: '月银风铃声波能量翻倍，且每次共鸣为整盘星辉额外 +15%',
    cost: 80,
  },
  perpetual_cavity: {
    id: 'perpetual_cavity',
    name: '回光永动律',
    symbol: '∞',
    accent: '#5df0c8',
    desc: '所有光弹初始折跃上限 +6，且驻波共振加成提升 50%',
    cost: 90,
  },
  astrolabe_tempo: {
    id: 'astrolabe_tempo',
    name: '星环律动',
    symbol: '↻',
    accent: '#ffd86b',
    desc: '发射前若转动过中环星盘，本次发射全光束基础星辉 ×1.55',
    cost: 75,
  },
};

/**
 * 10 handcrafted escalating stages + Boss Eclipses (3, 6, 9, 10)
 * Coordinates use socket IDs ('C0', 'I0'..'I5', 'M0'..'M11') OR fixed polar coordinates
 * (ring: 'middle' rotates with the middle astrolabe ring!).
 */
const STAGES = [
  {
    id: 1,
    name: '初启 · 晨星之镜',
    subtitle: '以鎏金折光镜引导初光，点亮星辉圣杯',
    isBoss: false,
    quota: 950,
    shots: 3,
    emitterAngleDeg: 90, // bottom (270 in standard screen? Wait: screen +y is down! 90 deg = bottom of circle!)
    aimAngleDeg: -90,    // pointing straight UP toward top
    hint: '将下方「炼金聚光炉」或「鎏金折光镜」拖入星盘（轻点秘宝也可自动入槽），再点「燃光发射」！',
    rewardStardust: 70,
    vessels: [
      { id: 'v1', socketId: 'I0', quotaWeight: 1, label: '晨星圣杯' }, // top of inner ring
    ],
    stars: [
      { id: 's1', socketId: 'I2', value: 140 },
      { id: 's2', socketId: 'I4', value: 140 },
    ],
    eclipses: [],
    autoRotateAfterShot: false,
  },
  {
    id: 2,
    name: '折影 · 双星回廊',
    subtitle: '折射穿过星芒晶柱，让炼金聚光炉倍增辉光',
    isBoss: false,
    quota: 1350,
    shots: 3,
    emitterAngleDeg: 90,
    aimAngleDeg: -72,
    hint: '将「炼金聚光炉」放在光路上倍增星辉，或用镜面折光一次串联多个晶柱！',
    rewardStardust: 85,
    vessels: [
      { id: 'v1', socketId: 'M11', quotaWeight: 1, label: '北辰圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'C0', value: 180 },
      { id: 's2', socketId: 'M2', value: 210 },
      { id: 's3', socketId: 'I4', value: 190 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'I5', hp: 520 },
    ],
    autoRotateAfterShot: false,
  },
  {
    id: 3,
    name: '首蚀 · 月蚀之瞳',
    subtitle: '【Boss 蚀日试炼】黑曜蚀影盾护卫圣杯！绕射或以超能光束震碎它！',
    isBoss: true,
    bossTitle: '蚀月之瞳 · ECLIPSE EYE',
    quota: 2400,
    shots: 3,
    emitterAngleDeg: 90,
    aimAngleDeg: -90,
    hint: '蚀月障壁会吸收弱光！可转动「中环星盘」、用折射/引力绕开，或聚光至 ≥500 直接震碎障壁！',
    rewardStardust: 120,
    vessels: [
      { id: 'v1', socketId: 'C0', quotaWeight: 1, label: '月蚀圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M1', value: 240 },
      { id: 's2', socketId: 'M11', value: 240 },
      { id: 's3', socketId: 'M4', value: 260 },
      { id: 's4', socketId: 'M8', value: 260 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'I3', hp: 480 }, // directly blocking from bottom
      { id: 'e2', socketId: 'I2', hp: 520 },
      { id: 'e3', socketId: 'I4', hp: 520 },
    ],
    autoRotateAfterShot: false,
  },
  {
    id: 4,
    name: '虹鸣 · 三棱圣殿',
    subtitle: '多路分光同启双杯，交织七彩折射星网',
    isBoss: false,
    quota: 3800,
    shots: 3,
    emitterAngleDeg: 90,
    aimAngleDeg: -90,
    hint: '善用「三棱分光琉璃」或「青莲四向镜」，一束日轮光同时点燃左右两座圣杯！',
    rewardStardust: 105,
    vessels: [
      { id: 'v1', socketId: 'I1', quotaWeight: 1, label: '东曜圣杯' },
      { id: 'v2', socketId: 'I5', quotaWeight: 1, label: '西华圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M0', value: 300 },
      { id: 's2', socketId: 'M3', value: 280 },
      { id: 's3', socketId: 'M9', value: 280 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'I0', hp: 560 },
    ],
    autoRotateAfterShot: false,
  },
  {
    id: 5,
    name: '天枢 · 动环星轨',
    subtitle: '中环星盘会在每次发射后自动顺时针旋进 30°！',
    isBoss: false,
    quota: 5600,
    shots: 3,
    emitterAngleDeg: 105,
    aimAngleDeg: -80,
    hint: '本关每次发射后中环会自动旋转 30°，记得顺势调校镜角或把核心秘宝摆在稳固的内环！',
    rewardStardust: 115,
    vessels: [
      { id: 'v1', socketId: 'M0', quotaWeight: 1, label: '天枢圣杯' },
      { id: 'v2', socketId: 'I4', quotaWeight: 1, label: '玉衡圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M2', value: 340 },
      { id: 's2', socketId: 'M10', value: 340 },
      { id: 's3', socketId: 'I1', value: 360 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'M1', hp: 600 },
      { id: 'e2', socketId: 'M11', hp: 600 },
    ],
    autoRotateAfterShot: true,
  },
  {
    id: 6,
    name: '双渊 · 影壁奇点',
    subtitle: '【Boss 蚀日试炼】黑曜星壁横亘中央，以分光与引力跨越鸿沟！',
    isBoss: true,
    bossTitle: '双子星渊 · TWIN ABYSS',
    quota: 8500,
    shots: 3,
    emitterAngleDeg: 90,
    aimAngleDeg: -90,
    hint: '中央三座蚀月障壁封锁直路！在两侧布镜绕射，或用「黑曜星渊珠」弯折光线击穿双杯！',
    rewardStardust: 150,
    vessels: [
      { id: 'v1', socketId: 'M10', quotaWeight: 1, label: '左渊圣杯' },
      { id: 'v2', socketId: 'M2', quotaWeight: 1, label: '右渊圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M0', value: 450 },
      { id: 's2', socketId: 'I0', value: 420 },
      { id: 's3', socketId: 'M4', value: 380 },
      { id: 's4', socketId: 'M8', value: 380 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'C0', hp: 680 },
      { id: 'e2', socketId: 'I2', hp: 620 },
      { id: 'e3', socketId: 'I4', hp: 620 },
    ],
    autoRotateAfterShot: false,
  },
  {
    id: 7,
    name: '驻波 · 琉璃光腔',
    subtitle: '构筑双镜回光死循环腔，让星辉在炼金炉中指数暴涨！',
    isBoss: false,
    quota: 13000,
    shots: 3,
    emitterAngleDeg: 90,
    aimAngleDeg: -75,
    hint: '让两面鎏金镜隔着「炼金聚光炉」相对摆放，可触发「驻波共振」连续翻倍暴击！',
    rewardStardust: 135,
    vessels: [
      { id: 'v1', socketId: 'I0', quotaWeight: 1, label: '紫微圣杯' },
      { id: 'v2', socketId: 'M3', quotaWeight: 1, label: '青龙圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M9', value: 520 },
      { id: 's2', socketId: 'M1', value: 500 },
      { id: 's3', socketId: 'M11', value: 500 },
      { id: 's4', socketId: 'I3', value: 480 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'I5', hp: 720 },
      { id: 'e2', socketId: 'M5', hp: 700 },
    ],
    autoRotateAfterShot: false,
  },
  {
    id: 8,
    name: '星汐 · 旋轮万象',
    subtitle: '三重晶柱与动环共舞，精准预判下一次旋转的几何奇观',
    isBoss: false,
    quota: 19500,
    shots: 3,
    emitterAngleDeg: 75,
    aimAngleDeg: -102,
    hint: '利用发射前的手动「转盘 ↻」把蚀月障壁转离光线路径，再全功率轰击！',
    rewardStardust: 150,
    vessels: [
      { id: 'v1', socketId: 'C0', quotaWeight: 1, label: '天心圣杯' },
      { id: 'v2', socketId: 'M0', quotaWeight: 1, label: '北极圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'I1', value: 620 },
      { id: 's2', socketId: 'I4', value: 620 },
      { id: 's3', socketId: 'M2', value: 580 },
      { id: 's4', socketId: 'M10', value: 580 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'M3', hp: 780 },
      { id: 'e2', socketId: 'M9', hp: 780 },
      { id: 'e3', socketId: 'I2', hp: 760 },
    ],
    autoRotateAfterShot: true,
  },
  {
    id: 9,
    name: '万镜 · 碎星迷宫',
    subtitle: '【Boss 蚀日试炼】四面蚀壁合围，唯有链式分光与驻波可破！',
    isBoss: true,
    bossTitle: '万镜迷宫 · MIRROR LABYRINTH',
    quota: 29000,
    shots: 3,
    emitterAngleDeg: 90,
    aimAngleDeg: -90,
    hint: '升级至精工/天工秘宝，构建「分光 → 聚光炉 → 风铃共鸣 → 多圣杯齐鸣」的终极光阵！',
    rewardStardust: 185,
    vessels: [
      { id: 'v1', socketId: 'I0', quotaWeight: 1, label: '苍穹圣杯' },
      { id: 'v2', socketId: 'M4', quotaWeight: 1, label: '朱雀圣杯' },
      { id: 'v3', socketId: 'M8', quotaWeight: 1, label: '白虎圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M1', value: 780 },
      { id: 's2', socketId: 'M11', value: 780 },
      { id: 's3', socketId: 'I2', value: 740 },
      { id: 's4', socketId: 'I4', value: 740 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'M0', hp: 880 },
      { id: 'e2', socketId: 'I3', hp: 850 },
      { id: 'e3', socketId: 'M3', hp: 850 },
      { id: 'e4', socketId: 'M9', hp: 850 },
    ],
    autoRotateAfterShot: true,
  },
  {
    id: 10,
    name: '终章 · 日全蚀圣坛',
    subtitle: '【最终 Boss】以满盘琉璃星火击穿日全蚀，加冕「司光宗师」！',
    isBoss: true,
    bossTitle: '日全蚀圣坛 · THE GRAND ECLIPSE',
    quota: 45000,
    shots: 4,
    emitterAngleDeg: 90,
    aimAngleDeg: -90,
    hint: '终极决战！4次发射机会——震碎或绕过四座蚀月圣柱，以超新星驻波彻底点燃三座圣杯！',
    rewardStardust: 260,
    vessels: [
      { id: 'v1', socketId: 'C0', quotaWeight: 1.5, label: '日冕主圣杯' },
      { id: 'v2', socketId: 'M10', quotaWeight: 1, label: '左曜圣杯' },
      { id: 'v3', socketId: 'M2', quotaWeight: 1, label: '右曜圣杯' },
    ],
    stars: [
      { id: 's1', socketId: 'M0', value: 1000 },
      { id: 's2', socketId: 'M4', value: 920 },
      { id: 's3', socketId: 'M8', value: 920 },
      { id: 's4', socketId: 'I1', value: 950 },
      { id: 's5', socketId: 'I5', value: 950 },
    ],
    eclipses: [
      { id: 'e1', socketId: 'I3', hp: 1100 },
      { id: 'e2', socketId: 'I0', hp: 1100 },
      { id: 'e3', socketId: 'M1', hp: 980 },
      { id: 'e4', socketId: 'M11', hp: 980 },
    ],
    autoRotateAfterShot: true,
  },
];

/**
 * Generates endless stages for Stage 11+ with deterministic seeded layouts & escalating quotas.
 */
function getStageDef(stageNumber) {
  if (stageNumber <= STAGES.length) {
    return STAGES[stageNumber - 1];
  }
  const over = stageNumber - STAGES.length;
  const isBoss = stageNumber % 3 === 0;
  const quota = Math.round(45000 * Math.pow(1.48, over) * (isBoss ? 1.2 : 1));
  const template = STAGES[(stageNumber - 1) % STAGES.length];
  return {
    ...template,
    id: stageNumber,
    name: isBoss ? `无尽蚀日 · 第 ${stageNumber} 重穹` : `无尽星穹 · 第 ${stageNumber} 试炼`,
    subtitle: isBoss ? '【无尽 Boss】无尽蚀日降临，挑战折光极限！' : '无尽星海，验证你的终极折光构筑',
    isBoss,
    bossTitle: isBoss ? `无尽蚀日 · ECLIPSE ${stageNumber}` : undefined,
    quota,
    shots: isBoss ? 4 : 3,
    rewardStardust: 180 + over * 25,
    stars: template.stars.map((s) => ({ ...s, value: Math.round(s.value * (1 + over * 0.35)) })),
    eclipses: template.eclipses.map((e) => ({ ...e, hp: Math.round(e.hp * (1 + over * 0.25)) })),
  };
}

// ===== src/engine/optics.js =====

/**
 * 《琉璃星盘 · 折光秘典》(LUX ASTROLABE) — Pure Optical Physics & Raytracing Engine
 *
 * Deterministic continuous-integration ray simulator supporting:
 *  - Exact law-of-reflection gilded mirrors
 *  - Directional chromatic Tri-Splitter Prisms & Quad-Splitter Jade Lotuses
 *  - Pass-through Alchemy Crucibles with Standing-Wave Resonance (驻波共振)
 *  - Lunar Resonance Bells with radial sonic shockwave charging
 *  - Real continuous Gravitational Lensing around Obsidian Gravity Wells
 *  - Rose Refuel Lenses (bounce extension + solar infusion)
 *  - Eclipse Obsidian Monoliths (blocking, chip-cracking, and high-power shattering)
 *  - Strict anti-infinite-loop guarantees (bounce budget, depth cap, segment cap)
 */

const PHOTON_SPEED = 560; // logical board units per second
const BASE_PHOTON_POWER = 100;
const BASE_MAX_BOUNCES = 12;
const STEP_SIZE = 3.2;
const MAX_BRANCHES = 96;
const MAX_SPLIT_DEPTH = 5;
const MAX_STEPS_PER_BRANCH = 620;
const REENTER_DIST = 26;

const SPECTRUM_COLORS = {
  gold: { hex: '#ffd86b', glow: '#ff9d2e', name: '曜金' },
  ruby: { hex: '#ff5d7d', glow: '#ff2b55', name: '赤焰' },
  cyan: { hex: '#5ae9ff', glow: '#14b8ff', name: '苍青' },
  emerald: { hex: '#52f7a8', glow: '#10c975', name: '翠玉' },
  violet: { hex: '#c78bff', glow: '#8b4dff', name: '星紫' },
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function normVec(x, y) {
  const l = Math.hypot(x, y);
  if (l < 1e-9) return { x: 1, y: 0 };
  return { x: x / l, y: y / l };
}

/**
 * Exact segment-segment intersection between ray step A->B and mirror segment C->D.
 * Returns { t, x, y } where t in [0, 1] along A->B, or null.
 */
function intersectSegments(ax, ay, bx, by, cx, cy, dx, dy) {
  const rx = bx - ax;
  const ry = by - ay;
  const sx = dx - cx;
  const sy = dy - cy;
  const denom = rx * sy - ry * sx;
  if (Math.abs(denom) < 1e-9) return null;
  const qpx = cx - ax;
  const qpy = cy - ay;
  const t = (qpx * sy - qpy * sx) / denom;
  const u = (qpx * ry - qpy * rx) / denom;
  if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
    return { t, x: ax + t * rx, y: ay + t * ry };
  }
  return null;
}

/**
 * Earliest intersection of segment A->B with circle (cx, cy, r).
 * Returns { t, x, y } with t in [0, 1], or null.
 */
function intersectSegmentCircle(ax, ay, bx, by, cx, cy, r) {
  const dx = bx - ax;
  const dy = by - ay;
  const fx = ax - cx;
  const fy = ay - cy;
  const a = dx * dx + dy * dy;
  if (a < 1e-12) return null;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  let disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  disc = Math.sqrt(disc);
  const t1 = (-b - disc) / (2 * a);
  if (t1 >= 0 && t1 <= 1) {
    return { t: t1, x: ax + t1 * dx, y: ay + t1 * dy };
  }
  return null;
}

/**
 * Compute emitter muzzle position and unit direction.
 */
function getEmitterTransform(emitterAngleDeg, aimAngleDeg) {
  const er = degToRad(emitterAngleDeg);
  const x = Math.cos(er) * BOARD.EMITTER_R;
  const y = Math.sin(er) * BOARD.EMITTER_R;
  const ar = degToRad(aimAngleDeg);
  const dx = Math.cos(ar);
  const dy = Math.sin(ar);
  return { x, y, dx, dy, angleDeg: aimAngleDeg };
}

/**
 * Simulate a single photon wave (starting from emitter) through the current board state.
 *
 * @param {object} boardState
 *   - emitterAngleDeg: number
 *   - aimAngleDeg: number
 *   - relics: Array<{ instanceId, type, tier, x, y, angleDeg }>
 *   - vessels: Array<{ id, x, y, quotaWeight, label }>
 *   - stars: Array<{ id, x, y, value, collected }>
 *   - eclipses: Array<{ id, x, y, hp, maxHp, shattered }>
 *   - laws: string[] (active Celestial Law IDs)
 *   - rotatedBeforeShot: boolean
 * @param {object} options
 *   - preview: boolean (do not mutate stars/eclipses arrays; always works on cloned state)
 *   - waveIndex: number (0, 1, 2...)
 *   - basePowerOverride: number
 * @returns {object} { branches, events, summary, eclipseDamageMap, shatteredIds, hitStarIds }
 */
function simulatePhotonWave(boardState, options = {}) {
  const laws = new Set(boardState.laws || []);
  const emitter = getEmitterTransform(boardState.emitterAngleDeg, boardState.aimAngleDeg);

  // Clone mutable targets for this wave so caller state is never mutated unexpectedly
  const eclipses = (boardState.eclipses || []).map((e) => ({ ...e }));
  const stars = (boardState.stars || []).map((s) => ({ ...s }));
  const vessels = (boardState.vessels || []).map((v) => ({ ...v }));
  const relics = (boardState.relics || []).map((r) => ({ ...r }));

  const gravityRelics = relics.filter((r) => r.type === 'gravity');

  let startPower = options.basePowerOverride ?? BASE_PHOTON_POWER;
  if (laws.has('astrolabe_tempo') && boardState.rotatedBeforeShot) {
    startPower *= 1.55;
  }
  const initialBounces = BASE_MAX_BOUNCES + (laws.has('perpetual_cavity') ? 6 : 0);

  const branches = [];
  const events = [];
  const crucibleHits = new Map(); // instanceId -> hit count across this wave
  const vesselHitColors = new Map(); // vesselId -> Set<color>
  const eclipseDamageMap = new Map(); // eclipseId -> dmg dealt
  const shatteredIds = new Set();
  const hitStarIds = new Set();

  const eclipseInitialHp = new Map(eclipses.map((e) => [e.id, e.hp]));

  let totalScore = 0;
  let totalBounces = 0;
  let maxStandingWave = 1;
  let bellHarmonies = 0;
  let branchSeq = 0;

  // Chronological active rays pool: always advance whichever ray has earliest timestamp t!
  // This guarantees physically causal ordering for Eclipse shatters, Star collection, and Standing-Wave Resonance.
  const activeRays = [
    {
      id: `b${++branchSeq}`,
      parentId: null,
      x: emitter.x + emitter.dx * 16,
      y: emitter.y + emitter.dy * 16,
      dx: emitter.dx,
      dy: emitter.dy,
      power: startPower,
      powerStart: startPower,
      color: 'gold',
      startTime: 0,
      t: 0,
      bouncesLeft: initialBounces,
      mirrorBounces: 0,
      depth: 0,
      steps: 0,
      cooldowns: new Map(),
      gravityState: new Map(),
      points: [{ x: emitter.x + emitter.dx * 16, y: emitter.y + emitter.dy * 16, t: 0, power: startPower, color: 'gold' }],
    },
  ];
  let totalBranchesCreated = 1;

  const finalizeRay = (ray) => {
    branches.push({
      id: ray.id,
      parentId: ray.parentId,
      color: ray.color,
      points: ray.points,
      startTime: ray.startTime,
      endTime: ray.t,
      powerStart: ray.powerStart,
      powerEnd: ray.power,
    });
  };

  const cloneGravityState = (gsMap) => {
    const copy = new Map();
    for (const [k, v] of gsMap.entries()) {
      copy.set(k, { ...v });
    }
    return copy;
  };

  while (activeRays.length > 0) {
    // Pick the active ray with the earliest simulation timestamp t
    let minIdx = 0;
    let minT = activeRays[0].t;
    for (let i = 1; i < activeRays.length; i++) {
      if (activeRays[i].t < minT) {
        minT = activeRays[i].t;
        minIdx = i;
      }
    }
    const ray = activeRays[minIdx];

    if (ray.steps >= MAX_STEPS_PER_BRANCH) {
      activeRays.splice(minIdx, 1);
      finalizeRay(ray);
      continue;
    }

    const step = ray.steps;
    ray.steps += 1;
    let terminated = false;

    // 1. Apply continuous gravitational lensing from all Obsidian Gravity Wells
    if (gravityRelics.length > 0) {
      let ax = 0;
      let ay = 0;
      for (const g of gravityRelics) {
        const stats = RELIC_DEFS.gravity.tierStats[(g.tier || 1) - 1];
        const rx = g.x - ray.x;
        const ry = g.y - ray.y;
        const dist = Math.hypot(rx, ry);
        if (dist < stats.influenceR && dist > 6) {
          const falloff = 1 - dist / stats.influenceR;
          const force = (stats.strength * falloff) / (dist * dist + 420);
          ax += (rx / dist) * force;
          ay += (ry / dist) * force;

          // Track total angular bend for Orbital Slingshot boost!
          const gs = ray.gravityState.get(g.instanceId) || { accumRad: 0, triggered: false };
          const cross = Math.abs(ray.dx * (ry / dist) - ray.dy * (rx / dist));
          gs.accumRad += force * STEP_SIZE * 0.015 * cross;
          if (!gs.triggered && gs.accumRad >= 0.24) {
            gs.triggered = true;
            const mult = stats.slingshotMult * (laws.has('gravity_slingshot') ? 1.6 : 1.0);
            ray.power = Math.min(999999, ray.power * mult);
            if (g.tier >= 3) ray.bouncesLeft = Math.min(26, ray.bouncesLeft + 2);
            if (laws.has('gravity_slingshot')) ray.bouncesLeft = Math.min(26, ray.bouncesLeft + 3);
            ray.color = 'violet';
            events.push({
              t: ray.t,
              x: ray.x,
              y: ray.y,
              type: 'gravity_slingshot',
              relicId: g.instanceId,
              power: ray.power,
              deltaScore: 0,
              color: 'violet',
              label: `引力弹弓 ×${mult.toFixed(1)}`,
            });
          }
          ray.gravityState.set(g.instanceId, gs);
        }
      }
      if (ax !== 0 || ay !== 0) {
        const nd = normVec(ray.dx + ax * (STEP_SIZE / 260), ray.dy + ay * (STEP_SIZE / 260));
        ray.dx = nd.x;
        ray.dy = nd.y;
      }
    }

    const nx = ray.x + ray.dx * STEP_SIZE;
    const ny = ray.y + ray.dy * STEP_SIZE;

    // Decrement cooldowns by STEP_SIZE
    for (const [k, rem] of ray.cooldowns.entries()) {
      if (rem <= STEP_SIZE) ray.cooldowns.delete(k);
      else ray.cooldowns.set(k, rem - STEP_SIZE);
    }

    // 2. Find earliest collision along segment (ray.x, ray.y) -> (nx, ny)
    let hit = null;

    const considerHit = (candidate) => {
      if (!candidate) return;
      if (!hit || candidate.t < hit.t) {
        hit = candidate;
      }
    };

    // Check relics
    for (const r of relics) {
      if (ray.cooldowns.has(r.instanceId)) continue;
      const def = RELIC_DEFS[r.type];
      const stats = def.tierStats[(r.tier || 1) - 1];

      if (r.type === 'mirror') {
        const rad = degToRad(r.angleDeg || 0);
        const tx = Math.cos(rad) * stats.halfLen;
        const ty = Math.sin(rad) * stats.halfLen;
        const isect = intersectSegments(ray.x, ray.y, nx, ny, r.x - tx, r.y - ty, r.x + tx, r.y + ty);
        if (isect) {
          considerHit({ ...isect, kind: 'mirror', obj: r, stats });
        }
      } else if (r.type === 'gravity') {
        const isect = intersectSegmentCircle(ray.x, ray.y, nx, ny, r.x, r.y, 13);
        if (isect) {
          considerHit({ ...isect, kind: 'gravity_core', obj: r, stats });
        }
      } else {
        const rad = stats.radius || 22;
        const isect = intersectSegmentCircle(ray.x, ray.y, nx, ny, r.x, r.y, rad);
        if (isect) {
          considerHit({ ...isect, kind: r.type, obj: r, stats });
        }
      }
    }

    // Check Eclipse Monoliths
    for (const ec of eclipses) {
      if (ec.shattered || ray.cooldowns.has(ec.id)) continue;
      const isect = intersectSegmentCircle(ray.x, ray.y, nx, ny, ec.x, ec.y, 22);
      if (isect) {
        considerHit({ ...isect, kind: 'eclipse', obj: ec });
      }
    }

    // Check Star Crystals
    for (const st of stars) {
      if (ray.cooldowns.has(st.id)) continue;
      const isect = intersectSegmentCircle(ray.x, ray.y, nx, ny, st.x, st.y, 18);
      if (isect) {
        considerHit({ ...isect, kind: 'star', obj: st });
      }
    }

    // Check Starlight Vessels
    for (const vs of vessels) {
      if (ray.cooldowns.has(vs.id)) continue;
      const isect = intersectSegmentCircle(ray.x, ray.y, nx, ny, vs.x, vs.y, 25);
      if (isect) {
        considerHit({ ...isect, kind: 'vessel', obj: vs });
      }
    }

    if (hit) {
      const segDist = STEP_SIZE * hit.t;
      ray.t += segDist / PHOTON_SPEED;
      ray.x = hit.x;
      ray.y = hit.y;
      ray.points.push({ x: ray.x, y: ray.y, t: ray.t, power: ray.power, color: ray.color });

      if (hit.kind === 'mirror') {
        const r = hit.obj;
        const stats = hit.stats;
        if (ray.bouncesLeft <= 0) {
          terminated = true;
        } else {
          ray.bouncesLeft -= 1;
          totalBounces += 1;
          ray.mirrorBounces += 1;

          // Compute exact reflection across mirror normal
          const rad = degToRad(r.angleDeg || 0);
          let nxNorm = -Math.sin(rad);
          let nyNorm = Math.cos(rad);
          const dot = ray.dx * nxNorm + ray.dy * nyNorm;
          if (dot > 0) {
            nxNorm = -nxNorm;
            nyNorm = -nyNorm;
          }
          const dDotN = ray.dx * nxNorm + ray.dy * nyNorm;
          const rdx = ray.dx - 2 * dDotN * nxNorm;
          const rdy = ray.dy - 2 * dDotN * nyNorm;
          const nd = normVec(rdx, rdy);
          ray.dx = nd.x;
          ray.dy = nd.y;

          const bounceMult = stats.mult * (laws.has('mirror_momentum') ? 1.25 : 1);
          ray.power = Math.min(999999, (ray.power + stats.extraBonus) * bounceMult);

          ray.cooldowns.set(r.instanceId, REENTER_DIST);
          ray.x += ray.dx * 1.8;
          ray.y += ray.dy * 1.8;
          ray.points.push({ x: ray.x, y: ray.y, t: ray.t, power: ray.power, color: ray.color });

          events.push({
            t: ray.t,
            x: ray.x,
            y: ray.y,
            type: 'mirror_bounce',
            relicId: r.instanceId,
            power: ray.power,
            deltaScore: 0,
            color: ray.color,
            label: `折光 ×${bounceMult.toFixed(2)}`,
            meta: { mirrorBounces: ray.mirrorBounces, bounceMult },
          });
        }
      } else if (hit.kind === 'prism') {
        const r = hit.obj;
        const stats = hit.stats;
        ray.cooldowns.set(r.instanceId, REENTER_DIST + 8);
        if (ray.depth < MAX_SPLIT_DEPTH && ray.bouncesLeft > 0) {
          const baseDeg = r.angleDeg || 0;
          const childSpecs = [
            { offset: -stats.spreadDeg, color: 'ruby' },
            { offset: 0, color: 'gold' },
            { offset: stats.spreadDeg, color: 'cyan' },
          ];
          const childPower = clamp(ray.power * stats.mult, 20, 999999);
          for (const sp of childSpecs) {
            if (totalBranchesCreated >= MAX_BRANCHES) break;
            totalBranchesCreated += 1;
            const rad = degToRad(baseDeg + sp.offset);
            const cdx = Math.cos(rad);
            const cdy = Math.sin(rad);
            const cCool = new Map(ray.cooldowns);
            cCool.set(r.instanceId, REENTER_DIST + 12);
            const sx = r.x + cdx * 20;
            const sy = r.y + cdy * 20;
            activeRays.push({
              id: `b${++branchSeq}`,
              parentId: ray.id,
              x: sx,
              y: sy,
              dx: cdx,
              dy: cdy,
              power: childPower,
              powerStart: childPower,
              color: sp.color,
              startTime: ray.t,
              t: ray.t,
              bouncesLeft: ray.bouncesLeft - 1,
              mirrorBounces: ray.mirrorBounces,
              depth: ray.depth + 1,
              steps: 0,
              cooldowns: cCool,
              gravityState: cloneGravityState(ray.gravityState),
              points: [{ x: sx, y: sy, t: ray.t, power: childPower, color: sp.color }],
            });
          }
          totalBounces += 1;
          events.push({
            t: ray.t,
            x: r.x,
            y: r.y,
            type: 'prism_split',
            relicId: r.instanceId,
            power: childPower,
            deltaScore: 0,
            color: 'cyan',
            label: '三棱分光!',
          });
        }
        terminated = true;
      } else if (hit.kind === 'lotus') {
        const r = hit.obj;
        const stats = hit.stats;
        ray.cooldowns.set(r.instanceId, REENTER_DIST + 10);
        if (ray.depth < MAX_SPLIT_DEPTH && ray.bouncesLeft > 0) {
          const baseDeg = r.angleDeg || 0;
          const dirs = [0, 90, 180, 270];
          const colors = ['emerald', 'cyan', 'gold', 'ruby'];
          const childPower = clamp(ray.power * stats.mult, 20, 999999);
          dirs.forEach((off, idx) => {
            if (totalBranchesCreated >= MAX_BRANCHES) return;
            totalBranchesCreated += 1;
            const rad = degToRad(baseDeg + off);
            const cdx = Math.cos(rad);
            const cdy = Math.sin(rad);
            const cCool = new Map(ray.cooldowns);
            cCool.set(r.instanceId, REENTER_DIST + 14);
            const sx = r.x + cdx * 22;
            const sy = r.y + cdy * 22;
            activeRays.push({
              id: `b${++branchSeq}`,
              parentId: ray.id,
              x: sx,
              y: sy,
              dx: cdx,
              dy: cdy,
              power: childPower,
              powerStart: childPower,
              color: colors[idx],
              startTime: ray.t,
              t: ray.t,
              bouncesLeft: ray.bouncesLeft - 1,
              mirrorBounces: ray.mirrorBounces,
              depth: ray.depth + 1,
              steps: 0,
              cooldowns: cCool,
              gravityState: cloneGravityState(ray.gravityState),
              points: [{ x: sx, y: sy, t: ray.t, power: childPower, color: colors[idx] }],
            });
          });
          totalBounces += 1;
          events.push({
            t: ray.t,
            x: r.x,
            y: r.y,
            type: 'lotus_split',
            relicId: r.instanceId,
            power: childPower,
            deltaScore: 0,
            color: 'emerald',
            label: '青莲四耀!',
          });
        }
        terminated = true;
      } else if (hit.kind === 'crucible') {
        const r = hit.obj;
        const stats = hit.stats;
        const prevHits = crucibleHits.get(r.instanceId) || 0;
        const waveCount = prevHits + 1;
        crucibleHits.set(r.instanceId, waveCount);

        let mult = stats.mult;
        if (waveCount > 1) {
          const extraStand = laws.has('perpetual_cavity')
            ? 1 + (stats.standingMult - 1) * 1.5
            : stats.standingMult;
          mult *= extraStand;
          maxStandingWave = Math.max(maxStandingWave, waveCount);
        }
        ray.power = Math.min(999999, ray.power * mult);
        ray.cooldowns.set(r.instanceId, REENTER_DIST + 14);
        if (ray.color === 'gold') ray.color = 'emerald';

        events.push({
          t: ray.t,
          x: r.x,
          y: r.y,
          type: waveCount > 1 ? 'standing_wave' : 'crucible_amp',
          relicId: r.instanceId,
          power: ray.power,
          deltaScore: 0,
          color: 'emerald',
          label: waveCount > 1 ? `✦ 驻波共振 ×${waveCount}!` : `聚光 ×${mult.toFixed(1)}`,
          meta: { waveCount, mult },
        });
      } else if (hit.kind === 'bell') {
        const r = hit.obj;
        const stats = hit.stats;
        ray.power = Math.min(999999, ray.power + stats.bonus);
        ray.cooldowns.set(r.instanceId, REENTER_DIST + 14);
        bellHarmonies += 1;

        // Radiate sonic shockwave to nearby vessels & stars!
        const shockFactor = (r.tier === 3 ? 1.1 : r.tier === 2 ? 0.85 : 0.65)
          * (laws.has('bell_harmony') ? 2.0 : 1.0);
        let shockScore = 0;
        const chargedVessels = [];
        for (const vs of vessels) {
          const d = Math.hypot(vs.x - r.x, vs.y - r.y);
          if (d <= stats.shockRadius) {
            const gain = Math.round(ray.power * shockFactor * (vs.quotaWeight || 1));
            shockScore += gain;
            chargedVessels.push({ id: vs.id, gain, x: vs.x, y: vs.y });
            if (!vesselHitColors.has(vs.id)) vesselHitColors.set(vs.id, new Set());
            vesselHitColors.get(vs.id).add(ray.color);
          }
        }
        const collectedStarIds = [];
        const collectedStars = [];
        for (const st of stars) {
          const d = Math.hypot(st.x - r.x, st.y - r.y);
          if (d <= stats.shockRadius && !st.collected) {
            st.collected = true;
            hitStarIds.add(st.id);
            collectedStarIds.push(st.id);
            collectedStars.push({ id: st.id, x: st.x, y: st.y });
            shockScore += Math.round(st.value * 0.85);
          }
        }
        totalScore += shockScore;

        events.push({
          t: ray.t,
          x: r.x,
          y: r.y,
          type: 'bell_chime',
          relicId: r.instanceId,
          power: ray.power,
          deltaScore: shockScore,
          color: 'cyan',
          label: shockScore > 0 ? `月铃共鸣 +${shockScore}` : `月铃 +${stats.bonus}`,
          meta: { shockRadius: stats.shockRadius, chargedVessels, collectedStarIds, collectedStars },
        });
      } else if (hit.kind === 'rose_lens') {
        const r = hit.obj;
        const stats = hit.stats;
        ray.bouncesLeft = Math.min(26, ray.bouncesLeft + stats.addBounces);
        ray.power = Math.min(999999, (ray.power + stats.flatPower) * stats.mult);
        ray.color = 'ruby';
        ray.cooldowns.set(r.instanceId, REENTER_DIST + 14);

        events.push({
          t: ray.t,
          x: r.x,
          y: r.y,
          type: 'rose_refuel',
          relicId: r.instanceId,
          power: ray.power,
          deltaScore: 0,
          color: 'ruby',
          label: `续能 +${stats.addBounces}折`,
        });
      } else if (hit.kind === 'gravity_core') {
        // Tangential slingshot ejection preserving approach handedness & bounce budget (no double-boost!)
        const g = hit.obj;
        const stats = hit.stats;
        if (ray.bouncesLeft <= 0) {
          terminated = true;
        } else {
          ray.bouncesLeft -= 1;
          totalBounces += 1;
          const crossZ = ray.dx * (g.y - ray.y) - ray.dy * (g.x - ray.x);
          const sign = crossZ >= 0 ? 1 : -1;
          const radAngle = Math.atan2(ray.y - g.y, ray.x - g.x) + sign * Math.PI * 0.56;
          ray.dx = Math.cos(radAngle);
          ray.dy = Math.sin(radAngle);

          const gs = ray.gravityState.get(g.instanceId) || { accumRad: 0, triggered: false };
          const alreadyBoosted = gs.triggered;
          let mult = 1;
          if (!alreadyBoosted) {
            gs.triggered = true;
            ray.gravityState.set(g.instanceId, gs);
            mult = stats.slingshotMult * (laws.has('gravity_slingshot') ? 1.6 : 1.0);
            ray.power = Math.min(999999, ray.power * mult);
            if (g.tier >= 3) ray.bouncesLeft = Math.min(26, ray.bouncesLeft + 2);
            if (laws.has('gravity_slingshot')) ray.bouncesLeft = Math.min(26, ray.bouncesLeft + 3);
          }

          ray.color = 'violet';
          ray.cooldowns.set(g.instanceId, REENTER_DIST + 14);
          ray.x = g.x + ray.dx * 18;
          ray.y = g.y + ray.dy * 18;
          ray.points.push({ x: ray.x, y: ray.y, t: ray.t, power: ray.power, color: ray.color });
          if (!alreadyBoosted) {
            events.push({
              t: ray.t,
              x: g.x,
              y: g.y,
              type: 'gravity_slingshot',
              relicId: g.instanceId,
              power: ray.power,
              deltaScore: 0,
              color: 'violet',
              label: `奇点弹射 ×${mult.toFixed(1)}`,
            });
          }
        }
      } else if (hit.kind === 'star') {
        const st = hit.obj;
        ray.cooldowns.set(st.id, REENTER_DIST + 12);
        const firstHit = !st.collected;
        st.collected = true;
        hitStarIds.add(st.id);
        const bonus = firstHit
          ? Math.round(st.value + ray.power * 0.65)
          : Math.round(st.value * 0.25 + ray.power * 0.2);
        totalScore += bonus;
        ray.power = Math.min(999999, ray.power + 45);
        events.push({
          t: ray.t,
          x: st.x,
          y: st.y,
          type: 'star_collect',
          targetId: st.id,
          power: ray.power,
          deltaScore: bonus,
          color: ray.color,
          label: firstHit ? `★ 星晶 +${bonus}` : `✦ 余辉 +${bonus}`,
        });
      } else if (hit.kind === 'vessel') {
        const vs = hit.obj;
        ray.cooldowns.set(vs.id, REENTER_DIST + 20);
        const gain = Math.round(ray.power * (vs.quotaWeight || 1));
        totalScore += gain;
        if (!vesselHitColors.has(vs.id)) vesselHitColors.set(vs.id, new Set());
        vesselHitColors.get(vs.id).add(ray.color);

        // Beam continues through vessel at 58% intensity so clever mirrors behind vessels work!
        ray.power = ray.power * 0.58;
        events.push({
          t: ray.t,
          x: vs.x,
          y: vs.y,
          type: 'vessel_charge',
          targetId: vs.id,
          power: ray.power,
          deltaScore: gain,
          color: ray.color,
          label: `圣杯充能 +${gain}`,
        });
        if (ray.power < 22) terminated = true;
      } else if (hit.kind === 'eclipse') {
        const ec = hit.obj;
        const breakNeed = laws.has('eclipse_breaker') ? Math.min(ec.hp, 260) : ec.hp;

        if (ray.power >= breakNeed) {
          ec.shattered = true;
          ec.hp = 0;
          shatteredIds.add(ec.id);
          eclipseDamageMap.set(ec.id, eclipseInitialHp.get(ec.id) || 0);
          const shatterBonus = laws.has('eclipse_breaker') ? 750 : 450;
          totalScore += shatterBonus;
          ray.power = ray.power * 0.78;
          ray.cooldowns.set(ec.id, REENTER_DIST + 14);
          events.push({
            t: ray.t,
            x: ec.x,
            y: ec.y,
            type: 'eclipse_shatter',
            targetId: ec.id,
            power: ray.power,
            deltaScore: shatterBonus,
            color: 'gold',
            label: `✧ 破蚀碎影 +${shatterBonus}!`,
          });
        } else {
          // Chip damage against CURRENT remaining ec.hp (never double-counted!) + absorb ray
          const rawDmg = Math.round(ray.power * 0.85);
          const nextHp = Math.max(1, ec.hp - rawDmg);
          const appliedDmg = ec.hp - nextHp;
          ec.hp = nextHp;
          eclipseDamageMap.set(ec.id, (eclipseDamageMap.get(ec.id) || 0) + appliedDmg);
          events.push({
            t: ray.t,
            x: hit.x,
            y: hit.y,
            type: 'eclipse_block',
            targetId: ec.id,
            power: ray.power,
            deltaScore: 0,
            color: 'violet',
            label: `蚀壁阻挡 (余${ec.hp})`,
            meta: { remainingHp: ec.hp, appliedDmg },
          });
          terminated = true;
        }
      }

      if (terminated) {
        activeRays.splice(minIdx, 1);
        finalizeRay(ray);
      }
      continue;
    }

    // No collision this step -> advance ray
    ray.x = nx;
    ray.y = ny;
    ray.t += STEP_SIZE / PHOTON_SPEED;

    // Record point every 2 steps (or when curved) for smooth lightweight rendering
    if (step % 2 === 0 || gravityRelics.length > 0) {
      ray.points.push({ x: ray.x, y: ray.y, t: ray.t, power: ray.power, color: ray.color });
    }

    // Boundary check against exact inner brass bezel wall
    if (Math.hypot(ray.x, ray.y) >= BOARD.RADIUS - 2) {
      ray.points.push({ x: ray.x, y: ray.y, t: ray.t, power: ray.power, color: ray.color });
      events.push({
        t: ray.t,
        x: ray.x,
        y: ray.y,
        type: 'rim_spark',
        power: ray.power,
        deltaScore: 0,
        color: ray.color,
        label: '',
      });
      activeRays.splice(minIdx, 1);
      finalizeRay(ray);
    }
  }

  // Evaluate global synergy bonuses
  let chromaticTrinity = false;
  for (const [, colorSet] of vesselHitColors.entries()) {
    if (colorSet.has('ruby') && colorSet.has('gold') && colorSet.has('cyan')) {
      chromaticTrinity = true;
    }
  }

  let synergyBonus = 0;
  if (chromaticTrinity) {
    const mult = laws.has('chromatic_trinity') ? 2.4 : 1.35;
    synergyBonus = Math.round(totalScore * (mult - 1));
    totalScore += synergyBonus;
    const lastT = events.reduce((m, e) => Math.max(m, e.t), 0.2);
    events.push({
      t: lastT + 0.05,
      x: 0,
      y: -30,
      type: 'chromatic_trinity',
      power: totalScore,
      deltaScore: synergyBonus,
      color: 'cyan',
      label: `✦ 三色虹鸣 ×${mult.toFixed(1)} (+${synergyBonus})!`,
    });
  }

  if (laws.has('bell_harmony') && bellHarmonies > 0) {
    const bellMultBonus = Math.round(totalScore * 0.15 * Math.min(bellHarmonies, 5));
    if (bellMultBonus > 0) {
      totalScore += bellMultBonus;
      const lastT = events.reduce((m, e) => Math.max(m, e.t), 0.2);
      events.push({
        t: lastT + 0.06,
        x: 0,
        y: 34,
        type: 'bell_harmony',
        power: totalScore,
        deltaScore: bellMultBonus,
        color: 'cyan',
        label: `♪ 风铃余音 +${bellMultBonus}`,
      });
    }
  }

  events.sort((a, b) => a.t - b.t);
  const maxBranchEnd = branches.reduce((m, b) => Math.max(m, b.endTime), 0.1);
  const maxEventT = events.reduce((m, e) => Math.max(m, e.t), 0.1);
  const maxDuration = Math.max(maxBranchEnd, maxEventT);

  return {
    branches,
    events,
    eclipseDamageMap,
    shatteredIds: Array.from(shatteredIds),
    hitStarIds: Array.from(hitStarIds),
    summary: {
      totalScore,
      vesselHits: vesselHitColors.size,
      totalVessels: vessels.length,
      shatteredCount: shatteredIds.size,
      collectedStars: hitStarIds.size,
      totalBounces,
      maxStandingWave,
      chromaticTrinity,
      duration: maxDuration,
    },
  };
}

/**
 * Helper: given a relic position and ordered list of targets (vessels first, then stars),
 * compute the ideal mirror/prism/lotus angleDeg to direct incoming light toward targets[cycleIndex].
 */
function computeSmartAngle(relic, incomingDir, targets, cycleIndex = 0) {
  if (!targets || targets.length === 0) return (relic.angleDeg + 30) % 360;
  const valid = targets.filter((tgt) => Math.hypot(tgt.x - relic.x, tgt.y - relic.y) > 24);
  if (valid.length === 0) return (relic.angleDeg + 30) % 360;
  const best = valid[((cycleIndex % valid.length) + valid.length) % valid.length];

  const outDir = normVec(best.x - relic.x, best.y - relic.y);
  if (relic.type === 'prism' || relic.type === 'lotus') {
    return Math.round(((Math.atan2(outDir.y, outDir.x) * 180) / Math.PI + 360) % 360);
  }
  // For a mirror: normal bisects (-incomingDir) and outDir
  const inRev = normVec(-incomingDir.x, -incomingDir.y);
  let nx = inRev.x + outDir.x;
  let ny = inRev.y + outDir.y;
  if (Math.hypot(nx, ny) < 1e-4) {
    // 180 deg opposite -> mirror perpendicular to incomingDir
    nx = -incomingDir.y;
    ny = incomingDir.x;
  }
  // Mirror tangent is perpendicular to normal
  const tangentAngle = Math.atan2(nx, -ny);
  return Math.round(((tangentAngle * 180) / Math.PI + 360) % 360);
}

// ===== src/engine/gameState.js =====

/**
 * 《琉璃星盘 · 折光秘典》(LUX ASTROLABE) — Core Run & Game State Engine
 *
 * Pure state transitions for:
 *  - Stage setup & socket polar mapping (including live Middle Ring rotation)
 *  - Relic inventory, board placement, drag-move, rotation, and automatic Tier I->II->III Fusion
 *  - Multi-photon Solstice volley resolution (staggered waves that react to mid-shot Eclipse shatters!)
 *  - Celestial Forge draft generation, reroll, Law acquisition, and relic fusion previews
 *  - Run statistics, Ranking (S/SS/SSS), Endless Mode, and localStorage persistence
 */


let uidSeq = 1;
function nextUid(prefix = 'r') {
  uidSeq += 1;
  return `${prefix}${uidSeq}`;
}

/**
 * Synchronizes the monotonic UID generator after loading persisted run state
 * so newly created relics/choices never collide with saved instanceIds.
 */
function syncUidFromState(state) {
  if (!state) return;
  let maxId = uidSeq;
  const scan = (id) => {
    if (typeof id !== 'string') return;
    const m = id.match(/(\d+)$/);
    if (m) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n > maxId) maxId = n;
    }
  };
  if (Array.isArray(state.inventory)) {
    for (const r of state.inventory) scan(r && r.instanceId);
  }
  if (Array.isArray(state.forgeChoices)) {
    for (const ch of state.forgeChoices) scan(ch && ch.choiceId);
  }
  uidSeq = maxId;
}

function isResumableSave(saved) {
  if (!saved || typeof saved.stageNumber !== 'number' || saved.stageNumber < 1) return false;
  if (saved.screen === 'gameover') return false;
  if (saved.screen === 'forge' || saved.screen === 'victory') return true;
  if (saved.stageScore >= saved.stageQuota) return true;
  return saved.shotsLeft > 0;
}

function createNewRun() {
  const starterInventory = [
    { instanceId: nextUid('rel'), type: 'mirror', tier: 1, socketId: null, angleDeg: 135 },
    { instanceId: nextUid('rel'), type: 'mirror', tier: 1, socketId: null, angleDeg: 45 },
    { instanceId: nextUid('rel'), type: 'crucible', tier: 1, socketId: null, angleDeg: 0 },
  ];

  const state = {
    screen: 'play', // 'title' | 'play' | 'forge' | 'victory' | 'gameover'
    stageNumber: 1,
    stardust: 50,
    totalScore: 0,
    stageScore: 0,
    stageQuota: 950,
    shotsLeft: 3,
    maxShots: 3,
    midRingAngleDeg: 0,
    rotatedBeforeShot: false,
    emitterAngleDeg: 90,
    aimAngleDeg: -90,
    inventory: starterInventory,
    laws: [],
    vessels: [],
    stars: [],
    eclipses: [],
    selectedRelicId: null,
    forgeChoices: [],
    forgeRerollCost: 25,
    forgePicked: false,
    lastClearSummary: null,
    endlessUnlocked: false,
    stats: {
      bestShotScore: 0,
      maxStandingWave: 1,
      totalBounces: 0,
      eclipsesShattered: 0,
      chromaticTrinities: 0,
      fusionsCompleted: 0,
    },
  };

  loadStage(state, 1);
  return state;
}

function loadStage(state, stageNumber) {
  const def = getStageDef(stageNumber);
  state.stageNumber = stageNumber;
  state.stageScore = 0;
  state.stageQuota = def.quota;
  state.shotsLeft = def.shots;
  state.maxShots = def.shots;
  state.midRingAngleDeg = 0;
  state.rotatedBeforeShot = false;
  state.emitterAngleDeg = def.emitterAngleDeg;
  state.aimAngleDeg = def.aimAngleDeg;
  state.selectedRelicId = null;
  state.forgePicked = false;

  // Return all relics to tray cleanly at the start of a new stage so nothing overlaps new stage vessels/eclipses
  for (const r of state.inventory) {
    r.socketId = null;
  }

  state.vessels = def.vessels.map((v) => ({
    ...v,
    charge: 0,
    lit: false,
  }));
  state.stars = def.stars.map((s) => ({
    ...s,
    collected: false,
  }));
  state.eclipses = def.eclipses.map((e) => ({
    ...e,
    maxHp: e.hp,
    shattered: false,
  }));

  // Stage 1 friendly opening pre-placement? No — keep player agency, highlight a suggested socket visually!
  return state;
}

/**
 * Returns live sockets with world coordinates given current midRingAngleDeg,
 * plus maps of occupied static entities (vessels, stars, eclipses) and relics.
 */
function resolveBoardEntities(state) {
  const sockets = buildSockets(state.midRingAngleDeg);
  const byId = new Map(sockets.map((s) => [s.id, s]));

  const resolvePos = (socketId) => {
    const sk = byId.get(socketId);
    return sk ? { x: sk.x, y: sk.y, ring: sk.ring } : { x: 0, y: 0, ring: 'center' };
  };

  const vessels = state.vessels.map((v) => ({ ...v, ...resolvePos(v.socketId) }));
  const stars = state.stars.map((s) => ({ ...s, ...resolvePos(s.socketId) }));
  const eclipses = state.eclipses.map((e) => ({ ...e, ...resolvePos(e.socketId) }));
  const relics = state.inventory
    .filter((r) => r.socketId !== null)
    .map((r) => ({ ...r, ...resolvePos(r.socketId) }));

  return { sockets, byId, vessels, stars, eclipses, relics };
}

const VALID_SOCKET_IDS = new Set(buildSockets(0).map((s) => s.id));

/**
 * Check whether a socket is free to receive a player relic (not occupied by vessel, star, or unshattered eclipse).
 */
function isSocketPlaceable(state, socketId, ignoreRelicId = null) {
  if (!socketId || !VALID_SOCKET_IDS.has(socketId)) return false;
  if (state.vessels.some((v) => v.socketId === socketId)) return false;
  if (state.stars.some((s) => s.socketId === socketId)) return false;
  if (state.eclipses.some((e) => !e.shattered && e.socketId === socketId)) return false;
  if (state.inventory.some((r) => r.socketId === socketId && r.instanceId !== ignoreRelicId)) return false;
  return true;
}

function placeRelic(state, relicId, socketId) {
  const relic = state.inventory.find((r) => r.instanceId === relicId);
  if (!relic) return false;
  if (socketId === null) {
    relic.socketId = null;
    if (state.selectedRelicId === relicId) state.selectedRelicId = null;
    return true;
  }
  if (!VALID_SOCKET_IDS.has(socketId)) return false;
  // Allow swapping if another player relic is in that socket
  const blockingStageObj =
    state.vessels.some((v) => v.socketId === socketId) ||
    state.stars.some((s) => s.socketId === socketId) ||
    state.eclipses.some((e) => !e.shattered && e.socketId === socketId);
  if (blockingStageObj) return false;

  const existing = state.inventory.find((r) => r.socketId === socketId && r.instanceId !== relicId);
  if (existing) {
    existing.socketId = relic.socketId; // swap!
  }
  relic.socketId = socketId;
  state.selectedRelicId = relic.instanceId;
  return true;
}

function rotateRelic(state, relicId, angleDeg) {
  const relic = state.inventory.find((r) => r.instanceId === relicId);
  if (!relic) return false;
  relic.angleDeg = ((angleDeg % 360) + 360) % 360;
  return true;
}

function rotateMiddleRing(state, deltaDeg = 30) {
  state.midRingAngleDeg = (((state.midRingAngleDeg + deltaDeg) % 360) + 360) % 360;
  // Also rotate directional relics seated on the middle ring so their local orientation travels smoothly with the ring
  for (const r of state.inventory) {
    if (r.socketId && r.socketId.startsWith('M') && RELIC_DEFS[r.type].rotatable) {
      r.angleDeg = (((r.angleDeg + deltaDeg) % 360) + 360) % 360;
    }
  }
  state.rotatedBeforeShot = true;
}

function setAimAngle(state, angleDeg) {
  // Clamp aim so the emitter always shoots inward toward the astrolabe interior!
  const inwardCenter = ((state.emitterAngleDeg + 180) % 360 + 360) % 360;
  let diff = ((angleDeg - inwardCenter + 540) % 360) - 180;
  diff = Math.max(-72, Math.min(72, diff));
  state.aimAngleDeg = inwardCenter + diff;
}

/**
 * Exact multi-wave preview optical simulation (does not consume a shot or mutate state).
 * Runs all staggered photons against cloned target states so estimatedVolley matches
 * executeShot().volleyScore accurately (including star decay & mid-volley eclipse shatters!).
 */
function computeLivePreview(state) {
  const { vessels, stars, eclipses, relics } = resolveBoardEntities(state);
  const photonCount = state.laws.includes('twin_solstice') ? 4 : 3;

  const simStars = stars.map((s) => ({ ...s }));
  const simEclipses = eclipses.map((e) => ({ ...e }));

  let estimatedVolley = 0;
  let firstWave = null;
  let displayWave = null;
  let totalBounces = 0;
  let maxStandingWave = 1;
  let totalShattered = 0;
  let chromaticTrinity = false;

  const predictedVesselIds = new Set();
  const predictedStarIds = new Set();
  const predictedShatterIds = new Set();
  const predictedBlockedIds = new Set();
  const predictedStandingCrucibleIds = new Set();

  for (let w = 0; w < photonCount; w++) {
    const waveSim = simulatePhotonWave(
      {
        emitterAngleDeg: state.emitterAngleDeg,
        aimAngleDeg: state.aimAngleDeg,
        relics,
        vessels,
        stars: simStars,
        eclipses: simEclipses,
        laws: state.laws,
        rotatedBeforeShot: state.rotatedBeforeShot,
      },
      { preview: true, waveIndex: w }
    );

    if (w === 0) {
      firstWave = waveSim;
      displayWave = waveSim;
    }

    for (const ev of waveSim.events) {
      if (ev.type === 'vessel_charge' && ev.targetId) {
        predictedVesselIds.add(ev.targetId);
      } else if (ev.type === 'bell_chime' && ev.meta && Array.isArray(ev.meta.chargedVessels)) {
        for (const cv of ev.meta.chargedVessels) {
          if (cv && cv.id) predictedVesselIds.add(cv.id);
        }
      } else if (ev.type === 'eclipse_block' && ev.targetId) {
        predictedBlockedIds.add(ev.targetId);
      } else if (ev.type === 'standing_wave' && ev.relicId) {
        predictedStandingCrucibleIds.add(ev.relicId);
      }
    }

    // Propagate wave mutations to preview clones for subsequent photons in this volley
    for (const [ecId, dmg] of waveSim.eclipseDamageMap.entries()) {
      const target = simEclipses.find((e) => e.id === ecId);
      if (target && !target.shattered) {
        if (waveSim.shatteredIds.includes(ecId)) {
          target.shattered = true;
          target.hp = 0;
          totalShattered += 1;
          predictedShatterIds.add(ecId);
          displayWave = waveSim;
        } else {
          target.hp = Math.max(1, target.hp - dmg);
        }
      }
    }
    for (const stId of waveSim.hitStarIds) {
      const st = simStars.find((s) => s.id === stId);
      if (st) {
        if (!st.collected) predictedStarIds.add(stId);
        st.collected = true;
      }
    }

    // If an earlier wave shattered an eclipse, show the cleanest follow-through sightline!
    if (w > 0 && totalShattered > 0) {
      const prevV = displayWave?.summary.vesselHits || 0;
      const prevS = displayWave?.summary.collectedStars || 0;
      if (
        waveSim.summary.vesselHits > prevV ||
        (waveSim.summary.vesselHits === prevV && waveSim.summary.collectedStars > prevS)
      ) {
        displayWave = waveSim;
      }
    }

    estimatedVolley += waveSim.summary.totalScore;
    totalBounces = Math.max(totalBounces, waveSim.summary.totalBounces);
    maxStandingWave = Math.max(maxStandingWave, waveSim.summary.maxStandingWave);
    if (waveSim.summary.chromaticTrinity) chromaticTrinity = true;
  }

  for (const sid of predictedShatterIds) {
    predictedBlockedIds.delete(sid);
  }

  return {
    ...displayWave,
    firstWave,
    photonCount,
    estimatedVolley,
    predictedVesselIds: Array.from(predictedVesselIds),
    predictedStarIds: Array.from(predictedStarIds),
    predictedShatterIds: Array.from(predictedShatterIds),
    predictedBlockIds: Array.from(predictedBlockedIds),
    predictedStandingCrucibleIds: Array.from(predictedStandingCrucibleIds),
    summary: {
      ...displayWave.summary,
      totalScore: estimatedVolley,
      totalBounces,
      maxStandingWave,
      shatteredCount: totalShattered,
      chromaticTrinity,
    },
  };
}

/**
 * Pure non-mutating live optical preview while dragging a relic over a candidate socket,
 * or lifting a seated relic into the recall zone (hoverSocketId === null).
 * Supports free sockets AND swapping with another placed relic just like placeRelic().
 */
function computeDragHoverPreview(state, relicId, hoverSocketId) {
  if (hoverSocketId === undefined || !relicId) return computeLivePreview(state);
  const dragged = state.inventory.find((r) => r.instanceId === relicId);
  if (!dragged) return computeLivePreview(state);

  if (hoverSocketId === null) {
    if (dragged.socketId === null) return computeLivePreview(state);
    const virtualInventory = state.inventory.map((r) =>
      r.instanceId === relicId ? { ...r, socketId: null } : r
    );
    return computeLivePreview({
      ...state,
      inventory: virtualInventory,
    });
  }

  if (!VALID_SOCKET_IDS.has(hoverSocketId)) return computeLivePreview(state);

  const blockedByStage =
    state.vessels.some((v) => v.socketId === hoverSocketId) ||
    state.stars.some((s) => s.socketId === hoverSocketId) ||
    state.eclipses.some((e) => !e.shattered && e.socketId === hoverSocketId);
  if (blockedByStage) return computeLivePreview(state);

  const origSocket = dragged.socketId;
  const virtualInventory = state.inventory.map((r) => {
    if (r.instanceId === relicId) {
      return { ...r, socketId: hoverSocketId };
    }
    if (r.socketId === hoverSocketId) {
      return { ...r, socketId: origSocket };
    }
    return r;
  });

  return computeLivePreview({
    ...state,
    inventory: virtualInventory,
  });
}

function getStageClearGrade(stageScore, stageQuota, shotsLeft, maxShots = 3) {
  const ratio = stageScore / Math.max(1, stageQuota);
  if ((ratio >= 1.8 && shotsLeft >= 1) || (ratio >= 1.45 && shotsLeft >= Math.max(2, maxShots - 1))) {
    return { grade: 'SSS', title: '天工圆满' };
  }
  if (ratio >= 1.25 || shotsLeft >= 2) {
    return { grade: 'SS', title: '璀璨凯旋' };
  }
  return { grade: 'S', title: '星辉点亮' };
}

/**
 * Resolve an entire Solstice Shot (3 staggered photons, or 4 with twin_solstice Law).
 * Each wave sees real-time Eclipse shatters & Star collections caused by earlier waves in the same volley!
 * Returns a timeline of waves for the renderer to animate smoothly, plus final applied outcome.
 */
function executeShot(state) {
  if (state.shotsLeft <= 0) return null;

  const preMidRingAngleDeg = state.midRingAngleDeg;
  const preRelics = state.inventory.map((r) => ({ ...r }));
  const photonCount = state.laws.includes('twin_solstice') ? 4 : 3;
  const staggerSec = 0.24;
  const waves = [];
  let volleyScore = 0;

  // Work sequentially on state copies so wave 2 benefits when wave 1 shatters an Eclipse!
  for (let w = 0; w < photonCount; w++) {
    const { vessels, stars, eclipses, relics } = resolveBoardEntities(state);
    const waveSim = simulatePhotonWave(
      {
        emitterAngleDeg: state.emitterAngleDeg,
        aimAngleDeg: state.aimAngleDeg,
        relics,
        vessels,
        stars,
        eclipses,
        laws: state.laws,
        rotatedBeforeShot: state.rotatedBeforeShot,
      },
      { preview: false, waveIndex: w }
    );

    // Apply wave mutations to persistent stage state
    for (const [ecId, dmg] of waveSim.eclipseDamageMap.entries()) {
      const target = state.eclipses.find((e) => e.id === ecId);
      if (target && !target.shattered) {
        if (waveSim.shatteredIds.includes(ecId)) {
          target.shattered = true;
          target.hp = 0;
          state.stats.eclipsesShattered += 1;
        } else {
          target.hp = Math.max(1, target.hp - dmg);
        }
      }
    }
    for (const stId of waveSim.hitStarIds) {
      const st = state.stars.find((s) => s.id === stId);
      if (st) st.collected = true;
    }

    // Track vessel charging (both direct beam hits and Lunar Bell sonic shockwaves)
    for (const ev of waveSim.events) {
      if (ev.type === 'vessel_charge' && ev.targetId) {
        const v = state.vessels.find((item) => item.id === ev.targetId);
        if (v) {
          v.charge += ev.deltaScore;
          v.lit = true;
        }
      } else if (ev.type === 'bell_chime' && ev.meta && Array.isArray(ev.meta.chargedVessels)) {
        for (const cv of ev.meta.chargedVessels) {
          const v = state.vessels.find((item) => item.id === cv.id);
          if (v) {
            v.charge += cv.gain;
            v.lit = true;
          }
        }
      }
    }

    volleyScore += waveSim.summary.totalScore;
    state.stats.totalBounces += waveSim.summary.totalBounces;
    state.stats.maxStandingWave = Math.max(state.stats.maxStandingWave, waveSim.summary.maxStandingWave);
    if (waveSim.summary.chromaticTrinity) state.stats.chromaticTrinities += 1;

    waves.push({
      waveIndex: w,
      delay: w * staggerSec,
      ...waveSim,
    });
  }

  state.shotsLeft -= 1;
  state.stageScore += volleyScore;
  state.totalScore += volleyScore;
  state.stats.bestShotScore = Math.max(state.stats.bestShotScore, volleyScore);
  state.rotatedBeforeShot = false;

  const stageDef = getStageDef(state.stageNumber);
  let autoRotated = false;
  if (stageDef.autoRotateAfterShot && state.stageScore < state.stageQuota && state.shotsLeft > 0) {
    rotateMiddleRing(state, 30);
    state.rotatedBeforeShot = false; // auto-rotation does not count as player manual crank bonus
    autoRotated = true;
  }

  const cleared = state.stageScore >= state.stageQuota;
  const failed = !cleared && state.shotsLeft <= 0;

  let clearReward = null;
  if (cleared) {
    const unusedShotBonus = state.shotsLeft * 25;
    const overkillRatio = Math.min(2.0, (state.stageScore - state.stageQuota) / Math.max(1, state.stageQuota));
    const overkillBonus = Math.round(overkillRatio * 45);
    const earnedDust = stageDef.rewardStardust + unusedShotBonus + overkillBonus;
    state.stardust += earnedDust;
    const clearGrade = getStageClearGrade(state.stageScore, state.stageQuota, state.shotsLeft, state.maxShots);
    clearReward = {
      stageNumber: state.stageNumber,
      stageName: stageDef.name,
      stageScore: state.stageScore,
      stageQuota: state.stageQuota,
      baseDust: stageDef.rewardStardust,
      unusedShotBonus,
      overkillBonus,
      earnedDust,
      grade: clearGrade.grade,
      gradeTitle: clearGrade.title,
      isCampaignFinale: state.stageNumber === 10,
    };
    state.lastClearSummary = clearReward;
    if (state.stageNumber === 10) {
      state.endlessUnlocked = true;
    }
  }

  const totalAnimDuration = waves.reduce(
    (m, w) => Math.max(m, w.delay + w.summary.duration),
    0.5
  );

  return {
    waves,
    volleyScore,
    totalAnimDuration,
    cleared,
    failed,
    autoRotated,
    preMidRingAngleDeg,
    postMidRingAngleDeg: state.midRingAngleDeg,
    preRelics,
    clearReward,
  };
}

/**
 * Add a relic to inventory, automatically fusing duplicates into Tier II / Tier III!
 * Rule: 2 identical relics of same tier (<3) fuse immediately into next tier!
 * Returns { fused: boolean, relic, newTier }.
 */
function addOrFuseRelic(state, type) {
  // Check if player already has a Tier 1 or Tier 2 of this type that can fuse immediately
  const candidate = state.inventory.find((r) => r.type === type && r.tier < 3);
  if (candidate) {
    candidate.tier += 1;
    state.stats.fusionsCompleted += 1;
    // Chain fusion check: if two Tier 2 exist, merge them into Tier 3!
    const pairT2 = state.inventory.filter((r) => r.type === type && r.tier === 2);
    if (pairT2.length >= 2) {
      pairT2[0].tier = 3;
      const idx = state.inventory.indexOf(pairT2[1]);
      if (idx >= 0) state.inventory.splice(idx, 1);
      state.stats.fusionsCompleted += 1;
      return { fused: true, relic: pairT2[0], newTier: 3 };
    }
    return { fused: true, relic: candidate, newTier: candidate.tier };
  }

  const newRelic = {
    instanceId: nextUid('rel'),
    type,
    tier: 1,
    socketId: null,
    angleDeg: type === 'mirror' ? 135 : 0,
  };
  state.inventory.push(newRelic);
  return { fused: false, relic: newRelic, newTier: 1 };
}

/**
 * Generate 3 curated Celestial Forge choices (2 Relics + 1 Celestial Law, or 3 Relics if all Laws owned).
 */
function generateForgeChoices(state, rng = Math.random) {
  const allRelicTypes = Object.keys(RELIC_DEFS);
  const unownedLaws = Object.keys(LAW_DEFS).filter((id) => !state.laws.includes(id));

  const shuffle = (arr) => {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const pickedRelics = shuffle(allRelicTypes).slice(0, unownedLaws.length > 0 ? 2 : 3);
  const choices = pickedRelics.map((type) => {
    const def = RELIC_DEFS[type];
    const existing = state.inventory.find((r) => r.type === type && r.tier < 3);
    const hasMaxTier = state.inventory.some((r) => r.type === type && r.tier >= 3);
    const ownedTier = existing ? existing.tier : hasMaxTier ? 3 : 0;
    const willFuse = Boolean(existing);
    const willChainFuse = Boolean(
      existing &&
        existing.tier === 1 &&
        state.inventory.some((r) => r.type === type && r.tier === 2 && r.instanceId !== existing.instanceId)
    );
    const targetTier = willFuse ? (willChainFuse ? 3 : existing.tier + 1) : 1;
    return {
      choiceId: nextUid('ch'),
      kind: 'relic',
      type,
      name: def.name,
      tag: willFuse ? `升阶融合 → ${targetTier === 2 ? 'II阶精工' : 'III阶天工'}` : def.tag,
      desc: def.tierStats[targetTier - 1].desc,
      accent: def.accent,
      sprite: def.sprite,
      willFuse,
      willChainFuse,
      ownedTier,
      targetTier,
      cost: 0, // 1 free draft pick per stage! Additional shop buys cost stardust
      buyCost: def.cost,
      taken: false,
    };
  });

  if (unownedLaws.length > 0) {
    const lawId = shuffle(unownedLaws)[0];
    const law = LAW_DEFS[lawId];
    choices.push({
      choiceId: nextUid('ch'),
      kind: 'law',
      lawId,
      name: law.name,
      tag: '星律圣谕 · 永久被动',
      desc: law.desc,
      accent: law.accent,
      symbol: law.symbol,
      cost: 0,
      buyCost: law.cost,
      taken: false,
    });
  }

  state.forgeChoices = choices;
  state.forgeRerollCost = 25;
  state.forgePicked = false;
  return choices;
}

function claimForgeChoice(state, choiceId) {
  const ch = state.forgeChoices.find((c) => c.choiceId === choiceId);
  if (!ch || ch.taken) return { ok: false, reason: 'unavailable' };

  const price = state.forgePicked ? ch.buyCost : 0;
  if (state.stardust < price) return { ok: false, reason: 'insufficient_stardust' };

  state.stardust -= price;
  ch.taken = true;
  state.forgePicked = true;

  if (ch.kind === 'relic') {
    const res = addOrFuseRelic(state, ch.type);
    return { ok: true, kind: 'relic', ...res };
  }
  if (ch.kind === 'law') {
    if (!state.laws.includes(ch.lawId)) {
      state.laws.push(ch.lawId);
    }
    return { ok: true, kind: 'law', lawId: ch.lawId };
  }
  return { ok: false, reason: 'unknown' };
}

function rerollForge(state, rng = Math.random) {
  if (state.stardust < state.forgeRerollCost) return false;
  const prevCost = state.forgeRerollCost;
  state.stardust -= prevCost;
  const prevPicked = state.forgePicked;
  generateForgeChoices(state, rng);
  state.forgePicked = prevPicked;
  state.forgeRerollCost = Math.min(75, prevCost + 15);
  return true;
}

function getAstrolabeRank(state) {
  const s = state.totalScore;
  if (state.stageNumber >= 10 && s >= 120000) return { grade: 'SSS', title: '司光至尊 · GRAND LUMINARY' };
  if (state.stageNumber >= 10 || s >= 75000) return { grade: 'SS', title: '天工星使 · MASTER OPTICIAN' };
  if (state.stageNumber >= 7 || s >= 35000) return { grade: 'S', title: '琉璃大匠 · PRISM ARCHON' };
  if (state.stageNumber >= 4 || s >= 12000) return { grade: 'A', title: '折光司仪 · STAR WEAVER' };
  return { grade: 'B', title: '观星学徒 · ASTROLABE NOVICE' };
}

const SAVE_KEY = 'lux_astrolabe_save_v1';

function saveRunToStorage(state) {
  try {
    if (typeof localStorage === 'undefined') return false;
    const payload = JSON.stringify({
      version: 1,
      savedAt: Date.now(),
      state,
    });
    localStorage.setItem(SAVE_KEY, payload);
    return true;
  } catch {
    return false;
  }
}

function loadRunFromStorage() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 1 || !parsed.state) return null;
    syncUidFromState(parsed.state);
    return parsed.state;
  } catch {
    return null;
  }
}

function clearRunStorage() {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}

// ===== src/audio/soundEngine.js =====

/**
 * 《琉璃星盘 · 折光秘典》(LUX ASTROLABE) — Hybrid Studio BGM + Interactive Harmonic Foley Engine
 *
 * - Plays seamless studio-rendered stereo MP3 soundtracks (Sanctuary theme & Boss Eclipse theme)
 *   with smooth crossfade transitions.
 * - Real-time Web Audio harmonic synthesis tuned in D Major Pentatonic / Lydian so EVERY mirror
 *   reflection, prism split, lunar bell chime, crucible standing wave, and vessel charge builds
 *   an ascending celestial chord progression synchronized with gameplay combos!
 * - Works cleanly both via HTTP server and direct file:// double-click!
 */

const PENTATONIC_MAJOR_HZ = [
  587.33,  // D5
  659.25,  // E5
  739.99,  // F#5
  880.00,  // A5
  987.77,  // B5
  1174.66, // D6
  1318.51, // E6
  1479.98, // F#6
  1760.00, // A6
  1975.53, // B6
  2349.32, // D7
];

// D Minor Pentatonic — harmonizes natively with Eclipse Boss BGM (Dm / Gm7 / Bb / A7)
const PENTATONIC_MINOR_HZ = [
  587.33,  // D5
  698.46,  // F5
  783.99,  // G5
  880.00,  // A5
  1046.50, // C6
  1174.66, // D6
  1396.91, // F6
  1567.98, // G6
  1760.00, // A6
  2093.00, // C7
  2349.32, // D7
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmMuted = false;
    this.unlocked = false;
    this.currentTrackKey = null;
    this.tracks = {};
    this.masterGain = null;
    this.sfxGain = null;
    this.sfxFilter = null;
    this.reverbFilter = null;
    this.reverbNode = null;
    this.compressor = null;
    this._noiseBuffer = null;
    this.comboStep = 0;
    this._lastEventMs = new Map();
    this._recentHits = [];
    this._bgmTargetVol = 0.36;
    this._fadeTimer = null;
    this._visibilityBound = false;
  }

  _resumeContextIfNeeded() {
    if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
      try {
        this.ctx.resume().catch(() => {});
      } catch {
        // ignore
      }
    }
  }

  _bindVisibilityLifecycle() {
    if (this._visibilityBound || typeof document === 'undefined') return;
    this._visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        for (const audio of Object.values(this.tracks)) {
          if (audio && !audio.paused) {
            try { audio.pause(); } catch {}
          }
        }
        if (this.ctx && this.ctx.state === 'running' && typeof this.ctx.suspend === 'function') {
          try { this.ctx.suspend().catch(() => {}); } catch {}
        }
      } else {
        this._resumeContextIfNeeded();
        if (this.unlocked && !this.muted && !this.bgmMuted && this.currentTrackKey) {
          const active = this.tracks[this.currentTrackKey];
          if (active && active.paused) {
            active.play().catch(() => {});
          }
        }
      }
    });
  }

  unlock() {
    this._bindVisibilityLifecycle();
    if (this.unlocked) {
      this._resumeContextIfNeeded();
      if (!this.muted && !this.bgmMuted && this.currentTrackKey) {
        const active = this.tracks[this.currentTrackKey];
        if (active && active.paused && typeof document !== 'undefined' && document.visibilityState !== 'hidden') {
          active.play().catch(() => {});
        }
      }
      return;
    }
    this.unlocked = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      try {
        this.ctx = new AudioCtx();
        this._resumeContextIfNeeded();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.85;

        // Soft studio limiter/compressor prevents clipping during massive Lotus/Prism firework combos
        if (typeof this.ctx.createDynamicsCompressor === 'function') {
          this.compressor = this.ctx.createDynamicsCompressor();
          this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
          this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
          this.compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
          this.compressor.attack.setValueAtTime(0.004, this.ctx.currentTime);
          this.compressor.release.setValueAtTime(0.14, this.ctx.currentTime);
          this.masterGain.connect(this.compressor);
          this.compressor.connect(this.ctx.destination);
        } else {
          this.masterGain.connect(this.ctx.destination);
        }

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.72;
        if (typeof this.ctx.createBiquadFilter === 'function') {
          // Warm cloisonne crystal sheen: tames brittle ultra-high harmonics during dense combos
          this.sfxFilter = this.ctx.createBiquadFilter();
          this.sfxFilter.type = 'lowpass';
          this.sfxFilter.frequency.setValueAtTime(5200, this.ctx.currentTime);
          this.sfxFilter.Q.setValueAtTime(0.65, this.ctx.currentTime);
          this.sfxGain.connect(this.sfxFilter);
          this.sfxFilter.connect(this.masterGain);
        } else {
          this.sfxGain.connect(this.masterGain);
        }

        this._noiseBuffer = this._buildNoiseBuffer(0.45);
        this.reverbNode = this._buildHallImpulse(1.5, 2.8);
        if (this.reverbNode) {
          const wet = this.ctx.createGain();
          wet.gain.value = 0.28;
          if (typeof this.ctx.createBiquadFilter === 'function') {
            // Warm hall damping prevents highpass shatter noise & upper partials from hissing through reverb
            this.reverbFilter = this.ctx.createBiquadFilter();
            this.reverbFilter.type = 'lowpass';
            this.reverbFilter.frequency.setValueAtTime(3800, this.ctx.currentTime);
            this.reverbFilter.Q.setValueAtTime(0.5, this.ctx.currentTime);
            this.reverbNode.connect(this.reverbFilter);
            this.reverbFilter.connect(wet);
          } else {
            this.reverbNode.connect(wet);
          }
          wet.connect(this.masterGain);
        }
      } catch {
        this.ctx = null;
      }
    }

    this._initTracks();
    if (this.currentTrackKey) {
      this.playBgm(this.currentTrackKey);
    }
  }

  _initTracks() {
    const defs = {
      sanctuary: './assets/audio/bgm_sanctuary.mp3',
      eclipse: './assets/audio/bgm_eclipse.mp3',
    };
    for (const [key, src] of Object.entries(defs)) {
      if (!this.tracks[key]) {
        const audio = new Audio(src);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0.36;
        this.tracks[key] = audio;
      }
    }
  }

  _buildNoiseBuffer(seconds) {
    if (!this.ctx) return null;
    try {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buf;
    } catch {
      return null;
    }
  }

  _buildHallImpulse(seconds, decay) {
    if (!this.ctx) return null;
    try {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const env = Math.pow(1 - i / len, decay);
          data[i] = (Math.random() * 2 - 1) * env * 0.45;
        }
      }
      const conv = this.ctx.createConvolver();
      conv.buffer = buf;
      return conv;
    } catch {
      return null;
    }
  }

  playBgm(trackKey = 'sanctuary') {
    this.currentTrackKey = trackKey;
    if (!this.unlocked) return;
    this._initTracks();
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }

    const targetVol = this.muted || this.bgmMuted ? 0 : this._bgmTargetVol;
    const incoming = this.tracks[trackKey];
    if (incoming && incoming.paused) {
      incoming.volume = 0;
      incoming.play().catch(() => {});
    }

    const stepMs = 30;
    const steps = 18; // ~540ms smooth crossfade between Sanctuary and Eclipse Boss themes
    let tick = 0;
    const startVols = {};
    for (const [k, audio] of Object.entries(this.tracks)) {
      startVols[k] = audio.volume;
    }

    this._fadeTimer = setInterval(() => {
      tick += 1;
      const frac = Math.min(1, tick / steps);
      const liveTarget = this.muted || this.bgmMuted ? 0 : this._bgmTargetVol;
      for (const [k, audio] of Object.entries(this.tracks)) {
        if (k === this.currentTrackKey) {
          audio.volume = Math.max(0, Math.min(1, startVols[k] + (liveTarget - startVols[k]) * frac));
        } else {
          audio.volume = Math.max(0, Math.min(1, startVols[k] * (1 - frac)));
          if (frac >= 1 && !audio.paused) {
            audio.pause();
          }
        }
      }
      if (frac >= 1) {
        clearInterval(this._fadeTimer);
        this._fadeTimer = null;
      }
    }, stepMs);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.03);
    }
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }
    for (const [k, audio] of Object.entries(this.tracks)) {
      if (k === this.currentTrackKey) {
        const vol = muted || this.bgmMuted ? 0 : this._bgmTargetVol;
        audio.volume = vol;
        if (vol > 0 && audio.paused && this.unlocked) {
          audio.play().catch(() => {});
        }
      } else {
        audio.volume = 0;
        if (!audio.paused) audio.pause();
      }
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  resetCombo() {
    this.comboStep = 0;
    this._recentHits.length = 0;
  }

  _getScale() {
    return this.currentTrackKey === 'eclipse' ? PENTATONIC_MINOR_HZ : PENTATONIC_MAJOR_HZ;
  }

  _computeBurstGain() {
    const now = performance.now();
    while (this._recentHits.length > 0 && now - this._recentHits[0] > 260) {
      this._recentHits.shift();
    }
    this._recentHits.push(now);
    const n = this._recentHits.length;
    if (n <= 4) return 1.0;
    return Math.max(0.52, 1.0 - (n - 4) * 0.055);
  }

  _routeNode(node, pan = 0, wet = true) {
    let out = node;
    if (pan !== 0 && typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.68, Math.min(0.68, pan)), this.ctx.currentTime);
      node.connect(panner);
      out = panner;
    }
    out.connect(this.sfxGain);
    if (wet && this.reverbNode) out.connect(this.reverbNode);
    return out;
  }

  _tone(freq, dur, type = 'sine', vol = 0.2, delay = 0, wet = true, pan = 0) {
    if (!this.ctx || this.muted) return;
    const safeDur = Math.max(0.02, dur);
    const attack = Math.min(0.011, safeDur * 0.35);
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + safeDur);

    osc.connect(g);
    const tail = this._routeNode(g, pan, wet);
    osc.onended = () => {
      try {
        osc.disconnect();
        g.disconnect();
        if (tail !== g) tail.disconnect();
      } catch {
        // ignore
      }
    };

    osc.start(now);
    osc.stop(now + safeDur + 0.03);
  }

  _noiseBurst(dur, filterFreq, q = 2.0, vol = 0.12, delay = 0, filterType = 'bandpass', wet = false, pan = 0) {
    if (!this.ctx || this.muted || !this._noiseBuffer) return;
    const safeDur = Math.max(0.014, dur);
    const attack = Math.min(0.004, safeDur * 0.3);
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this._noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(q, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + safeDur);

    src.connect(filter);
    filter.connect(g);
    const tail = this._routeNode(g, pan, wet);
    src.onended = () => {
      try {
        src.disconnect();
        filter.disconnect();
        g.disconnect();
        if (tail !== g) tail.disconnect();
      } catch {
        // ignore
      }
    };

    src.start(now);
    src.stop(now + safeDur + 0.02);
  }

  /** Crisp magnetic brass socket click when placing/snapping a relic */
  playSnap() {
    if (!this.ctx || this.muted) return;
    this._noiseBurst(0.028, 3400, 3.2, 0.09, 0, 'bandpass', false);
    this._tone(1180, 0.055, 'triangle', 0.14, 0, false);
    this._tone(520, 0.09, 'sine', 0.13, 0.012, true);
  }

  /** Tactile vernier gear tick when rotating mirror angle or astrolabe ring */
  playGearTick(heavy = false) {
    if (!this.ctx || this.muted) return;
    if (heavy) {
      this._noiseBurst(0.045, 2200, 2.4, 0.10, 0, 'bandpass', false);
      this._tone(185, 0.16, 'triangle', 0.22, 0, true);
      this._tone(415, 0.10, 'sine', 0.13, 0.032, true);
      this._tone(620, 0.14, 'triangle', 0.09, 0.064, true);
    } else {
      this._noiseBurst(0.018, 4100, 4.0, 0.06, 0, 'bandpass', false);
      this._tone(940, 0.032, 'triangle', 0.075, 0, false);
    }
  }

  /** Launch pulse when clicking IGNITE */
  playIgnite() {
    if (!this.ctx || this.muted) return;
    this.resetCombo();
    const now = this.ctx.currentTime;
    const isEclipse = this.currentTrackKey === 'eclipse';
    // Warm rising golden shimmer chord matching active BGM tonality
    this._noiseBurst(0.24, 1800, 1.1, 0.075, 0, 'bandpass', true);
    this._tone(293.66, 0.58, 'triangle', 0.20, 0, true);
    this._tone(isEclipse ? 349.23 : 440.0, 0.48, 'sine', 0.15, 0.04, true);
    this._tone(587.33, 0.52, 'sine', 0.16, 0.08, true);

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.22);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.onended = () => {
      try {
        osc.disconnect();
        g.disconnect();
      } catch {
        // ignore
      }
    };
    osc.start(now);
    osc.stop(now + 0.3);
  }

  /** Ascending harmonic ping for each optical interaction */
  playEvent(ev) {
    if (!this.ctx || this.muted) return;
    // Per-type micro-throttle (42ms) keeps dense multi-branch combos shimmering without harsh oscillator stacking
    const important =
      ev.type === 'eclipse_shatter' ||
      ev.type === 'standing_wave' ||
      ev.type === 'chromatic_trinity' ||
      ev.type === 'bell_harmony';
    if (!important) {
      const nowMs = performance.now();
      const prev = this._lastEventMs.get(ev.type) || 0;
      if (nowMs - prev < 42) return;
      this._lastEventMs.set(ev.type, nowMs);
    }

    const scale = this._getScale();
    const idx = Math.min(scale.length - 1, this.comboStep);
    const freq = scale[idx];
    this.comboStep = Math.min(scale.length - 1, this.comboStep + 1);
    const burstScale = important ? 1.0 : this._computeBurstGain();
    const pan = typeof ev.x === 'number' ? Math.max(-0.65, Math.min(0.65, ev.x / 215)) : 0;

    switch (ev.type) {
      case 'mirror_bounce':
        // Glass crystal mirror ping + faint crystalline transient
        this._tone(freq, 0.32, 'sine', 0.15 * burstScale, 0, true, pan);
        this._tone(freq * 2.004, 0.16, 'triangle', 0.055 * burstScale, 0, true, pan);
        this._noiseBurst(0.022, 4800, 3.5, 0.035 * burstScale, 0, 'bandpass', false, pan);
        break;
      case 'prism_split':
      case 'lotus_split': {
        // Prismatic arpeggiated chord sparkle aligned to current key
        const f2 = scale[Math.min(scale.length - 1, idx + 2)];
        const f3 = scale[Math.min(scale.length - 1, idx + 4)];
        this._tone(freq, 0.38, 'sine', 0.14 * burstScale, 0, true, pan);
        this._tone(f2, 0.40, 'sine', 0.12 * burstScale, 0.026, true, pan * 0.6);
        this._tone(f3, 0.44, 'triangle', 0.095 * burstScale, 0.052, true, pan * -0.4);
        break;
      }
      case 'crucible_amp':
        this._tone(freq * 0.5, 0.38, 'triangle', 0.15 * burstScale, 0, true, pan);
        this._tone(freq * 1.5, 0.42, 'sine', 0.13 * burstScale, 0.022, true, pan);
        break;
      case 'standing_wave':
        // Deep singing-bowl harmonic burst!
        this._tone(146.83, 0.62, 'triangle', 0.26, 0, true, pan * 0.4);
        this._tone(freq, 0.54, 'sine', 0.20, 0.01, true, pan);
        this._tone(freq * 1.5, 0.58, 'sine', 0.16, 0.04, true, pan);
        this._tone(freq * 2.002, 0.64, 'triangle', 0.11, 0.075, true, pan);
        break;
      case 'bell_chime':
        // Silvery moon-bell overtone ring (2.76x bell partial!)
        this._tone(freq * 1.5, 0.78, 'sine', 0.17 * burstScale, 0, true, pan);
        this._tone(freq * 2.756, 0.44, 'sine', 0.065 * burstScale, 0.008, true, pan);
        break;
      case 'gravity_slingshot': {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(185, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.28);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.16 * burstScale, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.connect(g);
        const tail = this._routeNode(g, pan, true);
        osc.onended = () => {
          try {
            osc.disconnect();
            g.disconnect();
            if (tail !== g) tail.disconnect();
          } catch {
            // ignore
          }
        };
        osc.start(now);
        osc.stop(now + 0.38);
        break;
      }
      case 'rose_refuel':
        this._tone(freq, 0.34, 'triangle', 0.14 * burstScale, 0, true, pan);
        this._tone(freq * 1.333, 0.36, 'sine', 0.12 * burstScale, 0.03, true, pan);
        break;
      case 'star_collect': {
        // Pure scale-locked consonant sparkle (avoids out-of-key major-3rd F#/B clashes on D-Minor Boss stages!)
        const fStar = scale[Math.min(scale.length - 1, idx + 2)];
        const fTop = scale[Math.min(scale.length - 1, idx + 5)];
        this._tone(fStar, 0.38, 'sine', 0.14 * burstScale, 0, true, pan);
        this._tone(fTop, 0.42, 'sine', 0.10 * burstScale, 0.035, true, pan);
        break;
      }
      case 'vessel_charge':
        this._tone(293.66, 0.46, 'sine', 0.16 * burstScale, 0, true, pan * 0.5);
        this._tone(freq, 0.48, 'sine', 0.18 * burstScale, 0.015, true, pan);
        this._tone(freq * 1.5, 0.52, 'triangle', 0.095 * burstScale, 0.04, true, pan);
        break;
      case 'eclipse_shatter': {
        // Resonant obsidian sub-impact + crystalline glass shatter burst!
        const now = this.ctx.currentTime;
        const sub = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(145, now);
        sub.frequency.exponentialRampToValueAtTime(48, now + 0.34);
        sg.gain.setValueAtTime(0.001, now);
        sg.gain.linearRampToValueAtTime(0.32, now + 0.012);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        sub.connect(sg);
        const tail = this._routeNode(sg, pan * 0.3, true);
        sub.onended = () => {
          try {
            sub.disconnect();
            sg.disconnect();
            if (tail !== sg) tail.disconnect();
          } catch {
            // ignore
          }
        };
        sub.start(now);
        sub.stop(now + 0.4);

        this._noiseBurst(0.22, 3200, 1.4, 0.18, 0.005, 'highpass', true, pan);
        this._tone(scale[Math.min(scale.length - 1, 6)], 0.32, 'triangle', 0.15, 0.012, true, pan);
        this._tone(scale[Math.min(scale.length - 1, 8)], 0.38, 'sine', 0.13, 0.035, true, pan * -0.5);
        this._tone(scale[scale.length - 1], 0.45, 'sine', 0.11, 0.068, true, pan * 0.5);
        break;
      }
      case 'eclipse_block':
        this._noiseBurst(0.055, 950, 2.2, 0.09 * burstScale, 0, 'bandpass', false, pan);
        this._tone(130, 0.18, 'triangle', 0.16 * burstScale, 0, false, pan);
        this._tone(98, 0.22, 'sine', 0.13 * burstScale, 0.02, false, pan);
        break;
      case 'chromatic_trinity': {
        const chord = this.currentTrackKey === 'eclipse'
          ? [587.33, 698.46, 880, 1174.66, 1396.91]
          : [587.33, 739.99, 880, 1174.66, 1479.98];
        chord.forEach((f, i) => {
          this._tone(f, 0.88, 'sine', 0.16, i * 0.055, true, (i - 2) * 0.22);
        });
        break;
      }
      case 'bell_harmony': {
        const chord = this.currentTrackKey === 'eclipse'
          ? [880, 1046.5, 1396.91, 1760]
          : [880, 1174.66, 1479.98, 1760];
        chord.forEach((f, i) => {
          this._tone(f, 0.80, 'sine', 0.15, i * 0.045, true, (i - 1.5) * 0.25);
        });
        break;
      }
      default:
        break;
    }
  }

  /** Radiant celestial fanfare on stage clear or relic fusion (harmonized to active BGM key!) */
  playVictoryFanfare() {
    if (!this.ctx || this.muted) return;
    const notes = this.currentTrackKey === 'eclipse'
      ? [587.33, 698.46, 880.0, 1174.66, 1396.91, 1760.0] // D5 F5 A5 D6 F6 A6 (heroic D Minor)
      : [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0]; // D5 F#5 A5 D6 F#6 A6 (radiant D Major)
    notes.forEach((f, i) => {
      this._tone(f, 0.95, i % 2 === 0 ? 'sine' : 'triangle', 0.18, i * 0.075, true);
    });
  }

  /** Crisp golden shimmer chime when live score crosses 100% quota mid-shot */
  playQuotaChime() {
    if (!this.ctx || this.muted) return;
    const notes = this.currentTrackKey === 'eclipse'
      ? [698.46, 1174.66, 1396.91, 1760.0] // F5 D6 F6 A6 (consonant over Boss D Minor BGM)
      : [739.99, 1174.66, 1479.98, 2217.46]; // F#5 D6 F#6 C#7 (D Major shimmer)
    notes.forEach((f, i) => {
      this._tone(f, 0.65, i === 0 ? 'triangle' : 'sine', 0.17, i * 0.045, true);
    });
  }

  playFusionChime() {
    if (!this.ctx || this.muted) return;
    [440, 587.33, 880, 1174.66, 1760].forEach((f, i) => {
      this._tone(f, 0.7, 'sine', 0.17, i * 0.06, true);
    });
  }
}

// ===== src/render/renderer.js =====

/**
 * 《琉璃星盘 · 折光秘典》(LUX ASTROLABE) — 60FPS HiDPI Layered Canvas Renderer & VFX Engine
 *
 * Composites bespoke Gemini cloisonne/crystal sprites with real-time:
 *  - Rotating antique brass astrolabe rings & degree vernier markings
 *  - Additive volumetric chromatic light beams & live sightline previews
 *  - Living staggered photon comets, standing-wave flares, sonic shockwaves, glass shatters
 *  - Diegetic on-board Brass Vernier Rotation Dial for effortless mobile thumb tuning
 */


const SPRITE_FILES = {
  board_bg: './assets/images/board_bg.jpg',
  astrolabe_ring: './assets/images/astrolabe_ring.png',
  sun_emitter: './assets/images/sun_emitter.png',
  relic_mirror: './assets/images/relic_mirror.png',
  relic_prism: './assets/images/relic_prism.png',
  relic_crucible: './assets/images/relic_crucible.png',
  relic_bell: './assets/images/relic_bell.png',
  relic_gravity: './assets/images/relic_gravity.png',
  relic_rose_lens: './assets/images/relic_rose_lens.png',
  relic_lotus: './assets/images/relic_lotus.png',
  relic_vessel: './assets/images/relic_vessel.png',
  relic_star_node: './assets/images/relic_star_node.png',
  relic_eclipse: './assets/images/relic_eclipse.png',
};

const POPUP_PALETTE = {
  gold: { text: '#fff2b8', border: 'rgba(255, 224, 138, 0.78)', glow: '#ffae34' },
  ruby: { text: '#ffd0dc', border: 'rgba(255, 118, 152, 0.78)', glow: '#ff3b6b' },
  cyan: { text: '#d4f8ff', border: 'rgba(116, 236, 255, 0.78)', glow: '#26c6ff' },
  emerald: { text: '#c4ffe6', border: 'rgba(98, 248, 178, 0.78)', glow: '#1ed984' },
  violet: { text: '#f3e0ff', border: 'rgba(208, 156, 255, 0.84)', glow: '#a96bff' },
};

function lerpAngleDeg(current, target, alpha) {
  let diff = ((target - current + 540) % 360) - 180;
  return current + diff * alpha;
}

class AstrolabeRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sprites = {};
    this.loadedCount = 0;
    this.totalSprites = Object.keys(SPRITE_FILES).length;

    // Logical-to-CSS transform params updated on resize
    this.cssWidth = 390;
    this.cssHeight = 520;
    this.dpr = 1;
    this.cx = 195;
    this.cy = 260;
    this.scale = 0.72;

    // Smooth visual state
    this.visualMidRingDeg = 0;
    this.time = 0;
    this.shakeAmp = 0;
    this.flashAlpha = 0;
    this.flashColor = '#ffd86b';
    this.ringFlashAlpha = 0;
    this.emitterRecoil = 0;
    this.muzzleFlash = 0;

    // Ambient floating stardust motes
    this.motes = Array.from({ length: 42 }, (_, i) => ({
      angle: (i * 137.5 * Math.PI) / 180,
      r: 30 + ((i * 37) % 245),
      speed: 0.04 + (i % 7) * 0.012,
      size: 0.9 + (i % 4) * 0.55,
      phase: i * 0.9,
      hue: i % 3 === 0 ? '#74e8ff' : '#ffd97d',
    }));

    // Active transient VFX
    this.particles = [];
    this.shards = [];
    this.shockwaves = [];
    this.popups = [];
    this.afterglowBranches = [];
    this.entityPulses = new Map();
    this.targetLockFx = null;
  }

  loadAssets(onProgress) {
    return new Promise((resolve) => {
      let done = 0;
      const finishOne = () => {
        done += 1;
        this.loadedCount = done;
        if (onProgress) onProgress(done, this.totalSprites);
        if (done >= this.totalSprites) resolve();
      };
      for (const [key, src] of Object.entries(SPRITE_FILES)) {
        const img = new Image();
        img.onload = () => {
          this.sprites[key] = img;
          finishOne();
        };
        img.onerror = () => {
          this.sprites[key] = null;
          finishOne();
        };
        img.src = src;
      }
    });
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.cssWidth = Math.max(240, rect.width || 390);
    this.cssHeight = Math.max(240, rect.height || 480);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.canvas.width = Math.round(this.cssWidth * this.dpr);
    this.canvas.height = Math.round(this.cssHeight * this.dpr);

    const minDim = Math.min(this.cssWidth, this.cssHeight);
    // Fit sculpted antique brass bezel cleanly with extra top clearance on compact screens (including 375x667 + Laws bar!)
    let fitRatio = 0.482;
    let yShiftMax = 8;
    let yShiftFrac = 0.10;
    if (this.cssHeight < 415) {
      fitRatio = 0.432;
      yShiftMax = 18;
      yShiftFrac = 0.30;
    } else if (this.cssHeight < 460) {
      fitRatio = 0.455;
      yShiftMax = 14;
      yShiftFrac = 0.24;
    }
    this.scale = (minDim * fitRatio) / BOARD.BEZEL_OUTER_R;
    this.cx = this.cssWidth * 0.5;
    const bezelR = BOARD.BEZEL_OUTER_R * this.scale;
    const vSlack = Math.max(0, this.cssHeight - bezelR * 2);
    const yShift = Math.min(yShiftMax, vSlack * yShiftFrac);
    this.cy = this.cssHeight * 0.5 + yShift;
  }

  screenToBoard(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    return {
      x: (sx - this.cx) / this.scale,
      y: (sy - this.cy) / this.scale,
    };
  }

  boardToScreen(bx, by) {
    return {
      x: this.cx + bx * this.scale,
      y: this.cy + by * this.scale,
    };
  }

  triggerEntityPulse(key, color = '#fff2b8', dur = 0.21) {
    if (!key) return;
    this.entityPulses.set(key, { age: 0, dur, color });
  }

  _getPulse(key) {
    const p = this.entityPulses.get(key);
    if (!p) return null;
    const k = Math.min(1, p.age / Math.max(0.01, p.dur));
    return {
      scale: 1 + 0.16 * Math.sin(k * Math.PI) * (1 - k * 0.35),
      flash: Math.pow(1 - k, 1.7) * 0.8,
      color: p.color,
    };
  }

  triggerPlaceFx(x, y, accentColor = '#ffe08a') {
    this.shockwaves.push({
      x,
      y,
      r: 10,
      maxR: 44,
      color: '#ffe08a',
      lineWidth: 3.0,
      age: 0,
      maxAge: 0.38,
    });
    this._spawnBurst(x, y, '#ffe496', 8, 95);
    if (accentColor && accentColor !== '#ffe08a') {
      this._spawnBurst(x, y, accentColor, 5, 80);
    }
  }

  triggerRingRotationFx(deltaDeg = 30) {
    this.ringFlashAlpha = 0.65;
    const dir = deltaDeg >= 0 ? 1 : -1;
    for (let i = 0; i < 12; i++) {
      const a = degToRad(i * 30 + this.visualMidRingDeg);
      const px = Math.cos(a) * BOARD.MID_RING_R;
      const py = Math.sin(a) * BOARD.MID_RING_R;
      const tx = -Math.sin(a) * dir;
      const ty = Math.cos(a) * dir;
      const spd = 42 + Math.random() * 48;
      this.particles.push({
        x: px + (Math.random() - 0.5) * 6,
        y: py + (Math.random() - 0.5) * 6,
        vx: tx * spd + Math.cos(a) * (Math.random() - 0.5) * 24,
        vy: ty * spd + Math.sin(a) * (Math.random() - 0.5) * 24,
        size: 1.5 + Math.random() * 1.9,
        color: i % 2 === 0 ? '#ffe49a' : '#7ff0ff',
        age: 0,
        maxAge: 0.32 + Math.random() * 0.25,
      });
    }
  }

  triggerQuotaBurst(vessels = []) {
    this.shakeAmp = Math.max(this.shakeAmp, 5.5);
    this.flashAlpha = Math.max(this.flashAlpha, 0.24);
    this.flashColor = '#ffe694';
    for (const vs of vessels) {
      this.triggerEntityPulse(`vessel:${vs.id}`, '#fff2b8', 0.34);
      this.shockwaves.push({
        x: vs.x,
        y: vs.y,
        r: 14,
        maxR: 112,
        color: '#ffe082',
        lineWidth: 4.2,
        age: 0,
        maxAge: 0.68,
      });
      this.shockwaves.push({
        x: vs.x,
        y: vs.y,
        r: 10,
        maxR: 84,
        color: '#64ffcb',
        lineWidth: 2.8,
        age: 0,
        maxAge: 0.55,
      });
      this._spawnBurst(vs.x, vs.y, '#ffe48e', 16, 175);
      this._spawnBurst(vs.x, vs.y, '#7bffd0', 10, 145);
    }
    this.showBannerPopup('✦ 圣杯满辉 · 试炼达成!', 'gold', -142, true);
  }

  triggerMuzzlePulse(emX, emY, dx, dy) {
    this.emitterRecoil = 1.0;
    this.muzzleFlash = 1.0;
    this.shockwaves.push({
      x: emX + dx * 12,
      y: emY + dy * 12,
      r: 6,
      maxR: 36,
      color: '#ffe696',
      lineWidth: 2.6,
      age: 0,
      maxAge: 0.28,
    });
    for (let i = 0; i < 7; i++) {
      const spread = (Math.random() - 0.5) * 0.85;
      const baseA = Math.atan2(dy, dx) + spread;
      const spd = 70 + Math.random() * 110;
      this.particles.push({
        x: emX + dx * 14,
        y: emY + dy * 14,
        vx: Math.cos(baseA) * spd,
        vy: Math.sin(baseA) * spd,
        size: 1.8 + Math.random() * 2.2,
        color: i % 2 === 0 ? '#fff2ba' : '#ffbd4a',
        shape: i % 3 === 0 ? 'star' : 'dot',
        age: 0,
        maxAge: 0.24 + Math.random() * 0.22,
      });
    }
  }

  triggerTargetLock(x, y, label = '', color = '#7ff3ff') {
    this.targetLockFx = {
      x,
      y,
      label,
      color,
      age: 0,
      maxAge: 0.85,
    };
  }

  _measurePopupWidth(text, scale = 1) {
    if (!this.ctx) return Math.max(56, text.length * 10 * scale + 18);
    this.ctx.save();
    this.ctx.font = 'bold 12.5px "Noto Serif SC", "Songti SC", Georgia, serif';
    const tw = this.ctx.measureText(text).width;
    this.ctx.restore();
    return (tw + 18) * scale;
  }

  _clampPopupInsideBasin(x, y, pw) {
    const safeR = BOARD.RADIUS - 12;
    const clampedY = Math.max(-safeR + 14, Math.min(safeR - 18, y));
    const maxChord = Math.sqrt(Math.max(0, safeR * safeR - clampedY * clampedY));
    const maxX = Math.max(12, maxChord - pw * 0.5);
    const clampedX = Math.max(-maxX, Math.min(maxX, x));
    return { x: clampedX, y: clampedY };
  }

  _spawnShards(x, y, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const spd = 75 + Math.random() * 185;
      const size = 4 + Math.random() * 6.5;
      this.shards.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        size,
        aspect: 0.45 + Math.random() * 0.4,
        fill: i % 3 === 0 ? '#ffd86b' : i % 3 === 1 ? '#5b2a86' : '#2a1646',
        edge: i % 2 === 0 ? '#fff1b8' : '#ff7aa8',
        age: 0,
        maxAge: 0.55 + Math.random() * 0.42,
      });
    }
  }

  showBannerPopup(text, colorKey = 'gold', y = -148, big = true) {
    const pal = POPUP_PALETTE[colorKey] || POPUP_PALETTE.gold;
    const scale = big ? 1.08 : 0.98;
    const pw = this._measurePopupWidth(text, scale);
    const ph = 21 * scale;
    let bannerY = y;
    for (const ex of this.popups) {
      if (ex.isBanner && Math.abs(bannerY - ex.y) < (ph + (ex.ph || 22)) * 0.5 + 4) {
        bannerY = ex.y + (ph + (ex.ph || 22)) * 0.5 + 5;
      }
    }
    this.popups.push({
      x: 0,
      y: bannerY,
      pw,
      ph,
      evType: 'system_banner',
      isBanner: true,
      big,
      text,
      color: pal.text,
      borderColor: big ? 'rgba(255, 230, 145, 0.88)' : pal.border,
      glow: pal.glow,
      age: 0,
      maxAge: big ? 1.85 : 1.45,
      scale,
      bump: 0,
    });
  }

  triggerEventVfx(ev) {
    const sp = SPECTRUM_COLORS[ev.color] || SPECTRUM_COLORS.gold;
    const pal = POPUP_PALETTE[ev.color] || POPUP_PALETTE.gold;

    // Trigger tactile 200ms hit-flash & micro-bounce on the struck entity!
    if (ev.relicId) {
      this.triggerEntityPulse(`relic:${ev.relicId}`, pal.text);
    }
    if (ev.targetId) {
      if (ev.type === 'vessel_charge') {
        this.triggerEntityPulse(`vessel:${ev.targetId}`, pal.text, 0.24);
      } else if (ev.type === 'star_collect') {
        this.triggerEntityPulse(`star:${ev.targetId}`, '#fff2b8', 0.22);
      } else if (ev.type === 'eclipse_block') {
        this.triggerEntityPulse(`eclipse:${ev.targetId}`, '#f3e0ff', 0.20);
      }
    }

    if (ev.label) {
      const big =
        ev.type === 'standing_wave' ||
        ev.type === 'eclipse_shatter' ||
        ev.type === 'chromatic_trinity' ||
        ev.type === 'bell_harmony';
      // Deduplicate / stagger nearby popups by entity key so staggered photons never overlap text or blink out!
      const entityKey = ev.targetId || ev.relicId || '';
      const duplicateIdx = this.popups.findIndex(
        (p) =>
          p.evType === ev.type &&
          p.age < 0.65 &&
          (entityKey
            ? p.entityKey === entityKey
            : Math.hypot(p.x - ev.x, p.y - (ev.y - 18)) < 46)
      );
      if (duplicateIdx >= 0 && !big) {
        // Refresh label smoothly in-place at full opacity with a snappy micro-pop
        const existing = this.popups[duplicateIdx];
        existing.text = ev.label;
        existing.pw = this._measurePopupWidth(ev.label, existing.scale);
        existing.age = Math.min(existing.age, 0.10);
        existing.bump = 0.16;
      } else {
        // Keep popup stack legible during intense multi-branch combos
        if (this.popups.length >= 9) {
          const dropIdx = this.popups.findIndex((p) => !p.big && !p.isBanner);
          this.popups.splice(dropIdx >= 0 ? dropIdx : 0, 1);
        }
        const scale = big ? 1.15 : 0.96;
        const pw = this._measurePopupWidth(ev.label, scale);
        const ph = 20 * scale;
        const anchorX = ev.x;
        const anchorY = ev.y - 22;
        const candidateOffsets = [
          [0, 0], [0, -26], [0, 26], [0, -52], [0, 52],
          [-74, -14], [74, -14], [-74, 18], [74, 18],
          [-74, -44], [74, -44], [-74, 48], [74, 48],
          [0, -78], [0, 78], [-126, 0], [126, 0],
          [-118, -34], [118, -34], [-118, 36], [118, 36],
          [-64, 78], [64, 78], [-64, -78], [64, -78],
          [0, 108], [-98, 76], [98, 76], [-98, -70], [98, -70],
          [0, 136], [-80, 112], [80, 112], [-132, 66], [132, 66],
        ];

        let bestX = anchorX;
        let bestY = anchorY;
        let bestScore = Infinity;

        for (const [ox, oy] of candidateOffsets) {
          let cand = this._clampPopupInsideBasin(anchorX + ox, anchorY + oy, pw);
          // Keep combat popups cleanly below any active top system banner
          for (const ex of this.popups) {
            if (!ex.isBanner) continue;
            const bMinDx = (pw + (ex.pw || 120)) * 0.5 + 5;
            const bMinDy = (ph + (ex.ph || 22)) * 0.5 + 5;
            if (Math.abs(cand.x - ex.x) < bMinDx && cand.y < ex.y + bMinDy) {
              cand = this._clampPopupInsideBasin(cand.x, ex.y + bMinDy + 1, pw);
            }
          }
          let overlapCost = 0;
          for (const ex of this.popups) {
            const minDx = (pw + (ex.pw || 96)) * 0.5 + 4;
            const minDy = (ph + (ex.ph || 21)) * 0.5 + 3;
            const ovX = minDx - Math.abs(cand.x - ex.x);
            const ovY = minDy - Math.abs(cand.y - ex.y);
            if (ovX > 0 && ovY > 0) {
              overlapCost += ovX * ovY * (ex.isBanner ? 8 : 1);
            }
          }
          const distPenalty = Math.hypot(cand.x - anchorX, cand.y - anchorY) * 0.01;
          const totalCost = overlapCost + distPenalty;
          if (totalCost < bestScore) {
            bestScore = totalCost;
            bestX = cand.x;
            bestY = cand.y;
          }
          if (overlapCost === 0) break;
        }

        const spawnX = bestX;
        const spawnY = bestY;

        this.popups.push({
          x: spawnX,
          y: spawnY,
          pw,
          ph,
          evType: ev.type,
          entityKey,
          isBanner: false,
          big,
          text: ev.label,
          color: big ? '#fff2b8' : pal.text,
          borderColor: big ? 'rgba(255, 232, 148, 0.92)' : pal.border,
          glow: pal.glow,
          age: 0,
          maxAge: big ? 1.55 : 1.08,
          scale,
          bump: 0,
        });
      }
    }

    if (ev.type === 'bell_chime') {
      const maxR = (ev.meta && ev.meta.shockRadius) || 125;
      this.shockwaves.push({
        x: ev.x,
        y: ev.y,
        r: 14,
        maxR,
        color: '#b8e8ff',
        lineWidth: 3.5,
        age: 0,
        maxAge: 0.62,
      });
      this._spawnBurst(ev.x, ev.y, '#c8f0ff', 14, 140);
      if (ev.meta && Array.isArray(ev.meta.collectedStars)) {
        for (const st of ev.meta.collectedStars) {
          this.triggerEntityPulse(`star:${st.id}`, '#fff2b8', 0.24);
          this._spawnBurst(st.x, st.y, '#ffe694', 10, 120);
          this._spawnBurst(st.x, st.y, '#a8f4ff', 6, 95);
          this.shockwaves.push({
            x: st.x,
            y: st.y,
            r: 8,
            maxR: 38,
            color: '#ffe694',
            lineWidth: 2.2,
            age: 0,
            maxAge: 0.36,
          });
        }
      }
      if (ev.meta && Array.isArray(ev.meta.chargedVessels)) {
        for (const cv of ev.meta.chargedVessels) {
          this.triggerEntityPulse(`vessel:${cv.id}`, '#d4f8ff', 0.24);
          if (typeof cv.x === 'number' && typeof cv.y === 'number') {
            this._spawnBurst(cv.x, cv.y, '#c4f2ff', 8, 105);
          }
        }
      }
    } else if (ev.type === 'standing_wave') {
      this.shakeAmp = Math.max(this.shakeAmp, 6.5);
      this.flashAlpha = 0.24;
      this.flashColor = '#58ffba';
      this.shockwaves.push({
        x: ev.x,
        y: ev.y,
        r: 10,
        maxR: 98,
        color: '#63ffbe',
        lineWidth: 4.5,
        age: 0,
        maxAge: 0.55,
      });
      this._spawnBurst(ev.x, ev.y, '#7effc4', 24, 210);
    } else if (ev.type === 'eclipse_shatter') {
      this.shakeAmp = Math.max(this.shakeAmp, 10.5);
      this.flashAlpha = 0.36;
      this.flashColor = '#ffd86b';
      this.shockwaves.push({
        x: ev.x,
        y: ev.y,
        r: 8,
        maxR: 132,
        color: '#ffd86b',
        lineWidth: 5.4,
        age: 0,
        maxAge: 0.68,
      });
      this.shockwaves.push({
        x: ev.x,
        y: ev.y,
        r: 6,
        maxR: 88,
        color: '#d48cff',
        lineWidth: 3.2,
        age: 0,
        maxAge: 0.48,
      });
      this._spawnShards(ev.x, ev.y, 16);
      this._spawnBurst(ev.x, ev.y, '#ffd86b', 22, 240, true);
      this._spawnBurst(ev.x, ev.y, '#8e5cff', 14, 185, false);
    } else if (ev.type === 'chromatic_trinity') {
      this.shakeAmp = Math.max(this.shakeAmp, 8.5);
      this.flashAlpha = 0.32;
      this.flashColor = '#78eeff';
      ['#ff5d7d', '#ffd86b', '#5ae9ff'].forEach((c, i) => {
        this.shockwaves.push({
          x: 0,
          y: 0,
          r: 16 + i * 16,
          maxR: 225,
          color: c,
          lineWidth: 4,
          age: 0,
          maxAge: 0.8 + i * 0.12,
        });
      });
    } else if (ev.type === 'bell_harmony') {
      this.shakeAmp = Math.max(this.shakeAmp, 4.5);
      this.shockwaves.push({
        x: 0,
        y: 0,
        r: 20,
        maxR: 200,
        color: '#b8e8ff',
        lineWidth: 3.8,
        age: 0,
        maxAge: 0.72,
      });
      this._spawnBurst(0, 0, '#c8f2ff', 18, 180);
    } else if (ev.type === 'vessel_charge') {
      this.shakeAmp = Math.max(this.shakeAmp, 3.2);
      this.shockwaves.push({
        x: ev.x,
        y: ev.y,
        r: 14,
        maxR: 62,
        color: sp.hex,
        lineWidth: 3,
        age: 0,
        maxAge: 0.45,
      });
      this._spawnBurst(ev.x, ev.y, sp.hex, 12, 135, true);
    } else if (ev.type === 'prism_split' || ev.type === 'lotus_split') {
      this._spawnBurst(ev.x, ev.y, '#ff5d7d', 6, 125, true);
      this._spawnBurst(ev.x, ev.y, '#ffd86b', 6, 125, true);
      this._spawnBurst(ev.x, ev.y, '#5ae9ff', 6, 125, true);
      this.shockwaves.push({
        x: ev.x,
        y: ev.y,
        r: 8,
        maxR: 54,
        color: '#8cf0ff',
        lineWidth: 2.5,
        age: 0,
        maxAge: 0.38,
      });
    } else if (ev.type === 'mirror_bounce' || ev.type === 'star_collect' || ev.type === 'rose_refuel') {
      this._spawnBurst(ev.x, ev.y, sp.hex, 9, 118, true);
    } else if (ev.type === 'eclipse_block') {
      this._spawnBurst(ev.x, ev.y, '#9c6bff', 8, 90, false);
    }
  }

  addAfterglow(branches, maxAge = 1.45) {
    this.afterglowBranches.push({
      branches,
      age: 0,
      maxAge,
    });
  }

  fadeAfterglowFast(remainSec = 0.22) {
    for (const ag of this.afterglowBranches) {
      ag.age = Math.max(ag.age, ag.maxAge - remainSec);
    }
  }

  clearTransientFx() {
    this.particles.length = 0;
    this.shards.length = 0;
    this.shockwaves.length = 0;
    this.popups.length = 0;
    this.afterglowBranches.length = 0;
    this.entityPulses.clear();
    this.targetLockFx = null;
    this.shakeAmp = 0;
    this.flashAlpha = 0;
    this.ringFlashAlpha = 0;
    this.emitterRecoil = 0;
    this.muzzleFlash = 0;
  }

  _spawnBurst(x, y, color, count, speedMax, withStars = false) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * speedMax;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 1.6 + Math.random() * 2.8,
        color,
        shape: withStars && i % 3 === 0 ? 'star' : 'dot',
        age: 0,
        maxAge: 0.35 + Math.random() * 0.45,
      });
    }
  }

  update(dt, targetMidRingDeg) {
    this.time += dt;
    this.visualMidRingDeg = lerpAngleDeg(this.visualMidRingDeg, targetMidRingDeg, Math.min(1, dt * 14));
    const remDiff = ((targetMidRingDeg - this.visualMidRingDeg + 540) % 360) - 180;
    if (Math.abs(remDiff) < 0.12) {
      this.visualMidRingDeg = targetMidRingDeg;
    }
    this.shakeAmp = Math.max(0, this.shakeAmp - dt * 22);
    this.flashAlpha = Math.max(0, this.flashAlpha - dt * 1.15);
    this.ringFlashAlpha = Math.max(0, this.ringFlashAlpha - dt * 1.8);
    this.emitterRecoil = Math.max(0, this.emitterRecoil - dt * 7.5);
    this.muzzleFlash = Math.max(0, this.muzzleFlash - dt * 5.2);

    if (this.targetLockFx) {
      this.targetLockFx.age += dt;
      if (this.targetLockFx.age >= this.targetLockFx.maxAge) {
        this.targetLockFx = null;
      }
    }

    for (const [key, pulse] of this.entityPulses.entries()) {
      pulse.age += dt;
      if (pulse.age >= pulse.dur) {
        this.entityPulses.delete(key);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      if (p.age >= p.maxAge) this.particles.splice(i, 1);
    }

    for (let i = this.shards.length - 1; i >= 0; i--) {
      const sh = this.shards[i];
      sh.age += dt;
      sh.x += sh.vx * dt;
      sh.y += sh.vy * dt;
      sh.vx *= 0.95;
      sh.vy *= 0.95;
      sh.rot += sh.vrot * dt;
      if (sh.age >= sh.maxAge) this.shards.splice(i, 1);
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.age += dt;
      const k = sw.age / sw.maxAge;
      sw.r = 10 + (sw.maxR - 10) * (1 - Math.pow(1 - k, 3));
      if (sw.age >= sw.maxAge) this.shockwaves.splice(i, 1);
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.age += dt;
      pop.y -= (pop.isBanner ? 8 : 22) * dt;
      if (!pop.isBanner) {
        const cl = this._clampPopupInsideBasin(pop.x, pop.y, pop.pw || 90);
        pop.x = cl.x;
        pop.y = cl.y;
      }
      if (pop.bump > 0) pop.bump = Math.max(0, pop.bump - dt * 1.1);
      if (pop.age >= pop.maxAge) this.popups.splice(i, 1);
    }

    // Multi-pass 2D AABB relaxation keeps rising combat popups separated from each other AND top banners!
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < this.popups.length; i++) {
        const a = this.popups[i];
        for (let j = i + 1; j < this.popups.length; j++) {
          const b = this.popups[j];
          if (a.isBanner && b.isBanner) continue;
          const minDx = ((a.pw || 90) + (b.pw || 90)) * 0.5 + 4;
          const minDy = ((a.ph || 20) + (b.ph || 20)) * 0.5 + 3;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const ovX = minDx - Math.abs(dx);
          const ovY = minDy - Math.abs(dy);
          if (ovX > 0 && ovY > 0) {
            if (a.isBanner) {
              // Pin banner cleanly in top lane; push rising combat popup b below it
              b.y = a.y + minDy + 1;
              const cb = this._clampPopupInsideBasin(b.x, b.y, b.pw || 90);
              b.x = cb.x;
              b.y = cb.y;
            } else if (b.isBanner) {
              a.y = b.y + minDy + 1;
              const ca = this._clampPopupInsideBasin(a.x, a.y, a.pw || 90);
              a.x = ca.x;
              a.y = ca.y;
            } else {
              // Separate along Y first; if pinned near top/bottom basin chord, fan horizontally along X!
              const dirY = dy < 0 ? -1 : dy > 0 ? 1 : (i % 2 === 0 ? -1 : 1);
              const prevAy = a.y;
              const prevBy = b.y;
              a.y += dirY * (ovY * 0.52 + 0.5);
              b.y -= dirY * (ovY * 0.52 + 0.5);
              const ca = this._clampPopupInsideBasin(a.x, a.y, a.pw || 90);
              const cb = this._clampPopupInsideBasin(b.x, b.y, b.pw || 90);
              a.x = ca.x;
              a.y = ca.y;
              b.x = cb.x;
              b.y = cb.y;
              const movedY = Math.abs(a.y - prevAy) + Math.abs(b.y - prevBy);
              if (movedY < ovY * 0.6) {
                const dirX = dx < 0 ? -1 : dx > 0 ? 1 : (a.x >= 0 ? 1 : -1);
                const pushX = Math.min(ovX * 0.55 + 1, 20);
                const ca2 = this._clampPopupInsideBasin(a.x + dirX * pushX, a.y, a.pw || 90);
                const cb2 = this._clampPopupInsideBasin(b.x - dirX * pushX, b.y, b.pw || 90);
                a.x = ca2.x;
                a.y = ca2.y;
                b.x = cb2.x;
                b.y = cb2.y;
              }
            }
          }
        }
      }
    }

    for (let i = this.afterglowBranches.length - 1; i >= 0; i--) {
      const ag = this.afterglowBranches[i];
      ag.age += dt;
      if (ag.age >= ag.maxAge) this.afterglowBranches.splice(i, 1);
    }
  }

  /**
   * Main frame render.
   */
  render(renderData) {
    const {
      state,
      entities,
      preview,
      activeShot,
      dragState,
      hoverSocketId,
      stageDef,
      hideGuideHint,
      previewAlphaScale = 1,
    } = renderData;

    const ctx = this.ctx;
    const isBoss = Boolean(stageDef && stageDef.isBoss);
    const isAiming = Boolean(dragState && dragState.kind === 'aim');
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1. Background (Gemini velvet star-chart + Boss Eclipse corona atmosphere)
    this._drawBackground(ctx, isBoss);

    // Apply subtle camera micro-shake
    const shakeX = this.shakeAmp > 0.1 ? (Math.random() - 0.5) * this.shakeAmp * 2 : 0;
    const shakeY = this.shakeAmp > 0.1 ? (Math.random() - 0.5) * this.shakeAmp * 2 : 0;

    ctx.save();
    ctx.translate(this.cx + shakeX, this.cy + shakeY);
    ctx.scale(this.scale, this.scale);

    // 2. Recessed sapphire basin, engraved tracks & rotatable brass middle ring
    this._drawAstrolabeChamber(ctx, state, isBoss, stageDef);

    // 3. Sockets & magnetic drag highlights
    this._drawSockets(ctx, state, entities, dragState, hoverSocketId, stageDef, hideGuideHint);

    // 4. Gravity field halos & Bell sonic preview rings
    this._drawFieldAuras(ctx, state, entities, dragState, hoverSocketId);

    // 5-7. Clip optical beams cleanly inside the engraved brass inner wall!
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, BOARD.RADIUS + 2, 0, Math.PI * 2);
    ctx.clip();

    for (const ag of this.afterglowBranches) {
      const alpha = Math.max(0, 1 - ag.age / ag.maxAge) * 0.48;
      this._drawBranchesStatic(ctx, ag.branches, alpha, 1.0, false);
    }
    if (!activeShot && preview && preview.branches && previewAlphaScale > 0.02) {
      this._drawBranchesStatic(ctx, preview.branches, 0.58 * previewAlphaScale, 0.85, true);
    }
    if (activeShot) {
      this._drawActiveShot(ctx, activeShot);
    }
    ctx.restore();

    // 8. Sculpted antique brass astrolabe bezel framing the optical chamber!
    this._drawAstrolabeBezel(ctx);

    // 9. Board objects: Eclipses, Stars, Vessels, Player Relics (with live preview telemetry!)
    const activePreview = !activeShot && previewAlphaScale > 0.25 ? preview : null;
    this._drawStageTargets(ctx, state, entities, activePreview);
    this._drawPlacedRelics(ctx, state, entities, dragState, hoverSocketId, activePreview);

    // 10. Sun Emitter docked cleanly in the South bezel notch
    this._drawEmitter(ctx, state, Boolean(activeShot), isAiming);

    // 10b. Diegetic Brass Vernier Rotation Dial for selected rotatable relic
    if (!activeShot && state.selectedRelicId) {
      const sel = entities.relics.find((r) => r.instanceId === state.selectedRelicId);
      if (sel && RELIC_DEFS[sel.type].rotatable) {
        this._drawVernierDial(ctx, sel, dragState);
      }
    }

    // 11. Target lock confirmation ring, Shockwaves, Shards, Particles & Floating Calligraphy Popups
    this._drawTargetLockFx(ctx);
    this._drawShockwavesAndParticles(ctx);
    this._drawPopups(ctx);

    // 12. Dragging relic ghost + magnetic tether under pointer
    if (dragState && dragState.kind === 'relic' && dragState.boardPos) {
      this._drawDraggedRelicGhost(ctx, dragState, entities, hoverSocketId, activePreview);
    }

    ctx.restore();

    // Screen-space subtle radiant flash on Standing-Wave / Eclipse Shatter
    if (this.flashAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillStyle = this.flashColor;
      ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);
      ctx.restore();
    }

    ctx.restore();
  }

  _drawBackground(ctx, isBoss = false) {
    const bg = this.sprites.board_bg;
    if (bg) {
      // Cover-fit background preserving aspect ratio
      const imgRatio = bg.width / bg.height;
      const viewRatio = this.cssWidth / this.cssHeight;
      let dw, dh, dx, dy;
      if (viewRatio > imgRatio) {
        dw = this.cssWidth;
        dh = dw / imgRatio;
        dx = 0;
        dy = (this.cssHeight - dh) * 0.5;
      } else {
        dh = this.cssHeight;
        dw = dh * imgRatio;
        dx = (this.cssWidth - dw) * 0.5;
        dy = 0;
      }
      ctx.drawImage(bg, dx, dy, dw, dh);
    } else {
      const grad = ctx.createRadialGradient(
        this.cx, this.cy, 20,
        this.cx, this.cy, Math.max(this.cssWidth, this.cssHeight) * 0.7
      );
      grad.addColorStop(0, '#0d1a38');
      grad.addColorStop(1, '#040814');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);
    }

    // Subtle dark sapphire radial vignette so center gleams
    const vig = ctx.createRadialGradient(
      this.cx, this.cy, this.scale * 130,
      this.cx, this.cy, Math.max(this.cssWidth, this.cssHeight) * 0.72
    );
    vig.addColorStop(0, isBoss ? 'rgba(26, 8, 42, 0.14)' : 'rgba(6, 14, 34, 0.08)');
    vig.addColorStop(1, isBoss ? 'rgba(10, 3, 20, 0.64)' : 'rgba(2, 5, 14, 0.55)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);

    // Deep eclipse-violet & crimson corona nebula behind the astrolabe bezel on Boss stages!
    if (isBoss) {
      const breath = 1 + 0.055 * Math.sin(this.time * 1.9);
      const outerR = this.scale * (BOARD.BEZEL_OUTER_R + 78) * breath;
      const innerR = this.scale * (BOARD.RADIUS * 0.85);
      const corona = ctx.createRadialGradient(this.cx, this.cy, innerR, this.cx, this.cy, outerR);
      corona.addColorStop(0, 'rgba(128, 36, 198, 0.06)');
      corona.addColorStop(0.55, 'rgba(168, 34, 98, 0.25)');
      corona.addColorStop(0.78, 'rgba(108, 32, 182, 0.22)');
      corona.addColorStop(1, 'rgba(18, 4, 36, 0)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = corona;
      ctx.fillRect(0, 0, this.cssWidth, this.cssHeight);
      ctx.restore();
    }

    // Floating micro-stardust motes
    ctx.save();
    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      const a = m.angle + this.time * m.speed;
      const sx = this.cx + Math.cos(a) * m.r * this.scale;
      const sy = this.cy + Math.sin(a) * m.r * this.scale;
      const twinkle = 0.25 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(this.time * 2.1 + m.phase), 2);
      ctx.globalAlpha = twinkle * 0.78;
      ctx.fillStyle = isBoss && i % 2 === 0 ? (i % 4 === 0 ? '#ff7aa8' : '#c68aff') : m.hue;
      ctx.beginPath();
      ctx.arc(sx, sy, m.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawAstrolabeChamber(ctx, state, isBoss = false, stageDef = null) {
    // Deep recessed obsidian-sapphire astrolabe basin tucked cleanly behind inner brass bezel lip
    const basinR = BOARD.RADIUS + 8;
    const basin = ctx.createRadialGradient(0, 0, 10, 0, 0, basinR);
    if (isBoss) {
      basin.addColorStop(0, 'rgba(26, 17, 56, 0.94)');
      basin.addColorStop(0.62, 'rgba(14, 11, 38, 0.96)');
      basin.addColorStop(0.88, 'rgba(34, 10, 34, 0.98)');
      basin.addColorStop(1, 'rgba(12, 4, 18, 0.99)');
    } else {
      basin.addColorStop(0, 'rgba(14, 30, 66, 0.94)');
      basin.addColorStop(0.68, 'rgba(7, 16, 38, 0.96)');
      basin.addColorStop(1, 'rgba(3, 8, 20, 0.99)');
    }
    ctx.fillStyle = basin;
    ctx.beginPath();
    ctx.arc(0, 0, basinR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle slowly counter-rotating engraved celestial ecliptic filigree inside sapphire glass
    ctx.save();
    ctx.rotate(-this.time * 0.032);
    ctx.strokeStyle = isBoss ? 'rgba(205, 132, 255, 0.10)' : 'rgba(224, 192, 118, 0.11)';
    ctx.lineWidth = 0.9;
    ctx.setLineDash([4, 9]);
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 178, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Delicate compass rhumb diamond arcs
    for (let i = 0; i < 8; i++) {
      const a = degToRad(i * 45);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 172, Math.sin(a) * 172);
      ctx.lineTo(Math.cos(a) * 184, Math.sin(a) * 184);
      ctx.stroke();
    }
    ctx.restore();

    if (isBoss) {
      // Subtle crimson-violet inner corona pulse along the basin perimeter
      const pulseA = 0.14 + 0.08 * Math.sin(this.time * 2.4);
      const eclipseRim = ctx.createRadialGradient(0, 0, BOARD.RADIUS - 42, 0, 0, BOARD.RADIUS + 4);
      eclipseRim.addColorStop(0, 'rgba(165, 42, 118, 0)');
      eclipseRim.addColorStop(0.7, `rgba(176, 46, 120, ${pulseA})`);
      eclipseRim.addColorStop(1, 'rgba(98, 26, 168, 0.24)');
      ctx.fillStyle = eclipseRim;
      ctx.beginPath();
      ctx.arc(0, 0, BOARD.RADIUS + 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle engraved sacred geometry meridian web inside basin
    ctx.save();
    ctx.strokeStyle = 'rgba(218, 179, 98, 0.14)';
    ctx.lineWidth = 1;
    // 12 radial spokes
    for (let i = 0; i < 12; i++) {
      const a = degToRad(i * 30);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
      ctx.lineTo(Math.cos(a) * (BOARD.OUTER_RING_R - 4), Math.sin(a) * (BOARD.OUTER_RING_R - 4));
      ctx.stroke();
    }
    // Inner hexagram connecting inner sockets
    ctx.strokeStyle = 'rgba(114, 214, 255, 0.12)';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = degToRad(i * 60 - 90);
      const px = Math.cos(a) * BOARD.INNER_RING_R;
      const py = Math.sin(a) * BOARD.INNER_RING_R;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Concentric engraved degree circles
    ctx.strokeStyle = 'rgba(218, 179, 98, 0.26)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, BOARD.INNER_RING_R, 0, Math.PI * 2);
    ctx.stroke();

    // Rotatable Middle Brass Track (animated with visualMidRingDeg!)
    ctx.save();
    ctx.rotate(degToRad(this.visualMidRingDeg));

    // Double brass track band for Middle Ring (brightens smoothly on manual or auto rotation!)
    const trackGlow = this.ringFlashAlpha * 0.42;
    ctx.strokeStyle = state.rotatedBeforeShot || this.ringFlashAlpha > 0.05
      ? `rgba(255, 224, 130, ${Math.min(0.85, (state.rotatedBeforeShot ? 0.46 : 0.30) + trackGlow)})`
      : 'rgba(218, 179, 98, 0.30)';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(0, 0, BOARD.MID_RING_R, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 219, 130, 0.52)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, BOARD.MID_RING_R - 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, BOARD.MID_RING_R + 8, 0, Math.PI * 2);
    ctx.stroke();

    // Engraved degree ticks along the rotatable ring so rotation is visibly tactile!
    ctx.strokeStyle = 'rgba(255, 226, 150, 0.45)';
    for (let i = 0; i < 72; i++) {
      const a = degToRad(i * 5);
      const major = i % 6 === 0;
      const r0 = BOARD.MID_RING_R + (major ? 4 : 6);
      const r1 = BOARD.MID_RING_R + 11;
      ctx.lineWidth = major ? 1.5 : 0.8;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.stroke();
    }

    // Animated clockwise directional chevrons on autoRotateAfterShot stages (5/8/9/10)
    if (stageDef && stageDef.autoRotateAfterShot) {
      const chevAlpha = 0.44 + 0.32 * Math.sin(this.time * 3.0);
      ctx.strokeStyle = `rgba(255, 226, 130, ${chevAlpha})`;
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        const a = degToRad(i * 60 + 15);
        ctx.save();
        ctx.rotate(a);
        ctx.translate(BOARD.MID_RING_R, 0);
        ctx.beginPath();
        ctx.moveTo(-3.2, -3.6);
        ctx.lineTo(0, 2.2);
        ctx.lineTo(3.2, -3.6);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();

    // Recessed brass inner rim shadow for physical 3D depth
    const rimShade = ctx.createRadialGradient(0, 0, BOARD.RADIUS - 18, 0, 0, BOARD.RADIUS + 4);
    rimShade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    rimShade.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
    ctx.fillStyle = rimShade;
    ctx.beginPath();
    ctx.arc(0, 0, BOARD.RADIUS + 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawAstrolabeBezel(ctx) {
    // Pixel-calibrated size: inner_r=0.6094 * 340 = 207.2 -> matches BOARD.RADIUS (206) cleanly!
    const bezel = this.sprites.astrolabe_ring;
    if (bezel) {
      const outerSize = 680;
      ctx.save();
      ctx.drawImage(bezel, -outerSize * 0.5, -outerSize * 0.5, outerSize, outerSize);
      ctx.restore();
    } else {
      ctx.strokeStyle = '#d4a652';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, BOARD.RADIUS + 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  _drawSockets(ctx, state, entities, dragState, hoverSocketId, stageDef, hideGuideHint) {
    const occupiedStage = new Set([
      ...state.vessels.map((v) => v.socketId),
      ...state.stars.map((s) => s.socketId),
      ...state.eclipses.filter((e) => !e.shattered).map((e) => e.socketId),
    ]);
    const occupiedRelic = new Set(entities.relics.map((r) => r.socketId));
    const dragging = dragState && dragState.kind === 'relic';

    // Stage 1 gentle starter guide highlight on socket C0 until first relic placed
    const showStage1Guide =
      !hideGuideHint && state.stageNumber === 1 && entities.relics.length === 0;

    for (const sk of entities.sockets) {
      if (occupiedStage.has(sk.id)) continue;

      const isHover = hoverSocketId === sk.id;
      const hasRelic = occupiedRelic.has(sk.id);
      const isGuide = showStage1Guide && (sk.id === 'C0' || sk.id === 'I3');

      ctx.save();
      ctx.translate(sk.x, sk.y);

      // Brass socket well
      ctx.fillStyle = hasRelic
        ? 'rgba(24, 42, 76, 0.55)'
        : dragging
          ? 'rgba(42, 78, 128, 0.58)'
          : 'rgba(11, 22, 46, 0.78)';
      ctx.beginPath();
      ctx.arc(0, 0, isHover ? 19 : 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isHover
        ? '#7ff3ff'
        : isGuide
          ? `rgba(255, 222, 118, ${0.55 + 0.4 * Math.sin(this.time * 4.5)})`
          : dragging
            ? 'rgba(255, 219, 130, 0.68)'
            : 'rgba(212, 173, 98, 0.42)';
      ctx.lineWidth = isHover ? 2.6 : isGuide ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, isHover ? 19 : 14, 0, Math.PI * 2);
      ctx.stroke();

      // Tiny inner rivet dot for empty sockets
      if (!hasRelic) {
        ctx.fillStyle = isHover ? '#a8f8ff' : 'rgba(235, 198, 118, 0.55)';
        ctx.beginPath();
        ctx.arc(0, 0, isHover ? 3.5 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (isGuide) {
        const pulseR = 16 + ((this.time * 18) % 14);
        const alpha = Math.max(0, 1 - (pulseR - 16) / 14) * 0.65;
        ctx.strokeStyle = `rgba(255, 220, 115, ${alpha})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  _drawFieldAuras(ctx, state, entities, dragState = null, hoverSocketId = null) {
    const drawSingleAura = (r, x, y, emphasize) => {
      const def = RELIC_DEFS[r.type];
      const stats = def.tierStats[(r.tier || 1) - 1];
      if (r.type === 'gravity') {
        ctx.save();
        ctx.translate(x, y);
        const grad = ctx.createRadialGradient(0, 0, 14, 0, 0, stats.influenceR);
        grad.addColorStop(0, emphasize ? 'rgba(164, 96, 255, 0.30)' : 'rgba(148, 86, 255, 0.22)');
        grad.addColorStop(0.65, 'rgba(104, 66, 210, 0.08)');
        grad.addColorStop(1, 'rgba(104, 66, 210, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, stats.influenceR, 0, Math.PI * 2);
        ctx.fill();

        // Swirling subtle gravitational contour rings + inward spiraling stardust specks
        ctx.strokeStyle = emphasize ? 'rgba(206, 160, 255, 0.42)' : 'rgba(186, 134, 255, 0.26)';
        ctx.lineWidth = emphasize ? 1.4 : 1.1;
        ctx.setLineDash([6, 8]);
        ctx.rotate(-this.time * 0.6);
        ctx.beginPath();
        ctx.arc(0, 0, stats.influenceR * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.rotate(this.time * 1.0);
        ctx.beginPath();
        ctx.arc(0, 0, stats.influenceR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 5 orbiting violet gravity specks
        for (let i = 0; i < 5; i++) {
          const phase = (this.time * 0.75 + i * 0.2) % 1;
          const orbR = stats.influenceR * (1 - phase * 0.72);
          const orbA = i * 1.256 + this.time * (1.2 + phase * 1.6);
          ctx.fillStyle = `rgba(216, 178, 255, ${(1 - phase) * 0.55})`;
          ctx.beginPath();
          ctx.arc(Math.cos(orbA) * orbR, Math.sin(orbA) * orbR, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (r.type === 'bell') {
        ctx.save();
        ctx.translate(x, y);
        const alpha = emphasize ? 0.42 : 0.14;
        ctx.strokeStyle = `rgba(182, 232, 255, ${alpha})`;
        ctx.lineWidth = emphasize ? 1.5 : 1.0;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, stats.shockRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        if (emphasize) {
          const grad = ctx.createRadialGradient(0, 0, 18, 0, 0, stats.shockRadius);
          grad.addColorStop(0, 'rgba(168, 234, 255, 0.12)');
          grad.addColorStop(1, 'rgba(168, 234, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, stats.shockRadius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    for (const r of entities.relics) {
      if (dragState && dragState.kind === 'relic' && dragState.relicId === r.instanceId) {
        continue;
      }
      drawSingleAura(r, r.x, r.y, state.selectedRelicId === r.instanceId);
    }

    // Also render live field aura for a Bell or Gravity Well currently hovering over a socket!
    if (dragState && dragState.kind === 'relic' && dragState.relic && hoverSocketId) {
      const sk = entities.byId.get(hoverSocketId);
      if (sk && (dragState.relic.type === 'gravity' || dragState.relic.type === 'bell')) {
        drawSingleAura(dragState.relic, sk.x, sk.y, true);
      }
    }
  }

  _drawBranchesStatic(ctx, branches, alphaScale, widthScale, animatedDash) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const br of branches) {
      if (!br.points || br.points.length < 2) continue;
      const sp = SPECTRUM_COLORS[br.color] || SPECTRUM_COLORS.gold;
      const powerBoost = Math.min(1.85, 0.85 + Math.log10(Math.max(10, br.powerStart)) * 0.32);

      // Pass 1: Soft outer volumetric glow
      ctx.beginPath();
      ctx.moveTo(br.points[0].x, br.points[0].y);
      for (let i = 1; i < br.points.length; i++) {
        ctx.lineTo(br.points[i].x, br.points[i].y);
      }
      ctx.strokeStyle = sp.glow;
      ctx.globalAlpha = alphaScale * 0.34;
      ctx.lineWidth = 9.5 * widthScale * powerBoost;
      ctx.stroke();

      // Pass 2: Crisp colored light shaft
      ctx.strokeStyle = sp.hex;
      ctx.globalAlpha = alphaScale * 0.78;
      ctx.lineWidth = 3.2 * widthScale * powerBoost;
      if (animatedDash) {
        ctx.setLineDash([12, 8]);
        ctx.lineDashOffset = -this.time * 68;
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Pass 3: White-hot inner optical filament
      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = alphaScale * 0.55;
      ctx.lineWidth = 1.2 * widthScale;
      ctx.stroke();

      // Pass 4 (preview mode): Phase-continuous glowing photon beads flowing seamlessly across split/bounce junctions!
      if (animatedDash && br.points.length >= 2) {
        const period = 0.52;
        const offsetT = (this.time * 0.85) % period;
        const kStart = Math.ceil(((br.startTime || 0) - offsetT) / period);
        for (let sampleT = kStart * period + offsetT; sampleT < (br.endTime || 0); sampleT += period) {
          let bx = null;
          let by = null;
          for (let i = 1; i < br.points.length; i++) {
            const p0 = br.points[i - 1];
            const p1 = br.points[i];
            if (sampleT >= p0.t && sampleT <= p1.t) {
              const frac = (sampleT - p0.t) / Math.max(1e-5, p1.t - p0.t);
              bx = p0.x + (p1.x - p0.x) * frac;
              by = p0.y + (p1.y - p0.y) * frac;
              break;
            }
          }
          if (bx !== null) {
            ctx.globalAlpha = alphaScale * 0.92;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(bx, by, 2.3 * Math.min(1.4, powerBoost), 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = alphaScale * 0.45;
            ctx.fillStyle = sp.hex;
            ctx.beginPath();
            ctx.arc(bx, by, 5.2 * Math.min(1.4, powerBoost), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    ctx.restore();
  }

  _drawActiveShot(ctx, activeShot) {
    const elapsed = activeShot.elapsed;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const wave of activeShot.waves) {
      const wt = elapsed - wave.delay;
      if (wt < 0) continue;

      for (const br of wave.branches) {
        if (wt < br.startTime || !br.points || br.points.length < 2) continue;
        const sp = SPECTRUM_COLORS[br.color] || SPECTRUM_COLORS.gold;

        // Collect all visible vertices up to wt + interpolated photon head!
        const vis = [];
        let head = null;
        for (let i = 0; i < br.points.length; i++) {
          const p = br.points[i];
          if (p.t <= wt) {
            vis.push(p);
          } else {
            if (i > 0) {
              const prev = br.points[i - 1];
              const span = Math.max(1e-5, p.t - prev.t);
              const frac = Math.min(1, Math.max(0, (wt - prev.t) / span));
              head = {
                x: prev.x + (p.x - prev.x) * frac,
                y: prev.y + (p.y - prev.y) * frac,
                power: prev.power + (p.power - prev.power) * frac,
              };
              vis.push(head);
            }
            break;
          }
        }
        if (vis.length < 2) continue;

        const fadeAfter = wt > br.endTime ? Math.max(0, 1 - (wt - br.endTime) / 0.85) : 1;
        if (fadeAfter <= 0.02) continue;
        const powerBoost = Math.min(2.1, 0.9 + Math.log10(Math.max(10, br.powerStart)) * 0.36);

        ctx.beginPath();
        ctx.moveTo(vis[0].x, vis[0].y);
        for (let i = 1; i < vis.length; i++) {
          ctx.lineTo(vis[i].x, vis[i].y);
        }

        // Outer blazing corona
        ctx.strokeStyle = sp.glow;
        ctx.globalAlpha = 0.42 * fadeAfter;
        ctx.lineWidth = 14 * powerBoost;
        ctx.stroke();

        // Mid chromatic shaft
        ctx.strokeStyle = sp.hex;
        ctx.globalAlpha = 0.92 * fadeAfter;
        ctx.lineWidth = 5.2 * powerBoost;
        ctx.stroke();

        // White-hot diamond core
        ctx.strokeStyle = '#ffffff';
        ctx.globalAlpha = 0.95 * fadeAfter;
        ctx.lineWidth = 2.0 * powerBoost;
        ctx.stroke();

        // Living Photon Comet Head with crisp star flare!
        if (head && wt <= br.endTime + 0.03) {
          const rHead = 7 + Math.min(8, Math.log10(Math.max(10, head.power)) * 2.2);
          const g = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, rHead * 2.5);
          g.addColorStop(0, '#ffffff');
          g.addColorStop(0.32, sp.hex);
          g.addColorStop(0.7, sp.glow);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(head.x, head.y, rHead * 2.5, 0, Math.PI * 2);
          ctx.fill();

          // Cross-star diamond glint at comet tip
          const fl = rHead * 1.65;
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = 0.85;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(head.x - fl, head.y);
          ctx.lineTo(head.x + fl, head.y);
          ctx.moveTo(head.x, head.y - fl);
          ctx.lineTo(head.x, head.y + fl);
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }

  _drawStageTargets(ctx, state, entities, activePreview = null) {
    const predShatter = new Set((activePreview && activePreview.predictedShatterIds) || []);
    const predBlock = new Set((activePreview && activePreview.predictedBlockIds) || []);
    const predStars = new Set((activePreview && activePreview.predictedStarIds) || []);
    const predVessels = new Set((activePreview && activePreview.predictedVesselIds) || []);

    // 1. Eclipse Obsidian Monoliths
    for (const ec of entities.eclipses) {
      if (ec.shattered) continue;
      const hitPulse = this._getPulse(`eclipse:${ec.id}`);
      const willShatter = predShatter.has(ec.id);
      const willBlock = predBlock.has(ec.id);
      ctx.save();
      ctx.translate(ec.x, ec.y);
      if (hitPulse) {
        ctx.scale(hitPulse.scale, hitPulse.scale);
      }

      // Ominous pulsing dark-crimson shadow halo (intensifies to golden-crimson fracture glow when breakable!)
      const halo = ctx.createRadialGradient(0, 0, 8, 0, 0, willShatter ? 38 : 34);
      halo.addColorStop(0, willShatter ? 'rgba(255, 198, 92, 0.42)' : 'rgba(130, 42, 190, 0.35)');
      halo.addColorStop(1, 'rgba(130, 42, 190, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, willShatter ? 38 : 34, 0, Math.PI * 2);
      ctx.fill();

      // Diegetic preview telegraph: fracture lock ring when this aim SHATTERS the monolith!
      if (willShatter) {
        const bp = 0.65 + 0.35 * Math.sin(this.time * 6.5);
        ctx.save();
        ctx.rotate(this.time * 0.9);
        ctx.strokeStyle = `rgba(255, 222, 118, ${bp})`;
        ctx.lineWidth = 2.1;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, 27, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      } else if (willBlock) {
        ctx.strokeStyle = `rgba(196, 134, 255, ${0.35 + 0.25 * Math.sin(this.time * 4.5)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, 25, 0, Math.PI * 2);
        ctx.stroke();
      }

      const img = this.sprites.relic_eclipse;
      if (img) {
        const s = 54;
        ctx.drawImage(img, -s * 0.5, -s * 0.5, s, s);
      } else {
        ctx.fillStyle = '#1b112c';
        ctx.strokeStyle = '#ff6b93';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (hitPulse && hitPulse.flash > 0.03) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = hitPulse.flash * 0.72;
        const fg = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.55, hitPulse.color);
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Crisp HP shield badge below monolith
      const hpRatio = Math.max(0, Math.min(1, ec.hp / Math.max(1, ec.maxHp)));
      ctx.fillStyle = 'rgba(10, 6, 22, 0.88)';
      ctx.beginPath();
      ctx.roundRect(-20, 22, 40, 12, 6);
      ctx.fill();
      ctx.strokeStyle = willShatter ? 'rgba(255, 224, 125, 0.92)' : 'rgba(255, 118, 152, 0.70)';
      ctx.lineWidth = willShatter ? 1.3 : 1;
      ctx.stroke();

      ctx.fillStyle = willShatter ? '#ffb84d' : '#ff6b96';
      ctx.beginPath();
      ctx.roundRect(-18, 24, 36 * hpRatio, 8, 4);
      ctx.fill();

      ctx.fillStyle = '#fff3f7';
      ctx.font = 'bold 8px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(willShatter ? '✦可破' : `${ec.hp}`, 0, 28.5);
      ctx.restore();
    }

    // 2. Collectible Star Crystals
    for (const st of entities.stars) {
      const hitPulse = this._getPulse(`star:${st.id}`);
      const willCollect = !st.collected && predStars.has(st.id);
      ctx.save();
      const bob = Math.sin(this.time * 3.1 + st.x * 0.05) * 2.2;
      ctx.translate(st.x, st.y + bob);
      if (hitPulse) {
        ctx.scale(hitPulse.scale, hitPulse.scale);
      }

      const glowR = st.collected ? 26 : willCollect ? 34 : 30;
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, glowR);
      g.addColorStop(
        0,
        st.collected
          ? 'rgba(130, 245, 255, 0.45)'
          : willCollect
            ? 'rgba(255, 236, 152, 0.55)'
            : 'rgba(255, 226, 130, 0.35)'
      );
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, glowR, 0, Math.PI * 2);
      ctx.fill();

      if (willCollect) {
        const spA = 0.55 + 0.35 * Math.sin(this.time * 5.8);
        ctx.save();
        ctx.rotate(this.time * 0.8 + Math.PI * 0.25);
        ctx.strokeStyle = `rgba(255, 232, 145, ${spA})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-18, -18, 36, 36);
        ctx.restore();
      }

      const img = this.sprites.relic_star_node;
      ctx.globalAlpha = st.collected ? 0.62 : 1.0;
      if (img) {
        const s = st.collected ? 38 : 44;
        ctx.rotate(Math.sin(this.time * 1.4 + st.y) * 0.12);
        ctx.drawImage(img, -s * 0.5, -s * 0.5, s, s);
      } else {
        ctx.fillStyle = '#ffd97a';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      if (hitPulse && hitPulse.flash > 0.03) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = hitPulse.flash;
        const fg = ctx.createRadialGradient(0, 0, 2, 0, 0, 25);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.55, hitPulse.color);
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(0, 0, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // 3. Starlight Vessels (Primary Targets)
    const overallRatio = Math.min(1, state.stageScore / Math.max(1, state.stageQuota));
    for (const vs of entities.vessels) {
      const hitPulse = this._getPulse(`vessel:${vs.id}`);
      const willHit = predVessels.has(vs.id);
      ctx.save();
      ctx.translate(vs.x, vs.y);

      const pulse = (1 + 0.04 * Math.sin(this.time * 3.5)) * (hitPulse ? hitPulse.scale : 1);
      // Radiant golden beacon halo
      const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, (willHit ? 48 : 44) * pulse);
      halo.addColorStop(0, `rgba(255, 218, 110, ${0.26 + overallRatio * 0.32 + (willHit ? 0.14 : 0)})`);
      halo.addColorStop(0.6, willHit ? 'rgba(116, 244, 255, 0.22)' : 'rgba(72, 188, 255, 0.14)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, (willHit ? 48 : 44) * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Rotating lock-on bracket ring when preview predicts charging this Vessel!
      if (willHit) {
        ctx.save();
        ctx.rotate(this.time * 0.75);
        ctx.strokeStyle = `rgba(128, 248, 255, ${0.55 + 0.32 * Math.sin(this.time * 5.0)})`;
        ctx.lineWidth = 1.8;
        for (let k = 0; k < 4; k++) {
          const a0 = k * Math.PI * 0.5 - 0.28;
          const a1 = k * Math.PI * 0.5 + 0.28;
          ctx.beginPath();
          ctx.arc(0, 0, 36.5, a0, a1);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Liquid-light circular charge gauge hugging the vessel rim!
      ctx.strokeStyle = 'rgba(255, 224, 140, 0.25)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 31, 0, Math.PI * 2);
      ctx.stroke();

      if (overallRatio > 0.005) {
        ctx.strokeStyle = overallRatio >= 1 ? '#64ffcb' : '#ffd86b';
        ctx.lineWidth = 3.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, 31, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * overallRatio);
        ctx.stroke();
      }

      const img = this.sprites.relic_vessel;
      if (img) {
        const s = 62 * pulse;
        ctx.drawImage(img, -s * 0.5, -s * 0.5, s, s);
      } else {
        ctx.fillStyle = '#3b82f6';
        ctx.strokeStyle = '#ffd86b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (hitPulse && hitPulse.flash > 0.03) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = hitPulse.flash * 0.85;
        const fg = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.5, hitPulse.color);
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  _drawPlacedRelics(ctx, state, entities, dragState, hoverSocketId = null, activePreview = null) {
    const standingIds = new Set((activePreview && activePreview.predictedStandingCrucibleIds) || []);
    const isDraggingRelic = Boolean(dragState && dragState.kind === 'relic' && dragState.moved);
    for (const r of entities.relics) {
      if (dragState && dragState.kind === 'relic' && dragState.relicId === r.instanceId) {
        continue; // currently lifted under finger
      }
      const isSelected = state.selectedRelicId === r.instanceId;
      const isSwapTarget = isDraggingRelic && hoverSocketId && r.socketId === hoverSocketId;
      if (standingIds.has(r.instanceId) && !isSwapTarget) {
        // Radiant emerald standing-wave harmonic ring when preview detects multi-pass resonance!
        ctx.save();
        ctx.translate(r.x, r.y);
        const p = 0.55 + 0.35 * Math.sin(this.time * 6.0);
        ctx.strokeStyle = `rgba(98, 255, 186, ${p})`;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.rotate(-this.time * 1.4);
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      this._drawSingleRelic(ctx, r, r.x, r.y, isSelected, isSwapTarget ? 0.32 : 1.0);
    }
  }

  _drawSingleRelic(ctx, relic, x, y, isSelected, alpha = 1.0) {
    const def = RELIC_DEFS[relic.type];
    const stats = def.tierStats[(relic.tier || 1) - 1];
    const hitPulse = relic.instanceId ? this._getPulse(`relic:${relic.instanceId}`) : null;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;

    // Tier II / III Imperial Aura glow
    if (relic.tier >= 2) {
      const auraR = relic.tier === 3 ? 34 : 28;
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, auraR);
      g.addColorStop(0, relic.tier === 3 ? 'rgba(255, 224, 112, 0.42)' : 'rgba(130, 232, 255, 0.30)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, auraR, 0, Math.PI * 2);
      ctx.fill();
    }

    if (isSelected) {
      ctx.strokeStyle = '#7ff3ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 29, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Rotate sprite according to relic type geometry + apply tactile impact micro-bounce:
    // - mirror sprite is horizontal left-to-right (0 deg = horizontal)
    // - prism sprite points straight UP (-90 deg in canvas), so add +90 deg to align tip with angleDeg!
    // - lotus sprite points N/S/E/W (0 deg = aligned with axes!)
    ctx.save();
    if (hitPulse) {
      ctx.scale(hitPulse.scale, hitPulse.scale);
    }
    if (relic.type === 'mirror') {
      ctx.rotate(degToRad(relic.angleDeg || 0));
    } else if (relic.type === 'prism') {
      ctx.rotate(degToRad((relic.angleDeg || 0) + 90));
    } else if (relic.type === 'lotus') {
      ctx.rotate(degToRad(relic.angleDeg || 0));
    } else if (relic.type === 'gravity') {
      ctx.rotate(this.time * 0.45);
    }

    const img = this.sprites[def.sprite];
    if (img) {
      if (relic.type === 'mirror') {
        const w = stats.halfLen * 2.24;
        const h = w;
        ctx.drawImage(img, -w * 0.5, -h * 0.5, w, h);
      } else {
        const s = relic.type === 'prism' ? 54 : 52;
        ctx.drawImage(img, -s * 0.5, -s * 0.5, s, s);
      }
    } else {
      ctx.fillStyle = def.accent;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (hitPulse && hitPulse.flash > 0.03) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hitPulse.flash * 0.85;
      const fg = ctx.createRadialGradient(0, 0, 3, 0, 0, 29);
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.5, hitPulse.color);
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(0, 0, 29, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Crisp pill-backed Tier pips (★★ / ★★★):
    // Near South Sun Emitter (y > 120, e.g., M6), offset to upper-right corner (+21, -18)
    // so it collides with NEITHER the Sun Emitter below NOR I3 Eclipse HP bar directly above!
    if (relic.tier > 1) {
      const starsText = relic.tier === 3 ? '★★★' : '★★';
      const nearBottom = y > 120;
      const pipX = nearBottom ? 21 : 0;
      const pipY = nearBottom ? -18 : 27;
      const pillW = relic.tier === 3 ? 28 : 20;
      const pillH = 12;

      ctx.fillStyle = 'rgba(5, 10, 24, 0.88)';
      ctx.beginPath();
      ctx.roundRect(pipX - pillW * 0.5, pipY - pillH * 0.5, pillW, pillH, 6);
      ctx.fill();
      ctx.strokeStyle = relic.tier === 3 ? 'rgba(255, 224, 120, 0.72)' : 'rgba(130, 232, 255, 0.65)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.fillStyle = relic.tier === 3 ? '#ffe588' : '#b8f4ff';
      ctx.font = 'bold 8.5px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(starsText, pipX, pipY + 0.5);
    }

    ctx.restore();
  }

  _drawEmitter(ctx, state, isFiring, isAiming = false) {
    const em = getEmitterTransform(state.emitterAngleDeg, state.aimAngleDeg);
    const tempoPrimed = !isFiring && state.laws && state.laws.includes('astrolabe_tempo') && state.rotatedBeforeShot;
    ctx.save();
    ctx.translate(em.x, em.y);

    // Warm blazing solar aura around emitter (amplified while dragging aim or astrolabe_tempo primed!)
    const pulse = isFiring ? 1.25 : isAiming ? 1.18 : 1 + 0.08 * Math.sin(this.time * 4.2);
    const aura = ctx.createRadialGradient(0, 0, 6, 0, 0, (isAiming ? 46 : 38) * pulse);
    aura.addColorStop(0, isAiming ? 'rgba(255, 238, 158, 0.72)' : 'rgba(255, 224, 125, 0.55)');
    aura.addColorStop(0.5, tempoPrimed ? 'rgba(108, 238, 255, 0.34)' : 'rgba(255, 162, 48, 0.22)');
    aura.addColorStop(1, 'rgba(255, 162, 48, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, (isAiming ? 46 : 38) * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Subtle astrolabe_tempo primed ring around emitter
    if (tempoPrimed) {
      ctx.save();
      ctx.strokeStyle = `rgba(122, 244, 255, ${0.55 + 0.35 * Math.sin(this.time * 5.2)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.rotate(this.time * 1.1);
      ctx.beginPath();
      ctx.arc(0, 0, 29, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Brass aim-arc guide rail in front of emitter; expands into precision targeting reticle while dragging aim!
    if (!isFiring) {
      const inwardCenter = ((state.emitterAngleDeg + 180) % 360 + 360) % 360;
      const inwardRad = degToRad(inwardCenter);
      const spanDeg = isAiming ? 72 : 48;
      const arcR = isAiming ? 37 : 34;

      ctx.strokeStyle = isAiming ? 'rgba(255, 232, 152, 0.86)' : 'rgba(255, 224, 138, 0.34)';
      ctx.lineWidth = isAiming ? 2.0 : 1.4;
      ctx.setLineDash(isAiming ? [] : [3, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, arcR, inwardRad - degToRad(spanDeg), inwardRad + degToRad(spanDeg));
      ctx.stroke();
      ctx.setLineDash([]);

      if (isAiming) {
        // Degree vernier ticks every 15 deg across the ±72 deg aim arc
        ctx.strokeStyle = 'rgba(255, 232, 160, 0.65)';
        for (let off = -60; off <= 60; off += 15) {
          const a = inwardRad + degToRad(off);
          const major = off % 30 === 0;
          ctx.lineWidth = major ? 1.6 : 1.0;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (arcR - (major ? 6 : 3.5)), Math.sin(a) * (arcR - (major ? 6 : 3.5)));
          ctx.lineTo(Math.cos(a) * (arcR + 3), Math.sin(a) * (arcR + 3));
          ctx.stroke();
        }

        // Luminous brass reticle pip on the active aim vector
        const aimRad = degToRad(state.aimAngleDeg);
        const rx = Math.cos(aimRad) * arcR;
        const ry = Math.sin(aimRad) * arcR;
        ctx.fillStyle = '#fff8dc';
        ctx.strokeStyle = '#6ceeff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Compact live deflection angle pill seated cleanly on the brass bezel just outward of the emitter
        // so it NEVER collides with M6/M5/M7 relics, NEVER clips the bezel, and stays clear of touch aim fingers!
        const relDeg = Math.round((((state.aimAngleDeg - inwardCenter + 540) % 360) - 180));
        const degLabel = relDeg === 0 ? '⌖ 0°' : `⌖ ${relDeg > 0 ? '+' : ''}${relDeg}°`;
        const outRad = degToRad(state.emitterAngleDeg);
        const lx = Math.cos(outRad) * 35;
        const ly = Math.sin(outRad) * 35;
        ctx.font = 'bold 10.5px "Noto Serif SC", serif';
        const tw = ctx.measureText(degLabel).width;
        const pw = tw + 14;
        ctx.fillStyle = 'rgba(4, 8, 22, 0.94)';
        ctx.beginPath();
        ctx.roundRect(lx - pw * 0.5, ly - 9.5, pw, 19, 9.5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 224, 138, 0.86)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.fillStyle = '#fff2b8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(degLabel, lx, ly + 0.5);
      }
    }

    // Rotate emitter sprite (drawn pointing UP = -90deg -> rotate aimAngleDeg + 90deg) + crisp recoil kick!
    ctx.rotate(degToRad(state.aimAngleDeg + 90));
    if (this.emitterRecoil > 0.01) {
      ctx.translate(0, this.emitterRecoil * 6.5);
    }
    if (this.muzzleFlash > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = this.muzzleFlash * 0.85;
      const mg = ctx.createRadialGradient(0, -18, 2, 0, -18, 30 * this.muzzleFlash + 8);
      mg.addColorStop(0, '#ffffff');
      mg.addColorStop(0.45, '#ffe082');
      mg.addColorStop(1, 'rgba(255, 168, 48, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(0, -18, 30 * this.muzzleFlash + 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    const img = this.sprites.sun_emitter;
    if (img) {
      const s = isAiming ? 68 : 64 + this.muzzleFlash * 5;
      ctx.drawImage(img, -s * 0.5, -s * 0.5, s, s);
    } else {
      ctx.fillStyle = '#ffd86b';
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawVernierDial(ctx, relic, dragState = null) {
    const dialR = 54;
    const rad = degToRad(relic.angleDeg || 0);
    const hx = relic.x + Math.cos(rad) * dialR;
    const hy = relic.y + Math.sin(rad) * dialR;
    const isFine = Boolean(dragState && dragState.kind === 'dial' && dragState.fineMode);

    ctx.save();
    ctx.translate(relic.x, relic.y);

    // Translucent brass protractor ring (cyan highlight in 1-deg Vernier Fine Mode!)
    ctx.strokeStyle = isFine ? 'rgba(116, 242, 255, 0.88)' : 'rgba(255, 218, 128, 0.65)';
    ctx.lineWidth = isFine ? 2.1 : 1.8;
    ctx.setLineDash(isFine ? [2, 3] : [4, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, dialR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 24 precision vernier ticks (every 15 deg)
    ctx.strokeStyle = isFine ? 'rgba(138, 245, 255, 0.72)' : 'rgba(255, 226, 150, 0.45)';
    for (let i = 0; i < 24; i++) {
      const a = degToRad(i * 15);
      const major = i % 2 === 0;
      ctx.lineWidth = major ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (dialR - (major ? 6 : 3)), Math.sin(a) * (dialR - (major ? 6 : 3)));
      ctx.lineTo(Math.cos(a) * (dialR + 2), Math.sin(a) * (dialR + 2));
      ctx.stroke();
    }

    // Direction guide spoke to knob (+ subtle optical surface/axis hints)
    ctx.strokeStyle = 'rgba(122, 240, 255, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * 24, Math.sin(rad) * 24);
    ctx.lineTo(Math.cos(rad) * dialR, Math.sin(rad) * dialR);
    ctx.stroke();

    if (relic.type === 'mirror') {
      // Subtle perpendicular normal bisector ticks so mirror tilt is instantly intuitive
      const normRad = rad + Math.PI * 0.5;
      ctx.strokeStyle = 'rgba(255, 232, 156, 0.45)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(Math.cos(normRad) * -28, Math.sin(normRad) * -28);
      ctx.lineTo(Math.cos(normRad) * 28, Math.sin(normRad) * 28);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (isFine) {
      // 1-deg precision mode micro-badge (flips below dial on northern edge sockets so it stays inside the basin!)
      const degInt = Math.round(((relic.angleDeg % 360) + 360) % 360) % 360;
      const badgeY = relic.y < -105 ? dialR + 16 : -dialR - 14;
      ctx.font = 'bold 9.5px "Noto Serif SC", serif';
      const txt = `1°精调 · ${degInt}°`;
      const pw = ctx.measureText(txt).width + 12;
      ctx.fillStyle = 'rgba(4, 10, 26, 0.94)';
      ctx.beginPath();
      ctx.roundRect(-pw * 0.5, badgeY - 8, pw, 16, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(116, 242, 255, 0.85)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = '#c8f8ff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, 0, badgeY + 0.5);
    }

    ctx.restore();

    // Gleaming interactive drag knob on the dial ring
    ctx.save();
    ctx.translate(hx, hy);
    const kg = ctx.createRadialGradient(0, 0, 2, 0, 0, 16);
    kg.addColorStop(0, '#fff9de');
    kg.addColorStop(0.55, isFine ? '#6ceeff' : '#f6c553');
    kg.addColorStop(1, 'rgba(246, 197, 83, 0)');
    ctx.fillStyle = kg;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#101d3b';
    ctx.strokeStyle = isFine ? '#9ef6ff' : '#ffe590';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#7ff3ff';
    ctx.beginPath();
    ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawTargetLockFx(ctx) {
    const fx = this.targetLockFx;
    if (!fx) return;
    const k = fx.age / fx.maxAge;
    const alpha = k < 0.2 ? k / 0.2 : Math.max(0, 1 - (k - 0.2) / 0.8);
    const r = 38 - 10 * Math.min(1, k * 2.2);
    ctx.save();
    ctx.translate(fx.x, fx.y);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = fx.color;
    ctx.lineWidth = 2.2;
    ctx.rotate(k * 1.4);
    for (let i = 0; i < 4; i++) {
      const a0 = i * Math.PI * 0.5 - 0.35;
      const a1 = i * Math.PI * 0.5 + 0.35;
      ctx.beginPath();
      ctx.arc(0, 0, r, a0, a1);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawShockwavesAndParticles(ctx) {
    // 1. Polygonal obsidian-gold crystal shards (normal blending so dark obsidian facets read crisply!)
    if (this.shards.length > 0) {
      ctx.save();
      for (const sh of this.shards) {
        const alpha = Math.max(0, 1 - sh.age / sh.maxAge);
        ctx.save();
        ctx.translate(sh.x, sh.y);
        ctx.rotate(sh.rot);
        ctx.globalAlpha = alpha;
        const w = sh.size;
        const h = sh.size * sh.aspect;
        ctx.fillStyle = sh.fill;
        ctx.strokeStyle = sh.edge;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -w);
        ctx.lineTo(h, 0);
        ctx.lineTo(0, w * 0.72);
        ctx.lineTo(-h * 0.85, -w * 0.15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // 2. Additive shockwaves & sparkling starlight motes
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (const sw of this.shockwaves) {
      const alpha = Math.max(0, 1 - sw.age / sw.maxAge);
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = alpha * 0.85;
      ctx.lineWidth = sw.lineWidth * alpha;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const p of this.particles) {
      const alpha = Math.max(0, 1 - p.age / p.maxAge);
      const sz = p.size * (0.4 + 0.6 * alpha);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      if (p.shape === 'star') {
        const arm = sz * 2.1;
        const inner = sz * 0.45;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - arm);
        ctx.lineTo(p.x + inner, p.y - inner);
        ctx.lineTo(p.x + arm, p.y);
        ctx.lineTo(p.x + inner, p.y + inner);
        ctx.lineTo(p.x, p.y + arm);
        ctx.lineTo(p.x - inner, p.y + inner);
        ctx.lineTo(p.x - arm, p.y);
        ctx.lineTo(p.x - inner, p.y - inner);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  _drawPopups(ctx) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const pop of this.popups) {
      const k = pop.age / pop.maxAge;
      const fadeIn = Math.min(1, 0.72 + (pop.age / 0.055) * 0.28);
      const fadeOut = k > 0.74 ? Math.max(0, 1 - (k - 0.74) / 0.26) : 1;
      const alpha = Math.min(fadeIn, fadeOut);
      const entryScale = pop.age < 0.07 ? 0.84 + (pop.age / 0.07) * 0.20 : 1.0;
      const popScale = entryScale + (pop.bump || 0);
      ctx.save();
      ctx.translate(pop.x, pop.y);
      ctx.scale(pop.scale * popScale, pop.scale * popScale);
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 12.5px "Noto Serif SC", "Songti SC", Georgia, serif';

      // High-opacity dark sapphire pill backing with outer contrast halo ensures razor-sharp legibility over white-hot beams!
      const tw = ctx.measureText(pop.text).width;
      const pw = tw + 16;
      const ph = 20;
      ctx.save();
      ctx.shadowColor = 'rgba(2, 4, 14, 0.92)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = 'rgba(4, 8, 22, 0.95)';
      ctx.beginPath();
      ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, 10);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = pop.borderColor || (pop.big ? 'rgba(255, 230, 145, 0.92)' : 'rgba(180, 214, 255, 0.72)');
      ctx.lineWidth = pop.big ? 1.5 : 1.25;
      ctx.beginPath();
      ctx.roundRect(-pw * 0.5, -ph * 0.5, pw, ph, 10);
      ctx.stroke();

      ctx.shadowColor = pop.glow;
      ctx.shadowBlur = 4;
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = 'rgba(2, 5, 16, 0.98)';
      ctx.strokeText(pop.text, 0, 0.5);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, 0, 0.5);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawDraggedRelicGhost(ctx, dragState, entities = null, hoverSocketId = null, activePreview = null) {
    const relic = dragState.relic;
    if (!relic) return;
    const standingIds = new Set((activePreview && activePreview.predictedStandingCrucibleIds) || []);
    ctx.save();
    // Luminous magnetic tether connecting dragged relic to candidate hover socket!
    if (entities && hoverSocketId) {
      const sk = entities.byId.get(hoverSocketId);
      if (sk) {
        const incumbent = entities.relics.find(
          (r) => r.socketId === hoverSocketId && r.instanceId !== relic.instanceId
        );
        ctx.save();
        ctx.strokeStyle = incumbent ? 'rgba(255, 224, 138, 0.85)' : 'rgba(127, 243, 255, 0.72)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(dragState.boardPos.x, dragState.boardPos.y - 4);
        ctx.lineTo(sk.x, sk.y);
        ctx.stroke();
        ctx.setLineDash([]);

        if (standingIds.has(relic.instanceId)) {
          ctx.save();
          ctx.translate(sk.x, sk.y);
          ctx.strokeStyle = `rgba(98, 255, 186, ${0.65 + 0.25 * Math.sin(this.time * 6.0)})`;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([6, 4]);
          ctx.rotate(-this.time * 1.4);
          ctx.beginPath();
          ctx.arc(0, 0, 32, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Soft holographic preview seat inside target socket
        this._drawSingleRelic(ctx, relic, sk.x, sk.y, false, 0.44);

        // When swapping with an incumbent relic, show clear swap halo & displaced destination ghost!
        if (incumbent) {
          ctx.strokeStyle = 'rgba(255, 224, 138, 0.88)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(sk.x, sk.y, 26, 0, Math.PI * 2);
          ctx.stroke();
          if (dragState.startSocketId && dragState.startSocketId !== hoverSocketId) {
            const origSk = entities.byId.get(dragState.startSocketId);
            if (origSk) {
              this._drawSingleRelic(ctx, incumbent, origSk.x, origSk.y, false, 0.42);
              ctx.strokeStyle = 'rgba(255, 224, 138, 0.55)';
              ctx.lineWidth = 1.4;
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(sk.x, sk.y);
              ctx.lineTo(origSk.x, origSk.y);
              ctx.stroke();
              ctx.setLineDash([]);
            }
          }
        }
        ctx.restore();
      }
    } else if (entities && dragState.origin === 'board' && dragState.startSocketId && !dragState.recallReady) {
      // Subtle return-seat outline so player sees the relic snaps back if released over empty mid-board
      const origSk = entities.byId.get(dragState.startSocketId);
      if (origSk) {
        ctx.save();
        ctx.strokeStyle = 'rgba(127, 243, 255, 0.36)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(origSk.x, origSk.y, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // Subtle lifted shadow ring
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.arc(dragState.boardPos.x, dragState.boardPos.y + 8, 26, 0, Math.PI * 2);
    ctx.fill();
    this._drawSingleRelic(ctx, relic, dragState.boardPos.x, dragState.boardPos.y - 4, true, dragState.recallReady ? 0.65 : 0.95);

    if (dragState.recallReady) {
      const rx = dragState.boardPos.x;
      const ry = Math.min(BOARD.RADIUS + 26, dragState.boardPos.y - 38);
      const txt = '↺ 松手收回秘宝匣';
      ctx.font = 'bold 10px "Noto Serif SC", serif';
      const pw = ctx.measureText(txt).width + 14;
      ctx.fillStyle = 'rgba(6, 12, 28, 0.95)';
      ctx.beginPath();
      ctx.roundRect(rx - pw * 0.5, ry - 9.5, pw, 19, 9.5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 168, 125, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#ffd6b8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, rx, ry + 0.5);
    }
    ctx.restore();
  }
}

// ===== src/main.js =====

/**
 * 《琉璃星盘 · 折光秘典》(LUX ASTROLABE) — Main Interactive Game Controller
 *
 * Bridges pure optical/state engines, 60FPS canvas renderer, hybrid studio audio,
 * one-thumb mobile & mouse controls, Forge shop, Codex encyclopedia, and run persistence.
 */





class LuxAstrolabeApp {
  constructor() {
    this.state = createNewRun();
    this.state.screen = 'title';
    this.sound = new SoundEngine();

    this.canvas = document.getElementById('astrolabe-canvas');
    this.renderer = new AstrolabeRenderer(this.canvas);

    this.preview = null;
    this.dragPreview = null;
    this._lastHoverPreviewKey = null;
    this.activeShot = null;
    this.speedMultiplier = 1;
    this.hitstopTimer = 0;
    this._lawPopoverTimer = null;
    this._scorePopTimer = null;
    this._justClaimedChoiceId = null;
    this._smartAimLabel = '';

    // Pointer interaction state
    this.dragState = null; // { kind: 'relic' | 'dial' | 'aim', origin, relicId, relic, boardPos, startSocketId, startClientX, startClientY, moved }
    this.trayGesture = null; // Pending touch/mouse gesture on bottom tray (distinguishes tap vs horizontal scroll vs upward drag!)
    this.hoverSocketId = null;
    this.lastTapInfo = { id: null, time: 0 };
    this._smartAimCycle = { relicId: null, index: 0 };
    this.hideGuideHint = false;

    this._cacheDom();
    this._bindEvents();
    this._init();
  }

  _cacheDom() {
    this.el = {
      // Screens / Overlays
      titleScreen: document.getElementById('screen-title'),
      titleMotes: document.getElementById('title-motes'),
      playScreen: document.getElementById('screen-play'),
      forgeModal: document.getElementById('modal-forge'),
      codexModal: document.getElementById('modal-codex'),
      endModal: document.getElementById('modal-end'),
      bossBanner: document.getElementById('boss-banner'),
      bossBannerTitle: document.getElementById('boss-banner-title'),
      bossBannerSub: document.getElementById('boss-banner-sub'),

      // Title buttons
      btnStartNew: document.getElementById('btn-start-new'),
      btnResumeRun: document.getElementById('btn-resume-run'),
      btnTitleCodex: document.getElementById('btn-title-codex'),

      // HUD top
      hudStageNum: document.getElementById('hud-stage-num'),
      hudAutoRotBadge: document.getElementById('hud-autorot-badge'),
      hudStageName: document.getElementById('hud-stage-name'),
      hudStardust: document.getElementById('hud-stardust'),
      hudScoreText: document.getElementById('hud-score-text'),
      hudQuotaFill: document.getElementById('hud-quota-fill'),
      hudQuotaEstimate: document.getElementById('hud-quota-estimate'),
      hudShotsPips: document.getElementById('hud-shots-pips'),
      hudLawsBar: document.getElementById('hud-laws-bar'),
      hudPreviewBadge: document.getElementById('hud-preview-badge'),
      hudHintStrip: document.getElementById('hud-hint-strip'),
      lawPopover: document.getElementById('law-popover'),

      // Top quick icon buttons
      btnMute: document.getElementById('btn-mute'),
      btnSpeed: document.getElementById('btn-speed'),
      btnCodex: document.getElementById('btn-codex'),
      btnHome: document.getElementById('btn-home'),

      // Selected Relic Inspector Pill
      inspectorBar: document.getElementById('relic-inspector'),
      inspectorName: document.getElementById('inspector-name'),
      inspectorDesc: document.getElementById('inspector-desc'),
      inspectorAngleControls: document.getElementById('inspector-angle-controls'),
      btnNudgeLeft: document.getElementById('btn-nudge-left'),
      btnNudgeRight: document.getElementById('btn-nudge-right'),
      btnSmartAim: document.getElementById('btn-smart-aim'),
      btnRecallRelic: document.getElementById('btn-recall-relic'),
      btnCloseInspector: document.getElementById('btn-close-inspector'),

      // Bottom dock
      relicTrayWrap: document.getElementById('relic-tray-wrap'),
      relicTray: document.getElementById('relic-tray'),
      btnRotateRing: document.getElementById('btn-rotate-ring'),
      btnClearBoard: document.getElementById('btn-clear-board'),
      btnIgnite: document.getElementById('btn-ignite'),
      btnIgniteSub: document.getElementById('btn-ignite-sub'),

      // Forge modal
      forgeGradePill: document.getElementById('forge-grade-pill'),
      forgeClearSubtitle: document.getElementById('forge-clear-subtitle'),
      forgeRewardBreakdown: document.getElementById('forge-reward-breakdown'),
      forgeBuildMeta: document.getElementById('forge-build-meta'),
      forgeDustNum: document.getElementById('forge-dust-num'),
      forgeCards: document.getElementById('forge-cards'),
      btnForgeReroll: document.getElementById('btn-forge-reroll'),
      btnForgeNext: document.getElementById('btn-forge-next'),

      // Codex modal
      codexRelicGrid: document.getElementById('codex-relic-grid'),
      codexLawGrid: document.getElementById('codex-law-grid'),
      btnCodexClose: document.getElementById('btn-codex-close'),

      // End modal (Victory / GameOver)
      endBadge: document.getElementById('end-badge'),
      endTitle: document.getElementById('end-title'),
      endRank: document.getElementById('end-rank'),
      endStats: document.getElementById('end-stats'),
      btnEndContinueEndless: document.getElementById('btn-end-endless'),
      btnEndRetry: document.getElementById('btn-end-retry'),
      btnEndTitle: document.getElementById('btn-end-title'),
    };
  }

  async _init() {
    this._populateTitleMotes();
    this._populateCodex();
    this._checkSavedRun();
    this.renderer.resize();
    this._refreshPreview();
    this._syncUi();

    // Start 60FPS loop IMMEDIATELY (do not block on sprite decoding) so entering play has ZERO blank-canvas flash!
    let lastTs = performance.now();
    const tick = (now) => {
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      this._update(rawDt);
      this._render();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    await this.renderer.loadAssets();
    this.renderer.resize();
    if (this.state.screen !== 'title') {
      this._render();
    }
  }

  _checkSavedRun() {
    const saved = loadRunFromStorage();
    if (isResumableSave(saved)) {
      this.el.btnResumeRun.classList.remove('hidden');
      if (saved.screen === 'victory' || (saved.stageNumber === 10 && saved.stageScore >= saved.stageQuota)) {
        this.el.btnResumeRun.textContent = '续接星盘 · 踏入无尽星穹';
      } else if (saved.screen === 'forge' || saved.stageScore >= saved.stageQuota) {
        this.el.btnResumeRun.textContent = `续接星盘 · 第 ${saved.stageNumber} 试炼星市`;
      } else {
        this.el.btnResumeRun.textContent = `续接星盘 · 第 ${saved.stageNumber} 试炼`;
      }
    } else {
      this.el.btnResumeRun.classList.add('hidden');
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.renderer.resize();
      this._syncTrayOverflow();
    });
    if (this.el.relicTray) {
      this.el.relicTray.addEventListener('scroll', () => this._syncTrayOverflow(), { passive: true });
    }
    if (typeof ResizeObserver !== 'undefined' && this.canvas && this.canvas.parentElement) {
      this._stageResizeObserver = new ResizeObserver(() => {
        if (this.state.screen !== 'title') {
          this.renderer.resize();
        }
      });
      this._stageResizeObserver.observe(this.canvas.parentElement);
    }

    // Global iOS WebAudio unlock & interrupted-state resume on first/any gesture
    const unlockAudioOnGesture = () => {
      this.sound.unlock();
    };
    window.addEventListener('pointerdown', unlockAudioOnGesture, { passive: true });
    window.addEventListener('touchstart', unlockAudioOnGesture, { passive: true });

    // Title actions
    this.el.btnStartNew.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playSnap();
      this.state = createNewRun();
      this.activeShot = null;
      this.hideGuideHint = false;
      this._enterPlayScreen(true);
    });

    this.el.btnResumeRun.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playSnap();
      const saved = loadRunFromStorage();
      if (!isResumableSave(saved)) return;
      this.state = saved;
      this.activeShot = null;
      this.hideGuideHint = false;

      if (saved.screen === 'victory' || (saved.stageNumber === 10 && saved.stageScore >= saved.stageQuota)) {
        this._enterPlayScreen(false);
        this._openEndModal(true);
      } else if (saved.screen === 'forge' || saved.stageScore >= saved.stageQuota) {
        this._enterPlayScreen(false);
        this._openForgeModal(true);
      } else {
        this.state.screen = 'play';
        this._enterPlayScreen(false);
      }
    });

    this.el.btnTitleCodex.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playSnap();
      this.el.codexModal.classList.remove('hidden');
    });

    // Top bar actions
    this.el.btnMute.addEventListener('click', () => {
      this.sound.unlock();
      const muted = this.sound.toggleMute();
      const onIcon = this.el.btnMute.querySelector('.icon-sound-on');
      const offIcon = this.el.btnMute.querySelector('.icon-sound-off');
      if (onIcon) onIcon.classList.toggle('hidden', muted);
      if (offIcon) offIcon.classList.toggle('hidden', !muted);
      this.el.btnMute.classList.toggle('is-muted', muted);
      this.el.btnMute.setAttribute('aria-label', muted ? '取消静音' : '静音');
      this.el.btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
    });

    this.el.btnSpeed.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playGearTick(false);
      this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
      this.el.btnSpeed.textContent = `${this.speedMultiplier}×`;
    });

    this.el.btnCodex.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playSnap();
      this.el.codexModal.classList.remove('hidden');
    });

    this.el.btnCodexClose.addEventListener('click', () => {
      this.sound.playGearTick(false);
      this.el.codexModal.classList.add('hidden');
    });

    this.el.codexModal.addEventListener('click', (e) => {
      if (e.target === this.el.codexModal) {
        this.sound.playGearTick(false);
        this.el.codexModal.classList.add('hidden');
      }
    });

    this.el.btnHome.addEventListener('click', () => {
      if (this.activeShot) return;
      saveRunToStorage(this.state);
      this.state.screen = 'title';
      this.el.playScreen.classList.add('hidden');
      this.el.titleScreen.classList.remove('hidden');
      this.sound.playBgm('sanctuary');
      this._checkSavedRun();
    });

    // Inspector fine-tuning controls
    this.el.btnNudgeLeft.addEventListener('click', () => {
      this.sound.unlock();
      this._nudgeSelected(-15);
    });
    this.el.btnNudgeRight.addEventListener('click', () => {
      this.sound.unlock();
      this._nudgeSelected(15);
    });
    this.el.btnSmartAim.addEventListener('click', () => {
      this.sound.unlock();
      this._smartAimSelected();
    });
    this.el.btnRecallRelic.addEventListener('click', () => {
      if (this.activeShot || !this.state.selectedRelicId) return;
      this.sound.unlock();
      placeRelic(this.state, this.state.selectedRelicId, null);
      this.sound.playGearTick(false);
      this._refreshPreview();
      this._syncUi();
      saveRunToStorage(this.state);
    });
    if (this.el.btnCloseInspector) {
      this.el.btnCloseInspector.addEventListener('click', () => {
        this.state.selectedRelicId = null;
        this._syncUi();
      });
    }

    // Bottom dock actions
    this.el.btnRotateRing.addEventListener('click', () => {
      if (this.activeShot) return;
      this.sound.unlock();
      this._hideLawPopover();
      rotateMiddleRing(this.state, 30);
      this.sound.playGearTick(true);
      this.renderer.fadeAfterglowFast();
      this.renderer.triggerRingRotationFx(30);
      this._refreshPreview();
      this._syncUi();
      saveRunToStorage(this.state);
    });

    this.el.btnClearBoard.addEventListener('click', () => {
      if (this.activeShot) return;
      this.sound.unlock();
      this._hideLawPopover();
      for (const r of this.state.inventory) r.socketId = null;
      this.state.selectedRelicId = null;
      this.sound.playGearTick(false);
      this.renderer.fadeAfterglowFast();
      this._refreshPreview();
      this._syncUi();
      saveRunToStorage(this.state);
    });

    this.el.btnIgnite.addEventListener('click', () => this._triggerIgnite());

    // Forge actions
    this.el.btnForgeReroll.addEventListener('click', () => {
      if (rerollForge(this.state)) {
        this._justClaimedChoiceId = null;
        this.sound.playGearTick(true);
        this._renderForgeModal();
        saveRunToStorage(this.state);
      }
    });

    this.el.btnForgeNext.addEventListener('click', () => {
      this.sound.playSnap();
      this.el.forgeModal.classList.add('hidden');
      loadStage(this.state, this.state.stageNumber + 1);
      this.hitstopTimer = 0;
      this.renderer.clearTransientFx();
      this.renderer.visualMidRingDeg = this.state.midRingAngleDeg;
      this.hideGuideHint = false;
      this.state.screen = 'play';
      this._enterStageAudioAndBanner();
      this._refreshPreview();
      this._syncUi();
      saveRunToStorage(this.state);
    });

    // End screen actions
    this.el.btnEndContinueEndless.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playSnap();
      this.el.endModal.classList.add('hidden');
      this._openForgeModal(false);
    });

    this.el.btnEndRetry.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playSnap();
      this.el.endModal.classList.add('hidden');
      this.state = createNewRun();
      this.activeShot = null;
      this.hideGuideHint = false;
      this._enterPlayScreen(true);
    });

    this.el.btnEndTitle.addEventListener('click', () => {
      this.sound.playGearTick(false);
      this.el.endModal.classList.add('hidden');
      this.el.playScreen.classList.add('hidden');
      this.el.titleScreen.classList.remove('hidden');
      this.state.screen = 'title';
      this.sound.playBgm('sanctuary');
      this._checkSavedRun();
    });

    // Canvas unified Pointer Events (works seamlessly on mobile touch AND desktop mouse!)
    this.canvas.addEventListener('pointerdown', (e) => this._onCanvasPointerDown(e));
    window.addEventListener('pointermove', (e) => this._onGlobalPointerMove(e));
    window.addEventListener('pointerup', (e) => this._onGlobalPointerUp(e));
    window.addEventListener('pointercancel', (e) => this._onGlobalPointerUp(e));

    // Keyboard shortcuts for desktop comfort
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.el.codexModal.classList.contains('hidden')) {
        e.preventDefault();
        this.sound.playGearTick(false);
        this.el.codexModal.classList.add('hidden');
        return;
      }
      if (this.state.screen !== 'play' || this.activeShot) return;
      if (!this.el.codexModal.classList.contains('hidden')) return;
      this.sound.unlock();
      if (e.code === 'Space') {
        e.preventDefault();
        this._triggerIgnite();
      } else if (!this.dragState && (e.key === 'r' || e.key === 'R')) {
        rotateMiddleRing(this.state, 30);
        this.sound.playGearTick(true);
        this.renderer.fadeAfterglowFast();
        this.renderer.triggerRingRotationFx(30);
        this._refreshPreview();
        this._syncUi();
        saveRunToStorage(this.state);
      } else if (!this.dragState && e.key === 'ArrowLeft') {
        this._nudgeSelected(-15);
      } else if (!this.dragState && e.key === 'ArrowRight') {
        this._nudgeSelected(15);
      }
    });
  }

  _enterPlayScreen(isFresh) {
    this.el.titleScreen.classList.add('hidden');
    this.el.playScreen.classList.remove('hidden');
    this.el.forgeModal.classList.add('hidden');
    this.el.endModal.classList.add('hidden');
    this._hideLawPopover();
    this.state.screen = 'play';
    this.hitstopTimer = 0;
    this.dragState = null;
    this.dragPreview = null;
    this._lastHoverPreviewKey = null;
    this.trayGesture = null;
    this.hoverSocketId = null;
    this.renderer.clearTransientFx();
    this.renderer.resize();
    this.renderer.visualMidRingDeg = this.state.midRingAngleDeg;
    this._enterStageAudioAndBanner();
    this._refreshPreview();
    this._syncUi();
    // Paint frame 0 synchronously right after resize so entering play screen NEVER flashes blank!
    this._render();
    if (isFresh) saveRunToStorage(this.state);
  }

  _showLawPopover(law) {
    if (!this.el.lawPopover || !law) return;
    clearTimeout(this._lawPopoverTimer);
    this.el.lawPopover.innerHTML = `<strong style="color:${law.accent}">${law.symbol} ${law.name}</strong><span>${law.desc}</span>`;
    this.el.lawPopover.classList.remove('hidden');
    this._syncHintStrip();
    this._lawPopoverTimer = setTimeout(() => this._hideLawPopover(), 2800);
  }

  _hideLawPopover() {
    clearTimeout(this._lawPopoverTimer);
    if (this.el.lawPopover && !this.el.lawPopover.classList.contains('hidden')) {
      this.el.lawPopover.classList.add('hidden');
      this._syncHintStrip();
    }
  }

  _syncTrayOverflow() {
    if (!this.el.relicTrayWrap || !this.el.relicTray) return;
    const tr = this.el.relicTray;
    const hasLeft = tr.scrollLeft > 4;
    const hasRight = tr.scrollWidth - tr.clientWidth - tr.scrollLeft > 4;
    this.el.relicTrayWrap.classList.toggle('has-left', hasLeft);
    this.el.relicTrayWrap.classList.toggle('has-right', hasRight);
  }

  _enterStageAudioAndBanner() {
    const stageDef = getStageDef(this.state.stageNumber);
    this.sound.playBgm(stageDef.isBoss ? 'eclipse' : 'sanctuary');
    clearTimeout(this._bossTimer);
    if (stageDef.isBoss) {
      this.el.bossBannerTitle.textContent = stageDef.bossTitle || stageDef.name;
      this.el.bossBannerSub.textContent = stageDef.subtitle;
      this.el.bossBanner.classList.remove('hidden');
      this._bossTimer = setTimeout(() => {
        this.el.bossBanner.classList.add('hidden');
        this._syncHintStrip();
      }, 2800);
    } else {
      this.el.bossBanner.classList.add('hidden');
    }
  }

  _nudgeSelected(deltaDeg) {
    if (this.activeShot || !this.state.selectedRelicId) return;
    const rel = this.state.inventory.find((r) => r.instanceId === this.state.selectedRelicId);
    if (!rel || !RELIC_DEFS[rel.type].rotatable) return;
    rotateRelic(this.state, rel.instanceId, rel.angleDeg + deltaDeg);
    this.sound.playGearTick(false);
    this._refreshPreview();
    this._syncUi();
    saveRunToStorage(this.state);
  }

  _findIncomingDirAtRelic(rel) {
    // Check live preview branches first so Smart Aim works accurately on 2nd/3rd mirrors in a reflection chain!
    if (this.preview && Array.isArray(this.preview.branches)) {
      let bestDir = null;
      let bestDist = 34;
      for (const br of this.preview.branches) {
        const pts = br.points || [];
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const cur = pts[i];
          const dCur = Math.hypot(cur.x - rel.x, cur.y - rel.y);
          const dPrev = Math.hypot(prev.x - rel.x, prev.y - rel.y);
          if (dCur < bestDist && dCur < dPrev) {
            const dx = cur.x - prev.x;
            const dy = cur.y - prev.y;
            const len = Math.hypot(dx, dy);
            if (len > 0.5) {
              bestDist = dCur;
              bestDir = { x: dx / len, y: dy / len };
            }
          }
        }
      }
      if (bestDir) return bestDir;
    }
    const em = getEmitterTransform(this.state.emitterAngleDeg, this.state.aimAngleDeg);
    const vx = rel.x - em.x;
    const vy = rel.y - em.y;
    const len = Math.hypot(vx, vy) || 1;
    return { x: vx / len, y: vy / len };
  }

  _smartAimSelected() {
    if (this.activeShot || !this.state.selectedRelicId) return;
    const entities = resolveBoardEntities(this.state);
    const rel = entities.relics.find((r) => r.instanceId === this.state.selectedRelicId);
    if (!rel || !RELIC_DEFS[rel.type].rotatable) return;

    const incomingDir = this._findIncomingDirAtRelic(rel);
    const byDist = (a, b) => Math.hypot(a.x - rel.x, a.y - rel.y) - Math.hypot(b.x - rel.x, b.y - rel.y);
    // Prioritize Vessels first, then uncollected Star Crystals, then other placed Relics (so chaining Crucibles/Mirrors is effortless!)
    const otherRelics = entities.relics
      .filter((r) => r.instanceId !== rel.instanceId)
      .sort(byDist)
      .map((r) => ({ ...r, _aimLabel: RELIC_DEFS[r.type] ? RELIC_DEFS[r.type].name : '秘宝' }));
    const targets = [
      ...entities.vessels.slice().sort(byDist).map((v) => ({ ...v, _aimLabel: v.label || '星辉圣杯' })),
      ...entities.stars.filter((s) => !s.collected).sort(byDist).map((s) => ({ ...s, _aimLabel: '星芒晶柱' })),
      ...otherRelics,
    ];

    if (this._smartAimCycle.relicId === rel.instanceId) {
      this._smartAimCycle.index += 1;
    } else {
      this._smartAimCycle = { relicId: rel.instanceId, index: 0 };
    }

    const validTargets = targets.filter((tgt) => Math.hypot(tgt.x - rel.x, tgt.y - rel.y) > 24);
    const picked = validTargets.length > 0
      ? validTargets[((this._smartAimCycle.index % validTargets.length) + validTargets.length) % validTargets.length]
      : null;

    const idealDeg = computeSmartAngle(rel, incomingDir, targets, this._smartAimCycle.index);
    rotateRelic(this.state, rel.instanceId, idealDeg);
    if (picked) {
      this.renderer.triggerTargetLock(picked.x, picked.y, picked._aimLabel, '#7ff3ff');
      this._smartAimLabel = picked._aimLabel;
    } else {
      this._smartAimLabel = '';
    }
    this.sound.playSnap();
    this._refreshPreview();
    this._syncUi();
    saveRunToStorage(this.state);
  }

  _onCanvasPointerDown(e) {
    if (this.state.screen !== 'play' || this.activeShot) return;
    this.sound.unlock();
    this._hideLawPopover();
    this._smartAimLabel = '';
    const pos = this.renderer.screenToBoard(e.clientX, e.clientY);
    const entities = resolveBoardEntities(this.state);

    // 1. Check Brass Vernier Rotation Knob of currently selected rotatable relic first
    if (this.state.selectedRelicId) {
      const sel = entities.relics.find((r) => r.instanceId === this.state.selectedRelicId);
      if (sel && RELIC_DEFS[sel.type].rotatable) {
        const rad = ((sel.angleDeg || 0) * Math.PI) / 180;
        const hx = sel.x + Math.cos(rad) * 54;
        const hy = sel.y + Math.sin(rad) * 54;
        const distKnob = Math.hypot(pos.x - hx, pos.y - hy);
        const distRing = Math.abs(Math.hypot(pos.x - sel.x, pos.y - sel.y) - 54);
        if (distKnob <= 24 || distRing <= 13) {
          this.dragState = {
            kind: 'dial',
            pointerId: e.pointerId,
            relicId: sel.instanceId,
            center: { x: sel.x, y: sel.y },
            lastTick: (((sel.angleDeg || 0) % 360) + 360) % 360,
            fineMode: false,
          };
          return;
        }
      }
    }

    // 2. Check clicking an already placed relic -> select, double-tap smart-aim, or drag to reposition
    for (const r of entities.relics) {
      if (Math.hypot(pos.x - r.x, pos.y - r.y) <= 27) {
        const now = performance.now();
        if (this.lastTapInfo.id === r.instanceId && now - this.lastTapInfo.time < 320) {
          // Double tap -> smart aim!
          this.state.selectedRelicId = r.instanceId;
          this._smartAimSelected();
          this.lastTapInfo = { id: null, time: 0 };
          return;
        }
        this.lastTapInfo = { id: r.instanceId, time: now };
        this.state.selectedRelicId = r.instanceId;
        this.dragState = {
          kind: 'relic',
          pointerId: e.pointerId,
          origin: 'board',
          relicId: r.instanceId,
          relic: r,
          startPos: pos,
          startClientX: e.clientX,
          startClientY: e.clientY,
          boardPos: pos,
          startSocketId: r.socketId,
          moved: false,
          recallReady: false,
        };
        this._syncUi();
        return;
      }
    }

    // 3. Check clicking Sun Emitter or outer rim / empty board -> drag to aim primary beam!
    const em = getEmitterTransform(this.state.emitterAngleDeg, this.state.aimAngleDeg);
    if (Math.hypot(pos.x - em.x, pos.y - em.y) <= 44 || Math.hypot(pos.x, pos.y) <= BOARD.RADIUS + 20) {
      this.state.selectedRelicId = null;
      this.dragState = { kind: 'aim', pointerId: e.pointerId, emitterPos: { x: em.x, y: em.y } };
      this._updateAimFromBoardPos(pos, em);
      this._syncUi();
    }
  }

  _beginTrayGesture(relic, e) {
    if (this.activeShot) return;
    this.sound.unlock();
    this._hideLawPopover();
    this.trayGesture = {
      relic,
      pointerId: e.pointerId,
      pointerType: e.pointerType || 'mouse',
      startX: e.clientX,
      startY: e.clientY,
    };
  }

  _startTrayRelicDrag(relic, clientX, clientY, startClientX = clientX, startClientY = clientY, pointerId = null) {
    if (this.activeShot) return;
    this.sound.unlock();
    this.hideGuideHint = true;
    const pos = this.renderer.screenToBoard(clientX, clientY);
    this.state.selectedRelicId = relic.instanceId;
    this.dragState = {
      kind: 'relic',
      pointerId,
      origin: 'tray',
      relicId: relic.instanceId,
      relic,
      startPos: pos,
      startClientX,
      startClientY,
      boardPos: pos,
      startSocketId: relic.socketId,
      moved: true,
      recallReady: false,
    };
    this._updateHoverSocket(pos, relic.instanceId, false);
    this._syncUi();
  }

  _onGlobalPointerMove(e) {
    // Disambiguate bottom tray touch horizontal scroll vs upward relic lift vs desktop drag!
    if (this.trayGesture && !this.dragState) {
      const tg = this.trayGesture;
      if (tg.pointerId != null && e.pointerId != null && e.pointerId !== tg.pointerId) return;
      const dx = e.clientX - tg.startX;
      const dy = e.clientY - tg.startY;
      const dist = Math.hypot(dx, dy);
      if (tg.pointerType === 'touch') {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          // Horizontal swipe -> hand off cleanly to native tray scroll!
          this.trayGesture = null;
          return;
        }
        if (dy < -10 && Math.abs(dy) >= Math.abs(dx) * 0.75) {
          this.trayGesture = null;
          this._startTrayRelicDrag(tg.relic, e.clientX, e.clientY, tg.startX, tg.startY, tg.pointerId);
        }
      } else if (dist > 6) {
        this.trayGesture = null;
        this._startTrayRelicDrag(tg.relic, e.clientX, e.clientY, tg.startX, tg.startY, tg.pointerId);
      }
      return;
    }

    if (!this.dragState) return;
    if (this.dragState.pointerId != null && e.pointerId != null && e.pointerId !== this.dragState.pointerId) return;
    const pos = this.renderer.screenToBoard(e.clientX, e.clientY);

    if (this.dragState.kind === 'dial') {
      const dist = Math.hypot(pos.x - this.dragState.center.x, pos.y - this.dragState.center.y);
      const deg = (Math.atan2(pos.y - this.dragState.center.y, pos.x - this.dragState.center.x) * 180) / Math.PI;
      // Hysteresis band (enter >= 88, exit <= 74) prevents 1-deg / 5-deg snapping jitter near thumb boundary!
      const fineMode = this.dragState.fineMode ? dist > 74 : dist >= 88;
      this.dragState.fineMode = fineMode;
      const snapped = fineMode ? Math.round(deg) : Math.round(deg / 5) * 5;
      const snappedNorm = ((snapped % 360) + 360) % 360;
      rotateRelic(this.state, this.dragState.relicId, snappedNorm);
      const tickStep = fineMode ? 5 : 15;
      const circDiff = Math.abs((((snappedNorm - this.dragState.lastTick + 540) % 360) - 180));
      if (circDiff >= tickStep) {
        this.sound.playGearTick(false);
        this.dragState.lastTick = snappedNorm;
      }
      this._smartAimLabel = '';
      this._refreshPreview();
      this._syncInspectorOnly();
      this._syncPreviewBadge();
    } else if (this.dragState.kind === 'aim') {
      this._updateAimFromBoardPos(pos, this.dragState.emitterPos);
    } else if (this.dragState.kind === 'relic') {
      if (!this.dragState.moved && Math.hypot(pos.x - this.dragState.startPos.x, pos.y - this.dragState.startPos.y) > 9) {
        this.dragState.moved = true;
      }
      this.dragState.boardPos = pos;
      if (this.dragState.moved) {
        this._updateHoverSocket(pos, this.dragState.relicId, this.dragState.origin === 'board');
      }
    }
  }

  _onGlobalPointerUp(e) {
    // Quick tap on a tray relic -> auto-place unplaced relic into best empty socket, or select placed relic!
    if (this.trayGesture && !this.dragState) {
      const tg = this.trayGesture;
      if (tg.pointerId != null && e.pointerId != null && e.pointerId !== tg.pointerId) return;
      this.trayGesture = null;
      if (e.type !== 'pointercancel') {
        const relic = this.state.inventory.find((r) => r.instanceId === tg.relic.instanceId);
        if (relic) {
          if (relic.socketId === null) {
            const fallback = this._findBestAutoSocket(relic.instanceId);
            if (fallback) {
              placeRelic(this.state, relic.instanceId, fallback);
              this.hideGuideHint = true;
              this.sound.playSnap();
              this.renderer.fadeAfterglowFast();
              this._triggerSocketSnapFx(relic.instanceId, fallback);
              this._refreshPreview();
              this._syncUi();
              saveRunToStorage(this.state);
            }
          } else {
            this.state.selectedRelicId = relic.instanceId;
            this.sound.playGearTick(false);
            this._syncUi();
          }
        }
      }
      return;
    }

    if (!this.dragState) return;
    if (this.dragState.pointerId != null && e.pointerId != null && e.pointerId !== this.dragState.pointerId) return;
    const ds = this.dragState;
    this.dragState = null;
    this.dragPreview = null;
    this._lastHoverPreviewKey = null;
    this.hoverSocketId = null;

    // pointercancel must abort active gesture cleanly WITHOUT mutating board placement or recalling relics!
    if (e.type === 'pointercancel') {
      this._syncPreviewBadge();
      this._syncInspectorOnly();
      return;
    }

    if (ds.kind === 'relic' && ds.moved) {
      const pos = this.renderer.screenToBoard(e.clientX, e.clientY);
      const targetSocket = this._findNearestValidSocket(pos, ds.relicId, 44);
      const movedPx = Math.hypot(
        e.clientX - (ds.startClientX ?? e.clientX),
        e.clientY - (ds.startClientY ?? e.clientY)
      );

      if (targetSocket) {
        const swappedRelic = this.state.inventory.find(
          (r) => r.socketId === targetSocket && r.instanceId !== ds.relicId
        );
        placeRelic(this.state, ds.relicId, targetSocket);
        this.hideGuideHint = true;
        this.sound.playSnap();
        this.renderer.fadeAfterglowFast();
        this._triggerSocketSnapFx(ds.relicId, targetSocket);
        if (swappedRelic && swappedRelic.socketId) {
          this._triggerSocketSnapFx(swappedRelic.instanceId, swappedRelic.socketId);
        }
      } else if (ds.origin === 'tray' && ds.startSocketId === null && movedPx < 14) {
        // Quick tap on tray relic -> auto-place cleanly into best empty socket!
        const fallback = this._findBestAutoSocket(ds.relicId);
        if (fallback) {
          placeRelic(this.state, ds.relicId, fallback);
          this.hideGuideHint = true;
          this.sound.playSnap();
          this.renderer.fadeAfterglowFast();
          this._triggerSocketSnapFx(ds.relicId, fallback);
        }
      } else if (ds.origin === 'board' && pos.y > BOARD.RADIUS - 10) {
        // Dragged from board down toward bottom tray -> recall cleanly
        placeRelic(this.state, ds.relicId, null);
        this.sound.playGearTick(false);
        this.renderer.fadeAfterglowFast();
      }
      this._refreshPreview();
      this._syncUi();
      saveRunToStorage(this.state);
    } else if (ds.kind === 'dial' || ds.kind === 'aim') {
      this._syncInspectorOnly();
      saveRunToStorage(this.state);
    }
  }

  _updateAimFromBoardPos(pos, emPos) {
    const dx = pos.x - emPos.x;
    const dy = pos.y - emPos.y;
    if (Math.hypot(dx, dy) < 12) return;
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    setAimAngle(this.state, deg);
    this._refreshPreview();
    this._syncPreviewBadge();
  }

  _updateHoverSocket(pos, ignoreRelicId, isBoardOrigin = false) {
    const nextHover = this._findNearestValidSocket(pos, ignoreRelicId, 44);
    const recallReady = Boolean(isBoardOrigin && !nextHover && pos.y > BOARD.RADIUS - 10);
    this.hoverSocketId = nextHover;
    if (this.dragState && this.dragState.kind === 'relic') {
      this.dragState.recallReady = recallReady;
    }
    const key = nextHover ? `${ignoreRelicId}@${nextHover}` : recallReady ? `${ignoreRelicId}@RECALL` : '';
    if (key !== this._lastHoverPreviewKey) {
      this._lastHoverPreviewKey = key;
      this.dragPreview = nextHover
        ? computeDragHoverPreview(this.state, ignoreRelicId, nextHover)
        : recallReady
          ? computeDragHoverPreview(this.state, ignoreRelicId, null)
          : null;
      this._syncPreviewBadge();
    }
  }

  _findNearestValidSocket(pos, ignoreRelicId, maxDist = 44) {
    const entities = resolveBoardEntities(this.state);
    let bestId = null;
    let bestDist = maxDist;
    for (const sk of entities.sockets) {
      // Allow dropping onto free sockets OR swapping with another player relic
      const blockedByStage =
        this.state.vessels.some((v) => v.socketId === sk.id) ||
        this.state.stars.some((s) => s.socketId === sk.id) ||
        this.state.eclipses.some((e) => !e.shattered && e.socketId === sk.id);
      if (blockedByStage) continue;

      const d = Math.hypot(pos.x - sk.x, pos.y - sk.y);
      if (d < bestDist) {
        bestDist = d;
        bestId = sk.id;
      }
    }
    return bestId;
  }

  _findBestAutoSocket(ignoreRelicId) {
    const preferred = ['C0', 'I3', 'I2', 'I4', 'I1', 'I5', 'I0', 'M6', 'M5', 'M7', 'M4', 'M8', 'M3', 'M9', 'M2', 'M10', 'M1', 'M11', 'M0'];
    for (const id of preferred) {
      if (isSocketPlaceable(this.state, id, ignoreRelicId)) return id;
    }
    return null;
  }

  _triggerSocketSnapFx(relicId, socketId) {
    const entities = resolveBoardEntities(this.state);
    const sk = entities.byId.get(socketId);
    const rel = this.state.inventory.find((r) => r.instanceId === relicId);
    if (!sk) return;
    const accent = rel && RELIC_DEFS[rel.type] ? RELIC_DEFS[rel.type].accent : '#ffe08a';
    this.renderer.triggerPlaceFx(sk.x, sk.y, accent);
    this.renderer.triggerEntityPulse(`relic:${relicId}`, '#ffe08a', 0.24);
  }

  _triggerIgnite() {
    if (this.activeShot || this.state.shotsLeft <= 0 || this.state.screen !== 'play') return;
    this.sound.unlock();
    this._hideLawPopover();
    this.hideGuideHint = true;
    this.state.selectedRelicId = null;
    this.dragState = null;
    this.dragPreview = null;
    this._lastHoverPreviewKey = null;
    this.trayGesture = null;
    this.hoverSocketId = null;
    this._smartAimLabel = '';

    // Clear stale pre-shot estimate ghost bar cleanly during live firing!
    this.el.hudQuotaEstimate.style.width = '0%';
    this.el.hudQuotaEstimate.classList.remove('can-clear');
    this.el.btnIgnite.classList.remove('can-clear');

    // Keep pre-shot geometry & target state so active shot replays against the exact pre-rotation board!
    const preShotScore = this.state.stageScore;
    const preMidRingAngleDeg = this.state.midRingAngleDeg;
    // Immediately settle any in-flight manual/auto rotation animation so shot beams align 100% on frame 1!
    this.renderer.visualMidRingDeg = preMidRingAngleDeg;
    const preRelics = this.state.inventory.map((r) => ({ ...r }));
    const preEclipses = this.state.eclipses.map((e) => ({ ...e }));
    const preStars = this.state.stars.map((s) => ({ ...s }));

    const result = executeShot(this.state);
    if (!result) return;

    this.sound.playIgnite();

    // Flatten all wave events with absolute shot timestamps
    const timelineEvents = [];
    for (const w of result.waves) {
      for (const ev of w.events) {
        timelineEvents.push({
          ...ev,
          absTime: w.delay + ev.t,
          fired: false,
        });
      }
    }
    timelineEvents.sort((a, b) => a.absTime - b.absTime);

    this.activeShot = {
      waves: result.waves,
      events: timelineEvents,
      nextWaveMuzzleIdx: 0,
      elapsed: 0,
      duration: result.totalAnimDuration + 0.55,
      preShotScore,
      displayedScore: preShotScore,
      renderedScore: preShotScore,
      targetScore: this.state.stageScore,
      preMidRingAngleDeg,
      preRelics,
      visualEclipses: preEclipses,
      visualStars: preStars,
      quotaCelebrated: preShotScore >= this.state.stageQuota,
      result,
    };

    this._syncUi();
  }

  _pulseScoreText() {
    if (!this.el.hudScoreText) return;
    this.el.hudScoreText.classList.add('score-pop');
    clearTimeout(this._scorePopTimer);
    this._scorePopTimer = setTimeout(() => {
      if (this.el.hudScoreText) this.el.hudScoreText.classList.remove('score-pop');
    }, 150);
  }

  _update(rawDt) {
    const dt = rawDt * (this.activeShot ? this.speedMultiplier : 1);
    const targetMidRingDeg = this.activeShot
      ? this.activeShot.preMidRingAngleDeg
      : this.state.midRingAngleDeg;

    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - rawDt);
      this.renderer.update(rawDt * 0.12, targetMidRingDeg);
      return;
    }

    this.renderer.update(rawDt, targetMidRingDeg);

    if (this.activeShot) {
      this.activeShot.elapsed += dt;

      // Trigger Sun Emitter recoil & solar muzzle burst as each staggered solstice wave launches!
      while (
        this.activeShot.nextWaveMuzzleIdx < this.activeShot.waves.length &&
        this.activeShot.waves[this.activeShot.nextWaveMuzzleIdx].delay <= this.activeShot.elapsed
      ) {
        this.activeShot.nextWaveMuzzleIdx += 1;
        const em = getEmitterTransform(this.state.emitterAngleDeg, this.state.aimAngleDeg);
        this.renderer.triggerMuzzlePulse(em.x, em.y, em.dx, em.dy);
      }

      // Fire all events whose timestamp has been crossed
      for (const ev of this.activeShot.events) {
        if (!ev.fired && ev.absTime <= this.activeShot.elapsed) {
          ev.fired = true;
          this.renderer.triggerEventVfx(ev);
          this.sound.playEvent(ev);

          if (ev.deltaScore > 0) {
            this.activeShot.displayedScore = Math.min(
              this.activeShot.targetScore,
              this.activeShot.displayedScore + ev.deltaScore
            );
            this._pulseScoreText();

            // Celebratory golden vessel burst the exact moment live score crosses 100% quota!
            if (
              !this.activeShot.quotaCelebrated &&
              this.activeShot.displayedScore >= this.state.stageQuota
            ) {
              this.activeShot.quotaCelebrated = true;
              const preEntities = resolveBoardEntities({
                ...this.state,
                midRingAngleDeg: this.activeShot.preMidRingAngleDeg,
                inventory: this.activeShot.preRelics,
              });
              this.renderer.triggerQuotaBurst(preEntities.vessels);
              this.sound.playQuotaChime();
            }
          }

          // Update visual eclipse / star states in real time as photons strike!
          if (ev.type === 'eclipse_shatter' && ev.targetId) {
            const ec = this.activeShot.visualEclipses.find((x) => x.id === ev.targetId);
            if (ec) {
              ec.shattered = true;
              ec.hp = 0;
            }
            this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
          } else if (ev.type === 'eclipse_block' && ev.targetId) {
            const ec = this.activeShot.visualEclipses.find((x) => x.id === ev.targetId);
            if (ec) {
              ec.hp =
                ev.meta && typeof ev.meta.remainingHp === 'number'
                  ? ev.meta.remainingHp
                  : Math.max(1, ec.hp - Math.round(ev.power * 0.85));
            }
          } else if (ev.type === 'star_collect' && ev.targetId) {
            const st = this.activeShot.visualStars.find((x) => x.id === ev.targetId);
            if (st) st.collected = true;
          } else if (ev.type === 'bell_chime' && ev.meta && Array.isArray(ev.meta.collectedStarIds)) {
            for (const sid of ev.meta.collectedStarIds) {
              const st = this.activeShot.visualStars.find((x) => x.id === sid);
              if (st) st.collected = true;
            }
          } else if (ev.type === 'standing_wave' || ev.type === 'chromatic_trinity') {
            this.hitstopTimer = Math.max(this.hitstopTimer, 0.036);
          }
        }
      }

      // Silky odometer score roll keeping top score bar & live gain badge in 100% lockstep!
      if (this.activeShot.renderedScore < this.activeShot.displayedScore) {
        const diff = this.activeShot.displayedScore - this.activeShot.renderedScore;
        const step = Math.max(1, Math.ceil(diff * Math.min(1, rawDt * 18)));
        this.activeShot.renderedScore = Math.min(
          this.activeShot.displayedScore,
          this.activeShot.renderedScore + step
        );
        this._updateScoreBar(this.activeShot.renderedScore);
        const liveGain = Math.max(0, this.activeShot.renderedScore - this.activeShot.preShotScore);
        this.el.hudPreviewBadge.textContent = `✦ 本轮星辉激荡：+${liveGain.toLocaleString()}`;
        this.el.hudPreviewBadge.classList.add('can-clear');
      }

      if (this.activeShot.elapsed >= this.activeShot.duration) {
        this._finishActiveShot();
      }
    }
  }

  _finishActiveShot() {
    const shot = this.activeShot;
    this.activeShot = null;

    const { cleared, failed, autoRotated, clearReward } = shot.result;

    // Leave gentle luminous afterglow of final wave (dissolves quickly if the ring auto-rotates so old beams don't float over moved mirrors!)
    const lastWave = shot.waves[shot.waves.length - 1];
    if (lastWave && lastWave.branches) {
      this.renderer.addAfterglow(lastWave.branches, autoRotated ? 0.28 : 1.45);
    }

    // Now that the active shot is done, smoothly animate post-shot auto-rotation with tactile gear FX & cue!
    if (autoRotated) {
      this.sound.playGearTick(true);
      this.renderer.triggerRingRotationFx(30);
      this.renderer.showBannerPopup('↻ 中环星盘自动旋进 30°', 'gold', -154, true);
    }

    this._refreshPreview();
    this._syncUi();

    if (cleared) {
      this.sound.playVictoryFanfare();
      if (clearReward && clearReward.isCampaignFinale) {
        this._openEndModal(true);
        saveRunToStorage(this.state);
      } else {
        this._openForgeModal(false);
      }
    } else if (failed) {
      clearRunStorage();
      this._openEndModal(false);
    } else {
      saveRunToStorage(this.state);
    }
  }

  _render() {
    if (this.state.screen === 'title') return;

    let visualState = this.state;
    let previewAlphaScale = 1;

    if (this.activeShot) {
      // During active shot animation, render against the exact pre-shot middle ring & relic transforms
      // plus progressive live eclipse/star states so beams never desync on autoRotateAfterShot stages!
      visualState = {
        ...this.state,
        stageScore: this.activeShot.renderedScore,
        midRingAngleDeg: this.activeShot.preMidRingAngleDeg,
        inventory: this.activeShot.preRelics,
        eclipses: this.activeShot.visualEclipses,
        stars: this.activeShot.visualStars,
      };
    } else {
      // During smooth manual or post-shot auto-rotation, carry middle-ring sockets, relics, vessels, stars & eclipses
      // in lockstep with renderer.visualMidRingDeg so the whole brass ring turns as one physical mechanism!
      const ringLagDeg = ((this.renderer.visualMidRingDeg - this.state.midRingAngleDeg + 540) % 360) - 180;
      if (Math.abs(ringLagDeg) > 0.15) {
        visualState = {
          ...this.state,
          midRingAngleDeg: this.renderer.visualMidRingDeg,
          inventory: this.state.inventory.map((r) =>
            r.socketId && r.socketId.startsWith('M') && RELIC_DEFS[r.type].rotatable
              ? { ...r, angleDeg: (((r.angleDeg + ringLagDeg) % 360) + 360) % 360 }
              : r
          ),
        };
        previewAlphaScale = Math.max(0, 1 - Math.abs(ringLagDeg) / 7);
      }
    }

    const entities = resolveBoardEntities(visualState);

    this.renderer.render({
      state: visualState,
      entities,
      preview: !this.activeShot && this.dragPreview ? this.dragPreview : this.preview,
      activeShot: this.activeShot,
      dragState: this.dragState,
      hoverSocketId: this.hoverSocketId,
      stageDef: getStageDef(this.state.stageNumber),
      hideGuideHint: this.hideGuideHint,
      previewAlphaScale,
    });
  }

  _refreshPreview() {
    this.preview = computeLivePreview(this.state);
  }

  _updateScoreBar(scoreVal) {
    const pct = Math.min(100, (scoreVal / Math.max(1, this.state.stageQuota)) * 100);
    this.el.hudScoreText.textContent = `${scoreVal.toLocaleString()} / ${this.state.stageQuota.toLocaleString()}`;
    this.el.hudQuotaFill.style.width = `${pct.toFixed(1)}%`;
    this.el.hudQuotaFill.classList.toggle('quota-filled', pct >= 100);
  }

  _syncPreviewBadge() {
    if (this.activeShot) {
      const liveGain = Math.max(0, this.activeShot.renderedScore - this.activeShot.preShotScore);
      this.el.hudPreviewBadge.textContent = `✦ 本轮星辉激荡：+${liveGain.toLocaleString()}`;
      this.el.hudPreviewBadge.classList.add('can-clear');
      this.el.hudQuotaEstimate.style.width = '0%';
      this.el.hudQuotaEstimate.classList.remove('can-clear');
      this.el.btnIgnite.classList.remove('can-clear');
      return;
    }
    const pv = this.dragPreview || this.preview;
    if (!pv) return;
    const est = pv.estimatedVolley;
    const remain = Math.max(0, this.state.stageQuota - this.state.stageScore);
    const estPct = Math.min(100, ((this.state.stageScore + est) / Math.max(1, this.state.stageQuota)) * 100);
    const canClear = est > 0 && est >= remain;
    this.el.hudQuotaEstimate.style.width = `${estPct.toFixed(1)}%`;
    this.el.hudQuotaEstimate.classList.toggle('can-clear', canClear);
    this.el.btnIgnite.classList.toggle('can-clear', canClear && this.state.shotsLeft > 0);

    const tags = [];
    if (pv.summary.chromaticTrinity) tags.push('虹鸣');
    if (pv.summary.shatteredCount > 0) tags.push(`破蚀×${pv.summary.shatteredCount}`);
    if (pv.summary.maxStandingWave > 1) tags.push(`驻波×${pv.summary.maxStandingWave}`);
    else if (pv.summary.totalBounces > 0 && tags.length < 2) tags.push(`${pv.summary.totalBounces}次折光`);
    const tagStr = tags.length > 0 ? ` · ${tags.join(' · ')}` : '';

    if (est <= 0) {
      this.el.hudPreviewBadge.textContent = '瞄准圣杯或放置折光秘宝以汇聚星辉';
      this.el.hudPreviewBadge.classList.remove('can-clear');
    } else if (canClear) {
      this.el.hudPreviewBadge.textContent = `✦ 预估 +${est.toLocaleString()}${tagStr} · 可直接通关!`;
      this.el.hudPreviewBadge.classList.add('can-clear');
    } else {
      this.el.hudPreviewBadge.textContent = `预估单轮 +${est.toLocaleString()}${tagStr}`;
      this.el.hudPreviewBadge.classList.remove('can-clear');
    }
  }

  _syncHintStrip() {
    const stageDef = getStageDef(this.state.stageNumber);
    const bossBannerShowing = !this.el.bossBanner.classList.contains('hidden');
    const lawPopoverShowing = Boolean(this.el.lawPopover && !this.el.lawPopover.classList.contains('hidden'));
    if (stageDef.hint && !this.hideGuideHint && !bossBannerShowing && !lawPopoverShowing) {
      this.el.hudHintStrip.textContent = stageDef.hint;
      this.el.hudHintStrip.classList.remove('hidden');
    } else {
      this.el.hudHintStrip.classList.add('hidden');
    }
  }

  _syncInspectorOnly() {
    const sel = this.state.inventory.find(
      (r) => r.instanceId === this.state.selectedRelicId && r.socketId !== null
    );
    if (!sel || this.activeShot) {
      this.el.inspectorBar.classList.add('hidden');
      return;
    }
    const def = RELIC_DEFS[sel.type];
    const stats = def.tierStats[(sel.tier || 1) - 1];
    const tierTag = sel.tier === 3 ? ' ★★★' : sel.tier === 2 ? ' ★★' : '';
    const degInt = Math.round(((sel.angleDeg % 360) + 360) % 360) % 360;
    const isFine = Boolean(this.dragState && this.dragState.kind === 'dial' && this.dragState.fineMode);
    const degText = def.rotatable ? ` · ${degInt}°${isFine ? ' 1°精调' : ''}` : '';
    const aimTag = def.rotatable && this._smartAimLabel ? ` → ${this._smartAimLabel}` : '';
    this.el.inspectorName.textContent = `${def.name}${tierTag}${degText}${aimTag}`;
    this.el.inspectorDesc.textContent = stats.desc;
    this.el.inspectorAngleControls.classList.toggle('hidden', !def.rotatable);
    this.el.inspectorBar.classList.remove('hidden');
  }

  _syncUi() {
    const stageDef = getStageDef(this.state.stageNumber);
    this.el.playScreen.classList.toggle('is-boss-stage', Boolean(stageDef.isBoss));
    this.el.hudStageNum.textContent = stageDef.isBoss
      ? `蚀日试炼 · STAGE ${this.state.stageNumber}`
      : `星盘试炼 · STAGE ${this.state.stageNumber}`;
    if (this.el.hudAutoRotBadge) {
      this.el.hudAutoRotBadge.classList.toggle('hidden', !stageDef.autoRotateAfterShot);
    }
    this.el.hudStageName.textContent = stageDef.name;
    this.el.hudStardust.textContent = this.state.stardust.toLocaleString();
    this._updateScoreBar(this.activeShot ? this.activeShot.renderedScore : this.state.stageScore);
    this._syncPreviewBadge();

    // Shot orbs
    this.el.hudShotsPips.innerHTML = '';
    for (let i = 0; i < this.state.maxShots; i++) {
      const pip = document.createElement('span');
      pip.className = `shot-orb ${i < this.state.shotsLeft ? 'active' : 'spent'}`;
      this.el.hudShotsPips.appendChild(pip);
    }

    // Active Celestial Laws strip (tappable on mobile to show full detail popover!)
    this.el.hudLawsBar.innerHTML = '';
    for (const lawId of this.state.laws) {
      const law = LAW_DEFS[lawId];
      if (!law) continue;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'law-chip';
      chip.style.borderColor = law.accent;
      chip.title = `${law.name}：${law.desc}`;
      chip.innerHTML = `<span class="law-sym" style="color:${law.accent}">${law.symbol}</span>${law.name}`;
      chip.addEventListener('click', () => {
        this.sound.unlock();
        this.sound.playGearTick(false);
        this._showLawPopover(law);
      });
      this.el.hudLawsBar.appendChild(chip);
    }

    // Hint strip (auto-dismisses once player interacts, and stays cleanly hidden while Boss Banner is visible)
    this._syncHintStrip();

    // Relic Tray
    const prevScrollLeft = this.el.relicTray.scrollLeft;
    this.el.relicTray.innerHTML = '';
    let selectedCardEl = null;
    for (const r of this.state.inventory) {
      const def = RELIC_DEFS[r.type];
      const placed = r.socketId !== null;
      const isSel = this.state.selectedRelicId === r.instanceId;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `tray-relic ${placed ? 'placed' : 'unplaced'} ${isSel ? 'selected' : ''}`;
      card.dataset.relicId = r.instanceId;

      const tierStars = r.tier === 3 ? '★★★' : r.tier === 2 ? '★★' : '★';
      card.innerHTML = `
        <span class="tray-tier tier-${r.tier}">${tierStars}</span>
        <img src="./assets/images/${def.sprite}.png" alt="${def.name}" draggable="false" />
        <span class="tray-label">${def.name.slice(0, 4)}</span>
        ${placed ? '<span class="tray-placed-dot">已置</span>' : ''}
      `;

      card.addEventListener('pointerdown', (e) => {
        // Keep native touch pan-x horizontal scrolling working on mobile; only preventDefault for mouse
        if (e.pointerType !== 'touch') e.preventDefault();
        this._beginTrayGesture(r, e);
      });

      this.el.relicTray.appendChild(card);
      if (isSel) selectedCardEl = card;
    }
    this.el.relicTray.scrollLeft = prevScrollLeft;
    if (selectedCardEl && typeof selectedCardEl.scrollIntoView === 'function') {
      selectedCardEl.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
    this._syncTrayOverflow();

    // Buttons disabled during firing
    const locked = Boolean(this.activeShot);
    const tempoPrimed =
      !locked &&
      this.state.shotsLeft > 0 &&
      this.state.laws.includes('astrolabe_tempo') &&
      this.state.rotatedBeforeShot;
    this.el.btnIgnite.disabled = locked || this.state.shotsLeft <= 0;
    this.el.btnIgnite.classList.toggle('tempo-primed', tempoPrimed);
    this.el.btnRotateRing.disabled = locked;
    this.el.btnClearBoard.disabled = locked;

    const photons = this.state.laws.includes('twin_solstice') ? 4 : 3;
    this.el.btnIgniteSub.textContent = locked
      ? '星光激荡中...'
      : tempoPrimed
        ? `余 ${this.state.shotsLeft} 次 · ${photons}连星芒 · ↻律动×1.55`
        : `余 ${this.state.shotsLeft} 次 · ${photons}连星芒`;

    this._syncInspectorOnly();

    // Ensure canvas backing resolution immediately matches viewport if top HUD height changed (e.g. laws bar appeared!)
    if (this.state.screen !== 'title') {
      const rect = this.canvas.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        (Math.abs(rect.width - this.renderer.cssWidth) > 1 || Math.abs(rect.height - this.renderer.cssHeight) > 1)
      ) {
        this.renderer.resize();
      }
    }
  }

  _openForgeModal(preserveExistingChoices = false) {
    this.state.screen = 'forge';
    this._justClaimedChoiceId = null;
    if (!preserveExistingChoices || !Array.isArray(this.state.forgeChoices) || this.state.forgeChoices.length === 0) {
      generateForgeChoices(this.state);
    }
    this._renderForgeModal();
    this.el.forgeModal.classList.remove('hidden');
    saveRunToStorage(this.state);
  }

  _renderForgeModal() {
    const sum = this.state.lastClearSummary;
    if (sum) {
      const gradeInfo = sum.grade
        ? { grade: sum.grade, title: sum.gradeTitle || '星辉点亮' }
        : getStageClearGrade(sum.stageScore, sum.stageQuota, this.state.shotsLeft, this.state.maxShots);
      if (this.el.forgeGradePill) {
        this.el.forgeGradePill.textContent = `${gradeInfo.grade} · ${gradeInfo.title}`;
        this.el.forgeGradePill.className = `forge-grade-pill grade-${gradeInfo.grade}`;
      }
      this.el.forgeClearSubtitle.textContent = `「${sum.stageName}」已点亮 · 星辉 ${sum.stageScore.toLocaleString()} / ${sum.stageQuota.toLocaleString()}`;
      this.el.forgeRewardBreakdown.innerHTML = `
        <span>通关奖 +${sum.baseDust}</span>
        ${sum.unusedShotBonus > 0 ? `<span>余弹奖 +${sum.unusedShotBonus}</span>` : ''}
        ${sum.overkillBonus > 0 ? `<span>超辉奖 +${sum.overkillBonus}</span>` : ''}
      `;
    } else if (this.el.forgeGradePill) {
      this.el.forgeGradePill.classList.add('hidden');
    }
    if (this.el.forgeBuildMeta) {
      this.el.forgeBuildMeta.textContent = `秘匣 ${this.state.inventory.length}件 · 星律 ${this.state.laws.length}条`;
    }
    this.el.forgeDustNum.textContent = this.state.stardust.toLocaleString();
    this.el.btnForgeReroll.textContent = `↻ 重铸 (${this.state.forgeRerollCost}✦)`;
    this.el.btnForgeReroll.disabled = this.state.stardust < this.state.forgeRerollCost;

    this.el.forgeCards.innerHTML = '';
    for (const ch of this.state.forgeChoices) {
      const price = this.state.forgePicked ? ch.buyCost : 0;
      const canAfford = this.state.stardust >= price;
      const isJustClaimed = ch.taken && this._justClaimedChoiceId === ch.choiceId;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `forge-card ${ch.taken ? 'taken' : ''} ${ch.willFuse ? 'fusion' : ''} ${isJustClaimed ? 'just-claimed' : ''}`;
      card.disabled = ch.taken || !canAfford;

      const mediaHtml =
        ch.kind === 'relic'
          ? `<img class="forge-icon" src="./assets/images/${ch.sprite}.png" alt="${ch.name}" />`
          : `<div class="forge-law-orb" style="color:${ch.accent};border-color:${ch.accent}">${ch.symbol}</div>`;

      const priceLabel = ch.taken
        ? isJustClaimed
          ? ch.willFuse
            ? '✦ 升阶融合完成!'
            : '✦ 已收入秘匣'
          : '已收入秘匣'
        : price === 0
          ? '✦ 免费赐福'
          : `✦ ${price} 星尘加购`;

      let ownedLabel = '';
      if (ch.kind === 'relic' && !ch.taken) {
        const ownedTier = typeof ch.ownedTier === 'number'
          ? ch.ownedTier
          : (ch.willFuse ? (ch.targetTier || 2) - 1 : 0);
        if (ch.willChainFuse) ownedLabel = '连环融合 → ★★★';
        else if (ownedTier === 0) ownedLabel = '新秘宝 ★';
        else if (ownedTier === 1) ownedLabel = '已有 ★ → 融合 ★★';
        else if (ownedTier === 2) ownedLabel = '已有 ★★ → 融合 ★★★';
        else ownedLabel = '已有 ★★★ · 再添1件';
      }

      card.innerHTML = `
        ${mediaHtml}
        <div class="forge-card-body">
          <div class="forge-card-top">
            <span class="forge-card-name">${ch.name}</span>
            <span class="forge-card-tag" style="color:${ch.accent}">${ch.tag}</span>
          </div>
          <p class="forge-card-desc">${ch.desc}</p>
          <div class="forge-card-foot">
            <span class="forge-card-price">${priceLabel}</span>
            ${ownedLabel ? `<span class="forge-card-owned">${ownedLabel}</span>` : ''}
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        const res = claimForgeChoice(this.state, ch.choiceId);
        if (res.ok) {
          this._justClaimedChoiceId = ch.choiceId;
          if (res.fused) this.sound.playFusionChime();
          else this.sound.playSnap();
          this._renderForgeModal();
          saveRunToStorage(this.state);
        }
      });

      this.el.forgeCards.appendChild(card);
    }

    this.el.btnForgeNext.textContent = this.state.forgePicked
      ? `启程 · 第 ${this.state.stageNumber + 1} 关 →`
      : `暂不领 · 第 ${this.state.stageNumber + 1} 关 →`;
  }

  _openEndModal(isVictory) {
    this.state.screen = isVictory ? 'victory' : 'gameover';
    const rank = getAstrolabeRank(this.state);
    this.el.endBadge.textContent = isVictory ? '✦ 日全蚀已破 · 司光加冕 ✦' : '☽ 星辉熄灭 · 试炼暂止 ☽';
    this.el.endTitle.textContent = isVictory ? '琉璃万象 · 终章凯旋' : `止步第 ${this.state.stageNumber} 试炼`;
    this.el.endRank.innerHTML = `<span class="rank-grade">${rank.grade}</span><span class="rank-title">${rank.title}</span>`;

    const st = this.state.stats;
    this.el.endStats.innerHTML = `
      <div class="stat-box"><span>总星辉</span><strong>${this.state.totalScore.toLocaleString()}</strong></div>
      <div class="stat-box"><span>单轮最高</span><strong>${st.bestShotScore.toLocaleString()}</strong></div>
      <div class="stat-box"><span>最高驻波</span><strong>×${st.maxStandingWave}</strong></div>
      <div class="stat-box"><span>总折跃数</span><strong>${st.totalBounces}</strong></div>
      <div class="stat-box"><span>破蚀障壁</span><strong>${st.eclipsesShattered}</strong></div>
      <div class="stat-box"><span>升阶融合</span><strong>${st.fusionsCompleted}</strong></div>
    `;

    this.el.btnEndContinueEndless.classList.toggle('hidden', !isVictory);
    this.el.endModal.classList.remove('hidden');
  }

  _populateTitleMotes() {
    if (!this.el.titleMotes) return;
    this.el.titleMotes.innerHTML = '';
    const count = 24;
    for (let i = 0; i < count; i++) {
      const m = document.createElement('span');
      m.className = 'title-mote';
      // Deterministic golden-ratio distribution framed gracefully around keyart
      const leftPct = ((i * 37 + 11) % 88) + 6;
      const topPct = ((i * 29 + 14) % 70) + 12;
      const sizePx = 2.2 + (i % 4) * 1.1;
      const durSec = 6.8 + (i % 5) * 1.9;
      const delaySec = -((i * 1.37) % durSec);
      const dxPx = ((i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 4));
      const color = i % 3 === 0 ? '#78ecff' : i % 5 === 0 ? '#ffe8a8' : '#ffd270';
      m.style.left = `${leftPct}%`;
      m.style.top = `${topPct}%`;
      m.style.width = `${sizePx}px`;
      m.style.height = `${sizePx}px`;
      m.style.setProperty('--mote-dur', `${durSec.toFixed(1)}s`);
      m.style.setProperty('--mote-delay', `${delaySec.toFixed(2)}s`);
      m.style.setProperty('--mote-dx', `${dxPx}px`);
      m.style.setProperty('--mote-color', color);
      m.style.setProperty('--mote-alpha', (0.48 + (i % 4) * 0.13).toFixed(2));
      this.el.titleMotes.appendChild(m);
    }
  }

  _populateCodex() {
    this.el.codexRelicGrid.innerHTML = '';
    for (const def of Object.values(RELIC_DEFS)) {
      const item = document.createElement('div');
      item.className = 'codex-item';
      item.innerHTML = `
        <img src="./assets/images/${def.sprite}.png" alt="${def.name}" />
        <div>
          <h4>${def.name} <small style="color:${def.accent}">${def.tag}</small></h4>
          <p>${def.shortRule}</p>
          <p class="codex-tier-note">III阶天工：${def.tierStats[2].desc}</p>
        </div>
      `;
      this.el.codexRelicGrid.appendChild(item);
    }

    this.el.codexLawGrid.innerHTML = '';
    for (const law of Object.values(LAW_DEFS)) {
      const item = document.createElement('div');
      item.className = 'codex-law-item';
      item.innerHTML = `
        <span class="codex-law-sym" style="color:${law.accent}">${law.symbol}</span>
        <div>
          <h4>${law.name}</h4>
          <p>${law.desc}</p>
        </div>
      `;
      this.el.codexLawGrid.appendChild(item);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__luxApp = new LuxAstrolabeApp();
});

})();
