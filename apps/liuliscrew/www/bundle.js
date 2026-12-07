/* 琉璃拧螺丝 · 国潮解压工坊 v1.0.0 - Unified Bundle */
(function() {
  'use strict';
  var __mods = {
"main.js": function(__exp, __req) {
// 《琉璃拧螺丝 · 国潮解压工坊》三端统一主入口与场景控制器

const { GAME_CONFIG } = __req("config/iosGameConfig.js");
const { decodeChallengeCode, getDailyChallengeInfo, getLocalDateKey } = __req("core/rng.js");
const { GameEngine } = __req("core/gameEngine.js");
const { SoundEngine } = __req("audio/soundEngine.js");
const { PlatformAdapter } = __req("platform/iosPlatformAdapter.js");
const { CanvasRenderer } = __req("render/canvasRenderer.js");
const { H, W } = __req("render/uiLayout.js");

function createDefaultProfile() {
  return {
    sfxEnabled: true,
    bgmEnabled: false,
    unlockedTrophies: {},
    bestTimes: {},
    highestUnlockedLevel: 1,
    sidebarGiftDate: '',
    workshopTokens: 3,
    bankedProps: { addHole: 0, hammer: 0, magnet: 0, extraBox: 0 }
  };
}

class LiuliApp {
  constructor(options = {}) {
    this.env = options.env || globalThis;
    this.platform = options.platform || new PlatformAdapter(this.env);
    this.sound = new SoundEngine(this.platform);
    this.isIOS = typeof this.platform.isIOSMode === 'function' ? this.platform.isIOSMode() : false;
    this.safeTop = this.platform.getSafeTop();
    this.safeBottom = typeof this.platform.getSafeBottom === 'function' ? this.platform.getSafeBottom() : 0;

    this.profile = this._loadProfile();
    this.leaderboard = this._loadLeaderboard();
    this.dailyInfo = getDailyChallengeInfo();
    this.sound.setSfxEnabled(this.profile.sfxEnabled);
    this.sound.setBgmEnabled(this.profile.bgmEnabled);

    this.scene = this.isIOS ? 'HOME' : 'SPLASH_HEALTH';
    this.splashElapsedMs = 0;
    this.selectedLevelId = Math.min(5, Math.max(1, this.profile.highestUnlockedLevel || 1));
    this.modal = null;
    this.globalToast = null;
    this.posterStats = null;
    this.posterReturnScene = 'HOME';
    this.assets = {};
    this._adSimResolver = null;
    this._rechargeResolver = null;
    this._saveCooldown = 0;

    this.engine = new GameEngine({
      safeTop: this.safeTop,
      safeBottom: this.safeBottom,
      onEvent: (name, payload) => this._handleEngineEvent(name, payload)
    });

    this.canvas = null;
    this.ctx = null;
    this.renderer = null;
    this.dpr = 1;
    this._rafId = null;
    this._lastTs = 0;
    this._destroyed = false;

    this._bindPlatformEvents();
  }

  _loadProfile() {
    const saved = this.platform.getStorage(GAME_CONFIG.storageKeys.profile, null);
    const def = createDefaultProfile();
    if (!saved || typeof saved !== 'object') return def;
    return {
      ...def,
      ...saved,
      unlockedTrophies: { ...(saved.unlockedTrophies || {}) },
      bestTimes: { ...(saved.bestTimes || {}) },
      bankedProps: { ...def.bankedProps, ...(saved.bankedProps || {}) }
    };
  }

  _saveProfile() {
    this.platform.setStorage(GAME_CONFIG.storageKeys.profile, this.profile);
  }

  _loadLeaderboard() {
    const saved = this.platform.getStorage(GAME_CONFIG.storageKeys.leaderboard, null);
    return Array.isArray(saved) ? saved : [];
  }

  _saveLeaderboard() {
    this.platform.setStorage(GAME_CONFIG.storageKeys.leaderboard, this.leaderboard.slice(0, 20));
  }

  _hasSavedRun() {
    const data = this.platform.getStorage(GAME_CONFIG.storageKeys.savedRun, null);
    return Boolean(data && data.version === 1 && data.levelMeta);
  }

  _persistCurrentRun() {
    if (this.scene === 'PLAYING' && this.engine && this.engine.status === 'PLAYING') {
      const snap = this.engine.serialize();
      if (snap) {
        this.platform.setStorage(GAME_CONFIG.storageKeys.savedRun, snap);
      }
    }
  }

  _clearSavedRun() {
    this.platform.removeStorage(GAME_CONFIG.storageKeys.savedRun);
  }

  _isSidebarGiftClaimedToday() {
    return this.profile.sidebarGiftDate === getLocalDateKey();
  }

  showToast(text, duration = 1.9) {
    this.globalToast = { text, timer: duration };
  }

  _bindPlatformEvents() {
    this.platform.onHide(() => {
      this.sound.pauseForSystem('system');
      this._persistCurrentRun();
    });

    this.platform.onShow(() => {
      this.sound.resumeFromSystem('system');
    });

    this.platform.onChallengeCode((code) => {
      if (this.scene !== 'SPLASH_HEALTH') {
        this.platform.consumePendingLaunchCode();
        this.startChallengeByCode(code);
      }
    });

    
  }

  initCanvas(explicitCanvas = null) {
    if (explicitCanvas) {
      this.canvas = explicitCanvas;
    } else if (this.platform.sdk && typeof this.platform.sdk.createCanvas === 'function') {
      this.canvas = this.platform.sdk.createCanvas();
    } else if (this.env.document) {
      this.canvas = this.env.document.getElementById('gameCanvas') || this.env.document.createElement('canvas');
    }

    if (!this.canvas) {
      throw new Error('Failed to initialize game canvas');
    }

    this.ctx = this.canvas.getContext('2d');
    this.renderer = new CanvasRenderer(this.ctx, this.assets);
    this._resizeCanvas();
    this._bindInput();
    this._preloadAssets();

    if (this.env && typeof this.env === 'object') {
      this.env.__LIULI_APP__ = this;
    }

    this._startLoop();
    return this;
  }

  _resizeCanvas() {
    if (!this.canvas) return;
    if (this.platform.sdk) {
      const sys =
        typeof this.platform.sdk.getSystemInfoSync === 'function'
          ? this.platform.sdk.getSystemInfoSync()
          : { windowWidth: W, windowHeight: H, pixelRatio: 2 };
      this.dpr = Math.min(3, Math.max(1, sys.pixelRatio || 2));
      this._viewW = sys.windowWidth || W;
      this._viewH = sys.windowHeight || H;
      this.canvas.width = Math.round(this._viewW * this.dpr);
      this.canvas.height = Math.round(this._viewH * this.dpr);
    } else {
      this.dpr = Math.min(3, Math.max(1, this.env.devicePixelRatio || 2));
      this.canvas.width = Math.round(W * this.dpr);
      this.canvas.height = Math.round(H * this.dpr);
      this._viewW = W;
      this._viewH = H;
    }
  }

  _preloadAssets() {
    const entries = Object.entries(GAME_CONFIG.assets);
    Promise.all(
      entries.map(([key, relPath]) =>
        this.platform.loadImage(key, relPath).then((img) => {
          if (img) this.assets[key] = img;
        })
      )
    ).then(() => {
      if (this.renderer) this.renderer.setAssets(this.assets);
    });
  }

  _bindInput() {
    if (this.platform.sdk && typeof this.platform.sdk.onTouchStart === 'function') {
      this.platform.sdk.onTouchStart((e) => {
        const touch = e?.touches?.[0] || e?.changedTouches?.[0];
        if (!touch) return;
        const pt = this._screenToLogical(touch.clientX, touch.clientY);
        this.handlePointerDown(pt.x, pt.y);
      });
      return;
    }

    if (this.canvas && typeof this.canvas.addEventListener === 'function') {
      const handler = (e) => {
        if (e.cancelable) e.preventDefault();
        const rect = this.canvas.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const lx = ((clientX - rect.left) / rect.width) * W;
        const ly = ((clientY - rect.top) / rect.height) * H;
        this.handlePointerDown(lx, ly);
      };
      this.canvas.addEventListener('pointerdown', handler, { passive: false });
      if (this.env.window && typeof this.env.window.addEventListener === 'function') {
        this.env.window.addEventListener('touchstart', () => this.sound.unlock(), { passive: true });
      }
    }
  }

  _screenToLogical(sx, sy) {
    const scale = Math.min(this._viewW / W, this._viewH / H);
    const offsetX = (this._viewW - W * scale) * 0.5;
    const offsetY = (this._viewH - H * scale) * 0.5;
    return {
      x: (sx - offsetX) / scale,
      y: (sy - offsetY) / scale
    };
  }

  _startLoop() {
    const raf =
      this.env.requestAnimationFrame ||
      ((cb) => setTimeout(() => cb(Date.now()), 16));
    const tick = (ts) => {
      if (this._destroyed) return;
      if (!this._lastTs) this._lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - this._lastTs) / 1000));
      this._lastTs = ts;
      this.update(dt);
      this.render(dt);
      this._rafId = raf(tick);
    };
    this._rafId = raf(tick);
  }

  destroy() {
    this._destroyed = true;
    this.sound.pauseForSystem();
  }

  update(dt) {
    if (this.globalToast) {
      this.globalToast.timer -= dt;
      if (this.globalToast.timer <= 0) this.globalToast = null;
    }

    

    // iOS 工坊蓄能冷却倒计时推进
    if (this.modal && this.modal.type === 'WORKSHOP_RECHARGE') {
      this.modal.remainingSec = Math.max(0, this.modal.remainingSec - dt);
      return;
    }

    if (this.scene === 'PLAYING' && !this.modal) {
      this.engine.step(dt);
      if (this._saveCooldown > 0) {
        this._saveCooldown -= dt;
        if (this._saveCooldown <= 0) {
          if (this.engine.isAnimating()) {
            // 动画与物理摆动期间顺延静默落盘，等稳定帧保存
            this._saveCooldown = 0.25;
          } else {
            this._persistCurrentRun();
          }
        }
      }
    }
  }

  render(dt = 0.016) {
    if (!this.ctx || !this.renderer) return;
    const ctx = this.ctx;
    ctx.save();

    if (this.platform.sdk) {
      // 小游戏全屏等比 letterbox 居中适配
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.fillStyle = '#332215';
      ctx.fillRect(0, 0, this._viewW, this._viewH);
      const scale = Math.min(this._viewW / W, this._viewH / H);
      const ox = (this._viewW - W * scale) * 0.5;
      const oy = (this._viewH - H * scale) * 0.5;
      ctx.translate(ox, oy);
      ctx.scale(scale, scale);
    } else {
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    // 裁剪在 390×844 舞台内
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();

    this.renderer.render(this._getRenderState(), dt);
    ctx.restore();
  }

  _getRenderState() {
    return {
      scene: this.scene,
      safeTop: this.safeTop,
      safeBottom: this.safeBottom,
      isIOS: this.isIOS,
      splashElapsedMs: this.splashElapsedMs,
      profile: this.profile,
      selectedLevelId: this.selectedLevelId,
      hasSavedRun: this._hasSavedRun(),
      dailyInfo: this.dailyInfo,
      engine: this.engine,
      modal: this.modal,
      globalToast: this.globalToast,
      leaderboard: this.leaderboard,
      posterStats: this.posterStats,
      platformName: this.platform.platform,
      sharedCanvas: this.platform.getSharedCanvas(),
      sidebarRevisitVerified: this.platform.sidebarRevisitVerified,
      sidebarGiftClaimedToday: this._isSidebarGiftClaimedToday(),
      canShareDouyinVideo: this.platform.canShareHighlightVideo()
    };
  }

  _leaveSplash() {
    const pendingCode = this.platform.consumePendingLaunchCode();
    if (pendingCode && decodeChallengeCode(pendingCode) !== null) {
      this.startChallengeByCode(pendingCode);
    } else {
      this.scene = 'HOME';
    }
  }

  _consumeBankedProps() {
    const bonus = { ...this.profile.bankedProps };
    this.profile.bankedProps = { addHole: 0, hammer: 0, magnet: 0, extraBox: 0 };
    this._saveProfile();
    return bonus;
  }

  startMainLevel(levelId) {
    const lid = Math.max(1, Math.min(5, Number(levelId) || 1));
    this.selectedLevelId = lid;
    this.modal = null;
    this._clearSavedRun();
    this.engine.startLevel(lid, this._consumeBankedProps());
    this.platform.setLatestShareCode(this.dailyInfo.code);
    this.platform.startHighlightRecording();
    this.scene = 'PLAYING';
  }

  startDailyChallenge() {
    this.dailyInfo = getDailyChallengeInfo();
    this.modal = null;
    this._clearSavedRun();
    this.engine.startDailyChallenge(
      this.dailyInfo.seed,
      this.dailyInfo.code,
      this.dailyInfo.label,
      this._consumeBankedProps()
    );
    this.platform.setLatestShareCode(this.dailyInfo.code);
    this.platform.startHighlightRecording();
    this.scene = 'PLAYING';
  }

  startChallengeByCode(codeStr) {
    const seed = decodeChallengeCode(codeStr);
    if (seed === null) {
      this.showToast('挑战码格式有误（示例：LIULI-XXXXXX）', 2.0);
      return false;
    }
    const normalized = String(codeStr).trim().toUpperCase().startsWith('LIULI-')
      ? String(codeStr).trim().toUpperCase()
      : `LIULI-${String(codeStr).trim().toUpperCase()}`;
    this.modal = null;
    this._clearSavedRun();
    this.engine.startDailyChallenge(seed, normalized, '好友同关', this._consumeBankedProps());
    this.platform.setLatestShareCode(normalized);
    this.platform.startHighlightRecording();
    this.scene = 'PLAYING';
    this.showToast(`已载入同关挑战：${normalized}`, 1.8);
    return true;
  }

  resumeSavedRun() {
    const snap = this.platform.getStorage(GAME_CONFIG.storageKeys.savedRun, null);
    const restored = GameEngine.deserialize(snap, {
      safeTop: this.safeTop,
      safeBottom: this.safeBottom,
      onEvent: (name, payload) => this._handleEngineEvent(name, payload)
    });
    if (!restored) {
      this._clearSavedRun();
      this.startMainLevel(this.selectedLevelId);
      return;
    }
    this.engine = restored;
    this.modal = null;
    this.scene = 'PLAYING';
    this.platform.startHighlightRecording();
    this.showToast('已无缝续接上次拆板进度！', 1.4);
  }

  _handleEngineEvent(name, payload) {
    if (name === 'unscrew') {
      this.sound.playUnscrew(payload.combo, payload.directMatch);
      this.platform.vibrateShort('light');
      this._saveCooldown = 0.6;
    } else if (name === 'blockedTap') {
      this.sound.playBlocked();
      this.platform.vibrateShort('light');
    } else if (name === 'plateHinge') {
      this.sound.playPlateHinge();
    } else if (name === 'plateDrop') {
      this.sound.playPlateDrop();
    } else if (name === 'boxFull') {
      this.sound.playBoxClose();
      this.platform.vibrateShort('medium');
      this._saveCooldown = 0.5;
    } else if (name === 'reflowLaunch') {
      this.sound.playReflow(payload.stepIndex, payload.combo);
    } else if (name === 'hammerShatter') {
      this.sound.playHammerShatter();
      this.platform.vibrateShort('heavy');
      this._saveCooldown = 0.5;
    } else if (name === 'iceCrack') {
      this.sound.playIceCrack(false);
    } else if (name === 'iceShatter') {
      this.sound.playIceCrack(true);
    } else if (name === 'mysteryReveal') {
      this.sound.playMysteryReveal();
    } else if (name === 'victory') {
      this.sound.playVictory();
      this.platform.stopHighlightRecording();
      this._clearSavedRun();
      this._recordVictory(payload);
    } else if (name === 'fail') {
      this.sound.playBlocked();
      this.platform.stopHighlightRecording();
      this._clearSavedRun();
    }
  }

  _recordVictory(stats) {
    if (!stats.isDaily && stats.trophyId) {
      this.profile.unlockedTrophies[stats.trophyId] = true;
      const lid = Number(stats.levelId) || 1;
      const prevBest = this.profile.bestTimes[lid];
      if (!prevBest || stats.elapsedSec < prevBest) {
        this.profile.bestTimes[lid] = stats.elapsedSec;
      }
      if (lid >= this.profile.highestUnlockedLevel && lid < 5) {
        this.profile.highestUnlockedLevel = lid + 1;
      }
    }
    if (this.isIOS) {
      this.profile.workshopTokens = Math.min(99, (this.profile.workshopTokens || 0) + 1);
    }
    this._saveProfile();

    this.leaderboard.push({
      levelName: stats.levelName,
      score: stats.score,
      elapsedSec: stats.elapsedSec,
      maxCombo: stats.maxCombo,
      date: getLocalDateKey()
    });
    this.leaderboard.sort((a, b) => b.score - a.score || a.elapsedSec - b.elapsedSec);
    this.leaderboard = this.leaderboard.slice(0, 20);
    this._saveLeaderboard();

    // 同步微信好友开放数据域成绩
    this.platform.postOpenDataMessage({
      type: 'setScore',
      score: stats.score,
      levelName: stats.levelName,
      elapsedSec: stats.elapsedSec
    });
  }

  handlePointerDown(x, y) {
    this.sound.unlock();

    // 先做渲染热区命中（弹窗、按钮、HUD、浮层）
    const hit = this.renderer ? this.renderer.hitTest(x, y) : null;

    // 弹窗打开时只响应弹窗热区
    if (this.modal) {
      if (hit) this._handleHitAction(hit);
      return;
    }

    if (hit) {
      this._handleHitAction(hit);
      return;
    }

    // 游玩状态下点击棋盘拧螺丝 / 锤板
    if (this.scene === 'PLAYING' && this.engine.status === 'PLAYING') {
      this.engine.tapBoardAt(x, y);
    }
  }

  _handleHitAction(hit) {
    const id = hit.id;
    const p = hit.payload || {};

    if (id === 'overlay_backdrop') {
      return;
    }
    if (id === 'splash_enter') {
      this.sound.playUiTap();
      this._leaveSplash();
      return;
    }
    if (id === 'close_modal') {
      this.sound.playUiTap();
      this.modal = null;
      return;
    }
    if (id === 'open_age') {
      this.sound.playUiTap();
      this.modal = { type: 'AGE_NOTICE' };
      return;
    }
    if (id === 'open_privacy') {
      this.sound.playUiTap();
      this.modal = { type: 'PRIVACY' };
      return;
    }
    if (id === 'toggle_sfx') {
      this.profile.sfxEnabled = !this.profile.sfxEnabled;
      this.sound.setSfxEnabled(this.profile.sfxEnabled);
      this._saveProfile();
      this.sound.playUiTap();
      this.showToast(this.profile.sfxEnabled ? '解压声效已开启' : '声效已静音', 1.1);
      return;
    }
    if (id === 'toggle_bgm') {
      this.profile.bgmEnabled = !this.profile.bgmEnabled;
      this.sound.setBgmEnabled(this.profile.bgmEnabled);
      this._saveProfile();
      this.sound.playUiTap();
      this.showToast(this.profile.bgmEnabled ? '治愈卡林巴氛围已开启' : '卡林巴氛围已关闭', 1.2);
      return;
    }
    if (id.startsWith('select_level_')) {
      this.sound.playUiTap();
      this.selectedLevelId = p.levelId;
      return;
    }
    if (id.startsWith('jump_level_')) {
      this.sound.playUiTap();
      this.startMainLevel(p.levelId);
      return;
    }
    if (id === 'start_selected') {
      this.sound.playUiTap();
      this.startMainLevel(this.selectedLevelId);
      return;
    }
    if (id === 'resume_saved') {
      this.sound.playUiTap();
      this.resumeSavedRun();
      return;
    }
    if (id === 'start_daily') {
      this.sound.playUiTap();
      this.startDailyChallenge();
      return;
    }
    if (id === 'open_shelf') {
      this.sound.playUiTap();
      this.scene = 'TROPHY_SHELF';
      return;
    }
    if (id === 'open_leaderboard') {
      this.sound.playUiTap();
      const sc = this.platform.getSharedCanvas();
      if (sc) {
        sc.width = 326;
        sc.height = 660;
      }
      this.platform.postOpenDataMessage({ type: 'renderRank' });
      this.scene = 'LEADERBOARD';
      return;
    }
    if (id === 'back_home') {
      this.sound.playUiTap();
      this.scene = 'HOME';
      return;
    }
    if (id === 'game_home') {
      this.sound.playUiTap();
      this._persistCurrentRun();
      this.platform.stopHighlightRecording();
      if (this.engine) this.engine.toast = null;
      this.scene = 'HOME';
      return;
    }
    if (id === 'game_restart') {
      this.sound.playUiTap();
      if (this.engine.level?.isDaily) {
        this.startChallengeByCode(this.engine.level.dailyCode || this.dailyInfo.code);
      } else {
        this.startMainLevel(this.engine.level?.id || this.selectedLevelId);
      }
      return;
    }
    if (id === 'cancel_hammer') {
      this.sound.playUiTap();
      this.engine.hammerMode = false;
      return;
    }
    if (id.startsWith('prop_')) {
      this.sound.playUiTap();
      const propId = p.propId;
      const res = this.engine.useProp(propId);
      if (!res.ok && res.needAd) {
        const meta = GAME_CONFIG.propsMeta.find((m) => m.id === propId);
        if (this.isIOS) {
          this._requestWorkshopSupply(`补充「${meta?.name || '工坊道具'}」×1`).then((granted) => {
            if (granted && this.scene === 'PLAYING' && this.engine.status === 'PLAYING') {
              this.engine.grantProp(propId, 1);
              this.showToast(`已获「${meta?.name}」×1，工坊就绪！`, 1.5);
              if (propId === 'hammer') this.engine.useProp('hammer');
            }
          });
          return;
        }
        
      }
      return;
    }
    if (id === 'fail_revive') {
      this.sound.playUiTap();
      if (this.isIOS) {
        this._requestWorkshopSupply('工坊重整复活（清 3 孔 + 扩 1 孔）').then((granted) => {
          if (granted) {
            this.engine.revive();
            this._persistCurrentRun();
          }
        });
        return;
      }
      
      return;
    }
    if (id === 'victory_next') {
      this.sound.playUiTap();
      const lvl = this.engine.level;
      if (lvl && !lvl.isDaily && lvl.id < 5) {
        this.startMainLevel(lvl.id + 1);
      } else if (lvl && lvl.isDaily) {
        this.startDailyChallenge();
      } else {
        this.startMainLevel(1);
      }
      return;
    }
    if (id === 'victory_poster') {
      this.sound.playUiTap();
      this.posterStats = this.engine.getSummaryStats();
      this.posterReturnScene = 'PLAYING';
      this.scene = 'POSTER';
      return;
    }
    if (id === 'victory_share') {
      this.sound.playUiTap();
      const stats = this.engine.getSummaryStats();
      const code = stats.dailyCode || this.dailyInfo.code;
      this.platform.shareChallenge(
        `我 ${stats.elapsedSec} 秒拧通了「${stats.levelName}」，最高连击 ×${stats.maxCombo}，来同关挑战我！`,
        code
      );
      this.showToast(`同关挑战码 ${code} 已准备分享！`, 1.8);
      return;
    }
    if (id === 'victory_video') {
      this.sound.playUiTap();
      const r = this.platform.shareHighlightVideo();
      if (!r.ok) this.showToast('录屏需满 3.5 秒方可分享高光视频', 1.6);
      return;
    }
    if (id === 'poster_save') {
      this.sound.playUiTap();
      this._exportPosterImage();
      return;
    }
    if (id === 'poster_close') {
      this.sound.playUiTap();
      this.scene = this.posterReturnScene || 'HOME';
      return;
    }
    if (id.startsWith('inspect_trophy_')) {
      this.sound.playUiTap();
      this.modal = { type: 'TROPHY_INSPECT', trophy: p.trophy, unlocked: p.unlocked };
      return;
    }
    if (id === 'open_code_modal') {
      this.sound.playUiTap();
      this.modal = { type: 'CODE_INPUT' };
      return;
    }
    if (id === 'copy_today_code') {
      this.sound.playUiTap();
      this.platform.shareChallenge('来打今日全国同关《琉璃拧螺丝》！', this.dailyInfo.code);
      this.showToast(`今日挑战码 ${this.dailyInfo.code} 已复制/分享`, 1.8);
      return;
    }
    if (id === 'prompt_friend_code') {
      this.sound.playUiTap();
      this.platform.promptChallengeCode(this.dailyInfo.code).then((input) => {
        if (input) {
          this.startChallengeByCode(input);
        } else if (this.platform.platform !== 'web') {
          this.showToast('可让好友点「好友同关挑战」卡片直达同局！', 2.0);
        }
      });
      return;
    }
    if (id === 'open_workshop_tokens') {
      this.sound.playUiTap();
      this.modal = { type: 'WORKSHOP_TOKENS' };
      return;
    }
    if (id === 'recharge_claim') {
      this.sound.playUiTap();
      const resolve = this._rechargeResolver;
      this._rechargeResolver = null;
      this.modal = null;
      if (resolve) resolve(true);
      return;
    }
    if (id === 'recharge_cancel') {
      this.sound.playUiTap();
      const resolve = this._rechargeResolver;
      this._rechargeResolver = null;
      this.modal = null;
      if (resolve) resolve(false);
      return;
    }
    
  }

  _requestWorkshopSupply(label) {
    if ((this.profile.workshopTokens || 0) > 0) {
      this.profile.workshopTokens -= 1;
      this._saveProfile();
      return Promise.resolve(true);
    }
    const sec = GAME_CONFIG.rules.rechargeCooldownSec || 6;
    return new Promise((resolve) => {
      this._rechargeResolver = resolve;
      this.modal = {
        type: 'WORKSHOP_RECHARGE',
        label: label || '工坊蓄能补给',
        totalSec: sec,
        remainingSec: sec
      };
    });
  }

  _exportPosterImage() {
    if (this.platform.platform === 'web' && this.canvas && this.env.document) {
      try {
        const dataUrl = this.canvas.toDataURL('image/png');
        const link = this.env.document.createElement('a');
        link.download = `琉璃拧螺丝_战报_${getLocalDateKey()}.png`;
        link.href = dataUrl;
        link.click();
        this.showToast('战报海报已保存至本地！', 1.8);
        return;
      } catch {
        // fallback below
      }
    }
    const code = this.posterStats?.dailyCode || this.dailyInfo.code;
    this.platform.shareChallenge('快来看看我在《琉璃拧螺丝》开出的限定国潮盲盒！', code);
    this.showToast('已拉起战报分享！', 1.6);
  }
}

function bootstrapGame(env = globalThis) {
  const app = new LiuliApp({ env });
  app.initCanvas();
  return app;
}

// 浏览器 / 微信 / 抖音环境下自动启动（纯 Node 单元测试加载时不自动启动）

if (
  typeof globalThis !== 'undefined' &&
  ((typeof _hasMiniSdk !== 'undefined' && _hasMiniSdk) ||
    (typeof globalThis.window !== 'undefined' && typeof globalThis.document !== 'undefined'))
) {
  const run = () => bootstrapGame(globalThis);
  if (typeof globalThis.document !== 'undefined' && globalThis.document.readyState === 'loading') {
    globalThis.document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}

__exp.LiuliApp = LiuliApp;
__exp.bootstrapGame = bootstrapGame;
},
"config/iosGameConfig.js": function(__exp, __req) {
// iOS App Store 合规纯单机配置（零小程序 SDK、零激励广告位）

const GAME_CONFIG = {
  appName: '琉璃拧螺丝 · 国潮解压工坊',
  shortName: '琉璃拧螺丝',
  version: '1.0.0',

  designWidth: 390,
  designHeight: 844,

  compliance: {
    healthNoticeMinMs: 0,
    healthNoticeAutoCloseMs: 0,
    healthNoticeLines: [],
    healthNoticeFull: '',
    ageBadge: '12+',
    ageTitle: '适龄提示（12+）',
    ageBody: [
      '1. 本游戏是一款休闲益智类物理拆板解谜游戏，适用于年满12周岁及以上的用户，建议未成年人在家长监护下使用游戏产品。',
      '2. 本游戏采用明快国潮琉璃潮玩美术风格，玩法为点击拧出螺丝、收纳同色组合与拆解多层亚克力板，不含任何血腥暴力、恐怖惊悚或不良引导内容。',
      '3. 本游戏为纯单机免费体验，游戏内所有道具均可通过开局配给、过关获赠工坊令牌或工坊蓄能补给获取，无任何消费入口。',
      '4. 本游戏不含陌生人自由聊天系统，支持本地同关挑战码分享与离线成绩记录，倡导健康、适度的休闲娱乐方式。'
    ],
    privacyTitle: '用户隐私保护指引',
    privacyBody: [
      '1. 我们高度重视您的个人信息与隐私安全。本游戏仅在设备本地保存您的关卡进度、潮玩图鉴解锁状态、工坊令牌数量、最佳通关记录及音效开关设置。',
      '2. 本游戏不收集任何个人身份信息、通讯录、定位、相册或设备追踪标识符，也不包含第三方广告追踪 SDK。',
      '3. 所有玩法与工坊补给功能均在本地离线运行，您可随时在设备系统设置或应用内重置本地存档记录。'
    ]
  },

  rules: {
    initialMaxBoxes: 2,
    expandedMaxBoxes: 3,
    boxCapacity: 3,
    initialMaxSpares: 5,
    maxAllowedSpares: 7,
    reviveMaxSparesCap: 8,
    reflowIntervalMs: 80,
    screwRadius: 15.5,
    screwHitRadius: 23,
    initialFreeProps: {
      addHole: 1,
      hammer: 1,
      magnet: 1,
      extraBox: 1
    },
    initialWorkshopTokens: 3,
    rechargeCooldownSec: 6
  },

  colors: {
    red: {
      id: 'red',
      name: '珊瑚红',
      slot: 'plus',
      slotGlyph: '+',
      plateTop: '#FF7580',
      plateMid: '#F04E5B',
      plateBot: '#DA3B49',
      plateEdge: '#A92431',
      plateGlow: 'rgba(255, 117, 128, 0.55)',
      screwLight: '#FF9BA3',
      screwMain: '#F14E5C',
      screwDark: '#A5202D',
      boxShell: '#FAD5D8',
      boxAccent: '#E94A57',
      boxDeep: '#B32836'
    },
    jade: {
      id: 'jade',
      name: '翡翠青',
      slot: 'star',
      slotGlyph: '★',
      plateTop: '#4CE0B8',
      plateMid: '#24BC95',
      plateBot: '#189E7C',
      plateEdge: '#0E6E56',
      plateGlow: 'rgba(46, 212, 168, 0.55)',
      screwLight: '#8CF2D4',
      screwMain: '#23BA93',
      screwDark: '#0D6C54',
      boxShell: '#CEF4E9',
      boxAccent: '#1FAD88',
      boxDeep: '#107057'
    },
    amber: {
      id: 'amber',
      name: '琥珀黄',
      slot: 'triangle',
      slotGlyph: '△',
      plateTop: '#FFD266',
      plateMid: '#F4A929',
      plateBot: '#DC8C14',
      plateEdge: '#9E5E05',
      plateGlow: 'rgba(250, 184, 58, 0.58)',
      screwLight: '#FFE394',
      screwMain: '#F0A422',
      screwDark: '#9A5B06',
      boxShell: '#FCEBCB',
      boxAccent: '#E49718',
      boxDeep: '#9B5E08'
    },
    sky: {
      id: 'sky',
      name: '晴空蓝',
      slot: 'square',
      slotGlyph: '□',
      plateTop: '#6CC2FF',
      plateMid: '#3A9CEB',
      plateBot: '#247FD1',
      plateEdge: '#155494',
      plateGlow: 'rgba(68, 168, 245, 0.55)',
      screwLight: '#9ED8FF',
      screwMain: '#389AE8',
      screwDark: '#145391',
      boxShell: '#D4ECFE',
      boxAccent: '#2F8FD9',
      boxDeep: '#16558F'
    },
    purple: {
      id: 'purple',
      name: '葡萄紫',
      slot: 'minus',
      slotGlyph: '—',
      plateTop: '#BC90FF',
      plateMid: '#9660EA',
      plateBot: '#7B46D1',
      plateEdge: '#522699',
      plateGlow: 'rgba(164, 110, 245, 0.55)',
      screwLight: '#D5BAFF',
      screwMain: '#955EE8',
      screwDark: '#512694',
      boxShell: '#E7DAFD',
      boxAccent: '#8650DA',
      boxDeep: '#502694'
    },
    peach: {
      id: 'peach',
      name: '蜜桃粉',
      slot: 'hex',
      slotGlyph: '◎',
      plateTop: '#FFA8CF',
      plateMid: '#F277AF',
      plateBot: '#DA5894',
      plateEdge: '#9E3165',
      plateGlow: 'rgba(248, 134, 186, 0.55)',
      screwLight: '#FFC4DF',
      screwMain: '#F072AB',
      screwDark: '#9B2E62',
      boxShell: '#FCDCEB',
      boxAccent: '#E366A0',
      boxDeep: '#9E3065'
    }
  },

  colorOrder: ['red', 'jade', 'amber', 'sky', 'purple', 'peach'],

  trophies: [
    {
      levelId: 1,
      id: 'cat',
      name: '招财琉璃福猫',
      subtitle: '第 1 关 · 暖阳招福',
      assetKey: 'trophy_cat',
      assetPath: 'assets/trophy_cat.jpg',
      accent: '#24BC95',
      desc: '翠玉与蜜桃双色渐透琉璃，金铃招福，新手必得首座潮玩盲盒。'
    },
    {
      levelId: 2,
      id: 'lion',
      name: '国潮琉璃醒狮',
      subtitle: '第 2 关 · 瑞狮呈祥',
      assetKey: 'trophy_lion',
      assetPath: 'assets/trophy_lion.jpg',
      accent: '#F04E5B',
      desc: '赤焰琥珀云卷狮鬃配松石云领，高能互锁拆板后的荣耀之作。'
    },
    {
      levelId: 3,
      id: 'panda',
      name: '竹韵琉璃胖达',
      subtitle: '第 3 关 · 破冰寻竹',
      assetKey: 'trophy_panda',
      assetPath: 'assets/trophy_panda.jpg',
      accent: '#3A9CEB',
      desc: '羊脂白玉琉璃配墨晶圆耳，怀抱冰透翡翠竹笋，破冰通关解锁。'
    },
    {
      levelId: 4,
      id: 'koi',
      name: '锦鲤琉璃摆件',
      subtitle: '第 4 关 · 跃浪化龙',
      assetKey: 'trophy_koi',
      assetPath: 'assets/trophy_koi.jpg',
      accent: '#F4A929',
      desc: '朱砂锦鲤凌空跃过晴蓝琉璃水浪，揭晓盲盒真色方可珍藏。'
    },
    {
      levelId: 5,
      id: 'dragon',
      name: '祥云琉璃小龙',
      subtitle: '第 5 关 · 抱珠腾云',
      assetKey: 'trophy_dragon',
      assetPath: 'assets/trophy_dragon.jpg',
      accent: '#9660EA',
      desc: '青岚碧玉与金辉双色盘龙抱珠，工坊大师终极十层镇馆之宝。'
    }
  ],

  assets: {
    bg_studio: 'assets/bg_studio.jpg',
    trophy_cat: 'assets/trophy_cat.jpg',
    trophy_lion: 'assets/trophy_lion.jpg',
    trophy_panda: 'assets/trophy_panda.jpg',
    trophy_koi: 'assets/trophy_koi.jpg',
    trophy_dragon: 'assets/trophy_dragon.jpg'
  },

  propsMeta: [
    { id: 'addHole', name: '扩孔器', short: '+1 备用孔', desc: '本关永久增加 1 个黄铜备用孔（最多 7 孔）' },
    { id: 'hammer', name: '琉璃锤', short: '砸碎挡板', desc: '选定任意琉璃板一锤震碎，瞬间释放下层螺丝' },
    { id: 'magnet', name: '磁吸清槽', short: '吸走 3 颗', desc: '强力吸走最多 3 颗备用孔螺丝入临时礼盒腾空位' },
    { id: 'extraBox', name: '加急盒位', short: '开第 3 盒', desc: '本关立即解锁顶部第 3 个彩色磁吸收纳盒' }
  ],

  storageKeys: {
    profile: 'liuli_screw_profile_v1',
    savedRun: 'liuli_screw_saved_run_v1',
    leaderboard: 'liuli_screw_leaderboard_v1'
  }
};

__exp.GAME_CONFIG = GAME_CONFIG;
},
"core/rng.js": function(__exp, __req) {
// 确定性伪随机数与 LIULI-XXXXXX 同关挑战码工具

function createRng(seed) {
  let state = (Number(seed) >>> 0) || 0x9e3779b9;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function shuffleWithRng(arr, rng) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function encodeChallengeCode(seedNum) {
  let val = (Number(seedNum) >>> 0) % (32 ** 6);
  let out = '';
  for (let i = 0; i < 6; i++) {
    out = CODE_ALPHABET[val % 32] + out;
    val = Math.floor(val / 32);
  }
  return `LIULI-${out}`;
}

function decodeChallengeCode(codeStr) {
  if (!codeStr || typeof codeStr !== 'string') return null;
  const cleaned = codeStr.trim().toUpperCase().replace(/^LIULI-/, '');
  if (cleaned.length !== 6) return null;
  let val = 0;
  for (let i = 0; i < 6; i++) {
    const idx = CODE_ALPHABET.indexOf(cleaned[i]);
    if (idx < 0) return null;
    val = val * 32 + idx;
  }
  return val >>> 0;
}

function getDailyChallengeInfo(date = new Date()) {
  const dateKey = getLocalDateKey(date);
  const seed = hashString(`LIULI_DAILY_${dateKey}`) % (32 ** 6);
  return {
    dateKey,
    seed,
    code: encodeChallengeCode(seed),
    label: `${dateKey.slice(0, 4)}.${dateKey.slice(4, 6)}.${dateKey.slice(6, 8)}`
  };
}

__exp.createRng = createRng;
__exp.hashString = hashString;
__exp.shuffleWithRng = shuffleWithRng;
__exp.getLocalDateKey = getLocalDateKey;
__exp.encodeChallengeCode = encodeChallengeCode;
__exp.decodeChallengeCode = decodeChallengeCode;
__exp.getDailyChallengeInfo = getDailyChallengeInfo;
},
"core/gameEngine.js": function(__exp, __req) {
// 核心游戏状态机：拧螺丝、540°拔出飞行、3消合盖退场、80ms 磁吸自动回流、冰封/盲盒螺、4大道具、复活、无损存档

const { GAME_CONFIG } = __req("config/iosGameConfig.js");
const { createDailyLevel, createLevel } = __req("core/levelDesigns.js");
const { transformPolygonToWorld } = __req("core/geometry.js");
const { attachHoleLocalCoords, createPlateEntity, findTopmostPlateAtPoint, recomputeOcclusion, shatterPlateToShards, stepPhysics, updatePlateAttachment } = __req("core/physicsEngine.js");
const { computeLayout } = __req("render/uiLayout.js");

let nextUid = 1;
function uid(prefix) {
  nextUid += 1;
  return `${prefix}_${nextUid}`;
}

class GameEngine {
  constructor(options = {}) {
    this.onEvent = options.onEvent || (() => {});
    this.safeTop = options.safeTop || 14;
    this.safeBottom = options.safeBottom || 0;
    this.resetEmpty();
  }

  resetEmpty() {
    this.level = null;
    this.plates = [];
    this.screws = [];
    this.shards = [];
    this.activeBoxes = [];
    this.boxQueue = [];
    this.completedBoxes = 0;
    this.maxBoxes = GAME_CONFIG.rules.initialMaxBoxes;
    this.maxSpares = GAME_CONFIG.rules.initialMaxSpares;
    this.spareSlots = [];
    this.magnetHold = [];
    this.pendingReflows = [];
    this.flyingScrews = [];
    this.particles = [];
    this.floatingTexts = [];
    this.hammerAnim = null;
    this.hammerMode = false;
    this.combo = 0;
    this.maxCombo = 0;
    this.score = 0;
    this.moves = 0;
    this.elapsedSec = 0;
    this.reviveUsed = 0;
    this.status = 'IDLE'; // 'IDLE' | 'PLAYING' | 'VICTORY' | 'FAIL'
    this.toast = null;
    this.spareWarnFlash = 0;
    this.failCheckGrace = 0;
    this.tutorialScrewId = null;
    this.props = { ...GAME_CONFIG.rules.initialFreeProps };
  }

  startLevel(levelSpecOrId, extraProps = null) {
    let levelObj = null;
    if (typeof levelSpecOrId === 'object' && levelSpecOrId !== null && levelSpecOrId.plates) {
      levelObj = levelSpecOrId;
    } else if (levelSpecOrId === 'daily') {
      levelObj = createDailyLevel();
    } else {
      levelObj = createLevel(Number(levelSpecOrId) || 1);
    }

    this.resetEmpty();
    this.level = levelObj;
    this.plates = levelObj.plates;
    this.screws = levelObj.screws;
    this.boxQueue = levelObj.boxQueue.slice();
    this.maxBoxes = GAME_CONFIG.rules.initialMaxBoxes;
    this.maxSpares = GAME_CONFIG.rules.initialMaxSpares;
    this.spareSlots = new Array(this.maxSpares).fill(null);
    this.props = {
      addHole: GAME_CONFIG.rules.initialFreeProps.addHole + (extraProps?.addHole || 0),
      hammer: GAME_CONFIG.rules.initialFreeProps.hammer + (extraProps?.hammer || 0),
      magnet: GAME_CONFIG.rules.initialFreeProps.magnet + (extraProps?.magnet || 0),
      extraBox: GAME_CONFIG.rules.initialFreeProps.extraBox + (extraProps?.extraBox || 0)
    };

    this.activeBoxes = new Array(this.maxBoxes).fill(null);
    for (let i = 0; i < this.maxBoxes; i++) {
      this._spawnNextBoxIntoSlot(i, false);
    }

    recomputeOcclusion(this.plates, this.screws);
    this.status = 'PLAYING';
    this._refreshTutorialHint();
    this.onEvent('levelStart', { level: this.level });
    return this;
  }

  startDailyChallenge(customSeed = null, customCode = null, customLabel = null, extraProps = null) {
    const levelObj = createDailyLevel(customSeed, customCode, customLabel);
    return this.startLevel(levelObj, extraProps);
  }

  getLayout() {
    return computeLayout(this.safeTop, this.maxBoxes, this.maxSpares, this.safeBottom);
  }

  showToast(text, duration = 1.8) {
    this.toast = { text, timer: duration, maxTimer: duration };
  }

  _spawnNextBoxIntoSlot(slotIndex, animateEnter = true) {
    if (this.boxQueue.length === 0) {
      this.activeBoxes[slotIndex] = null;
      return null;
    }
    const color = this.boxQueue.shift();
    const box = {
      id: uid('box'),
      slotIndex,
      color,
      slots: [null, null, null],
      filledCount: 0,
      reservedCount: 0,
      state: animateEnter ? 'entering' : 'open',
      animT: 0,
      lidProgress: 0
    };
    this.activeBoxes[slotIndex] = box;
    if (!animateEnter) {
      this._scheduleMagneticReflowForBox(slotIndex);
    }
    return box;
  }

  _findOpenBoxForColor(color) {
    for (let i = 0; i < this.activeBoxes.length; i++) {
      const box = this.activeBoxes[i];
      if (!box) continue;
      if (box.state !== 'open' && box.state !== 'entering') continue;
      if (box.color === color && box.reservedCount < GAME_CONFIG.rules.boxCapacity) {
        return { box, slotIndex: i, cellIndex: box.reservedCount };
      }
    }
    return null;
  }

  _findEmptySpareIndex() {
    for (let i = 0; i < this.spareSlots.length; i++) {
      if (this.spareSlots[i] === null) return i;
    }
    return -1;
  }

  _scheduleMagneticReflowForBox(slotIndex) {
    const box = this.activeBoxes[slotIndex];
    if (!box || box.state !== 'open') return 0;

    let scheduled = 0;
    const intervalSec = GAME_CONFIG.rules.reflowIntervalMs / 1000; // 0.08s

    // 1. 优先从临时磁吸礼盒 (magnetHold) 自动回流（跳过仍在飞入礼盒中的 incoming 螺丝，杜绝克隆飞行）
    for (let i = this.magnetHold.length - 1; i >= 0; i--) {
      if (box.reservedCount >= GAME_CONFIG.rules.boxCapacity) break;
      const item = this.magnetHold[i];
      if (item.incoming || item.color !== box.color) continue;
      this.magnetHold.splice(i, 1);
      const cellIndex = box.reservedCount;
      box.reservedCount += 1;
      this.pendingReflows.push({
        source: 'magnetHold',
        screwId: item.screwId,
        color: item.color,
        boxSlotIndex: slotIndex,
        boxId: box.id,
        cellIndex,
        delay: scheduled * intervalSec,
        stepIndex: scheduled
      });
      scheduled += 1;
    }

    // 2. 再从备用黄铜螺孔依次按 80ms 间隔磁吸回流
    for (let i = 0; i < this.spareSlots.length; i++) {
      if (box.reservedCount >= GAME_CONFIG.rules.boxCapacity) break;
      const slot = this.spareSlots[i];
      if (!slot || slot.reserved || slot.incoming) continue;
      if (slot.color !== box.color) continue;

      slot.reserved = true;
      const cellIndex = box.reservedCount;
      box.reservedCount += 1;
      this.pendingReflows.push({
        source: 'spare',
        spareIndex: i,
        screwId: slot.screwId,
        color: slot.color,
        boxSlotIndex: slotIndex,
        boxId: box.id,
        cellIndex,
        delay: scheduled * intervalSec,
        stepIndex: scheduled
      });
      scheduled += 1;
    }

    return scheduled;
  }

  _scheduleAllOpenBoxesReflow() {
    let total = 0;
    for (let i = 0; i < this.activeBoxes.length; i++) {
      const box = this.activeBoxes[i];
      if (box && box.state === 'open') {
        total += this._scheduleMagneticReflowForBox(i);
      }
    }
    return total;
  }

  _refreshTutorialHint() {
    if (!this.level || this.level.id !== 1 || this.moves > 0) {
      this.tutorialScrewId = null;
      return;
    }
    const openColors = new Set(
      this.activeBoxes.filter((b) => b && b.state === 'open').map((b) => b.color)
    );
    const exposed = this.screws.filter(
      (s) => s.status === 'board' && !s.blocked && s.iceLayers === 0
    );
    exposed.sort((a, b) => b.layer - a.layer);
    const match = exposed.find((s) => openColors.has(s.color)) || exposed[0];
    this.tutorialScrewId = match ? match.id : null;
  }

  _spawnParticles(x, y, color, count = 12, kind = 'star') {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = kind === 'ice' ? 75 + Math.random() * 115 : 55 + Math.random() * 135;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - (kind === 'star' ? 50 : 30),
        size: kind === 'star' ? 4 + Math.random() * 4 : 3 + Math.random() * 4,
        color,
        kind,
        alpha: 1,
        life: 0.48 + Math.random() * 0.36,
        maxLife: 0.84,
        rot: Math.random() * Math.PI * 2,
        omega: (Math.random() - 0.5) * 10
      });
    }
  }

  _spawnFloatingText(x, y, text, color = '#9A5B06') {
    this.floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 0.85,
      maxLife: 0.85
    });
  }

  isTransitionBusy() {
    if (this.flyingScrews.length > 0 || this.pendingReflows.length > 0) return true;
    if (this.failCheckGrace > 0) return true;
    for (let i = 0; i < this.activeBoxes.length; i++) {
      const b = this.activeBoxes[i];
      if (b && b.state !== 'open') return true;
    }
    for (let i = 0; i < this.plates.length; i++) {
      if (this.plates[i].state === 'hinged' && !this.plates[i].settled) return true;
    }
    return false;
  }

  isAnimating() {
    if (this.isTransitionBusy()) return true;
    if (this.shards.length > 0 || this.hammerAnim !== null) return true;
    for (let i = 0; i < this.plates.length; i++) {
      if (this.plates[i].state === 'falling') return true;
    }
    return false;
  }

  // 查询场上是否有可直接匹配当前开启盒子的螺丝
  getExposedBoardScrews() {
    return this.screws.filter((s) => s.status === 'board' && !s.blocked && s.iceLayers === 0);
  }

  hasAnyMatchingExposedScrew() {
    const openColors = new Set();
    for (let i = 0; i < this.activeBoxes.length; i++) {
      const b = this.activeBoxes[i];
      if (b && (b.state === 'open' || b.state === 'entering') && b.reservedCount < 3) {
        openColors.add(b.color);
      }
    }
    for (let i = 0; i < this.screws.length; i++) {
      const s = this.screws[i];
      if (s.status === 'board' && !s.blocked && s.iceLayers === 0 && openColors.has(s.color)) {
        return true;
      }
    }
    return false;
  }

  tapBoardAt(wx, wy) {
    if (this.status !== 'PLAYING') {
      return { ok: false, reason: 'not_playing' };
    }

    // 琉璃锤选板模式：点击任意活跃琉璃板一锤震碎
    if (this.hammerMode) {
      const plate = findTopmostPlateAtPoint(this.plates, wx, wy);
      if (!plate) {
        this.showToast('请点击任意一块彩色琉璃板', 1.2);
        return { ok: false, reason: 'no_plate' };
      }
      return this.shatterPlateById(plate.id, wx, wy);
    }

    // 正常点击拧螺丝：优先寻找点击半径内未遮挡的最高层螺丝
    const hitR = GAME_CONFIG.rules.screwHitRadius;
    const hitR2 = hitR * hitR;
    let bestUnblocked = null;
    let bestUnblockedDist = Infinity;
    let bestBlocked = null;
    let bestBlockedDist = Infinity;

    for (let i = 0; i < this.screws.length; i++) {
      const s = this.screws[i];
      if (s.status !== 'board') continue;
      const dx = wx - s.x;
      const dy = wy - s.y;
      const d2 = dx * dx + dy * dy;
      if (d2 > hitR2) continue;

      if (!s.blocked) {
        // 优先命中离指尖最近的未遮挡螺丝（仅在距离几乎相同时按更高层打破平局，绝不让 22px 外的邻居抢走直击点击！）
        const dist = Math.sqrt(d2);
        if (
          !bestUnblocked ||
          dist < bestUnblockedDist - 2.5 ||
          (Math.abs(dist - bestUnblockedDist) <= 2.5 && s.layer > bestUnblocked.layer)
        ) {
          bestUnblocked = s;
          bestUnblockedDist = dist;
        }
      } else {
        const dist = Math.sqrt(d2);
        if (
          !bestBlocked ||
          dist < bestBlockedDist - 2.5 ||
          (Math.abs(dist - bestBlockedDist) <= 2.5 && s.layer > bestBlocked.layer)
        ) {
          bestBlocked = s;
          bestBlockedDist = dist;
        }
      }
    }

    const target = bestUnblocked || bestBlocked;
    if (!target) {
      return { ok: false, reason: 'miss' };
    }

    if (target.blocked) {
      const blocker = this.plates.find((p) => p.id === target.blockingPlateId);
      if (blocker) {
        blocker.bumpFlash = 1.0;
        blocker.bumpPhase = 0;
      }
      this.onEvent('blockedTap', { screw: target, blocker });
      this.showToast('被上层琉璃板挡住啦，先拆上面的螺丝！', 1.35);
      return { ok: false, reason: 'blocked', blockingPlateId: target.blockingPlateId };
    }

    if (target.iceLayers > 0) {
      target.iceCrackAnim = 1.0;
      this.onEvent('iceBlocked', { screw: target });
      this.showToast(`冰封螺丝！再拧掉 ${target.iceLayers} 颗其他螺丝破冰`, 1.45);
      return { ok: false, reason: 'frozen', iceLayers: target.iceLayers };
    }

    return this.unscrewById(target.id);
  }

  shatterPlateById(plateId, tapX = null, tapY = null) {
    if (this.status !== 'PLAYING') return { ok: false, reason: 'not_playing' };
    const plate = this.plates.find((p) => p.id === plateId);
    if (!plate || (plate.state !== 'fixed' && plate.state !== 'hinged')) {
      return { ok: false, reason: 'invalid_plate' };
    }
    if (this.props.hammer <= 0) {
      this.hammerMode = false;
      return { ok: false, reason: 'no_prop', needAd: true };
    }

    this.props.hammer -= 1;
    this.hammerMode = false;

    const hx = tapX !== null ? tapX : plate.x;
    const hy = tapY !== null ? tapY : plate.y;
    this.hammerAnim = { x: hx, y: hy, elapsed: 0, duration: 0.36, plateId: plate.id };

    // 生成 24+ 块半透明彩色琉璃碎片四散飞溅
    const newShards = shatterPlateToShards(plate);
    this.shards.push(...newShards);

    // 该板自身尚未拧出的螺丝原地留驻工坊底板孔位（保持颜色 3 倍数绝对守恒，绝不卡死！）
    for (let i = 0; i < this.screws.length; i++) {
      const s = this.screws[i];
      if (s.plateId === plate.id && s.status === 'board') {
        s.plateId = null;
      }
    }

    const revealed = recomputeOcclusion(this.plates, this.screws);
    for (let i = 0; i < revealed.length; i++) {
      this._spawnParticles(revealed[i].x, revealed[i].y, '#FFD166', 10, 'star');
      this.onEvent('mysteryReveal', { screw: revealed[i] });
    }

    // 碎板后若场上没有摆动中的板且仅剩冰封螺丝暴露，立即防死锁破冰
    if (!this.plates.some((p) => p.state === 'hinged' && !p.settled)) {
      this._ensureIceNotDeadlocked();
    }

    const col = GAME_CONFIG.colors[plate.color]?.plateTop || '#FFD166';
    this._spawnParticles(hx, hy, col, 16, 'star');
    this._spawnFloatingText(hx, hy - 18, '琉璃碎板！', '#B56E0C');
    this.onEvent('hammerShatter', { plate, shardCount: newShards.length });
    this._refreshTutorialHint();
    return { ok: true, action: 'shatter', plateId: plate.id, shardCount: newShards.length };
  }

  unscrewById(screwId) {
    if (this.status !== 'PLAYING') return { ok: false, reason: 'not_playing' };
    const screw = this.screws.find((s) => s.id === screwId);
    if (!screw || screw.status !== 'board') return { ok: false, reason: 'invalid_screw' };
    if (screw.blocked) return { ok: false, reason: 'blocked', blockingPlateId: screw.blockingPlateId };
    if (screw.iceLayers > 0) return { ok: false, reason: 'frozen', iceLayers: screw.iceLayers };

    const layout = this.getLayout();
    const boxMatch = this._findOpenBoxForColor(screw.color);
    let spareIndex = -1;

    if (!boxMatch) {
      spareIndex = this._findEmptySpareIndex();
      if (spareIndex < 0) {
        // 备用孔已满且此螺丝无法装盒（若盒子正在切换、螺丝在飞或单钉板仍在摆动，绝不误判失败！）
        this.spareWarnFlash = 1.0;
        const busy = this.isTransitionBusy();
        if (!busy && this._scheduleAllOpenBoxesReflow() === 0 && !this.hasAnyMatchingExposedScrew()) {
          this.status = 'FAIL';
          this.hammerMode = false;
          this.onEvent('fail', { reason: 'spare_full_no_match' });
          return { ok: false, reason: 'no_space_fail' };
        }
        this.onEvent('spareFullWarn', { screw });
        this.showToast(
          busy ? '收纳盒正在切换中，请稍候片刻！' : '备用孔已满！优先拧顶部同色螺丝或使用道具',
          1.4
        );
        return { ok: false, reason: 'spare_full' };
      }
    }

    // 正式拧出螺丝
    const origPlateId = screw.plateId;
    screw.status = 'flying';
    screw.plateId = null;
    this.moves += 1;
    this.tutorialScrewId = null;

    // 1. 触发关联琉璃板物理状态变化（>=2固定 / ===1铰链摆动 / ===0微弹落体）
    let plateEvent = null;
    if (origPlateId) {
      const plate = this.plates.find((p) => p.id === origPlateId);
      if (plate) {
        plateEvent = updatePlateAttachment(plate, this.screws);
        if (plateEvent?.type === 'hinge') {
          this.failCheckGrace = Math.max(this.failCheckGrace, 0.65);
          this.onEvent('plateHinge', { plate });
        } else if (plateEvent?.type === 'drop') {
          const pCol = GAME_CONFIG.colors[plate.color]?.plateTop || '#FFFFFF';
          this._spawnParticles(plate.x, plate.y, pCol, 14, 'star');
          this.onEvent('plateDrop', { plate });
        }
      }
    }

    // 2. 冰封螺丝破冰计数（场上已露出的其他冰封螺丝各减 1 层冰壳）
    this._tickFrozenScrews(screw.id);

    // 3. 实时刷新遮挡（若有盲盒问号螺露出，立刻揭晓真色！）
    const revealed = recomputeOcclusion(this.plates, this.screws);
    for (let i = 0; i < revealed.length; i++) {
      this._spawnParticles(revealed[i].x, revealed[i].y, '#FFD166', 10, 'star');
      this.onEvent('mysteryReveal', { screw: revealed[i] });
    }

    // 防死锁保护：仅在无单钉板正在摆动时才判定是否仅剩冰封螺（摆动中的板待稳定后由 step 统一检测）
    if (!this.plates.some((p) => p.state === 'hinged' && !p.settled)) {
      this._ensureIceNotDeadlocked();
    }

    // 4. 创建 540° 自转拔出 + 贝塞尔弧线飞行动画
    if (boxMatch) {
      boxMatch.box.reservedCount += 1;
      const dest = layout.boxCellCenters[boxMatch.slotIndex][boxMatch.cellIndex];
      const ctrlX = (screw.x + dest.x) * 0.5 + (screw.x < dest.x ? -28 : 28);
      const ctrlY = Math.min(screw.y, dest.y) - 68;
      this.combo += 1;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;
      this.score += 100 * Math.min(this.combo, 8);

      this.flyingScrews.push({
        id: uid('fly'),
        screwId: screw.id,
        color: screw.color,
        kind: 'direct',
        startX: screw.x,
        startY: screw.y,
        ctrlX,
        ctrlY,
        endX: dest.x,
        endY: dest.y,
        elapsed: 0,
        unscrewDuration: 0.11,
        flightDuration: 0.25,
        targetBoxSlot: boxMatch.slotIndex,
        targetBoxId: boxMatch.box.id,
        targetBoxCell: boxMatch.cellIndex,
        targetSpareIndex: -1
      });
      if (this.combo >= 2) {
        this._spawnFloatingText(screw.x, screw.y - 16, `COMBO ×${this.combo}`, '#D96B14');
      }
      this.onEvent('unscrew', { screw, directMatch: true, combo: this.combo, plateEvent });
    } else {
      this.combo = 0;
      this.spareSlots[spareIndex] = {
        screwId: screw.id,
        color: screw.color,
        reserved: false,
        incoming: true
      };
      const dest = layout.spareCenters[spareIndex];
      const ctrlX = (screw.x + dest.x) * 0.5;
      const ctrlY = Math.min(screw.y, dest.y) - 42;
      this.flyingScrews.push({
        id: uid('fly'),
        screwId: screw.id,
        color: screw.color,
        kind: 'spare',
        startX: screw.x,
        startY: screw.y,
        ctrlX,
        ctrlY,
        endX: dest.x,
        endY: dest.y,
        elapsed: 0,
        unscrewDuration: 0.11,
        flightDuration: 0.22,
        targetBoxSlot: -1,
        targetBoxId: null,
        targetBoxCell: -1,
        targetSpareIndex: spareIndex
      });
      this.onEvent('unscrew', { screw, directMatch: false, combo: 0, plateEvent });
    }

    return {
      ok: true,
      screwId: screw.id,
      directMatch: Boolean(boxMatch),
      spareIndex,
      plateEvent
    };
  }

  _tickFrozenScrews(excludeScrewId) {
    for (let i = 0; i < this.screws.length; i++) {
      const s = this.screws[i];
      if (s.id === excludeScrewId || s.status !== 'board') continue;
      if (s.iceLayers > 0 && !s.blocked) {
        s.iceLayers -= 1;
        s.iceCrackAnim = 1.0;
        if (s.iceLayers === 0) {
          this._spawnParticles(s.x, s.y, '#9CE8FF', 14, 'ice');
          this._spawnFloatingText(s.x, s.y - 16, '破冰解锁！', '#1A78B8');
          this.onEvent('iceShatter', { screw: s });
        } else {
          this._spawnParticles(s.x, s.y, '#D4F5FF', 6, 'ice');
          this.onEvent('iceCrack', { screw: s });
        }
      }
    }
  }

  _ensureIceNotDeadlocked() {
    let anyBoard = false;
    let anyPlayable = false;
    const exposedFrozen = [];
    for (let i = 0; i < this.screws.length; i++) {
      const s = this.screws[i];
      if (s.status !== 'board') continue;
      anyBoard = true;
      if (!s.blocked) {
        if (s.iceLayers === 0) anyPlayable = true;
        else exposedFrozen.push(s);
      }
    }
    if (anyBoard && !anyPlayable && exposedFrozen.length > 0) {
      for (const s of exposedFrozen) {
        s.iceLayers = 0;
        s.iceCrackAnim = 1.0;
        this._spawnParticles(s.x, s.y, '#9CE8FF', 12, 'ice');
      }
    }
  }

  useProp(propId) {
    if (this.status !== 'PLAYING') return { ok: false, reason: 'not_playing' };

    if (propId === 'hammer' && this.hammerMode) {
      this.hammerMode = false;
      this.showToast('已取消琉璃锤瞄准', 1.0);
      return { ok: true, action: 'cancel_hammer' };
    }

    // 先校验上限与适用前提，严禁对已达上限或当前不可用的道具弹出无效激励广告！
    if (propId === 'addHole') {
      if (this.maxSpares >= GAME_CONFIG.rules.maxAllowedSpares) {
        this.showToast(`备用孔已达上限 ${this.maxSpares} 孔！`, 1.3);
        return { ok: false, reason: 'max_spares' };
      }
      if ((this.props.addHole || 0) <= 0) {
        return { ok: false, reason: 'empty', needAd: true, propId };
      }
      this.props.addHole -= 1;
      this.maxSpares += 1;
      this.spareSlots.push(null);
      const nextLayout = this.getLayout();
      for (let i = 0; i < this.flyingScrews.length; i++) {
        const f = this.flyingScrews[i];
        if (f.kind === 'spare' && f.targetSpareIndex >= 0 && nextLayout.spareCenters[f.targetSpareIndex]) {
          f.endX = nextLayout.spareCenters[f.targetSpareIndex].x;
          f.endY = nextLayout.spareCenters[f.targetSpareIndex].y;
        }
      }
      this.showToast(`扩孔成功！当前 ${this.maxSpares} 个黄铜备用孔`, 1.4);
      this.onEvent('propAddHole', { maxSpares: this.maxSpares });
      return { ok: true, action: 'addHole', maxSpares: this.maxSpares };
    }

    if (propId === 'hammer') {
      const activePlates = this.plates.filter((p) => p.state === 'fixed' || p.state === 'hinged');
      if (activePlates.length === 0) {
        this.showToast('场上已无琉璃板可砸！', 1.2);
        return { ok: false, reason: 'no_active_plates' };
      }
      if ((this.props.hammer || 0) <= 0) {
        return { ok: false, reason: 'empty', needAd: true, propId };
      }
      this.hammerMode = true;
      this.onEvent('hammerAim', {});
      return { ok: true, action: 'hammer_aim' };
    }

    if (propId === 'magnet') {
      const occupiedIndices = [];
      for (let i = 0; i < this.spareSlots.length; i++) {
        const s = this.spareSlots[i];
        if (s && !s.reserved && !s.incoming) {
          occupiedIndices.push(i);
        }
      }
      if (occupiedIndices.length === 0) {
        this.showToast('备用孔里还没有螺丝可吸哦！', 1.3);
        return { ok: false, reason: 'no_spares' };
      }
      if ((this.props.magnet || 0) <= 0) {
        return { ok: false, reason: 'empty', needAd: true, propId };
      }
      this.props.magnet -= 1;
      const layout = this.getLayout();
      const pulled = occupiedIndices.slice(0, 3);
      for (let k = 0; k < pulled.length; k++) {
        const idx = pulled[k];
        const slot = this.spareSlots[idx];
        this.spareSlots[idx] = null;
        const src = layout.spareCenters[idx];
        const screwObj = this.screws.find((s) => s.id === slot.screwId);
        if (screwObj) screwObj.status = 'magnetHold';
        // incoming: true 保证飞入临时礼盒落地后才触发回流，避免双份克隆飞行
        this.magnetHold.push({ screwId: slot.screwId, color: slot.color, incoming: true });
        this.flyingScrews.push({
          id: uid('mag'),
          screwId: slot.screwId,
          color: slot.color,
          kind: 'magnetPack',
          startX: src.x,
          startY: src.y,
          ctrlX: (src.x + layout.magnetHoldPoint.x) * 0.5,
          ctrlY: src.y - 54,
          endX: layout.magnetHoldPoint.x,
          endY: layout.magnetHoldPoint.y,
          elapsed: 0,
          unscrewDuration: 0,
          flightDuration: 0.24 + k * 0.05,
          targetBoxSlot: -1,
          targetBoxId: null,
          targetBoxCell: -1,
          targetSpareIndex: -1
        });
      }
      this.showToast(`磁吸清槽！已打包 ${pulled.length} 颗入临时礼盒`, 1.5);
      this.onEvent('propMagnet', { count: pulled.length });
      return { ok: true, action: 'magnet', count: pulled.length };
    }

    if (propId === 'extraBox') {
      if (this.maxBoxes >= GAME_CONFIG.rules.expandedMaxBoxes) {
        this.showToast('已开启全部 3 个磁吸收纳盒位！', 1.3);
        return { ok: false, reason: 'max_boxes' };
      }
      if (this.boxQueue.length === 0) {
        this.showToast('剩余盒子不足，无需开启第 3 盒位！', 1.3);
        return { ok: false, reason: 'no_more_boxes' };
      }
      if ((this.props.extraBox || 0) <= 0) {
        return { ok: false, reason: 'empty', needAd: true, propId };
      }
      this.props.extraBox -= 1;
      this.maxBoxes = GAME_CONFIG.rules.expandedMaxBoxes;
      this.activeBoxes.push(null);
      const nextLayout = this.getLayout();
      for (let i = 0; i < this.flyingScrews.length; i++) {
        const f = this.flyingScrews[i];
        if (
          (f.kind === 'direct' || f.kind === 'reflow') &&
          f.targetBoxSlot >= 0 &&
          nextLayout.boxCellCenters[f.targetBoxSlot]?.[f.targetBoxCell]
        ) {
          const dest = nextLayout.boxCellCenters[f.targetBoxSlot][f.targetBoxCell];
          f.endX = dest.x;
          f.endY = dest.y;
        }
      }
      this._spawnNextBoxIntoSlot(2, true);
      this.showToast('加急盒位已开启！第 3 盒磁吸上线', 1.5);
      this.onEvent('propExtraBox', { maxBoxes: this.maxBoxes });
      return { ok: true, action: 'extraBox', maxBoxes: this.maxBoxes };
    }

    return { ok: false, reason: 'unknown_prop' };
  }

  grantProp(propId, amount = 1) {
    if (this.props[propId] === undefined) return;
    this.props[propId] += amount;
    this.onEvent('propGranted', { propId, amount, count: this.props[propId] });
  }

  revive() {
    if (this.status !== 'FAIL') return { ok: false, reason: 'not_failed' };
    this.reviveUsed += 1;

    // 免费复活：清 3 孔入临时礼盒（保持守恒）+ 扩 1 孔
    let cleared = 0;
    for (let i = 0; i < this.spareSlots.length && cleared < 3; i++) {
      const slot = this.spareSlots[i];
      if (slot && !slot.reserved && !slot.incoming) {
        this.spareSlots[i] = null;
        const screwObj = this.screws.find((s) => s.id === slot.screwId);
        if (screwObj) screwObj.status = 'magnetHold';
        this.magnetHold.push({ screwId: slot.screwId, color: slot.color, incoming: false });
        cleared += 1;
      }
    }

    const prevSpares = this.maxSpares;
    if (this.maxSpares < GAME_CONFIG.rules.reviveMaxSparesCap) {
      this.maxSpares += 1;
      this.spareSlots.push(null);
    }

    this.status = 'PLAYING';
    this.failCheckGrace = 0.5;
    this._scheduleAllOpenBoxesReflow();
    const expandText = this.maxSpares > prevSpares ? `并扩容至 ${this.maxSpares} 孔` : `（当前已达 ${this.maxSpares} 孔上限）`;
    this.showToast(`复活续命成功！清 ${cleared} 孔${expandText}`, 1.8);
    this.onEvent('revive', { cleared, maxSpares: this.maxSpares });
    return { ok: true, cleared, maxSpares: this.maxSpares };
  }

  step(dt) {
    if (this.status === 'IDLE') return;
    const clampedDt = Math.min(Math.max(dt, 0), 0.08);

    if (this.status === 'PLAYING') {
      this.elapsedSec += clampedDt;
    }

    if (this.toast) {
      this.toast.timer -= clampedDt;
      if (this.toast.timer <= 0) this.toast = null;
    }
    if (this.spareWarnFlash > 0) {
      this.spareWarnFlash = Math.max(0, this.spareWarnFlash - clampedDt * 2.5);
    }
    if (this.failCheckGrace > 0) {
      this.failCheckGrace = Math.max(0, this.failCheckGrace - clampedDt);
    }
    if (this.hammerAnim) {
      this.hammerAnim.elapsed += clampedDt;
      if (this.hammerAnim.elapsed >= this.hammerAnim.duration) {
        this.hammerAnim = null;
      }
    }

    // 1. 更新螺丝解冻与盲盒揭晓微动效
    for (let i = 0; i < this.screws.length; i++) {
      const s = this.screws[i];
      if (s.revealAnim > 0) s.revealAnim = Math.max(0, s.revealAnim - clampedDt * 2.4);
      if (s.iceCrackAnim > 0) s.iceCrackAnim = Math.max(0, s.iceCrackAnim - clampedDt * 3.0);
    }

    // 2. 推进 2D 物理引擎（单钉铰链摆动、0 钉自由落体、碎玻璃碎片、实时遮挡）
    const revealed = stepPhysics(this.plates, this.screws, this.shards, clampedDt);
    for (let i = 0; i < revealed.length; i++) {
      this._spawnParticles(revealed[i].x, revealed[i].y, '#FFD166', 10, 'star');
      this.onEvent('mysteryReveal', { screw: revealed[i] });
    }
    // 单钉板全部稳定后，检测是否仅剩冰封螺丝暴露，杜绝软锁
    if (
      this.status === 'PLAYING' &&
      !this.plates.some((p) => p.state === 'hinged' && !p.settled)
    ) {
      this._ensureIceNotDeadlocked();
    }

    // 3. 推进磁吸回流调度队列（按先后顺序每 80ms 发射 1 颗带流光的螺丝）
    const layout = this.getLayout();
    const readyReflows = [];
    for (let i = 0; i < this.pendingReflows.length; ) {
      const job = this.pendingReflows[i];
      job.delay -= clampedDt;
      if (job.delay <= 0) {
        this.pendingReflows.splice(i, 1);
        readyReflows.push(job);
      } else {
        i += 1;
      }
    }
    for (let r = 0; r < readyReflows.length; r++) {
      const job = readyReflows[r];
      const box = this.activeBoxes[job.boxSlotIndex];
      const screwObj = this.screws.find((s) => s.id === job.screwId);
      if (!box || box.id !== job.boxId) {
        // 盒子已被替换时：必须同时清理原 spareSlot 并安全回退到 magnetHold，绝不重复占位！
        if (job.source === 'spare' && this.spareSlots[job.spareIndex]?.screwId === job.screwId) {
          this.spareSlots[job.spareIndex] = null;
        }
        if (screwObj) screwObj.status = 'magnetHold';
        this.magnetHold.push({ screwId: job.screwId, color: job.color, incoming: false });
        this._scheduleAllOpenBoxesReflow();
        continue;
      }
      let startPt = layout.magnetHoldPoint;
      if (job.source === 'spare') {
        startPt = layout.spareCenters[job.spareIndex] || layout.magnetHoldPoint;
        if (this.spareSlots[job.spareIndex]?.screwId === job.screwId) {
          this.spareSlots[job.spareIndex] = null;
        }
      }
      const dest = layout.boxCellCenters[job.boxSlotIndex][job.cellIndex];
      if (screwObj) screwObj.status = 'flying';

      this.combo += 1;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;
      this.score += 120 * Math.min(this.combo, 8);

      this.flyingScrews.push({
        id: uid('reflow'),
        screwId: job.screwId,
        color: job.color,
        kind: 'reflow',
        startX: startPt.x,
        startY: startPt.y,
        ctrlX: (startPt.x + dest.x) * 0.5 + (job.stepIndex % 2 === 0 ? -36 : 36),
        ctrlY: (startPt.y + dest.y) * 0.5 - 32,
        endX: dest.x,
        endY: dest.y,
        elapsed: 0,
        unscrewDuration: 0,
        flightDuration: 0.24,
        targetBoxSlot: job.boxSlotIndex,
        targetBoxId: box.id,
        targetBoxCell: job.cellIndex,
        targetSpareIndex: -1
      });
      this.onEvent('reflowLaunch', {
        screwId: job.screwId,
        color: job.color,
        stepIndex: job.stepIndex,
        combo: this.combo
      });
    }

    // 4. 推进飞行中的螺丝并处理落地装盒 / 落入备用孔
    for (let i = this.flyingScrews.length - 1; i >= 0; i--) {
      const f = this.flyingScrews[i];
      f.elapsed += clampedDt;
      const totalDur = f.unscrewDuration + f.flightDuration;
      if (f.elapsed >= totalDur) {
        this.flyingScrews.splice(i, 1);
        this._handleFlightLanded(f, layout);
      }
    }

    // 5. 推进顶部收纳盒状态动画（entering -> open -> closing -> exiting -> 新盒弹入）
    for (let i = 0; i < this.activeBoxes.length; i++) {
      const box = this.activeBoxes[i];
      if (!box) continue;
      if (box.state === 'entering') {
        box.animT += clampedDt / 0.22;
        if (box.animT >= 1) {
          box.animT = 1;
          box.state = 'open';
          this.onEvent('boxEnter', { box, slotIndex: i });
          // 新盒弹入瞬间，立刻扫描临时礼盒与备用孔触发 80ms 磁吸自动回流！
          this._scheduleMagneticReflowForBox(i);
        }
      } else if (box.state === 'closing') {
        box.animT += clampedDt / 0.22;
        box.lidProgress = Math.min(1, box.animT);
        if (box.animT >= 1) {
          box.state = 'exiting';
          box.animT = 0;
        }
      } else if (box.state === 'exiting') {
        box.animT += clampedDt / 0.22;
        if (box.animT >= 1) {
          this._spawnNextBoxIntoSlot(i, true);
        }
      }
    }

    // 6. 粒子与飘字更新
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.vy += 260 * clampedDt;
      p.x += p.vx * clampedDt;
      p.y += p.vy * clampedDt;
      p.rot += p.omega * clampedDt;
      p.life -= clampedDt;
      p.alpha = Math.max(0, p.life / p.maxLife);
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y -= 34 * clampedDt;
      ft.life -= clampedDt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }

    // 7. 胜负判定（严格不误判、不卡死）
    if (this.status === 'PLAYING') {
      this._checkWinOrFail();
    }
  }

  _handleFlightLanded(f, layout) {
    const screwObj = this.screws.find((s) => s.id === f.screwId);
    if (f.kind === 'magnetPack') {
      const held = this.magnetHold.find((m) => m.screwId === f.screwId);
      if (held) held.incoming = false;
      this._spawnParticles(f.endX, f.endY, '#FFD166', 6, 'star');
      this._scheduleAllOpenBoxesReflow();
      return;
    }

    if (f.kind === 'spare') {
      if (screwObj) screwObj.status = 'spare';
      const slot = this.spareSlots[f.targetSpareIndex];
      if (slot && slot.screwId === f.screwId) {
        slot.incoming = false;
      }
      // 万一落地瞬间同色新盒刚好打开，立即触发回流
      this._scheduleAllOpenBoxesReflow();
      return;
    }

    // direct 或 reflow 落入收纳盒
    const box = this.activeBoxes[f.targetBoxSlot];
    if (!box || box.id !== f.targetBoxId) {
      // 安全兜底：盒子若异常替换，绝不丢失螺丝，回收至临时礼盒保证严格守恒
      if (screwObj) screwObj.status = 'magnetHold';
      this.magnetHold.push({ screwId: f.screwId, color: f.color, incoming: false });
      this._scheduleAllOpenBoxesReflow();
      return;
    }
    if (screwObj) screwObj.status = 'box';

    box.slots[f.targetBoxCell] = f.screwId;
    box.filledCount += 1;
    const cellPt = layout.boxCellCenters[f.targetBoxSlot][f.targetBoxCell];
    this._spawnParticles(
      cellPt.x,
      cellPt.y,
      GAME_CONFIG.colors[f.color]?.plateTop || '#FFD166',
      6,
      'star'
    );

    if (box.filledCount >= GAME_CONFIG.rules.boxCapacity) {
      box.state = 'closing';
      box.animT = 0;
      box.lidProgress = 0;
      this.completedBoxes += 1;
      const bonus = 300 * Math.max(1, Math.min(this.combo, 6));
      this.score += bonus;
      const rect = layout.boxRects[f.targetBoxSlot];
      this._spawnParticles(rect.x + rect.w * 0.5, rect.y + rect.h * 0.45, '#FFD166', 18, 'star');
      this._spawnFloatingText(rect.x + rect.w * 0.5, rect.y + 10, `满盒 +${bonus}`, '#C8780A');
      this.onEvent('boxFull', { box, completedBoxes: this.completedBoxes, totalBoxes: this.level.totalBoxes });
    }
  }

  _checkWinOrFail() {
    // 全部盒子装满即胜利！
    if (this.completedBoxes >= this.level.totalBoxes && this.flyingScrews.length === 0) {
      this.status = 'VICTORY';
      this.hammerMode = false;
      this.onEvent('victory', this.getSummaryStats());
      return;
    }

    // 有飞行、回流或盒子切换动画进行中，或单钉板仍在摆动宽限期内，暂不判负
    if (this.isTransitionBusy()) return;

    // 若备用孔存在任何空位，则绝不会判负
    if (this._findEmptySpareIndex() >= 0) return;

    // 备用孔全满时，若仍有可回流的螺丝则继续回流
    if (this._scheduleAllOpenBoxesReflow() > 0) return;

    // 备用孔全满且场上没有任何可拧螺丝能匹配当前开启的盒子 -> 弹出免费复活/重来浮层
    if (!this.hasAnyMatchingExposedScrew()) {
      this.status = 'FAIL';
      this.hammerMode = false;
      this.onEvent('fail', { reason: 'spares_full_deadlock' });
    }
  }

  // 在静默隔离副本上结算所有飞行/切换中动画，绝不污染或瞬移正在游玩的实时引擎！
  _cloneForSilentSettle() {
    const clone = new GameEngine({ safeTop: this.safeTop, onEvent: () => {} });
    clone.level = {
      ...this.level,
      plates: [],
      screws: [],
      boxQueue: this.boxQueue.slice()
    };
    clone.plates = this.plates.map((p) => {
      const ent = createPlateEntity(p.shapeParams, p.index);
      ent.x = p.x;
      ent.y = p.y;
      ent.angle = p.angle;
      ent.vx = p.vx;
      ent.vy = p.vy;
      ent.omega = p.omega;
      ent.state = p.state;
      ent.pivotWorldX = p.pivotWorldX;
      ent.pivotWorldY = p.pivotWorldY;
      ent.pivotLocalX = p.pivotLocalX;
      ent.pivotLocalY = p.pivotLocalY;
      ent.hingeTimer = p.hingeTimer;
      ent.settled = p.settled;
      ent.holesLocal = p.holesLocal.map((h) => ({ ...h }));
      ent.worldPolygon = transformPolygonToWorld(ent.localPolygon, ent.x, ent.y, ent.angle);
      return ent;
    });
    clone.screws = this.screws.map((s) => ({ ...s }));
    clone.level.plates = clone.plates;
    clone.level.screws = clone.screws;
    clone.activeBoxes = this.activeBoxes.map((b) => (b ? { ...b, slots: b.slots.slice() } : null));
    clone.boxQueue = this.boxQueue.slice();
    clone.completedBoxes = this.completedBoxes;
    clone.maxBoxes = this.maxBoxes;
    clone.maxSpares = this.maxSpares;
    clone.spareSlots = this.spareSlots.map((s) => (s ? { ...s } : null));
    clone.magnetHold = this.magnetHold.map((m) => ({ ...m }));
    clone.pendingReflows = this.pendingReflows.map((j) => ({ ...j }));
    clone.flyingScrews = this.flyingScrews.map((f) => ({ ...f }));
    clone.props = { ...this.props };
    clone.combo = this.combo;
    clone.maxCombo = this.maxCombo;
    clone.score = this.score;
    clone.moves = this.moves;
    clone.elapsedSec = this.elapsedSec;
    clone.reviveUsed = this.reviveUsed;
    clone.failCheckGrace = this.failCheckGrace;
    clone.status = this.status;
    return clone;
  }

  flushInFlightForSave() {
    let guard = 0;
    while (
      (this.flyingScrews.length > 0 ||
        this.pendingReflows.length > 0 ||
        this.activeBoxes.some((b) => b && b.state !== 'open')) &&
      guard < 120
    ) {
      this.step(0.05);
      guard += 1;
    }
  }

  getRemainingScrewCount() {
    let count = 0;
    for (let i = 0; i < this.screws.length; i++) {
      if (this.screws[i].status !== 'box') count += 1;
    }
    return count;
  }

  getSummaryStats() {
    const sec = Math.max(1, Math.round(this.elapsedSec));
    // 根据关卡用时与连击生成合理且激励人心的全网超越百分位
    const parSec = (this.level?.screwCount || 18) * 2.1;
    const speedRatio = Math.max(0.3, Math.min(1.6, parSec / sec));
    const pct = Math.min(99.6, Math.max(62.4, 72 + speedRatio * 18 + Math.min(this.maxCombo, 15) * 0.5));
    return {
      levelId: this.level?.id,
      levelName: this.level?.name || '',
      trophyId: this.level?.trophyId || 'cat',
      isDaily: Boolean(this.level?.isDaily),
      dailyCode: this.level?.dailyCode || null,
      score: this.score,
      moves: this.moves,
      elapsedSec: sec,
      maxCombo: this.maxCombo,
      completedBoxes: this.completedBoxes,
      totalBoxes: this.level?.totalBoxes || 0,
      reviveUsed: this.reviveUsed,
      percentile: Number(pct.toFixed(1))
    };
  }

  serialize() {
    if (!this.level || this.status !== 'PLAYING') return null;

    // 严格只读无副作用：若有飞行/切盒动画未落定，仅在静默副本中结算，原引擎零瞬移、零计时跳变！
    let src = this;
    const exactElapsedSec = this.elapsedSec;
    const hasInFlight =
      this.flyingScrews.length > 0 ||
      this.pendingReflows.length > 0 ||
      this.activeBoxes.some((b) => b && b.state !== 'open');
    if (hasInFlight) {
      src = this._cloneForSilentSettle();
      src.flushInFlightForSave();
      if (src.status !== 'PLAYING') return null;
    }

    return {
      version: 1,
      levelMeta: {
        id: src.level.id,
        key: src.level.key,
        name: src.level.name,
        subtitle: src.level.subtitle,
        trophyId: src.level.trophyId,
        isDaily: src.level.isDaily,
        dailyCode: src.level.dailyCode,
        dailyLabel: src.level.dailyLabel,
        layerCount: src.level.layerCount,
        plateCount: src.level.plateCount,
        screwCount: src.level.screwCount,
        totalBoxes: src.level.totalBoxes
      },
      plates: src.plates.map((p) => ({
        shapeParams: p.shapeParams,
        index: p.index,
        x: p.x,
        y: p.y,
        angle: p.angle,
        vx: p.vx,
        vy: p.vy,
        omega: p.omega,
        state: p.state,
        pivotWorldX: p.pivotWorldX,
        pivotWorldY: p.pivotWorldY,
        pivotLocalX: p.pivotLocalX,
        pivotLocalY: p.pivotLocalY,
        settled: p.settled,
        holesLocal: p.holesLocal.map((h) => ({ ...h }))
      })),
      screws: src.screws.map((s) => ({ ...s })),
      activeBoxes: src.activeBoxes.map((b) => (b ? { ...b, slots: b.slots.slice() } : null)),
      boxQueue: src.boxQueue.slice(),
      completedBoxes: src.completedBoxes,
      maxBoxes: src.maxBoxes,
      maxSpares: src.maxSpares,
      spareSlots: src.spareSlots.map((s) => (s ? { ...s, reserved: false, incoming: false } : null)),
      magnetHold: src.magnetHold.map((m) => ({ screwId: m.screwId, color: m.color, incoming: false })),
      props: { ...src.props },
      combo: src.combo,
      maxCombo: src.maxCombo,
      score: src.score,
      moves: src.moves,
      elapsedSec: exactElapsedSec,
      reviveUsed: src.reviveUsed
    };
  }

  static deserialize(data, options = {}) {
    if (!data || data.version !== 1 || !data.levelMeta || !Array.isArray(data.plates)) {
      return null;
    }
    const engine = new GameEngine(options);
    const plates = data.plates.map((ps) => {
      const ent = createPlateEntity(ps.shapeParams, ps.index);
      ent.x = ps.x;
      ent.y = ps.y;
      ent.angle = ps.angle;
      ent.vx = ps.vx || 0;
      ent.vy = ps.vy || 0;
      ent.omega = ps.omega || 0;
      ent.state = ps.state;
      ent.pivotWorldX = ps.pivotWorldX || 0;
      ent.pivotWorldY = ps.pivotWorldY || 0;
      ent.pivotLocalX = ps.pivotLocalX || 0;
      ent.pivotLocalY = ps.pivotLocalY || 0;
      ent.settled = Boolean(ps.settled);
      if (Array.isArray(ps.holesLocal)) {
        ent.holesLocal = ps.holesLocal.map((h) => ({ ...h }));
      }
      ent.worldPolygon = transformPolygonToWorld(ent.localPolygon, ent.x, ent.y, ent.angle);
      return ent;
    });
    const screws = data.screws.map((s) => ({ ...s }));
    for (let i = 0; i < plates.length; i++) {
      if (!plates[i].holesLocal || plates[i].holesLocal.length === 0) {
        attachHoleLocalCoords(plates[i], screws);
      }
    }
    // 刷新世界多边形与遮挡
    stepPhysics(plates, screws, null, 0);

    engine.level = {
      ...data.levelMeta,
      plates,
      screws,
      boxQueue: data.boxQueue.slice()
    };
    engine.plates = plates;
    engine.screws = screws;
    engine.activeBoxes = data.activeBoxes.map((b) =>
      b ? { ...b, slots: b.slots.slice(), state: 'open', animT: 1, lidProgress: 0 } : null
    );
    engine.boxQueue = data.boxQueue.slice();
    engine.completedBoxes = data.completedBoxes;
    engine.maxBoxes = data.maxBoxes;
    engine.maxSpares = data.maxSpares;
    engine.spareSlots = data.spareSlots.map((s) => (s ? { ...s } : null));
    engine.magnetHold = (data.magnetHold || []).map((m) => ({
      screwId: m.screwId,
      color: m.color,
      incoming: false
    }));
    engine.props = { ...GAME_CONFIG.rules.initialFreeProps, ...(data.props || {}) };
    engine.combo = data.combo || 0;
    engine.maxCombo = data.maxCombo || 0;
    engine.score = data.score || 0;
    engine.moves = data.moves || 0;
    engine.elapsedSec = data.elapsedSec || 0;
    engine.reviveUsed = data.reviveUsed || 0;
    engine.status = 'PLAYING';
    engine._ensureIceNotDeadlocked();
    engine._refreshTutorialHint();
    return engine;
  }
}

__exp.GameEngine = GameEngine;
},
"core/levelDesigns.js": function(__exp, __req) {
// 5 大主线国潮造型关卡 + 每日全国同关挑战 + 物理可解性波次编排引擎

const { GAME_CONFIG } = __req("config/iosGameConfig.js");
const { createRng, getDailyChallengeInfo, shuffleWithRng } = __req("core/rng.js");
const { isPointDeepInsidePolygon, localToWorld, pointInPolygon } = __req("core/geometry.js");
const { attachHoleLocalCoords, createPlateEntity, recomputeOcclusion, stepPhysics, updatePlateAttachment } = __req("core/physicsEngine.js");

const CX = 195;
const CY = 414;

function plateDef(id, layer, color, shape, x, y, angleDeg, extra, screwLocals) {
  return {
    id,
    layer,
    color,
    shape,
    x: Math.round(x),
    y: Math.round(y),
    angle: ((angleDeg || 0) * Math.PI) / 180,
    ...extra,
    screwLocals
  };
}

// 第 1 关「招财福猫」：4 层、6 块精致造型琉璃板、18 颗螺丝（3 色 × 6 = 6 盒）
function blueprintLevel1() {
  return {
    id: 1,
    key: 'level_1',
    name: '招财福猫',
    subtitle: '第 1 关 · 热身必爽教学关',
    trophyId: 'cat',
    seed: 10101,
    colorPool: ['red', 'jade', 'amber'],
    colorCounts: { red: 6, jade: 6, amber: 6 },
    frozenCount: 0,
    mysteryCount: 0,
    jitterWindow: 1,
    plates: [
      // Layer 0: 底座祥云托盘 (4 颗)
      plateDef('p1_0', 0, 'amber', 'cloud', CX, CY + 96, 0, { w: 236, h: 112 }, [
        [-78, 12],
        [78, 12],
        [-42, -26],
        [42, -26]
      ]),
      // Layer 1: 福猫圆润琉璃面盘 (4 颗)
      plateDef('p1_1', 1, 'jade', 'circle', CX, CY - 14, 0, { radius: 84 }, [
        [-54, -22],
        [54, -22],
        [-44, 42],
        [44, 42]
      ]),
      // Layer 2: 左猫耳 (2 颗) + 右猫耳 (2 颗)
      plateDef('p1_2', 2, 'red', 'catEar', CX - 72, CY - 106, -14, { w: 96, h: 88 }, [
        [-18, 16],
        [18, 14]
      ]),
      plateDef('p1_3', 2, 'amber', 'catEar', CX + 72, CY - 106, 14, { w: 96, h: 88 }, [
        [-18, 14],
        [18, 16]
      ]),
      // Layer 3: 招财项圈弧条 (3 颗) + 斜向福气胶囊条 (3 颗)
      plateDef('p1_4', 3, 'red', 'capsule', CX, CY + 60, 0, { w: 222, h: 48 }, [
        [-80, 0],
        [0, 0],
        [80, 0]
      ]),
      plateDef('p1_5', 3, 'jade', 'capsule', CX, CY - 18, -16, { w: 192, h: 46 }, [
        [-66, 0],
        [0, 0],
        [66, 0]
      ])
    ]
  };
}

// 第 2 关「国潮醒狮」：7 层、16 块炫彩琉璃板、54 颗螺丝（6 色 × 9 = 18 盒）
function blueprintLevel2() {
  return {
    id: 2,
    key: 'level_2',
    name: '国潮醒狮',
    subtitle: '第 2 关 · 王牌高能脑洞关',
    trophyId: 'lion',
    seed: 20209,
    colorPool: ['red', 'jade', 'amber', 'sky', 'purple', 'peach'],
    colorCounts: { red: 9, jade: 9, amber: 9, sky: 9, purple: 9, peach: 9 },
    frozenCount: 0,
    mysteryCount: 0,
    jitterWindow: 2,
    plates: [
      // Layer 0 (2 块, 8 颗): 醒狮大云领 + 底层圆盘
      plateDef('p2_0', 0, 'jade', 'cloud', CX, CY + 112, 0, { w: 256, h: 110 }, [
        [-90, 14],
        [-30, 24],
        [30, 24],
        [90, 14]
      ]),
      plateDef('p2_1', 0, 'amber', 'circle', CX, CY - 16, 0, { radius: 98 }, [
        [-66, -34],
        [66, -34],
        [-64, 42],
        [64, 42]
      ]),
      // Layer 1 (3 块, 10 颗): 狮鬃顶弧 + 左右 L 支架
      plateDef('p2_2', 1, 'red', 'arcBar', CX, CY - 24, 0, { outerR: 132, innerR: 84, startAngle: -Math.PI * 0.88, endAngle: -Math.PI * 0.12 }, [
        [-84, -68],
        [-30, -104],
        [30, -104],
        [84, -68]
      ]),
      plateDef('p2_3', 1, 'sky', 'lShape', CX - 80, CY + 42, 0, { w: 112, h: 118, arm: 42 }, [
        [-35, -36],
        [-35, 36],
        [32, 36]
      ]),
      plateDef('p2_4', 1, 'purple', 'lShape', CX + 80, CY + 42, 90, { w: 112, h: 118, arm: 42 }, [
        [-35, -36],
        [-35, 36],
        [32, 36]
      ]),
      // Layer 2 (2 块, 7 颗): 醒狮六角面盾 + 下巴胶囊
      plateDef('p2_5', 2, 'peach', 'hexPlate', CX, CY - 14, 0, { radius: 74, bevel: 10 }, [
        [-42, -26],
        [42, -26],
        [-42, 26],
        [42, 26]
      ]),
      plateDef('p2_6', 2, 'red', 'capsule', CX, CY + 86, 0, { w: 204, h: 46 }, [
        [-74, 0],
        [0, 0],
        [74, 0]
      ]),
      // Layer 3 (3 块, 9 颗): 左右双眉斜条 + 中轴菱形狮印
      plateDef('p2_7', 3, 'amber', 'capsule', CX - 64, CY - 72, -22, { w: 132, h: 42 }, [
        [-42, 0],
        [0, 0],
        [42, 0]
      ]),
      plateDef('p2_8', 3, 'jade', 'capsule', CX + 64, CY - 72, 22, { w: 132, h: 42 }, [
        [-42, 0],
        [0, 0],
        [42, 0]
      ]),
      plateDef('p2_9', 3, 'sky', 'diamond', CX, CY + 14, 0, { w: 116, h: 126 }, [
        [0, -38],
        [-30, 8],
        [30, 8]
      ]),
      // Layer 4 (2 块, 7 颗): 大交叉斜梁
      plateDef('p2_10', 4, 'purple', 'roundedRect', CX - 10, CY - 10, 32, { w: 222, h: 46, r: 16 }, [
        [-84, 0],
        [-28, 0],
        [34, 0],
        [84, 0]
      ]),
      plateDef('p2_11', 4, 'red', 'roundedRect', CX + 10, CY + 14, -32, { w: 204, h: 46, r: 16 }, [
        [-72, 0],
        [-22, 0],
        [72, 0]
      ]),
      // Layer 5 (2 块, 7 颗): 醒狮左颊云 + 右颊云
      plateDef('p2_12', 5, 'jade', 'roundedRect', CX - 62, CY - 14, -8, { w: 118, h: 68, r: 20 }, [
        [-34, -14],
        [34, -14],
        [-34, 16],
        [34, 16]
      ]),
      plateDef('p2_13', 5, 'amber', 'roundedRect', CX + 62, CY - 14, 8, { w: 118, h: 68, r: 20 }, [
        [-34, -14],
        [34, -14],
        [0, 16]
      ]),
      // Layer 6 (2 块, 6 颗): 顶层狮王额冠 + 彩带横杠
      plateDef('p2_14', 6, 'peach', 'cloud', CX, CY - 96, 0, { w: 166, h: 64 }, [
        [-48, 0],
        [0, -10],
        [48, 0]
      ]),
      plateDef('p2_15', 6, 'sky', 'capsule', CX, CY + 42, 0, { w: 176, h: 44 }, [
        [-60, 0],
        [0, 0],
        [60, 0]
      ])
    ]
  };
}

// 第 3 关「竹韵胖达」：8 层、18 块板、60 颗螺丝（6 色 12/12/9/9/9/9 = 20 盒）+ 冰封螺丝
function blueprintLevel3() {
  return {
    id: 3,
    key: 'level_3',
    name: '竹韵胖达',
    subtitle: '第 3 关 · 冰封螺丝破冰挑战',
    trophyId: 'panda',
    seed: 30317,
    colorPool: ['jade', 'sky', 'amber', 'red', 'purple', 'peach'],
    colorCounts: { jade: 12, sky: 12, amber: 9, red: 9, purple: 9, peach: 9 },
    frozenCount: 6,
    mysteryCount: 0,
    jitterWindow: 2,
    plates: [
      // Layer 0 (2 块, 8 颗): 竹林基座 + 胖达圆腹
      plateDef('p3_0', 0, 'jade', 'roundedRect', CX, CY + 114, 0, { w: 256, h: 86, r: 24 }, [
        [-94, -16],
        [94, -16],
        [-94, 20],
        [94, 20]
      ]),
      plateDef('p3_1', 0, 'sky', 'circle', CX, CY - 6, 0, { radius: 96 }, [
        [-64, -36],
        [64, -36],
        [-64, 40],
        [64, 40]
      ]),
      // Layer 1 (2 块, 6 颗): 胖达左右圆耳
      plateDef('p3_2', 1, 'purple', 'circle', CX - 78, CY - 102, 0, { radius: 46 }, [
        [-18, -12],
        [18, -12],
        [0, 20]
      ]),
      plateDef('p3_3', 1, 'purple', 'circle', CX + 78, CY - 102, 0, { radius: 46 }, [
        [-18, -12],
        [18, -12],
        [0, 20]
      ]),
      // Layer 2 (3 块, 9 颗): 三根斜向翡翠竹竿
      plateDef('p3_4', 2, 'jade', 'capsule', CX - 76, CY + 12, -16, { w: 46, h: 210 }, [
        [0, -76],
        [0, 0],
        [0, 76]
      ]),
      plateDef('p3_5', 2, 'amber', 'capsule', CX + 76, CY + 12, 16, { w: 46, h: 210 }, [
        [0, -76],
        [0, 0],
        [0, 76]
      ]),
      plateDef('p3_6', 2, 'peach', 'capsule', CX, CY - 92, 0, { w: 184, h: 42 }, [
        [-62, 0],
        [0, 0],
        [62, 0]
      ]),
      // Layer 3 (2 块, 7 颗): 左右 L 护框
      plateDef('p3_7', 3, 'red', 'lShape', CX - 66, CY + 48, 0, { w: 118, h: 120, arm: 44 }, [
        [-37, -38],
        [-37, 38],
        [34, 38],
        [0, 38]
      ]),
      plateDef('p3_8', 3, 'sky', 'lShape', CX + 66, CY - 34, 180, { w: 118, h: 120, arm: 44 }, [
        [-37, -38],
        [-37, 38],
        [34, 38]
      ]),
      // Layer 4 (2 块, 7 颗): 中心六角竹盾 + 下横云
      plateDef('p3_9', 4, 'jade', 'hexPlate', CX, CY - 8, 0, { radius: 74, bevel: 10 }, [
        [-42, -26],
        [42, -26],
        [-42, 26],
        [42, 26]
      ]),
      plateDef('p3_10', 4, 'amber', 'cloud', CX, CY + 92, 0, { w: 196, h: 66 }, [
        [-62, 2],
        [0, -8],
        [62, 2]
      ]),
      // Layer 5 (3 块, 9 颗): 左右眼罩圆弧 + 中心菱形竹笋
      plateDef('p3_11', 5, 'sky', 'roundedRect', CX - 56, CY - 46, -18, { w: 116, h: 58, r: 22 }, [
        [-36, 4],
        [36, 4],
        [0, -14]
      ]),
      plateDef('p3_12', 5, 'peach', 'roundedRect', CX + 56, CY - 46, 18, { w: 116, h: 58, r: 22 }, [
        [-36, 4],
        [36, 4],
        [0, -14]
      ]),
      plateDef('p3_13', 5, 'red', 'diamond', CX, CY + 24, 0, { w: 112, h: 124 }, [
        [0, -36],
        [-28, 12],
        [28, 12]
      ]),
      // Layer 6 (2 块, 7 颗): 双交叉冰竹梁
      plateDef('p3_14', 6, 'jade', 'capsule', CX - 8, CY + 6, 28, { w: 214, h: 44 }, [
        [-78, 0],
        [-26, 0],
        [28, 0],
        [78, 0]
      ]),
      plateDef('p3_15', 6, 'purple', 'capsule', CX + 8, CY - 8, -28, { w: 198, h: 44 }, [
        [-70, 0],
        [22, 0],
        [70, 0]
      ]),
      // Layer 7 (2 块, 7 颗): 顶层玉笋冠 + 底部横闩
      plateDef('p3_16', 7, 'amber', 'catEar', CX, CY - 98, 0, { w: 126, h: 98 }, [
        [0, -24],
        [-32, 20],
        [32, 20]
      ]),
      plateDef('p3_17', 7, 'sky', 'roundedRect', CX, CY + 58, 0, { w: 214, h: 46, r: 18 }, [
        [-78, 0],
        [-26, 0],
        [26, 0],
        [78, 0]
      ])
    ]
  };
}

// 第 4 关「锦鲤跃龙门」：9 层、21 块板、66 颗螺丝（12/12/12/12/9/9 = 22 盒）+ 盲盒问号螺
function blueprintLevel4() {
  return {
    id: 4,
    key: 'level_4',
    name: '锦鲤跃龙门',
    subtitle: '第 4 关 · 盲盒问号螺惊喜揭晓',
    trophyId: 'koi',
    seed: 40423,
    colorPool: ['red', 'sky', 'amber', 'jade', 'peach', 'purple'],
    colorCounts: { red: 12, sky: 12, amber: 12, jade: 12, peach: 9, purple: 9 },
    frozenCount: 0,
    mysteryCount: 10,
    jitterWindow: 2,
    plates: [
      // Layer 0 (2 块, 8 颗): 琉璃大水浪底座 + 龙门底盘
      plateDef('p4_0', 0, 'sky', 'cloud', CX, CY + 122, 0, { w: 274, h: 108 }, [
        [-96, 16],
        [-32, 22],
        [32, 22],
        [96, 16]
      ]),
      plateDef('p4_1', 0, 'amber', 'roundedRect', CX, CY - 26, 0, { w: 236, h: 186, r: 30 }, [
        [-84, -60],
        [84, -60],
        [-84, 58],
        [84, 58]
      ]),
      // Layer 1 (3 块, 9 颗): 下水浪弧 + 左右龙门立柱
      plateDef('p4_2', 1, 'jade', 'arcBar', CX, CY + 32, 0, { outerR: 132, innerR: 84, startAngle: Math.PI * 0.14, endAngle: Math.PI * 0.86 }, [
        [-82, 68],
        [0, 104],
        [82, 68]
      ]),
      plateDef('p4_3', 1, 'red', 'capsule', CX - 96, CY - 16, 0, { w: 46, h: 196 }, [
        [0, -70],
        [0, 0],
        [0, 70]
      ]),
      plateDef('p4_4', 1, 'red', 'capsule', CX + 96, CY - 16, 0, { w: 46, h: 196 }, [
        [0, -70],
        [0, 0],
        [0, 70]
      ]),
      // Layer 2 (2 块, 7 颗): 龙门顶额 + 锦鲤身圆
      plateDef('p4_5', 2, 'amber', 'roundedRect', CX, CY - 120, 0, { w: 230, h: 48, r: 16 }, [
        [-84, 0],
        [-28, 0],
        [28, 0],
        [84, 0]
      ]),
      plateDef('p4_6', 2, 'peach', 'circle', CX, CY - 12, 0, { radius: 80 }, [
        [-48, -26],
        [48, -26],
        [0, 48]
      ]),
      // Layer 3 (3 块, 9 颗): 双对称 L 水花 + 中心菱形鱼鳞
      plateDef('p4_7', 3, 'sky', 'lShape', CX - 64, CY + 36, 0, { w: 112, h: 114, arm: 42 }, [
        [-34, -34],
        [-34, 34],
        [32, 34]
      ]),
      plateDef('p4_8', 3, 'purple', 'lShape', CX + 64, CY - 24, 180, { w: 112, h: 114, arm: 42 }, [
        [-34, -34],
        [-34, 34],
        [32, 34]
      ]),
      plateDef('p4_9', 3, 'red', 'diamond', CX, CY + 12, 0, { w: 116, h: 128 }, [
        [0, -40],
        [-32, 8],
        [32, 8]
      ]),
      // Layer 4 (2 块, 6 颗): 跃浪双弧鳍
      plateDef('p4_10', 4, 'amber', 'arcBar', CX - 10, CY + 18, -14, { outerR: 118, innerR: 72, startAngle: -Math.PI * 0.85, endAngle: -Math.PI * 0.22 }, [
        [-72, -56],
        [-20, -90],
        [36, -82]
      ]),
      plateDef('p4_11', 4, 'jade', 'capsule', CX + 14, CY + 68, -16, { w: 196, h: 44 }, [
        [-68, 0],
        [0, 0],
        [68, 0]
      ]),
      // Layer 5 (3 块, 9 颗): 左斜鱼尾 + 右斜鱼鳍 + 中心六角珠
      plateDef('p4_12', 5, 'peach', 'catEar', CX - 72, CY - 54, -32, { w: 104, h: 92 }, [
        [0, -18],
        [-24, 18],
        [24, 18]
      ]),
      plateDef('p4_13', 5, 'sky', 'catEar', CX + 72, CY + 48, 148, { w: 104, h: 92 }, [
        [0, -18],
        [-24, 18],
        [24, 18]
      ]),
      plateDef('p4_14', 5, 'purple', 'hexPlate', CX, CY - 22, 0, { radius: 66, bevel: 9 }, [
        [-36, -20],
        [36, -20],
        [0, 32]
      ]),
      // Layer 6 (2 块, 6 颗): 双交叉浪柱
      plateDef('p4_15', 6, 'red', 'capsule', CX - 6, CY - 4, 34, { w: 204, h: 42 }, [
        [-72, 0],
        [0, 0],
        [72, 0]
      ]),
      plateDef('p4_16', 6, 'sky', 'capsule', CX + 6, CY + 8, -34, { w: 204, h: 42 }, [
        [-72, 0],
        [0, 0],
        [72, 0]
      ]),
      // Layer 7 (2 块, 6 颗): 左右碧浪短牌
      plateDef('p4_17', 7, 'jade', 'roundedRect', CX - 56, CY + 36, -12, { w: 126, h: 56, r: 18 }, [
        [-40, 2],
        [0, -10],
        [40, 2]
      ]),
      plateDef('p4_18', 7, 'amber', 'roundedRect', CX + 56, CY - 44, 12, { w: 126, h: 56, r: 18 }, [
        [-40, -2],
        [0, 10],
        [40, -2]
      ]),
      // Layer 8 (2 块, 6 颗): 顶层锦鲤宝珠 + 云纹横条
      plateDef('p4_19', 8, 'peach', 'circle', CX, CY - 6, 0, { radius: 52 }, [
        [-24, -14],
        [24, -14],
        [0, 24]
      ]),
      plateDef('p4_20', 8, 'purple', 'cloud', CX, CY + 82, 0, { w: 176, h: 58 }, [
        [-54, 0],
        [0, -8],
        [54, 0]
      ])
    ]
  };
}

// 第 5 关「祥云小龙」：10 层、24 块板、72 颗螺丝（6 色 × 12 = 24 盒）+ 冰封螺 + 盲盒螺终极挑战
function blueprintLevel5() {
  return {
    id: 5,
    key: 'level_5',
    name: '祥云小龙',
    subtitle: '第 5 关 · 十层工坊终极镇馆挑战',
    trophyId: 'dragon',
    seed: 50531,
    colorPool: ['jade', 'amber', 'sky', 'red', 'purple', 'peach'],
    colorCounts: { jade: 12, amber: 12, sky: 12, red: 12, purple: 12, peach: 12 },
    frozenCount: 7,
    mysteryCount: 9,
    jitterWindow: 2,
    plates: [
      // Layer 0 (2 块, 6 颗)
      plateDef('p5_0', 0, 'jade', 'cloud', CX, CY + 124, 0, { w: 278, h: 106 }, [
        [-96, 12],
        [0, 22],
        [96, 12]
      ]),
      plateDef('p5_1', 0, 'sky', 'cloud', CX, CY - 122, 0, { w: 266, h: 102 }, [
        [-92, -10],
        [0, -22],
        [92, -10]
      ]),
      // Layer 1 (3 块, 9 颗)
      plateDef('p5_2', 1, 'amber', 'circle', CX, CY, 0, { radius: 102 }, [
        [-68, -42],
        [68, -42],
        [0, 68]
      ]),
      plateDef('p5_3', 1, 'purple', 'capsule', CX - 102, CY, 0, { w: 46, h: 204 }, [
        [0, -72],
        [0, 0],
        [0, 72]
      ]),
      plateDef('p5_4', 1, 'red', 'capsule', CX + 102, CY, 0, { w: 46, h: 204 }, [
        [0, -72],
        [0, 0],
        [0, 72]
      ]),
      // Layer 2 (3 块, 9 颗)
      plateDef('p5_5', 2, 'jade', 'arcBar', CX, CY - 18, 0, { outerR: 130, innerR: 84, startAngle: -Math.PI * 0.85, endAngle: -Math.PI * 0.15 }, [
        [-78, -68],
        [0, -104],
        [78, -68]
      ]),
      plateDef('p5_6', 2, 'sky', 'arcBar', CX, CY + 18, 0, { outerR: 130, innerR: 84, startAngle: Math.PI * 0.15, endAngle: Math.PI * 0.85 }, [
        [-78, 68],
        [0, 104],
        [78, 68]
      ]),
      plateDef('p5_7', 2, 'peach', 'hexPlate', CX, CY, 0, { radius: 74, bevel: 10 }, [
        [-42, 0],
        [42, 0],
        [0, -44]
      ]),
      // Layer 3 (2 块, 6 颗)
      plateDef('p5_8', 3, 'red', 'lShape', CX - 68, CY + 42, 0, { w: 114, h: 116, arm: 42 }, [
        [-36, -34],
        [-36, 36],
        [32, 36]
      ]),
      plateDef('p5_9', 3, 'amber', 'lShape', CX + 68, CY - 42, 180, { w: 114, h: 116, arm: 42 }, [
        [-36, -34],
        [-36, 36],
        [32, 36]
      ]),
      // Layer 4 (3 块, 9 颗)
      plateDef('p5_10', 4, 'purple', 'catEar', CX - 72, CY - 92, -20, { w: 104, h: 92 }, [
        [0, -18],
        [-24, 18],
        [24, 18]
      ]),
      plateDef('p5_11', 4, 'jade', 'catEar', CX + 72, CY - 92, 20, { w: 104, h: 92 }, [
        [0, -18],
        [-24, 18],
        [24, 18]
      ]),
      plateDef('p5_12', 4, 'sky', 'diamond', CX, CY + 14, 0, { w: 120, h: 134 }, [
        [0, -42],
        [-34, 8],
        [34, 8]
      ]),
      // Layer 5 (2 块, 6 颗)
      plateDef('p5_13', 5, 'amber', 'roundedRect', CX, CY - 58, 0, { w: 204, h: 46, r: 16 }, [
        [-74, 0],
        [0, 0],
        [74, 0]
      ]),
      plateDef('p5_14', 5, 'peach', 'roundedRect', CX, CY + 62, 0, { w: 204, h: 46, r: 16 }, [
        [-74, 0],
        [0, 0],
        [74, 0]
      ]),
      // Layer 6 (3 块, 9 颗)
      plateDef('p5_15', 6, 'jade', 'capsule', CX - 10, CY, 36, { w: 214, h: 42 }, [
        [-76, 0],
        [-22, 0],
        [76, 0]
      ]),
      plateDef('p5_16', 6, 'red', 'capsule', CX + 10, CY, -36, { w: 214, h: 42 }, [
        [-76, 0],
        [22, 0],
        [76, 0]
      ]),
      plateDef('p5_17', 6, 'purple', 'roundedRect', CX, CY - 104, 0, { w: 148, h: 44, r: 18 }, [
        [-48, 0],
        [0, -6],
        [48, 0]
      ]),
      // Layer 7 (2 块, 6 颗)
      plateDef('p5_18', 7, 'sky', 'roundedRect', CX - 60, CY - 12, -14, { w: 124, h: 60, r: 20 }, [
        [-38, -8],
        [38, -8],
        [0, 14]
      ]),
      plateDef('p5_19', 7, 'amber', 'roundedRect', CX + 60, CY + 12, 14, { w: 124, h: 60, r: 20 }, [
        [-38, 8],
        [38, 8],
        [0, -14]
      ]),
      // Layer 8 (2 块, 6 颗)
      plateDef('p5_20', 8, 'peach', 'cloud', CX, CY + 88, 0, { w: 186, h: 62 }, [
        [-58, 0],
        [0, -8],
        [58, 0]
      ]),
      plateDef('p5_21', 8, 'jade', 'capsule', CX, CY - 42, 0, { w: 184, h: 42 }, [
        [-64, 0],
        [0, 0],
        [64, 0]
      ]),
      // Layer 9 (2 块, 6 颗): 顶层金龙抱珠核心 + 镇压横条
      plateDef('p5_22', 9, 'amber', 'circle', CX, CY + 12, 0, { radius: 56 }, [
        [-27, -14],
        [27, -14],
        [0, 27]
      ]),
      plateDef('p5_23', 9, 'red', 'capsule', CX, CY - 78, 0, { w: 158, h: 42 }, [
        [-52, 0],
        [0, 0],
        [52, 0]
      ])
    ]
  };
}

// 每日全国同关挑战（确定性种子生成 8 层、18 块、54 颗，支持 LIULI-XXXXXX 挑战码复现）
function blueprintDailyChallenge(seed, label, code) {
  const rng = createRng(seed ^ 0x51a7c9e3);
  const colors = shuffleWithRng(GAME_CONFIG.colorOrder, rng);
  const pickC = (idx) => colors[idx % colors.length];
  const flip = rng() > 0.5 ? 1 : -1;
  const tilt = (rng() - 0.5) * 14;
  const dx1 = Math.round((rng() - 0.5) * 18);
  const dy1 = Math.round((rng() - 0.5) * 16);

  return {
    id: 'daily',
    key: `daily_${code}`,
    name: `每日同关 · ${label}`,
    subtitle: `挑战码 ${code} · 全国同图竞速`,
    trophyId: 'dragon',
    isDaily: true,
    dailyCode: code,
    dailyLabel: label,
    seed,
    colorPool: colors,
    colorCounts: { red: 9, jade: 9, amber: 9, sky: 9, purple: 9, peach: 9 },
    frozenCount: 5,
    mysteryCount: 7,
    jitterWindow: 2,
    plates: [
      // Layer 0 (2 块, 6 颗)
      plateDef('pd_0', 0, pickC(0), 'cloud', CX + dx1, CY + 114, 0, { w: 256, h: 102 }, [
        [-88, 12],
        [0, 20],
        [88, 12]
      ]),
      plateDef('pd_1', 0, pickC(1), 'circle', CX - dx1, CY - 24, 0, { radius: 96 }, [
        [-62, -36],
        [62, -36],
        [0, 60]
      ]),
      // Layer 1 (2 块, 6 颗)
      plateDef('pd_2', 1, pickC(2), 'arcBar', CX, CY - 16, 0, { outerR: 128, innerR: 82, startAngle: -Math.PI * 0.86, endAngle: -Math.PI * 0.14 }, [
        [-78, -66],
        [0, -102],
        [78, -66]
      ]),
      plateDef('pd_3', 1, pickC(3), 'capsule', CX, CY + 72, tilt * 0.5, { w: 214, h: 44 }, [
        [-76, 0],
        [0, 0],
        [76, 0]
      ]),
      // Layer 2 (3 块, 9 颗)
      plateDef('pd_4', 2, pickC(4), 'lShape', CX - 72 * flip, CY + 26, flip > 0 ? 0 : 90, { w: 112, h: 114, arm: 42 }, [
        [-34, -34],
        [-34, 34],
        [32, 34]
      ]),
      plateDef('pd_5', 2, pickC(5), 'lShape', CX + 72 * flip, CY - 34, flip > 0 ? 180 : 270, { w: 112, h: 114, arm: 42 }, [
        [-34, -34],
        [-34, 34],
        [32, 34]
      ]),
      plateDef('pd_6', 2, pickC(0), 'hexPlate', CX, CY + dy1, 0, { radius: 70, bevel: 9 }, [
        [-38, -20],
        [38, -20],
        [0, 34]
      ]),
      // Layer 3 (2 块, 6 颗)
      plateDef('pd_7', 3, pickC(1), 'capsule', CX - 88, CY - 8, 10 * flip, { w: 46, h: 190 }, [
        [0, -68],
        [0, 0],
        [0, 68]
      ]),
      plateDef('pd_8', 3, pickC(2), 'capsule', CX + 88, CY - 8, -10 * flip, { w: 46, h: 190 }, [
        [0, -68],
        [0, 0],
        [0, 68]
      ]),
      // Layer 4 (3 块, 9 颗)
      plateDef('pd_9', 4, pickC(3), 'catEar', CX - 64, CY - 88, -16, { w: 104, h: 92 }, [
        [0, -18],
        [-24, 18],
        [24, 18]
      ]),
      plateDef('pd_10', 4, pickC(4), 'catEar', CX + 64, CY - 88, 16, { w: 104, h: 92 }, [
        [0, -18],
        [-24, 18],
        [24, 18]
      ]),
      plateDef('pd_11', 4, pickC(5), 'diamond', CX, CY + 14, 0, { w: 114, h: 126 }, [
        [0, -38],
        [-30, 10],
        [30, 10]
      ]),
      // Layer 5 (2 块, 6 颗)
      plateDef('pd_12', 5, pickC(0), 'capsule', CX - 6, CY - 4, 30 * flip + tilt, { w: 204, h: 42 }, [
        [-72, 0],
        [-22, 0],
        [72, 0]
      ]),
      plateDef('pd_13', 5, pickC(1), 'capsule', CX + 6, CY + 8, -30 * flip + tilt, { w: 204, h: 42 }, [
        [-72, 0],
        [22, 0],
        [72, 0]
      ]),
      // Layer 6 (2 块, 6 颗)
      plateDef('pd_14', 6, pickC(2), 'roundedRect', CX - 54, CY + 42, -10, { w: 126, h: 56, r: 18 }, [
        [-40, 2],
        [0, -10],
        [40, 2]
      ]),
      plateDef('pd_15', 6, pickC(3), 'roundedRect', CX + 54, CY - 46, 10, { w: 126, h: 56, r: 18 }, [
        [-40, -2],
        [0, 10],
        [40, -2]
      ]),
      // Layer 7 (2 块, 6 颗)
      plateDef('pd_16', 7, pickC(4), 'cloud', CX, CY - 94, 0, { w: 168, h: 58 }, [
        [-50, 0],
        [0, -8],
        [50, 0]
      ]),
      plateDef('pd_17', 7, pickC(5), 'circle', CX, CY + 10, 0, { radius: 52 }, [
        [-24, -14],
        [24, -14],
        [0, 24]
      ])
    ]
  };
}

// 对几何蓝图做物理模拟拆板，计算精确物理拓扑揭板顺序，并检验所有螺丝皆可达且无坐标重叠
function simulatePhysicalPeel(plates, screws) {
  const simPlates = plates.map((p) => ({
    ...p,
    worldPolygon: p.worldPolygon.map((pt) => ({ ...pt })),
    holesLocal: p.holesLocal.map((h) => ({ ...h }))
  }));
  const simScrews = screws.map((s) => ({ ...s }));
  recomputeOcclusion(simPlates, simScrews);

  const initiallyBlockedIds = new Set();
  for (let i = 0; i < simScrews.length; i++) {
    if (simScrews[i].blocked) initiallyBlockedIds.add(simScrews[i].id);
  }

  const plateMap = new Map(simPlates.map((p) => [p.id, p]));
  const peelOrder = [];
  const remaining = new Set(simScrews.map((s) => s.id));

  while (remaining.size > 0) {
    recomputeOcclusion(simPlates, simScrews);
    const exposed = [];
    for (let i = 0; i < simScrews.length; i++) {
      const s = simScrews[i];
      if (s.status === 'board' && !s.blocked) exposed.push(s);
    }
    if (exposed.length === 0) {
      throw new Error(`Level geometry deadlock: ${remaining.size} screws unreachable`);
    }
    // 优先拆除高层板及只剩 1~2 颗螺丝的板（更快触发摆板与落板）
    exposed.sort((a, b) => {
      if (b.layer !== a.layer) return b.layer - a.layer;
      const ca = simScrews.filter((x) => x.plateId === a.plateId && x.status === 'board').length;
      const cb = simScrews.filter((x) => x.plateId === b.plateId && x.status === 'board').length;
      if (ca !== cb) return ca - cb;
      return a.index - b.index;
    });
    const chosen = exposed[0];
    chosen.status = 'removed';
    remaining.delete(chosen.id);
    peelOrder.push(chosen.id);

    const plate = plateMap.get(chosen.plateId);
    const ev = updatePlateAttachment(plate, simScrews);
    if (ev && ev.type === 'hinge') {
      // 推进足够时间让单钉铰链板充分摆开
      for (let t = 0; t < 45; t++) {
        stepPhysics(simPlates, simScrews, null, 1 / 30);
      }
    } else {
      stepPhysics(simPlates, simScrews, null, 1 / 30);
    }
  }

  return { peelOrder, initiallyBlockedIds };
}

// 依据物理揭板序 + 颜色三倍数守恒，科学编排顶部盒子队列与螺丝颜色（保证 100% 可解且富有节奏感）
function orchestrateColorsAndBoxes(peelOrder, blueprint, rng) {
  const totalScrews = peelOrder.length;
  if (totalScrews % 3 !== 0) {
    throw new Error(`Total screws (${totalScrews}) must be multiple of 3`);
  }

  const boxColors = [];
  let sumCounts = 0;
  for (const c of blueprint.colorPool) {
    const cnt = blueprint.colorCounts[c] || 0;
    if (cnt % 3 !== 0) {
      throw new Error(`Color ${c} count (${cnt}) must be multiple of 3`);
    }
    sumCounts += cnt;
    const boxes = cnt / 3;
    for (let k = 0; k < boxes; k++) {
      boxColors.push(c);
    }
  }
  if (sumCounts !== totalScrews) {
    throw new Error(`Color count sum (${sumCounts}) !== totalScrews (${totalScrews})`);
  }

  // 编排盒子队列，尽量拉大相同颜色间隔（至少避开前 2~3 盒），杜绝顶部双盒撞色卡手，保持节奏爽快多变
  const rawShuffled = shuffleWithRng(boxColors, rng);
  const boxQueue = [];
  const pool = rawShuffled.slice();
  const minGap = Math.min(3, Math.max(1, blueprint.colorPool.length - 1));
  while (pool.length > 0) {
    let pickIdx = -1;
    for (let gap = minGap; gap >= 1 && pickIdx < 0; gap--) {
      const recent = new Set(boxQueue.slice(-gap));
      pickIdx = pool.findIndex((c) => !recent.has(c));
    }
    if (pickIdx < 0) pickIdx = 0;
    boxQueue.push(pool.splice(pickIdx, 1)[0]);
  }

  // 为每颗螺丝按波次分配颜色（控制 lookahead 窗口，确保 2 盒 + 5 孔零道具必可通关且自然产生磁吸连消）
  const colorAssignment = new Map();
  const boxRemaining = boxQueue.map((c) => ({ color: c, rem: 3 }));
  const jitterBoxes = blueprint.jitterWindow ?? 1;

  for (let i = 0; i < peelOrder.length; i++) {
    const screwId = peelOrder[i];
    // 找到最前尚未分完的盒子下标
    let head = 0;
    while (head < boxRemaining.length && boxRemaining[head].rem === 0) head++;

    // 前 3 步确保至少优先给开局前两盒（避免开局全进备用孔的挫败感）
    const windowSpan = i < 4 ? 1 : jitterBoxes;
    const candidates = [];
    for (let b = head; b < Math.min(boxRemaining.length, head + 1 + windowSpan); b++) {
      if (boxRemaining[b].rem > 0) {
        // 越靠前的盒子权重越高
        const weight = b === head ? 5 : b === head + 1 ? 3 : 1;
        for (let w = 0; w < weight; w++) candidates.push(b);
      }
    }
    const chosenBoxIdx = candidates[Math.floor(rng() * candidates.length)];
    boxRemaining[chosenBoxIdx].rem -= 1;
    colorAssignment.set(screwId, boxRemaining[chosenBoxIdx].color);
  }

  return { boxQueue, colorAssignment };
}

function buildLevelInstance(blueprint) {
  const rng = createRng(blueprint.seed);
  const plates = blueprint.plates.map((spec, idx) => createPlateEntity(spec, idx));
  const screws = [];
  let sIdx = 0;

  // 构造螺丝世界坐标并校验每个螺丝都在自身板内且不与同层/可见螺丝重叠
  for (let i = 0; i < plates.length; i++) {
    const plate = plates[i];
    const spec = blueprint.plates[i];
    const comWorld = localToWorld(
      plate.localCentroid.x,
      plate.localCentroid.y,
      plate.x,
      plate.y,
      plate.angle
    );

    // 预先计算本板全部螺丝的初始锚点，避免先放置的螺丝挤占同板后续螺丝的空间
    const plannedAnchors = spec.screwLocals.map(([lx, ly]) => {
      const base = localToWorld(lx, ly, plate.x, plate.y, plate.angle);
      let ax = base.x;
      let ay = base.y;
      for (let pull = 0; pull < 6 && !isPointDeepInsidePolygon(ax, ay, plate.worldPolygon, 10); pull++) {
        ax = ax * 0.9 + comWorld.x * 0.1;
        ay = ay * 0.9 + comWorld.y * 0.1;
      }
      return { x: ax, y: ay };
    });

    for (let j = 0; j < spec.screwLocals.length; j++) {
      const anchorX = plannedAnchors[j].x;
      const anchorY = plannedAnchors[j].y;

      // 构建局部候选网格，全局择优避开同板/同层及同时可见的跨层螺丝重叠
      const candidates = [{ x: anchorX, y: anchorY }];
      const rings = [4, 8, 12, 17, 23, 30];
      for (let rIdx = 0; rIdx < rings.length; rIdx++) {
        const rad = rings[rIdx];
        const steps = rad <= 8 ? 8 : 12;
        for (let aIdx = 0; aIdx < steps; aIdx++) {
          const ang = (aIdx / steps) * Math.PI * 2;
          candidates.push({
            x: anchorX + Math.cos(ang) * rad,
            y: anchorY + Math.sin(ang) * rad
          });
        }
      }

      const evalCandidate = (cx, cy, minMargin) => {
        if (!isPointDeepInsidePolygon(cx, cy, plate.worldPolygon, minMargin)) {
          return Infinity;
        }
        let penalty = Math.hypot(cx - anchorX, cy - anchorY) * 1.6;
        if (!isPointDeepInsidePolygon(cx, cy, plate.worldPolygon, 11.5)) {
          penalty += 30;
        }
        // 避开同板后续尚未放置的锚点，避免挤占兄弟螺位
        for (let sib = j + 1; sib < plannedAnchors.length; sib++) {
          const dSib = Math.hypot(cx - plannedAnchors[sib].x, cy - plannedAnchors[sib].y);
          if (dSib < 34) penalty += 250000 + (34 - dSib) * 10000;
        }
        for (let k = 0; k < screws.length; k++) {
          const other = screws[k];
          const d = Math.hypot(cx - other.x, cy - other.y);
          if (other.layer === plate.layer) {
            // 同板/同层严格禁止重叠（螺帽直径 31px）
            if (d < 34) penalty += 600000 + (34 - d) * 18000;
          } else {
            // 若下层螺丝未被当前板覆盖，则两颗螺丝可能同时暴露可见 -> 强烈避免重叠
            const coveredByThisPlate = pointInPolygon(other.x, other.y, plate.worldPolygon);
            if (!coveredByThisPlate) {
              if (d < 32.5) penalty += 50000 + (32.5 - d) * 2600;
            } else if (d < 22) {
              penalty += (22 - d) * 60;
            }
          }
        }
        return penalty;
      };

      let bestPt = { x: anchorX, y: anchorY };
      let bestScore = Infinity;
      const marginTiers = [10, 8, 6];
      for (let mIdx = 0; mIdx < marginTiers.length; mIdx++) {
        const m = marginTiers[mIdx];
        let foundInTier = false;
        for (let cIdx = 0; cIdx < candidates.length; cIdx++) {
          const cand = candidates[cIdx];
          const sc = evalCandidate(cand.x, cand.y, m);
          if (sc < bestScore) {
            bestScore = sc;
            bestPt = cand;
            foundInTier = true;
          }
        }
        if (foundInTier && bestScore < 40000) break;
      }

      const world = bestPt;

      screws.push({
        id: `s_${blueprint.id}_${sIdx}`,
        index: sIdx,
        plateId: plate.id,
        layer: plate.layer,
        x: Math.round(world.x * 10) / 10,
        y: Math.round(world.y * 10) / 10,
        color: 'red',
        status: 'board', // 'board' | 'flying' | 'spare' | 'box' | 'magnetHold'
        blocked: false,
        blockingPlateId: null,
        iceLayers: 0,
        initiallyFrozen: false,
        mystery: false,
        initiallyMystery: false,
        revealAnim: 0,
        iceCrackAnim: 0
      });
      sIdx += 1;
    }
    attachHoleLocalCoords(plate, screws);
  }

  const { peelOrder, initiallyBlockedIds } = simulatePhysicalPeel(plates, screws);
  const { boxQueue, colorAssignment } = orchestrateColorsAndBoxes(peelOrder, blueprint, rng);

  const screwById = new Map(screws.map((s) => [s.id, s]));
  for (const [sid, col] of colorAssignment.entries()) {
    screwById.get(sid).color = col;
  }

  // 标记冰封螺丝（避开前 3 颗与最后 3 颗，确保玩家先拧 2 颗自然触发破冰）
  if (blueprint.frozenCount > 0) {
    const eligibleFrozen = peelOrder.slice(3, Math.max(4, peelOrder.length - 4));
    const picked = shuffleWithRng(eligibleFrozen, rng).slice(0, blueprint.frozenCount);
    for (const sid of picked) {
      const s = screwById.get(sid);
      s.iceLayers = 2;
      s.initiallyFrozen = true;
    }
  }

  // 标记盲盒问号螺（优先选高层被半透明上层板覆盖的螺丝，让金问号透过磨砂琉璃隐约可见、揭开瞬间惊喜！）
  if (blueprint.mysteryCount > 0) {
    const blockedCandidates = peelOrder
      .filter((sid) => initiallyBlockedIds.has(sid) && !screwById.get(sid).initiallyFrozen)
      .sort((a, b) => screwById.get(b).layer - screwById.get(a).layer);
    const topBand = blockedCandidates.slice(0, Math.min(blockedCandidates.length, blueprint.mysteryCount + 6));
    const picked = shuffleWithRng(topBand, rng).slice(0, blueprint.mysteryCount);
    for (const sid of picked) {
      const s = screwById.get(sid);
      s.mystery = true;
      s.initiallyMystery = true;
    }
  }

  recomputeOcclusion(plates, screws);

  return {
    id: blueprint.id,
    key: blueprint.key,
    name: blueprint.name,
    subtitle: blueprint.subtitle,
    trophyId: blueprint.trophyId,
    isDaily: Boolean(blueprint.isDaily),
    dailyCode: blueprint.dailyCode || null,
    dailyLabel: blueprint.dailyLabel || null,
    layerCount: Math.max(...plates.map((p) => p.layer)) + 1,
    plateCount: plates.length,
    screwCount: screws.length,
    totalBoxes: boxQueue.length,
    plates,
    screws,
    boxQueue,
    peelHint: peelOrder
  };
}

const MAIN_LEVEL_COUNT = 5;

function getMainLevelMeta(levelId) {
  const trophy = GAME_CONFIG.trophies.find((t) => t.levelId === levelId) || GAME_CONFIG.trophies[0];
  const metas = [
    null,
    { id: 1, name: '招财福猫', layers: 4, plates: 6, screws: 18, tag: '新手必爽', trophy },
    { id: 2, name: '国潮醒狮', layers: 7, plates: 16, screws: 54, tag: '高能互锁', trophy },
    { id: 3, name: '竹韵胖达', layers: 8, plates: 18, screws: 60, tag: '冰封螺丝', trophy },
    { id: 4, name: '锦鲤跃龙门', layers: 9, plates: 21, screws: 66, tag: '盲盒问号', trophy },
    { id: 5, name: '祥云小龙', layers: 10, plates: 24, screws: 72, tag: '十层终极', trophy }
  ];
  return metas[levelId] || metas[1];
}

function createLevel(levelId) {
  switch (Number(levelId)) {
    case 1:
      return buildLevelInstance(blueprintLevel1());
    case 2:
      return buildLevelInstance(blueprintLevel2());
    case 3:
      return buildLevelInstance(blueprintLevel3());
    case 4:
      return buildLevelInstance(blueprintLevel4());
    case 5:
      return buildLevelInstance(blueprintLevel5());
    default:
      return buildLevelInstance(blueprintLevel1());
  }
}

function createDailyLevel(customSeed = null, customCode = null, customLabel = null) {
  const info = getDailyChallengeInfo();
  const seed = customSeed !== null && customSeed !== undefined ? customSeed : info.seed;
  const code = customCode || info.code;
  const label = customLabel || info.label;
  return buildLevelInstance(blueprintDailyChallenge(seed, label, code));
}

__exp.MAIN_LEVEL_COUNT = MAIN_LEVEL_COUNT;
__exp.getMainLevelMeta = getMainLevelMeta;
__exp.createLevel = createLevel;
__exp.createDailyLevel = createDailyLevel;
},
"core/geometry.js": function(__exp, __req) {
// 2D 琉璃板多边形构造、质心与惯量、刚体旋转变换及精确点在多边形内遮挡检测

function sampleArc(cx, cy, r, startA, endA, steps) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = startA + ((endA - startA) * i) / steps;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }
  return pts;
}

function buildPlateLocalPolygon(spec) {
  const type = spec.shape || 'roundedRect';

  if (type === 'circle') {
    const r = spec.radius || 52;
    const pts = [];
    const segs = 32;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
    }
    return pts;
  }

  if (type === 'hexPlate') {
    const r = spec.radius || 54;
    const bevel = Math.min(spec.bevel || 9, r * 0.28);
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
      const vx = Math.cos(a) * r;
      const vy = Math.sin(a) * r;
      const prevA = ((i + 5) / 6) * Math.PI * 2 - Math.PI / 6;
      const nextA = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 6;
      const px = Math.cos(prevA) * r;
      const py = Math.sin(prevA) * r;
      const nx = Math.cos(nextA) * r;
      const ny = Math.sin(nextA) * r;
      const t1 = bevel / Math.hypot(px - vx, py - vy);
      const t2 = bevel / Math.hypot(nx - vx, ny - vy);
      pts.push({ x: vx + (px - vx) * t1, y: vy + (py - vy) * t1 });
      pts.push({ x: vx + (nx - vx) * t2, y: vy + (ny - vy) * t2 });
    }
    return pts;
  }

  if (type === 'capsule') {
    const w = spec.w || 150;
    const h = spec.h || 48;
    const r = Math.min(w, h) * 0.5;
    if (w >= h) {
      const cx = w * 0.5 - r;
      return [
        ...sampleArc(cx, 0, r, -Math.PI / 2, Math.PI / 2, 10),
        ...sampleArc(-cx, 0, r, Math.PI / 2, (Math.PI * 3) / 2, 10)
      ];
    }
    const cy = h * 0.5 - r;
    return [
      ...sampleArc(0, cy, r, 0, Math.PI, 10),
      ...sampleArc(0, -cy, r, Math.PI, Math.PI * 2, 10)
    ];
  }

  if (type === 'arcBar') {
    const outerR = spec.outerR || 86;
    const innerR = spec.innerR || 46;
    const startA = spec.startAngle ?? -Math.PI * 0.85;
    const endA = spec.endAngle ?? -Math.PI * 0.15;
    const steps = 16;
    const outer = sampleArc(0, 0, outerR, startA, endA, steps);
    const inner = sampleArc(0, 0, innerR, endA, startA, steps);
    return [...outer, ...inner];
  }

  if (type === 'lShape') {
    const w = spec.w || 132;
    const h = spec.h || 124;
    const arm = spec.arm || 44;
    const hw = w * 0.5;
    const hh = h * 0.5;
    // Chamfered L-bracket centered around bounding box origin
    const raw = [
      { x: -hw, y: -hh },
      { x: -hw + arm, y: -hh },
      { x: -hw + arm, y: hh - arm },
      { x: hw, y: hh - arm },
      { x: hw, y: hh },
      { x: -hw, y: hh }
    ];
    return chamferPolygon(raw, 8);
  }

  if (type === 'catEar') {
    const w = spec.w || 88;
    const h = spec.h || 78;
    const raw = [
      { x: 0, y: -h * 0.52 },
      { x: w * 0.5, y: h * 0.42 },
      { x: -w * 0.5, y: h * 0.42 }
    ];
    return chamferPolygon(raw, 14);
  }

  if (type === 'diamond') {
    const w = spec.w || 104;
    const h = spec.h || 128;
    const raw = [
      { x: 0, y: -h * 0.5 },
      { x: w * 0.5, y: 0 },
      { x: 0, y: h * 0.5 },
      { x: -w * 0.5, y: 0 }
    ];
    return chamferPolygon(raw, 14);
  }

  if (type === 'cloud') {
    const w = spec.w || 156;
    const h = spec.h || 78;
    const pts = [];
    const segs = 36;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const lobe = 1 + 0.13 * Math.cos(a * 6);
      pts.push({
        x: Math.cos(a) * (w * 0.46) * lobe,
        y: Math.sin(a) * (h * 0.46) * lobe
      });
    }
    return pts;
  }

  // Default: roundedRect
  const w = spec.w || 140;
  const h = spec.h || 64;
  const r = Math.min(spec.r ?? 16, w * 0.45, h * 0.45);
  const hw = w * 0.5;
  const hh = h * 0.5;
  return [
    ...sampleArc(hw - r, -hh + r, r, -Math.PI / 2, 0, 5),
    ...sampleArc(hw - r, hh - r, r, 0, Math.PI / 2, 5),
    ...sampleArc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, 5),
    ...sampleArc(-hw + r, -hh + r, r, Math.PI, (Math.PI * 3) / 2, 5)
  ];
}

function chamferPolygon(verts, radius) {
  const pts = [];
  const n = verts.length;
  for (let i = 0; i < n; i++) {
    const prev = verts[(i + n - 1) % n];
    const curr = verts[i];
    const next = verts[(i + 1) % n];
    const d1 = Math.hypot(prev.x - curr.x, prev.y - curr.y);
    const d2 = Math.hypot(next.x - curr.x, next.y - curr.y);
    const r = Math.min(radius, d1 * 0.35, d2 * 0.35);
    const p1 = { x: curr.x + ((prev.x - curr.x) / d1) * r, y: curr.y + ((prev.y - curr.y) / d1) * r };
    const p2 = { x: curr.x + ((next.x - curr.x) / d2) * r, y: curr.y + ((next.y - curr.y) / d2) * r };
    const steps = 4;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      pts.push({
        x: omt * omt * p1.x + 2 * omt * t * curr.x + t * t * p2.x,
        y: omt * omt * p1.y + 2 * omt * t * curr.y + t * t * p2.y
      });
    }
  }
  return pts;
}

function computePolygonMetrics(poly) {
  let signedArea2 = 0;
  let cx = 0;
  let cy = 0;
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const p1 = poly[i];
    const p2 = poly[(i + 1) % n];
    const cross = p1.x * p2.y - p2.x * p1.y;
    signedArea2 += cross;
    cx += (p1.x + p2.x) * cross;
    cy += (p1.y + p2.y) * cross;
  }
  const area = Math.abs(signedArea2) * 0.5;
  if (Math.abs(signedArea2) < 1e-5) {
    return { area: 1000, centroid: { x: 0, y: 0 }, inertia: 1800, boundingRadius: 50 };
  }
  const centroid = {
    x: cx / (3 * signedArea2),
    y: cy / (3 * signedArea2)
  };
  let maxFromCentroid = 10;
  let maxFromOrigin = 10;
  let sumR2 = 0;
  for (let i = 0; i < n; i++) {
    const dx = poly[i].x - centroid.x;
    const dy = poly[i].y - centroid.y;
    const r2 = dx * dx + dy * dy;
    sumR2 += r2;
    const rc = Math.sqrt(r2);
    if (rc > maxFromCentroid) maxFromCentroid = rc;
    const ro = Math.hypot(poly[i].x, poly[i].y);
    if (ro > maxFromOrigin) maxFromOrigin = ro;
  }
  const inertia = Math.max(900, (sumR2 / n) * 0.65);
  // boundingRadius 必须包络相对局部原点 (0,0) 与质心的最大半径，确保 arcBar 等偏心异形板的遮挡宽相与点击判定绝不漏判
  const boundingRadius = Math.max(maxFromCentroid, maxFromOrigin);
  return {
    area,
    centroid,
    inertia,
    boundingRadius,
    originRadius: maxFromOrigin,
    centroidRadius: maxFromCentroid
  };
}

function transformPolygonToWorld(localPoly, x, y, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const out = new Array(localPoly.length);
  for (let i = 0; i < localPoly.length; i++) {
    const p = localPoly[i];
    out[i] = {
      x: x + p.x * cos - p.y * sin,
      y: y + p.x * sin + p.y * cos
    };
  }
  return out;
}

function localToWorld(lx, ly, x, y, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: x + lx * cos - ly * sin,
    y: y + lx * sin + ly * cos
  };
}

function worldToLocal(wx, wy, x, y, angle) {
  const dx = wx - x;
  const dy = wy - y;
  const cos = Math.cos(-angle);
  const sin = Math.sin(-angle);
  return {
    x: dx * cos - dy * sin,
    y: dx * sin + dy * cos
  };
}

function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToSegmentSq(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const c1 = vx * wx + vy * wy;
  if (c1 <= 0) return wx * wx + wy * wy;
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) {
    const dx = px - bx;
    const dy = py - by;
    return dx * dx + dy * dy;
  }
  const b = c1 / c2;
  const projX = ax + b * vx;
  const projY = ay + b * vy;
  const dx = px - projX;
  const dy = py - projY;
  return dx * dx + dy * dy;
}

function isPointDeepInsidePolygon(px, py, poly, minMargin = 0) {
  if (!pointInPolygon(px, py, poly)) return false;
  if (minMargin <= 0) return true;
  const minSq = minMargin * minMargin;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if (distToSegmentSq(px, py, poly[j].x, poly[j].y, poly[i].x, poly[i].y) < minSq) {
      return false;
    }
  }
  return true;
}

__exp.buildPlateLocalPolygon = buildPlateLocalPolygon;
__exp.computePolygonMetrics = computePolygonMetrics;
__exp.transformPolygonToWorld = transformPolygonToWorld;
__exp.localToWorld = localToWorld;
__exp.worldToLocal = worldToLocal;
__exp.pointInPolygon = pointInPolygon;
__exp.distToSegmentSq = distToSegmentSq;
__exp.isPointDeepInsidePolygon = isPointDeepInsidePolygon;
},
"core/physicsEngine.js": function(__exp, __req) {
// 真实 2D 物理引擎：单钉铰链重力力矩摆动、0 钉微弹自由落体、实时旋转多边形遮挡检测、琉璃锤碎板碎片物理

const { buildPlateLocalPolygon, computePolygonMetrics, localToWorld, pointInPolygon, transformPolygonToWorld, worldToLocal } = __req("core/geometry.js");

const HINGE_GRAVITY = 3100;
const HINGE_DAMPING = 2.05;
const FALL_GRAVITY = 1520;
const SHARD_GRAVITY = 1350;

function createPlateEntity(spec, index) {
  const localPolygon = buildPlateLocalPolygon(spec);
  const metrics = computePolygonMetrics(localPolygon);
  const x = spec.x;
  const y = spec.y;
  const angle = spec.angle || 0;
  const worldPolygon = transformPolygonToWorld(localPolygon, x, y, angle);

  return {
    id: spec.id || `plate_${index}`,
    index,
    layer: spec.layer,
    color: spec.color,
    shape: spec.shape || 'roundedRect',
    shapeParams: { ...spec },
    x,
    y,
    angle,
    initialX: x,
    initialY: y,
    initialAngle: angle,
    vx: 0,
    vy: 0,
    omega: 0,
    state: 'fixed', // 'fixed' | 'hinged' | 'falling' | 'shattered' | 'gone'
    pivotWorldX: 0,
    pivotWorldY: 0,
    pivotLocalX: 0,
    pivotLocalY: 0,
    hingeTimer: 0,
    settled: true,
    bumpFlash: 0,
    bumpPhase: 0,
    localPolygon,
    localCentroid: metrics.centroid,
    inertia: metrics.inertia,
    boundingRadius: metrics.boundingRadius,
    holesLocal: [],
    worldPolygon
  };
}

function attachHoleLocalCoords(plate, screws) {
  plate.holesLocal = [];
  for (let i = 0; i < screws.length; i++) {
    const s = screws[i];
    if (s.plateId === plate.id) {
      const loc = worldToLocal(s.x, s.y, plate.x, plate.y, plate.angle);
      plate.holesLocal.push({ screwId: s.id, x: loc.x, y: loc.y });
    }
  }
}

function getBoardScrewsForPlate(plateId, screws) {
  const list = [];
  for (let i = 0; i < screws.length; i++) {
    const s = screws[i];
    if (s.plateId === plateId && s.status === 'board') {
      list.push(s);
    }
  }
  return list;
}

function updatePlateAttachment(plate, screws) {
  if (!plate || plate.state === 'falling' || plate.state === 'shattered' || plate.state === 'gone') {
    return null;
  }
  const attached = getBoardScrewsForPlate(plate.id, screws);
  if (attached.length >= 2) {
    plate.state = 'fixed';
    plate.settled = true;
    return null;
  }

  if (attached.length === 1) {
    const pivot = attached[0];
    if (plate.state !== 'hinged') {
      const loc = worldToLocal(pivot.x, pivot.y, plate.x, plate.y, plate.angle);
      plate.state = 'hinged';
      plate.pivotWorldX = pivot.x;
      plate.pivotWorldY = pivot.y;
      plate.pivotLocalX = loc.x;
      plate.pivotLocalY = loc.y;
      plate.hingeTimer = 0;
      plate.settled = false;

      // 若质心几乎位于支点正上方/正下方，施加微小扰动角速度，确保自然顺滑摆开
      const comWorld = localToWorld(
        plate.localCentroid.x,
        plate.localCentroid.y,
        plate.x,
        plate.y,
        plate.angle
      );
      const rX = comWorld.x - pivot.x;
      const rY = comWorld.y - pivot.y;
      if (Math.abs(rX) < 7) {
        const dir = plate.index % 2 === 0 ? 1 : -1;
        plate.omega = dir * (rY <= 0 ? 2.4 : 1.35);
      } else {
        // 轻微顺势起摆感
        plate.omega = Math.sign(rX) * 0.45;
      }
      return { type: 'hinge', plate };
    }
    return null;
  }

  // 0 颗剩余螺丝 -> 微弹起 + 随机角速度自由落体翻滚跌出画面
  plate.state = 'falling';
  plate.settled = false;
  const dir = plate.index % 2 === 0 ? 1 : -1;
  plate.vx = plate.omega * -10 + dir * (34 + (plate.index % 3) * 14);
  plate.vy = -148;
  plate.omega = plate.omega * 0.75 + dir * (2.6 + (plate.index % 4) * 0.45);
  return { type: 'drop', plate };
}

function shatterPlateToShards(plate, rngFn = Math.random) {
  plate.state = 'shattered';
  plate.settled = true;
  const shards = [];
  const count = 24;
  const poly = plate.worldPolygon;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    if (poly[i].x < minX) minX = poly[i].x;
    if (poly[i].x > maxX) maxX = poly[i].x;
    if (poly[i].y < minY) minY = poly[i].y;
    if (poly[i].y > maxY) maxY = poly[i].y;
  }
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;

  for (let i = 0; i < count; i++) {
    let sx = cx;
    let sy = cy;
    for (let tries = 0; tries < 10; tries++) {
      const tx = minX + rngFn() * (maxX - minX);
      const ty = minY + rngFn() * (maxY - minY);
      if (pointInPolygon(tx, ty, poly)) {
        sx = tx;
        sy = ty;
        break;
      }
    }
    const dx = sx - cx;
    const dy = sy - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const burst = 110 + rngFn() * 190;
    const sides = 3 + Math.floor(rngFn() * 3);
    const size = 7 + rngFn() * 11;
    const verts = [];
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2 + (rngFn() - 0.5) * 0.5;
      const rad = size * (0.65 + rngFn() * 0.5);
      verts.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad });
    }
    shards.push({
      x: sx,
      y: sy,
      vx: (dx / dist) * burst + (rngFn() - 0.5) * 90,
      vy: (dy / dist) * burst - 140 - rngFn() * 110,
      angle: rngFn() * Math.PI * 2,
      omega: (rngFn() - 0.5) * 14,
      color: plate.color,
      verts,
      alpha: 0.92,
      life: 1.0 + rngFn() * 0.55,
      maxLife: 1.55
    });
  }
  return shards;
}

function recomputeOcclusion(plates, screws) {
  const revealed = [];
  const activeBlockers = [];
  for (let i = 0; i < plates.length; i++) {
    const p = plates[i];
    if (p.state === 'fixed' || p.state === 'hinged') {
      activeBlockers.push(p);
    }
  }
  // 从高层到低层排序，便于拿到最顶层的挡路板
  activeBlockers.sort((a, b) => b.layer - a.layer);

  for (let i = 0; i < screws.length; i++) {
    const s = screws[i];
    if (s.status !== 'board') {
      s.blocked = false;
      s.blockingPlateId = null;
      continue;
    }

    let blockedBy = null;
    for (let j = 0; j < activeBlockers.length; j++) {
      const q = activeBlockers[j];
      if (q.layer <= s.layer || q.id === s.plateId) continue;
      const dx = s.x - q.x;
      const dy = s.y - q.y;
      const maxR = q.boundingRadius + 6;
      if (dx * dx + dy * dy > maxR * maxR) continue;
      if (pointInPolygon(s.x, s.y, q.worldPolygon)) {
        blockedBy = q;
        break;
      }
    }

    s.blocked = Boolean(blockedBy);
    s.blockingPlateId = blockedBy ? blockedBy.id : null;

    if (s.mystery && !s.blocked) {
      s.mystery = false;
      s.revealAnim = 1.0;
      revealed.push(s);
    }
  }
  return revealed;
}

function stepPhysics(plates, screws, shards, dt) {
  const clampedDt = Math.min(Math.max(dt, 0), 0.1);
  const steps = Math.max(1, Math.ceil(clampedDt / (1 / 60)));
  const subDt = clampedDt / steps;

  for (let step = 0; step < steps; step++) {
    for (let i = 0; i < plates.length; i++) {
      const p = plates[i];
      if (p.bumpFlash > 0) {
        p.bumpFlash = Math.max(0, p.bumpFlash - subDt * 3.2);
        p.bumpPhase += subDt * 48;
      }

      if (p.state === 'hinged') {
        p.hingeTimer += subDt;
        const comWorld = localToWorld(p.localCentroid.x, p.localCentroid.y, p.x, p.y, p.angle);
        const rX = comWorld.x - p.pivotWorldX;
        const rY = comWorld.y - p.pivotWorldY;
        const distSq = rX * rX + rY * rY;
        const I = Math.max(950, p.inertia + distSq);
        const alpha = (rX * HINGE_GRAVITY) / I;

        p.omega += alpha * subDt;
        p.omega *= Math.exp(-HINGE_DAMPING * subDt);
        if (p.omega > 12) p.omega = 12;
        if (p.omega < -12) p.omega = -12;

        p.angle += p.omega * subDt;
        const cosA = Math.cos(p.angle);
        const sinA = Math.sin(p.angle);
        p.x = p.pivotWorldX - (p.pivotLocalX * cosA - p.pivotLocalY * sinA);
        p.y = p.pivotWorldY - (p.pivotLocalX * sinA + p.pivotLocalY * cosA);
        p.worldPolygon = transformPolygonToWorld(p.localPolygon, p.x, p.y, p.angle);

        p.settled =
          p.hingeTimer > 0.35 && Math.abs(p.omega) < 0.045 && Math.abs(alpha) < 0.22;
      } else if (p.state === 'falling') {
        p.vy += FALL_GRAVITY * subDt;
        p.x += p.vx * subDt;
        p.y += p.vy * subDt;
        p.angle += p.omega * subDt;
        p.worldPolygon = transformPolygonToWorld(p.localPolygon, p.x, p.y, p.angle);
        if (p.y > 990) {
          p.state = 'gone';
        }
      }
    }

    if (shards && shards.length > 0) {
      for (let i = shards.length - 1; i >= 0; i--) {
        const sh = shards[i];
        sh.vy += SHARD_GRAVITY * subDt;
        sh.x += sh.vx * subDt;
        sh.y += sh.vy * subDt;
        sh.angle += sh.omega * subDt;
        sh.life -= subDt;
        sh.alpha = Math.max(0, Math.min(0.92, (sh.life / sh.maxLife) * 1.15));
        if (sh.life <= 0 || sh.y > 960) {
          shards.splice(i, 1);
        }
      }
    }
  }

  return recomputeOcclusion(plates, screws);
}

function findTopmostPlateAtPoint(plates, px, py) {
  let best = null;
  for (let i = 0; i < plates.length; i++) {
    const p = plates[i];
    if (p.state !== 'fixed' && p.state !== 'hinged') continue;
    const dx = px - p.x;
    const dy = py - p.y;
    if (dx * dx + dy * dy > (p.boundingRadius + 6) ** 2) continue;
    if (pointInPolygon(px, py, p.worldPolygon)) {
      if (!best || p.layer > best.layer) {
        best = p;
      }
    }
  }
  return best;
}

__exp.createPlateEntity = createPlateEntity;
__exp.attachHoleLocalCoords = attachHoleLocalCoords;
__exp.getBoardScrewsForPlate = getBoardScrewsForPlate;
__exp.updatePlateAttachment = updatePlateAttachment;
__exp.shatterPlateToShards = shatterPlateToShards;
__exp.recomputeOcclusion = recomputeOcclusion;
__exp.stepPhysics = stepPhysics;
__exp.findTopmostPlateAtPoint = findTopmostPlateAtPoint;
},
"render/uiLayout.js": function(__exp, __req) {
// 390×844 逻辑坐标系全场景布局计算（零 DOM 依赖，支持微信/抖音系统胶囊安全区自适应）

const { GAME_CONFIG } = __req("config/iosGameConfig.js");

const W = GAME_CONFIG.designWidth; // 390
const H = GAME_CONFIG.designHeight; // 844

function computeLayout(safeTop = 12, maxBoxes = 2, maxSpares = 5, safeBottom = 0) {
  const topOffset = Math.max(10, Math.min(safeTop, 56));
  const bottomPad = Math.max(18, Math.min(42, (safeBottom || 0) + 8));
  const hudY = topOffset;
  const hudH = 42;

  // 顶部磁吸收纳盒区域
  const boxAreaY = hudY + hudH + 10;
  const boxAreaH = 92;

  // 顶部收纳盒与"下一盒"预告槽位精确分布（绝不重叠）
  const boxRects = [];
  let nextPreviewRect = null;
  if (maxBoxes <= 2) {
    const bw = 122;
    const bh = 82;
    const gap = 10;
    const previewW = 68;
    const totalW = bw * 2 + gap * 2 + previewW;
    const startX = Math.round((W - totalW) * 0.5);
    boxRects.push({ x: startX, y: boxAreaY + 4, w: bw, h: bh });
    boxRects.push({ x: startX + bw + gap, y: boxAreaY + 4, w: bw, h: bh });
    nextPreviewRect = {
      x: startX + (bw + gap) * 2,
      y: boxAreaY + 12,
      w: previewW,
      h: 66
    };
  } else {
    // 开启第 3 个加急盒位时紧凑三等分；下一盒角标置入棋盘左下角（与右下角临时礼盒对称，彻底避让顶部胶囊与飘条提示）
    const bw = 112;
    const bh = 80;
    const gap = 8;
    const totalW = bw * 3 + gap * 2;
    const startX = Math.round((W - totalW) * 0.5);
    for (let i = 0; i < 3; i++) {
      boxRects.push({ x: startX + i * (bw + gap), y: boxAreaY + 6, w: bw, h: bh });
    }
    nextPreviewRect = {
      x: 24,
      y: H - 82 - 18 - 56 - 12 - 36,
      w: 64,
      h: 28,
      compact: true
    };
  }

  // 每个收纳盒内 3 个磁吸孔圆心坐标
  const boxCellCenters = boxRects.map((r) => {
    const cy = r.y + r.h * 0.62;
    const span = r.w * 0.66;
    const left = r.x + (r.w - span) * 0.5;
    return [
      { x: left, y: cy },
      { x: r.x + r.w * 0.5, y: cy },
      { x: left + span, y: cy }
    ];
  });

  // 底部原木道具托盘与黄铜备用螺孔栏
  const toolBarH = 82;
  const toolBarY = H - toolBarH - bottomPad; // 默认 744，iOS Home Indicator 自动抬升
  const spareBarH = 56;
  const spareBarY = toolBarY - spareBarH - 12; // 676
  const spareBarRect = { x: 18, y: spareBarY, w: W - 36, h: spareBarH };

  // 5~8 个黄铜备用螺孔圆心坐标（等距居中不挤边）
  const spareCenters = [];
  const innerPad = maxSpares >= 7 ? 24 : 34;
  const usableW = spareBarRect.w - innerPad * 2;
  const stepX = maxSpares > 1 ? usableW / (maxSpares - 1) : 0;
  for (let i = 0; i < maxSpares; i++) {
    spareCenters.push({
      x: spareBarRect.x + innerPad + i * stepX,
      y: spareBarRect.y + spareBarRect.h * 0.5
    });
  }

  // 临时磁吸礼盒停靠点（位于备用孔栏右上角）
  const magnetHoldPoint = {
    x: spareBarRect.x + spareBarRect.w - 28,
    y: spareBarRect.y - 16
  };

  // 中央琉璃拆板工坊主舞台区域
  const boardTop = boxAreaY + boxAreaH + 8;
  const boardBottom = spareBarY - 12;
  const boardRect = {
    x: 16,
    y: boardTop,
    w: W - 32,
    h: Math.max(360, boardBottom - boardTop)
  };

  // 底部 4 大纯 IAA 激励道具按钮
  const propIds = ['addHole', 'hammer', 'magnet', 'extraBox'];
  const propGap = 9;
  const propMarginX = 16;
  const propW = (W - propMarginX * 2 - propGap * 3) / 4;
  const propButtons = propIds.map((id, i) => ({
    id,
    x: propMarginX + i * (propW + propGap),
    y: toolBarY,
    w: propW,
    h: toolBarH
  }));

  // 顶部 HUD 按钮（左侧避让简洁排版，右侧留出微信/抖音胶囊空间）
  const hudButtons = {
    home: { x: 16, y: hudY + 4, w: 36, h: 34 },
    levelPill: { x: 58, y: hudY + 4, w: 146, h: 34 },
    restart: { x: 210, y: hudY + 4, w: 36, h: 34 },
    sound: { x: 252, y: hudY + 4, w: 36, h: 34 }
  };

  // 琉璃锤取消横幅按钮
  const hammerBanner = {
    x: 24,
    y: boxAreaY + 12,
    w: W - 48,
    h: 58,
    cancelBtn: { x: W - 98, y: boxAreaY + 23, w: 62, h: 36 }
  };

  return {
    topOffset,
    hudY,
    hudH,
    hudButtons,
    boxAreaY,
    boxAreaH,
    boxRects,
    boxCellCenters,
    nextPreviewRect,
    boardRect,
    spareBarRect,
    spareCenters,
    magnetHoldPoint,
    propButtons,
    hammerBanner
  };
}

function hitTestRect(rect, x, y) {
  if (!rect) return false;
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

__exp.W = W;
__exp.H = H;
__exp.computeLayout = computeLayout;
__exp.hitTestRect = hitTestRect;
},
"audio/soundEngine.js": function(__exp, __req) {
// ASMR 级清脆解压声效引擎（纯 Web Audio / wx / tt 兼容，零刺耳锯齿波/粗暴白噪，支持切后台与广告期间自动静音/恢复）

// C 大调五声音阶（C5 -> A6），随 COMBO 悦耳攀升
const PENTATONIC_HZ = [
  523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.51, 1567.98, 1760.0
];

// 轻柔治愈卡林巴和弦音池
const KALIMBA_POOL = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

class SoundEngine {
  constructor(platform = null) {
    this.platform = platform;
    this.ctx = null;
    this.sfxEnabled = true;
    this.bgmEnabled = false; // 默认安静清脆 ASMR 优先，可一键开启稀疏治愈卡林巴氛围
    this._pauseReasons = new Set();
    this.suspendedForSystem = false;
    this._masterOut = null;
    this._kalimbaTimer = null;
    this._kalimbaIdx = 0;
  }

  _getOutputNode(ctx) {
    if (this._masterOut && this._masterOut._ctx === ctx) {
      return this._masterOut;
    }
    try {
      const masterGain = ctx.createGain();
      if (masterGain.gain && typeof masterGain.gain.setValueAtTime === 'function') {
        masterGain.gain.setValueAtTime(0.88, ctx.currentTime || 0);
      }
      if (typeof ctx.createDynamicsCompressor === 'function') {
        const comp = ctx.createDynamicsCompressor();
        if (comp.threshold && typeof comp.threshold.setValueAtTime === 'function') {
          comp.threshold.setValueAtTime(-12, ctx.currentTime || 0);
          comp.knee.setValueAtTime(14, ctx.currentTime || 0);
          comp.ratio.setValueAtTime(4, ctx.currentTime || 0);
          comp.attack.setValueAtTime(0.004, ctx.currentTime || 0);
          comp.release.setValueAtTime(0.12, ctx.currentTime || 0);
        }
        masterGain.connect(comp);
        comp.connect(ctx.destination);
      } else {
        masterGain.connect(ctx.destination);
      }
      masterGain._ctx = ctx;
      this._masterOut = masterGain;
      return masterGain;
    } catch {
      return ctx.destination;
    }
  }

  _ensureContext() {
    if (this.suspendedForSystem) return null;
    if (!this.ctx) {
      try {
        if (this.platform && typeof this.platform.createAudioContext === 'function') {
          this.ctx = this.platform.createAudioContext();
        } else if (typeof globalThis !== 'undefined') {
          const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed' && typeof this.ctx.resume === 'function') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {
        // 忽略首次手势前浏览器的自动播放拦截
      }
    }
    return this.ctx;
  }

  unlock() {
    this._ensureContext();
    if (this.bgmEnabled && !this.suspendedForSystem) {
      this._startKalimbaLoop();
    }
  }

  setSfxEnabled(flag) {
    this.sfxEnabled = Boolean(flag);
  }

  setBgmEnabled(flag) {
    this.bgmEnabled = Boolean(flag);
    if (this.bgmEnabled && !this.suspendedForSystem) {
      this._ensureContext();
      this._startKalimbaLoop();
    } else {
      this._stopKalimbaLoop();
    }
  }

  pauseForSystem(reason = 'system') {
    this._pauseReasons.add(reason);
    this.suspendedForSystem = this._pauseReasons.size > 0;
    this._stopKalimbaLoop();
    if (this.ctx && typeof this.ctx.suspend === 'function') {
      try {
        this.ctx.suspend();
      } catch {
        // ignore
      }
    }
  }

  resumeFromSystem(reason = 'system') {
    this._pauseReasons.delete(reason);
    this.suspendedForSystem = this._pauseReasons.size > 0;
    if (this.suspendedForSystem) return;
    if (this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed' && typeof this.ctx.resume === 'function') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {
        // ignore
      }
    }
    if (this.bgmEnabled) {
      this._startKalimbaLoop();
    }
  }

  _startKalimbaLoop() {
    if (this._kalimbaTimer || !this.bgmEnabled || this.suspendedForSystem) return;
    const scheduleNext = () => {
      if (!this.bgmEnabled || this.suspendedForSystem) {
        this._kalimbaTimer = null;
        return;
      }
      this._playKalimbaNote();
      const delayMs = 1550 + Math.floor(Math.random() * 1150);
      this._kalimbaTimer = setTimeout(scheduleNext, delayMs);
    };
    this._kalimbaTimer = setTimeout(scheduleNext, 600);
  }

  _stopKalimbaLoop() {
    if (this._kalimbaTimer) {
      clearTimeout(this._kalimbaTimer);
      this._kalimbaTimer = null;
    }
  }

  _playKalimbaNote() {
    const ctx = this._ensureContext();
    if (!ctx || !this.bgmEnabled) return;
    const now = ctx.currentTime;
    const freq = KALIMBA_POOL[this._kalimbaIdx % KALIMBA_POOL.length];
    this._kalimbaIdx = (this._kalimbaIdx + (Math.random() > 0.45 ? 2 : 1)) % KALIMBA_POOL.length;

    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();
    const hGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(freq * 2.0, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

    hGain.gain.setValueAtTime(0.0001, now);
    hGain.gain.linearRampToValueAtTime(0.008, now + 0.008);
    hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    harm.connect(hGain);
    hGain.connect(gain);
    gain.connect(this._getOutputNode(ctx));

    osc.start(now);
    harm.start(now);
    osc.stop(now + 1.1);
    harm.stop(now + 0.3);
  }

  // 短促金属微脉冲（棘轮咔哒 / 盒盖啪嗒基础原件）
  _playClickPulse(ctx, startTime, freq, q, volume, dur = 0.018) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const out = this._getOutputNode(ctx);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.62, startTime + dur);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    if (typeof ctx.createBiquadFilter === 'function') {
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, startTime);
      filter.Q.setValueAtTime(q, startTime);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(out);

    osc.start(startTime);
    osc.stop(startTime + dur + 0.005);
  }

  // 圆润木琴 + 琉璃清鸣音
  _playMarimbaGlass(ctx, startTime, freq, volume = 0.12, decay = 0.28) {
    const base = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const oGain = ctx.createGain();

    base.type = 'sine';
    base.frequency.setValueAtTime(freq, startTime);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.99, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay);

    oGain.gain.setValueAtTime(0.0001, startTime);
    oGain.gain.linearRampToValueAtTime(volume * 0.18, startTime + 0.004);
    oGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay * 0.42);

    base.connect(gain);
    overtone.connect(oGain);
    oGain.connect(gain);
    gain.connect(this._getOutputNode(ctx));

    base.start(startTime);
    overtone.start(startTime);
    base.stop(startTime + decay + 0.02);
    overtone.stop(startTime + decay * 0.45 + 0.02);
  }

  // 1. 拧出螺丝：多脉冲金属棘轮「咔哒哒-啵！」+ 连击五声大调琉璃清鸣
  playUnscrew(combo = 1, directMatch = true) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 3 声清脆精密金属棘轮微脉冲
    this._playClickPulse(ctx, now, 2300, 3.2, 0.08, 0.015);
    this._playClickPulse(ctx, now + 0.022, 2850, 3.4, 0.085, 0.015);
    this._playClickPulse(ctx, now + 0.044, 3400, 3.6, 0.09, 0.016);

    // 软糯拔出「啵！」
    const pop = ctx.createOscillator();
    const pGain = ctx.createGain();
    pop.type = 'sine';
    pop.frequency.setValueAtTime(340, now + 0.062);
    pop.frequency.exponentialRampToValueAtTime(directMatch ? 660 : 510, now + 0.11);
    pGain.gain.setValueAtTime(0.0001, now + 0.06);
    pGain.gain.linearRampToValueAtTime(0.11, now + 0.068);
    pGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.125);
    pop.connect(pGain);
    pGain.connect(this._getOutputNode(ctx));
    pop.start(now + 0.06);
    pop.stop(now + 0.13);

    // 匹配进盒时叠加五声大调木琴琉璃清鸣
    if (directMatch) {
      const idx = Math.min(Math.max(0, combo - 1), PENTATONIC_HZ.length - 1);
      this._playMarimbaGlass(ctx, now + 0.075, PENTATONIC_HZ[idx], 0.13, 0.34);
    }
  }

  // 2. 磁吸自动回流：清脆流光「嗖！」升调铃音
  playReflow(stepIndex = 0, combo = 1) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const idx = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, combo - 1 + stepIndex));
    const freq = PENTATONIC_HZ[idx];

    const glide = ctx.createOscillator();
    const gGain = ctx.createGain();
    glide.type = 'sine';
    glide.frequency.setValueAtTime(freq * 0.72, now);
    glide.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
    gGain.gain.setValueAtTime(0.0001, now);
    gGain.gain.linearRampToValueAtTime(0.09, now + 0.015);
    gGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    glide.connect(gGain);
    gGain.connect(this._getOutputNode(ctx));
    glide.start(now);
    glide.stop(now + 0.15);

    this._playMarimbaGlass(ctx, now + 0.03, freq * 1.0, 0.11, 0.28);
  }

  // 3. 满盒 3 颗合盖：磁吸「啪-嗒」弹性合盖 + 晶莹和弦星光
  playBoxClose() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    this._playClickPulse(ctx, now, 1180, 2.2, 0.14, 0.025);
    this._playClickPulse(ctx, now + 0.042, 1920, 2.8, 0.13, 0.022);

    this._playMarimbaGlass(ctx, now + 0.05, 1046.5, 0.11, 0.36);
    this._playMarimbaGlass(ctx, now + 0.095, 1318.51, 0.1, 0.38);
    this._playMarimbaGlass(ctx, now + 0.14, 1567.98, 0.11, 0.42);
  }

  // 4. 被上层板挡住误点：轻敲亚克力「笃-笃」柔和触感声
  playBlocked() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    this._playClickPulse(ctx, now, 520, 4.2, 0.12, 0.035);
    this._playClickPulse(ctx, now + 0.068, 420, 4.2, 0.095, 0.038);
  }

  // 5. 琉璃板摆动 / 自由落体滑落清脆琉璃轻鸣
  playPlateDrop() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    this._playMarimbaGlass(ctx, now, 1480, 0.075, 0.24);
    this._playMarimbaGlass(ctx, now + 0.055, 1975, 0.065, 0.28);
  }

  playPlateHinge() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._playClickPulse(ctx, now, 920, 3.0, 0.065, 0.028);
  }

  // 6. 琉璃锤碎板：暖木锤轻叩 + 晶莹琉璃风铃碎片散落声
  playHammerShatter() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 暖实木敲击低脉冲
    const thud = ctx.createOscillator();
    const tGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(210, now);
    thud.frequency.exponentialRampToValueAtTime(86, now + 0.09);
    tGain.gain.setValueAtTime(0.0001, now);
    tGain.gain.linearRampToValueAtTime(0.18, now + 0.005);
    tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    thud.connect(tGain);
    tGain.connect(this._getOutputNode(ctx));
    thud.start(now);
    thud.stop(now + 0.12);

    // 8 颗清脆琉璃风铃散落清响
    const notes = [1318.5, 1567.9, 1760, 2093, 2349.3, 2637, 1975.5, 1567.9];
    for (let i = 0; i < notes.length; i++) {
      this._playMarimbaGlass(ctx, now + 0.02 + i * 0.028, notes[i], 0.065, 0.24);
    }
  }

  // 7. 冰封螺丝脆裂 / 解冻
  playIceCrack(shattered = false) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._playClickPulse(ctx, now, 3400, 5.0, 0.1, 0.02);
    if (shattered) {
      this._playMarimbaGlass(ctx, now + 0.02, 2093, 0.09, 0.26);
      this._playMarimbaGlass(ctx, now + 0.06, 2637, 0.08, 0.28);
    }
  }

  // 8. 盲盒问号螺揭晓闪烁
  playMysteryReveal() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._playMarimbaGlass(ctx, now, 880, 0.08, 0.22);
    this._playMarimbaGlass(ctx, now + 0.055, 1318.5, 0.095, 0.28);
  }

  // 9. 通关盲盒开箱国潮五声琶音
  playVictory() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    for (let i = 0; i < fanfare.length; i++) {
      this._playMarimbaGlass(ctx, now + i * 0.075, fanfare[i], 0.12, 0.55);
    }
  }

  playUiTap() {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    this._playClickPulse(ctx, ctx.currentTime, 1450, 2.5, 0.065, 0.016);
  }
}

__exp.SoundEngine = SoundEngine;
},
"platform/iosPlatformAdapter.js": function(__exp, __req) {
// iOS Capacitor WKWebView / Web 纯净平台适配层（无任何第三方广告或小游戏 SDK）

const { GAME_CONFIG } = __req("config/iosGameConfig.js");

class PlatformAdapter {
  constructor(env = globalThis) {
    this.env = env || globalThis;
    this.platform = 'ios';
    this.sdk = null;

    this._hideHandlers = [];
    this._showHandlers = [];
    this._challengeCodeHandlers = [];
    this.sidebarSupported = false;
    this.sidebarRevisitVerified = false;

    this._memoryStorage = new Map();
    this._initHooks();
  }

  isIOSMode() {
    return true;
  }

  _initHooks() {
    if (this.env && this.env.document && typeof this.env.document.addEventListener === 'function') {
      this.env.document.addEventListener('visibilitychange', () => {
        if (this.env.document.hidden) {
          for (const fn of this._hideHandlers) fn();
        } else {
          for (const fn of this._showHandlers) fn({});
        }
      });
      try {
        const search = this.env.location && this.env.location.search;
        if (search && typeof URLSearchParams === 'function') {
          const params = new URLSearchParams(search);
          const urlCode = params.get('code') || params.get('challengeCode');
          if (urlCode) this._pendingLaunchCode = String(urlCode);
        }
      } catch {
        // ignore
      }
    }
  }

  consumePendingLaunchCode() {
    const code = this._pendingLaunchCode || null;
    this._pendingLaunchCode = null;
    return code;
  }

  setLatestShareCode(code) {
    this._latestShareCode = code || null;
  }

  onHide(fn) {
    this._hideHandlers.push(fn);
  }

  onShow(fn) {
    this._showHandlers.push(fn);
  }

  onChallengeCode(fn) {
    this._challengeCodeHandlers.push(fn);
  }

  onSidebarRevisit() {}
  setSimulatedAdHandler() {}

  _measureSafeAreaPx() {
    try {
      const doc = this.env && this.env.document;
      if (!doc || !doc.documentElement || typeof this.env.getComputedStyle !== 'function') {
        return { top: 0, bottom: 0 };
      }
      const probe = doc.createElement('div');
      probe.style.cssText =
        'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);';
      doc.documentElement.appendChild(probe);
      const cs = this.env.getComputedStyle(probe);
      const top = parseFloat(cs.paddingTop) || 0;
      const bottom = parseFloat(cs.paddingBottom) || 0;
      probe.remove();
      const vh = this.env.innerHeight || GAME_CONFIG.designHeight;
      const scale = vh > 0 ? vh / GAME_CONFIG.designHeight : 1;
      return {
        top: Math.round(top / scale),
        bottom: Math.round(bottom / scale)
      };
    } catch {
      return { top: 0, bottom: 0 };
    }
  }

  getSafeTop() {
    const insets = this._measureSafeAreaPx();
    if (insets.top > 0) {
      return Math.max(14, Math.min(56, insets.top + 4));
    }
    return 14;
  }

  getSafeBottom() {
    const insets = this._measureSafeAreaPx();
    if (insets.bottom > 0) {
      return Math.max(0, Math.min(36, insets.bottom));
    }
    return 0;
  }

  createAudioContext() {
    const AC = this.env.AudioContext || this.env.webkitAudioContext;
    return AC ? new AC() : null;
  }

  getStorage(key, fallback = null) {
    try {
      if (this.env.localStorage) {
        const raw = this.env.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      }
    } catch {
      // ignore
    }
    return this._memoryStorage.has(key) ? this._memoryStorage.get(key) : fallback;
  }

  setStorage(key, value) {
    this._memoryStorage.set(key, value);
    try {
      if (this.env.localStorage) {
        this.env.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      // ignore
    }
  }

  removeStorage(key) {
    this._memoryStorage.delete(key);
    try {
      if (this.env.localStorage) {
        this.env.localStorage.removeItem(key);
      }
    } catch {
      // ignore
    }
  }

  loadImage(assetKey, relativePath) {
    return new Promise((resolve) => {
      const inlineMap = this.env.__LIULI_INLINE_ASSETS__ || null;
      const src = (inlineMap && inlineMap[assetKey]) || relativePath;
      if (typeof this.env.Image !== 'function') {
        resolve(null);
        return;
      }
      try {
        const img = new this.env.Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      } catch {
        resolve(null);
      }
    });
  }

  vibrateShort() {}

  shareChallenge(title, code) {
    try {
      if (this.env.navigator?.clipboard?.writeText && code) {
        this.env.navigator.clipboard.writeText(`${title} 挑战码：${code}`);
      }
    } catch {
      // ignore
    }
    return { ok: true, mode: 'web_copy', code };
  }

  postOpenDataMessage() {
    return false;
  }

  getSharedCanvas() {
    return null;
  }

  startHighlightRecording() {
    return false;
  }

  stopHighlightRecording() {
    return false;
  }

  canShareHighlightVideo() {
    return false;
  }

  shareHighlightVideo() {
    return { ok: false };
  }

  promptChallengeCode(defaultCode = '') {
    if (typeof this.env.prompt === 'function') {
      const val = this.env.prompt('请输入好友分享的 6 位挑战码（如 LIULI-XXXXXX）：', defaultCode);
      return Promise.resolve(val ? String(val).trim() : null);
    }
    return Promise.resolve(null);
  }
}

__exp.PlatformAdapter = PlatformAdapter;
},
"render/canvasRenderer.js": function(__exp, __req) {
// 商业级全 Canvas 2D 渲染器（390×844 逻辑坐标、高 DPR 锐利绘制、零 DOM 割裂）

const { GAME_CONFIG } = __req("config/iosGameConfig.js");
const { computeLayout, H, W } = __req("render/uiLayout.js");
const { getMainLevelMeta } = __req("core/levelDesigns.js");

const FONT_FAMILY =
  '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", -apple-system, sans-serif';

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function tracePolygonPath(ctx, pts) {
  if (!pts || pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.closePath();
}

const NO_LINE_START = new Set(['，', '。', '、', '！', '？', '：', '；', '）', '》', '”', '’', '.', ',', '!', '?']);

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = String(text).split('');
  let line = '';
  let curY = y;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      if (NO_LINE_START.has(ch)) {
        // 避头标点与前一字同行，绝不孤零零落在行首
        ctx.fillText(test, x, curY);
        line = '';
        curY += lineHeight;
      } else {
        ctx.fillText(line, x, curY);
        line = ch;
        curY += lineHeight;
      }
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

class CanvasRenderer {
  constructor(ctx, assetsMap) {
    this.ctx = ctx;
    this.assets = assetsMap || {};
    this.time = 0;
    this.hitRegions = [];
  }

  setAssets(assetsMap) {
    this.assets = assetsMap || {};
  }

  _regHit(id, rect, payload = null) {
    this.hitRegions.push({ id, rect, payload });
  }

  hitTest(x, y) {
    // 反向命中：最后绘制的最顶层元素优先响应
    for (let i = this.hitRegions.length - 1; i >= 0; i--) {
      const h = this.hitRegions[i];
      const r = h.rect;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return h;
      }
    }
    return null;
  }

  render(appState, dt = 0.016) {
    this.time += dt;
    this.hitRegions = [];
    const ctx = this.ctx;
    ctx.save();
    ctx.textBaseline = 'middle';

    // 1. 统一暖光治愈原木工坊桌面底板
    this._drawStudioBackground(ctx);

    if (appState.scene === 'SPLASH_HEALTH') {
      
    } else if (appState.scene === 'HOME') {
      this._drawHomeScene(ctx, appState);
    } else if (appState.scene === 'PLAYING') {
      this._drawPlayingScene(ctx, appState);
    } else if (appState.scene === 'TROPHY_SHELF') {
      this._drawTrophyShelf(ctx, appState);
    } else if (appState.scene === 'LEADERBOARD') {
      this._drawLeaderboard(ctx, appState);
    } else if (appState.scene === 'POSTER') {
      this._drawPosterScene(ctx, appState);
    }

    // 2. 局内胜负浮层
    if (appState.scene === 'PLAYING' && appState.engine) {
      if (appState.engine.status === 'VICTORY') {
        this._drawVictoryOverlay(ctx, appState);
      } else if (appState.engine.status === 'FAIL') {
        this._drawFailOverlay(ctx, appState);
      }
    }

    // 3. 全局置顶弹窗（12+ / 隐私 / 工坊补给 / 挑战码 / 盲盒特写）
    if (appState.modal) {
      this._drawModal(ctx, appState);
    }

    // 4. 全局轻提示 Toast（仅在局内显示引擎内提示，避免退出局内后残留冻结在首页/弹窗标题上）
    const activeToast =
      appState.globalToast || (appState.scene === 'PLAYING' ? appState.engine?.toast : null);
    if (activeToast && activeToast.text) {
      this._drawToast(ctx, activeToast.text, appState.safeTop, Boolean(appState.modal));
    }

    ctx.restore();
  }

  _drawStudioBackground(ctx) {
    const bg = this.assets.bg_studio;
    if (bg && bg.width > 0 && bg.height > 0) {
      const scale = Math.max(W / bg.width, H / bg.height);
      const dw = bg.width * scale;
      const dh = bg.height * scale;
      ctx.drawImage(bg, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#F6E7D1');
      g.addColorStop(1, '#E6C7A0');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    // 顶部柔和暖光渐变，保证顶部文字和盒子通透清晰
    const topWash = ctx.createLinearGradient(0, 0, 0, 170);
    topWash.addColorStop(0, 'rgba(255, 250, 240, 0.55)');
    topWash.addColorStop(1, 'rgba(255, 250, 240, 0)');
    ctx.fillStyle = topWash;
    ctx.fillRect(0, 0, W, 170);
  }

  

  // ==================== 2. 首页工坊展示厅 ====================
  _drawHomeScene(ctx, appState) {
    const safeTop = appState.safeTop || 14;
    const profile = appState.profile;
    const selectedLevelId = appState.selectedLevelId || 1;
    const lvlMeta = getMainLevelMeta(selectedLevelId);

    // 顶部合规与设置栏（避让右上角胶囊）
    const topY = safeTop + 2;
    const ageRect = { x: 16, y: topY, w: 46, h: 30 };
    roundRectPath(ctx, ageRect.x, ageRect.y, ageRect.w, ageRect.h, 15);
    ctx.fillStyle = '#E5505B';
    ctx.fill();
    ctx.fillStyle = '#FFFDF9';
    ctx.textAlign = 'center';
    ctx.font = `800 13px ${FONT_FAMILY}`;
    ctx.fillText('12+', ageRect.x + ageRect.w * 0.5, ageRect.y + 15);
    this._regHit('open_age', ageRect);

    const privRect = { x: 68, y: topY, w: 58, h: 30 };
    roundRectPath(ctx, privRect.x, privRect.y, privRect.w, privRect.h, 15);
    ctx.fillStyle = 'rgba(255, 250, 241, 0.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(182, 138, 92, 0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#6B492C';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText('隐私指引', privRect.x + privRect.w * 0.5, privRect.y + 15);
    this._regHit('open_privacy', privRect);

    // 音效开关按钮（放在中右偏左，绝不被微信/抖音胶囊遮挡）
    const sfxRect = { x: 132, y: topY, w: 72, h: 30 };
    roundRectPath(ctx, sfxRect.x, sfxRect.y, sfxRect.w, sfxRect.h, 15);
    ctx.fillStyle = 'rgba(255, 250, 241, 0.88)';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6B492C';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(
      profile.sfxEnabled ? '声效 开' : '声效 关',
      sfxRect.x + sfxRect.w * 0.5,
      sfxRect.y + 15
    );
    this._regHit('toggle_sfx', sfxRect);

    // 卡林巴轻音乐开关
    const bgmRect = { x: 210, y: topY, w: 74, h: 30 };
    roundRectPath(ctx, bgmRect.x, bgmRect.y, bgmRect.w, bgmRect.h, 15);
    ctx.fillStyle = profile.bgmEnabled ? 'rgba(252, 232, 196, 0.94)' : 'rgba(255, 250, 241, 0.88)';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6B492C';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(
      profile.bgmEnabled ? '卡林巴 开' : '卡林巴 关',
      bgmRect.x + bgmRect.w * 0.5,
      bgmRect.y + 15
    );
    this._regHit('toggle_bgm', bgmRect);

    // 品牌标题区
    const titleY = topY + 62;
    ctx.textAlign = 'center';
    ctx.save();
    ctx.shadowColor = 'rgba(255, 248, 236, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 34px ${FONT_FAMILY}`;
    ctx.fillText('琉璃拧螺丝', W * 0.5, titleY);
    ctx.restore();

    roundRectPath(ctx, W * 0.5 - 86, titleY + 24, 172, 26, 13);
    ctx.fillStyle = 'rgba(232, 83, 94, 0.14)';
    ctx.fill();
    ctx.fillStyle = '#B83944';
    ctx.font = `700 13px ${FONT_FAMILY}`;
    ctx.fillText('国潮解压工坊 · 真物理拆板', W * 0.5, titleY + 37);

    // 中央 Pop Mart 琉璃潮玩展示橱窗卡片（完美融合 #FBF5EA 米白底，零拼贴割裂）
    const cardX = 24;
    const cardY = titleY + 64;
    const cardW = W - 48;
    const cardH = 310;

    ctx.save();
    ctx.shadowColor = 'rgba(122, 78, 38, 0.16)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(222, 189, 142, 0.85)';
    ctx.stroke();
    ctx.restore();

    // 顶部关卡小徽章
    const cleared = Boolean(profile.unlockedTrophies?.[lvlMeta.trophy.id]);
    roundRectPath(ctx, W * 0.5 - 82, cardY + 14, 164, 26, 13);
    ctx.fillStyle = cleared ? 'rgba(36, 188, 149, 0.15)' : 'rgba(244, 169, 41, 0.16)';
    ctx.fill();
    ctx.fillStyle = cleared ? '#127D62' : '#A66208';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(
      cleared
        ? `★ 已珍藏 · 第 ${lvlMeta.id} 关 ${lvlMeta.name}`
        : `待解锁 · 第 ${lvlMeta.id} 关 ${lvlMeta.name}`,
      W * 0.5,
      cardY + 27
    );

    // 潮玩高清实体图（带轻盈呼吸悬浮光圈）
    const floatY = Math.sin(this.time * 2.2) * 3.5;
    this._drawFramedTrophy(ctx, lvlMeta.trophy.assetKey, W * 0.5, cardY + 132 + floatY, 82, true);

    // 关卡参数摘要标签
    ctx.fillStyle = '#735337';
    ctx.font = `600 13px ${FONT_FAMILY}`;
    ctx.fillText(
      `${lvlMeta.layers} 层琉璃 · ${lvlMeta.plates} 块造型板 · ${lvlMeta.screws} 颗螺丝 · ${lvlMeta.tag}`,
      W * 0.5,
      cardY + 230
    );

    // 5 关快速切换胶囊条（置于卡片底部内侧，清晰不挤）
    const chipNames = ['1福猫', '2醒狮', '3胖达', '4锦鲤', '5小龙'];
    const chipGap = 6;
    const chipPad = 14;
    const chipW = (cardW - chipPad * 2 - chipGap * 4) / 5;
    const chipY = cardY + 254;
    for (let i = 0; i < 5; i++) {
      const lid = i + 1;
      const cx = cardX + chipPad + i * (chipW + chipGap);
      const isSel = lid === selectedLevelId;
      const isDone = Boolean(profile.unlockedTrophies?.[GAME_CONFIG.trophies[i].id]);
      const chipRect = { x: cx, y: chipY, w: chipW, h: 38 };
      roundRectPath(ctx, chipRect.x, chipRect.y, chipRect.w, chipRect.h, 12);
      if (isSel) {
        ctx.fillStyle = '#E8535E';
        ctx.fill();
      } else {
        ctx.fillStyle = isDone ? '#E8F7F2' : '#F3E7D3';
        ctx.fill();
        ctx.strokeStyle = isDone ? '#7ED6BC' : '#DFC7A4';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.fillStyle = isSel ? '#FFFFFF' : isDone ? '#157A5F' : '#6A4B2F';
      ctx.font = `700 12px ${FONT_FAMILY}`;
      ctx.fillText(chipNames[i], chipRect.x + chipRect.w * 0.5, chipRect.y + 19);
      this._regHit(`select_level_${lid}`, chipRect, { levelId: lid });
    }

    // 主行动 CTA 按钮（若有中局存档，自动展示「继续拆板」+「重选开局」）
    const ctaY = cardY + cardH + 22;
    if (appState.hasSavedRun) {
      const contRect = { x: 24, y: ctaY, w: 236, h: 58 };
      this._drawGlossyButton(ctx, contRect, '继续上次拆板', '#E9505C', '#C42E3B', 19);
      this._regHit('resume_saved', contRect);

      const newRect = { x: 268, y: ctaY, w: 98, h: 58 };
      this._drawGlossyButton(ctx, newRect, `玩第${selectedLevelId}关`, '#F2A324', '#C4770A', 15);
      this._regHit('start_selected', newRect);
    } else {
      const playRect = { x: 24, y: ctaY, w: W - 48, h: 58 };
      this._drawGlossyButton(
        ctx,
        playRect,
        `开始拆板 · 第 ${selectedLevelId} 关 ${lvlMeta.name}`,
        '#E9505C',
        '#C42E3B',
        18
      );
      this._regHit('start_selected', playRect);
    }

    // 次级三宫格核心玩法卡片（每日同关 / 潮玩陈列柜 / 工坊玉榜）
    const subY = ctaY + 74;
    const subGap = 10;
    const subW = (W - 48 - subGap * 2) / 3;
    const subH = 88;
    const unlockedCount = Object.values(profile.unlockedTrophies || {}).filter(Boolean).length;
    const subCards = [
      {
        id: 'start_daily',
        title: '每日同关',
        sub: appState.dailyInfo?.label || '全国同图',
        accent: '#E89220',
        bg: '#FFF6E5',
        icon: 'calendar'
      },
      {
        id: 'open_shelf',
        title: '潮玩陈列柜',
        sub: `已藏 ${unlockedCount} / 5`,
        accent: '#1EA682',
        bg: '#ECFAF5',
        icon: 'trophy'
      },
      {
        id: 'open_leaderboard',
        title: '工坊玉榜',
        sub: '大师竞速',
        accent: '#358FD8',
        bg: '#EDF6FE',
        icon: 'rank'
      }
    ];

    for (let i = 0; i < subCards.length; i++) {
      const c = subCards[i];
      const rx = 24 + i * (subW + subGap);
      const rect = { x: rx, y: subY, w: subW, h: subH };
      ctx.save();
      ctx.shadowColor = 'rgba(116, 74, 34, 0.12)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 18);
      ctx.fillStyle = c.bg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(214, 179, 134, 0.65)';
      ctx.stroke();
      ctx.restore();

      this._drawHomeMiniIcon(ctx, c.icon, rect.x + rect.w * 0.5, rect.y + 27, c.accent);
      ctx.fillStyle = '#4A2E19';
      ctx.font = `800 14px ${FONT_FAMILY}`;
      ctx.fillText(c.title, rect.x + rect.w * 0.5, rect.y + 56);
      ctx.fillStyle = c.accent;
      ctx.font = `700 11px ${FONT_FAMILY}`;
      ctx.fillText(c.sub, rect.x + rect.w * 0.5, rect.y + 74);

      this._regHit(c.id, rect);
    }

    // 底部辅助条：同关挑战码 + 工坊令牌 / 平台复访礼
    const footY = subY + subH + 14;
    const footH = 44;
    const halfW = (W - 48 - 10) * 0.5;

    const codeRect = { x: 24, y: footY, w: halfW, h: footH };
    roundRectPath(ctx, codeRect.x, codeRect.y, codeRect.w, codeRect.h, 14);
    ctx.fillStyle = 'rgba(255, 250, 242, 0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(202, 165, 118, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#6A4728';
    ctx.font = `700 13px ${FONT_FAMILY}`;
    ctx.fillText('好友挑战码同关', codeRect.x + codeRect.w * 0.5, codeRect.y + 22);
    this._regHit('open_code_modal', codeRect);

    const sideRect = { x: 24 + halfW + 10, y: footY, w: halfW, h: footH };
    if (appState.isIOS) {
      const tokens = profile.workshopTokens ?? 3;
      roundRectPath(ctx, sideRect.x, sideRect.y, sideRect.w, sideRect.h, 14);
      ctx.fillStyle = 'rgba(255, 243, 219, 0.95)';
      ctx.fill();
      ctx.strokeStyle = '#E5AE54';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#9B5A06';
      ctx.font = `700 13px ${FONT_FAMILY}`;
      ctx.fillText(`工坊令牌 · ${tokens} 枚`, sideRect.x + sideRect.w * 0.5, sideRect.y + 22);
      this._regHit('open_workshop_tokens', sideRect);
    } else {
      
    }
  }

  _drawHomeMiniIcon(ctx, icon, cx, cy, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    if (icon === 'calendar') {
      roundRectPath(ctx, cx - 12, cy - 10, 24, 21, 5);
      ctx.stroke();
      ctx.fillRect(cx - 12, cy - 10, 24, 6);
      ctx.beginPath();
      ctx.arc(cx - 4, cy + 4, 2, 0, Math.PI * 2);
      ctx.arc(cx + 4, cy + 4, 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (icon === 'trophy') {
      ctx.beginPath();
      ctx.arc(cx, cy - 3, 9, 0, Math.PI);
      ctx.lineTo(cx - 9, cy - 10);
      ctx.lineTo(cx + 9, cy - 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(cx - 2, cy + 5, 4, 6);
      ctx.fillRect(cx - 7, cy + 10, 14, 3);
    } else {
      ctx.fillRect(cx - 11, cy + 1, 6, 10);
      ctx.fillRect(cx - 3, cy - 7, 6, 18);
      ctx.fillRect(cx + 5, cy - 2, 6, 13);
    }
    ctx.restore();
  }

  // ==================== 3. 主玩法场景（真实 2D 物理拧螺丝拆板） ====================
  _drawPlayingScene(ctx, appState) {
    const engine = appState.engine;
    if (!engine || !engine.level) return;
    const layout = engine.getLayout();

    // 3.1 顶部 HUD 栏
    this._drawPlayingHud(ctx, engine, appState, layout);

    // 3.3 中央暖木雕刻工坊棋盘
    this._drawWorkshopBoardFrame(ctx, layout.boardRect);

    // 3.2 顶部磁吸 3 消收纳盒 + 下一盒预告（3 盒模式下紧凑下一盒角标位于棋盘右上角，故在棋盘框之上绘制）
    if (engine.hammerMode) {
      this._drawHammerBanner(ctx, layout);
    } else {
      this._drawTopBoxes(ctx, engine, layout);
    }

    // 3.4 按层级由底到顶交替绘制：每层琉璃亚克力板 + 该层螺丝（实现真实半透明叠压透视！）
    this._drawPlatesAndScrews(ctx, engine);

    // 3.5 飞行中螺丝（540°拔出显露螺杆 + 磁吸回流金色流光）
    this._drawFlyingScrews(ctx, engine);

    // 3.6 琉璃碎片、粒子与飘字、锤击动效、新手第 1 步手指引导
    this._drawShardsAndParticles(ctx, engine);
    if (engine.hammerAnim) this._drawHammerSwing(ctx, engine.hammerAnim);
    if (engine.tutorialScrewId && engine.status === 'PLAYING') {
      this._drawTutorialFinger(ctx, engine);
    }

    // 3.7 底部黄铜备用螺孔槽（5 -> 7 孔）+ 临时磁吸礼盒角标
    this._drawSpareBar(ctx, engine, layout);

    // 3.8 底部 4 大工坊道具原木托盘
    this._drawPropTray(ctx, engine, layout, Boolean(appState.isIOS));
  }

  _drawPlayingHud(ctx, engine, appState, layout) {
    const hb = layout.hudButtons;
    const drawSmallBtn = (rect, label, hitId) => {
      roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 12);
      ctx.fillStyle = 'rgba(255, 250, 241, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(196, 155, 108, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#5B3A1E';
      ctx.textAlign = 'center';
      ctx.font = `800 15px ${FONT_FAMILY}`;
      ctx.fillText(label, rect.x + rect.w * 0.5, rect.y + rect.h * 0.5 + 0.5);
      this._regHit(hitId, rect);
    };

    drawSmallBtn(hb.home, '⌂', 'game_home');

    // 关卡名与进度胶囊
    const lp = hb.levelPill;
    roundRectPath(ctx, lp.x, lp.y, lp.w, lp.h, 12);
    ctx.fillStyle = 'rgba(255, 250, 241, 0.94)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 155, 108, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B2E19';
    ctx.font = `800 12.5px ${FONT_FAMILY}`;
    const shortTitle = engine.level.isDaily ? '每日同关' : engine.level.name;
    ctx.fillText(
      `${shortTitle} · ${engine.completedBoxes}/${engine.level.totalBoxes}盒`,
      lp.x + lp.w * 0.5,
      lp.y + 12
    );
    ctx.fillStyle = '#9D6A3B';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    const comboStr = engine.combo >= 2 ? `  COMBO×${engine.combo}` : '';
    ctx.fillText(
      `${formatDuration(engine.elapsedSec)}${comboStr}`,
      lp.x + lp.w * 0.5,
      lp.y + 25.5
    );

    drawSmallBtn(hb.restart, '↺', 'game_restart');
    drawSmallBtn(hb.sound, appState.profile.sfxEnabled ? '♪' : '✕', 'toggle_sfx');
  }

  _drawHammerBanner(ctx, layout) {
    const b = layout.hammerBanner;
    ctx.save();
    ctx.shadowColor = 'rgba(180, 110, 12, 0.25)';
    ctx.shadowBlur = 16;
    roundRectPath(ctx, b.x, b.y, b.w, b.h, 18);
    const g = ctx.createLinearGradient(b.x, b.y, b.x + b.w, b.y);
    g.addColorStop(0, '#FFF2CC');
    g.addColorStop(1, '#FFE19C');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#E59A1B';
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#7A4604';
    ctx.font = `800 14px ${FONT_FAMILY}`;
    ctx.fillText('琉璃锤瞄准中：点击任意琉璃板震碎！', b.x + 14, b.y + b.h * 0.5);

    const cb = b.cancelBtn;
    roundRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 12);
    ctx.fillStyle = '#E6535E';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 13px ${FONT_FAMILY}`;
    ctx.fillText('取消', cb.x + cb.w * 0.5, cb.y + cb.h * 0.5);
    this._regHit('cancel_hammer', cb);
  }

  _drawTopBoxes(ctx, engine, layout) {
    for (let i = 0; i < layout.boxRects.length; i++) {
      const rect = layout.boxRects[i];
      const box = engine.activeBoxes[i];
      const cells = layout.boxCellCenters[i];

      if (!box) {
        // 已无剩余盒子时显示柔和完成空槽
        roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 18);
        ctx.fillStyle = 'rgba(255, 250, 240, 0.45)';
        ctx.fill();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = 'rgba(182, 146, 104, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#9D7B57';
        ctx.font = `700 12px ${FONT_FAMILY}`;
        ctx.fillText('已清空', rect.x + rect.w * 0.5, rect.y + rect.h * 0.5);
        continue;
      }

      const pal = GAME_CONFIG.colors[box.color] || GAME_CONFIG.colors.red;
      ctx.save();

      // 弹入 / 滑出弹性动画变换
      let scale = 1;
      let offsetY = 0;
      let alpha = 1;
      if (box.state === 'entering') {
        const t = Math.min(1, box.animT);
        scale = 0.72 + 0.28 * (1 + Math.sin(t * Math.PI) * 0.14);
        offsetY = (1 - t) * -22;
        alpha = Math.min(1, t * 1.4);
      } else if (box.state === 'exiting') {
        const t = Math.min(1, box.animT);
        offsetY = -t * 36;
        scale = 1 - t * 0.15;
        alpha = Math.max(0, 1 - t * 1.25);
      }

      const cx = rect.x + rect.w * 0.5;
      const cy = rect.y + rect.h * 0.5;
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy + offsetY);
      ctx.scale(scale, scale);
      ctx.translate(-cx, -cy);

      // 盒体柔和投影
      ctx.save();
      ctx.shadowColor = 'rgba(92, 54, 22, 0.18)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 16);
      ctx.fillStyle = pal.boxShell;
      ctx.fill();
      ctx.restore();

      // 盒子立体厚底边与边框
      roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 16);
      ctx.lineWidth = 2;
      ctx.strokeStyle = pal.boxAccent;
      ctx.stroke();

      // 顶部磁吸顶盖色条 + 颜色槽型标识
      ctx.save();
      roundRectPath(ctx, rect.x + 1, rect.y + 1, rect.w - 2, 26, 15);
      ctx.fillStyle = pal.boxAccent;
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      roundRectPath(ctx, rect.x + 6, rect.y + 4, rect.w - 12, 7, 4);
      ctx.fill();
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 11.5px ${FONT_FAMILY}`;
      ctx.fillText(`${pal.name} ${pal.slotGlyph}`, rect.x + rect.w * 0.5, rect.y + 14.5);

      // 白色内胆磁吸托盘
      roundRectPath(ctx, rect.x + 7, rect.y + 31, rect.w - 14, rect.h - 38, 12);
      ctx.fillStyle = '#FFFDF9';
      ctx.fill();

      // 3 个磁吸凹槽 & 已落入的螺丝
      for (let c = 0; c < 3; c++) {
        const pt = cells[c];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 13.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(130, 102, 74, 0.12)';
        ctx.fill();
        ctx.strokeStyle = pal.boxShell;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (box.slots[c]) {
          this._drawScrewHead(ctx, pt.x, pt.y, 12.2, box.color, 0, false, 0, false, false);
        } else {
          // 空槽淡印槽型符号，一眼辨色
          ctx.save();
          ctx.globalAlpha = 0.35;
          this._drawSlotSymbol(ctx, pt.x, pt.y, 5.2, pal.slot, pal.boxDeep);
          ctx.restore();
        }
      }

      // 满盒 3 颗瞬间：半透明琉璃盒盖弹性合拢 + 金扣闪光
      if (box.state === 'closing' || box.state === 'exiting') {
        const lidH = (rect.h - 24) * (box.state === 'exiting' ? 1 : box.lidProgress);
        ctx.save();
        roundRectPath(ctx, rect.x + 2, rect.y + 24, rect.w - 4, Math.max(8, lidH), 14);
        ctx.fillStyle = pal.boxAccent;
        ctx.globalAlpha = 0.88;
        ctx.fill();
        if (lidH > 22) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#FFF7C2';
          ctx.font = `900 13px ${FONT_FAMILY}`;
          ctx.fillText('★ 封箱完成', rect.x + rect.w * 0.5, rect.y + 24 + lidH * 0.5);
        }
        ctx.restore();
      }

      ctx.restore();
    }

    // 下一盒预告槽
    const nr = layout.nextPreviewRect;
    if (nr) {
      const nextColor = engine.boxQueue[0];
      roundRectPath(ctx, nr.x, nr.y, nr.w, nr.h, 14);
      ctx.fillStyle = 'rgba(255, 250, 241, 0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(196, 155, 108, 0.65)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      if (nr.compact) {
        if (nextColor) {
          const pal = GAME_CONFIG.colors[nextColor];
          ctx.textAlign = 'left';
          ctx.fillStyle = '#87603B';
          ctx.font = `700 10px ${FONT_FAMILY}`;
          ctx.fillText('下盒', nr.x + 6, nr.y + 15);
          this._drawScrewHead(ctx, nr.x + nr.w - 15, nr.y + 15, 9, nextColor, 0, false, 0, false, false);
        } else {
          ctx.textAlign = 'center';
          ctx.fillStyle = '#9D7B57';
          ctx.font = `700 10px ${FONT_FAMILY}`;
          ctx.fillText('终盒', nr.x + nr.w * 0.5, nr.y + 15);
        }
      } else {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#87603B';
        ctx.font = `700 11px ${FONT_FAMILY}`;
        ctx.fillText('下一盒', nr.x + nr.w * 0.5, nr.y + 16);
        if (nextColor) {
          const pal = GAME_CONFIG.colors[nextColor];
          this._drawScrewHead(ctx, nr.x + nr.w * 0.5, nr.y + 42, 13.5, nextColor, 0, false, 0, false, false);
        } else {
          ctx.fillStyle = '#A88A6B';
          ctx.font = `700 11px ${FONT_FAMILY}`;
          ctx.fillText('最后收官', nr.x + nr.w * 0.5, nr.y + 42);
        }
      }
    }
  }

  _drawWorkshopBoardFrame(ctx, rect) {
    ctx.save();
    // 奶油雕刻工坊底板
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 24);
    const bg = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
    bg.addColorStop(0, 'rgba(252, 244, 231, 0.88)');
    bg.addColorStop(1, 'rgba(243, 228, 204, 0.84)');
    ctx.fillStyle = bg;
    ctx.fill();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(205, 169, 124, 0.72)';
    ctx.stroke();

    // 柔和内阴影描边
    roundRectPath(ctx, rect.x + 4, rect.y + 4, rect.w - 8, rect.h - 8, 20);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.stroke();

    // 细腻工坊洞洞板纹理点阵（极淡不抢戏）
    ctx.fillStyle = 'rgba(176, 138, 96, 0.14)';
    const step = 28;
    for (let gx = rect.x + 24; gx < rect.x + rect.w - 18; gx += step) {
      for (let gy = rect.y + 24; gy < rect.y + rect.h - 18; gy += step) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawPlatesAndScrews(ctx, engine) {
    const openColors = new Set(
      engine.activeBoxes
        .filter((b) => b && (b.state === 'open' || b.state === 'entering') && b.reservedCount < 3)
        .map((b) => b.color)
    );

    const maxLayer = engine.level?.layerCount || 10;
    const fixedOrHingedByLayer = new Map();
    const fallingPlates = [];

    for (let i = 0; i < engine.plates.length; i++) {
      const p = engine.plates[i];
      if (p.state === 'gone' || p.state === 'shattered') continue;
      if (p.state === 'falling') {
        fallingPlates.push(p);
      } else {
        if (!fixedOrHingedByLayer.has(p.layer)) fixedOrHingedByLayer.set(p.layer, []);
        fixedOrHingedByLayer.get(p.layer).push(p);
      }
    }

    const screwsByLayer = new Map();
    for (let i = 0; i < engine.screws.length; i++) {
      const s = engine.screws[i];
      if (s.status !== 'board') continue;
      if (!screwsByLayer.has(s.layer)) screwsByLayer.set(s.layer, []);
      screwsByLayer.get(s.layer).push(s);
    }

    // 严格按物理层序交替渲染，使上层半透明琉璃板真实柔和覆盖下层螺丝！
    for (let layer = 0; layer < maxLayer; layer++) {
      const lp = fixedOrHingedByLayer.get(layer) || [];
      for (let i = 0; i < lp.length; i++) {
        this._drawAcrylicPlate(ctx, lp[i], engine.hammerMode);
      }
      const ls = screwsByLayer.get(layer) || [];
      for (let i = 0; i < ls.length; i++) {
        const s = ls[i];
        // 若该螺丝原所属板已碎，绘一个精致黄铜底板钉孔衬托
        if (!s.plateId) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, 17, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(130, 92, 52, 0.2)';
          ctx.fill();
        }
        const matchOpen = !s.blocked && s.iceLayers === 0 && !s.mystery && openColors.has(s.color);
        this._drawScrewHead(
          ctx,
          s.x,
          s.y,
          GAME_CONFIG.rules.screwRadius,
          s.color,
          0,
          s.blocked,
          s.iceLayers,
          s.mystery,
          matchOpen,
          s.revealAnim,
          s.iceCrackAnim
        );
      }
    }

    // 自由落体中的板绘制在最顶层
    for (let i = 0; i < fallingPlates.length; i++) {
      this._drawAcrylicPlate(ctx, fallingPlates[i], false);
    }

    // 透过磨砂琉璃隐约透出的盲盒金问号微光提示（仅提示被上层板覆盖的盲盒螺位置，增强探索期待）
    for (let i = 0; i < engine.screws.length; i++) {
      const s = engine.screws[i];
      if (s.status !== 'board' || !s.mystery || !s.blocked) continue;
      // 若坐标上已有更上层的其他螺丝重叠，则不抢镜
      const overlappedByScrew = engine.screws.some(
        (o) =>
          o.id !== s.id &&
          o.status === 'board' &&
          o.layer > s.layer &&
          Math.hypot(o.x - s.x, o.y - s.y) < 22
      );
      if (overlappedByScrew) continue;
      ctx.save();
      ctx.globalAlpha = 0.68;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 11.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(232, 182, 74, 0.72)';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(255, 248, 214, 0.9)';
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFDF5';
      ctx.font = `900 13px ${FONT_FAMILY}`;
      ctx.fillText('?', s.x, s.y + 0.5);
      ctx.restore();
    }
  }

  _drawAcrylicPlate(ctx, plate, hammerMode) {
    const pal = GAME_CONFIG.colors[plate.color] || GAME_CONFIG.colors.red;
    const poly = plate.worldPolygon;
    if (!poly || poly.length < 3) return;

    const jitterX = plate.bumpFlash > 0 ? Math.sin(plate.bumpPhase) * 3.5 * plate.bumpFlash : 0;

    ctx.save();
    if (jitterX !== 0) ctx.translate(jitterX, 0);

    // 1. 按层级高度投射柔和方向阴影
    ctx.save();
    ctx.shadowColor = 'rgba(72, 42, 16, 0.24)';
    ctx.shadowBlur = 7 + Math.min(plate.layer, 8) * 1.4;
    ctx.shadowOffsetX = 1.5;
    ctx.shadowOffsetY = 4 + Math.min(plate.layer, 8) * 1.1;
    tracePolygonPath(ctx, poly);
    ctx.fillStyle = pal.plateEdge;
    ctx.globalAlpha = 0.45;
    ctx.fill();
    ctx.restore();

    // 2. 4.5px 深色折射厚边侧壁（真实亚克力厚板立体感）
    ctx.save();
    ctx.translate(0, 4.5);
    tracePolygonPath(ctx, poly);
    ctx.fillStyle = pal.plateEdge;
    ctx.globalAlpha = 0.86;
    ctx.fill();
    ctx.restore();

    // 3. 半透明磨砂彩色琉璃渐变主体（允许透视下层板与螺丝轮廓）
    ctx.save();
    tracePolygonPath(ctx, poly);
    ctx.clip();

    const grad = ctx.createLinearGradient(
      plate.x - plate.boundingRadius,
      plate.y - plate.boundingRadius,
      plate.x + plate.boundingRadius,
      plate.y + plate.boundingRadius
    );
    grad.addColorStop(0, pal.plateTop);
    grad.addColorStop(0.52, pal.plateMid);
    grad.addColorStop(1, pal.plateBot);
    ctx.globalAlpha = 0.76;
    ctx.fillStyle = grad;
    ctx.fill();

    // 4. 玻璃斜向柔和反光带
    ctx.save();
    ctx.translate(plate.x, plate.y);
    ctx.rotate(plate.angle - 0.55);
    const sheen = ctx.createLinearGradient(-plate.boundingRadius, 0, plate.boundingRadius, 0);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(0.38, 'rgba(255, 255, 255, 0.34)');
    sheen.addColorStop(0.55, 'rgba(255, 255, 255, 0.08)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = sheen;
    ctx.fillRect(-plate.boundingRadius * 1.3, -plate.boundingRadius * 1.3, plate.boundingRadius * 2.6, plate.boundingRadius * 2.6);
    ctx.restore();

    // 5. 白色顶部高光内倒角
    tracePolygonPath(ctx, poly);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.globalAlpha = 0.9;
    ctx.stroke();

    // 6. 精密凹陷螺丝圆孔
    const cos = Math.cos(plate.angle);
    const sin = Math.sin(plate.angle);
    for (let i = 0; i < plate.holesLocal.length; i++) {
      const h = plate.holesLocal[i];
      const hx = plate.x + h.x * cos - h.y * sin;
      const hy = plate.y + h.x * sin + h.y * cos;
      ctx.beginPath();
      ctx.arc(hx, hy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(42, 22, 10, 0.22)';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.stroke();
    }
    ctx.restore();

    // 7. 清晰外轮廓边线
    tracePolygonPath(ctx, poly);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = pal.plateEdge;
    ctx.globalAlpha = 0.72;
    ctx.stroke();

    // 8. 误点被挡时的白金描边警示闪光
    if (plate.bumpFlash > 0) {
      tracePolygonPath(ctx, poly);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = `rgba(255, 248, 212, ${plate.bumpFlash})`;
      ctx.globalAlpha = 1;
      ctx.stroke();
    }

    // 9. 琉璃锤选板瞄准态：金脉冲描边
    if (hammerMode && (plate.state === 'fixed' || plate.state === 'hinged')) {
      const pulse = 0.55 + 0.45 * Math.sin(this.time * 7 + plate.index);
      tracePolygonPath(ctx, poly);
      ctx.lineWidth = 2.8;
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = `rgba(255, 212, 74, ${0.65 + pulse * 0.35})`;
      ctx.globalAlpha = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  }

  _drawScrewHead(
    ctx,
    x,
    y,
    r,
    colorKey,
    spinRad = 0,
    blocked = false,
    iceLayers = 0,
    mystery = false,
    matchGlow = false,
    revealAnim = 0,
    iceCrackAnim = 0
  ) {
    const pal = GAME_CONFIG.colors[colorKey] || GAME_CONFIG.colors.red;
    ctx.save();

    // 匹配顶部盒子的可拧螺丝：外圈柔和呼吸微光
    if (matchGlow && !blocked && iceLayers === 0) {
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 5.2);
      ctx.beginPath();
      ctx.arc(x, y, r + 3.5 + pulse * 2.2, 0, Math.PI * 2);
      ctx.strokeStyle = pal.plateGlow;
      ctx.lineWidth = 2.2;
      ctx.globalAlpha = 0.65 + pulse * 0.35;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // 被遮挡压暗效果（盲盒金问号略提亮以便透过磨砂琉璃清晰辨识）
    if (blocked) {
      ctx.globalAlpha = mystery ? 0.72 : 0.48;
    }

    // 金属底座微投影
    ctx.beginPath();
    ctx.arc(x, y + 2, r + 0.8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(42, 22, 8, 0.28)';
    ctx.fill();

    // 螺帽外环金属圈
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    if (mystery) {
      const mg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
      mg.addColorStop(0, '#FFF1BD');
      mg.addColorStop(0.55, '#E4B653');
      mg.addColorStop(1, '#9E6E16');
      ctx.fillStyle = mg;
    } else {
      const g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.35, 1.5, x, y, r);
      g.addColorStop(0, pal.screwLight);
      g.addColorStop(0.52, pal.screwMain);
      g.addColorStop(1, pal.screwDark);
      ctx.fillStyle = g;
    }
    ctx.fill();

    // 拉丝银金边环
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = mystery ? '#FFF7D6' : 'rgba(255, 255, 255, 0.78)';
    ctx.stroke();

    // 顶部月牙镜面高光
    ctx.beginPath();
    ctx.arc(x - r * 0.24, y - r * 0.26, r * 0.38, Math.PI * 1.05, Math.PI * 1.9);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();

    // 旋转中的差异化槽口符号（兼顾色弱玩家与极速辨色）
    ctx.save();
    ctx.translate(x, y);
    if (spinRad) ctx.rotate(spinRad);
    if (mystery) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFDF5';
      ctx.font = `900 ${Math.round(r * 1.15)}px ${FONT_FAMILY}`;
      ctx.fillText('?', 0, 1);
    } else {
      this._drawSlotSymbol(ctx, 0, 0, r * 0.48, pal.slot, '#FFFDF9');
    }
    ctx.restore();

    // 盲盒揭晓闪光环
    if (revealAnim > 0) {
      ctx.beginPath();
      ctx.arc(x, y, r + (1 - revealAnim) * 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 215, 90, ${revealAnim})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // 冰封螺丝晶莹冰壳覆盖层
    if (iceLayers > 0) {
      const shake = iceCrackAnim > 0 ? Math.sin(iceCrackAnim * 28) * 2.5 : 0;
      ctx.save();
      ctx.translate(x + shake, y);
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 - Math.PI / 6;
        const rad = r + 3.2;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      const ig = ctx.createLinearGradient(-r, -r, r, r);
      ig.addColorStop(0, 'rgba(232, 252, 255, 0.88)');
      ig.addColorStop(0.5, 'rgba(130, 224, 255, 0.68)');
      ig.addColorStop(1, 'rgba(72, 178, 232, 0.78)');
      ctx.fillStyle = ig;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      // 裂痕（剩 1 层时出现明显冰裂纹）
      if (iceLayers === 1) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.6, -r * 0.5);
        ctx.lineTo(-2, 0);
        ctx.lineTo(r * 0.55, -r * 0.25);
        ctx.moveTo(-2, 0);
        ctx.lineTo(r * 0.2, r * 0.65);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      // 冰层数字徽标
      ctx.fillStyle = '#0D5E8E';
      ctx.textAlign = 'center';
      ctx.font = `900 11px ${FONT_FAMILY}`;
      ctx.fillText(`❄${iceLayers}`, 0, 1);
      ctx.restore();
    }

    ctx.restore();
  }

  _drawSlotSymbol(ctx, x, y, s, slotType, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(2, s * 0.34);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (slotType === 'plus') {
      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.lineTo(s, 0);
      ctx.moveTo(0, -s);
      ctx.lineTo(0, s);
      ctx.stroke();
    } else if (slotType === 'minus') {
      ctx.beginPath();
      ctx.moveTo(-s * 1.05, 0);
      ctx.lineTo(s * 1.05, 0);
      ctx.stroke();
    } else if (slotType === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.95);
      ctx.lineTo(s * 0.9, s * 0.72);
      ctx.lineTo(-s * 0.9, s * 0.72);
      ctx.closePath();
      ctx.stroke();
    } else if (slotType === 'square') {
      ctx.strokeRect(-s * 0.76, -s * 0.76, s * 1.52, s * 1.52);
    } else if (slotType === 'hex') {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const px = Math.cos(a) * s * 0.92;
        const py = Math.sin(a) * s * 0.92;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
      ctx.fill();
    } else if (slotType === 'star') {
      // 6 角星槽
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(-Math.cos(a) * s, -Math.sin(a) * s);
        ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  _drawFlyingScrews(ctx, engine) {
    for (let i = 0; i < engine.flyingScrews.length; i++) {
      const f = engine.flyingScrews[i];
      let x = f.startX;
      let y = f.startY;
      let spinRad = 0;
      let lift = 0;

      if (f.elapsed < f.unscrewDuration && f.unscrewDuration > 0) {
        const u = f.elapsed / f.unscrewDuration;
        // 真实拔出：自转 540° 并垂直抬起显露金属螺杆！
        spinRad = u * Math.PI * 3;
        lift = u * 16;
        y = f.startY - lift;

        // 显露银色螺纹螺杆
        ctx.save();
        const rodH = Math.max(4, lift + 4);
        ctx.fillStyle = '#CFD6DE';
        ctx.fillRect(x - 3.5, y + 6, 7, rodH);
        ctx.strokeStyle = '#7E8894';
        ctx.lineWidth = 1.2;
        for (let ty = y + 9; ty < y + 6 + rodH; ty += 3.5) {
          ctx.beginPath();
          ctx.moveTo(x - 3.5, ty);
          ctx.lineTo(x + 3.5, ty + 1.4);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        const t = Math.min(1, (f.elapsed - f.unscrewDuration) / Math.max(0.01, f.flightDuration));
        const ease = 1 - (1 - t) * (1 - t);
        const omt = 1 - ease;
        const sy = f.startY - (f.unscrewDuration > 0 ? 16 : 0);
        x = omt * omt * f.startX + 2 * omt * ease * f.ctrlX + ease * ease * f.endX;
        y = omt * omt * sy + 2 * omt * ease * f.ctrlY + ease * ease * f.endY;
        spinRad = Math.PI * 3 + ease * Math.PI * 2;

        // 磁吸回流 / 磁吸清槽：绘出金色磁吸流光轨迹！
        if (f.kind === 'reflow' || f.kind === 'magnetPack') {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(f.startX, sy);
          ctx.quadraticCurveTo(f.ctrlX, f.ctrlY, x, y);
          const lg = ctx.createLinearGradient(f.startX, sy, x, y);
          lg.addColorStop(0, 'rgba(255, 214, 92, 0.08)');
          lg.addColorStop(1, 'rgba(255, 214, 92, 0.92)');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        }
      }

      const r = f.kind === 'direct' || f.kind === 'reflow' ? 14.5 : 13.8;
      this._drawScrewHead(ctx, x, y, r, f.color, spinRad, false, 0, false, false);
    }
  }

  _drawShardsAndParticles(ctx, engine) {
    // 琉璃锤震碎的 24+ 块半透明彩色琉璃碎片
    for (let i = 0; i < engine.shards.length; i++) {
      const sh = engine.shards[i];
      const pal = GAME_CONFIG.colors[sh.color] || GAME_CONFIG.colors.amber;
      ctx.save();
      ctx.globalAlpha = sh.alpha;
      ctx.translate(sh.x, sh.y);
      ctx.rotate(sh.angle);
      tracePolygonPath(ctx, sh.verts);
      ctx.fillStyle = pal.plateTop;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // 星尘 / 碎冰粒子
    for (let i = 0; i < engine.particles.length; i++) {
      const p = engine.particles[i];
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.kind === 'star') {
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 2;
          ctx.lineTo(Math.cos(a) * p.size, Math.sin(a) * p.size);
          ctx.lineTo(Math.cos(a + Math.PI / 4) * p.size * 0.4, Math.sin(a + Math.PI / 4) * p.size * 0.4);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-p.size * 0.6, -p.size * 0.6, p.size * 1.2, p.size * 1.2);
      }
      ctx.restore();
    }

    // 飘字反馈
    for (let i = 0; i < engine.floatingTexts.length; i++) {
      const ft = engine.floatingTexts[i];
      ctx.save();
      ctx.globalAlpha = Math.min(1, (ft.life / ft.maxLife) * 1.4);
      ctx.textAlign = 'center';
      ctx.font = `900 15px ${FONT_FAMILY}`;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(255, 252, 244, 0.92)';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  _drawHammerSwing(ctx, anim) {
    const t = Math.min(1, anim.elapsed / anim.duration);
    const swing = t < 0.35 ? -0.9 + (t / 0.35) * 1.35 : 0.45 - ((t - 0.35) / 0.65) * 0.4;
    ctx.save();
    ctx.globalAlpha = t > 0.7 ? (1 - t) / 0.3 : 1;
    ctx.translate(anim.x + 28, anim.y + 18);
    ctx.rotate(swing);
    // 原木手柄
    roundRectPath(ctx, -5, -4, 10, 48, 5);
    ctx.fillStyle = '#A86E3B';
    ctx.fill();
    // 鎏金锤头
    roundRectPath(ctx, -26, -18, 52, 22, 7);
    ctx.fillStyle = '#F2B530';
    ctx.fill();
    ctx.strokeStyle = '#9E5E05';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  _drawTutorialFinger(ctx, engine) {
    const s = engine.screws.find((x) => x.id === engine.tutorialScrewId && x.status === 'board');
    if (!s) return;
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 5.8);

    ctx.save();
    // 脉冲光环
    ctx.beginPath();
    ctx.arc(s.x, s.y, 19 + pulse * 10, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(236, 86, 98, ${0.85 - pulse * 0.5})`;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 轻盈引导提示胶囊（底部螺丝自动向上弹出，避免遮挡下方螺丝）
    const placeAbove = s.y > 430;
    const bx = Math.max(76, Math.min(W - 76, s.x));
    const by = placeAbove ? s.y - 40 - pulse * 3 : s.y + 40 + pulse * 3;
    roundRectPath(ctx, bx - 64, by - 14, 128, 28, 14);
    ctx.fillStyle = 'rgba(75, 44, 22, 0.92)';
    ctx.fill();
    // 指向螺丝的小三角指针
    ctx.beginPath();
    if (placeAbove) {
      ctx.moveTo(s.x - 5, by + 13);
      ctx.lineTo(s.x + 5, by + 13);
      ctx.lineTo(s.x, by + 20);
    } else {
      ctx.moveTo(s.x - 5, by - 13);
      ctx.lineTo(s.x + 5, by - 13);
      ctx.lineTo(s.x, by - 20);
    }
    ctx.closePath();
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFF8E8';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText('点此拧出同色螺丝', bx, by);
    ctx.restore();
  }

  _drawSpareBar(ctx, engine, layout) {
    const r = layout.spareBarRect;
    ctx.save();
    roundRectPath(ctx, r.x, r.y, r.w, r.h, 18);
    ctx.fillStyle = 'rgba(255, 249, 238, 0.94)';
    ctx.fill();
    ctx.lineWidth = engine.spareWarnFlash > 0 ? 3 : 2;
    ctx.strokeStyle =
      engine.spareWarnFlash > 0
        ? `rgba(233, 66, 78, ${0.4 + engine.spareWarnFlash * 0.6})`
        : 'rgba(196, 152, 98, 0.8)';
    ctx.stroke();

    // 绘制 5~8 个黄铜备用螺孔
    const holeR = engine.maxSpares >= 7 ? 15.5 : 17;
    for (let i = 0; i < layout.spareCenters.length; i++) {
      const pt = layout.spareCenters[i];
      // 黄铜外圈
      const brass = ctx.createLinearGradient(pt.x - holeR, pt.y - holeR, pt.x + holeR, pt.y + holeR);
      brass.addColorStop(0, '#F5D89B');
      brass.addColorStop(0.5, '#C99642');
      brass.addColorStop(1, '#8D6020');
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, holeR, 0, Math.PI * 2);
      ctx.fillStyle = brass;
      ctx.fill();

      // 深色凹孔内壁
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, holeR - 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#6A4D33';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + 1.2, holeR - 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#866647';
      ctx.fill();

      const slot = engine.spareSlots[i];
      if (slot && !slot.incoming) {
        this._drawScrewHead(
          ctx,
          pt.x,
          pt.y,
          holeR - 2.6,
          slot.color,
          0,
          false,
          0,
          false,
          false
        );
      }
    }

    // 若临时磁吸礼盒中有暂存螺丝，右上角展示优雅金礼盒徽章 + 颜色圆点预览
    if (engine.magnetHold.length > 0) {
      const mp = layout.magnetHoldPoint;
      const previewItems = engine.magnetHold.slice(0, 4);
      const dotsW = previewItems.length * 10;
      const badgeW = 78 + dotsW;
      const bx = mp.x + 28 - badgeW;
      const by = mp.y - 13;
      roundRectPath(ctx, bx, by, badgeW, 24, 12);
      ctx.fillStyle = '#F5B52E';
      ctx.fill();
      ctx.strokeStyle = '#FFF7D6';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#5E3402';
      ctx.font = `800 10.5px ${FONT_FAMILY}`;
      ctx.fillText(`礼盒×${engine.magnetHold.length}`, bx + 9, by + 12.5);
      for (let m = 0; m < previewItems.length; m++) {
        const pal = GAME_CONFIG.colors[previewItems[m].color] || GAME_CONFIG.colors.red;
        const dx = bx + badgeW - 11 - (previewItems.length - 1 - m) * 10;
        const dy = by + 12;
        ctx.beginPath();
        ctx.arc(dx, dy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = pal.screwMain;
        ctx.fill();
        ctx.strokeStyle = '#FFFDF5';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  _drawPropTray(ctx, engine, layout, isIOS = false) {
    for (let i = 0; i < layout.propButtons.length; i++) {
      const btn = layout.propButtons[i];
      const meta = GAME_CONFIG.propsMeta[i];
      const count = engine.props[btn.id] || 0;
      const active = btn.id === 'hammer' && engine.hammerMode;
      const maxed =
        (btn.id === 'addHole' && engine.maxSpares >= GAME_CONFIG.rules.maxAllowedSpares) ||
        (btn.id === 'extraBox' && engine.maxBoxes >= GAME_CONFIG.rules.expandedMaxBoxes);

      ctx.save();
      ctx.shadowColor = 'rgba(104, 64, 28, 0.16)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      roundRectPath(ctx, btn.x, btn.y, btn.w, btn.h, 16);
      if (active) {
        ctx.fillStyle = '#FFE8AC';
      } else if (maxed) {
        ctx.fillStyle = 'rgba(240, 231, 218, 0.85)';
      } else {
        ctx.fillStyle = '#FFF9EE';
      }
      ctx.fill();
      ctx.lineWidth = active ? 2.4 : 1.6;
      ctx.strokeStyle = active ? '#E59412' : '#D4B082';
      ctx.stroke();
      ctx.restore();

      // 道具定制矢量图标
      this._drawPropIcon(ctx, btn.id, btn.x + btn.w * 0.5, btn.y + 27, maxed ? 0.45 : 1);

      // 名称与短说明
      ctx.textAlign = 'center';
      ctx.fillStyle = maxed ? '#9B8773' : '#4C2E18';
      ctx.font = `800 12.5px ${FONT_FAMILY}`;
      ctx.fillText(meta.name, btn.x + btn.w * 0.5, btn.y + 53);

      ctx.fillStyle = maxed ? '#AA9784' : '#966A3E';
      ctx.font = `600 10.5px ${FONT_FAMILY}`;
      ctx.fillText(maxed ? '本关已满' : meta.short, btn.x + btn.w * 0.5, btn.y + 70);

      // 右上角数量 / 激励免费领角标
      if (!maxed) {
        const bx = btn.x + btn.w - 6;
        const by = btn.y + 4;
        if (count > 0) {
          ctx.beginPath();
          ctx.arc(bx - 6, by + 6, 10.5, 0, Math.PI * 2);
          ctx.fillStyle = '#1FB089';
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `800 11px ${FONT_FAMILY}`;
          ctx.fillText(String(count), bx - 6, by + 6.5);
        } else {
          roundRectPath(ctx, bx - 30, by - 4, 34, 18, 9);
          ctx.fillStyle = isIOS ? '#E59A1B' : '#E8535E';
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `800 9.5px ${FONT_FAMILY}`;
          ctx.fillText(isIOS ? '补给' : '▶ 领', bx - 13, by + 5);
        }
      }

      this._regHit(`prop_${btn.id}`, btn, { propId: btn.id });
    }
  }

  _drawPropIcon(ctx, propId, cx, cy, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    if (propId === 'addHole') {
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#D5A24C';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#6E4F34';
      ctx.fill();
      ctx.strokeStyle = '#FFF5D6';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 4.5, cy);
      ctx.lineTo(cx + 4.5, cy);
      ctx.moveTo(cx, cy - 4.5);
      ctx.lineTo(cx, cy + 4.5);
      ctx.stroke();
    } else if (propId === 'hammer') {
      ctx.translate(cx, cy);
      ctx.rotate(-0.45);
      roundRectPath(ctx, -3, -2, 6, 17, 3);
      ctx.fillStyle = '#A86E3B';
      ctx.fill();
      roundRectPath(ctx, -12, -11, 24, 11, 4);
      ctx.fillStyle = '#F2AF29';
      ctx.fill();
      ctx.strokeStyle = '#9C5B05';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (propId === 'magnet') {
      ctx.strokeStyle = '#E84C59';
      ctx.lineWidth = 5;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.arc(cx, cy - 2, 9, Math.PI, 0, true);
      ctx.stroke();
      ctx.fillStyle = '#CBD3DC';
      ctx.fillRect(cx - 11.5, cy - 10, 5, 6);
      ctx.fillRect(cx + 6.5, cy - 10, 5, 6);
    } else if (propId === 'extraBox') {
      roundRectPath(ctx, cx - 13, cy - 9, 26, 20, 6);
      ctx.fillStyle = '#4CA6EC';
      ctx.fill();
      ctx.fillStyle = '#FFFDF9';
      roundRectPath(ctx, cx - 9, cy - 1, 18, 9, 3);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.font = `900 10px ${FONT_FAMILY}`;
      ctx.fillText('+3', cx, cy - 4.5);
    }
    ctx.restore();
  }

  // ==================== 4. 胜利盲盒开箱 & 失败复活浮层 ====================
  _drawVictoryOverlay(ctx, appState) {
    const engine = appState.engine;
    const stats = engine.getSummaryStats();
    const trophy =
      GAME_CONFIG.trophies.find((t) => t.id === stats.trophyId) || GAME_CONFIG.trophies[0];

    ctx.fillStyle = 'rgba(46, 28, 14, 0.56)';
    ctx.fillRect(0, 0, W, H);
    // 全屏遮罩拦截热区，彻底防止点击穿透到底层棋盘或道具栏
    this._regHit('overlay_backdrop', { x: 0, y: 0, w: W, h: H });

    // 背景喜庆礼花微点
    const confColors = ['#FF7580', '#4CE0B8', '#FFD266', '#6CC2FF', '#BC90FF'];
    for (let i = 0; i < 24; i++) {
      const px = ((i * 73 + this.time * 28) % (W - 20)) + 10;
      const py = ((i * 97 + this.time * 52) % (H - 80)) + 20;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(this.time * 3 + i);
      ctx.fillStyle = confColors[i % confColors.length];
      ctx.fillRect(-4, -2, 8, 4);
      ctx.restore();
    }

    const cardX = 24;
    const cardY = 108;
    const cardW = W - 48;
    const cardH = 616;
    ctx.save();
    ctx.shadowColor = 'rgba(40, 20, 6, 0.32)';
    ctx.shadowBlur = 28;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#E8BE74';
    ctx.stroke();
    ctx.restore();

    // 标题光带
    roundRectPath(ctx, W * 0.5 - 98, cardY - 18, 196, 38, 19);
    ctx.fillStyle = '#E8535E';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 17px ${FONT_FAMILY}`;
    ctx.fillText(stats.isDaily ? '每日同关通关！' : '盲盒开箱大捷！', W * 0.5, cardY + 1);

    // 奖杯高清实体展示（完美融入 #FBF5EA 底）
    this._drawFramedTrophy(ctx, trophy.assetKey, W * 0.5, cardY + 140, 96, true);

    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 22px ${FONT_FAMILY}`;
    ctx.fillText(trophy.name, W * 0.5, cardY + 258);

    ctx.fillStyle = '#148264';
    ctx.font = `700 13px ${FONT_FAMILY}`;
    ctx.fillText(
      stats.isDaily ? `挑战码 ${stats.dailyCode} 已登工坊玉榜` : '✨ 已收入「潮玩陈列柜」永久珍藏',
      W * 0.5,
      cardY + 284
    );

    // 三项战绩卡
    const statY = cardY + 312;
    const statW = (cardW - 44) / 3;
    const items = [
      { k: '通关用时', v: formatDuration(stats.elapsedSec) },
      { k: '最高连击', v: `×${stats.maxCombo}` },
      { k: '超越全网', v: `${stats.percentile}%` }
    ];
    for (let i = 0; i < 3; i++) {
      const sx = cardX + 14 + i * (statW + 8);
      roundRectPath(ctx, sx, statY, statW, 66, 14);
      ctx.fillStyle = '#F3E7D4';
      ctx.fill();
      ctx.fillStyle = '#8C6640';
      ctx.font = `600 11.5px ${FONT_FAMILY}`;
      ctx.fillText(items[i].k, sx + statW * 0.5, statY + 20);
      ctx.fillStyle = '#4B2C16';
      ctx.font = `900 17px ${FONT_FAMILY}`;
      ctx.fillText(items[i].v, sx + statW * 0.5, statY + 45);
    }

    // 操作按钮组
    const btnY = statY + 86;
    const nextLabel =
      !stats.isDaily && stats.levelId < 5
        ? `挑战第 ${stats.levelId + 1} 关`
        : '再来一局冲榜';
    const primaryRect = { x: cardX + 20, y: btnY, w: cardW - 40, h: 52 };
    this._drawGlossyButton(ctx, primaryRect, nextLabel, '#E9505C', '#C22D39', 17);
    this._regHit('victory_next', primaryRect);

    const row2Y = btnY + 64;
    const halfBtnW = (cardW - 50) * 0.5;
    const posterRect = { x: cardX + 20, y: row2Y, w: halfBtnW, h: 46 };
    this._drawGlossyButton(ctx, posterRect, '生成晒战报', '#F2A324', '#C4770A', 14.5);
    this._regHit('victory_poster', posterRect);

    const shareRect = { x: cardX + 30 + halfBtnW, y: row2Y, w: halfBtnW, h: 46 };
    this._drawGlossyButton(ctx, shareRect, '好友同关挑战', '#1FB089', '#117D60', 14.5);
    this._regHit('victory_share', shareRect);

    const row3Y = row2Y + 58;
    if (appState.canShareDouyinVideo) {
      const vidRect = { x: cardX + 20, y: row3Y, w: halfBtnW, h: 40 };
      roundRectPath(ctx, vidRect.x, vidRect.y, vidRect.w, vidRect.h, 13);
      ctx.fillStyle = '#2B2B2B';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 13px ${FONT_FAMILY}`;
      ctx.fillText('发抖音高光视频', vidRect.x + vidRect.w * 0.5, vidRect.y + 20);
      this._regHit('victory_video', vidRect);

      const homeRect = { x: cardX + 30 + halfBtnW, y: row3Y, w: halfBtnW, h: 40 };
      roundRectPath(ctx, homeRect.x, homeRect.y, homeRect.w, homeRect.h, 13);
      ctx.fillStyle = '#EFE2CE';
      ctx.fill();
      ctx.fillStyle = '#6A4A2D';
      ctx.font = `700 13px ${FONT_FAMILY}`;
      ctx.fillText('返回工坊', homeRect.x + homeRect.w * 0.5, homeRect.y + 20);
      this._regHit('game_home', homeRect);
    } else {
      const homeRect = { x: cardX + 20, y: row3Y, w: cardW - 40, h: 40 };
      roundRectPath(ctx, homeRect.x, homeRect.y, homeRect.w, homeRect.h, 13);
      ctx.fillStyle = '#EFE2CE';
      ctx.fill();
      ctx.fillStyle = '#6A4A2D';
      ctx.font = `700 13.5px ${FONT_FAMILY}`;
      ctx.fillText('返回工坊', homeRect.x + homeRect.w * 0.5, homeRect.y + 20);
      this._regHit('game_home', homeRect);
    }
  }

  _drawFailOverlay(ctx, appState) {
    const engine = appState.engine;
    const rem = engine.getRemainingScrewCount();

    ctx.fillStyle = 'rgba(46, 28, 14, 0.56)';
    ctx.fillRect(0, 0, W, H);
    this._regHit('overlay_backdrop', { x: 0, y: 0, w: W, h: H });

    const cardX = 30;
    const cardY = 216;
    const cardW = W - 60;
    const cardH = 380;

    ctx.save();
    ctx.shadowColor = 'rgba(30, 14, 4, 0.3)';
    ctx.shadowBlur = 24;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 26);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#DFBC88';
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 24px ${FONT_FAMILY}`;
    ctx.fillText('就差一点点！', W * 0.5, cardY + 52);

    ctx.fillStyle = '#8C5E36';
    ctx.font = `600 14px ${FONT_FAMILY}`;
    ctx.fillText(`备用孔已满，全场仅剩 ${rem} 颗螺丝即可通关！`, W * 0.5, cardY + 90);

    // 复活权益说明框
    roundRectPath(ctx, cardX + 22, cardY + 118, cardW - 44, 72, 16);
    ctx.fillStyle = '#FFF3D9';
    ctx.fill();
    ctx.strokeStyle = '#E8B65A';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#9E5A06';
    ctx.font = `800 14px ${FONT_FAMILY}`;
    ctx.fillText('免费复活续命礼包', W * 0.5, cardY + 142);
    ctx.fillStyle = '#7A4E1A';
    ctx.font = `600 12.5px ${FONT_FAMILY}`;
    ctx.fillText('磁吸打包 3 颗入临时礼盒 + 扩容 1 个黄铜孔', W * 0.5, cardY + 168);

    const revRect = { x: cardX + 22, y: cardY + 210, w: cardW - 44, h: 54 };
    let revLabel = '工坊蓄能免费复活';
    if (appState.isIOS) {
      revLabel = (appState.profile?.workshopTokens || 0) > 0
        ? '消耗 1 枚工坊令牌复活'
        : '工坊蓄能免费复活';
    } else {
      
    }
    this._drawGlossyButton(ctx, revRect, revLabel, '#1FB089', '#117D60', 16.5);
    this._regHit('fail_revive', revRect);

    const halfW = (cardW - 54) * 0.5;
    const retryRect = { x: cardX + 22, y: cardY + 282, w: halfW, h: 46 };
    roundRectPath(ctx, retryRect.x, retryRect.y, retryRect.w, retryRect.h, 14);
    ctx.fillStyle = '#F2A324';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 14.5px ${FONT_FAMILY}`;
    ctx.fillText('重玩本关', retryRect.x + retryRect.w * 0.5, retryRect.y + 23);
    this._regHit('game_restart', retryRect);

    const homeRect = { x: cardX + 32 + halfW, y: cardY + 282, w: halfW, h: 46 };
    roundRectPath(ctx, homeRect.x, homeRect.y, homeRect.w, homeRect.h, 14);
    ctx.fillStyle = '#EFE2CE';
    ctx.fill();
    ctx.fillStyle = '#6A4A2D';
    ctx.font = `800 14.5px ${FONT_FAMILY}`;
    ctx.fillText('返回工坊', homeRect.x + homeRect.w * 0.5, homeRect.y + 23);
    this._regHit('game_home', homeRect);
  }

  // ==================== 5. 潮玩陈列柜 ====================
  _drawTrophyShelf(ctx, appState) {
    const safeTop = appState.safeTop || 14;
    const profile = appState.profile;

    // 顶栏
    const backRect = { x: 16, y: safeTop + 4, w: 68, h: 34 };
    roundRectPath(ctx, backRect.x, backRect.y, backRect.w, backRect.h, 14);
    ctx.fillStyle = 'rgba(255, 250, 241, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 155, 108, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5B3A1E';
    ctx.font = `800 13px ${FONT_FAMILY}`;
    ctx.fillText('← 返回', backRect.x + backRect.w * 0.5, backRect.y + 17);
    this._regHit('back_home', backRect);

    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 20px ${FONT_FAMILY}`;
    ctx.fillText('琉璃潮玩陈列柜', W * 0.5, safeTop + 21);

    const unlockedCount = Object.values(profile.unlockedTrophies || {}).filter(Boolean).length;
    ctx.fillStyle = '#8F6237';
    ctx.font = `700 12.5px ${FONT_FAMILY}`;
    ctx.fillText(`通关主线关卡解锁限定高透琉璃盲盒 · 已藏 ${unlockedCount} / 5`, W * 0.5, safeTop + 52);

    // 5 座陈列展柜（2 + 2 + 1 镇馆大图）
    const startY = safeTop + 76;
    const colGap = 12;
    const cardW = (W - 36 - colGap) * 0.5;
    const cardH = 198;

    for (let i = 0; i < 4; i++) {
      const t = GAME_CONFIG.trophies[i];
      const col = i % 2;
      const row = Math.floor(i / 2);
      const rx = 18 + col * (cardW + colGap);
      const ry = startY + row * (cardH + 12);
      this._drawTrophyCard(ctx, t, { x: rx, y: ry, w: cardW, h: cardH }, profile, false);
    }

    // 第 5 座：祥云琉璃小龙镇馆横版大展台
    const dragonTrophy = GAME_CONFIG.trophies[4];
    const dragRect = {
      x: 18,
      y: startY + (cardH + 12) * 2,
      w: W - 36,
      h: 190
    };
    this._drawTrophyCard(ctx, dragonTrophy, dragRect, profile, true);
  }

  _drawTrophyCard(ctx, trophy, rect, profile, wide) {
    const unlocked = Boolean(profile.unlockedTrophies?.[trophy.id]);
    const best = profile.bestTimes?.[trophy.levelId];

    ctx.save();
    ctx.shadowColor = 'rgba(110, 70, 34, 0.14)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 22);
    ctx.fillStyle = unlocked ? '#FBF5EA' : 'rgba(244, 234, 218, 0.88)';
    ctx.fill();
    ctx.lineWidth = unlocked ? 2 : 1.4;
    ctx.strokeStyle = unlocked ? '#E5BC74' : 'rgba(196, 168, 134, 0.65)';
    ctx.stroke();
    ctx.restore();

    if (wide) {
      this._drawFramedTrophy(ctx, trophy.assetKey, rect.x + 88, rect.y + rect.h * 0.5, 68, unlocked);
      ctx.textAlign = 'left';
      ctx.fillStyle = unlocked ? '#4B2C16' : '#8A735C';
      ctx.font = `900 18px ${FONT_FAMILY}`;
      ctx.fillText(trophy.name, rect.x + 172, rect.y + 46);
      ctx.fillStyle = unlocked ? '#138162' : '#9B7C5C';
      ctx.font = `700 12px ${FONT_FAMILY}`;
      ctx.fillText(
        unlocked
          ? `已珍藏${best ? ` · 最佳 ${formatDuration(best)}` : ''}`
          : `通关第 ${trophy.levelId} 关解锁镇馆之宝`,
        rect.x + 172,
        rect.y + 74
      );
      ctx.fillStyle = '#7B5C3F';
      ctx.font = `500 12px ${FONT_FAMILY}`;
      drawWrappedText(ctx, trophy.desc, rect.x + 172, rect.y + 104, rect.w - 188, 18);
    } else {
      this._drawFramedTrophy(ctx, trophy.assetKey, rect.x + rect.w * 0.5, rect.y + 78, 56, unlocked);
      ctx.textAlign = 'center';
      ctx.fillStyle = unlocked ? '#4B2C16' : '#8A735C';
      ctx.font = `800 14.5px ${FONT_FAMILY}`;
      ctx.fillText(trophy.name, rect.x + rect.w * 0.5, rect.y + 152);
      ctx.fillStyle = unlocked ? '#138162' : '#9D7F62';
      ctx.font = `700 11.5px ${FONT_FAMILY}`;
      ctx.fillText(
        unlocked
          ? best
            ? `已珍藏 · ${formatDuration(best)}`
            : '已珍藏 · 点击赏鉴'
          : `通关第 ${trophy.levelId} 关解锁`,
        rect.x + rect.w * 0.5,
        rect.y + 175
      );
    }

    this._regHit(`inspect_trophy_${trophy.id}`, rect, { trophy, unlocked });
  }

  // ==================== 6. 工坊玉榜 ====================
  _drawLeaderboard(ctx, appState) {
    const safeTop = appState.safeTop || 14;
    const backRect = { x: 16, y: safeTop + 4, w: 68, h: 34 };
    roundRectPath(ctx, backRect.x, backRect.y, backRect.w, backRect.h, 14);
    ctx.fillStyle = 'rgba(255, 250, 241, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 155, 108, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5B3A1E';
    ctx.font = `800 13px ${FONT_FAMILY}`;
    ctx.fillText('← 返回', backRect.x + backRect.w * 0.5, backRect.y + 17);
    this._regHit('back_home', backRect);

    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 20px ${FONT_FAMILY}`;
    ctx.fillText('工坊大师玉榜', W * 0.5, safeTop + 21);

    // 列表容器
    const boxX = 20;
    const boxY = safeTop + 62;
    const boxW = W - 40;
    const boxH = H - boxY - 34;

    ctx.save();
    ctx.shadowColor = 'rgba(110, 70, 34, 0.14)';
    ctx.shadowBlur = 18;
    roundRectPath(ctx, boxX, boxY, boxW, boxH, 24);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#DFBC88';
    ctx.stroke();
    ctx.restore();

    // 微信端若有开放数据域 SharedCanvas，直接合成绘制
    const sharedCanvas = appState.sharedCanvas;
    if (appState.platformName === 'wechat' && sharedCanvas) {
      try {
        ctx.drawImage(sharedCanvas, boxX + 12, boxY + 12, boxW - 24, boxH - 24);
        return;
      } catch {
        // fallback below
      }
    }

    const records = appState.leaderboard || [];
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8F6237';
    ctx.font = `700 13px ${FONT_FAMILY}`;
    ctx.fillText('本机历史高分与每日同关竞速记录', W * 0.5, boxY + 28);

    if (records.length === 0) {
      ctx.fillStyle = '#9A7C5F';
      ctx.font = `600 14px ${FONT_FAMILY}`;
      ctx.fillText('暂无上榜记录，快去拧通第 1 关夺取首枚玉章！', W * 0.5, boxY + 160);
      return;
    }

    const maxRows = Math.min(records.length, 9);
    for (let i = 0; i < maxRows; i++) {
      const rec = records[i];
      const ry = boxY + 54 + i * 64;
      roundRectPath(ctx, boxX + 14, ry, boxW - 28, 54, 14);
      ctx.fillStyle = i === 0 ? '#FFF1CC' : '#F4E8D4';
      ctx.fill();

      // 名次圆章
      ctx.beginPath();
      ctx.arc(boxX + 40, ry + 27, 15, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? '#E89220' : i === 1 ? '#8C9BA8' : i === 2 ? '#C57B48' : '#CBB394';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 13px ${FONT_FAMILY}`;
      ctx.fillText(String(i + 1), boxX + 40, ry + 27.5);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#4B2C16';
      ctx.font = `800 14px ${FONT_FAMILY}`;
      ctx.fillText(rec.levelName || '工坊挑战', boxX + 66, ry + 19);
      ctx.fillStyle = '#8B6849';
      ctx.font = `600 11.5px ${FONT_FAMILY}`;
      ctx.fillText(
        `用时 ${formatDuration(rec.elapsedSec)} · 连击 ×${rec.maxCombo}`,
        boxX + 66,
        ry + 38
      );

      ctx.textAlign = 'right';
      ctx.fillStyle = '#C9424E';
      ctx.font = `900 16px ${FONT_FAMILY}`;
      ctx.fillText(`${rec.score} 分`, boxX + boxW - 26, ry + 27);
    }
  }

  // ==================== 7. 战报海报场景 ====================
  _drawPosterScene(ctx, appState) {
    const safeTop = appState.safeTop || 14;
    const stats = appState.posterStats || {
      levelName: '招财福猫',
      trophyId: 'cat',
      elapsedSec: 26,
      maxCombo: 9,
      score: 4800,
      percentile: 96.4,
      dailyCode: appState.dailyInfo?.code || 'LIULI-202688'
    };
    const trophy =
      GAME_CONFIG.trophies.find((t) => t.id === stats.trophyId) || GAME_CONFIG.trophies[0];

    ctx.fillStyle = 'rgba(42, 24, 10, 0.65)';
    ctx.fillRect(0, 0, W, H);

    // 精美实体海报卡片
    const px = 28;
    const py = safeTop + 26;
    const pw = W - 56;
    const ph = 588;

    ctx.save();
    ctx.shadowColor = 'rgba(20, 10, 2, 0.35)';
    ctx.shadowBlur = 26;
    roundRectPath(ctx, px, py, pw, ph, 26);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#E5BA6D';
    ctx.stroke();
    ctx.restore();

    // 顶部国潮朱红横幅
    roundRectPath(ctx, px + 16, py + 16, pw - 32, 56, 16);
    ctx.fillStyle = '#E64E5A';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 20px ${FONT_FAMILY}`;
    ctx.fillText('琉璃拧螺丝 · 工坊捷报', W * 0.5, py + 37);
    ctx.fillStyle = '#FFE8C8';
    ctx.font = `700 11.5px ${FONT_FAMILY}`;
    ctx.fillText('国潮解压工坊 · 真物理拆板收藏证', W * 0.5, py + 58);

    // 中央高清盲盒实物
    this._drawFramedTrophy(ctx, trophy.assetKey, W * 0.5, py + 210, 108, true);

    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 23px ${FONT_FAMILY}`;
    ctx.fillText(trophy.name, W * 0.5, py + 344);
    ctx.fillStyle = '#9E5E05';
    ctx.font = `700 13.5px ${FONT_FAMILY}`;
    ctx.fillText(`通关「${stats.levelName}」· 超越全网 ${stats.percentile}% 匠人`, W * 0.5, py + 374);

    // 数据区
    roundRectPath(ctx, px + 20, py + 402, pw - 40, 82, 16);
    ctx.fillStyle = '#F3E7D4';
    ctx.fill();
    const cols = [
      { k: '用时', v: formatDuration(stats.elapsedSec) },
      { k: '最高连击', v: `×${stats.maxCombo}` },
      { k: '总积分', v: String(stats.score) }
    ];
    for (let i = 0; i < 3; i++) {
      const cx = px + 20 + ((pw - 40) / 3) * (i + 0.5);
      ctx.fillStyle = '#8B6849';
      ctx.font = `600 12px ${FONT_FAMILY}`;
      ctx.fillText(cols[i].k, cx, py + 426);
      ctx.fillStyle = '#4B2C16';
      ctx.font = `900 18px ${FONT_FAMILY}`;
      ctx.fillText(cols[i].v, cx, py + 458);
    }

    // 同关挑战码印章
    const shareCode = stats.dailyCode || appState.dailyInfo?.code || 'LIULI-202688';
    roundRectPath(ctx, px + 20, py + 502, pw - 40, 62, 16);
    ctx.fillStyle = '#FFF7E2';
    ctx.fill();
    ctx.strokeStyle = '#E5B457';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#9D5D06';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText('好友输入下方挑战码可与我比拼同局', W * 0.5, py + 522);
    ctx.fillStyle = '#C93844';
    ctx.font = `900 18px ${FONT_FAMILY}`;
    ctx.fillText(shareCode, W * 0.5, py + 547);

    // 底部按钮
    const by = py + ph + 20;
    const bw = (pw - 12) * 0.5;
    const saveRect = { x: px, y: by, w: bw, h: 48 };
    this._drawGlossyButton(ctx, saveRect, '保存战报海报', '#1FB089', '#117D60', 15);
    this._regHit('poster_save', saveRect);

    const closeRect = { x: px + bw + 12, y: by, w: bw, h: 48 };
    this._drawGlossyButton(ctx, closeRect, '返回', '#E9505C', '#C22D39', 15);
    this._regHit('poster_close', closeRect);
  }

  // ==================== 8. 全局弹窗（合规 / 工坊补给 / 挑战码 / 潮玩特写） ====================
  _drawModal(ctx, appState) {
    const modal = appState.modal;
    ctx.fillStyle = 'rgba(38, 22, 10, 0.62)';
    ctx.fillRect(0, 0, W, H);
    // 全屏弹窗遮罩拦截热区，杜绝点击暗底穿透触发底层首页/局内按钮
    this._regHit('overlay_backdrop', { x: 0, y: 0, w: W, h: H });

    if (modal.type === 'AGE_NOTICE' || modal.type === 'PRIVACY') {
      const title =
        modal.type === 'AGE_NOTICE'
          ? GAME_CONFIG.compliance.ageTitle
          : GAME_CONFIG.compliance.privacyTitle;
      const paras =
        modal.type === 'AGE_NOTICE'
          ? GAME_CONFIG.compliance.ageBody
          : GAME_CONFIG.compliance.privacyBody;
      const card = { x: 24, y: 136, w: W - 48, h: 548 };
      this._drawModalCardFrame(ctx, card, title);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#5B3E26';
      ctx.font = `500 13px ${FONT_FAMILY}`;
      let curY = card.y + 76;
      for (let i = 0; i < paras.length; i++) {
        curY = drawWrappedText(ctx, paras[i], card.x + 22, curY, card.w - 44, 21) + 12;
      }

      const okRect = { x: card.x + 42, y: card.y + card.h - 68, w: card.w - 84, h: 46 };
      this._drawGlossyButton(ctx, okRect, '我知道了', '#E9505C', '#C42E3B', 15.5);
      this._regHit('close_modal', okRect);
      return;
    }

    if (modal.type === 'WORKSHOP_TOKENS') {
      const tokens = appState.profile?.workshopTokens ?? 0;
      const card = { x: 26, y: 196, w: W - 52, h: 380 };
      this._drawModalCardFrame(ctx, card, '工坊匠心令牌');

      ctx.textAlign = 'center';
      ctx.fillStyle = '#9E5A06';
      ctx.font = `900 28px ${FONT_FAMILY}`;
      ctx.fillText(`${tokens} 枚`, W * 0.5, card.y + 106);

      roundRectPath(ctx, card.x + 22, card.y + 142, card.w - 44, 134, 16);
      ctx.fillStyle = '#F4E8D4';
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#5A3D24';
      ctx.font = `600 13px ${FONT_FAMILY}`;
      drawWrappedText(
        ctx,
        '• 局内道具耗尽或备用孔满时，可消耗 1 枚工坊令牌立即补充或重整复活。\n• 每次通关任意关卡均会自动获赠 1 枚工坊令牌；令牌用尽时也可通过 6 秒工坊蓄能冷却免费补给。',
        card.x + 34,
        card.y + 172,
        card.w - 68,
        22
      );

      const okRect = { x: card.x + 42, y: card.y + card.h - 68, w: card.w - 84, h: 46 };
      this._drawGlossyButton(ctx, okRect, '我知道了', '#1FB089', '#117D60', 15.5);
      this._regHit('close_modal', okRect);
      return;
    }

    if (modal.type === 'WORKSHOP_RECHARGE') {
      const remSec = Math.max(0, Math.ceil(modal.remainingSec || 0));
      const done = remSec <= 0;
      const card = { x: 24, y: 188, w: W - 48, h: 392 };
      this._drawModalCardFrame(ctx, card, '琉璃炉工坊蓄能');

      roundRectPath(ctx, card.x + 22, card.y + 72, card.w - 44, 142, 18);
      const ag = ctx.createLinearGradient(card.x + 22, card.y + 72, card.x + card.w - 22, card.y + 214);
      ag.addColorStop(0, '#3C2819');
      ag.addColorStop(1, '#6B4728');
      ctx.fillStyle = ag;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFE4A8';
      ctx.font = `800 17px ${FONT_FAMILY}`;
      ctx.fillText(modal.label || '工坊蓄能补给', W * 0.5, card.y + 122);
      ctx.fillStyle = '#F4DFC1';
      ctx.font = `600 12.5px ${FONT_FAMILY}`;
      ctx.fillText(
        done ? '琉璃炉已蓄能完毕，可立即领取补给！' : `工坊熔炉精炼冷却中 · ${remSec}s`,
        W * 0.5,
        card.y + 156
      );

      const p = Math.min(1, 1 - (modal.remainingSec || 0) / (modal.totalSec || 6));
      const bw = card.w - 92;
      roundRectPath(ctx, card.x + 46, card.y + 186, bw, 8, 4);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fill();
      roundRectPath(ctx, card.x + 46, card.y + 186, Math.max(8, bw * p), 8, 4);
      ctx.fillStyle = '#FFD266';
      ctx.fill();

      const claimRect = { x: card.x + 28, y: card.y + 240, w: card.w - 56, h: 52 };
      this._drawGlossyButton(
        ctx,
        claimRect,
        done ? '领取工坊补给' : `请等待 ${remSec} 秒蓄能完成`,
        done ? '#1FB089' : '#B9AA9A',
        done ? '#117D60' : '#968778',
        16
      );
      if (done) this._regHit('recharge_claim', claimRect);

      const skipRect = { x: card.x + 68, y: card.y + 312, w: card.w - 136, h: 40 };
      roundRectPath(ctx, skipRect.x, skipRect.y, skipRect.w, skipRect.h, 14);
      ctx.fillStyle = '#EFE2CE';
      ctx.fill();
      ctx.fillStyle = '#7A5B3E';
      ctx.font = `700 13px ${FONT_FAMILY}`;
      ctx.fillText('暂不领取', skipRect.x + skipRect.w * 0.5, skipRect.y + 20);
      this._regHit('recharge_cancel', skipRect);
      return;
    }

    
  }

  _drawModalCardFrame(ctx, card, title) {
    ctx.save();
    ctx.shadowColor = 'rgba(28, 12, 2, 0.34)';
    ctx.shadowBlur = 28;
    roundRectPath(ctx, card.x, card.y, card.w, card.h, 26);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#E4BC76';
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B2C16';
    ctx.font = `900 19px ${FONT_FAMILY}`;
    ctx.fillText(title, card.x + card.w * 0.5, card.y + 36);

    ctx.beginPath();
    ctx.moveTo(card.x + 24, card.y + 58);
    ctx.lineTo(card.x + card.w - 24, card.y + 58);
    ctx.strokeStyle = 'rgba(202, 165, 118, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  _drawFramedTrophy(ctx, assetKey, cx, cy, radius, unlocked) {
    ctx.save();
    // 奶油光晕底圈（与 trophy_*.jpg 的 #FBF5EA 底色 100% 丝滑融合！）
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#FBF5EA';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();

    const img = this.assets[assetKey];
    if (img && img.width > 0) {
      const size = radius * 2.08;
      if (!unlocked) {
        ctx.globalAlpha = 0.28;
      }
      ctx.drawImage(img, cx - size * 0.5, cy - size * 0.5, size, size);
      ctx.globalAlpha = 1;
      if (!unlocked) {
        ctx.fillStyle = 'rgba(236, 222, 200, 0.55)';
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }
    } else {
      ctx.fillStyle = '#EFE3D0';
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    }

    // 边缘柔羽化过渡，彻底消除任何方框割裂感
    const rim = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius);
    rim.addColorStop(0, 'rgba(251, 245, 234, 0)');
    rim.addColorStop(1, 'rgba(251, 245, 234, 0.92)');
    ctx.fillStyle = rim;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    ctx.restore();

    // 纤细鎏金外环
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 2, 0, Math.PI * 2);
    ctx.strokeStyle = unlocked ? 'rgba(229, 184, 104, 0.75)' : 'rgba(182, 154, 122, 0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (!unlocked) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(116, 86, 56, 0.75)';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFDF9';
      ctx.font = `900 16px ${FONT_FAMILY}`;
      ctx.fillText('?', cx, cy + 1);
      ctx.restore();
    }
  }

  _drawGlossyButton(ctx, rect, label, topColor, bottomColor, fontSize = 16) {
    ctx.save();
    ctx.shadowColor = 'rgba(104, 44, 24, 0.22)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, Math.min(18, rect.h * 0.45));
    const g = ctx.createLinearGradient(rect.x, rect.y, rect.x, rect.y + rect.h);
    g.addColorStop(0, topColor);
    g.addColorStop(1, bottomColor);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    // 顶部细高光带
    ctx.save();
    roundRectPath(ctx, rect.x + 6, rect.y + 3, rect.w - 12, rect.h * 0.36, 10);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${fontSize}px ${FONT_FAMILY}`;
    ctx.fillText(label, rect.x + rect.w * 0.5, rect.y + rect.h * 0.5 + 0.5);
  }

  _drawToast(ctx, text, safeTop = 14, hasModal = false) {
    ctx.save();
    ctx.font = `700 13px ${FONT_FAMILY}`;
    const tw = Math.min(W - 44, ctx.measureText(text).width + 34);
    const tx = (W - tw) * 0.5;
    const topOffset = Math.max(10, Math.min(safeTop || 14, 56));
    const ty = hasModal ? H - 78 : Math.max(176, topOffset + 162);
    roundRectPath(ctx, tx, ty, tw, 34, 17);
    ctx.fillStyle = 'rgba(58, 34, 16, 0.9)';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFF8EA';
    ctx.fillText(text, W * 0.5, ty + 17);
    ctx.restore();
  }
}

__exp.CanvasRenderer = CanvasRenderer;
}
  };
  var __cache = {};
  function __req(id) {
    if (__cache[id]) return __cache[id].exports;
    var mod = { exports: {} };
    __cache[id] = mod;
    __mods[id](mod.exports, __req);
    return mod.exports;
  }
  __req("main.js");
})();
